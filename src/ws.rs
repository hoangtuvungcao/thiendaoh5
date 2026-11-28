use crate::state::{AppState, MapRoom, MonsterInstance, PendingMonsterTelegraph, PlayerRoomEntity};
use crate::systems::{
    combat::{execute_skill_cast, normalize_base_element},
    combat_effects,
    companion_home::handle_companion_home_message,
    cultivation::handle_cultivation_message,
    inventory_smith::handle_inventory_smith_message,
    social_economy::handle_social_economy_message,
};
use axum::{
    extract::{
        ws::{Message, WebSocket, WebSocketUpgrade},
        Path, State,
    },
    response::IntoResponse,
};
use chrono::Utc;
use futures::{SinkExt, StreamExt};
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};
use uuid::Uuid;

pub async fn ws_handler(
    ws: WebSocketUpgrade,
    Path(room_name): Path<String>,
    State(state): State<Arc<AppState>>,
) -> impl IntoResponse {
    ws.max_message_size(16 * 1024)
        .max_frame_size(16 * 1024)
        .on_upgrade(move |socket| handle_socket(socket, room_name, state))
}

pub fn serialize_player_entity(p: &PlayerRoomEntity) -> Value {
    json!({
        "ws": 0,
        "gem": "",
        "grk": 0,
        "vip": p.vip,
        "n": p.short_n,
        "name": p.name,
        "x": p.x,
        "y": p.y,
        "sect": p.sect,
        "realm": p.realm,
        "layer": p.layer,
        "hp": p.hp,
        "maxHp": p.max_hp,
        "mp": p.mp,
        "maxMp": p.max_mp,
        "action": p.action,
        "gender": p.gender,
        "guild": p.guild,
        "look": p.look,
        "avatar": p.avatar,
        "frame": p.frame,
        "outfit": p.outfit,
        "bg": p.bg,
        "back": p.back,
        "spirit": p.spirit,
        "fxs": p.fxs,
        "ride": p.ride,
        "pet": p.pet,
        "ally": p.ally,
        "title": p.title,
        "puppets": p.puppets,
        "bot": p.account_id == 0 && p.session_id.starts_with("arena_bot_"),
        "color": p.color,
        "pk": p.pk,
        "guildRank": 0,
        "effects": crate::systems::combat_effects::serialize(&p.effects, Utc::now().timestamp_millis())
    })
}

pub fn serialize_monster(m: &MonsterInstance) -> Value {
    json!({
        "kind": m.kind,
        "x": (m.x * 100.0).round() / 100.0,
        "y": (m.y * 100.0).round() / 100.0,
        "hp": m.hp,
        "maxHp": m.max_hp,
        "action": m.action,
        "effects": crate::systems::combat_effects::serialize(&m.effects, Utc::now().timestamp_millis())
    })
}

pub fn serialize_room_state(room: &MapRoom) -> Value {
    let mut players = serde_json::Map::new();
    for (sid, p) in &room.players {
        players.insert(sid.clone(), serialize_player_entity(p));
    }
    let mut monsters = serde_json::Map::new();
    for (mid, m) in &room.monsters {
        if m.hp > 0 {
            monsters.insert(mid.clone(), serialize_monster(m));
        }
    }
    let mut zones = serde_json::Map::new();
    for (zid, z) in &room.zones {
        zones.insert(zid.clone(), z.clone());
    }
    json!({
        "players": players,
        "monsters": monsters,
        "zones": zones
    })
}

pub fn send_room_msg(tx: &mpsc::UnboundedSender<String>, msg_type: &str, data: Value) {
    let packet = json!({
        "_op": "msg",
        "type": msg_type,
        "data": data
    });
    let _ = tx.send(packet.to_string());
}

/// Character commands publish their result only after the durable transaction
/// has committed. Keeping the lookup inside the transaction also prevents a
/// reconnect or another command from overwriting an older character clone.
pub(crate) async fn commit_character<T, F>(
    state: &AppState,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    change: F,
) -> Option<T>
where
    F: FnOnce(&mut Value) -> anyhow::Result<T>,
{
    match state
        .mutate_persisted(|db| {
            let ch = db
                .characters
                .get_mut(&account_id)
                .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
            change(ch)
        })
        .await
    {
        Ok(result) => Some(result),
        Err(error) => {
            tracing::warn!(%error, account_id, "Character command was not committed");
            reject_action(tx, &error.to_string());
            None
        }
    }
}

/// Run a synchronous room tick against a private copy, buffering its socket
/// packets until the matching character/economy state is durable.
pub(crate) async fn commit_room_change<T, F>(
    state: &AppState,
    room: &mut MapRoom,
    change: F,
) -> anyhow::Result<T>
where
    F: FnOnce(&mut crate::state::PersistentDb, &mut MapRoom) -> anyhow::Result<T>,
{
    let mut next = MapRoom {
        room_id: room.room_id.clone(),
        map_id: room.map_id.clone(),
        line: room.line,
        players: room.players.clone(),
        monsters: room.monsters.clone(),
        zones: room.zones.clone(),
        next_short_n: room.next_short_n,
        skill_pulses: room.skill_pulses.clone(),
        arena: room.arena.clone(),
    };
    let mut deliveries = Vec::new();
    for (sid, player) in &mut next.players {
        let (staged, packets) = mpsc::unbounded_channel();
        deliveries.push((sid.clone(), player.tx.clone(), packets));
        player.tx = staged;
    }
    let result = state.mutate_persisted(|db| change(db, &mut next)).await?;
    for (sid, original, _) in &deliveries {
        if let Some(player) = next.players.get_mut(sid) {
            player.tx = original.clone();
        }
    }
    *room = next;
    for (_, original, mut packets) in deliveries {
        while let Ok(packet) = packets.try_recv() {
            let _ = original.send(packet);
        }
    }
    Ok(result)
}

pub fn broadcast_room_packet(room: &MapRoom, packet: &Value) {
    let text = packet.to_string();
    for p in room.players.values() {
        let _ = p.tx.send(text.clone());
    }
}

pub fn add_item_to_inventory(
    state: &AppState,
    ch: &mut Value,
    item_id: &str,
    qty: i64,
    bound: bool,
) {
    if qty <= 0 || qty > 10_000 || !state.items_catalog.contains_key(item_id) {
        return;
    }
    let is_gear = state
        .items_catalog
        .get(item_id)
        .and_then(|it| it.get("kind"))
        .and_then(|v| v.as_str())
        == Some("gear");
    let max_stack = state
        .items_catalog
        .get(item_id)
        .and_then(|it| it.get("stack"))
        .and_then(|v| v.as_i64())
        .unwrap_or(if is_gear { 1 } else { 999 })
        .max(1);

    if !ch.get("inventory").map(|v| v.is_array()).unwrap_or(false) {
        ch["inventory"] = json!([]);
    }
    let inv = ch["inventory"].as_array_mut().unwrap();

    if max_stack > 1 && !is_gear {
        let mut remaining = qty;
        for slot in inv.iter_mut() {
            if slot.get("id").and_then(|v| v.as_str()) == Some(item_id)
                && slot.get("bound").and_then(Value::as_bool).unwrap_or(false) == bound
            {
                let cur = slot.get("qty").and_then(|v| v.as_i64()).unwrap_or(1);
                let added = remaining.min(max_stack.saturating_sub(cur.max(0)));
                if added <= 0 {
                    continue;
                }
                slot["qty"] = json!(cur.max(0) + added);
                remaining -= added;
                if remaining == 0 {
                    return;
                }
            }
        }
        while remaining > 0 {
            let added = remaining.min(max_stack);
            let mut entry = json!({
                "id": item_id,
                "qty": added,
                "uid": Uuid::new_v4().to_string()
            });
            if bound {
                entry["bound"] = json!(true);
            }
            inv.push(entry);
            remaining -= added;
        }
    } else {
        for _ in 0..qty {
            let mut entry = json!({
                "id": item_id,
                "qty": 1,
                "uid": Uuid::new_v4().to_string()
            });
            if bound {
                entry["bound"] = json!(true);
            }
            if is_gear {
                entry["q"] = json!(0);
                entry["plus"] = json!(0);
            }
            inv.push(entry);
        }
    }
}

pub fn auto_accept_unlocked_quests(state: &AppState, ch: &mut Value) {
    let done: Vec<String> = ch
        .get("quests")
        .and_then(|q| q.get("done"))
        .and_then(|v| v.as_array())
        .map(|arr| {
            arr.iter()
                .filter_map(|x| x.as_str().map(|s| s.to_string()))
                .collect()
        })
        .unwrap_or_default();

    let active_keys: Vec<String> = ch
        .get("quests")
        .and_then(|q| q.get("active"))
        .and_then(|v| v.as_object())
        .map(|obj| obj.keys().cloned().collect())
        .unwrap_or_default();

    for q in &state.quests_catalog {
        let qid = match q.get("id").and_then(|v| v.as_str()) {
            Some(id) => id,
            None => continue,
        };
        if done.contains(&qid.to_string()) || active_keys.contains(&qid.to_string()) {
            continue;
        }
        let auto_acc = q
            .get("autoAccept")
            .and_then(|v| v.as_bool())
            .unwrap_or(false);
        if !auto_acc {
            continue;
        }
        let reqs = q
            .get("requires")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        if reqs.is_empty() {
            continue;
        }
        let all_met = reqs.iter().all(|r| {
            r.as_str()
                .map(|s| done.contains(&s.to_string()))
                .unwrap_or(false)
        });
        if all_met {
            let obj_len = q
                .get("objectives")
                .and_then(|v| v.as_array())
                .map(|a| a.len())
                .unwrap_or(1)
                .max(1);
            let zeros: Vec<Value> = (0..obj_len).map(|_| json!(0)).collect();
            if let Some(active_obj) = ch
                .get_mut("quests")
                .and_then(|q| q.get_mut("active"))
                .and_then(|v| v.as_object_mut())
            {
                active_obj.insert(qid.to_string(), Value::Array(zeros));
            }
        }
    }
}

pub fn grant_quest_rewards(state: &AppState, ch: &mut Value, q: &Value) {
    let multiplier = state.quest_reward_multiplier();
    let scaled_exp = |amount: i64| ((amount.max(0) as f64 * multiplier).round() as i64).max(0);
    let sect = ch
        .get("sect")
        .and_then(|v| v.as_str())
        .unwrap_or("thaiHu")
        .to_string();
    if let Some(rewards) = q.get("rewards").and_then(|v| v.as_object()) {
        if let Some(lt) = rewards.get("linhThach").and_then(|v| v.as_i64()) {
            let cur = ch.get("linhThach").and_then(|v| v.as_i64()).unwrap_or(0);
            ch["linhThach"] = json!(cur + lt);
        }
        if let Some(tv) = rewards.get("tuVi").and_then(|v| v.as_i64()) {
            let cur = ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
            ch["tuVi"] = json!(cur.saturating_add(scaled_exp(tv)));
        }
        if let Some(tv_pct) = rewards.get("tuViPct").and_then(|v| v.as_f64()) {
            let req = ch.get("tuViReq").and_then(|v| v.as_i64()).unwrap_or(18600) as f64;
            let add = (req * tv_pct * 0.1).round() as i64;
            let cur = ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
            ch["tuVi"] = json!(cur.saturating_add(scaled_exp(add.max(500))));
        }
        if let Some(items) = rewards.get("items").and_then(|v| v.as_array()) {
            for it in items {
                if let Some(id) = it.get("id").and_then(|v| v.as_str()) {
                    let qty = it.get("qty").and_then(|v| v.as_i64()).unwrap_or(1);
                    add_item_to_inventory(state, ch, id, qty, false);
                }
            }
        }
        if let Some(gears) = rewards.get("gear").and_then(|v| v.as_array()) {
            for g in gears {
                let slot = g.get("slot").and_then(|v| v.as_str()).unwrap_or("weapon");
                let tier = g.get("tier").and_then(|v| v.as_i64()).unwrap_or(1);
                let gear_id = if slot == "weapon" {
                    format!("wp_{}_{}", sect, tier)
                } else {
                    state
                        .items_catalog
                        .values()
                        .find(|it| {
                            it.get("kind").and_then(|v| v.as_str()) == Some("gear")
                                && it.get("slot").and_then(|v| v.as_str()) == Some(slot)
                                && it.get("tier").and_then(|v| v.as_i64()) == Some(tier)
                        })
                        .and_then(|it| it.get("id").and_then(|v| v.as_str()))
                        .unwrap_or("wp_thaiHu_1")
                        .to_string()
                };
                add_item_to_inventory(state, ch, &gear_id, 1, false);
            }
        }
    }
    check_auto_layer_up(state, ch);
}

pub fn check_auto_layer_up(state: &AppState, ch: &mut Value) {
    let mut layer = ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1);
    let mut tu_vi = ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
    let mut tu_vi_req = ch.get("tuViReq").and_then(|v| v.as_i64()).unwrap_or(18600);

    while layer < 9 && tu_vi >= tu_vi_req {
        tu_vi -= tu_vi_req;
        layer += 1;
        ch["layer"] = json!(layer);
        ch["tuVi"] = json!(tu_vi);
        let sp = ch.get("skillPoints").and_then(|v| v.as_i64()).unwrap_or(0);
        let ap = ch.get("attrPoints").and_then(|v| v.as_i64()).unwrap_or(0);
        ch["skillPoints"] = json!(sp + 1);
        ch["attrPoints"] = json!(ap + 4);
        state.recalculate_character_stats(ch);
        tu_vi_req = ch.get("tuViReq").and_then(|v| v.as_i64()).unwrap_or(18600);
    }
    state.recalculate_character_stats(ch);
}

pub fn complete_quest_by_id(state: &AppState, ch: &mut Value, quest_id: &str) -> Option<Value> {
    let q_def = state.quests_by_id.get(quest_id)?.clone();
    if !quest_is_complete(ch, &q_def) {
        return None;
    }
    let was_active = ch
        .get_mut("quests")
        .and_then(|q| q.get_mut("active"))
        .and_then(|v| v.as_object_mut())
        .and_then(|obj| obj.remove(quest_id))
        .is_some();

    if !was_active {
        return None;
    }

    if let Some(done_arr) = ch
        .get_mut("quests")
        .and_then(|q| q.get_mut("done"))
        .and_then(|v| v.as_array_mut())
    {
        if !done_arr.iter().any(|x| x.as_str() == Some(quest_id)) {
            done_arr.push(json!(quest_id));
        }
    }

    grant_quest_rewards(state, ch, &q_def);
    if q_def["type"] == "daily" {
        crate::systems::liveops::record_progress(
            state,
            ch,
            "daily",
            1,
            Utc::now().timestamp_millis(),
        );
    }
    auto_accept_unlocked_quests(state, ch);
    q_def.get("teleport").cloned()
}

fn quest_requirements_met(ch: &Value, q: &Value) -> bool {
    let done = ch["quests"]["done"].as_array();
    !done
        .map(|a| a.iter().any(|id| id.as_str() == q["id"].as_str()))
        .unwrap_or(false)
        && q.get("requires")
            .and_then(Value::as_array)
            .map(|reqs| {
                reqs.iter()
                    .all(|id| done.map(|a| a.contains(id)).unwrap_or(false))
            })
            .unwrap_or(true)
}

fn quest_is_complete(ch: &Value, q: &Value) -> bool {
    if !quest_requirements_met(ch, q) {
        return false;
    }
    let Some(id) = q.get("id").and_then(Value::as_str) else {
        return false;
    };
    let Some(progress) = ch["quests"]["active"].get(id).and_then(Value::as_array) else {
        return false;
    };
    let Some(objectives) = q.get("objectives").and_then(Value::as_array) else {
        return false;
    };
    objectives.iter().enumerate().all(|(i, objective)| {
        progress.get(i).and_then(Value::as_i64).unwrap_or(0)
            >= objective
                .get("count")
                .and_then(Value::as_i64)
                .unwrap_or(1)
                .max(1)
    })
}

pub fn record_quest_event(state: &AppState, ch: &mut Value, kind: &str) {
    let ids: Vec<String> = ch["quests"]["active"]
        .as_object()
        .map(|a| a.keys().cloned().collect())
        .unwrap_or_default();
    for id in ids {
        let Some(objectives) = state
            .quests_by_id
            .get(&id)
            .and_then(|q| q["objectives"].as_array())
        else {
            continue;
        };
        for (index, objective) in objectives.iter().enumerate() {
            if objective["kind"].as_str() != Some(kind) {
                continue;
            }
            let n = ch["quests"]["active"][&id][index].as_i64().unwrap_or(0);
            let required = objective["count"].as_i64().unwrap_or(1).max(1);
            ch["quests"]["active"][&id][index] = json!(n.saturating_add(1).min(required));
        }
    }
}

pub fn reject_action(tx: &mpsc::UnboundedSender<String>, text: &str) {
    send_room_msg(tx, "toast", json!({"kind": "error", "text": text}));
}

async fn line_info(state: &AppState, map: &str, current: u32) -> Value {
    let cfg = state.config.read().await.clone();
    let mut list = Vec::new();
    for line in 1..=cfg.lines_per_map.clamp(1, 100) {
        let room = state.rooms.get(&format!("{map}:{line}")).map(|r| r.clone());
        let n = if let Some(room) = room {
            room.read().await.players.len()
        } else {
            0
        };
        list.push(json!({"line":line,"n":n,"cap":cfg.max_players_per_line}));
    }
    json!({"line":current,"list":list})
}

fn sect_home_map(ch: &Value) -> String {
    let sect = ch["sect"].as_str().unwrap_or("thaiHu");
    let mut chars = sect.chars();
    format!(
        "sm{}{}",
        chars.next().unwrap_or('t').to_uppercase(),
        chars.as_str()
    )
}

fn garden_owner_id(instance: &str) -> Option<u64> {
    let digits = instance.strip_prefix('g')?;
    if digits.is_empty()
        || digits.len() > 10
        || digits.starts_with('0')
        || !digits.bytes().all(|b| b.is_ascii_digit())
    {
        return None;
    }
    digits.parse().ok().filter(|id| *id > 0)
}

fn garden_map_for_theme(theme: &str) -> &'static str {
    match theme {
        "tuyetMai" => "dongPhuTuyet",
        "thuPhong" => "dongPhuThu",
        "tinhHa" => "dongPhuTinh",
        _ => "dongPhu",
    }
}

fn is_garden_map(map: &str) -> bool {
    matches!(
        map,
        "dongPhu" | "dongPhuTuyet" | "dongPhuThu" | "dongPhuTinh"
    )
}

fn room_garden_instance(room: &MapRoom) -> Option<&str> {
    let suffix = room
        .room_id
        .strip_prefix(&format!("room_{}_", room.map_id))?;
    let instance = suffix.split('_').next()?;
    (instance.starts_with('w')
        || garden_owner_id(instance).is_some()
        || (room.map_id == "luanKiemDai" && instance.starts_with('a')))
    .then_some(instance)
}

pub(crate) fn character_matches_room(ch: &Value, room: &MapRoom) -> bool {
    ch["map"].as_str() == Some(room.map_id.as_str())
        && match room_garden_instance(room) {
            Some(instance) => ch["instance"].as_str() == Some(instance),
            None => ch["instance"].as_str().is_none_or(str::is_empty),
        }
}

async fn get_character_room(
    state: &AppState,
    map: &str,
    line: u32,
    instance: &str,
) -> Arc<RwLock<MapRoom>> {
    let private = (is_garden_map(map) && garden_owner_id(instance).is_some())
        || (map == "luanKiemDai" && instance.starts_with('a'))
        || instance.starts_with('w');
    if !private {
        return state.get_or_create_room(map, line).await;
    }
    let key = format!("{map}:{instance}:1");
    state
        .rooms
        .entry(key)
        .or_insert_with(|| {
            Arc::new(RwLock::new(MapRoom {
                room_id: format!("room_{map}_{instance}_1"),
                map_id: map.into(),
                line: 1,
                players: Default::default(),
                monsters: Default::default(),
                zones: Default::default(),
                next_short_n: 1,
                skill_pulses: Vec::new(),
                arena: None,
            }))
        })
        .clone()
}

async fn near_npc(
    state: &AppState,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    npc: &str,
) -> bool {
    let room = room_arc.read().await;
    let Some(p) = room.players.get(session_id).filter(|p| p.hp > 0) else {
        return false;
    };
    let resolved = if npc == "master" {
        format!("master_{}", p.sect)
    } else {
        npc.to_string()
    };
    state
        .maps
        .get(&room.map_id)
        .and_then(|m| m["npcs"].as_array())
        .map(|npcs| {
            npcs.iter().any(|n| {
                n["id"].as_str() == Some(resolved.as_str())
                    && (n["x"].as_f64().unwrap_or(-1000.0) - p.x)
                        .hypot(n["y"].as_f64().unwrap_or(-1000.0) - p.y)
                        <= 5.0
            })
        })
        .unwrap_or(false)
}

async fn near_npc_role(
    state: &AppState,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    role: &str,
) -> bool {
    let room = room_arc.read().await;
    let Some(p) = room
        .players
        .get(session_id)
        .filter(|p| p.hp > 0 && p.dead_at == 0)
    else {
        return false;
    };
    state
        .maps
        .get(&room.map_id)
        .and_then(|m| m["npcs"].as_array())
        .is_some_and(|npcs| {
            npcs.iter().any(|npc| {
                state
                    .npcs_catalog
                    .get(npc["id"].as_str().unwrap_or(""))
                    .is_some_and(|def| def["role"].as_str() == Some(role))
                    && (npc["x"].as_f64().unwrap_or(-1000.0) - p.x)
                        .hypot(npc["y"].as_f64().unwrap_or(-1000.0) - p.y)
                        <= 5.0
            })
        })
}

fn purchase_npc_item(
    state: &AppState,
    ch: &mut Value,
    npc: &str,
    item: &str,
    qty: i64,
) -> Result<(), &'static str> {
    if !(1..=999).contains(&qty) {
        return Err("Số lượng không hợp lệ.");
    }
    let offered = state
        .npcs_catalog
        .get(npc)
        .and_then(|n| n["shop"].as_array())
        .map(|a| a.iter().any(|v| v.as_str() == Some(item)))
        .unwrap_or(false);
    if !offered {
        return Err("Vật phẩm không có trong quầy hàng.");
    }
    let unit = state
        .items_catalog
        .get(item)
        .and_then(|i| i["price"].as_i64())
        .filter(|p| *p > 0)
        .ok_or("Giá bán không hợp lệ.")?;
    let cost = unit.checked_mul(qty).ok_or("Số lượng quá lớn.")?;
    let balance = ch["linhThach"].as_i64().unwrap_or(0);
    if balance < cost {
        return Err("Không đủ linh thạch.");
    }
    ch["linhThach"] = json!(balance - cost);
    add_item_to_inventory(state, ch, item, qty, false);
    Ok(())
}

fn learn_skill(state: &AppState, ch: &mut Value, id: &str, n: i64) -> Result<(), &'static str> {
    let def = state
        .skills_catalog
        .get(id)
        .ok_or("Võ công không tồn tại.")?;
    let realm = ch["realm"].as_i64().unwrap_or(0);
    let level = realm
        .saturating_mul(9)
        .saturating_add(ch["layer"].as_i64().unwrap_or(1))
        - 1;
    if def["sect"].as_str() != ch["sect"].as_str()
        || level < def["unlock"].as_i64().unwrap_or(i64::MAX)
    {
        return Err("Chưa thể học võ công này.");
    }
    let current = ch["skills"][id].as_i64().unwrap_or(0).max(0);
    let cap = def["maxLevel"].as_i64().unwrap_or(20).clamp(1, 100);
    if n <= 0 || n > cap - current {
        return Err("Số cấp võ công không hợp lệ.");
    }
    let free = ch["skillFree"].as_i64().unwrap_or(0).max(0);
    let points = ch["skillPoints"].as_i64().unwrap_or(0).max(0);
    if free.saturating_add(points) < n {
        return Err("Không đủ điểm võ công.");
    }
    let used_free = n.min(free);
    ch["skillFree"] = json!(free - used_free);
    ch["skillPoints"] = json!(points - (n - used_free));
    ch["skills"][id] = json!(current + n);
    Ok(())
}

pub fn record_monster_kill_for_quests(state: &AppState, ch: &mut Value, monster_kind: &str) {
    let now = Utc::now().timestamp_millis();
    crate::systems::liveops::record_progress(state, ch, "kill", 1, now);
    if let Some(monster) = state.monsters_catalog.get(monster_kind) {
        if monster["boss"].is_object() {
            crate::systems::liveops::record_progress(state, ch, "boss", 1, now);
        }
        if monster["worldBoss"].as_bool().unwrap_or(false) {
            crate::systems::liveops::record_progress(state, ch, "worldBoss", 1, now);
        }
    }
    if let Some(ll) = ch.get_mut("lichLuyen").and_then(|v| v.as_object_mut()) {
        let cur_n = ll.get("n").and_then(|v| v.as_i64()).unwrap_or(0);
        let need = ll.get("need").and_then(|v| v.as_i64()).unwrap_or(50);
        ll.insert("n".to_string(), json!((cur_n + 1).min(need)));
    }

    let active_ids: Vec<String> = ch
        .get("quests")
        .and_then(|q| q.get("active"))
        .and_then(|v| v.as_object())
        .map(|o| o.keys().cloned().collect())
        .unwrap_or_default();

    let mut to_autocomplete = Vec::new();

    for qid in active_ids {
        if let Some(q_def) = state.quests_by_id.get(&qid) {
            if let Some(objs) = q_def.get("objectives").and_then(|v| v.as_array()) {
                let mut all_done = true;
                for (idx, obj) in objs.iter().enumerate() {
                    let kind = obj.get("kind").and_then(|v| v.as_str()).unwrap_or("");
                    let target_mon = obj.get("monster").and_then(|v| v.as_str()).unwrap_or("");
                    let req_count = obj.get("count").and_then(|v| v.as_i64()).unwrap_or(1);

                    let cur_prog = ch
                        .get("quests")
                        .and_then(|q| q.get("active"))
                        .and_then(|a| a.get(&qid))
                        .and_then(|arr| arr.get(idx))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(0);

                    let mut next_prog = cur_prog;
                    if kind == "kill" && (target_mon == monster_kind || target_mon == "any") {
                        next_prog = (cur_prog + 1).min(req_count);
                        if let Some(arr) = ch
                            .get_mut("quests")
                            .and_then(|q| q.get_mut("active"))
                            .and_then(|a| a.get_mut(&qid))
                            .and_then(|v| v.as_array_mut())
                        {
                            if idx < arr.len() {
                                arr[idx] = json!(next_prog);
                            }
                        }
                    }
                    if next_prog < req_count {
                        all_done = false;
                    }
                }
                let auto_comp = q_def
                    .get("autoComplete")
                    .and_then(|v| v.as_bool())
                    .unwrap_or(false);
                if all_done && auto_comp {
                    to_autocomplete.push(qid);
                }
            }
        }
    }

    for qid in to_autocomplete {
        complete_quest_by_id(state, ch, &qid);
    }
}

