//! Hôn lễ uses the public companion.v2.js fees, pools, limits and durations.
//! Local rules where the public server is unavailable: one ceremony per map
//! line; five-tile NPC/couple range; equal red packets, with remainder stones
//! assigned to the first guests. Unclaimed packets expire with the ceremony.
//! Tier-three roses are bound, with an idempotent mail fallback for full bags.
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{character_matches_room, commit_room_change, reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

type Sender = mpsc::UnboundedSender<String>;
const NPC: &str = "nguyetLao";
const DURATION: i64 = 300_000;
const BUFF_DURATION: i64 = 1_800_000;
const RANGE: f64 = 5.0;

#[derive(Clone, Copy)]
struct Tier {
    fee: i64,
    pool: i64,
    guests: usize,
    rose: bool,
}

fn tier(value: u64) -> Result<Tier> {
    Ok(match value {
        1 => Tier {
            fee: 20_000,
            pool: 10_000,
            guests: 20,
            rose: false,
        },
        2 => Tier {
            fee: 131_400,
            pool: 66_000,
            guests: 30,
            rose: false,
        },
        3 => Tier {
            fee: 0,
            pool: 40_000,
            guests: 60,
            rose: true,
        },
        _ => return Err(anyhow!("Bậc hôn lễ không hợp lệ.")),
    })
}

fn key(room: &MapRoom) -> String {
    format!("social:wedding:{}:{}", room.map_id, room.line)
}

fn active(round: &Value, now: i64) -> bool {
    round.is_object()
        && round["closed"] != true
        && round["startsAt"].as_i64().is_some_and(|at| at <= now)
        && round["ends"].as_i64().is_some_and(|at| now < at)
}

fn public(round: &Value, now: i64) -> Value {
    if !active(round, now) {
        return Value::Null;
    }
    json!({"id":round["id"],"a":round["a"],"b":round["b"],
        "tier":round["tier"],"ends":round["ends"],"guests":round["guests"],
        "blessed":round["claims"].as_object().map_or(0, |claims| claims.len()),
        "scope":"local","rules":"equalPackets"})
}

fn current(state: &AppState, player: &PlayerRoomEntity) -> bool {
    state
        .active_sessions
        .get(&player.account_id)
        .is_some_and(|sid| sid.value() == &player.session_id)
}

fn npc_position(state: &AppState, room: &MapRoom) -> Option<(f64, f64)> {
    if state.npcs_catalog.get(NPC)?["role"] != "wedding" {
        return None;
    }
    state.maps.get(&room.map_id)?["npcs"]
        .as_array()?
        .iter()
        .find(|npc| npc["id"] == NPC)
        .and_then(|npc| Some((npc["x"].as_f64()?, npc["y"].as_f64()?)))
}

fn ready<'a>(
    state: &AppState,
    db: &PersistentDb,
    room: &'a MapRoom,
    aid: u64,
) -> Result<&'a PlayerRoomEntity> {
    let player = room
        .players
        .values()
        .find(|player| player.account_id == aid && current(state, player))
        .ok_or_else(|| anyhow!("Đạo hữu không còn trực tuyến ở đây."))?;
    let ch = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    ensure!(
        character_matches_room(ch, room),
        "Nhân vật đã rời bản đồ hôn lễ."
    );
    ensure!(
        player.hp > 0 && player.dead_at == 0 && player.action != "dead",
        "Không thể dự lễ khi tử trận."
    );
    let (x, y) =
        npc_position(state, room).ok_or_else(|| anyhow!("Hãy đến Nguyệt Lão ở Lạc Phong Trấn."))?;
    ensure!(
        player.x.is_finite() && player.y.is_finite() && (player.x - x).hypot(player.y - y) <= RANGE,
        "Hãy đứng gần Nguyệt Lão."
    );
    Ok(player)
}

fn object(value: &mut Value) {
    if !value.is_object() {
        *value = json!({});
    }
}

fn held(ch: &Value) -> u64 {
    ch["svPartner"]["wedding"]
        .as_u64()
        .filter(|tier| (1..=3).contains(tier))
        .unwrap_or(0)
}