async fn handle_socket(socket: WebSocket, room_name: String, state: Arc<AppState>) {
    let (mut ws_sender, mut ws_receiver) = socket.split();
    let (tx, mut rx) = mpsc::unbounded_channel::<String>();

    let mut writer_task = tokio::spawn(async move {
        while let Some(msg) = rx.recv().await {
            if rx.len() > 256
                || !matches!(
                    tokio::time::timeout(
                        std::time::Duration::from_secs(5),
                        ws_sender.send(Message::Text(msg))
                    )
                    .await,
                    Ok(Ok(()))
                )
            {
                break;
            }
        }
    });

    let mut joined_room: Option<Arc<RwLock<MapRoom>>> = None;
    let mut session_id = String::new();
    let mut account_id: u64 = 0;
    let mut session_token = String::new();
    let mut rate_window = std::time::Instant::now();
    let mut packet_count = 0_u32;

    while let Some(Ok(msg)) = ws_receiver.next().await {
        let text = match msg {
            Message::Text(t) => t,
            Message::Binary(b) => String::from_utf8_lossy(&b).to_string(),
            Message::Close(_) => break,
            _ => continue,
        };

        if rate_window.elapsed().as_secs() >= 1 {
            rate_window = std::time::Instant::now();
            packet_count = 0;
        }
        packet_count += 1;
        if packet_count > 80 || text.len() > 16 * 1024 {
            reject_action(&tx, "Gửi lệnh quá nhanh.");
            break;
        }

        let packet: Value = match serde_json::from_str(&text) {
            Ok(v) => v,
            Err(_) => continue,
        };

        let op = packet.get("_op").and_then(|v| v.as_str()).unwrap_or("");

        if op == "join" {
            if joined_room.is_some() {
                break;
            }
            let options = packet.get("options").cloned().unwrap_or_else(|| json!({}));
            let token = options.get("token").and_then(|v| v.as_str()).unwrap_or("");
            let requested_map = options
                .get("mapId")
                .and_then(|v| v.as_str())
                .unwrap_or("vanKhe");
            let join_cfg = state.config.read().await.clone();
            let line = options
                .get("line")
                .and_then(|v| v.as_u64())
                .unwrap_or(1)
                .clamp(1, u64::from(join_cfg.lines_per_map.clamp(1, 100)))
                as u32;

            let resolved_acc = if token.is_empty() {
                None
            } else {
                state.token_to_account.get(token).map(|r| *r)
            };
            account_id = match resolved_acc {
                Some(id) => id,
                None => 0,
            };

            if account_id == 0 {
                let err_pkt = json!({
                    "_op": "error",
                    "code": 4001,
                    "message": "Phiên đăng nhập không hợp lệ."
                });
                let _ = tx.send(err_pkt.to_string());
                break;
            }
            session_token = token.to_string();
            if state.active_sessions.contains_key(&account_id) {
                reject_action(&tx, "Tài khoản đang đăng nhập ở phiên khác.");
                break;
            }

            let arrival = state
                .mutate_persisted(|db| {
                    anyhow::ensure!(
                        db.accounts
                            .values()
                            .any(|a| a.id == account_id && !a.banned && a.token == token),
                        "Phiên đăng nhập không hợp lệ hoặc tài khoản bị khóa."
                    );
                    let ch = db
                        .characters
                        .get(&account_id)
                        .ok_or_else(|| anyhow::anyhow!("Chưa tạo nhân vật."))?;

                    let prev_map = ch
                        .get("map")
                        .and_then(|v| v.as_str())
                        .unwrap_or("vanKhe")
                        .to_string();
                    // A travel command updates the stored map first. Reconnecting cannot
                    // be used to skip quest portals or enter arbitrary instances.
                    let mut map_id = if state.maps.contains_key(&prev_map) {
                        prev_map.clone()
                    } else {
                        "vanKhe".to_string()
                    };
                    let mut instance = ch["instance"].as_str().unwrap_or("").to_string();
                    if is_garden_map(&map_id) {
                        let owner = garden_owner_id(&instance);
                        let valid =
                            owner
                                .and_then(|id| db.characters.get(&id))
                                .is_some_and(|owner| {
                                    owner["realm"].as_i64().unwrap_or(0) >= 3
                                        && garden_map_for_theme(
                                            owner["gv"]["theme"].as_str().unwrap_or("thanhSon"),
                                        ) == map_id
                                });
                        if !valid {
                            map_id = "vanKhe".into();
                            instance.clear();
                        }
                    } else if map_id == "luanKiemDai" {
                        if !crate::systems::arena::valid_instance(ch, &instance) {
                            map_id = "vanKhe".into();
                            instance.clear();
                        }
                    } else if instance.starts_with('w') {
                        if !crate::systems::social_economy::activity_instance(
                            ch,
                            &map_id,
                            &instance,
                            Utc::now().timestamp_millis(),
                        ) {
                            map_id = ch["svActivity"]["back"]["map"]
                                .as_str()
                                .filter(|m| state.maps.contains_key(*m))
                                .unwrap_or("vanKhe")
                                .to_owned();
                            instance.clear();
                        }
                    } else {
                        instance.clear();
                    }
                    let ch = db.characters.get_mut(&account_id).unwrap();
                    ch["instance"] = json!(instance);
                    let _ = requested_map;
                    if prev_map != map_id {
                        let spawn = state
                            .maps
                            .get(&map_id)
                            .and_then(|m| m.get("spawn"))
                            .and_then(|v| v.as_array())
                            .cloned()
                            .unwrap_or_else(|| vec![json!(11.5), json!(16.5)]);
                        let sx = spawn.first().and_then(|v| v.as_f64()).unwrap_or(11.5);
                        let sy = spawn.get(1).and_then(|v| v.as_f64()).unwrap_or(16.5);
                        ch["map"] = json!(map_id);
                        ch["x"] = json!(sx);
                        ch["y"] = json!(sy);
                    }

                    if let Some(vis) = ch.get_mut("visited").and_then(|v| v.as_array_mut()) {
                        if !vis.iter().any(|x| x.as_str() == Some(&map_id)) {
                            vis.push(json!(map_id));
                        }
                    }

                    state.recalculate_character_stats(ch);
                    crate::systems::liveops::record_login(
                        &state,
                        ch,
                        Utc::now().timestamp_millis(),
                    );
                    ch["svOnlineTickAt"] = json!(Utc::now().timestamp_millis());
                    Ok((ch.clone(), map_id, instance))
                })
                .await;
            let (ch_snapshot, map_id, instance) = match arrival {
                Ok(value) => value,
                Err(error) => {
                    let code = if error.to_string() == "Chưa tạo nhân vật." {
                        4002
                    } else {
                        4001
                    };
                    let _ = tx.send(
                        json!({"_op":"error","code":code,"message":error.to_string()}).to_string(),
                    );
                    break;
                }
            };

            session_id = state.next_session_id();
            match state.active_sessions.entry(account_id) {
                dashmap::mapref::entry::Entry::Occupied(_) => {
                    reject_action(&tx, "Tài khoản đang đăng nhập ở phiên khác.");
                    break;
                }
                dashmap::mapref::entry::Entry::Vacant(entry) => {
                    entry.insert(session_id.clone());
                }
            }
            let line = if instance.is_empty() { line } else { 1 };
            let room_arc = get_character_room(&state, &map_id, line, &instance).await;
            let mut room = room_arc.write().await;
            if let Some(owner_id) = garden_owner_id(&instance) {
                if account_id != owner_id
                    && room
                        .players
                        .values()
                        .filter(|p| p.account_id != owner_id && p.account_id != account_id)
                        .count()
                        >= 8
                {
                    reject_action(&tx, "Gia viên đã đủ tám khách ghé thăm.");
                    break;
                }
            }
            if room.players.len() >= join_cfg.max_players_per_line {
                reject_action(&tx, "Kênh đã đầy.");
                break;
            }
            let short_n = room.next_short_n;
            room.next_short_n += 1;

            let px = ch_snapshot
                .get("x")
                .and_then(|v| v.as_f64())
                .unwrap_or(11.5);
            let py = ch_snapshot
                .get("y")
                .and_then(|v| v.as_f64())
                .unwrap_or(16.5);
            let now_ms = Utc::now().timestamp_millis();
            let effects = combat_effects::restore(&state, &ch_snapshot["effects"], now_ms);
            let hp = ch_snapshot
                .get("hp")
                .and_then(|v| v.as_i64())
                .unwrap_or(249);
            let max_hp = combat_effects::effective_max_hp(
                &state,
                ch_snapshot["stats"]["maxHp"].as_i64().unwrap_or(249),
                &effects,
                now_ms,
            );
            let hp = hp.clamp(0, max_hp);
            let mp = ch_snapshot.get("mp").and_then(|v| v.as_i64()).unwrap_or(90);
            let max_mp = ch_snapshot["stats"]["maxMp"].as_i64().unwrap_or(90);
            let gender = ch_snapshot
                .get("appearance")
                .and_then(|a| a.get("gender"))
                .and_then(|v| v.as_str())
                .unwrap_or("nam")
                .to_string();
            let hair = ch_snapshot
                .get("appearance")
                .and_then(|a| a.get("hair"))
                .and_then(|v| v.as_i64())
                .unwrap_or(0);
            let hair_color = ch_snapshot
                .get("appearance")
                .and_then(|a| a.get("hairColor"))
                .and_then(|v| v.as_i64())
                .unwrap_or(0);
            let skin = ch_snapshot
                .get("appearance")
                .and_then(|a| a.get("skin"))
                .and_then(|v| v.as_i64())
                .unwrap_or(0);
            let look = format!("{}.{}.{}.{}", gender, hair, hair_color, skin);

            let entity = PlayerRoomEntity {
                session_id: session_id.clone(),
                account_id,
                auth_token: session_token.clone(),
                short_n,
                name: ch_snapshot
                    .get("name")
                    .and_then(|v| v.as_str())
                    .unwrap_or("Đạo Hữu")
                    .to_string(),
                x: px,
                y: py,
                sect: ch_snapshot
                    .get("sect")
                    .and_then(|v| v.as_str())
                    .unwrap_or("thaiHu")
                    .to_string(),
                realm: ch_snapshot
                    .get("realm")
                    .and_then(|v| v.as_i64())
                    .unwrap_or(0),
                layer: ch_snapshot
                    .get("layer")
                    .and_then(|v| v.as_i64())
                    .unwrap_or(1),
                hp,
                max_hp,
                mp,
                max_mp,
                action: if hp <= 0 {
                    "dead".to_string()
                } else {
                    String::new()
                },
                gender,
                guild: String::new(),
                look,
                avatar: ch_snapshot["avatar"]["on"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                frame: String::new(),
                outfit: ch_snapshot["cos"]["on"]["outfit"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                bg: String::new(),
                back: String::new(),
                spirit: String::new(),
                fxs: String::new(),
                ride: String::new(),
                pet: String::new(),
                ally: String::new(),
                title: ch_snapshot["titles"]["on"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                puppets: String::new(),
                color: 0,
                pk: 0,
                vip: 0,
                target_id: None,
                auto_combat: ch_snapshot
                    .get("auto")
                    .and_then(|v| v.as_bool())
                    .unwrap_or(false),
                meditate: false,
                last_attack_at: 0,
                combo_step: 0,
                dead_at: if hp <= 0 {
                    Utc::now().timestamp_millis()
                } else {
                    0
                },
                auto_skill_idx: 0,
                skill_cooldowns: std::collections::HashMap::new(),
                effects,
                last_move_at: Utc::now().timestamp_millis(),
                movement_credit: 1.5,
                tx: tx.clone(),
            };

            room.players.insert(session_id.clone(), entity.clone());
            let full_state = serialize_room_state(&room);
            let room_id = room.room_id.clone();
            let garden_occupancy = garden_owner_id(&instance).map(|owner_id| {
                (
                    owner_id,
                    room.players.values().any(|p| p.account_id == owner_id),
                    room.players
                        .values()
                        .filter(|p| p.account_id != owner_id)
                        .count(),
                )
            });

            let patch_pkt = json!({
                "_op": "patch",
                "players": {
                    &session_id: serialize_player_entity(&entity)
                }
            });
            for (other_sid, other_p) in &room.players {
                if other_sid != &session_id {
                    let _ = other_p.tx.send(patch_pkt.to_string());
                }
            }
            drop(room);

            let now_ms = Utc::now().timestamp_millis();
            let mut me_payload = ch_snapshot.clone();
            if let Some(obj) = me_payload.as_object_mut() {
                obj.insert("now".to_string(), json!(now_ms));
            }
            let wallet_payload = ch_snapshot.get("wallet").cloned().unwrap_or_else(|| {
                json!({"xu":0,"ngoc":0,"khoa":0,"ltThuong":0,"phieu":0,"topupVnd":0,"topupN":0,"firstPkgs":[],"cardUntil":0,"events":{}})
            });
            let mail_list = ch_snapshot
                .get("mail")
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            let mail_payload = json!({
                "unread": mail_list
                    .iter()
                    .filter(|mail| !mail.get("read").and_then(Value::as_bool).unwrap_or(false))
                    .count(),
                "list": mail_list
            });
            let boss_list = state.build_boss_list().await;
            let lines = line_info(&state, &map_id, line).await;
            let shop_payload = {
                let db = state.db.read().await;
                crate::systems::shop::view_with_stock(&state, &ch_snapshot, &db.shop_stock, now_ms)
                    .unwrap_or_else(|_| json!({"buys":{},"sold":{},"availableIds":[],"open":false}))
            };

            let mut welcome_pkt = json!({
                "_op": "welcome",
                "sessionId": session_id,
                "roomId": room_id,
                "name": room_name,
                "state": full_state,
                "messages": [
                    { "type": "me", "data": me_payload },
                    {
                        "type": "lines",
                        "data": lines
                    },
                    { "type": "wallet", "data": wallet_payload },
                    { "type": "liveContent", "data": {"trade":true,"ltVip":0} },
                    { "type": "shop", "data": shop_payload },
                    { "type": "mail", "data": mail_payload },
                    { "type": "bosses", "data": {"list": boss_list} },
                    { "type": "friends", "data": {"list": [], "reqs": []} },
                    { "type": "enemies", "data": {"list": []} },
                    { "type": "bounties", "data": {"list": []} }
                ]
            });

            if let Some((owner_id, owner_present, guests)) = garden_occupancy {
                let db = state.db.read().await;
                if let Some(owner) = db.characters.get(&owner_id) {
                    let garden = crate::systems::companion_home::garden_packet(
                        owner_id,
                        owner,
                        account_id,
                        &ch_snapshot,
                        now_ms,
                        owner_present,
                        guests,
                    );
                    welcome_pkt["messages"]
                        .as_array_mut()
                        .unwrap()
                        .push(json!({"type":"garden","data":garden}));
                }
            }

            let _ = tx.send(welcome_pkt.to_string());
            crate::systems::social_relationships::restore(&state, account_id, &tx).await;
            crate::systems::social_trade::restore(&state, account_id, &tx).await;
            joined_room = Some(room_arc);
            continue;
        }

        if op == "leave" {
            break;
        }

        if op == "msg" {
            {
                let db = state.db.read().await;
                if !db
                    .accounts
                    .values()
                    .any(|a| a.id == account_id && !a.banned && a.token == session_token)
                {
                    reject_action(&tx, "Phiên đăng nhập đã hết hiệu lực.");
                    break;
                }
            }
            let msg_type = packet.get("type").and_then(|v| v.as_str()).unwrap_or("");
            let data = packet.get("data").cloned().unwrap_or_else(|| json!({}));
            if let Some(ref room_arc) = joined_room {
                handle_client_message(
                    &state,
                    room_arc,
                    &session_id,
                    account_id,
                    &tx,
                    msg_type,
                    data,
                )
                .await;
            }
        }
    }

    if let Some(room_arc) = joined_room {
        crate::systems::arena::checkpoint(&state, &room_arc, Utc::now().timestamp_millis()).await;
        let mut room = room_arc.write().await;
        if room.map_id != crate::systems::arena::MAP {
            let result = state
                .mutate_persisted(|db| {
                    if let Some(player) = room.players.get(&session_id) {
                        if let Some(ch) = db
                            .characters
                            .get_mut(&player.account_id)
                            .filter(|ch| character_matches_room(ch, &room))
                        {
                            ch["hp"] = json!(player.hp);
                            ch["mp"] = json!(player.mp);
                            ch["x"] = json!(player.x);
                            ch["y"] = json!(player.y);
                            ch["effects"] = json!(combat_effects::serialize(
                                &player.effects,
                                Utc::now().timestamp_millis()
                            )
                            .as_object()
                            .map(|values| values.values().cloned().collect::<Vec<_>>())
                            .unwrap_or_default());
                        }
                    }
                    Ok(())
                })
                .await;
            if let Err(error) = result {
                tracing::error!(%error, account_id, "Could not commit disconnected player checkpoint");
            }
        }
        room.players.remove(&session_id);
        let remove_pkt = json!({
            "_op": "patch",
            "removedPlayers": [session_id]
        });
        broadcast_room_packet(&room, &remove_pkt);
    }
    if !session_id.is_empty() {
        state
            .active_sessions
            .remove_if(&account_id, |_, sid| sid == &session_id);
    }
    drop(tx);
    if tokio::time::timeout(std::time::Duration::from_secs(1), &mut writer_task)
        .await
        .is_err()
    {
        writer_task.abort();
    }
}

async fn handle_client_message(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: Value,
) {
    // Travel invalidates the old room immediately; clients must join the new
    // room before issuing any more gameplay commands from the old connection.
    {
        let room = room_arc.read().await;
        if !room
            .players
            .get(session_id)
            .map(|p| p.account_id == account_id)
            .unwrap_or(false)
        {
            return;
        }
        let db = state.db.read().await;
        if !db
            .characters
            .get(&account_id)
            .map(|ch| character_matches_room(ch, &room))
            .unwrap_or(false)
        {
            return;
        }
    }
    if matches!(msg_type, "phapTuong" | "ptCast") {
        crate::systems::phap_tuong::activate(state, room_arc, session_id, account_id, tx).await;
        return;
    }
    if msg_type == "arenaReady" {
        crate::systems::arena::ready(state, room_arc, session_id, account_id, tx).await;
        return;
    }
    if matches!(msg_type, "useItem" | "reviveHere" | "meditate")
        && room_arc.read().await.map_id == "luanKiemDai"
    {
        reject_action(
            tx,
            "Không thể dùng vật phẩm, hồi sinh hoặc đả tọa trong Luận Kiếm Đài.",
        );
        return;
    }
    if matches!(msg_type, "cast" | "attack") {
        let room = room_arc.read().await;
        if room.map_id == crate::systems::arena::MAP
            && room.arena.as_ref().is_none_or(|battle| {
                battle.settled || Utc::now().timestamp_millis() < battle.starts_at
            })
        {
            return;
        }
    }
    // Delegate to domain modules first
    if handle_cultivation_message(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        sync_room_character_stats(state, room_arc, session_id, account_id).await;
        return;
    }
    let service = match msg_type {
        "enhance" | "refine" | "socketOpen" | "gemSet" | "gemTake" | "gemFuse" | "inherit"
        | "smithCraft" | "reforge" => Some("smith"),
        "craft" => Some("alchemist"),
        "bankExpand" | "bankPut" | "bankTake" | "bankPutMaterials" | "bankTakeMaterials" => {
            Some("bank")
        }
        _ => None,
    };
    if let Some(role) = service {
        if !near_npc_role(state, room_arc, session_id, role).await {
            reject_action(
                tx,
                match role {
                    "smith" => "Hãy đến gần thợ rèn.",
                    "alchemist" => "Hãy đến gần Đan Sư.",
                    _ => "Hãy đến gần quản kho.",
                },
            );
            if msg_type == "smithCraft" {
                send_room_msg(
                    tx,
                    "smithResult",
                    json!({"at":data["at"],"ok":false,"made":[]}),
                );
            }
            return;
        }
    }
    if matches!(
        msg_type,
        "marketSell" | "marketBuy" | "marketCancel" | "arenaFight"
    ) {
        let room = room_arc.read().await;
        if !room.players.get(session_id).is_some_and(|p| {
            p.hp > 0
                && p.dead_at == 0
                && !combat_effects::flag(state, &p.effects, "stun", Utc::now().timestamp_millis())
        }) {
            reject_action(tx, "Không thể giao dịch lúc này.");
            return;
        }
    }
    if handle_inventory_smith_message(state, account_id, tx, msg_type, &data).await {
        sync_room_character_stats(state, room_arc, session_id, account_id).await;
        return;
    }
    if handle_companion_home_message(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        sync_room_character_stats(state, room_arc, session_id, account_id).await;
        return;
    }
    if handle_social_economy_message(state, account_id, tx, msg_type, &data).await {
        if !matches!(msg_type, "ltExchangeInfo" | "ltExchange") {
            sync_room_character_stats(state, room_arc, session_id, account_id).await;
        }
        return;
    }

    let now_ms = Utc::now().timestamp_millis();

    match msg_type {
        "ping" => {
            send_room_msg(tx, "pong", data);
        }

        "soulInfo" => {
            let db = state.db.read().await;
            if let Some(ch) = db.characters.get(&account_id) {
                send_room_msg(
                    tx,
                    "soulInfo",
                    json!({
                        "enabled":false,
                        "at":now_ms,
                        "karma":ch["pk"]["karma"].as_i64().unwrap_or(0),
                        "markers":[]
                    }),
                );
            }
        }

        "pos" => {
            let x = data.get("x").and_then(|v| v.as_f64());
            let y = data.get("y").and_then(|v| v.as_f64());
            if let (Some(nx), Some(ny)) = (x, y) {
                let mut room = room_arc.write().await;
                let bounds = state.maps.get(&room.map_id);
                let width = bounds.and_then(|m| m["w"].as_f64()).unwrap_or(64.0);
                let height = bounds.and_then(|m| m["h"].as_f64()).unwrap_or(64.0);
                let mut p_val = None;
                let base_speed = {
                    let db = state.db.read().await;
                    db.characters
                        .get(&account_id)
                        .and_then(|ch| ch["stats"]["speed"].as_f64())
                        .unwrap_or(4.6)
                };
                if let Some(p) = room.players.get_mut(session_id) {
                    let elapsed =
                        now_ms.saturating_sub(p.last_move_at).clamp(0, 2_000) as f64 / 1000.0;
                    let speed = (base_speed
                        * (1.0 + combat_effects::modifier(state, &p.effects, "speedPct", now_ms)))
                    .clamp(0.0, 30.0);
                    p.movement_credit =
                        (p.movement_credit + elapsed * speed).min((speed * 0.45).max(0.1));
                    p.last_move_at = now_ms;
                    let distance = (nx - p.x).hypot(ny - p.y);
                    if p.hp <= 0
                        || combat_effects::flag(state, &p.effects, "stun", now_ms)
                        || combat_effects::flag(state, &p.effects, "root", now_ms)
                        || !nx.is_finite()
                        || !ny.is_finite()
                        || nx < 0.0
                        || ny < 0.0
                        || nx >= width
                        || ny >= height
                        || distance > p.movement_credit
                    {
                        send_room_msg(tx, "correct", json!({"x":p.x,"y":p.y}));
                        return;
                    }
                    if commit_character(state, account_id, tx, |ch| {
                        ch["x"] = json!(nx);
                        ch["y"] = json!(ny);
                        Ok(())
                    })
                    .await
                    .is_none()
                    {
                        send_room_msg(tx, "correct", json!({"x":p.x,"y":p.y}));
                        return;
                    }
                    p.movement_credit -= distance;
                    p.x = nx;
                    p.y = ny;
                    if p.meditate {
                        p.meditate = false;
                        p.action.clear();
                    }
                    p_val = Some(serialize_player_entity(p));
                }
                if let Some(pv) = p_val {
                    let pkt = json!({
                        "_op": "patch",
                        "players": { session_id: pv }
                    });
                    broadcast_room_packet(&room, &pkt);
                }
            }
        }

        "view" => {}

        "target" => {
            let tid = data
                .get("id")
                .and_then(|v| v.as_str())
                .map(|s| s.to_string())
                .filter(|s| !s.is_empty());
            let mut room = room_arc.write().await;
            if let Some(p) = room.players.get_mut(session_id) {
                p.target_id = tid;
            }
        }

        "auto" => {
            let mut room = room_arc.write().await;
            let current_auto = room
                .players
                .get(session_id)
                .map(|p| p.auto_combat)
                .unwrap_or(false);
            let on = if data
                .get("toggle")
                .and_then(|v| v.as_bool())
                .unwrap_or(false)
            {
                !current_auto
            } else {
                data.get("on")
                    .and_then(|v| v.as_bool())
                    .unwrap_or(!current_auto)
            };
            if commit_character(state, account_id, tx, |ch| {
                ch["auto"] = json!(on);
                if let Some(hunt) = data["hunt"]
                    .as_str()
                    .filter(|hunt| ["near", "player", "boss"].contains(hunt))
                {
                    if !ch["autoCfg"].is_object() {
                        ch["autoCfg"] = json!({});
                    }
                    ch["autoCfg"]["hunt"] = json!(hunt);
                }
                Ok(())
            })
            .await
            .is_none()
            {
                return;
            }
            if let Some(p) = room.players.get_mut(session_id) {
                p.auto_combat = on;
                if on && p.meditate {
                    p.meditate = false;
                    p.action.clear();
                }
            }
            drop(room);
            send_room_msg(tx, "me", json!({"auto": on, "now": now_ms}));
        }

        "autoCfg" => {
            if let Some(updated) = commit_character(state, account_id, tx, |ch| {
                if !ch["autoCfg"].is_object() {
                    ch["autoCfg"] = json!({});
                }
                if let Some(cfg) = ch.get_mut("autoCfg").and_then(|v| v.as_object_mut()) {
                    if let Some(in_obj) = data.as_object() {
                        for (k, v) in in_obj {
                            cfg.insert(k.clone(), v.clone());
                        }
                    }
                }
                Ok(ch.get("autoCfg").cloned().unwrap_or_else(|| json!({})))
            })
            .await
            {
                send_room_msg(tx, "me", json!({"autoCfg": updated, "now": now_ms}));
            }
        }

        "meditate" => {
            let mut room = room_arc.write().await;
            let mut p_snap = None;
            if let Some(p) = room.players.get_mut(session_id) {
                if !p.meditate
                    && commit_character(state, account_id, tx, |ch| {
                        ch["auto"] = json!(false);
                        Ok(())
                    })
                    .await
                    .is_none()
                {
                    return;
                }
                p.meditate = !p.meditate;
                if p.meditate {
                    p.auto_combat = false;
                    p.action = "meditate".to_string();
                } else {
                    p.action.clear();
                }
                p_snap = Some((p.meditate, serialize_player_entity(p)));
            }
            if let Some((med, pv)) = p_snap {
                let pkt = json!({
                    "_op": "patch",
                    "players": { session_id: pv }
                });
                broadcast_room_packet(&room, &pkt);
                drop(room);
                if med {
                    send_room_msg(tx, "me", json!({"auto": false, "now": now_ms}));
                }
            }
        }

        "cast" => {
            let skill_id = data
                .get("id")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            let target_arg = data
                .get("target")
                .and_then(|v| v.as_str())
                .map(|s| s.to_string());
            execute_skill_cast(
                state, room_arc, session_id, account_id, tx, &skill_id, target_arg,
            )
            .await;
        }

        "originPick" => {
            let raw_origin = data.get("id").and_then(|v| v.as_str()).unwrap_or("coNhi");
            let origin_id =
                if ["thuSinh", "thoSan", "duocDong", "coNhi", "theGia"].contains(&raw_origin) {
                    raw_origin.to_string()
                } else {
                    "coNhi".to_string()
                };
            if let Some(me_val) = commit_character(state, account_id, tx, |ch| {
                anyhow::ensure!(
                    ch["originPending"].as_bool() == Some(true),
                    "Đã chọn xuất thân."
                );
                ch["origin"] = json!(origin_id);
                ch["originPending"] = json!(false);
                let cur_lt = ch.get("linhThach").and_then(|v| v.as_i64()).unwrap_or(0);
                ch["linhThach"] = json!(cur_lt
                    .checked_add(200)
                    .ok_or_else(|| anyhow::anyhow!("Linh thạch vượt giới hạn."))?);
                state.recalculate_character_stats(ch);
                Ok(ch.clone())
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
            }
        }

        "talk" => {
            let npc_id = data
                .get("npc")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            if !near_npc(state, room_arc, session_id, &npc_id).await {
                reject_action(tx, "Cần đứng gần NPC.");
                return;
            }
            let result = state
                .mutate_persisted(|db| {
                    if let Some(ch) = db.characters.get_mut(&account_id) {
                        let active_ids: Vec<String> = ch
                            .get("quests")
                            .and_then(|q| q.get("active"))
                            .and_then(|v| v.as_object())
                            .map(|o| o.keys().cloned().collect())
                            .unwrap_or_default();

                        let mut to_complete = Vec::new();
                        for qid in active_ids {
                            if let Some(q_def) = state.quests_by_id.get(&qid) {
                                if let Some(objs) =
                                    q_def.get("objectives").and_then(|v| v.as_array())
                                {
                                    let mut all_done = true;
                                    for (idx, obj) in objs.iter().enumerate() {
                                        let kind =
                                            obj.get("kind").and_then(|v| v.as_str()).unwrap_or("");
                                        let target_npc =
                                            obj.get("npc").and_then(|v| v.as_str()).unwrap_or("");
                                        let matches_npc = target_npc == npc_id
                                            || (target_npc == "master"
                                                && npc_id
                                                    == format!(
                                                        "master_{}",
                                                        ch["sect"].as_str().unwrap_or("thaiHu")
                                                    ));
                                        if kind == "talk" && matches_npc {
                                            if let Some(arr) = ch
                                                .get_mut("quests")
                                                .and_then(|q| q.get_mut("active"))
                                                .and_then(|a| a.get_mut(&qid))
                                                .and_then(|v| v.as_array_mut())
                                            {
                                                if idx < arr.len() {
                                                    arr[idx] = json!(1);
                                                }
                                            }
                                        }
                                        let cur = ch
                                            .get("quests")
                                            .and_then(|q| q.get("active"))
                                            .and_then(|a| a.get(&qid))
                                            .and_then(|arr| arr.get(idx))
                                            .and_then(|v| v.as_i64())
                                            .unwrap_or(0);
                                        let req =
                                            obj.get("count").and_then(|v| v.as_i64()).unwrap_or(1);
                                        if cur < req {
                                            all_done = false;
                                        }
                                    }
                                    if all_done
                                        && q_def
                                            .get("autoComplete")
                                            .and_then(|v| v.as_bool())
                                            .unwrap_or(false)
                                    {
                                        to_complete.push(qid);
                                    }
                                }
                            }
                        }
                        for qid in to_complete {
                            complete_quest_by_id(state, ch, &qid);
                        }
                        let quests_val = ch.get("quests").cloned().unwrap_or_else(|| json!({}));
                        Ok(Some(quests_val))
                    } else {
                        Ok(None)
                    }
                })
                .await;
            match result {
                Ok(Some(quests)) => {
                    send_room_msg(tx, "me", json!({"quests": quests, "now": now_ms}))
                }
                Ok(None) => {}
                Err(error) => {
                    tracing::error!(%error, account_id, "Could not commit NPC conversation");
                    reject_action(tx, "Chưa lưu được nhiệm vụ. Hãy thử lại.");
                }
            }
        }

        "questAccept" => {
            let qid = data
                .get("id")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            if let Some(q_def) = state.quests_by_id.get(&qid) {
                let giver = q_def["giver"].as_str().unwrap_or("");
                if !near_npc(state, room_arc, session_id, giver).await {
                    reject_action(tx, "Cần đứng gần người giao nhiệm vụ.");
                    return;
                }
                let obj_len = q_def
                    .get("objectives")
                    .and_then(|v| v.as_array())
                    .map(|a| a.len())
                    .unwrap_or(1)
                    .max(1);
                let zeros: Vec<Value> = (0..obj_len).map(|_| json!(0)).collect();
                if let Some(quests_val) = commit_character(state, account_id, tx, |ch| {
                    anyhow::ensure!(
                        quest_requirements_met(ch, q_def)
                            && ch["quests"]["active"].get(&qid).is_none(),
                        "Chưa thể nhận nhiệm vụ này."
                    );
                    let active = ch
                        .get_mut("quests")
                        .and_then(|q| q.get_mut("active"))
                        .and_then(|v| v.as_object_mut())
                        .ok_or_else(|| anyhow::anyhow!("Dữ liệu nhiệm vụ không hợp lệ."))?;
                    active.insert(qid, Value::Array(zeros));
                    Ok(ch.get("quests").cloned().unwrap_or_else(|| json!({})))
                })
                .await
                {
                    send_room_msg(tx, "me", json!({"quests": quests_val, "now": now_ms}));
                }
            }
        }

        "questTurnIn" => {
            let qid = data
                .get("id")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            let Some(q_def) = state.quests_by_id.get(&qid) else {
                return;
            };
            if !near_npc(
                state,
                room_arc,
                session_id,
                q_def["turnIn"].as_str().unwrap_or(""),
            )
            .await
            {
                reject_action(tx, "Cần đứng gần người nhận nhiệm vụ.");
                return;
            }
            if let Some((me_val, travel_map)) = commit_character(state, account_id, tx, |ch| {
                anyhow::ensure!(quest_is_complete(ch, q_def), "Chưa hoàn thành nhiệm vụ.");
                let tp = complete_quest_by_id(state, ch, &qid);
                let mut travel_map = None;
                if let Some(tp_obj) = tp {
                    if let Some(raw_map) = tp_obj.get("map").and_then(|v| v.as_str()) {
                        let destination = if tp_obj["sonMon"].as_bool().unwrap_or(false) {
                            sect_home_map(ch)
                        } else {
                            raw_map.to_string()
                        };
                        let dest_map = destination.as_str();
                        let tx_pos = if tp_obj["sonMon"].as_bool().unwrap_or(false) {
                            state
                                .maps
                                .get(dest_map)
                                .and_then(|m| m["spawn"][0].as_f64())
                                .unwrap_or(22.0)
                        } else {
                            tp_obj.get("x").and_then(|v| v.as_f64()).unwrap_or(20.0)
                        };
                        let ty_pos = if tp_obj["sonMon"].as_bool().unwrap_or(false) {
                            state
                                .maps
                                .get(dest_map)
                                .and_then(|m| m["spawn"][1].as_f64())
                                .unwrap_or(18.5)
                        } else {
                            tp_obj.get("y").and_then(|v| v.as_f64()).unwrap_or(20.0)
                        };
                        ch["map"] = json!(dest_map);
                        ch["instance"] = json!("");
                        ch["x"] = json!(tx_pos);
                        ch["y"] = json!(ty_pos);
                        travel_map = Some(dest_map.to_string());
                    }
                }
                Ok((ch.clone(), travel_map))
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
                if let Some(dest) = travel_map {
                    send_room_msg(
                        tx,
                        "travel",
                        json!({"map": dest, "instance": "", "line": 1}),
                    );
                }
            }
        }

        "questAbandon" => {
            let qid = data
                .get("id")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            if let Some(quests_val) = commit_character(state, account_id, tx, |ch| {
                if let Some(active) = ch
                    .get_mut("quests")
                    .and_then(|q| q.get_mut("active"))
                    .and_then(|v| v.as_object_mut())
                {
                    active.remove(&qid);
                }
                Ok(ch.get("quests").cloned().unwrap_or_else(|| json!({})))
            })
            .await
            {
                send_room_msg(tx, "me", json!({"quests": quests_val, "now": now_ms}));
            }
        }

        "portal" => {
            let idx = data.get("index").and_then(|v| v.as_u64()).unwrap_or(0) as usize;
            let room = room_arc.read().await;
            let map_id = room.map_id.clone();
            let line = room.line;
            let position = room
                .players
                .get(session_id)
                .filter(|p| p.hp > 0)
                .map(|p| (p.x, p.y));
            drop(room);

            if let Some(map_def) = state.maps.get(&map_id) {
                if let Some(portal) = map_def
                    .get("portals")
                    .and_then(|v| v.as_array())
                    .and_then(|arr| arr.get(idx))
                {
                    let Some((px, py)) = position else {
                        return;
                    };
                    let x = portal["x"].as_f64().unwrap_or(-1000.0);
                    let y = portal["y"].as_f64().unwrap_or(-1000.0);
                    let w = portal["w"].as_f64().unwrap_or(1.0);
                    let h = portal["h"].as_f64().unwrap_or(1.0);
                    if px < x - 1.5 || px > x + w + 1.5 || py < y - 1.5 || py > y + h + 1.5 {
                        reject_action(tx, "Cần đứng gần cổng dịch chuyển.");
                        return;
                    }
                    if let Some(to_map) = portal.get("to").and_then(|v| v.as_str()) {
                        let tx_pos = portal.get("tx").and_then(|v| v.as_f64()).unwrap_or(15.0);
                        let ty_pos = portal.get("ty").and_then(|v| v.as_f64()).unwrap_or(15.0);
                        if let Some(destination) = commit_character(state, account_id, tx, |ch| {
                            if let Some(qid) = portal["requireQuest"].as_str() {
                                anyhow::ensure!(
                                    ch["quests"]["done"]
                                        .as_array()
                                        .map(|a| a.iter().any(|q| q.as_str() == Some(qid)))
                                        .unwrap_or(false),
                                    "Chưa hoàn thành nhiệm vụ mở cổng."
                                );
                            }
                            let destination = if to_map == "sonMon" {
                                sect_home_map(ch)
                            } else {
                                to_map.to_string()
                            };
                            anyhow::ensure!(
                                state.maps.contains_key(&destination),
                                "Bản đồ chưa mở."
                            );
                            let (tx_pos, ty_pos) = if to_map == "sonMon" {
                                (
                                    state.maps[&destination]["spawn"][0]
                                        .as_f64()
                                        .unwrap_or(22.0),
                                    state.maps[&destination]["spawn"][1]
                                        .as_f64()
                                        .unwrap_or(18.5),
                                )
                            } else {
                                (tx_pos, ty_pos)
                            };
                            ch["map"] = json!(destination);
                            ch["instance"] = json!("");
                            ch["x"] = json!(tx_pos);
                            ch["y"] = json!(ty_pos);
                            Ok(destination)
                        })
                        .await
                        {
                            send_room_msg(
                                tx,
                                "travel",
                                json!({"map":destination,"instance":"","line":line}),
                            );
                        }
                    }
                }
            }
        }

        "teleport" => {
            let room = room_arc.read().await;
            let cur_map = room.map_id.clone();
            let line = room.line;
            drop(room);

            let target_map = data
                .get("map")
                .and_then(|v| v.as_str())
                .unwrap_or(&cur_map)
                .to_string();
            if !state.maps.contains_key(&target_map) {
                return;
            }
            let map_def = state.maps.get(&target_map).unwrap();
            if map_def["instanced"].as_bool().unwrap_or(false)
                || map_def["hidden"].as_bool().unwrap_or(false)
            {
                reject_action(tx, "Không thể dịch chuyển vào phụ bản.");
                return;
            }
            let spawn = map_def
                .get("spawn")
                .and_then(|v| v.as_array())
                .cloned()
                .unwrap_or_else(|| vec![json!(15.0), json!(15.0)]);
            let mut dest_x = spawn.first().and_then(Value::as_f64).unwrap_or(15.0);
            let mut dest_y = spawn.get(1).and_then(Value::as_f64).unwrap_or(15.0);

            if let Some(npc_id) = data.get("npc").and_then(|v| v.as_str()) {
                if let Some(npcs) = map_def.get("npcs").and_then(|v| v.as_array()) {
                    if let Some(npc_entry) = npcs
                        .iter()
                        .find(|n| n.get("id").and_then(|v| v.as_str()) == Some(npc_id))
                    {
                        dest_x = npc_entry
                            .get("x")
                            .and_then(|v| v.as_f64())
                            .unwrap_or(dest_x);
                        dest_y = npc_entry
                            .get("y")
                            .and_then(|v| v.as_f64())
                            .unwrap_or(dest_y)
                            + 1.2;
                    }
                }
            }

            if commit_character(state, account_id, tx, |ch| {
                let visited = ch["visited"]
                    .as_array()
                    .map(|a| a.iter().any(|v| v.as_str() == Some(target_map.as_str())))
                    .unwrap_or(false);
                anyhow::ensure!(
                    target_map == cur_map || visited,
                    "Chưa khám phá bản đồ này."
                );
                ch["map"] = json!(target_map);
                ch["instance"] = json!("");
                ch["x"] = json!(dest_x);
                ch["y"] = json!(dest_y);
                Ok(())
            })
            .await
            .is_none()
            {
                return;
            }

            if target_map != cur_map {
                send_room_msg(
                    tx,
                    "travel",
                    json!({"map": target_map, "instance": "", "line": line}),
                );
            } else {
                let mut room = room_arc.write().await;
                let mut pv = None;
                if let Some(p) = room.players.get_mut(session_id) {
                    p.x = dest_x;
                    p.y = dest_y;
                    pv = Some(serialize_player_entity(p));
                }
                if let Some(p_state) = pv {
                    broadcast_room_packet(
                        &room,
                        &json!({"_op": "patch", "players": { session_id: p_state }}),
                    );
                }
                send_room_msg(
                    tx,
                    "correct",
                    json!({"x": dest_x, "y": dest_y, "teleport": true}),
                );
            }
        }

        "lineList" => {
            let room = room_arc.read().await;
            let line = room.line;
            let map = room.map_id.clone();
            drop(room);
            send_room_msg(tx, "lines", line_info(state, &map, line).await);
        }

        "lineGo" => {
            let limit = state.config.read().await.lines_per_map.clamp(1, 100);
            let new_line = data
                .get("line")
                .and_then(|v| v.as_u64())
                .unwrap_or(1)
                .clamp(1, u64::from(limit)) as u32;
            let room = room_arc.read().await;
            let cur_map = room.map_id.clone();
            drop(room);
            send_room_msg(
                tx,
                "travel",
                json!({"map": cur_map, "instance": "", "line": new_line}),
            );
        }

        "equip" => {
            let uid = data.get("uid").and_then(|v| v.as_str()).unwrap_or("");
            if let Some(me_val) = commit_character(state, account_id, tx, |ch| {
                let mut found_idx = None;
                if let Some(inv) = ch.get("inventory").and_then(|v| v.as_array()) {
                    for (i, item) in inv.iter().enumerate() {
                        if item.get("uid").and_then(|v| v.as_str()) == Some(uid) {
                            found_idx = Some(i);
                            break;
                        }
                    }
                }
                if let Some(idx) = found_idx {
                    let owned = &ch["inventory"][idx];
                    let def = owned["id"]
                        .as_str()
                        .and_then(|id| state.items_catalog.get(id))
                        .ok_or_else(|| anyhow::anyhow!("Vật phẩm không hợp lệ."))?;
                    let level = ch["realm"].as_i64().unwrap_or(0) * 9
                        + ch["layer"].as_i64().unwrap_or(1)
                        - 1;
                    if def["kind"].as_str() != Some("gear")
                        || owned["qty"].as_i64().unwrap_or(1) != 1
                        || level < def["reqLevel"].as_i64().unwrap_or(0)
                        || def
                            .get("sect")
                            .and_then(Value::as_str)
                            .map(|s| Some(s) != ch["sect"].as_str())
                            .unwrap_or(false)
                    {
                        anyhow::bail!("Không thể trang bị vật phẩm này.");
                    }
                    let item = ch["inventory"].as_array_mut().unwrap().remove(idx);
                    let item_id = item.get("id").and_then(|v| v.as_str()).unwrap_or("");
                    let slot = state
                        .items_catalog
                        .get(item_id)
                        .and_then(|it| it.get("slot"))
                        .and_then(|v| v.as_str())
                        .unwrap_or("weapon")
                        .to_string();
                    let slot_key = if item_id.starts_with("macNgoc") {
                        "jade".to_string()
                    } else {
                        slot
                    };

                    let equipment = ch
                        .get_mut("equipment")
                        .and_then(|v| v.as_object_mut())
                        .ok_or_else(|| anyhow::anyhow!("Dữ liệu trang bị không hợp lệ."))?;
                    if let Some(prev) = equipment.insert(slot_key, item) {
                        if prev.is_object() {
                            ch["inventory"].as_array_mut().unwrap().push(prev);
                        }
                    }
                    state.recalculate_character_stats(ch);
                    record_quest_event(state, ch, "equip");
                    Ok(ch.clone())
                } else {
                    anyhow::bail!("Không tìm thấy trang bị.")
                }
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
            }
        }

        "unequip" => {
            let slot = data.get("slot").and_then(|v| v.as_str()).unwrap_or("");
            if let Some(me_val) = commit_character(state, account_id, tx, |ch| {
                if let Some(item) = ch
                    .get_mut("equipment")
                    .and_then(|v| v.as_object_mut())
                    .and_then(|eq| eq.remove(slot))
                {
                    if item.is_object() {
                        crate::systems::inventory_smith::insert_owned_item(state, ch, item)
                            .map_err(anyhow::Error::msg)?;
                    }
                    state.recalculate_character_stats(ch);
                }
                Ok(ch.clone())
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
            }
        }

        "useItem" => {
            let uid = data.get("uid").and_then(|v| v.as_str()).unwrap_or("");
            let use_n = data.get("n").and_then(|v| v.as_i64()).unwrap_or(1).max(1);
            let mut room = room_arc.write().await;
            let Some(player) = room
                .players
                .get(session_id)
                .filter(|p| p.hp > 0 && p.dead_at == 0)
            else {
                return;
            };
            let live_hp = player.hp;
            let live_mp = player.mp;
            let live_effects = player.effects.clone();
            let result = state
                .mutate_persisted(|db| {
                    let ch = db
                        .characters
                        .get_mut(&account_id)
                        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                    let idx = ch["inventory"]
                        .as_array()
                        .and_then(|inv| inv.iter().position(|item| item["uid"] == uid))
                        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy vật phẩm."))?;
                    let item_id = ch["inventory"][idx]["id"]
                        .as_str()
                        .unwrap_or("")
                        .to_string();
                    let def = state
                        .items_catalog
                        .get(&item_id)
                        .ok_or_else(|| anyhow::anyhow!("Vật phẩm không hợp lệ."))?;
                    let required = def["reqLevel"].as_i64().unwrap_or(0);
                    let level = ch["realm"]
                        .as_i64()
                        .unwrap_or(0)
                        .saturating_mul(9)
                        .saturating_add(ch["layer"].as_i64().unwrap_or(1).max(1))
                        .saturating_sub(1);
                    anyhow::ensure!(level >= required, "Cảnh giới chưa đủ để sử dụng vật phẩm.");
                    let hp_pct = def["use"]["hpPct"].as_f64().unwrap_or(0.0).clamp(0.0, 1.0);
                    let mp_pct = def["use"]["mpPct"].as_f64().unwrap_or(0.0).clamp(0.0, 1.0);
                    anyhow::ensure!(
                        def["kind"].as_str() == Some("consumable")
                            && !ch["inventory"][idx]["locked"].as_bool().unwrap_or(false),
                        "Vật phẩm đang khóa hoặc không thể sử dụng."
                    );
                    let cur_qty = ch["inventory"][idx]
                        .get("qty")
                        .and_then(|v| v.as_i64())
                        .unwrap_or(1);
                    let consumed = use_n.min(cur_qty).min(999);
                    anyhow::ensure!(consumed > 0, "Số lượng vật phẩm không hợp lệ.");
                    let garden_used = crate::systems::companion_home::use_garden_item(
                        ch, &item_id, consumed, now_ms,
                    )?;
                    let companion_used = crate::systems::companion_home::use_companion_item(
                        state, ch, &item_id, consumed, now_ms,
                    )?;
                    let expected_effect = match item_id.as_str() {
                        "tatHanhPhu" => Some("haste"),
                        "hoThanDan" => Some("hoThan"),
                        "lietHoaDan" => Some("lietHoa"),
                        "tinhTamDan" => Some("tinhTam"),
                        "hoiXuanDan" => Some("hoiXuan"),
                        "tatPhongDan" => Some("tatPhong"),
                        "thietCotDan" => Some("thietCot"),
                        _ => None,
                    };
                    let use_effect = expected_effect
                        .filter(|id| def["use"]["effect"]["id"].as_str() == Some(*id))
                        .filter(|id| state.mechanics_raw["effects"][*id]["kind"] == "buff")
                        .map(|id| (id, def["use"]["effect"].clone()));
                    let effect_extends = use_effect.as_ref().is_some_and(|(id, _)| {
                        state.mechanics_raw["effects"][*id]["extend"]
                            .as_bool()
                            .unwrap_or(false)
                    });
                    let consumed = if use_effect.is_some() && !effect_extends {
                        1
                    } else {
                        consumed
                    };
                    anyhow::ensure!(
                        garden_used
                            || companion_used
                            || hp_pct > 0.
                            || mp_pct > 0.
                            || use_effect.is_some(),
                        "Vật phẩm này chưa hỗ trợ sử dụng."
                    );
                    ch["hp"] = json!(live_hp);
                    ch["mp"] = json!(live_mp);
                    if !companion_used {
                        if cur_qty <= consumed {
                            ch["inventory"].as_array_mut().unwrap().remove(idx);
                        } else {
                            ch["inventory"][idx]["qty"] = json!(cur_qty - consumed);
                        }
                    }

                    let max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(249);
                    let max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(90);

                    if hp_pct > 0.0 {
                        let cur_hp = ch.get("hp").and_then(|v| v.as_i64()).unwrap_or(max_hp);
                        ch["hp"] = json!(cur_hp
                            .saturating_add(
                                (((max_hp as f64) * hp_pct).round() as i64)
                                    .saturating_mul(consumed)
                            )
                            .min(max_hp));
                    }
                    if mp_pct > 0.0 {
                        let cur_mp = ch.get("mp").and_then(|v| v.as_i64()).unwrap_or(max_mp);
                        ch["mp"] = json!(cur_mp
                            .saturating_add(
                                (((max_mp as f64) * mp_pct).round() as i64)
                                    .saturating_mul(consumed)
                            )
                            .min(max_mp));
                    }

                    let mut effects = live_effects.clone();
                    if let Some((effect_id, mut spec)) = use_effect {
                        let duration = spec["durationMs"].as_i64().unwrap_or(0);
                        let effect_def = &state.mechanics_raw["effects"][effect_id];
                        let duration = if effect_def["extend"].as_bool().unwrap_or(false) {
                            duration.saturating_mul(consumed)
                        } else {
                            duration
                        };
                        anyhow::ensure!(duration > 0, "Thời hạn hiệu ứng không hợp lệ.");
                        spec["durationMs"] = json!(duration);
                        anyhow::ensure!(
                            crate::systems::combat_effects::apply(
                                state,
                                &mut effects,
                                &spec,
                                1,
                                max_hp,
                                now_ms,
                            ),
                            "Hiệu ứng vật phẩm không hợp lệ."
                        );
                        let serialized =
                            crate::systems::combat_effects::serialize(&effects, now_ms);
                        ch["effects"] = json!(serialized
                            .as_object()
                            .map(|effects| effects.values().cloned().collect::<Vec<_>>())
                            .unwrap_or_default());
                    }

                    if garden_used || companion_used {
                        state.recalculate_character_stats(ch);
                    }
                    Ok((ch.clone(), garden_used, effects))
                })
                .await;
            match result {
                Ok((me_val, garden_used, effects)) => {
                    if let Some(p) = room.players.get_mut(session_id) {
                        p.hp = me_val["hp"].as_i64().unwrap_or(p.hp);
                        p.mp = me_val["mp"].as_i64().unwrap_or(p.mp);
                        p.max_hp = combat_effects::effective_max_hp(
                            state,
                            me_val["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp),
                            &effects,
                            now_ms,
                        );
                        p.hp = p.hp.clamp(0, p.max_hp);
                        p.max_mp = me_val["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp);
                        p.effects = effects;
                        let patch = serialize_player_entity(p);
                        broadcast_room_packet(
                            &room,
                            &json!({"_op":"patch","players":{session_id:patch}}),
                        );
                    }
                    drop(room);
                    if garden_used {
                        send_room_msg(
                            tx,
                            "garden",
                            crate::systems::companion_home::own_garden_packet(
                                account_id, &me_val, now_ms,
                            ),
                        );
                    }
                    send_room_msg(tx, "me", me_val);
                }
                Err(e) => reject_action(tx, &e.to_string()),
            }
        }

        "sortBag" => {
            if let Some(inv_val) = commit_character(state, account_id, tx, |ch| {
                if let Some(inv) = ch.get_mut("inventory").and_then(|v| v.as_array_mut()) {
                    inv.sort_by(|a, b| {
                        let ida = a.get("id").and_then(|v| v.as_str()).unwrap_or("");
                        let idb = b.get("id").and_then(|v| v.as_str()).unwrap_or("");
                        ida.cmp(idb)
                    });
                }
                Ok(ch.get("inventory").cloned().unwrap_or_else(|| json!([])))
            })
            .await
            {
                send_room_msg(tx, "me", json!({"inventory": inv_val, "now": now_ms}));
            }
        }

        "attr" => {
            let key = data.get("key").and_then(|v| v.as_str()).unwrap_or("");
            let n = data.get("n").and_then(|v| v.as_i64()).unwrap_or(1).max(1);
            if ["canCot", "lucDao", "thanPhap", "linhThuc"].contains(&key) {
                if let Some(me_val) = commit_character(state, account_id, tx, |ch| {
                    let avail = ch.get("attrPoints").and_then(|v| v.as_i64()).unwrap_or(0);
                    let spend = n.min(avail);
                    if spend > 0 {
                        ch["attrPoints"] = json!(avail - spend);
                        let cur = ch
                            .get("attrs")
                            .and_then(|a| a.get(key))
                            .and_then(|v| v.as_i64())
                            .unwrap_or(0);
                        ch["attrs"][key] = json!(cur
                            .checked_add(spend)
                            .ok_or_else(|| anyhow::anyhow!("Thuộc tính vượt giới hạn."))?);
                        record_quest_event(state, ch, "attr");
                        state.recalculate_character_stats(ch);
                    }
                    Ok(ch.clone())
                })
                .await
                {
                    send_room_msg(tx, "me", me_val);
                }
            }
        }

        "learn" => {
            let skill_id = data.get("id").and_then(|v| v.as_str()).unwrap_or("");
            let n = data.get("n").and_then(|v| v.as_i64()).unwrap_or(1).max(1);
            if !skill_id.is_empty() {
                if let Some(me_val) = commit_character(state, account_id, tx, |ch| {
                    learn_skill(state, ch, skill_id, n).map_err(anyhow::Error::msg)?;
                    record_quest_event(state, ch, "skill");

                    let is_active = state
                        .skills_catalog
                        .get(skill_id)
                        .and_then(|s| s.get("type"))
                        .and_then(|v| v.as_str())
                        .map(|t| t == "active" || t == "ultimate")
                        .unwrap_or(true);
                    if is_active {
                        if let Some(hb) = ch.get_mut("hotbar").and_then(|v| v.as_array_mut()) {
                            let already = hb.iter().any(|slot| {
                                slot.get("id").and_then(|v| v.as_str()) == Some(skill_id)
                            });
                            if !already {
                                for slot in hb.iter_mut().take(10) {
                                    if slot.is_null() {
                                        *slot = json!({"t": "skill", "id": skill_id});
                                        break;
                                    }
                                }
                            }
                        }
                    }

                    state.recalculate_character_stats(ch);
                    Ok(ch.clone())
                })
                .await
                {
                    send_room_msg(tx, "me", me_val);
                }
            }
        }

        "hotbar" => {
            let slot_idx = data.get("slot").and_then(|v| v.as_u64()).unwrap_or(0) as usize;
            let entry = data.get("entry").cloned().unwrap_or(Value::Null);
            let from = data.get("from").and_then(Value::as_u64).map(|n| n as usize);
            if let Some(hb_val) = commit_character(state, account_id, tx, |ch| {
                if !entry.is_null() {
                    let id = entry["id"]
                        .as_str()
                        .ok_or_else(|| anyhow::anyhow!("Ô phím tắt không hợp lệ."))?;
                    let valid = match entry["t"].as_str() {
                        Some("skill") => {
                            ch["skills"][id].as_i64().unwrap_or(0) > 0
                                && state.skills_catalog.contains_key(id)
                        }
                        Some("item") => {
                            state
                                .items_catalog
                                .get(id)
                                .map(|it| it["kind"].as_str() == Some("consumable"))
                                .unwrap_or(false)
                                && ch["inventory"]
                                    .as_array()
                                    .map(|a| {
                                        a.iter().any(|it| {
                                            it["id"].as_str() == Some(id)
                                                && it["qty"].as_i64().unwrap_or(1) > 0
                                        })
                                    })
                                    .unwrap_or(false)
                        }
                        _ => false,
                    };
                    anyhow::ensure!(valid, "Chưa sở hữu võ công hoặc vật phẩm này.");
                }
                if let Some(hb) = ch.get_mut("hotbar").and_then(|v| v.as_array_mut()) {
                    if slot_idx < hb.len() {
                        if let Some(from) = from.filter(|i| *i < hb.len()) {
                            hb.swap(slot_idx, from);
                        } else if from.is_none() {
                            hb[slot_idx] = entry;
                        }
                    }
                }
                Ok(ch.get("hotbar").cloned().unwrap_or_else(|| json!([])))
            })
            .await
            {
                send_room_msg(tx, "me", json!({"hotbar": hb_val, "now": now_ms}));
            }
        }

        "buy" | "shopBuy" => {
            if msg_type == "shopBuy" {
                crate::systems::shop::buy(state, account_id, tx, &data).await;
                return;
            }
            let npc = data["npc"].as_str().unwrap_or("");
            if !near_npc(state, room_arc, session_id, npc).await {
                reject_action(tx, "Cần đứng gần người bán hàng.");
                return;
            }
            let item_id = data
                .get("id")
                .or_else(|| data.get("k"))
                .and_then(|v| v.as_str())
                .unwrap_or("");
            let qty = data.get("qty").and_then(|v| v.as_i64()).unwrap_or(1).max(1);
            if !item_id.is_empty() {
                if let Some(me_val) = commit_character(state, account_id, tx, |ch| {
                    purchase_npc_item(state, ch, npc, item_id, qty).map_err(anyhow::Error::msg)?;
                    Ok(ch.clone())
                })
                .await
                {
                    send_room_msg(tx, "me", me_val);
                    send_room_msg(
                        tx,
                        "toast",
                        json!({"kind": "loot", "item": item_id, "qty": qty}),
                    );
                }
            }
        }

        "mailList" => {
            let db = state.db.read().await;
            if let Some(ch) = db.characters.get(&account_id) {
                let list = ch
                    .get("mail")
                    .and_then(Value::as_array)
                    .cloned()
                    .unwrap_or_default();
                let unread = list
                    .iter()
                    .filter(|mail| !mail.get("read").and_then(Value::as_bool).unwrap_or(false))
                    .count();
                send_room_msg(tx, "mail", json!({"unread": unread, "list": list}));
            }
        }

        "mailClaim" | "mailClaimAll" | "mailDelete" => {
            let target_id = data.get("id").and_then(|v| v.as_str()).unwrap_or("");
            let claim_all = msg_type == "mailClaimAll";
            let delete_ids: std::collections::HashSet<String> = std::iter::once(target_id)
                .chain(
                    data.get("more")
                        .and_then(Value::as_array)
                        .into_iter()
                        .flatten()
                        .filter_map(Value::as_str),
                )
                .filter(|id| !id.is_empty())
                .map(str::to_string)
                .collect();
            let mutation = state
                .mutate_persisted(|db| -> anyhow::Result<Option<Value>> {
                    let Some(ch) = db.characters.get_mut(&account_id) else {
                        return Ok(None);
                    };
                    if msg_type == "mailDelete" {
                        if let Some(mails) = ch.get_mut("mail").and_then(|v| v.as_array_mut()) {
                            mails.retain(|m| {
                                let id = m.get("id").and_then(Value::as_str).unwrap_or("");
                                !delete_ids.contains(id)
                            });
                        }
                    } else {
                        let mut items_to_give = Vec::new();
                        let mut currency_to_give = (0_i64, 0_i64, 0_i64, 0_i64);
                        if let Some(mails) = ch.get_mut("mail").and_then(|v| v.as_array_mut()) {
                            for m in mails.iter_mut() {
                                let mid = m.get("id").and_then(|v| v.as_str()).unwrap_or("");
                                let claimed =
                                    m.get("claimed").and_then(|v| v.as_bool()).unwrap_or(false);
                                let unexpired = m
                                    .get("expires")
                                    .and_then(Value::as_i64)
                                    .map(|end| end > now_ms)
                                    .unwrap_or(true);
                                if !claimed && unexpired && (claim_all || mid == target_id) {
                                    m["claimed"] = json!(true);
                                    if let Some(arr) = m.get("items").and_then(|v| v.as_array()) {
                                        for it in arr {
                                            if let Some(id) = it.get("id").and_then(|v| v.as_str())
                                            {
                                                let qty = it
                                                    .get("qty")
                                                    .and_then(|v| v.as_i64())
                                                    .unwrap_or(1);
                                                items_to_give.push((id.to_string(), qty));
                                            }
                                            currency_to_give.0 = currency_to_give
                                                .0
                                                .checked_add(
                                                    it.get("linhThach")
                                                        .and_then(Value::as_i64)
                                                        .unwrap_or(0),
                                                )
                                                .unwrap_or(i64::MAX);
                                            currency_to_give.1 = currency_to_give
                                                .1
                                                .checked_add(
                                                    it.get("ngoc")
                                                        .and_then(Value::as_i64)
                                                        .unwrap_or(0),
                                                )
                                                .unwrap_or(i64::MAX);
                                            currency_to_give.2 = currency_to_give
                                                .2
                                                .checked_add(
                                                    it.get("khoa")
                                                        .and_then(Value::as_i64)
                                                        .unwrap_or(0),
                                                )
                                                .unwrap_or(i64::MAX);
                                            currency_to_give.3 = currency_to_give
                                                .3
                                                .checked_add(
                                                    it.get("ltThuong")
                                                        .and_then(Value::as_i64)
                                                        .unwrap_or(0),
                                                )
                                                .unwrap_or(i64::MAX);
                                        }
                                    }
                                    currency_to_give.0 = currency_to_give
                                        .0
                                        .checked_add(
                                            m.get("linhThach").and_then(Value::as_i64).unwrap_or(0),
                                        )
                                        .unwrap_or(i64::MAX);
                                    currency_to_give.1 = currency_to_give
                                        .1
                                        .checked_add(
                                            m.get("ngoc").and_then(Value::as_i64).unwrap_or(0),
                                        )
                                        .unwrap_or(i64::MAX);
                                    currency_to_give.2 = currency_to_give
                                        .2
                                        .checked_add(
                                            m.get("khoa").and_then(Value::as_i64).unwrap_or(0),
                                        )
                                        .unwrap_or(i64::MAX);
                                    currency_to_give.3 = currency_to_give
                                        .3
                                        .checked_add(
                                            m.get("ltThuong").and_then(Value::as_i64).unwrap_or(0),
                                        )
                                        .unwrap_or(i64::MAX);
                                }
                            }
                        }
                        for (id, qty) in items_to_give {
                            add_item_to_inventory(state, ch, &id, qty, true);
                        }
                        if currency_to_give.0 > 0 {
                            ch["linhThach"] = json!(ch["linhThach"]
                                .as_i64()
                                .unwrap_or(0)
                                .saturating_add(currency_to_give.0));
                        }
                        if currency_to_give.1 > 0 {
                            if !ch.get("wallet").map(Value::is_object).unwrap_or(false) {
                                ch["wallet"] = json!({});
                            }
                            ch["wallet"]["ngoc"] = json!(ch["wallet"]["ngoc"]
                                .as_i64()
                                .unwrap_or(0)
                                .saturating_add(currency_to_give.1));
                        }
                        if currency_to_give.2 > 0 || currency_to_give.3 > 0 {
                            if !ch.get("wallet").map(Value::is_object).unwrap_or(false) {
                                ch["wallet"] = json!({});
                            }
                            if currency_to_give.2 > 0 {
                                ch["wallet"]["khoa"] = json!(ch["wallet"]["khoa"]
                                    .as_i64()
                                    .unwrap_or(0)
                                    .saturating_add(currency_to_give.2));
                            }
                            if currency_to_give.3 > 0 {
                                ch["wallet"]["ltThuong"] = json!(ch["wallet"]["ltThuong"]
                                    .as_i64()
                                    .unwrap_or(0)
                                    .saturating_add(currency_to_give.3));
                            }
                        }
                    }
                    Ok(Some(ch.clone()))
                })
                .await;
            match mutation {
                Ok(Some(me_val)) => {
                    let mail_val = me_val.get("mail").cloned().unwrap_or_else(|| json!([]));
                    let unread = mail_val
                        .as_array()
                        .map(|rows| {
                            rows.iter()
                                .filter(|mail| {
                                    !mail.get("read").and_then(Value::as_bool).unwrap_or(false)
                                })
                                .count()
                        })
                        .unwrap_or(0);
                    send_room_msg(tx, "mail", json!({"unread": unread, "list": mail_val}));
                    send_room_msg(tx, "me", me_val);
                }
                Ok(None) => {}
                Err(error) => reject_action(tx, &error.to_string()),
            }
        }

        "giftcode" => {
            let code = data
                .get("code")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .trim()
                .to_uppercase();
            let result = state
                .mutate_persisted(|db| {
                    let gc = db
                        .giftcodes
                        .get(&code)
                        .cloned()
                        .ok_or_else(|| anyhow::anyhow!("GIFT_NOT_FOUND"))?;
                    anyhow::ensure!(
                        !gc.used_by.contains(&account_id)
                            && (gc.max_uses < 0 || (gc.used_by.len() as i64) < gc.max_uses),
                        "GIFT_ALREADY_USED"
                    );
                    anyhow::ensure!(
                        gc.linh_thach >= 0
                            && gc.ngoc >= 0
                            && gc.items.iter().all(|item| {
                                item["id"]
                                    .as_str()
                                    .is_some_and(|id| state.items_catalog.contains_key(id))
                                    && item["qty"]
                                        .as_i64()
                                        .is_some_and(|qty| (1..=10_000).contains(&qty))
                            }),
                        "INVALID_GIFT"
                    );
                    let ch = db
                        .characters
                        .get_mut(&account_id)
                        .ok_or_else(|| anyhow::anyhow!("NO_CHARACTER"))?;
                    let lt = ch["linhThach"]
                        .as_i64()
                        .unwrap_or(0)
                        .checked_add(gc.linh_thach)
                        .ok_or_else(|| anyhow::anyhow!("INVALID_GIFT"))?;
                    let ngoc = ch["wallet"]["ngoc"]
                        .as_i64()
                        .unwrap_or(0)
                        .checked_add(gc.ngoc)
                        .ok_or_else(|| anyhow::anyhow!("INVALID_GIFT"))?;
                    ch["linhThach"] = json!(lt);
                    if !ch["wallet"].is_object() {
                        ch["wallet"] = json!({});
                    }
                    ch["wallet"]["ngoc"] = json!(ngoc);
                    for item in &gc.items {
                        add_item_to_inventory(
                            state,
                            ch,
                            item["id"].as_str().unwrap(),
                            item["qty"].as_i64().unwrap(),
                            true,
                        );
                    }
                    let updated = ch.clone();
                    db.giftcodes
                        .get_mut(&code)
                        .unwrap()
                        .used_by
                        .push(account_id);
                    Ok(updated)
                })
                .await;
            match result {
                Ok(me_val) => {
                    send_room_msg(tx, "wallet", me_val["wallet"].clone());
                    send_room_msg(tx, "me", me_val);
                    send_room_msg(tx, "toast", json!({"kind":"info", "text":format!("Nhận thưởng giftcode {} thành công!", code)}));
                }
                Err(error) => reject_action(tx, match error.to_string().as_str() {
                    "GIFT_NOT_FOUND" => "Mã quà tặng không tồn tại hoặc đã hết hạn.",
                    "GIFT_ALREADY_USED" => "Mã quà tặng đã dùng hoặc đã hết lượt.",
                    "INVALID_GIFT" => "Cấu hình phần thưởng giftcode không hợp lệ. Vui lòng liên hệ quản trị viên.",
                    "NO_CHARACTER" => "Không tìm thấy nhân vật.",
                    _ => "Chưa lưu được phần thưởng giftcode. Vui lòng thử lại; lượt nhận chưa bị trừ.",
                }),
            }
        }

        "chat" => {
            crate::systems::chat::send(state, room_arc, session_id, account_id, tx, &data).await;
        }

        "reviveHere" => {
            reject_action(tx, "Chờ hồi sinh tại điểm xuất phát.");
        }

        "pkMode" => {
            let mode = data.get("mode").and_then(|v| v.as_str()).unwrap_or("peace");
            if let Some(pk_val) = commit_character(state, account_id, tx, |ch| {
                anyhow::ensure!(
                    ["peace", "justice", "party", "guild"].contains(&mode),
                    "Chế độ PK không hợp lệ."
                );
                ch["pk"]["mode"] = json!(mode);
                Ok(ch["pk"].clone())
            })
            .await
            {
                send_room_msg(tx, "me", json!({"pk": pk_val, "now": now_ms}));
            }
        }

        "walletGet" => {
            let db = state.db.read().await;
            if let Some(ch) = db.characters.get(&account_id) {
                send_room_msg(
                    tx,
                    "wallet",
                    ch.get("wallet").cloned().unwrap_or_else(|| json!({})),
                );
            }
        }

        "bossList" => {
            let list = state.build_boss_list().await;
            send_room_msg(tx, "bosses", json!({"list": list}));
        }

        "rank" => {
            let kind = data.get("kind").and_then(|v| v.as_str()).unwrap_or("power");
            let sect_filter = data.get("sect").and_then(Value::as_str);
            let db = state.db.read().await;
            let supported = matches!(kind, "power" | "realm" | "sect");
            let mut entries: Vec<(u64, Value, i64, i64)> = Vec::new();
            if supported {
                for (account, ch) in &db.characters {
                    let sect = ch.get("sect").and_then(Value::as_str).unwrap_or("thaiHu");
                    if kind == "sect" && sect_filter.is_some_and(|wanted| wanted != sect) {
                        continue;
                    }
                    let realm = ch.get("realm").and_then(Value::as_i64).unwrap_or(0);
                    let layer = ch.get("layer").and_then(Value::as_i64).unwrap_or(1);
                    let power = ch.get("power").and_then(Value::as_i64).unwrap_or(0);
                    let value = if kind == "realm" {
                        realm.saturating_mul(10).saturating_add(layer.clamp(1, 9))
                    } else {
                        power
                    };
                    entries.push((
                        *account,
                        ch.clone(),
                        value,
                        ch.get("tuVi").and_then(Value::as_i64).unwrap_or(0),
                    ));
                }
            }
            entries.sort_by(|a, b| {
                b.2.cmp(&a.2)
                    .then_with(|| {
                        if kind == "realm" {
                            b.3.cmp(&a.3)
                        } else {
                            std::cmp::Ordering::Equal
                        }
                    })
                    .then_with(|| a.0.cmp(&b.0))
            });
            let mut rows = Vec::with_capacity(entries.len());
            let mut mine = None;
            for (index, (account, ch, value, fine)) in entries.iter().enumerate() {
                let row = json!({
                    "rank": index + 1,
                    "name": ch.get("name").and_then(Value::as_str).unwrap_or("Đạo Hữu"),
                    "sect": ch.get("sect").and_then(Value::as_str).unwrap_or("thaiHu"),
                    "realm": ch.get("realm").and_then(Value::as_i64).unwrap_or(0),
                    "layer": ch.get("layer").and_then(Value::as_i64).unwrap_or(1),
                    "power": ch.get("power").and_then(Value::as_i64).unwrap_or(0),
                    "value": value,
                    "fine": fine,
                    "dq": 0
                });
                if *account == account_id {
                    mine = Some(json!({"pos": index + 1, "value": value, "fine": fine, "dq": 0}));
                }
                rows.push(row);
            }
            let total = rows.len();
            send_room_msg(
                tx,
                "rank",
                json!({"kind": kind, "sect": sect_filter, "x": false, "open": supported, "rows": rows, "total": total, "me": mine}),
            );
        }

        "inspect" => {
            let target_name = data.get("name").and_then(|v| v.as_str()).unwrap_or("");
            let db = state.db.read().await;
            if let Some(ch) = db
                .characters
                .values()
                .find(|c| c.get("name").and_then(|v| v.as_str()) == Some(target_name))
            {
                let mut public = serde_json::Map::new();
                for key in [
                    "name",
                    "sect",
                    "realm",
                    "layer",
                    "power",
                    "stats",
                    "equipment",
                    "appearance",
                    "titles",
                    "avatar",
                    "cos",
                ] {
                    if let Some(value) = ch.get(key) {
                        public.insert(key.to_string(), value.clone());
                    }
                }
                send_room_msg(tx, "inspect", Value::Object(public));
            }
        }

        _ => reject_action(tx, "Lệnh chưa được máy chủ hỗ trợ."),
    }
}

async fn sync_room_character_stats(
    state: &AppState,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
) {
    // Runtime health belongs to the room. A smithing refresh must never refill
    // it from an older character snapshot while updating the maximums.
    let mut room = room_arc.write().await;
    if room.map_id == crate::systems::arena::MAP {
        return;
    }
    let result = commit_room_change(state, &mut room, |db, room| {
    let Some(ch) = db.characters.get_mut(&account_id) else {
        return Ok(());
    };
    if !character_matches_room(ch, &room) {
        return Ok(());
    }
    let Some(p) = room.players.get_mut(session_id) else {
        return Ok(());
    };
    if p.account_id != account_id {
        return Ok(());
    }
    let old = (p.hp, p.mp, p.max_hp, p.max_mp, p.realm, p.layer);
    p.max_hp = combat_effects::effective_max_hp(
        state,
        ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp),
        &p.effects,
        Utc::now().timestamp_millis(),
    );
    p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp).max(0);
    p.hp = p.hp.clamp(0, p.max_hp);
    p.mp = p.mp.clamp(0, p.max_mp);
    p.realm = ch["realm"].as_i64().unwrap_or(p.realm);
    p.layer = ch["layer"].as_i64().unwrap_or(p.layer);
    ch["hp"] = json!(p.hp);
    ch["mp"] = json!(p.mp);
    send_room_msg(
        &p.tx,
        "me",
        json!({"hp":p.hp,"mp":p.mp,"stats":ch["stats"],"realm":p.realm,"layer":p.layer,"now":Utc::now().timestamp_millis()}),
    );
    if old != (p.hp, p.mp, p.max_hp, p.max_mp, p.realm, p.layer) {
        let patch = serialize_player_entity(p);
        broadcast_room_packet(&room, &json!({"_op":"patch","players":{session_id:patch}}));
    }
    Ok(())
    }).await;
    if let Err(error) = result {
        tracing::error!(%error, account_id, "Could not commit character room refresh");
    }
}

struct QueuedMonsterHit {
    monster_id: String,
    target_session: String,
    power: f64,
    effects: Vec<Value>,
}

fn summon_monsters(
    state: &AppState,
    parent: &MonsterInstance,
    spec: &Value,
    now: i64,
) -> Vec<MonsterInstance> {
    let Some(kind) = spec["monster"].as_str() else {
        return Vec::new();
    };
    let Some(def) = state.monsters_catalog.get(kind) else {
        return Vec::new();
    };
    let count = spec["count"].as_u64().unwrap_or(1).min(50);
    (0..count)
        .map(|index| {
            let mut m = parent.clone();
            m.id = format!("summon_{}_{}", parent.id, Uuid::new_v4().simple());
            m.kind = kind.into();
            m.element = def["element"].as_str().unwrap_or("thuy").into();
            m.behavior = def["behavior"].as_str().unwrap_or("melee").into();
            m.is_boss = def["boss"].is_object();
            m.is_world_boss = def["worldBoss"].as_bool().unwrap_or(false);
            m.is_elite = def["elite"].as_bool().unwrap_or(false);
            let angle = std::f64::consts::TAU * index as f64 / count.max(1) as f64;
            m.x = (parent.x + angle.cos() * 1.5).max(0.5);
            m.y = (parent.y + angle.sin() * 1.5).max(0.5);
            m.patrol_x = m.x;
            m.patrol_y = m.y;
            m.next_patrol_at = now + 2000;
            m.max_hp = def["hp"].as_i64().unwrap_or(1).max(1);
            m.hp = m.max_hp;
            m.atk = def["atk"].as_i64().unwrap_or(1).max(0);
            m.def = def["def"].as_i64().unwrap_or(0).max(0);
            m.speed = number(def, "speed");
            m.range = number(def, "range");
            m.aggro_range = number(def, "aggro");
            m.attack_ms = def["attackMs"].as_i64().unwrap_or(1000).max(80);
            // Summoned creatures do not become permanent map spawn points.
            m.respawn_ms = -1;
            m.respawn_at = 0;
            m.last_attack_at = now;
            m.tu_vi = def["tuVi"].as_i64().unwrap_or(0);
            m.linh_thach = (
                def["linhThach"][0].as_i64().unwrap_or(0),
                def["linhThach"][1].as_i64().unwrap_or(0),
            );
            m.drops = def["drops"].as_array().cloned().unwrap_or_default();
            m.gear_drop = def.get("gear").cloned();
            m.loot_drop = def.get("loot").cloned();
            m.abilities = def["abilities"].as_array().cloned().unwrap_or_default();
            m.boss_phases = def["boss"]["phases"]
                .as_array()
                .cloned()
                .unwrap_or_default();
            m.triggered_phases.clear();
            m.ability_cooldowns.clear();
            m.pending_telegraph = None;
            m.enraged = false;
            m.action.clear();
            m.last_killer.clear();
            m.effects.clear();
            m
        })
        .collect()
}

#[derive(Debug)]
struct MonsterAttackDamage {
    damage: i64,
    crit: bool,
    dodged: bool,
    attack: f64,
}

fn number(value: &Value, key: &str) -> f64 {
    value[key].as_f64().filter(|n| n.is_finite()).unwrap_or(0.0)
}

/// Shared public damage formula. Damage taken and shields are applied by the
/// receiver afterwards so permanent and temporary modifiers are added once.
fn monster_attack_damage(
    state: &AppState,
    cfg: &crate::config::CombatConfig,
    monster: &MonsterInstance,
    character: &Value,
    target_effects: &combat_effects::Effects,
    power: f64,
    now: i64,
    rolls: [f64; 3],
) -> MonsterAttackDamage {
    let definition = state
        .monsters_catalog
        .get(&monster.kind)
        .unwrap_or(&Value::Null);
    let stats = &character["stats"];
    let mon_stat = |key: &str| {
        number(definition, key) + combat_effects::modifier(state, &monster.effects, key, now)
    };
    let target_stat =
        |key: &str| number(stats, key) + combat_effects::modifier(state, target_effects, key, now);
    let magical = definition["dmgType"].as_str() == Some("mag");
    let attack_mod = mon_stat(if magical { "matkPct" } else { "patkPct" });
    let attack = monster.atk.max(0) as f64
        * (1.0 + attack_mod).max(0.1)
        * if monster.enraged { 1.25 } else { 1.0 };
    let dodged = rolls[0] < combat_effects::dodge_chance(target_stat("dodge"), mon_stat("hit"));
    let crit = !dodged
        && rolls[1] < combat_effects::critical_chance(mon_stat("crit"), target_stat("critRes"));
    if dodged || !power.is_finite() || power <= 0.0 {
        return MonsterAttackDamage {
            damage: 0,
            crit: false,
            dodged,
            attack,
        };
    }
    let defense_key = if magical { "res" } else { "def" };
    let defense = number(stats, defense_key)
        * (1.0
            + combat_effects::modifier(
                state,
                target_effects,
                if magical { "resPct" } else { "defPct" },
                now,
            ))
        .max(0.0);
    let level = definition["level"].as_i64().unwrap_or(0);
    let defense_factor = combat_effects::defense_multiplier(defense, level, mon_stat("pen"));
    let sect_element = character["sect"]
        .as_str()
        .and_then(|sect| state.sects_catalog.get(sect))
        .and_then(|sect| sect["element"].as_str())
        .unwrap_or("");
    let target_element = character["root"]["elements"][0]
        .as_str()
        .unwrap_or(sect_element);
    let element_factor =
        match crate::systems::combat::element_counter_relation(&monster.element, target_element) {
            1 => (1.0 + cfg.element_counter_bonus + mon_stat("elemAtk") - target_stat("elemRes"))
                .max(1.0),
            -1 => 1.0 - cfg.element_resist_penalty,
            _ => 1.0,
        };
    let critical_factor = if crit {
        let critical_damage = definition["critDmg"]
            .as_f64()
            .unwrap_or(cfg.base_crit_damage)
            + combat_effects::modifier(state, &monster.effects, "critDmg", now);
        combat_effects::critical_multiplier(critical_damage, target_stat("critDmgRes"))
    } else {
        1.0
    };
    let raw = attack
        * power
        * defense_factor
        * element_factor
        * (1.0 + mon_stat("dmgPct")).max(0.1)
        * critical_factor
        * (0.92 + 0.16 * rolls[2].clamp(0.0, 1.0));
    MonsterAttackDamage {
        damage: raw.round().clamp(1.0, i64::MAX as f64) as i64,
        crit,
        dodged: false,
        attack,
    }
}

/// Thời gian chờ hồi sinh sau khi tử trận — khớp hằng số client (data/tinhVuc.js `Yu = 5e3`).
pub const PLAYER_RESPAWN_MS: i64 = 5_000;

#[cfg(test)]
mod tests {
    use super::*;

    async fn fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
    ) {
        let state = crate::state::test_support::state();
        let ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        state.db.write().await.characters.insert(1, ch.clone());
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx.clone());
        player.hp = ch["hp"].as_i64().unwrap();
        player.mp = ch["mp"].as_i64().unwrap();
        player.max_hp = ch["stats"]["maxHp"].as_i64().unwrap();
        player.max_mp = ch["stats"]["maxMp"].as_i64().unwrap();
        room.write().await.players.insert("test".into(), player);
        (state, room, tx, rx)
    }

    async fn authorize_test_player(state: &AppState) {
        state.db.write().await.accounts.insert(
            "test".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "test".into(),
                password: "test".into(),
                token: "test-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.active_sessions.insert(1, "test".into());
    }

    #[tokio::test]
    async fn character_commands_do_not_publish_or_mutate_when_storage_commit_fails() {
        for (command, data) in [
            ("originPick", json!({"id":"thuSinh"})),
            ("questAccept", json!({"id":"commit-command-test"})),
            ("questTurnIn", json!({"id":"commit-command-test"})),
            ("questAbandon", json!({"id":"commit-command-test"})),
            ("equip", json!({"uid":"commit-gear"})),
            ("unequip", json!({"slot":"weapon"})),
            ("sortBag", json!({})),
            ("attr", json!({"key":"canCot","n":1})),
            ("learn", json!({"id":"th_kiemPhap","n":1})),
            ("hotbar", json!({"slot":0,"entry":null})),
            ("buy", json!({"npc":"commit-npc","id":"hoiKhiDan","qty":1})),
            ("auto", json!({"on":true})),
            ("autoCfg", json!({"hunt":"boss"})),
            ("meditate", json!({})),
            ("pos", json!({"x":10.0,"y":10.0})),
            ("portal", json!({"index":0})),
            ("teleport", json!({"map":"vanKhe"})),
            ("pkMode", json!({"mode":"party"})),
        ] {
            let (mut state, room, tx, mut rx) = fixture().await;
            let rules = Arc::get_mut(&mut state).expect("isolated test state");
            rules.quests_by_id.insert(
                "commit-command-test".into(),
                json!({
                    "id":"commit-command-test","giver":"commit-npc","turnIn":"commit-npc",
                    "objectives":[{"kind":"kill","monster":"any","count":1}],
                    "rewards":{"linhThach":7}
                }),
            );
            rules
                .npcs_catalog
                .insert("commit-npc".into(), json!({"shop":["hoiKhiDan"]}));
            rules.maps.get_mut("vanKhe").unwrap()["npcs"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"commit-npc","x":10,"y":10}));
            rules.maps.get_mut("vanKhe").unwrap()["portals"] = json!([
                {"x":10,"y":10,"w":1,"h":1,"to":"vanKhe","tx":12,"ty":12}
            ]);
            {
                let mut db = state.db.write().await;
                let ch = db.characters.get_mut(&1).unwrap();
                ch["originPending"] = json!(true);
                ch["attrPoints"] = json!(3);
                ch["skillPoints"] = json!(3);
                ch["skills"]["th_kiemPhap"] = json!(1);
                ch["linhThach"] = json!(100_000);
                ch["inventory"] = json!([
                    {"id":"wp_thaiHu_1","uid":"commit-gear","qty":1},
                    {"id":"hoiKhiDan","uid":"commit-pill","qty":1}
                ]);
                ch["equipment"] = json!({"weapon":{"id":"wp_thaiHu_1","uid":"equipped","qty":1}});
                ch["quests"] = if command == "questAccept" {
                    json!({"active":{},"done":[]})
                } else {
                    json!({"active":{"commit-command-test":[1]},"done":[]})
                };
                ch["x"] = json!(10.0);
                ch["y"] = json!(10.0);
            }
            {
                let mut current = room.write().await;
                let player = current.players.get_mut("test").unwrap();
                player.x = 10.0;
                player.y = 10.0;
            }
            state.mutate_persisted(|_| Ok(())).await.unwrap();
            let before = state.db.read().await.characters.clone();
            let file = state.data_dir.join("runtime_db.json");
            let bytes = tokio::fs::read(&file).await.unwrap();
            let obstruction = state.data_dir.join("runtime_db.json.tmp");
            tokio::fs::create_dir(&obstruction).await.unwrap();
            handle_client_message(&state, &room, "test", 1, &tx, command, data.clone()).await;
            assert_eq!(state.db.read().await.characters, before, "{command}");
            assert_eq!(tokio::fs::read(&file).await.unwrap(), bytes, "{command}");
            let mut rejected = false;
            while let Ok(packet) = rx.try_recv() {
                let packet: Value = serde_json::from_str(&packet).unwrap();
                rejected |= packet["type"] == "toast";
                assert!(
                    !matches!(packet["type"].as_str(), Some("me" | "travel")),
                    "{command}: {packet}"
                );
            }
            assert!(rejected, "{command} must reject its failed commit");
            tokio::fs::remove_dir(&obstruction).await.unwrap();
            handle_client_message(&state, &room, "test", 1, &tx, command, data).await;
            let mut accepted = false;
            while let Ok(packet) = rx.try_recv() {
                let packet: Value = serde_json::from_str(&packet).unwrap();
                accepted |= matches!(packet["type"].as_str(), Some("me" | "travel" | "correct"))
                    || packet["_op"] == "patch";
            }
            assert!(
                accepted,
                "{command} must complete when its storage is restored"
            );
            let persisted: crate::state::PersistentDb =
                serde_json::from_slice(&tokio::fs::read(&file).await.unwrap()).unwrap();
            assert_eq!(
                persisted.characters,
                state.db.read().await.characters,
                "{command}"
            );
        }
    }

    #[tokio::test]
    async fn world_tick_commits_room_state_and_packets_with_character_rewards() {
        let (state, room, _tx, mut rx) = fixture().await;
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let hp = room.read().await.players["test"].hp;
        {
            let mut current = room.write().await;
            let result = commit_room_change(&state, &mut current, |db, pending| {
                db.characters.get_mut(&1).unwrap()["linhThach"] = json!(999);
                let p = pending.players.get_mut("test").unwrap();
                p.hp = 1;
                send_room_msg(&p.tx, "me", json!({"linhThach":999,"hp":1}));
                Ok(())
            })
            .await;
            assert!(result.is_err());
            assert_eq!(current.players["test"].hp, hp);
        }
        assert_eq!(state.db.read().await.characters[&1], before);
        assert!(rx.try_recv().is_err());
        tokio::fs::remove_dir(&obstruction).await.unwrap();
        let mut current = room.write().await;
        commit_room_change(&state, &mut current, |db, pending| {
            db.characters.get_mut(&1).unwrap()["linhThach"] = json!(999);
            let p = pending.players.get_mut("test").unwrap();
            p.hp = 1;
            send_room_msg(&p.tx, "me", json!({"linhThach":999,"hp":1}));
            Ok(())
        })
        .await
        .unwrap();
        assert_eq!(current.players["test"].hp, 1);
        assert_eq!(state.db.read().await.characters[&1]["linhThach"], 999);
        assert!(rx.try_recv().is_ok());
    }

    #[tokio::test]
    async fn world_dot_kill_retries_room_damage_and_reward_together_after_storage_recovers() {
        let (state, room, _tx, mut rx) = fixture().await;
        authorize_test_player(&state).await;
        let now = Utc::now().timestamp_millis();
        let monster_id;
        {
            let mut current = room.write().await;
            let mut monster = current.monsters.values().next().unwrap().clone();
            monster_id = monster.id.clone();
            monster.kind = "commitWorldBoss".into();
            monster.hp = 1;
            monster.max_hp = 1;
            monster.is_boss = true;
            monster.tu_vi = 50;
            monster.linh_thach = (2, 2);
            monster.drops.clear();
            monster.gear_drop = None;
            monster.respawn_ms = 60_000;
            monster.behavior = "passive".into();
            monster.aggro_range = 0.0;
            monster.effects.clear();
            combat_effects::apply_from(
                &state,
                &mut monster.effects,
                &json!({"id":"poison","durationMs":30_000,"power":0.1}),
                1,
                1,
                now - 1000,
                Some(combat_effects::DotSource {
                    account_id: 1,
                    name: "Test".into(),
                    attack: 100.0,
                    dot_pct: 0.0,
                    power: 0.0,
                    stacks: 1,
                }),
            );
            current.monsters.clear();
            current.monsters.insert(monster_id.clone(), monster);
        }
        state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&1).unwrap();
                ch["svOnlineTickAt"] = json!(now - 125_000);
                ch["welfare"]["online"] = json!({
                    "day":crate::systems::social_economy::activity_day(now),"min":0,"got":0
                });
                Ok(())
            })
            .await
            .unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let before_room = serialize_room_state(&*room.read().await);
        let path = state.data_dir.join("runtime_db.json");
        let before_disk = tokio::fs::read(&path).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::sleep(std::time::Duration::from_millis(180)).await;
        assert_eq!(serialize_room_state(&*room.read().await), before_room);
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), before_disk);
        assert!(rx.try_recv().is_err());
        tokio::fs::remove_dir(&obstruction).await.unwrap();
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            loop {
                if room.read().await.monsters[&monster_id].hp == 0
                    && state.db.read().await.characters[&1]["welfare"]["online"]["min"] == 2
                {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let current = room.read().await;
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["record"]["bossKills"]["commitWorldBoss"], 1);
        assert_eq!(committed["welfare"]["online"]["min"], 2);
        assert_eq!(committed["svOnlineTickAt"], now - 5000);
        let expected_lt = (2.0 * state.config.read().await.rates.linh_thach_drop_multiplier)
            .round()
            .max(1.0) as i64;
        assert_eq!(
            committed["linhThach"],
            before["linhThach"].as_i64().unwrap() + expected_lt
        );
        let persisted: crate::state::PersistentDb =
            serde_json::from_slice(&tokio::fs::read(&path).await.unwrap()).unwrap();
        assert_eq!(persisted.characters[&1], committed);
        assert_eq!(current.monsters[&monster_id].action, "dead");
        assert!(std::iter::from_fn(|| rx.try_recv().ok())
            .any(|packet| packet.contains("commitWorldBoss")));
        runner.abort();
    }

    #[tokio::test]
    async fn npc_talk_failed_commit_withholds_quest_reward_and_retry_completes_once() {
        let (mut state, room, tx, mut rx) = fixture().await;
        let rules = Arc::get_mut(&mut state).expect("isolated test state");
        rules.quests_by_id.insert(
            "commit-talk-test".into(),
            json!({
                "id":"commit-talk-test", "autoComplete":true,
                "objectives":[{"kind":"talk","npc":"commit-npc","count":1}],
                "rewards":{"linhThach":7}
            }),
        );
        rules.maps.get_mut("vanKhe").unwrap()["npcs"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id":"commit-npc","x":10,"y":10}));
        {
            let mut current = room.write().await;
            let player = current.players.get_mut("test").unwrap();
            player.x = 10.0;
            player.y = 10.0;
        }
        state.db.write().await.characters.get_mut(&1).unwrap()["quests"] =
            json!({"active":{"commit-talk-test":[0]},"done":[]});
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let saved = std::fs::read(&path).unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "talk",
            json!({"npc":"commit-npc"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(std::fs::read(&path).unwrap(), saved);
        let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(error["type"], "toast");
        assert_eq!(error["data"]["kind"], "error");
        assert!(
            rx.try_recv().is_err(),
            "Quest state cannot publish before commit"
        );
        std::fs::remove_dir(&blocked).unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "talk",
            json!({"npc":"commit-npc"}),
        )
        .await;
        let completed = state.db.read().await.characters[&1].clone();
        assert_eq!(
            completed["linhThach"],
            before["linhThach"].as_i64().unwrap() + 7
        );
        assert!(completed["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("commit-talk-test")));
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "me");
        let persisted: crate::state::PersistentDb =
            serde_json::from_slice(&std::fs::read(path).unwrap()).unwrap();
        assert_eq!(persisted.characters[&1], completed);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "talk",
            json!({"npc":"commit-npc"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], completed);
    }

    #[tokio::test]
    async fn cultivation_room_sync_preserves_current_health_and_clamps_reduced_maximums() {
        let (state, room, _tx, mut rx) = fixture().await;
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("test").unwrap();
            p.hp = 123;
            p.mp = 12;
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["hp"] = json!(999);
            ch["mp"] = json!(999);
            ch["stats"]["maxHp"] = json!(800);
            ch["stats"]["maxMp"] = json!(200);
        }
        sync_room_character_stats(&state, &room, "test", 1).await;
        assert_eq!(
            (
                room.read().await.players["test"].hp,
                room.read().await.players["test"].mp
            ),
            (123, 12)
        );
        assert_eq!(state.db.read().await.characters[&1]["hp"], 123);
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|s| serde_json::from_str(&s).unwrap())
            .collect();
        assert!(packets
            .iter()
            .any(|p| p["type"] == "me" && p["data"]["hp"] == 123 && p["data"]["mp"] == 12));
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["stats"]["maxHp"] = json!(90);
            ch["stats"]["maxMp"] = json!(10);
        }
        sync_room_character_stats(&state, &room, "test", 1).await;
        assert_eq!(
            (
                room.read().await.players["test"].hp,
                room.read().await.players["test"].mp
            ),
            (90, 10)
        );
        assert_eq!(state.db.read().await.characters[&1]["mp"], 10);
        room.write().await.players.get_mut("test").unwrap().hp = 0;
        state.db.write().await.characters.get_mut(&1).unwrap()["stats"]["maxHp"] = json!(900);
        sync_room_character_stats(&state, &room, "test", 1).await;
        assert_eq!(room.read().await.players["test"].hp, 0);
        assert_eq!(state.db.read().await.characters[&1]["hp"], 0);
    }

    #[tokio::test]
    async fn monster_damage_uses_real_defense_accuracy_elements_and_critical_resistance() {
        let (state, room, _tx, _rx) = fixture().await;
        let mut monster = room.read().await.monsters.values().next().unwrap().clone();
        monster.kind = "huyetLang".into();
        monster.element = "kim".into();
        monster.atk = 1000;
        monster.enraged = false;
        monster.effects.clear();
        let mut character =
            json!({"sect":"thaiHu","root":{"elements":["kim"]},"stats":{"def":60,"res":540}});
        let cfg = crate::config::CombatConfig::default();
        let effects = combat_effects::Effects::new();
        let hit = monster_attack_damage(
            &state,
            &cfg,
            &monster,
            &character,
            &effects,
            1.0,
            1000,
            [0.5, 0.5, 0.5],
        );
        assert_eq!(hit.damage, 500);
        assert!(!hit.crit);
        character["stats"]["dodge"] = json!(0.6);
        assert!(
            monster_attack_damage(
                &state,
                &cfg,
                &monster,
                &character,
                &effects,
                1.0,
                1000,
                [0.5, 0.5, 0.5]
            )
            .dodged
        );
        character["stats"]["dodge"] = json!(0);
        combat_effects::apply(
            &state,
            &mut monster.effects,
            &json!({"id":"focus","to":"self","durationMs":2000}),
            1,
            1000,
            1000,
        );
        character["stats"]["critDmgRes"] = json!(0.5);
        let hit = monster_attack_damage(
            &state,
            &cfg,
            &monster,
            &character,
            &effects,
            1.0,
            1000,
            [0.5, 0.0, 0.5],
        );
        assert!(hit.crit);
        assert_eq!(hit.damage, 700); // 500 × (1 + (1.8 - 1) × (1 - .5)).
        character["stats"]["critRes"] = json!(1);
        assert!(
            !monster_attack_damage(
                &state,
                &cfg,
                &monster,
                &character,
                &effects,
                1.0,
                1000,
                [0.5, 0.0, 0.5]
            )
            .crit
        );
        monster.effects.clear();
        character["root"]["elements"][0] = json!("moc");
        character["stats"]["elemRes"] = json!(0.1);
        assert_eq!(
            monster_attack_damage(
                &state,
                &cfg,
                &monster,
                &character,
                &effects,
                1.0,
                1000,
                [0.5, 0.5, 0.5]
            )
            .damage,
            575
        );
        character["root"]["elements"][0] = json!("hoa");
        assert_eq!(
            monster_attack_damage(
                &state,
                &cfg,
                &monster,
                &character,
                &effects,
                1.0,
                1000,
                [0.5, 0.5, 0.5]
            )
            .damage,
            400
        );
        let (kind, definition) = state
            .monsters_catalog
            .iter()
            .find(|(_, def)| def["dmgType"].as_str() == Some("mag"))
            .unwrap();
        monster.kind = kind.clone();
        character["root"]["elements"][0] = json!("kim");
        let magical = monster_attack_damage(
            &state,
            &cfg,
            &monster,
            &character,
            &effects,
            1.0,
            1000,
            [0.99, 0.99, 0.5],
        );
        assert_eq!(
            magical.damage,
            (1000.0
                * combat_effects::defense_multiplier(
                    540.0,
                    definition["level"].as_i64().unwrap_or(0),
                    number(definition, "pen")
                ))
            .round() as i64
        );
        assert_eq!(
            monster_attack_damage(
                &state,
                &cfg,
                &monster,
                &character,
                &effects,
                7.2,
                1000,
                [0.99, 0.99, 0.5]
            )
            .damage,
            (1000.0
                * 7.2
                * combat_effects::defense_multiplier(
                    540.0,
                    definition["level"].as_i64().unwrap_or(0),
                    number(definition, "pen")
                ))
            .round() as i64
        );
    }

    #[tokio::test]
    async fn world_telegraph_applies_catalog_debuff_and_reflects_actual_health_loss() {
        let (state, room, _tx, _rx) = fixture().await;
        authorize_test_player(&state).await;
        let now = Utc::now().timestamp_millis();
        let monster_id;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["stats"] = json!({"maxHp":500,"maxMp":100,"def":0,"res":0,"reflect":0.5});
            ch["root"]["elements"] = json!(["kim"]);
        }
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("test").unwrap();
            p.hp = 500;
            p.max_hp = 500;
            p.mp = 100;
            p.max_mp = 100;
            let mut m = r.monsters.values().next().unwrap().clone();
            monster_id = m.id.clone();
            m.kind = "huyetLang".into();
            m.element = "kim".into();
            m.atk = 100;
            m.hp = 10_000;
            m.max_hp = 10_000;
            m.effects.clear();
            m.enraged = false;
            m.behavior = "passive".into();
            m.target_session = None;
            m.aggro_range = 0.0;
            m.abilities = vec![
                json!({"id":"testPoison","effects":[{"id":"poison","to":"target","durationMs":3000,"power":0.04}]}),
            ];
            m.pending_telegraph = Some(PendingMonsterTelegraph {
                ability_id: "testPoison".into(),
                ability_name: "Test".into(),
                target_session: Some("test".into()),
                x: 11.5,
                y: 16.5,
                dir: 0.0,
                shape: json!({"kind":"circle","radius":2}),
                power: 1.0,
                charge: false,
                split: false,
                execute_at: now - 1,
            });
            r.monsters.clear();
            r.monsters.insert(monster_id.clone(), m);
        }
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if room.read().await.players["test"]
                    .effects
                    .contains_key("poison")
                {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let r = room.read().await;
        let player = &r.players["test"];
        let lost = 500 - player.hp;
        assert!((92..=108).contains(&lost));
        assert_eq!(
            r.monsters[&monster_id].hp,
            10_000 - (lost as f64 * 0.5).round() as i64
        );
        let source = &player.effects["poison"].dot_sources[0];
        assert_eq!(source.account_id, 0);
        assert_eq!(source.name, monster_id);
        assert_eq!(source.attack, 100.0);
        drop(r);
        runner.abort();
    }

    #[tokio::test]
    async fn world_dot_death_clears_actions_and_credits_the_monster_source() {
        let (state, room, _tx, mut rx) = fixture().await;
        authorize_test_player(&state).await;
        let now = Utc::now().timestamp_millis();
        {
            let mut r = room.write().await;
            r.monsters.clear();
            let p = r.players.get_mut("test").unwrap();
            p.hp = 1;
            p.auto_combat = true;
            p.meditate = true;
            p.target_id = Some("old-target".into());
            combat_effects::apply_from(
                &state,
                &mut p.effects,
                &json!({"id":"poison","to":"target","durationMs":5000,"power":0.1}),
                1,
                500,
                now - 1000,
                Some(combat_effects::DotSource {
                    account_id: 0,
                    name: "monster-test".into(),
                    attack: 100.0,
                    dot_pct: 0.0,
                    power: 0.0,
                    stacks: 1,
                }),
            );
        }
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if room.read().await.players["test"].action == "dead" {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let r = room.read().await;
        let p = &r.players["test"];
        assert_eq!(p.hp, 0);
        assert!(p.effects.is_empty());
        assert!(!p.auto_combat);
        assert!(!p.meditate);
        assert!(p.target_id.is_none());
        drop(r);
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|s| serde_json::from_str(&s).unwrap())
            .collect();
        assert!(packets
            .iter()
            .any(|p| p["type"] == "died" && p["data"]["mon"] == "monster-test"));
        assert!(packets
            .iter()
            .filter(|p| p["type"] == "fx")
            .any(|p| p["data"]
                .as_array()
                .unwrap()
                .iter()
                .any(|e| e["by"] == "dot" && e["from"] == "monster-test")));
        runner.abort();
    }

    #[tokio::test]
    async fn mail_protocol_claims_exact_attachment_once_and_deletes_only_requested_ids() {
        let (state, room, tx, mut rx) = fixture().await;
        let initial_linh_thach = state.db.read().await.characters[&1]["linhThach"]
            .as_i64()
            .unwrap();
        let initial_ngoc = state.db.read().await.characters[&1]["wallet"]["ngoc"]
            .as_i64()
            .unwrap_or(0);
        let initial_pills: i64 = state.db.read().await.characters[&1]["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["id"] == "hoiKhiDan")
            .map(|item| item["qty"].as_i64().unwrap())
            .sum();
        state.db.write().await.characters.get_mut(&1).unwrap()["mail"] = json!([
            {"id":"claim-me","claimed":false,"items":[{"id":"hoiKhiDan","qty":2}],"linhThach":5,"ngoc":3},
            {"id":"already-claimed","claimed":true,"items":[]},
            {"id":"keep-me","claimed":false,"items":[]}
        ]);

        handle_client_message(&state, &room, "test", 1, &tx, "mailList", json!({})).await;
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "mail");
        assert_eq!(packet["data"]["unread"], 3);
        assert_eq!(packet["data"]["list"].as_array().unwrap().len(), 3);

        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":"claim-me"}),
        )
        .await;
        while rx.try_recv().is_ok() {}
        let claimed = state.db.read().await.characters[&1].clone();
        assert_eq!(claimed["mail"][0]["claimed"], true);
        assert_eq!(claimed["mail"][1]["claimed"], true);
        assert_eq!(claimed["mail"][2]["claimed"], false);
        assert_eq!(claimed["linhThach"], initial_linh_thach + 5);
        assert_eq!(claimed["wallet"]["ngoc"], initial_ngoc + 3);
        let persisted: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&1]["mail"][0]["claimed"], true);
        assert_eq!(persisted.characters[&1]["wallet"]["ngoc"], initial_ngoc + 3);
        assert_eq!(
            claimed["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|item| item["id"] == "hoiKhiDan")
                .map(|item| item["qty"].as_i64().unwrap())
                .sum::<i64>(),
            initial_pills + 2
        );

        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":"claim-me"}),
        )
        .await;
        while rx.try_recv().is_ok() {}
        assert_eq!(
            state.db.read().await.characters[&1]["wallet"]["ngoc"],
            initial_ngoc + 3
        );
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|item| item["id"] == "hoiKhiDan")
                .map(|item| item["qty"].as_i64().unwrap())
                .sum::<i64>(),
            initial_pills + 2
        );

        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailDelete",
            json!({"id":"already-claimed"}),
        )
        .await;
        while rx.try_recv().is_ok() {}
        let remaining = state.db.read().await.characters[&1]["mail"].clone();
        assert_eq!(remaining.as_array().unwrap().len(), 2);
        assert_eq!(remaining[0]["id"], "claim-me");
        assert_eq!(remaining[1]["id"], "keep-me");
    }

    #[tokio::test]
    async fn garden_and_rank_responses_follow_active_client_envelopes() {
        let (state, room, tx, mut rx) = fixture().await;
        state.db.write().await.characters.get_mut(&1).unwrap()["realm"] = json!(3);
        state.db.write().await.characters.get_mut(&1).unwrap()["gv"] = json!({
            "lv":{"linhDien":3},
            "plots":{"0":{"herb":"hoiKhiDan","ripe":123},"2":null},
            "decor":[{"id":"decor-1"}]
        });
        handle_client_message(&state, &room, "test", 1, &tx, "gvOpen", json!({})).await;
        let garden: Value = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|s| serde_json::from_str::<Value>(&s).unwrap())
            .find(|packet| packet["type"] == "garden")
            .unwrap();
        assert_eq!(garden["type"], "garden");
        assert_eq!(garden["data"]["name"], "Test");
        assert_eq!(garden["data"]["g"]["lv"]["linhDien"], 3);
        assert_eq!(garden["data"]["g"]["plots"][0]["herb"], "hoiKhiDan");
        assert!(garden["data"]["g"]["plots"][1].is_null());
        assert_eq!(garden["data"]["g"]["plots"].as_array().unwrap().len(), 12);
        assert_eq!(garden["data"]["g"]["decor"][0]["id"], "decor-1");
        while rx.try_recv().is_ok() {}

        let mut second = state.db.read().await.characters[&1].clone();
        let second_power = second["power"].as_i64().unwrap() + 900;
        second["id"] = json!(2);
        second["name"] = json!("Powerful");
        second["power"] = json!(second_power);
        state.db.write().await.characters.insert(2, second);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "rank",
            json!({"kind":"power"}),
        )
        .await;
        let rank: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(rank["type"], "rank");
        assert_eq!(rank["data"]["kind"], "power");
        assert_eq!(rank["data"]["open"], true);
        assert_eq!(rank["data"]["rows"][0]["name"], "Powerful");
        assert_eq!(rank["data"]["rows"][0]["value"], second_power);
        let original_power = state.db.read().await.characters[&1]["power"]
            .as_i64()
            .unwrap();
        assert_eq!(rank["data"]["rows"][1]["value"], original_power);
        assert_eq!(rank["data"]["me"]["pos"], 2);
        assert_eq!(rank["data"]["me"]["value"], original_power);
    }

    #[test]
    fn inventory_grants_fill_stacks_without_losing_quantity_or_binding() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"inventory":[
            {"uid":"partial","id":"hoiKhiDan","qty":998},
            {"uid":"full","id":"hoiKhiDan","qty":999},
            {"uid":"bound","id":"hoiKhiDan","qty":998,"bound":true}
        ]});
        add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 1002, false);
        let inv = ch["inventory"].as_array().unwrap();
        assert_eq!(inv[0]["uid"], "partial");
        assert_eq!(inv[0]["qty"], 999);
        assert_eq!(inv[1]["qty"], 999);
        assert_eq!(inv[2]["qty"], 998);
        assert_eq!(inv[3]["qty"], 999);
        assert_eq!(inv[4]["qty"], 2);
        assert_eq!(
            inv.iter()
                .map(|item| item["qty"].as_i64().unwrap())
                .sum::<i64>(),
            3997
        );
        add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 2, true);
        let inv = ch["inventory"].as_array().unwrap();
        assert_eq!(inv[2]["qty"], 999);
        assert_eq!(inv[5]["qty"], 1);
        assert_eq!(inv[5]["bound"], true);
        let uids: std::collections::HashSet<_> = inv
            .iter()
            .map(|item| item["uid"].as_str().unwrap())
            .collect();
        assert_eq!(uids.len(), inv.len());
        let before = ch.clone();
        add_item_to_inventory(&state, &mut ch, "not-real", 2, false);
        add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 0, false);
        assert_eq!(ch, before);
    }

    #[test]
    fn equipment_grants_are_unique_single_item_slots() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"inventory":[]});
        add_item_to_inventory(&state, &mut ch, "wp_thaiHu_1", 2, true);
        let inv = ch["inventory"].as_array().unwrap();
        assert_eq!(inv.len(), 2);
        assert!(inv
            .iter()
            .all(|item| item["qty"] == 1 && item["bound"] == true && item["plus"] == 0));
        assert_ne!(inv[0]["uid"], inv[1]["uid"]);
    }

    #[tokio::test]
    async fn normal_artifacts_and_mac_ngoc_equip_in_separate_public_slots() {
        let (state, room, tx, _rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["equipment"] = json!({});
            ch["inventory"] = json!([
                {"uid":"normal-artifact","id":"artifact_1","qty":1,"plus":0,"q":0},
                {"uid":"jade","id":"macNgoc","qty":1,"plus":0,"q":0},
                {"uid":"replacement","id":"artifact_1","qty":1,"plus":2,"q":1}
            ]);
        }
        for uid in ["normal-artifact", "jade", "replacement"] {
            handle_client_message(&state, &room, "test", 1, &tx, "equip", json!({"uid":uid})).await;
        }
        let db = state.db.read().await;
        let ch = &db.characters[&1];
        assert_eq!(ch["equipment"]["artifact"]["uid"], "replacement");
        assert_eq!(ch["equipment"]["artifact"]["plus"], 2);
        assert_eq!(ch["equipment"]["jade"]["uid"], "jade");
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 1);
        assert_eq!(ch["inventory"][0]["uid"], "normal-artifact");
    }

    #[tokio::test]
    async fn smith_and_alchemy_require_the_actual_nearby_npc_before_inventory_mutation() {
        let (state, room, tx, mut rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["linhThach"] = json!(100_000);
            ch["inventory"] = json!([{"uid":"gems","id":"gem_kim_1","qty":3}]);
        }
        let before = state.db.read().await.characters[&1].clone();
        for command in ["gemFuse", "inherit", "craft"] {
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                command,
                json!({"gem":"gem_kim_1","npc":"vuongPhu","from":"source","to":"target"}),
            )
            .await;
        }
        assert_eq!(state.db.read().await.characters[&1], before);
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|raw| serde_json::from_str(&raw).unwrap())
            .collect();
        assert!(packets
            .iter()
            .any(|packet| packet.to_string().contains("thợ rèn")));
        assert!(packets
            .iter()
            .any(|packet| packet.to_string().contains("Đan Sư")));
    }

    #[tokio::test]
    async fn smith_and_alchemy_run_over_real_socket_and_persist() {
        use axum::{routing::get, Router};
        use tokio_tungstenite::{connect_async, tungstenite::Message as ClientMessage};
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "SocketSmith", "thaiHu", &json!({}), "kim")
            .await;
        let smith = state.maps["lacPhong"]["npcs"]
            .as_array()
            .unwrap()
            .iter()
            .find(|npc| npc["id"] == "luuThietThu")
            .unwrap();
        ch["map"] = json!("lacPhong");
        ch["x"] = smith["x"].clone();
        ch["y"] = smith["y"].clone();
        ch["linhThach"] = json!(100_000);
        ch["record"]["alchemyBatches"] = json!(0);
        ch["inventory"] = json!([
            {"uid":"socket-gems","id":"gem_kim_1","qty":3},
            {"uid":"source-gear","id":"wp_thaiHu_1","qty":1,"plus":15},
            {"uid":"target-gear","id":"wp_thaiHu_2","qty":1,"plus":0},
            {"uid":"socket-herbs","id":"linhThao","qty":6},
            {"uid":"socket-fangs","id":"langNha","qty":2}
        ]);
        state.db.write().await.characters.insert(1, ch);
        state.db.write().await.accounts.insert(
            "smith".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "smith".into(),
                password: "test".into(),
                token: "smith-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.token_to_account.insert("smith-token".into(), 1);
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("ws://{}/room/world", listener.local_addr().unwrap());
        let app = Router::new()
            .route("/room/:name", get(ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"smith-token"}}).to_string(),
            ))
            .await
            .unwrap();
        let welcome = socket.next().await.unwrap().unwrap();
        let welcome: Value = serde_json::from_str(welcome.to_text().unwrap()).unwrap();
        assert_eq!(welcome["roomId"], "room_lacPhong_1");
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"gemFuse","data":{"gem":"gem_kim_1","n":1,"npc":"luuThietThu"}}).to_string(),
            ))
            .await
            .unwrap();
        let result = tokio::time::timeout(std::time::Duration::from_secs(3), async {
            loop {
                if let ClientMessage::Text(raw) = socket.next().await.unwrap().unwrap() {
                    let value: Value = serde_json::from_str(&raw).unwrap();
                    if value["_op"] == "msg"
                        && value["type"] == "me"
                        && value["data"]["inventory"].is_array()
                    {
                        break value["data"].clone();
                    }
                }
            }
        })
        .await
        .expect("smith must accept legitimate gem fusion");
        assert_eq!(result["linhThach"], 99_900);
        assert_eq!(result["inventory"].as_array().unwrap().len(), 5);
        assert!(result["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .any(|item| item["id"] == "gem_kim_2" && item["qty"] == 1));
        let persisted: crate::state::PersistentDb = serde_json::from_str(
            &std::fs::read_to_string(state.data_dir.join("runtime_db.json")).unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&1]["inventory"], result["inventory"]);
        assert_eq!(persisted.characters[&1]["linhThach"], 99_900);
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"inherit","data":{"npc":"luuThietThu","from":"source-gear","to":"target-gear","plus":15}}).to_string(),
            ))
            .await
            .unwrap();
        let inherited = tokio::time::timeout(std::time::Duration::from_secs(3), async {
            loop {
                if let ClientMessage::Text(raw) = socket.next().await.unwrap().unwrap() {
                    let value: Value = serde_json::from_str(&raw).unwrap();
                    if value["_op"] == "msg"
                        && value["type"] == "me"
                        && value["data"]["inventory"].is_array()
                    {
                        break value["data"].clone();
                    }
                }
            }
        })
        .await
        .expect("smith must accept legitimate inheritance");
        let inventory = inherited["inventory"].as_array().unwrap();
        let source = inventory
            .iter()
            .find(|item| item["uid"] == "source-gear")
            .unwrap();
        let target = inventory
            .iter()
            .find(|item| item["uid"] == "target-gear")
            .unwrap();
        assert_eq!(source["plus"], 0);
        assert_eq!(target["plus"], 8);
        assert_eq!(target["bound"], true);
        assert_eq!(inherited["linhThach"], 99_900);
        let persisted: crate::state::PersistentDb = serde_json::from_str(
            &std::fs::read_to_string(state.data_dir.join("runtime_db.json")).unwrap(),
        )
        .unwrap();
        assert_eq!(
            persisted.characters[&1]["inventory"],
            inherited["inventory"]
        );
        socket.close(None).await.unwrap();
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            while state.active_sessions.contains_key(&1) {
                tokio::time::sleep(std::time::Duration::from_millis(10)).await;
            }
        })
        .await
        .unwrap();
        // A fixture-only move starts a new real connection at the catalog's
        // alchemist, rather than granting remote access through the packet.
        let alchemist = state.maps["lacPhong"]["npcs"]
            .as_array()
            .unwrap()
            .iter()
            .find(|npc| npc["id"] == "danSu")
            .unwrap();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["x"] = alchemist["x"].clone();
            ch["y"] = alchemist["y"].clone();
        }
        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"smith-token"}}).to_string(),
            ))
            .await
            .unwrap();
        socket.next().await.unwrap().unwrap();
        socket.send(ClientMessage::Text(json!({"_op":"msg","type":"craft","data":{"npc":"danSu","id":"tuLinhDan","batch":1,"fee":0,"qty":999}}).to_string())).await.unwrap();
        let crafted = tokio::time::timeout(std::time::Duration::from_secs(3), async {
            loop {
                if let ClientMessage::Text(raw) = socket.next().await.unwrap().unwrap() {
                    let value: Value = serde_json::from_str(&raw).unwrap();
                    if value["_op"] == "msg"
                        && value["type"] == "me"
                        && value["data"]["record"]["alchemyBatches"] == 1
                    {
                        break value["data"].clone();
                    }
                }
            }
        })
        .await
        .expect("alchemist must accept the public craft packet");
        assert_eq!(crafted["linhThach"], 99_800);
        let inventory = crafted["inventory"].as_array().unwrap();
        assert!(!inventory
            .iter()
            .any(|item| item["id"] == "linhThao" || item["id"] == "langNha"));
        let pill = inventory
            .iter()
            .find(|item| item["id"] == "tuLinhDan")
            .unwrap();
        assert!((1..=2).contains(&pill["qty"].as_i64().unwrap()));
        assert_eq!(pill["bound"], true);
        let persisted: crate::state::PersistentDb = serde_json::from_str(
            &std::fs::read_to_string(state.data_dir.join("runtime_db.json")).unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&1]["inventory"], crafted["inventory"]);
        assert_eq!(persisted.characters[&1]["record"], crafted["record"]);
        socket.close(None).await.unwrap();
        server.abort();
    }

    #[tokio::test]
    async fn purchases_validate_catalog_price_quantity_and_balance_atomically() {
        let state = crate::state::test_support::state();
        let original = json!({"linhThach":100,"inventory":[]});
        for (npc, id, qty) in [
            ("vuongPhu", "wp_thaiHu_12", 1),
            ("missing", "hoiKhiDan", 1),
            ("vuongPhu", "not-real", 1),
            ("vuongPhu", "hoiKhiDan", 0),
            ("vuongPhu", "hoiKhiDan", i64::MAX),
            ("vuongPhu", "hoiKhiDan", 11),
        ] {
            let mut ch = original.clone();
            assert!(purchase_npc_item(&state, &mut ch, npc, id, qty).is_err());
            assert_eq!(ch, original);
        }
        let mut ch = original;
        purchase_npc_item(&state, &mut ch, "vuongPhu", "hoiKhiDan", 3).unwrap();
        assert_eq!(ch["linhThach"], 70);
        assert_eq!(ch["inventory"][0]["qty"], 3);
    }

    #[test]
    fn skill_learning_validates_sect_points_and_every_requested_level() {
        let state = crate::state::test_support::state();
        let original =
            json!({"sect":"thaiHu","realm":0,"layer":1,"skills":{},"skillFree":1,"skillPoints":2});
        let foreign = state
            .skills_catalog
            .iter()
            .find(|(_, s)| s["sect"].as_str() == Some("uMinh"))
            .unwrap()
            .0;
        for (id, n) in [
            ("not-real", 1),
            (foreign.as_str(), 1),
            ("th_loiDinh", 1),
            ("th_kiemKhi", 4),
            ("th_kiemKhi", i64::MAX),
        ] {
            let mut ch = original.clone();
            assert!(learn_skill(&state, &mut ch, id, n).is_err());
            assert_eq!(ch, original);
        }
        let mut ch = original;
        learn_skill(&state, &mut ch, "th_kiemKhi", 3).unwrap();
        assert_eq!(ch["skills"]["th_kiemKhi"], 3);
        assert_eq!(ch["skillFree"], 0);
        assert_eq!(ch["skillPoints"], 0);
    }

    #[tokio::test]
    async fn quest_rewards_require_completion_prerequisites_and_are_not_replayable() {
        let (state, _, _, _) = fixture().await;
        let mut ch = state.db.read().await.characters[&1].clone();
        let before = ch.clone();
        complete_quest_by_id(&state, &mut ch, "p_tinhLai");
        complete_quest_by_id(&state, &mut ch, "p_suGia");
        assert_eq!(ch, before);
        ch["quests"]["active"]["p_tinhLai"] = json!([1]);
        complete_quest_by_id(&state, &mut ch, "p_tinhLai");
        assert!(ch["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("p_tinhLai")));
        ch["quests"]["active"]["p_tinhLai"] = json!([1]);
        let after = ch.clone();
        complete_quest_by_id(&state, &mut ch, "p_tinhLai");
        assert_eq!(ch, after);
    }

    #[tokio::test]
    async fn giftcode_claims_are_serialized_and_persisted_once() {
        let (state, room, tx, _rx) = fixture().await;
        let before = state.db.read().await.characters[&1]["linhThach"]
            .as_i64()
            .unwrap();
        tokio::join!(
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "giftcode",
                json!({"code":"TANTHU"})
            ),
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "giftcode",
                json!({"code":"TANTHU"})
            )
        );
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["linhThach"], before + 5000);
        assert_eq!(db.giftcodes["TANTHU"].used_by, vec![1]);
        let persisted: crate::state::PersistentDb = serde_json::from_str(
            &std::fs::read_to_string(state.data_dir.join("runtime_db.json")).unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.giftcodes["TANTHU"].used_by, vec![1]);
    }

    #[tokio::test]
    async fn giftcode_failed_write_or_invalid_items_never_consume_a_claim() {
        let (state, room, tx, mut rx) = fixture().await;
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let saved = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "giftcode",
            json!({"code":"TANTHU"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before);
        assert!(state.db.read().await.giftcodes["TANTHU"].used_by.is_empty());
        assert_eq!(
            std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            saved
        );
        let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(error["type"], "toast");
        assert_eq!(error["data"]["kind"], "error");
        assert!(
            rx.try_recv().is_err(),
            "No success or wallet update before the save commits"
        );
        std::fs::remove_dir(blocked).unwrap();
        let original = state.db.read().await.giftcodes["TANTHU"].clone();
        for items in [
            json!([{"id":"not-real","qty":1}]),
            json!([{"id":"hoiKhiDan","qty":10001}]),
        ] {
            state
                .db
                .write()
                .await
                .giftcodes
                .get_mut("TANTHU")
                .unwrap()
                .items = items.as_array().unwrap().clone();
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "giftcode",
                json!({"code":"TANTHU"}),
            )
            .await;
            assert_eq!(state.db.read().await.characters[&1], before);
            assert!(state.db.read().await.giftcodes["TANTHU"].used_by.is_empty());
            let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(error["data"]["kind"], "error");
        }
        state
            .db
            .write()
            .await
            .giftcodes
            .insert("TANTHU".into(), original);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "giftcode",
            json!({"code":"TANTHU"}),
        )
        .await;
        assert_eq!(state.db.read().await.giftcodes["TANTHU"].used_by, vec![1]);
        assert_eq!(
            state.db.read().await.characters[&1]["linhThach"],
            before["linhThach"].as_i64().unwrap() + 5000
        );
    }

    #[tokio::test]
    async fn starter_items_follow_inventory_stacks_and_unique_gear_ids() {
        let state = crate::state::test_support::state();
        state.config.write().await.starter.items = vec![
            json!({"id":"hoiKhiDan","qty":1000}),
            json!({"id":"wp_thaiHu_12","qty":2}),
        ];
        let ch = state
            .build_new_character(1, "Starter", "thaiHu", &json!({}), "kim")
            .await;
        let inventory = ch["inventory"].as_array().unwrap();
        let potions: Vec<_> = inventory
            .iter()
            .filter(|item| item["id"] == "hoiKhiDan")
            .collect();
        let max = state.items_catalog["hoiKhiDan"]["stack"]
            .as_i64()
            .unwrap_or(999);
        assert_eq!(
            potions
                .iter()
                .map(|item| item["qty"].as_i64().unwrap())
                .sum::<i64>(),
            1000
        );
        assert!(potions
            .iter()
            .all(|item| item["qty"].as_i64().unwrap() <= max));
        let gear: Vec<_> = inventory
            .iter()
            .filter(|item| item["id"] == "wp_thaiHu_12")
            .collect();
        assert_eq!(gear.len(), 2);
        assert!(gear.iter().all(|item| item["qty"] == 1));
        assert_ne!(gear[0]["uid"], gear[1]["uid"]);
    }

    #[tokio::test]
    async fn startup_capability_queries_are_read_only_and_exchange_is_enabled() {
        let (state, room, tx, mut rx) = fixture().await;
        state.db.write().await.characters.get_mut(&1).unwrap()["pk"]["karma"] = json!(7);
        let before = state.db.read().await.characters[&1].clone();

        handle_client_message(&state, &room, "test", 1, &tx, "ltExchangeInfo", json!({})).await;
        let exchange: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(exchange["type"], "ltExchangeInfo");
        assert_eq!(exchange["data"]["enabled"], true);
        assert_eq!(exchange["data"]["aid"], 1);
        assert_eq!(exchange["data"]["used"], 0);
        assert_eq!(exchange["data"]["cap"], 10);
        assert_eq!(exchange["data"]["price"], 500);
        assert!(exchange["data"]["base"].as_i64().unwrap() > 0);

        for _ in 0..2 {
            let started = Utc::now().timestamp_millis();
            handle_client_message(&state, &room, "test", 1, &tx, "soulInfo", json!({})).await;
            let soul: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(soul["type"], "soulInfo");
            assert_eq!(soul["data"]["enabled"], false);
            assert_eq!(soul["data"]["karma"], 7);
            assert_eq!(soul["data"]["markers"], json!([]));
            assert!(soul["data"]["at"].as_i64().unwrap() >= started);
        }
        assert!(rx.try_recv().is_err());
        assert_eq!(state.db.read().await.characters[&1], before);
    }

    #[tokio::test]
    async fn websocket_lt_exchange_transaction_returns_public_result_and_wallet() {
        let (state, room, tx, mut rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["wallet"]["ngoc"] = json!(500);
            ch["wallet"]["khoa"] = json!(500);
            ch["wallet"]["topupVnd"] = json!(0);
            ch["linhThach"] = json!(0);
        }
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "ltExchange",
            json!({
                "requestId":"550e8400-e29b-41d4-a716-446655440000",
                "pay":"khoa"
            }),
        )
        .await;
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        let wallet = packets
            .iter()
            .find(|packet| packet["type"] == "wallet")
            .unwrap();
        let response = packets
            .iter()
            .find(|packet| packet["type"] == "ltExchange")
            .unwrap();
        assert_eq!(wallet["data"]["khoa"], 0);
        assert_eq!(response["data"]["status"], "ok");
        assert_eq!(
            response["data"]["requestId"],
            "550e8400-e29b-41d4-a716-446655440000"
        );
        assert_eq!(response["data"]["state"]["used"], 1);
        assert_eq!(response["data"]["result"]["base"], 25_000);
        assert_eq!(
            state.db.read().await.characters[&1]["linhThach"],
            response["data"]["result"]["total"]
        );
    }

    #[tokio::test]
    async fn scaffold_reward_commands_fail_closed_without_mutation() {
        let (state, room, tx, _rx) = fixture().await;
        let before = state.db.read().await.characters[&1].clone();
        for command in [
            "craft",
            "gemFuse",
            "openBox",
            "salvage",
            "buyUse",
            "marketSell",
            "marketBuy",
            "marketCancel",
            "claim",
            "kdDraw",
            "wheelSpin",
            "soulCapture",
            "soulRescue",
            "soulShare",
            "vaultSweep",
            "cpUp",
            "cpSalvage",
            "kmOpen",
            "mtUp",
            "swordUp",
            "gvHarvest",
            "petGift",
            "cosStar",
            "tpApply",
            "legendPick",
        ] {
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                command,
                json!({"id":"wp_thaiHu_12","qty":i64::MAX,"nodes":{"patk":i64::MAX}}),
            )
            .await;
            assert_eq!(state.db.read().await.characters[&1], before, "{command}");
        }
    }

    #[tokio::test]
    async fn claim_all_settles_ready_welfare_once() {
        let (state, room, tx, mut rx) = fixture().await;
        let before = state.db.read().await.characters[&1]["linhThach"]
            .as_i64()
            .unwrap_or(0);
        handle_client_message(&state, &room, "test", 1, &tx, "claimAll", json!({})).await;

        let claimed = state.db.read().await.characters[&1].clone();
        assert!(claimed["linhThach"].as_i64().unwrap_or(0) > before);
        assert!(claimed["welfare"]["sign"]["last"]
            .as_str()
            .is_some_and(|day| !day.is_empty()));
        let packets = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str::<Value>(&packet).unwrap())
            .collect::<Vec<_>>();
        assert!(packets.iter().any(|packet| packet["type"] == "wallet"));
        assert!(packets.iter().any(|packet| packet["type"] == "me"));
        assert!(packets.iter().any(|packet| {
            packet["type"] == "toast"
                && packet["data"]["text"]
                    .as_str()
                    .is_some_and(|text| text.contains("Đã nhận"))
        }));

        handle_client_message(&state, &room, "test", 1, &tx, "claimAll", json!({})).await;
        assert_eq!(state.db.read().await.characters[&1], claimed);
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "toast");
        assert_eq!(packet["data"]["kind"], "error");
    }

    #[tokio::test]
    async fn movement_teleport_origin_and_inventory_requests_cannot_mint_resources() {
        let (state, room, tx, _rx) = fixture().await;
        handle_client_message(&state, &room, "test", 1, &tx, "pos", json!({"x":40,"y":30})).await;
        assert_eq!(room.read().await.players["test"].x, 11.5);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "teleport",
            json!({"map":"smThaiHu","x":-1e30,"y":1e30}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1]["map"], "vanKhe");
        handle_client_message(&state, &room, "test", 1, &tx, "portal", json!({"index":0})).await;
        assert_eq!(state.db.read().await.characters[&1]["map"], "vanKhe");
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "originPick",
            json!({"id":"thuSinh"}),
        )
        .await;
        let after = state.db.read().await.characters[&1].clone();
        for command in ["originPick", "sell", "sellMany", "useItem", "equip"] {
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                command,
                json!({"id":"theGia","uid":"missing","qty":i64::MAX,"uids":["missing"]}),
            )
            .await;
            assert_eq!(state.db.read().await.characters[&1], after, "{command}");
        }
    }

    #[tokio::test]
    async fn supported_consumable_effects_apply_live_and_persist_without_consuming_rejected_items()
    {
        let (state, room, tx, mut rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["realm"] = json!(2);
            ch["layer"] = json!(1);
            ch["inventory"] = json!([
                {"uid":"liethoa","id":"lietHoaDan","qty":3},
                {"uid":"hothan","id":"hoThanDan","qty":1},
                {"uid":"haste","id":"tatHanhPhu","qty":2},
                {"uid":"tinhTam","id":"tinhTamDan","qty":1},
                {"uid":"hoiXuan","id":"hoiXuanDan","qty":1},
                {"uid":"tatPhong","id":"tatPhongDan","qty":1},
                {"uid":"thietCot","id":"thietCotDan","qty":1},
                {"uid":"unsupported","id":"tuLinhDan","qty":1}
            ]);
        }
        {
            let mut room = room.write().await;
            let player = room.players.get_mut("test").unwrap();
            player.realm = 2;
            player.layer = 1;
        }

        let before = Utc::now().timestamp_millis();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "useItem",
            json!({"uid":"liethoa","n":2}),
        )
        .await;

        let mut persisted = state.db.read().await.characters[&1].clone();
        assert_eq!(persisted["inventory"][0]["qty"], 1);
        let saved = persisted["effects"]
            .as_array()
            .unwrap()
            .iter()
            .find(|effect| effect["id"] == "lietHoa")
            .unwrap();
        assert!(saved["until"].as_i64().unwrap() >= before + 3_599_000);
        let restored = crate::systems::combat_effects::restore(
            &state,
            &persisted["effects"],
            Utc::now().timestamp_millis(),
        );
        assert!(restored.contains_key("lietHoa"));
        assert!(
            (crate::systems::combat_effects::modifier(&state, &restored, "dmgPct", before,) - 0.12)
                .abs()
                < 1e-12
        );
        assert!(room.read().await.players["test"]
            .effects
            .contains_key("lietHoa"));
        let supported_packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        assert!(supported_packets.iter().any(|packet| {
            packet["type"] == "me"
                && packet["data"]["effects"]
                    .as_array()
                    .is_some_and(|effects| effects.iter().any(|effect| effect["id"] == "lietHoa"))
        }));

        let before_haste = Utc::now().timestamp_millis();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "useItem",
            json!({"uid":"haste","n":2}),
        )
        .await;
        persisted = state.db.read().await.characters[&1].clone();
        let haste = persisted["effects"]
            .as_array()
            .unwrap()
            .iter()
            .find(|effect| effect["id"] == "haste")
            .unwrap();
        assert!(haste["until"].as_i64().unwrap() >= before_haste + 59_000);
        assert!(haste["until"].as_i64().unwrap() <= before_haste + 61_000);
        assert_eq!(
            persisted["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .find(|item| item["uid"] == "haste")
                .unwrap()["qty"],
            1
        );
        assert!(
            (crate::systems::combat_effects::modifier(
                &state,
                &room.read().await.players["test"].effects,
                "speedPct",
                before_haste,
            ) - 0.4)
                .abs()
                < 1e-12
        );

        let base_max_hp = persisted["stats"]["maxHp"].as_i64().unwrap();
        let before_hothan = Utc::now().timestamp_millis();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "useItem",
            json!({"uid":"hothan"}),
        )
        .await;
        persisted = state.db.read().await.characters[&1].clone();
        let ho_than = persisted["effects"]
            .as_array()
            .unwrap()
            .iter()
            .find(|effect| effect["id"] == "hoThan")
            .unwrap();
        assert!(ho_than["until"].as_i64().unwrap() >= before_hothan + 1_799_000);
        assert!(!persisted["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .any(|item| item["uid"] == "hothan"));
        assert_eq!(persisted["stats"]["maxHp"], base_max_hp);
        assert_eq!(
            room.read().await.players["test"].max_hp,
            ((base_max_hp as f64) * 1.1).round() as i64
        );
        assert!(
            (crate::systems::combat_effects::modifier(
                &state,
                &room.read().await.players["test"].effects,
                "dmgTakenPct",
                before_hothan,
            ) + 0.1)
                .abs()
                < 1e-12
        );

        for (uid, effect_id, modifier, expected) in [
            ("tinhTam", "tinhTam", "effRes", 0.08),
            ("hoiXuan", "hoiXuan", "healOut", 0.1),
            ("tatPhong", "tatPhong", "speedPct", 0.06),
            ("thietCot", "thietCot", "critRes", 0.04),
        ] {
            handle_client_message(&state, &room, "test", 1, &tx, "useItem", json!({"uid":uid}))
                .await;
            persisted = state.db.read().await.characters[&1].clone();
            assert!(persisted["effects"]
                .as_array()
                .unwrap()
                .iter()
                .any(|effect| effect["id"] == effect_id));
            let active = room.read().await;
            let actual = crate::systems::combat_effects::modifier(
                &state,
                &active.players["test"].effects,
                modifier,
                Utc::now().timestamp_millis(),
            );
            let expected = if modifier == "speedPct" {
                0.46
            } else {
                expected
            };
            assert!((actual - expected).abs() < 1e-12, "{effect_id}: {actual}");
        }

        let before_rejected = persisted.clone();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "useItem",
            json!({"uid":"unsupported"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before_rejected);
        assert!(!room.read().await.players["test"]
            .effects
            .contains_key("tuLinh"));
        let rejected_packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        assert!(rejected_packets
            .iter()
            .any(|packet| { packet["type"] == "toast" && packet["data"]["kind"] == "error" }));
    }

    #[tokio::test]
    async fn combat_enforces_skill_ownership_range_alive_mp_and_cooldown() {
        let (state, room, tx, _rx) = fixture().await;
        let mid = {
            let mut r = room.write().await;
            let (mid, m) = r.monsters.iter_mut().next().unwrap();
            m.x = 12.0;
            m.y = 16.5;
            m.hp = 1_000_000;
            m.max_hp = m.hp;
            mid.clone()
        };
        execute_skill_cast(&state, &room, "test", 1, &tx, "fake", Some(mid.clone())).await;
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_loiDinh",
            Some(mid.clone()),
        )
        .await;
        assert_eq!(room.read().await.monsters[&mid].hp, 1_000_000);
        state.db.write().await.characters.get_mut(&1).unwrap()["skills"]["th_kiemKhi"] = json!(1);
        room.write().await.players.get_mut("test").unwrap().mp = 9;
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_kiemKhi",
            Some(mid.clone()),
        )
        .await;
        room.write().await.players.get_mut("test").unwrap().mp = 50;
        room.write().await.players.get_mut("test").unwrap().hp = 0;
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_kiemKhi",
            Some(mid.clone()),
        )
        .await;
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("test").unwrap();
            p.hp = 500;
            p.x = 40.0;
        }
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_kiemKhi",
            Some(mid.clone()),
        )
        .await;
        assert_eq!(room.read().await.monsters[&mid].hp, 1_000_000);
        room.write().await.players.get_mut("test").unwrap().x = 11.5;
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_kiemKhi",
            Some(mid.clone()),
        )
        .await;
        let hp = room.read().await.monsters[&mid].hp;
        assert!(hp < 1_000_000);
        assert_eq!(room.read().await.players["test"].mp, 40);
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_kiemKhi",
            Some(mid.clone()),
        )
        .await;
        assert_eq!(room.read().await.monsters[&mid].hp, hp);
        assert_eq!(room.read().await.players["test"].mp, 40);
        assert_eq!(state.db.read().await.characters[&1]["mp"], 40);
        // Replacing a room entity (reconnect) must not reset cooldowns.
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("test").unwrap();
            p.last_attack_at = 0;
            p.skill_cooldowns.clear();
        }
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_kiemKhi",
            Some(mid.clone()),
        )
        .await;
        assert_eq!(room.read().await.monsters[&mid].hp, hp);
        assert_eq!(state.db.read().await.characters[&1]["mp"], 40);
    }

    #[tokio::test]
    async fn breakthrough_requires_full_layer_tuvi_and_consumes_selected_pill_once() {
        let (state, room, tx, _rx) = fixture().await;
        state.config.write().await.rates.breakthrough_chance_bonus = 1.0;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["tuVi"] = json!(1_000_000_000);
        }
        handle_client_message(&state, &room, "test", 1, &tx, "breakthrough", json!({})).await;
        assert_eq!(state.db.read().await.characters[&1]["realm"], 0);
        state.db.write().await.characters.get_mut(&1).unwrap()["layer"] = json!(9);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "breakthrough",
            json!({"usePill":true}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1]["realm"], 0);
        let before = {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            add_item_to_inventory(&state, ch, "trucCoDan", 1, false);
            ch["skillPoints"].as_i64().unwrap()
        };
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "breakthrough",
            json!({"usePill":true}),
        )
        .await;
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["realm"], 1);
        assert_eq!(db.characters[&1]["layer"], 1);
        assert_eq!(db.characters[&1]["skillPoints"], before + 3);
        assert!(!db.characters[&1]["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .any(|i| i["id"] == "trucCoDan"));
        drop(db);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "breakthrough",
            json!({"usePill":true}),
        )
        .await;
        assert_eq!(
            state.db.read().await.characters[&1]["skillPoints"],
            before + 3
        );
    }

    #[tokio::test]
    async fn garden_join_uses_persisted_owner_isolates_visitors_and_restores_envelope() {
        use axum::{routing::get, Router};
        use tokio_tungstenite::{connect_async, tungstenite::Message as ClientMessage};
        let state = crate::state::test_support::state();
        for aid in 1..=4 {
            let mut ch = state
                .build_new_character(aid, &format!("Garden{aid}"), "thaiHu", &json!({}), "kim")
                .await;
            ch["realm"] = json!(3);
            ch["map"] = json!("dongPhu");
            ch["instance"] = json!(match aid {
                1 | 2 => "g1",
                3 => "g3",
                _ => "g999",
            });
            ch["gv"] = json!({"theme":"thanhSon","open":{"all":true}});
            let token = format!("garden-token-{aid}");
            let mut db = state.db.write().await;
            db.characters.insert(aid, ch);
            db.accounts.insert(
                format!("garden{aid}"),
                crate::state::AccountRecord {
                    id: aid,
                    username: format!("garden{aid}"),
                    password: "test".into(),
                    token: token.clone(),
                    banned: false,
                    ban_reason: None,
                    created_at: 0,
                },
            );
            state.token_to_account.insert(token, aid);
        }
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let address = listener.local_addr().unwrap();
        let app = Router::new()
            .route("/room/:name", get(ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let mut sockets = Vec::new();
        let mut welcomes = Vec::new();
        for aid in 1..=4 {
            let (mut socket, _) = connect_async(format!("ws://{address}/room/world"))
                .await
                .unwrap();
            socket.send(ClientMessage::Text(json!({"_op":"join","options":{"token":format!("garden-token-{aid}"),"mapId":"smThaiHu","instance":"g3","line":9}}).to_string())).await.unwrap();
            let frame = tokio::time::timeout(std::time::Duration::from_secs(2), socket.next())
                .await
                .unwrap()
                .unwrap()
                .unwrap();
            welcomes.push(serde_json::from_str::<Value>(frame.to_text().unwrap()).unwrap());
            sockets.push(socket);
        }
        assert_eq!(welcomes[0]["roomId"], "room_dongPhu_g1_1");
        assert_eq!(welcomes[1]["roomId"], "room_dongPhu_g1_1");
        assert_eq!(
            welcomes[1]["state"]["players"].as_object().unwrap().len(),
            2
        );
        assert_eq!(welcomes[2]["roomId"], "room_dongPhu_g3_1");
        assert_eq!(
            welcomes[2]["state"]["players"].as_object().unwrap().len(),
            1
        );
        assert_eq!(welcomes[3]["roomId"], "room_vanKhe_5");
        assert_eq!(state.db.read().await.characters[&4]["instance"], "");
        let garden = welcomes[1]["messages"]
            .as_array()
            .unwrap()
            .iter()
            .find(|packet| packet["type"] == "garden")
            .unwrap();
        assert_eq!(garden["data"]["name"], "Garden1");
        assert_eq!(garden["data"]["home"], true);
        assert_eq!(garden["data"]["guests"], 1);
        assert_eq!(garden["data"]["guest"]["tour"], true);
        let own = get_character_room(&state, "dongPhu", 1, "g1").await;
        let other = get_character_room(&state, "dongPhu", 1, "g3").await;
        assert!(!Arc::ptr_eq(&own, &other));
        // Characters on the public map with no instance belong in its public
        // room; private garden instances remain isolated from that room.
        let public = state.get_or_create_room("dongPhu", 1).await;
        assert!(character_matches_room(
            &json!({"map":"dongPhu"}),
            &*public.read().await
        ));
        let private = get_character_room(&state, "dongPhu", 1, "g999").await;
        assert!(!character_matches_room(
            &json!({"map":"dongPhu","instance":"g3"}),
            &*private.read().await
        ));
        drop(sockets);
        server.abort();
    }

    #[tokio::test]
    async fn boss_phases_trigger_once_gate_abilities_and_remove_defeated_summons() {
        let (state, room, _tx, mut rx) = fixture().await;
        authorize_test_player(&state).await;
        let parent_id = {
            let mut r = room.write().await;
            let mut parent = r.monsters.values().next().unwrap().clone();
            r.monsters.clear();
            parent.id = "phase-boss".into();
            parent.hp = 400;
            parent.max_hp = 1000;
            parent.x = 11.5;
            parent.y = 16.5;
            parent.spawn_x = 10.0;
            parent.spawn_y = 15.0;
            parent.spawn_w = 3.0;
            parent.spawn_h = 3.0;
            parent.is_boss = true;
            parent.aggro_range = 10.0;
            parent.range = 5.0;
            parent.atk = 0;
            parent.attack_ms = i64::MAX;
            parent.target_session = Some("test".into());
            parent.last_attack_at = 0;
            parent.pending_telegraph = None;
            parent.boss_phases = vec![
                json!({"at":0.5,"enrage":true,"summon":{"monster":"hoMi","count":2}}),
                json!({"at":0.2}),
            ];
            parent.triggered_phases.clear();
            parent.abilities = vec![
                json!({"id":"phase-two","phase":2,"cooldownMs":10000,"windupMs":10000,"at":"self","shape":{"kind":"circle","radius":1},"power":1}),
            ];
            let id = parent.id.clone();
            r.monsters.insert(id.clone(), parent);
            id
        };
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if room.read().await.monsters.len() == 3 {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        {
            let r = room.read().await;
            assert_eq!(r.monsters[&parent_id].triggered_phases, vec![0]);
            assert!(r.monsters[&parent_id].enraged);
            assert!(r.monsters[&parent_id].pending_telegraph.is_none());
            assert!(r
                .monsters
                .values()
                .filter(|m| m.id != parent_id)
                .all(|m| m.kind == "hoMi" && m.respawn_ms < 0));
        }
        let summon_id = {
            let mut r = room.write().await;
            r.monsters.get_mut(&parent_id).unwrap().hp = 100;
            let summon = r.monsters.values_mut().find(|m| m.id != parent_id).unwrap();
            summon.hp = 0;
            summon.respawn_at = crate::systems::combat::monster_respawn_at(
                summon,
                Utc::now().timestamp_millis(),
                1.0,
            );
            assert_eq!(summon.respawn_at, 0);
            summon.id.clone()
        };
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                let r = room.read().await;
                if !r.monsters.contains_key(&summon_id)
                    && r.monsters[&parent_id].pending_telegraph.is_some()
                {
                    break;
                }
                drop(r);
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        {
            let r = room.read().await;
            assert_eq!(r.monsters.len(), 2);
            assert_eq!(r.monsters[&parent_id].triggered_phases, vec![0, 1]);
            assert_eq!(
                r.monsters[&parent_id]
                    .pending_telegraph
                    .as_ref()
                    .unwrap()
                    .ability_id,
                "phase-two"
            );
        }
        assert!(std::iter::from_fn(|| rx.try_recv().ok())
            .map(|s| serde_json::from_str::<Value>(&s).unwrap())
            .any(|packet| packet["removedMonsters"]
                .as_array()
                .is_some_and(|ids| ids.contains(&json!(summon_id)))));
        runner.abort();
    }

    #[tokio::test]
    async fn arena_runs_over_real_socket_private_room_auto_combat_and_returns_once() {
        use axum::{routing::get, Router};
        use tokio_tungstenite::{
            connect_async, tungstenite::Message as ClientMessage, MaybeTlsStream, WebSocketStream,
        };
        type Client = WebSocketStream<MaybeTlsStream<tokio::net::TcpStream>>;
        async fn packet(socket: &mut Client, kind: &str) -> Value {
            tokio::time::timeout(std::time::Duration::from_secs(5), async {
                loop {
                    let msg = socket.next().await.expect("socket remains open").unwrap();
                    if let ClientMessage::Text(raw) = msg {
                        let value: Value = serde_json::from_str(&raw).unwrap();
                        if value["_op"] == kind || value["_op"] == "msg" && value["type"] == kind {
                            return value;
                        }
                    }
                }
            })
            .await
            .unwrap_or_else(|_| panic!("waiting for socket packet {kind}"))
        }
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "SocketArena", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        state.recalculate_character_stats(&mut ch);
        ch["hp"] = json!(73);
        ch["mp"] = json!(29);
        state.db.write().await.characters.insert(1, ch.clone());
        state.db.write().await.accounts.insert(
            "arena".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "arena".into(),
                password: "test".into(),
                token: "arena-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.token_to_account.insert("arena-token".into(), 1);
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("ws://{}/room/world", listener.local_addr().unwrap());
        let app = Router::new()
            .route("/room/:name", get(ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"arena-token"}}).to_string(),
            ))
            .await
            .unwrap();
        let welcome = packet(&mut socket, "welcome").await;
        assert!(welcome["messages"]
            .as_array()
            .unwrap()
            .iter()
            .any(|m| m["type"] == "liveContent" && m["data"]["trade"] == true));
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"arenaInfo","data":{}}).to_string(),
            ))
            .await
            .unwrap();
        packet(&mut socket, "arena").await;
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"arenaFight","data":{"i":0,"win":true,"hp":[999999,0]}})
                    .to_string(),
            ))
            .await
            .unwrap();
        let travel = packet(&mut socket, "travel").await;
        assert_eq!(travel["data"]["map"], "luanKiemDai");
        let instance = travel["data"]["instance"].as_str().unwrap().to_owned();
        assert_eq!(state.db.read().await.characters[&1]["arena"]["used"], 1);
        socket.close(None).await.unwrap();
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            while state.active_sessions.contains_key(&1) {
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket.send(ClientMessage::Text(json!({"_op":"join","options":{"token":"arena-token","mapId":"luanKiemDai","instance":instance}}).to_string())).await.unwrap();
        let joined = packet(&mut socket, "welcome").await;
        let sid = joined["sessionId"].as_str().unwrap().to_owned();
        assert!(joined["roomId"].as_str().unwrap().contains(&instance));
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"arenaReady","data":{}}).to_string(),
            ))
            .await
            .unwrap();
        let room = tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                for room in state.rooms.iter() {
                    let candidate = room.value().clone();
                    if candidate.read().await.arena.is_some() {
                        return candidate;
                    }
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let foe_id = room.read().await.arena.as_ref().unwrap().foe_sid.clone();
        assert_eq!(room.read().await.players[&foe_id].account_id, 0);
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"arenaReady","data":{}}).to_string(),
            ))
            .await
            .unwrap();
        let persisted = state.db.read().await.characters[&1].clone();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"useItem","data":{"uid":"fake"}}).to_string(),
            ))
            .await
            .unwrap();
        packet(&mut socket, "toast").await;
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"],
            persisted["inventory"]
        );
        {
            let mut r = room.write().await;
            let (x, y) = (r.players[&sid].x, r.players[&sid].y);
            let foe = r.players.get_mut(&foe_id).unwrap();
            foe.x = x + 0.5;
            foe.y = y;
            foe.hp = 10_000;
            foe.max_hp = 10_000;
            foe.last_attack_at = Utc::now().timestamp_millis() + 60_000;
            let b = r.arena.as_mut().unwrap();
            b.starts_at = Utc::now().timestamp_millis() - 1;
            b.ends_at = Utc::now().timestamp_millis() + 90_000;
            b.attacker["stats"]["patk"] = json!(1000);
            b.attacker["stats"]["matk"] = json!(1000);
        }
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            loop {
                if room
                    .read()
                    .await
                    .players
                    .get(&foe_id)
                    .is_some_and(|p| p.hp < 10_000)
                {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .expect("clicked player target performs real basic attacks");
        room.write().await.players.get_mut(&foe_id).unwrap().hp = 0;
        let result = packet(&mut socket, "arenaResult").await;
        assert_eq!(result["data"]["win"], true);
        let returned = packet(&mut socket, "travel").await;
        assert_eq!(returned["data"]["map"], "vanKhe");
        let current = state.db.read().await.characters[&1].clone();
        assert_eq!(current["hp"], 73);
        assert_eq!(current["mp"], 29);
        assert_eq!(current["arena"]["used"], 1);
        assert_eq!(current["arena"]["win"], 1);
        assert!(current["arena"]["_battle"].is_null());
        assert!(!state.db.read().await.characters.contains_key(&0));
        runner.abort();
        server.abort();
    }

    #[tokio::test]
    async fn websocket_auth_rejoin_and_invalid_action_checks_over_real_connection() {
        use axum::{routing::get, Router};
        use tokio_tungstenite::{connect_async, tungstenite::Message as ClientMessage};
        let state = crate::state::test_support::state();
        state.config.write().await.lines_per_map = 3;
        let ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        state.db.write().await.characters.insert(1, ch.clone());
        state.db.write().await.accounts.insert(
            "test".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "test".into(),
                password: "test".into(),
                token: "valid-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.token_to_account.insert("valid-token".into(), 1);
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let address = listener.local_addr().unwrap();
        let app = Router::new()
            .route("/room/:name", get(ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let url = format!("ws://{address}/room/world");
        let (mut anonymous, _) = connect_async(&url).await.unwrap();
        anonymous
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"bad-token"}}).to_string(),
            ))
            .await
            .unwrap();
        let rejection = tokio::time::timeout(std::time::Duration::from_secs(2), anonymous.next())
            .await
            .unwrap()
            .unwrap()
            .unwrap();
        assert!(rejection.to_text().unwrap().contains("4001"));
        assert!(state.active_sessions.is_empty());
        let (mut socket, _) = connect_async(&url).await.unwrap();
        let join=json!({"_op":"join","options":{"token":"valid-token","mapId":"smThaiHu","line":u64::MAX}}).to_string();
        socket
            .send(ClientMessage::Text(join.clone()))
            .await
            .unwrap();
        let welcome = tokio::time::timeout(std::time::Duration::from_secs(2), socket.next())
            .await
            .unwrap()
            .unwrap()
            .unwrap();
        let welcome: Value = serde_json::from_str(welcome.to_text().unwrap()).unwrap();
        assert_eq!(welcome["_op"], "welcome");
        assert_eq!(welcome["roomId"], "room_vanKhe_3");
        let (mut duplicate, _) = connect_async(&url).await.unwrap();
        duplicate
            .send(ClientMessage::Text(join.clone()))
            .await
            .unwrap();
        let rejection = tokio::time::timeout(std::time::Duration::from_secs(2), duplicate.next())
            .await
            .unwrap()
            .unwrap()
            .unwrap();
        assert!(rejection.to_text().unwrap().contains("phiên khác"));
        assert_eq!(state.active_sessions.len(), 1);
        let before = state.db.read().await.characters[&1].clone();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"gm","data":{"linhThach":i64::MAX}}).to_string(),
            ))
            .await
            .unwrap();
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                let reply = socket.next().await.unwrap().unwrap();
                if reply.to_text().unwrap().contains("chưa được") {
                    break;
                }
            }
        })
        .await
        .expect("unauthorized GM action is rejected after join restoration packets");
        assert_eq!(state.db.read().await.characters[&1], before);
        socket.send(ClientMessage::Text(join)).await.unwrap();
        let _ = tokio::time::timeout(std::time::Duration::from_secs(2), socket.next()).await;
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            while !state.active_sessions.is_empty() {
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        assert!(state.rooms.iter().all(|r| r
            .value()
            .try_read()
            .map(|r| r.players.is_empty())
            .unwrap_or(false)));
        server.abort();
    }

    #[tokio::test]
    async fn world_tick_syncs_meditation_resources_and_evicts_banned_sessions() {
        let (state, room, _tx, _rx) = fixture().await;
        state.db.write().await.accounts.insert(
            "test".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "test".into(),
                password: "test".into(),
                token: "test-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.active_sessions.insert(1, "test".into());
        {
            let mut r = room.write().await;
            r.monsters.clear();
            let p = r.players.get_mut("test").unwrap();
            p.hp = 100;
            p.mp = 0;
            p.meditate = true;
        }
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if room.read().await.players["test"].mp > 0 {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let mp = room.read().await.players["test"].mp;
        assert_eq!(state.db.read().await.characters[&1]["mp"], mp);
        state
            .db
            .write()
            .await
            .accounts
            .get_mut("test")
            .unwrap()
            .banned = true;
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if room.read().await.players.is_empty() {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        assert!(state.active_sessions.is_empty());
        runner.abort();
    }
}

pub async fn run_world_loop(state: Arc<AppState>) {
    // 12.5 Hz (80ms) authoritative tick loop matching the client's 160ms interpolation buffer
    let mut interval = tokio::time::interval(std::time::Duration::from_millis(80));
    loop {
        interval.tick().await;
        let now_ms = Utc::now().timestamp_millis();
        let cfg = state.config.read().await.clone();
        crate::systems::social_trade::tick(&state, now_ms).await;
        let room_arcs: Vec<Arc<RwLock<MapRoom>>> =
            state.rooms.iter().map(|r| r.value().clone()).collect();

        for room_arc in room_arcs {
            let mut auto_casts = Vec::new();
            let mut med_updates = Vec::new();
            let mut removed_sessions = Vec::new();

            {
                let mut room = room_arc.write().await;
                if room.players.is_empty() {
                    continue;
                }
                let result = commit_room_change(&state, &mut room, |db, room| {
                let allowed_accounts: std::collections::HashMap<u64, String> = db
                    .accounts
                    .values()
                    .filter(|a| !a.banned && !a.token.is_empty())
                    .map(|a| (a.id, a.token.clone()))
                    .collect();
                let combat_characters: std::collections::HashMap<u64, Value> = db.characters.iter().map(|(account_id, ch)| {
                    (*account_id, json!({"name":ch["name"],"realm":ch["realm"],"layer":ch["layer"],
                        "pk":ch["pk"],"pkColor":ch["pkColor"],"party":ch["party"],"partner":ch["partner"],"guild":ch["guild"],
                        "autoCfg":ch["autoCfg"],"stats":ch["stats"],"root":ch["root"],"sect":ch["sect"],"map":ch["map"],"instance":ch["instance"]}))
                }).collect();
                let mut player_hp_syncs = Vec::new();
                let mut dot_kills = Vec::new();
                let mut removed = Vec::new();
                let room_map = room.map_id.clone();
                let room_instance = room_garden_instance(&room).map(str::to_owned);
                let arena_bots = room
                    .players
                    .iter()
                    .filter(|(_, p)| p.account_id == 0)
                    .filter_map(|(sid, _)| {
                        crate::systems::arena::fighter_character(&room, sid).map(|_| sid.clone())
                    })
                    .collect::<std::collections::HashSet<_>>();
                room.players.retain(|sid,p|{
                    if p.account_id == 0 && arena_bots.contains(sid) { return true; }
                    let authenticated=allowed_accounts.get(&p.account_id)==Some(&p.auth_token) && state.active_sessions.get(&p.account_id).map(|s|s.value()==sid).unwrap_or(false);
                    let located=combat_characters.get(&p.account_id).is_some_and(|ch|ch["map"].as_str()==Some(room_map.as_str()) && match room_instance.as_deref(){Some(instance)=>ch["instance"].as_str()==Some(instance),None=>ch["instance"].as_str().is_none_or(str::is_empty)});
                    if !authenticated {
                        let _=p.tx.send(json!({"_op":"error","code":4001,"message":"Phiên đăng nhập đã hết hiệu lực."}).to_string());
                    }
                    if !authenticated || !located {
                        removed_sessions.push((p.account_id,sid.clone()));
                        removed.push(sid.clone());
                    }
                    authenticated && located
                });
                if !removed.is_empty() {
                    broadcast_room_packet(&room, &json!({"_op":"patch","removedPlayers":removed}));
                }
                if room.players.is_empty() {
                    return Ok(());
                }

                let mut patched_monsters = serde_json::Map::new();
                let mut patched_players = serde_json::Map::new();
                let mut fx_events = Vec::new();
                let removed_summons: Vec<_> = room
                    .monsters
                    .iter()
                    .filter(|(_, m)| m.respawn_ms < 0 && m.hp <= 0)
                    .map(|(id, _)| id.clone())
                    .collect();
                room.monsters.retain(|_, m| m.respawn_ms >= 0 || m.hp > 0);

                let account_sessions: std::collections::HashMap<u64, String> = room
                    .players
                    .iter()
                    .map(|(sid, player)| (player.account_id, sid.clone()))
                    .collect();
                let arena_characters = room
                    .players
                    .keys()
                    .filter_map(|sid| {
                        crate::systems::arena::fighter_character(&room, sid)
                            .map(|ch| (sid.clone(), ch))
                    })
                    .collect::<std::collections::HashMap<_, _>>();
                for (sid, p) in room.players.iter_mut() {
                    let stats = &arena_characters
                        .get(sid)
                        .or_else(|| combat_characters.get(&p.account_id))
                        .unwrap_or(&Value::Null)["stats"];
                    p.max_hp = combat_effects::effective_max_hp(
                        &state,
                        stats["maxHp"].as_i64().unwrap_or(p.max_hp),
                        &p.effects,
                        now_ms,
                    );
                    p.hp = p.hp.clamp(0, p.max_hp);
                    let tick = combat_effects::tick_with_modifiers(
                        &state,
                        &mut p.effects,
                        &mut p.hp,
                        p.max_hp,
                        number(stats, "healPct"),
                        number(stats, "dmgTakenPct"),
                        now_ms,
                    );
                    if tick.changed {
                        if p.hp <= 0 && p.dead_at == 0 {
                            p.hp = 0;
                            p.dead_at = now_ms;
                            p.action = "dead".into();
                            p.meditate = false;
                            p.auto_combat = false;
                            p.target_id = None;
                            fx_events.push(json!({"k":"death","id":sid,"by":"dot"}));
                            send_room_msg(
                                &p.tx,
                                "died",
                                json!({"mon":tick.dots.last().map(|dot|dot.source_name.as_str()).unwrap_or(""),"lost":0}),
                            );
                        }
                        patched_players.insert(sid.clone(), serialize_player_entity(p));
                        player_hp_syncs.push(p.account_id);
                        for dot in tick.dots {
                            let mut event = json!({
                                "k":"hit",
                                "to":sid,
                                "dmg":dot.damage,
                                "by":"dot",
                                "effect":dot.effect_id
                            });
                            if let Some(source_session) =
                                account_sessions.get(&dot.source_account_id)
                            {
                                event["from"] = json!(source_session);
                            } else if dot.source_account_id == 0 {
                                event["from"] = json!(dot.source_name);
                            }
                            fx_events.push(event);
                        }
                    }
                }
                for (mid, m) in room.monsters.iter_mut() {
                    let tick =
                        combat_effects::tick(&state, &mut m.effects, &mut m.hp, m.max_hp, now_ms);
                    if tick.changed {
                        for dot in &tick.dots {
                            let source_session = account_sessions.get(&dot.source_account_id);
                            let mut event = json!({
                                "k":"hit",
                                "to":mid,
                                "dmg":dot.damage,
                                "by":"dot",
                                "effect":dot.effect_id
                            });
                            if let Some(source_session) = source_session {
                                event["from"] = json!(source_session);
                            }
                            fx_events.push(event);
                        }
                        if m.hp <= 0 && !tick.dots.is_empty() {
                            let mut by_source =
                                std::collections::BTreeMap::<u64, (i64, String)>::new();
                            for dot in tick.dots {
                                let entry = by_source
                                    .entry(dot.source_account_id)
                                    .or_insert((0, dot.source_name));
                                entry.0 = entry.0.saturating_add(dot.damage);
                            }
                            let killer = by_source
                                .into_iter()
                                .max_by(|a, b| a.1 .0.cmp(&b.1 .0).then_with(|| b.0.cmp(&a.0)));
                            if let Some((killer_account_id, (_, killer_name))) = killer {
                                m.action = "dead".to_owned();
                                m.respawn_at = crate::systems::combat::monster_respawn_at(
                                    m,
                                    now_ms,
                                    cfg.combat.monster_respawn_multiplier,
                                );
                                m.target_session = None;
                                m.pending_telegraph = None;
                                m.triggered_phases.clear();
                                m.enraged = false;
                                m.last_killer = killer_name.clone();
                                m.effects.clear();
                                let target_session = account_sessions.get(&killer_account_id);
                                fx_events.push(json!({
                                    "k":"death",
                                    "id":mid,
                                    "to":target_session,
                                    "by":"dot"
                                }));
                                dot_kills.push(crate::systems::combat::DotKill {
                                    monster_id: mid.clone(),
                                    kind: m.kind.clone(),
                                    is_boss: m.is_boss,
                                    tu_vi: m.tu_vi,
                                    linh_thach: m.linh_thach,
                                    drops: m.drops.clone(),
                                    gear_drop: m.gear_drop.clone(),
                                    killer_account_id,
                                    killer_name,
                                });
                            }
                        }
                        patched_monsters.insert(mid.clone(), serialize_monster(m));
                    }
                }

                // 1. Respawn dead monsters
                for (mid, m) in room.monsters.iter_mut() {
                    if m.hp <= 0 && m.respawn_at > 0 && now_ms >= m.respawn_at {
                        m.hp = m.max_hp;
                        m.action.clear();
                        m.respawn_at = 0;
                        m.x = m.spawn_x + (m.spawn_w * 0.5);
                        m.y = m.spawn_y + (m.spawn_h * 0.5);
                        m.patrol_x = m.x;
                        m.patrol_y = m.y;
                        m.target_session = None;
                        m.pending_telegraph = None;
                        m.triggered_phases.clear();
                        m.enraged = false;
                        m.effects.clear();
                        patched_monsters.insert(mid.clone(), serialize_monster(m));
                    }
                }

                // Snapshot player positions for Monster & Boss AI
                let player_snapshots: Vec<(String, u64, f64, f64, i64, i64, i64, bool)> = room
                    .players
                    .iter()
                    .map(|(sid, p)| {
                        (
                            sid.clone(),
                            p.account_id,
                            p.x,
                            p.y,
                            p.hp,
                            p.realm,
                            p.layer,
                            p.meditate,
                        )
                    })
                    .collect();

                // 2. Monster & Boss AI: Telegraph execution, Aggro, Chase, Abilities & Patrol
                let mut monster_damage_to_players = Vec::<QueuedMonsterHit>::new();
                let mut summoned = Vec::new();

                for (mid, m) in room.monsters.iter_mut() {
                    if m.hp <= 0 {
                        continue;
                    }
                    for phase_index in 0..m.boss_phases.len() {
                        let phase = m.boss_phases[phase_index].clone();
                        if m.triggered_phases.contains(&phase_index)
                            || m.hp as f64 / m.max_hp.max(1) as f64
                                > phase["at"].as_f64().unwrap_or(0.0)
                        {
                            continue;
                        }
                        m.triggered_phases.push(phase_index);
                        if phase["enrage"].as_bool().unwrap_or(false) {
                            m.enraged = true;
                        }
                        if let Some(say) = phase["say"].as_str() {
                            fx_events.push(json!({"k":"say","from":mid,"text":say}));
                        }
                        if phase["summon"].is_object() {
                            summoned.extend(summon_monsters(&state, m, &phase["summon"], now_ms));
                        }
                        patched_monsters.insert(mid.clone(), serialize_monster(m));
                    }
                    if combat_effects::flag(&state, &m.effects, "stun", now_ms) {
                        continue;
                    }

                    // 2a. Execute pending telegraph ability if windup completed
                    if let Some(ref tele) = m.pending_telegraph {
                        if now_ms >= tele.execute_at {
                            let tele = m.pending_telegraph.take().unwrap();
                            if let Some(ability) = m
                                .abilities
                                .iter()
                                .find(|ab| ab["id"].as_str() == Some(tele.ability_id.as_str()))
                                .cloned()
                            {
                                if ability["summon"].is_object() {
                                    summoned.extend(summon_monsters(
                                        &state,
                                        m,
                                        &ability["summon"],
                                        now_ms,
                                    ));
                                }
                                for effect in ability["effects"]
                                    .as_array()
                                    .into_iter()
                                    .flatten()
                                    .filter(|effect| effect["to"].as_str() == Some("self"))
                                {
                                    if rand::thread_rng().gen::<f64>()
                                        < effect["chance"].as_f64().unwrap_or(1.0).clamp(0.0, 1.0)
                                    {
                                        combat_effects::apply(
                                            &state,
                                            &mut m.effects,
                                            effect,
                                            1,
                                            m.max_hp,
                                            now_ms,
                                        );
                                    }
                                }
                            }
                            if tele.charge {
                                let len = tele
                                    .shape
                                    .get("length")
                                    .and_then(|v| v.as_f64())
                                    .unwrap_or(4.0)
                                    * 0.72;
                                m.x = (m.x + tele.dir.cos() * len).clamp(
                                    (m.spawn_x - 10.0).max(2.0),
                                    m.spawn_x + m.spawn_w + 10.0,
                                );
                                m.y = (m.y + tele.dir.sin() * len).clamp(
                                    (m.spawn_y - 10.0).max(2.0),
                                    m.spawn_y + m.spawn_h + 10.0,
                                );
                                fx_events.push(json!({
                                    "k": "move",
                                    "id": mid,
                                    "x": m.x,
                                    "y": m.y,
                                    "kind": "dash"
                                }));
                                patched_monsters.insert(mid.clone(), serialize_monster(m));
                            }

                            fx_events.push(json!({
                                "k": "boom",
                                "from": mid,
                                "x": tele.x,
                                "y": tele.y,
                                "dir": tele.dir,
                                "shape": tele.shape,
                                "el": normalize_base_element(&m.element)
                            }));

                            let targets: Vec<_> = player_snapshots
                                .iter()
                                .filter(|player| {
                                    player.4 > 0
                                        && crate::systems::combat::shape_contains(
                                            &tele.shape,
                                            tele.x,
                                            tele.y,
                                            tele.dir,
                                            player.2,
                                            player.3,
                                            0.35,
                                        )
                                })
                                .collect();
                            let power = tele.power
                                / if tele.split {
                                    targets.len().max(1) as f64
                                } else {
                                    1.0
                                };
                            let effects = m
                                .abilities
                                .iter()
                                .find(|ab| ab["id"].as_str() == Some(tele.ability_id.as_str()))
                                .and_then(|ab| ab["effects"].as_array())
                                .cloned()
                                .unwrap_or_default();
                            for target in targets {
                                monster_damage_to_players.push(QueuedMonsterHit {
                                    monster_id: mid.clone(),
                                    target_session: target.0.clone(),
                                    power,
                                    effects: effects.clone(),
                                });
                            }
                            m.last_attack_at = now_ms;
                            continue;
                        } else {
                            // Still winding up telegraph; hold position
                            continue;
                        }
                    }

                    // 2b. Validate or acquire aggro target
                    let spawn_cx = m.spawn_x + m.spawn_w * 0.5;
                    let spawn_cy = m.spawn_y + m.spawn_h * 0.5;
                    let dist_from_spawn =
                        ((m.x - spawn_cx).powi(2) + (m.y - spawn_cy).powi(2)).sqrt();
                    let leash_dist = if m.is_boss || m.is_world_boss {
                        22.0
                    } else {
                        15.0
                    };

                    if dist_from_spawn > leash_dist {
                        m.target_session = None;
                        m.patrol_x = spawn_cx;
                        m.patrol_y = spawn_cy;
                    }

                    let mut target_info: Option<(String, f64, f64, i64, i64)> = None;
                    if let Some(ref tsid) = m.target_session {
                        if let Some((sid, _acc, px, py, _php, prealm, player_layer, _med)) =
                            player_snapshots.iter().find(|p| &p.0 == tsid && p.4 > 0)
                        {
                            let d = ((px - m.x).powi(2) + (py - m.y).powi(2)).sqrt();
                            if d <= leash_dist {
                                target_info = Some((sid.clone(), *px, *py, *prealm, *player_layer));
                            } else {
                                m.target_session = None;
                            }
                        } else {
                            m.target_session = None;
                        }
                    }

                    // Auto-aggro nearby players for aggressive monsters / bosses
                    if target_info.is_none()
                        && m.behavior != "passive"
                        && m.aggro_range > 0.0
                        && dist_from_spawn <= leash_dist * 0.8
                    {
                        let mut best_d = m.aggro_range;
                        for (sid, _acc, px, py, php, prealm, player_layer, med) in &player_snapshots
                        {
                            if *php <= 0 || *med {
                                continue;
                            }
                            let d = ((px - m.x).powi(2) + (py - m.y).powi(2)).sqrt();
                            if d < best_d {
                                best_d = d;
                                m.target_session = Some(sid.clone());
                                target_info = Some((sid.clone(), *px, *py, *prealm, *player_layer));
                            }
                        }
                    }

                    // 2c. Chase or Attack target player
                    if let Some((tsid, px, py, _prealm, _player_layer)) = target_info {
                        let dist = ((px - m.x).powi(2) + (py - m.y).powi(2)).sqrt();
                        let atk_range = m.range.max(1.3);

                        // Check if an ability can be cast
                        let mut started_telegraph = false;
                        if !m.abilities.is_empty()
                            && !combat_effects::flag(&state, &m.effects, "silence", now_ms)
                            && dist <= (atk_range + 3.5)
                            && now_ms - m.last_attack_at >= 1200
                        {
                            for ab in &m.abilities {
                                if ab["phase"].as_u64().unwrap_or(0)
                                    > m.triggered_phases.len() as u64
                                {
                                    continue;
                                }
                                let ab_id = ab
                                    .get("id")
                                    .and_then(|v| v.as_str())
                                    .unwrap_or("skill")
                                    .to_string();
                                let cd_until =
                                    m.ability_cooldowns.get(&ab_id).copied().unwrap_or(0);
                                if now_ms >= cd_until {
                                    let cd_ms = ab
                                        .get("cooldownMs")
                                        .and_then(|v| v.as_i64())
                                        .unwrap_or(9000)
                                        .max(80);
                                    let windup_ms = ab
                                        .get("windupMs")
                                        .and_then(|v| v.as_i64())
                                        .unwrap_or(950)
                                        .max(80);
                                    let at =
                                        ab.get("at").and_then(|v| v.as_str()).unwrap_or("self");
                                    let (tx, ty) = if at == "target" || at == "random" {
                                        (px, py)
                                    } else {
                                        (m.x, m.y)
                                    };
                                    let dir = (py - m.y).atan2(px - m.x);
                                    let shape = ab.get("shape").cloned().unwrap_or_else(
                                        || json!({"kind": "circle", "radius": 2.4}),
                                    );
                                    let power =
                                        ab.get("power").and_then(|v| v.as_f64()).unwrap_or(0.0);
                                    let charge =
                                        ab.get("charge").and_then(|v| v.as_bool()).unwrap_or(false);
                                    let split =
                                        ab.get("split").and_then(|v| v.as_bool()).unwrap_or(false);

                                    m.ability_cooldowns.insert(ab_id.clone(), now_ms + cd_ms);
                                    m.last_attack_at = now_ms;

                                    fx_events.push(json!({
                                        "k": "tele",
                                        "from": mid,
                                        "x": tx,
                                        "y": ty,
                                        "dir": dir,
                                        "ms": windup_ms,
                                        "shape": shape,
                                        "share": split
                                    }));

                                    if let Some(say) = ab.get("say").and_then(|v| v.as_str()) {
                                        fx_events.push(json!({
                                            "k": "say",
                                            "from": mid,
                                            "text": say
                                        }));
                                    }

                                    m.pending_telegraph = Some(PendingMonsterTelegraph {
                                        ability_id: ab_id,
                                        ability_name: ab
                                            .get("name")
                                            .and_then(|v| v.as_str())
                                            .unwrap_or("")
                                            .to_string(),
                                        target_session: Some(tsid.clone()),
                                        x: tx,
                                        y: ty,
                                        dir,
                                        shape,
                                        power,
                                        charge,
                                        split,
                                        execute_at: now_ms + windup_ms,
                                    });
                                    started_telegraph = true;
                                    break;
                                }
                            }
                        }

                        if started_telegraph {
                            continue;
                        }

                        if dist > atk_range {
                            if combat_effects::flag(&state, &m.effects, "root", now_ms) {
                                continue;
                            }
                            let speed_mult = if m.enraged { 1.25 } else { 1.0 };
                            let speed_mult = speed_mult
                                * (1.0
                                    + combat_effects::modifier(
                                        &state, &m.effects, "speedPct", now_ms,
                                    ))
                                .max(0.0);
                            let step =
                                (m.speed.max(1.8) * speed_mult * 0.08).min(dist - atk_range * 0.85);
                            if step > 0.01 {
                                let dx = (px - m.x) / dist;
                                let dy = (py - m.y) / dist;
                                m.x += dx * step;
                                m.y += dy * step;
                                patched_monsters.insert(mid.clone(), serialize_monster(m));
                            }
                        } else {
                            let eff_atk_ms = if m.enraged {
                                (m.attack_ms.saturating_mul(3) / 4).max(700)
                            } else {
                                m.attack_ms.max(900)
                            };
                            let eff_atk_ms = (eff_atk_ms as f64
                                / (1.0
                                    + combat_effects::modifier(
                                        &state, &m.effects, "aspdPct", now_ms,
                                    ))
                                .max(0.1))
                            .round() as i64;
                            if now_ms - m.last_attack_at >= eff_atk_ms {
                                m.last_attack_at = now_ms;
                                fx_events.push(json!({
                                    "k": "atk",
                                    "from": mid,
                                    "to": tsid
                                }));
                                monster_damage_to_players.push(QueuedMonsterHit {
                                    monster_id: mid.clone(),
                                    target_session: tsid,
                                    power: 1.0,
                                    effects: state
                                        .monsters_catalog
                                        .get(&m.kind)
                                        .and_then(|def| def["onHit"].as_array())
                                        .cloned()
                                        .unwrap_or_default(),
                                });
                            }
                        }
                    } else {
                        if combat_effects::flag(&state, &m.effects, "root", now_ms) {
                            continue;
                        }
                        // 2d. Gentle idle patrol inside spawn zone
                        let pdx = m.patrol_x - m.x;
                        let pdy = m.patrol_y - m.y;
                        let pdist = (pdx * pdx + pdy * pdy).sqrt();
                        if pdist > 0.06 {
                            let step = (m.speed.max(1.5) * 0.38 * 0.08).min(pdist);
                            m.x += (pdx / pdist) * step;
                            m.y += (pdy / pdist) * step;
                            patched_monsters.insert(mid.clone(), serialize_monster(m));
                        } else if now_ms >= m.next_patrol_at {
                            let mut rng = rand::thread_rng();
                            let w = m.spawn_w.max(2.0);
                            let h = m.spawn_h.max(2.0);
                            m.patrol_x = m.spawn_x + rng.gen_range(0.25..=(w - 0.25).max(0.5));
                            m.patrol_y = m.spawn_y + rng.gen_range(0.25..=(h - 0.25).max(0.5));
                            m.next_patrol_at = now_ms + rng.gen_range(2600..5400);
                        }
                    }
                }

                for monster in summoned {
                    patched_monsters.insert(monster.id.clone(), serialize_monster(&monster));
                    fx_events
                        .push(json!({"k":"spawn","id":monster.id,"x":monster.x,"y":monster.y}));
                    room.monsters.insert(monster.id.clone(), monster);
                }

                // Apply monster damage to players (về 0 máu = tử trận, như bản gốc)
                for queued in monster_damage_to_players {
                    let from_mid = queued.monster_id;
                    let to_sid = queued.target_session;
                    let Some(target) = room
                        .players
                        .get(&to_sid)
                        .filter(|p| p.hp > 0 && p.action != "dead")
                    else {
                        continue;
                    };
                    let character = combat_characters
                        .get(&target.account_id)
                        .unwrap_or(&Value::Null);
                    let stats = &character["stats"];
                    let Some(monster) = room.monsters.get(&from_mid).filter(|m| m.hp > 0) else {
                        continue;
                    };
                    let rolls = {
                        let mut rng = rand::thread_rng();
                        [rng.gen::<f64>(), rng.gen::<f64>(), rng.gen::<f64>()]
                    };
                    let hit = monster_attack_damage(
                        &state,
                        &cfg.combat,
                        monster,
                        character,
                        &target.effects,
                        queued.power,
                        now_ms,
                        rolls,
                    );
                    let mon_kind = monster.kind.clone();
                    let mon_el = monster.element.clone();
                    let mon_max_hp = monster.max_hp;
                    let mon_definition = state
                        .monsters_catalog
                        .get(&mon_kind)
                        .unwrap_or(&Value::Null);
                    let mon_eff_hit = number(mon_definition, "effHit")
                        + combat_effects::modifier(&state, &monster.effects, "effHit", now_ms);
                    let mon_dot_pct = number(mon_definition, "dotPct")
                        + combat_effects::modifier(&state, &monster.effects, "dotPct", now_ms);
                    if hit.dodged {
                        fx_events.push(json!({"k":"hit","from":from_mid,"to":to_sid,"dmg":0,"dodge":true,"el":normalize_base_element(&mon_el)}));
                        continue;
                    }
                    let mut reflected = None;
                    if let Some(p) = room.players.get_mut(&to_sid) {
                        if p.hp <= 0 || p.action == "dead" {
                            continue;
                        }
                        let residual = combat_effects::absorb_with_base(
                            &state,
                            &mut p.effects,
                            hit.damage,
                            number(stats, "dmgTakenPct"),
                            now_ms,
                        );
                        let absorbed = hit.damage.saturating_sub(residual).max(0);
                        let lost_hp = residual.min(p.hp).max(0);
                        p.hp -= lost_hp;
                        fx_events.push(json!({
                            "k": "hit",
                            "from": from_mid,
                            "to": to_sid,
                            "dmg": lost_hp,
                            "absorbed": absorbed,
                            "crit": hit.crit,
                            "el": normalize_base_element(&mon_el)
                        }));
                        let reflection = combat_effects::reflected_damage(
                            lost_hp,
                            number(stats, "reflect")
                                + combat_effects::modifier(&state, &p.effects, "reflect", now_ms),
                            false,
                        );
                        if reflection > 0 {
                            reflected = Some((p.account_id, p.name.clone(), reflection));
                        }
                        if p.hp > 0 {
                            let eff_res = number(stats, "effRes")
                                + combat_effects::modifier(&state, &p.effects, "effRes", now_ms);
                            for effect in &queued.effects {
                                if effect["to"].as_str() == Some("self") {
                                    continue;
                                }
                                let scaled = combat_effects::scale_debuff_spec(
                                    &state,
                                    effect,
                                    mon_eff_hit,
                                    eff_res,
                                );
                                let chance = number(&scaled, "chance").clamp(0.0, 1.0);
                                if chance < 1.0
                                    && (chance <= 0.0 || rand::thread_rng().gen::<f64>() >= chance)
                                {
                                    continue;
                                }
                                combat_effects::apply_from(
                                    &state,
                                    &mut p.effects,
                                    &scaled,
                                    1,
                                    mon_max_hp,
                                    now_ms,
                                    Some(combat_effects::DotSource {
                                        account_id: 0,
                                        name: from_mid.clone(),
                                        attack: hit.attack,
                                        dot_pct: mon_dot_pct,
                                        power: 0.0,
                                        stacks: 1,
                                    }),
                                );
                            }
                        }
                        if p.hp <= 0 {
                            p.hp = 0;
                            p.action = "dead".to_string();
                            p.dead_at = now_ms;
                            p.meditate = false;
                            p.auto_combat = false;
                            p.target_id = None;
                            p.effects.clear();
                            fx_events.push(json!({"k": "death", "id": to_sid}));
                            send_room_msg(&p.tx, "died", json!({"mon": mon_kind, "lost": 0}));
                        }
                        patched_players.insert(to_sid.clone(), serialize_player_entity(p));
                        player_hp_syncs.push(p.account_id);
                    }
                    if let Some((killer_account_id, killer_name, reflection)) = reflected {
                        if let Some(m) = room.monsters.get_mut(&from_mid).filter(|m| m.hp > 0) {
                            let dealt =
                                combat_effects::absorb(&state, &mut m.effects, reflection, now_ms)
                                    .min(m.hp)
                                    .max(0);
                            m.hp -= dealt;
                            fx_events.push(json!({"k":"hit","from":to_sid,"to":from_mid,"dmg":dealt,"by":"reflect"}));
                            if m.hp <= 0 {
                                m.action = "dead".into();
                                m.respawn_at = crate::systems::combat::monster_respawn_at(
                                    m,
                                    now_ms,
                                    cfg.combat.monster_respawn_multiplier,
                                );
                                m.target_session = None;
                                m.pending_telegraph = None;
                                m.triggered_phases.clear();
                                m.enraged = false;
                                m.last_killer = killer_name.clone();
                                m.effects.clear();
                                fx_events.push(
                                    json!({"k":"death","id":from_mid,"to":to_sid,"by":"reflect"}),
                                );
                                dot_kills.push(crate::systems::combat::DotKill {
                                    monster_id: from_mid.clone(),
                                    kind: m.kind.clone(),
                                    is_boss: m.is_boss,
                                    tu_vi: m.tu_vi,
                                    linh_thach: m.linh_thach,
                                    drops: m.drops.clone(),
                                    gear_drop: m.gear_drop.clone(),
                                    killer_account_id,
                                    killer_name,
                                });
                            }
                            patched_monsters.insert(from_mid.clone(), serialize_monster(m));
                        }
                    }
                }

                // Hồi sinh người chơi đã tử trận sau PLAYER_RESPAWN_MS ở đầu bản đồ
                let map_spawn = state
                    .maps
                    .get(&room.map_id)
                    .and_then(|m| m.get("spawn").and_then(|v| v.as_array()).cloned())
                    .and_then(|a| Some((a.first()?.as_f64()?, a.get(1)?.as_f64()?)));
                let in_arena = room.map_id == crate::systems::arena::MAP;
                for (sid, p) in room.players.iter_mut() {
                    if in_arena
                        || p.action != "dead"
                        || p.dead_at == 0
                        || now_ms - p.dead_at < PLAYER_RESPAWN_MS
                    {
                        continue;
                    }
                    p.dead_at = 0;
                    p.action.clear();
                    p.hp = p.max_hp;
                    p.mp = p.max_mp;
                    if let Some((sx, sy)) = map_spawn {
                        p.x = sx;
                        p.y = sy;
                    }
                    send_room_msg(
                        &p.tx,
                        "correct",
                        json!({"x": p.x, "y": p.y, "teleport": true}),
                    );
                    patched_players.insert(sid.clone(), serialize_player_entity(p));
                    player_hp_syncs.push(p.account_id);
                }

                // 3. Player 12.5Hz Smooth Auto-Combat, Manual Target Auto-Attack & Meditation
                let monster_positions: Vec<(String, f64, f64)> = room
                    .monsters
                    .iter()
                    .filter(|(_, m)| m.hp > 0)
                    .map(|(id, m)| (id.clone(), m.x, m.y))
                    .collect();

                let player_targets: std::collections::HashMap<String, Vec<(String, f64, f64)>> =
                    room.players
                        .iter()
                        .filter_map(|(sid, p)| {
                            let source = arena_characters
                                .get(sid)
                                .or_else(|| combat_characters.get(&p.account_id))?;
                            let targets = room
                                .players
                                .iter()
                                .filter(|(tid, target)| {
                                    if *tid == sid || target.hp <= 0 || target.dead_at != 0 {
                                        return false;
                                    }
                                    crate::systems::arena::can_attack(&room, sid, tid, now_ms)
                                        .unwrap_or_else(|| {
                                            !crate::systems::pvp::protected_map(&state, &room)
                                                && cfg.combat.pvp_enabled
                                                && combat_characters
                                                    .get(&target.account_id)
                                                    .is_some_and(|target_ch| {
                                                        crate::systems::pvp::can_attack(
                                                            source, target_ch, false, false, false,
                                                        )
                                                    })
                                        })
                                })
                                .map(|(tid, target)| (tid.clone(), target.x, target.y))
                                .collect();
                            Some((sid.clone(), targets))
                        })
                        .collect();
                let arena_waiting = in_arena
                    && room
                        .arena
                        .as_ref()
                        .is_none_or(|b| b.settled || now_ms < b.starts_at || now_ms >= b.ends_at);

                for (sid, p) in room.players.iter_mut() {
                    if arena_waiting || in_arena && p.account_id == 0 {
                        continue;
                    }
                    if p.action == "dead" || p.hp <= 0 {
                        continue;
                    }
                    if combat_effects::flag(&state, &p.effects, "stun", now_ms) {
                        continue;
                    }
                    if p.meditate {
                        if now_ms - p.last_attack_at >= 1000 {
                            p.last_attack_at = now_ms;
                            med_updates.push((sid.clone(), p.account_id));
                        }
                        continue;
                    }

                    let candidates = player_targets.get(sid);
                    let selected_player = p
                        .target_id
                        .as_ref()
                        .and_then(|tid| {
                            candidates
                                .and_then(|list| list.iter().find(|(id, _, _)| id == tid))
                                .cloned()
                        })
                        .or_else(|| {
                            let hunt_players = in_arena
                                || combat_characters
                                    .get(&p.account_id)
                                    .is_some_and(|ch| ch["autoCfg"]["hunt"] == "player");
                            (p.auto_combat && hunt_players)
                                .then(|| {
                                    candidates?
                                        .iter()
                                        .min_by(|a, b| {
                                            (a.1 - p.x)
                                                .hypot(a.2 - p.y)
                                                .total_cmp(&(b.1 - p.x).hypot(b.2 - p.y))
                                        })
                                        .cloned()
                                })
                                .flatten()
                        });
                    if let Some((target, tx, ty)) = selected_player {
                        p.target_id = Some(target.clone());
                        let distance = (tx - p.x).hypot(ty - p.y);
                        let basic = state.find_basic_skill_for_sect(&p.sect);
                        let range = state
                            .skills_catalog
                            .get(&basic)
                            .map(|def| number(def, "range"))
                            .unwrap_or(1.5)
                            .clamp(0.0, 20.0);
                        if distance > range + 0.25 && p.auto_combat {
                            if !combat_effects::flag(&state, &p.effects, "root", now_ms) {
                                let speed = combat_characters
                                    .get(&p.account_id)
                                    .map(|ch| number(&ch["stats"], "speed"))
                                    .unwrap_or(4.6)
                                    * (1.0
                                        + combat_effects::modifier(
                                            &state, &p.effects, "speedPct", now_ms,
                                        ))
                                    .max(0.0);
                                let step = (speed.clamp(0.0, 30.0) * 0.08)
                                    .min((distance - range * 0.85).max(0.0));
                                if distance > 0.0 && step > 0.0 {
                                    p.x += (tx - p.x) / distance * step;
                                    p.y += (ty - p.y) / distance * step;
                                    patched_players.insert(sid.clone(), serialize_player_entity(p));
                                }
                            }
                        } else if distance <= range + 0.25 && now_ms - p.last_attack_at >= 700 {
                            let step = p.auto_skill_idx;
                            p.auto_skill_idx = p.auto_skill_idx.wrapping_add(1);
                            auto_casts.push((
                                sid.clone(),
                                p.account_id,
                                p.sect.clone(),
                                step,
                                p.auto_combat,
                                target,
                            ));
                        }
                        continue;
                    }

                    if p.auto_combat && !monster_positions.is_empty() {
                        // Prefer current target if alive and nearby, else nearest monster
                        let mut chosen: Option<(String, f64, f64, f64)> = None;
                        if let Some(ref cur_tid) = p.target_id {
                            if let Some((mid, mx, my)) =
                                monster_positions.iter().find(|m| &m.0 == cur_tid)
                            {
                                let d = ((mx - p.x).powi(2) + (my - p.y).powi(2)).sqrt();
                                if d <= 12.0 {
                                    chosen = Some((mid.clone(), *mx, *my, d));
                                }
                            }
                        }
                        if chosen.is_none() {
                            for (mid, mx, my) in &monster_positions {
                                let d = ((mx - p.x).powi(2) + (my - p.y).powi(2)).sqrt();
                                if chosen.as_ref().map(|b| d < b.3).unwrap_or(true) {
                                    chosen = Some((mid.clone(), *mx, *my, d));
                                }
                            }
                        }

                        if let Some((mid, mx, my, dist)) = chosen {
                            p.target_id = Some(mid.clone());
                            if dist > 1.85 {
                                if combat_effects::flag(&state, &p.effects, "root", now_ms) {
                                    continue;
                                }
                                let speed = 4.6
                                    * (1.0
                                        + combat_effects::modifier(
                                            &state, &p.effects, "speedPct", now_ms,
                                        ))
                                    .max(0.0);
                                let step = (speed * 0.08_f64).min(dist - 1.45);
                                if step > 0.01 {
                                    let dx = (mx - p.x) / dist;
                                    let dy = (my - p.y) / dist;
                                    p.x += dx * step;
                                    p.y += dy * step;
                                    patched_players.insert(sid.clone(), serialize_player_entity(p));
                                }
                            } else if now_ms - p.last_attack_at >= 700 {
                                let step_idx = p.auto_skill_idx;
                                p.auto_skill_idx = p.auto_skill_idx.wrapping_add(1);
                                auto_casts.push((
                                    sid.clone(),
                                    p.account_id,
                                    p.sect.clone(),
                                    step_idx,
                                    true,
                                    mid,
                                ));
                            }
                        }
                    } else if let Some(ref tid) = p.target_id {
                        // Manual mode: when player clicked a monster and walked into range
                        if let Some((mid, mx, my)) = monster_positions.iter().find(|m| &m.0 == tid)
                        {
                            let dist = ((mx - p.x).powi(2) + (my - p.y).powi(2)).sqrt();
                            if dist <= 3.1 && now_ms - p.last_attack_at >= 720 {
                                let step_idx = p.auto_skill_idx;
                                p.auto_skill_idx = p.auto_skill_idx.wrapping_add(1);
                                auto_casts.push((
                                    sid.clone(),
                                    p.account_id,
                                    p.sect.clone(),
                                    step_idx,
                                    false,
                                    mid.clone(),
                                ));
                            }
                        }
                    }
                }

                // Persist damage, effects and respawns in the same transaction
                // as the kill reward, before any combat packet is delivered.
                if !in_arena {
                    for p in room.players.values_mut() {
                        let Some(ch) = db.characters.get_mut(&p.account_id) else {
                            continue;
                        };
                        if ch["map"].as_str() != Some(room_map.as_str())
                            || match room_instance.as_deref() {
                                Some(instance) => ch["instance"].as_str() != Some(instance),
                                None => !ch["instance"].as_str().is_none_or(str::is_empty),
                            }
                        {
                            continue;
                        }
                        ch["hp"] = json!(p.hp);
                        ch["mp"] = json!(p.mp);
                        ch["x"] = json!(p.x);
                        ch["y"] = json!(p.y);
                        let effects = combat_effects::serialize(&p.effects, now_ms);
                        ch["effects"] = json!(effects
                            .as_object()
                            .map(|o| o.values().cloned().collect::<Vec<_>>())
                            .unwrap_or_default());
                        if player_hp_syncs.contains(&p.account_id) {
                            send_room_msg(&p.tx, "me", json!({
                                "hp":p.hp,"mp":p.mp,"x":p.x,"y":p.y,
                                "effects":ch["effects"],"now":now_ms
                            }));
                        }
                    }
                }
                for kill in dot_kills {
                    let killer_account_id = kill.killer_account_id;
                    if let Some(reward) = crate::systems::combat::grant_dot_kill_in_db(
                        &state, db, kill, &cfg,
                    ) {
                        if let Some((sid, player)) = room.players.iter_mut()
                            .find(|(_, player)| player.account_id == killer_account_id)
                        {
                            player.realm = reward.character["realm"].as_i64().unwrap_or(player.realm);
                            player.layer = reward.character["layer"].as_i64().unwrap_or(player.layer);
                            player.max_hp = combat_effects::effective_max_hp(
                                &state,
                                reward.character["stats"]["maxHp"].as_i64().unwrap_or(player.max_hp),
                                &player.effects,
                                now_ms,
                            );
                            player.max_mp = reward.character["stats"]["maxMp"].as_i64().unwrap_or(player.max_mp);
                            player.hp = reward.character["hp"].as_i64().unwrap_or(player.hp).clamp(0, player.max_hp);
                            player.mp = reward.character["mp"].as_i64().unwrap_or(player.mp).clamp(0, player.max_mp);
                            patched_players.insert(sid.clone(), serialize_player_entity(player));
                            send_room_msg(&player.tx, "me", reward.character);
                            for (item_id, qty) in reward.drops {
                                send_room_msg(&player.tx, "toast", json!({"kind":"loot","item":item_id,"qty":qty}));
                            }
                        }
                    }
                }

                if !fx_events.is_empty() {
                    broadcast_room_packet(
                        &room,
                        &json!({
                            "_op": "msg",
                            "type": "fx",
                            "data": fx_events
                        }),
                    );
                }

                if !patched_monsters.is_empty()
                    || !patched_players.is_empty()
                    || !removed_summons.is_empty()
                {
                    let pkt = json!({
                        "_op": "patch",
                        "players": patched_players,
                        "monsters": patched_monsters,
                        "removedMonsters": removed_summons
                    });
                    broadcast_room_packet(&room, &pkt);
                }
                crate::systems::arena::checkpoint_in_db(db, room, now_ms);
                Ok(())
                }).await;
                if let Err(error) = result {
                    tracing::error!(%error, "Could not commit authoritative world tick");
                    continue;
                }
                for (account_id, sid) in removed_sessions {
                    state
                        .active_sessions
                        .remove_if(&account_id, |_, active| active == &sid);
                }
            }

            crate::systems::arena::tick(&state, &room_arc, now_ms).await;
            crate::systems::social_economy::tick_activities(&state, &room_arc, now_ms).await;

            {
                let mut room = room_arc.write().await;
                let result = commit_room_change(&state, &mut room, |db, room| {
                    crate::systems::cultivation::tick_progression(
                        &state,
                        room,
                        &mut db.characters,
                        now_ms,
                    );
                    crate::systems::companion_home::tick_companions(
                        &state,
                        room,
                        &mut db.characters,
                        now_ms,
                    );
                    let map_id = room.map_id.clone();
                    let room_instance = room_garden_instance(&room).map(str::to_owned);
                    for p in room.players.values_mut() {
                        if let Some(ch) = db.characters.get_mut(&p.account_id) {
                            if ch["map"].as_str() != Some(map_id.as_str())
                                || match room_instance.as_deref() {
                                    Some(instance) => ch["instance"].as_str() != Some(instance),
                                    None => !ch["instance"].as_str().is_none_or(str::is_empty),
                                }
                            {
                                continue;
                            }
                            let online_at = ch["svOnlineTickAt"].as_i64().unwrap_or(now_ms);
                            let minutes = now_ms.saturating_sub(online_at).max(0) / 60_000;
                            if minutes > 0 {
                                crate::systems::liveops::record_online_minutes(
                                    &state, ch, minutes, now_ms,
                                );
                                ch["svOnlineTickAt"] =
                                    json!(online_at.saturating_add(minutes.saturating_mul(60_000)));
                            } else if ch["svOnlineTickAt"].is_null() || online_at > now_ms {
                                ch["svOnlineTickAt"] = json!(now_ms);
                            }
                            if map_id == crate::systems::arena::MAP {
                                continue;
                            }
                            p.max_hp = combat_effects::effective_max_hp(
                                &state,
                                ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp),
                                &p.effects,
                                now_ms,
                            );
                            p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp).max(0);
                            p.hp = p.hp.clamp(0, p.max_hp);
                            p.mp = p.mp.clamp(0, p.max_mp);
                            ch["hp"] = json!(p.hp);
                            ch["mp"] = json!(p.mp);
                            let active_effects = combat_effects::serialize(&p.effects, now_ms);
                            ch["effects"] = json!(active_effects
                                .as_object()
                                .map(|o| o.values().cloned().collect::<Vec<_>>())
                                .unwrap_or_default());
                            ch["x"] = json!(p.x);
                            ch["y"] = json!(p.y);
                        }
                    }
                    Ok(())
                })
                .await;
                if let Err(error) = result {
                    tracing::error!(%error, "Could not commit world progression tick");
                }
            }

            crate::systems::combat::execute_pending_pulses(&state, &room_arc, now_ms).await;
            crate::systems::phap_tuong::tick(&state, &room_arc, now_ms).await;

            for (sid, acc_id, sect, step_idx, is_auto, target_mid) in auto_casts {
                let Some(p_tx) = room_arc
                    .read()
                    .await
                    .players
                    .get(&sid)
                    .map(|p| p.tx.clone())
                else {
                    continue;
                };
                let skill_id = if is_auto {
                    state
                        .choose_auto_skill_for_player(acc_id, &sect, step_idx)
                        .await
                } else {
                    state.find_basic_skill_for_sect(&sect)
                };
                execute_skill_cast(
                    &state,
                    &room_arc,
                    &sid,
                    acc_id,
                    &p_tx,
                    &skill_id,
                    Some(target_mid),
                )
                .await;
            }

            if !med_updates.is_empty() {
                let mut room = room_arc.write().await;
                let map_id = room.map_id.clone();
                let result = commit_room_change(&state, &mut room, |db, room| {
                    let rate = db.tu_vi_rate.max(1.0) * cfg.rates.tu_vi_meditate_multiplier;
                    let garden_bonuses = crate::systems::companion_home::garden_meditation_bonuses(
                        &room,
                        &db.characters,
                    );
                    for (sid, acc_id) in med_updates {
                        let Some(p) = room
                            .players
                            .get_mut(&sid)
                            .filter(|p| p.hp > 0 && p.meditate)
                        else {
                            continue;
                        };
                        if let Some(ch) = db.characters.get_mut(&acc_id) {
                            if ch["map"].as_str() != Some(map_id.as_str()) {
                                continue;
                            }
                            let cur_tv = ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
                            let add_tv = ((cfg.world.meditate_base_tu_vi_per_tick as f64)
                                * rate
                                * (1.0 + garden_bonuses.get(&acc_id).copied().unwrap_or(0.0)))
                            .round() as i64;
                            ch["tuVi"] = json!(cur_tv.saturating_add(add_tv));
                            let max_hp = combat_effects::effective_max_hp(
                                &state,
                                ch["stats"]["maxHp"].as_i64().unwrap_or(249),
                                &p.effects,
                                now_ms,
                            );
                            let max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(90);
                            let cur_hp = ch.get("hp").and_then(|v| v.as_i64()).unwrap_or(max_hp);
                            let cur_mp = ch.get("mp").and_then(|v| v.as_i64()).unwrap_or(max_mp);
                            let add_hp =
                                ((max_hp as f64) * cfg.world.meditate_hp_regen_pct).round() as i64;
                            let add_mp =
                                ((max_mp as f64) * cfg.world.meditate_mp_regen_pct).round() as i64;
                            ch["hp"] = json!((cur_hp + add_hp.max(5)).min(max_hp));
                            ch["mp"] = json!((cur_mp + add_mp.max(5)).min(max_mp));
                            check_auto_layer_up(&state, ch);
                            p.hp = ch["hp"].as_i64().unwrap_or(p.hp);
                            p.mp = ch["mp"].as_i64().unwrap_or(p.mp);
                            p.realm = ch["realm"].as_i64().unwrap_or(p.realm);
                            p.layer = ch["layer"].as_i64().unwrap_or(p.layer);
                            p.max_hp = combat_effects::effective_max_hp(
                                &state,
                                ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp),
                                &p.effects,
                                now_ms,
                            );
                            p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp);
                            send_room_msg(
                                &p.tx,
                                "me",
                                json!({
                                    "tuVi": ch["tuVi"],
                                    "tuViReq": ch["tuViReq"],
                                    "tuViNext": ch["tuViNext"],
                                    "canBreakthrough": ch["canBreakthrough"],
                                    "layer": ch["layer"],
                                    "hp": ch["hp"],
                                    "mp": ch["mp"],
                                    "now": now_ms
                                }),
                            );
                        }
                    }
                    Ok(())
                })
                .await;
                if let Err(error) = result {
                    tracing::error!(%error, "Could not commit meditation tick");
                }
            }
        }
    }
}