fn buff(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    aid: u64,
    now: i64,
) -> Result<()> {
    let player = room
        .players
        .values_mut()
        .find(|player| player.account_id == aid)
        .ok_or_else(|| anyhow!("Đạo hữu đã rời hôn lễ."))?;
    ensure!(
        crate::systems::combat_effects::apply(
            state,
            &mut player.effects,
            &json!({"id":"hyKhi","to":"self","durationMs":BUFF_DURATION}),
            1,
            player.max_hp,
            now
        ),
        "Thiếu hiệu ứng Hỷ Khí."
    );
    let ch = db.characters.get_mut(&aid).unwrap();
    let effects = crate::systems::combat_effects::serialize(&player.effects, now);
    ch["effects"] = json!(effects
        .as_object()
        .into_iter()
        .flat_map(|effects| effects.values().cloned())
        .collect::<Vec<_>>());
    send_room_msg(
        &player.tx,
        "me",
        json!({"effects":ch["effects"],"linhThach":ch["linhThach"],
        "inventory":ch["inventory"],"mail":ch["mail"],"svPartner":ch["svPartner"],"now":now}),
    );
    Ok(())
}

fn broadcast(state: &AppState, db: &PersistentDb, room: &MapRoom, round: &Value, now: i64) {
    for player in room
        .players
        .values()
        .filter(|player| current(state, player))
    {
        if db
            .characters
            .get(&player.account_id)
            .is_some_and(|ch| character_matches_room(ch, room))
        {
            send_room_msg(&player.tx, "wedding", public(round, now));
        }
    }
}

fn consume_bag(ch: &mut Value, id: &str) -> Result<()> {
    let bag = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Túi đồ không hợp lệ."))?;
    let index = bag
        .iter()
        .position(|item| item["id"] == id && item["qty"].as_i64().unwrap_or(1) > 0)
        .ok_or_else(|| anyhow!("Cần một Bao Lì Xì Thịnh Lễ."))?;
    let quantity = bag[index]["qty"].as_i64().unwrap_or(1);
    if quantity == 1 {
        bag.remove(index);
    } else {
        bag[index]["qty"] = json!(quantity - 1);
    }
    Ok(())
}

fn rose(state: &AppState, ch: &mut Value, event: &str, aid: u64, now: i64) -> Result<()> {
    ensure!(
        state.items_catalog.contains_key("hoaHong"),
        "Thiếu Hoa Mẫu Đơn."
    );
    if crate::systems::inventory_smith::insert_owned_item(
        state,
        ch,
        json!({"id":"hoaHong","qty":1,"bound":true}),
    )
    .is_ok()
    {
        return Ok(());
    }
    let id = format!("wedding:{event}:{aid}");
    if !ch["mail"].is_array() {
        ch["mail"] = json!([]);
    }
    let mail = ch["mail"].as_array_mut().unwrap();
    if !mail.iter().any(|mail| mail["id"] == id) {
        mail.push(json!({"id":id,"from":"Nguyệt Lão","subject":"Hoa chúc phúc Thịnh Lễ",
            "body":"Hoa Mẫu Đơn được gửi qua thư vì túi đồ đầy.","at":now,"expires":now+30*86_400_000_i64,
            "items":[{"id":"hoaHong","qty":1,"bound":true}],"claimed":false}));
    }
    Ok(())
}

fn transaction(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    aid: u64,
    cmd: &str,
    data: &Value,
    now: i64,
) -> Result<Value> {
    let actor = ready(state, db, room, aid)?.clone();
    let state_key = key(room);
    let mut round = db
        .liveops_state
        .get(&state_key)
        .cloned()
        .unwrap_or(Value::Null);
    match cmd {
        "weddingHold" => {
            ensure!(
                data["npc"].as_str() == Some(NPC),
                "Người chứng hôn không hợp lệ."
            );
            let selected = data["tier"]
                .as_u64()
                .ok_or_else(|| anyhow!("Bậc hôn lễ không hợp lệ."))?;
            let rule = tier(selected)?;
            let ch = &db.characters[&aid];
            let partner_name = ch["partner"]
                .as_str()
                .filter(|name| !name.is_empty())
                .ok_or_else(|| anyhow!("Cần có đạo lữ trước khi tổ chức hôn lễ."))?;
            let (partner_id, partner) = db
                .characters
                .iter()
                .find(|(id, ch)| **id != aid && ch["name"] == partner_name)
                .ok_or_else(|| anyhow!("Không tìm thấy đạo lữ."))?;
            let partner_id = *partner_id;
            ensure!(
                partner["partner"] == ch["name"],
                "Quan hệ đạo lữ không còn hợp lệ."
            );
            let other = ready(state, db, room, partner_id)?;
            ensure!(
                (actor.x - other.x).hypot(actor.y - other.y) <= RANGE,
                "Hai đạo lữ cần đứng cạnh nhau."
            );
            // An acknowledged or retried request for this live ceremony never
            // charges either spouse again, including reconnects and restarts.
            if active(&round, now) {
                let pair = round["couple"].as_array().is_some_and(|ids| {
                    ids.contains(&json!(aid)) && ids.contains(&json!(partner_id))
                });
                ensure!(
                    pair && round["tier"] == selected,
                    "Đang có hôn lễ khác diễn ra."
                );
                broadcast(state, db, room, &round, now);
                return Ok(public(&round, now));
            }
            ensure!(
                held(ch) < selected && held(partner) < selected,
                "Đã tổ chức bậc hôn lễ này."
            );
            let names = [ch["name"].clone(), partner["name"].clone()];
            let ch = db.characters.get_mut(&aid).unwrap();
            if selected == 3 {
                ensure!(
                    state.items_catalog.contains_key("thinhLeBao"),
                    "Thiếu vật phẩm Thịnh Lễ."
                );
                consume_bag(ch, "thinhLeBao")?;
            } else {
                let balance = ch["linhThach"].as_i64().unwrap_or(0);
                ensure!(balance >= rule.fee, "Không đủ linh thạch tổ chức hôn lễ.");
                ch["linhThach"] = json!(balance - rule.fee);
            }
            round = json!({"id":uuid::Uuid::new_v4().simple().to_string(),"a":names[0],"b":names[1],
                "couple":[aid,partner_id],"tier":selected,"startsAt":now,"ends":now+DURATION,
                "pool":rule.pool,"paid":0,"guests":rule.guests,"claims":{},"closed":false});
            for id in [aid, partner_id] {
                let ch = db.characters.get_mut(&id).unwrap();
                object(&mut ch["svPartner"]);
                ch["svPartner"]["wedding"] = json!(selected);
                buff(state, db, room, id, now)?;
                let own = &db.characters[&id];
                let partner = if id == aid { partner_id } else { aid };
                let other = &db.characters[&partner];
                let player = room
                    .players
                    .values()
                    .find(|player| player.account_id == id)
                    .unwrap();
                send_room_msg(
                    &player.tx,
                    "partner",
                    json!({"partner":{"name":other["name"],"sect":other["sect"],
                    "gender":other["appearance"]["gender"],"realm":other["realm"],"layer":other["layer"],
                    "online":true,"map":room.map_id,"since":own["svPartner"]["since"]},"wedding":selected,
                    "love":own["svPartner"]["love"],"loveLv":1+own["svPartner"]["love"].as_i64().unwrap_or(0)/100,
                    "daily":own["svPartner"]["daily"],"gift":own["svPartner"]["gift"],
                    "milestones":own["svPartner"]["milestones"],"day":own["partnerDay"]}),
                );
            }
        }
        "weddingBless" => {
            ensure!(active(&round, now), "Hiện không có hôn lễ để chúc phúc.");
            ensure!(
                !round["couple"]
                    .as_array()
                    .is_some_and(|ids| ids.contains(&json!(aid))),
                "Tân nhân không nhận lì xì của chính mình."
            );
            ensure!(
                crate::systems::inventory_smith::character_level(&db.characters[&aid]) >= 9,
                "Cần đạt Luyện Khí để nhận lì xì hôn lễ."
            );
            let receipt = aid.to_string();
            if round["claims"].get(&receipt).is_some() {
                broadcast(state, db, room, &round, now);
                return Ok(public(&round, now));
            }
            let rule = tier(round["tier"].as_u64().unwrap_or(0))?;
            let claimed = round["claims"].as_object().map_or(0, |claims| claims.len());
            ensure!(claimed < rule.guests, "Lì xì của hôn lễ đã phát hết.");
            let amount = rule.pool / rule.guests as i64
                + i64::from((claimed as i64) < rule.pool % rule.guests as i64);
            let ch = db.characters.get_mut(&aid).unwrap();
            let balance = ch["linhThach"]
                .as_i64()
                .unwrap_or(0)
                .checked_add(amount)
                .ok_or_else(|| anyhow!("Số dư linh thạch vượt giới hạn."))?;
            ch["linhThach"] = json!(balance);
            if rule.rose {
                rose(state, ch, round["id"].as_str().unwrap(), aid, now)?;
            }
            round["claims"][&receipt] = json!({"at":now,"amount":amount});
            round["paid"] = json!(round["paid"].as_i64().unwrap_or(0) + amount);
            ensure!(
                round["paid"].as_i64().unwrap_or(i64::MAX) <= rule.pool,
                "Quỹ hôn lễ không hợp lệ."
            );
            buff(state, db, room, aid, now)?;
            send_room_msg(
                &actor.tx,
                "toast",
                json!({"kind":"success","text":format!("Chúc phúc thành công: +{amount} linh thạch và 30 phút Hỷ Khí.")}),
            );
        }
        _ => return Err(anyhow!("Hành động hôn lễ không hợp lệ.")),
    }
    db.liveops_state.insert(state_key, round.clone());
    broadcast(state, db, room, &round, now);
    if let Some((x, y)) = npc_position(state, room) {
        for player in room
            .players
            .values()
            .filter(|player| current(state, player))
        {
            send_room_msg(&player.tx, "fx", json!([{"k":"firework","x":x,"y":y}]));
        }
    }
    Ok(public(&round, now))
}

pub async fn handle(state: &Arc<AppState>, aid: u64, tx: &Sender, cmd: &str, data: &Value) -> bool {
    if !matches!(cmd, "weddingHold" | "weddingBless") {
        return false;
    }
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect();
    for room in rooms {
        let mut room = room.write().await;
        let Some(player) = room
            .players
            .values()
            .find(|player| player.account_id == aid && current(state, player))
        else {
            continue;
        };
        if !tx.same_channel(&player.tx) {
            reject_action(tx, "Phiên đăng nhập đã thay đổi.");
            return true;
        }
        if let Err(error) = commit_room_change(state, &mut room, |db, room| {
            transaction(
                state,
                db,
                room,
                aid,
                cmd,
                data,
                chrono::Utc::now().timestamp_millis(),
            )
        })
        .await
        {
            reject_action(tx, &error.to_string());
        }
        return true;
    }
    reject_action(tx, "Cần trực tuyến gần Nguyệt Lão để dự lễ.");
    true
}

pub async fn send_info(state: &Arc<AppState>, room: &Arc<RwLock<MapRoom>>, tx: &Sender, now: i64) {
    let room = room.read().await;
    let db = state.db.read().await;
    let round = db
        .liveops_state
        .get(&key(&room))
        .cloned()
        .unwrap_or(Value::Null);
    send_room_msg(tx, "wedding", public(&round, now));
}

pub async fn tick(state: &Arc<AppState>, room: &Arc<RwLock<MapRoom>>, now: i64) {
    let mut room = room.write().await;
    if npc_position(state, &room).is_none() {
        return;
    }
    let state_key = key(&room);
    let due = state
        .db
        .read()
        .await
        .liveops_state
        .get(&state_key)
        .is_some_and(|round| {
            round["closed"] != true && round["ends"].as_i64().is_some_and(|end| now >= end)
        });
    if !due {
        return;
    }
    if let Err(error) = commit_room_change(state, &mut room, |db, room| {
        let Some(round) = db.liveops_state.get_mut(&state_key) else {
            return Ok(());
        };
        if round["closed"] == true || round["ends"].as_i64().is_none_or(|end| now < end) {
            return Ok(());
        }
        round["closed"] = json!(true);
        let round = round.clone();
        broadcast(state, db, room, &round, now);
        Ok(())
    })
    .await
    {
        tracing::error!(%error,"Could not close wedding ceremony");
    }
}

pub fn experience_bonus_pct(character: &Value, now: i64) -> i64 {
    let active = |effect: &Value| {
        effect["id"] == "hyKhi"
            && effect["until"]
                .as_i64()
                .or_else(|| effect["ends"].as_i64())
                .is_some_and(|until| until > now)
    };
    if character["effects"]
        .as_array()
        .is_some_and(|effects| effects.iter().any(active))
        || character["effects"]
            .as_object()
            .is_some_and(|effects| effects.values().any(active))
    {
        10
    } else {
        0
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    async fn fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        Vec<mpsc::UnboundedReceiver<String>>,
    ) {
        let state = test_support::state();
        let room = state.get_or_create_room("lacPhong", 1).await;
        let mut receivers = Vec::new();
        for aid in 1..=4 {
            let (tx, rx) = mpsc::unbounded_channel();
            receivers.push(rx);
            let sid = format!("wedding-{aid}");
            let mut ch = state.initial_char_template.clone();
            ch["name"] = json!(format!("Wedding {aid}"));
            ch["map"] = json!("lacPhong");
            ch["instance"] = json!("");
            ch["line"] = json!(1);
            ch["realm"] = json!(1);
            ch["layer"] = json!(1);
            ch["x"] = json!(50.5);
            ch["y"] = json!(29.5);
            ch["inventory"] = json!([]);
            ch["mail"] = json!([]);
            ch["effects"] = json!([]);
            ch["wallet"]["topupVnd"] = json!(0);
            ch["linhThach"] = json!(200_000);
            ch["quests"] = json!({"active":{},"done":[]});
            if aid <= 2 {
                ch["partner"] = json!(format!("Wedding {}", 3 - aid));
                // Legacy pairing used a timestamp here. It must not count as
                // an already-purchased tier or prevent the real first event.
                ch["svPartner"] = json!({"since":1,"wedding":1_700_000_000_000_i64,"love":0});
            } else {
                ch["partner"] = Value::Null;
            }
            state.recalculate_character_stats(&mut ch);
            let mut player = test_support::player(aid, tx);
            player.session_id = sid.clone();
            player.name = format!("Wedding {aid}");
            player.x = 50.5;
            player.y = 29.5;
            player.realm = 1;
            state.active_sessions.insert(aid, sid.clone());
            state.db.write().await.characters.insert(aid, ch);
            room.write().await.players.insert(sid, player);
        }
        state.save_db().await.unwrap();
        (state, room, receivers)
    }

    async fn run(
        state: &Arc<AppState>,
        room: &Arc<RwLock<MapRoom>>,
        aid: u64,
        cmd: &str,
        data: Value,
        now: i64,
    ) -> Result<Value> {
        let mut room = room.write().await;
        commit_room_change(state, &mut room, |db, room| {
            transaction(state, db, room, aid, cmd, &data, now)
        })
        .await
    }

    #[tokio::test]
    async fn hold_uses_catalog_costs_and_is_idempotent_through_restart() {
        for (selected, fee, pool, guests) in [(1, 20_000, 10_000, 20), (2, 131_400, 66_000, 30)] {
            let (state, room, _rx) = fixture().await;
            let now = chrono::Utc::now().timestamp_millis();
            let out = run(
                &state,
                &room,
                1,
                "weddingHold",
                json!({"npc":NPC,"tier":selected,"fee":0,"pool":99999999}),
                now,
            )
            .await
            .unwrap();
            assert_eq!(out["tier"], selected);
            assert_eq!(out["guests"], guests);
            assert_eq!(out["ends"], now + DURATION);
            assert!(out.get("claims").is_none());
            assert!(out.get("couple").is_none());
            let before = state.db.read().await.characters[&1].clone();
            assert_eq!(before["linhThach"], 200_000 - fee);
            assert_eq!(before["svPartner"]["wedding"], selected);
            assert_eq!(experience_bonus_pct(&before, now), 10);
            assert_eq!(experience_bonus_pct(&before, now + BUFF_DURATION), 0);
            assert_eq!(
                state.db.read().await.liveops_state[&key(&*room.read().await)]["pool"],
                pool
            );
            let retry = run(
                &state,
                &room,
                2,
                "weddingHold",
                json!({"npc":NPC,"tier":selected}),
                now + 1,
            )
            .await
            .unwrap();
            assert_eq!(retry, out);
            assert_eq!(state.db.read().await.characters[&1], before);
            let reopened = AppState::load(state.base_dir.clone()).unwrap();
            for aid in 1..=4 {
                reopened
                    .active_sessions
                    .insert(aid, format!("wedding-{aid}"));
            }
            let retry = run(
                &reopened,
                &room,
                1,
                "weddingHold",
                json!({"npc":NPC,"tier":selected}),
                now + 2,
            )
            .await
            .unwrap();
            assert_eq!(retry, out);
            assert_eq!(reopened.db.read().await.characters[&1], before);
            let (tx, mut rx) = mpsc::unbounded_channel();
            send_info(&reopened, &room, &tx, now + 3).await;
            let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(packet["type"], "wedding");
            assert_eq!(packet["data"], out);
        }
    }

    #[tokio::test]
    async fn storage_failure_rolls_back_charge_both_live_buffs_and_packets() {
        let (state, room, mut receivers) = fixture().await;
        let now = chrono::Utc::now().timestamp_millis();
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(run(
            &state,
            &room,
            1,
            "weddingHold",
            json!({"npc":NPC,"tier":1}),
            now
        )
        .await
        .is_err());
        assert_eq!(*state.db.read().await, before);
        assert!(room
            .read()
            .await
            .players
            .values()
            .all(|player| player.effects.is_empty()));
        assert!(receivers.iter_mut().all(|rx| rx.try_recv().is_err()));
        std::fs::remove_dir(blocked).unwrap();
        assert!(run(
            &state,
            &room,
            1,
            "weddingHold",
            json!({"npc":NPC,"tier":1}),
            now
        )
        .await
        .is_ok());
    }

    #[tokio::test]
    async fn staked_package_guest_gift_and_full_bag_rose_share_one_receipt() {
        let (state, room, _receivers) = fixture().await;
        let now = chrono::Utc::now().timestamp_millis();
        let gear = state
            .items_catalog
            .iter()
            .find(|(_, def)| def["kind"] == "gear")
            .unwrap()
            .0
            .clone();
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["inventory"] =
                json!([{"id":"thinhLeBao","qty":2,"uid":"package"}]);
            db.characters.get_mut(&3).unwrap()["inventory"] = json!((0..64)
                .map(|i| json!({"id":gear,"uid":format!("full-{i}"),"qty":1}))
                .collect::<Vec<_>>());
        }
        run(
            &state,
            &room,
            1,
            "weddingHold",
            json!({"npc":NPC,"tier":3}),
            now,
        )
        .await
        .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"][0]["qty"],
            1
        );
        assert_eq!(state.db.read().await.characters[&1]["linhThach"], 200000);
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(run(
            &state,
            &room,
            3,
            "weddingBless",
            json!({"amount":999999,"tier":1}),
            now + 1
        )
        .await
        .is_err());
        assert_eq!(*state.db.read().await, before);
        assert!(room.read().await.players["wedding-3"].effects.is_empty());
        std::fs::remove_dir(blocked).unwrap();
        let out = run(
            &state,
            &room,
            3,
            "weddingBless",
            json!({"amount":999999,"tier":1}),
            now + 1,
        )
        .await
        .unwrap();
        assert_eq!(out["blessed"], 1);
        let guest = state.db.read().await.characters[&3].clone();
        assert_eq!(guest["linhThach"], 200667);
        assert_eq!(guest["inventory"].as_array().unwrap().len(), 64);
        assert_eq!(guest["mail"].as_array().unwrap().len(), 1);
        assert_eq!(
            guest["mail"][0]["items"],
            json!([{"id":"hoaHong","qty":1,"bound":true}])
        );
        assert_eq!(experience_bonus_pct(&guest, now + 1), 10);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        reopened.active_sessions.insert(3, "wedding-3".into());
        assert_eq!(
            run(&reopened, &room, 3, "weddingBless", json!({}), now + 2)
                .await
                .unwrap(),
            out
        );
        assert_eq!(reopened.db.read().await.characters[&3], guest);
    }

    #[tokio::test]
    async fn authority_rejects_forged_npc_tier_stale_sessions_position_and_pairing() {
        for problem in [
            "npc", "tier", "offline", "distance", "map", "partner", "money", "dead",
        ] {
            let (state, room, _rx) = fixture().await;
            let now = chrono::Utc::now().timestamp_millis();
            let mut request = json!({"npc":NPC,"tier":1});
            match problem {
                "npc" => request["npc"] = json!("tanBa"),
                "tier" => request["tier"] = json!(4),
                "offline" => {
                    state.active_sessions.insert(2, "new-login".into());
                }
                "distance" => room.write().await.players.get_mut("wedding-2").unwrap().x = 70.,
                "map" => {
                    state.db.write().await.characters.get_mut(&2).unwrap()["map"] = json!("vanKhe")
                }
                "partner" => {
                    state.db.write().await.characters.get_mut(&2).unwrap()["partner"] = Value::Null
                }
                "money" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["linhThach"] = json!(0)
                }
                "dead" => room.write().await.players.get_mut("wedding-2").unwrap().hp = 0,
                _ => unreachable!(),
            }
            let before = state.db.read().await.clone();
            assert!(
                run(&state, &room, 1, "weddingHold", request, now)
                    .await
                    .is_err(),
                "{problem}"
            );
            assert_eq!(*state.db.read().await, before, "{problem}");
        }
        let (state, room, _rx) = fixture().await;
        let (forged_tx, mut rx) = mpsc::unbounded_channel();
        assert!(
            handle(
                &state,
                1,
                &forged_tx,
                "weddingHold",
                &json!({"npc":NPC,"tier":1})
            )
            .await
        );
        assert!(state.db.read().await.liveops_state.is_empty());
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "toast");
        assert!(room.read().await.players["wedding-1"].effects.is_empty());
    }

    #[tokio::test]
    async fn finite_pool_rejects_extra_self_and_expired_claims_and_closes_after_restart() {
        let (state, room, _rx) = fixture().await;
        let now = chrono::Utc::now().timestamp_millis();
        run(
            &state,
            &room,
            1,
            "weddingHold",
            json!({"npc":NPC,"tier":1}),
            now,
        )
        .await
        .unwrap();
        assert!(run(&state, &room, 1, "weddingBless", json!({}), now + 1)
            .await
            .is_err());
        state.db.write().await.characters.get_mut(&3).unwrap()["realm"] = json!(0);
        assert!(run(&state, &room, 3, "weddingBless", json!({}), now + 1)
            .await
            .is_err());
        state.db.write().await.characters.get_mut(&3).unwrap()["realm"] = json!(1);
        let state_key = key(&*room.read().await);
        state
            .mutate_persisted(|db| {
                let mut room = MapRoom {
                    room_id: "test".into(),
                    map_id: "lacPhong".into(),
                    line: 1,
                    players: std::collections::HashMap::new(),
                    monsters: std::collections::HashMap::new(),
                    zones: std::collections::HashMap::new(),
                    next_short_n: 1,
                    skill_pulses: Vec::new(),
                    arena: None,
                };
                for aid in 10..=30 {
                    let mut ch = db.characters[&3].clone();
                    ch["name"] = json!(format!("Guest{aid}"));
                    let (tx, _rx) = mpsc::unbounded_channel();
                    let mut player = test_support::player(aid, tx);
                    player.session_id = format!("guest-{aid}");
                    player.x = 50.5;
                    player.y = 29.5;
                    state.active_sessions.insert(aid, player.session_id.clone());
                    room.players.insert(player.session_id.clone(), player);
                    db.characters.insert(aid, ch);
                    let result = transaction(
                        &state,
                        db,
                        &mut room,
                        aid,
                        "weddingBless",
                        &json!({}),
                        now + 1,
                    );
                    if aid < 30 {
                        assert!(result.is_ok());
                    } else {
                        assert!(result.is_err());
                    }
                }
                Ok(())
            })
            .await
            .unwrap();
        assert_eq!(
            state.db.read().await.liveops_state[&state_key]["paid"],
            10000
        );
        assert_eq!(
            state.db.read().await.liveops_state[&state_key]["claims"]
                .as_object()
                .unwrap()
                .len(),
            20
        );
        assert!(
            run(&state, &room, 3, "weddingBless", json!({}), now + DURATION)
                .await
                .is_err()
        );
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        tick(&reopened, &room, now + DURATION).await;
        assert_eq!(
            reopened.db.read().await.liveops_state[&state_key]["closed"],
            true
        );
        let closed = reopened.db.read().await.liveops_state[&state_key].clone();
        tick(&reopened, &room, now + DURATION + 1).await;
        assert_eq!(reopened.db.read().await.liveops_state[&state_key], closed);
        assert!(public(&closed, now + DURATION + 1).is_null());
    }
}
