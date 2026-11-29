use crate::actor_movement::{
    actor_body_radius, resolve_actor_movement, ActorBody, ActorBodyIndex, PLAYER_BODY_RADIUS,
};
use crate::state::{AppState, MapRoom, MonsterInstance, PendingMonsterTelegraph, PlayerRoomEntity};
use crate::systems::{
    combat::{execute_repeated_skill_cast, execute_skill_cast, normalize_base_element},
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
    http::StatusCode,
    response::IntoResponse,
};
use chrono::Utc;
use futures::{SinkExt, StreamExt};
use rand::Rng;
use serde_json::{json, Value};
use std::collections::VecDeque;
use std::sync::{Arc, OnceLock};
use tokio::sync::{mpsc, RwLock, Semaphore};
use uuid::Uuid;

#[path = "ws_sect_stage.rs"]
pub(crate) mod sect_stage;
use sect_stage::handle as handle_sect_stage;

#[path = "ws_guild_events.rs"]
pub(crate) mod guild_events;

#[path = "ws_travel.rs"]
mod travel;

#[path = "ws_world_scheduler.rs"]
mod world_scheduler;

#[cfg(test)]
#[path = "ws_movement_tests.rs"]
mod movement_tests;

#[cfg(test)]
#[path = "ws_socket_drain_tests.rs"]
mod socket_drain_tests;

#[cfg(test)]
#[path = "ws_quiz_reward_tests.rs"]
mod quiz_reward_tests;

#[cfg(test)]
#[path = "ws_timed_event_tests.rs"]
mod timed_event_tests;

#[cfg(test)]
#[path = "ws_consumables_tests.rs"]
mod consumables_tests;

#[cfg(test)]
#[path = "ws_tournament_tests.rs"]
mod tournament_tests;

const MAX_SOCKET_PENDING_MESSAGES: usize = 256;
const MAX_SOCKET_PENDING_BYTES: usize = 1024 * 1024;

fn parse_connection_limit(raw: Option<&str>) -> anyhow::Result<usize> {
    match raw {
        None => Ok(512),
        Some(raw) => raw
            .parse::<usize>()
            .ok()
            .filter(|limit| (1..=10_000).contains(limit))
            .ok_or_else(|| {
                anyhow::anyhow!("WS_MAX_CONNECTIONS must be an integer from 1 to 10000")
            }),
    }
}

fn connection_limit_for(app_env: Option<&str>, raw: Option<&str>) -> anyhow::Result<usize> {
    if matches!(app_env, Some("staging" | "production")) && raw.is_none() {
        anyhow::bail!("APP_ENV=production requires an explicit WS_MAX_CONNECTIONS admission ceiling measured for this deployment");
    }
    parse_connection_limit(raw)
}

pub(crate) fn validate_connection_limit() -> anyhow::Result<()> {
    let app_env = std::env::var("APP_ENV").ok();
    let raw = std::env::var("WS_MAX_CONNECTIONS").ok();
    connection_limit_for(app_env.as_deref(), raw.as_deref())?;
    Ok(())
}

fn socket_admission() -> &'static Arc<Semaphore> {
    static ADMISSION: OnceLock<Arc<Semaphore>> = OnceLock::new();
    ADMISSION.get_or_init(|| {
        // This is an admission safety ceiling, not a capacity claim. Operators
        // should set it from the measured gameplay limit of their own VPS.
        let limit = parse_connection_limit(std::env::var("WS_MAX_CONNECTIONS").ok().as_deref())
            .expect("WS_MAX_CONNECTIONS was validated at startup");
        Arc::new(Semaphore::new(limit))
    })
}

/// Keep watching the outbox even while a network write is stalled. Merely
/// checking its length before `send().await` lets a slow peer retain seconds
/// of room broadcasts before the next check can run.
async fn write_socket_messages<S>(mut sink: S, mut rx: mpsc::UnboundedReceiver<String>)
where
    S: futures::Sink<Message> + Unpin,
{
    let mut pending = VecDeque::new();
    let mut pending_bytes = 0_usize;
    let mut closed = false;
    loop {
        let msg = match pending.pop_front() {
            Some(msg) => {
                pending_bytes -= String::len(&msg);
                msg
            }
            None if closed => return,
            None => match rx.recv().await {
                Some(msg) => msg,
                None => return,
            },
        };
        if msg.len() > MAX_SOCKET_PENDING_BYTES {
            return;
        }
        let sending = sink.send(Message::Text(msg));
        tokio::pin!(sending);
        let deadline = tokio::time::sleep(std::time::Duration::from_secs(5));
        tokio::pin!(deadline);
        loop {
            tokio::select! {
                result = &mut sending => {
                    if result.is_err() { return; }
                    break;
                }
                incoming = rx.recv(), if !closed => {
                    let Some(incoming) = incoming else {
                        closed = true;
                        continue;
                    };
                    pending_bytes = pending_bytes.saturating_add(incoming.len());
                    if pending.len() >= MAX_SOCKET_PENDING_MESSAGES
                        || pending_bytes > MAX_SOCKET_PENDING_BYTES
                    {
                        return;
                    }
                    pending.push_back(incoming);
                }
                _ = &mut deadline => return,
            }
        }
    }
}

pub async fn ws_handler(
    ws: WebSocketUpgrade,
    Path(room_name): Path<String>,
    State(state): State<Arc<AppState>>,
) -> impl IntoResponse {
    let permit = match socket_admission().clone().try_acquire_owned() {
        Ok(permit) => permit,
        Err(_) => {
            return (
                StatusCode::SERVICE_UNAVAILABLE,
                "Máy chủ đã đủ kết nối. Vui lòng thử lại sau.",
            )
                .into_response()
        }
    };
    // Registration precedes the asynchronous upgrade so shutdown also owns
    // admitted sockets that have not reached handle_socket or joined a room.
    let Some(registration) = state.socket_lifecycle.try_register() else {
        return (
            StatusCode::SERVICE_UNAVAILABLE,
            "Máy chủ đang bảo trì. Vui lòng thử lại sau.",
        )
            .into_response();
    };
    ws.max_message_size(16 * 1024)
        .max_frame_size(16 * 1024)
        .on_upgrade(move |socket| async move {
            let _permit = permit;
            let _registration = registration;
            handle_socket(socket, room_name, state).await;
        })
        .into_response()
}

pub fn serialize_player_entity(p: &PlayerRoomEntity) -> Value {
    json!({
        "ws": p.war_side.unwrap_or(0),
        "gem": "",
        "grk": 0,
        "vip": p.vip,
        "side": p.war_side,
        "wr": p.war_rank,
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

/// Auto-walk changes only coordinates. Merge into an existing combat patch so
/// a same-tick hit/effect/respawn is retained, without resending appearance and
/// identity fields to every observer at the authoritative tick frequency.
fn patch_player_position(
    patches: &mut serde_json::Map<String, Value>,
    session_id: &str,
    player: &PlayerRoomEntity,
) {
    let patch = patches
        .entry(session_id.to_owned())
        .or_insert_with(|| json!({}));
    patch["x"] = json!(player.x);
    patch["y"] = json!(player.y);
}

fn valid_player_map_position(state: &AppState, map: &str, x: f64, y: f64) -> bool {
    let bounds = state.maps.get(map);
    let width = bounds.and_then(|m| m["w"].as_f64()).unwrap_or(64.0);
    let height = bounds.and_then(|m| m["h"].as_f64()).unwrap_or(64.0);
    x.is_finite()
        && y.is_finite()
        && x >= 0.0
        && y >= 0.0
        && x < width
        && y < height
        && state.map_terrain.get(map).is_none_or(|terrain| {
            terrain.can_occupy(x, y, PLAYER_BODY_RADIUS)
        })
}

/// Repair only invalid saved feet, inside the existing arrival transaction so
/// the durable character, join payload and room entity use one safe position.
fn sanitize_arrival_position(state: &AppState, map: &str, ch: &mut Value) -> anyhow::Result<bool> {
    if ch["x"].as_f64().zip(ch["y"].as_f64()).is_some_and(|(x, y)| {
        valid_player_map_position(state, map, x, y)
    }) {
        return Ok(false);
    }
    let spawn = state.maps.get(map).and_then(|m| m["spawn"].as_array());
    let position = spawn.and_then(|p| Some((p.first()?.as_f64()?, p.get(1)?.as_f64()?)));
    let Some((x, y)) = position.filter(|&(x, y)| valid_player_map_position(state, map, x, y)) else {
        anyhow::bail!("Bản đồ không có vị trí xuất phát an toàn.");
    };
    ch["x"] = json!(x);
    ch["y"] = json!(y);
    Ok(true)
}

/// A chase/patrol changes coordinates only. Preserve damage/effect fields
/// already staged in this tick without serializing every timed effect again.
fn patch_monster_position(
    patches: &mut serde_json::Map<String, Value>,
    monster_id: &str,
    monster: &MonsterInstance,
) {
    let patch = patches
        .entry(monster_id.to_owned())
        .or_insert_with(|| json!({}));
    patch["x"] = json!((monster.x * 100.0).round() / 100.0);
    patch["y"] = json!((monster.y * 100.0).round() / 100.0);
}

struct RoomBodyIndex {
    bodies: ActorBodyIndex,
    players: std::collections::HashMap<String, usize>,
    monsters: std::collections::HashMap<String, usize>,
}

impl RoomBodyIndex {
    fn new(room: &MapRoom) -> Self {
        let mut bodies = Vec::with_capacity(room.players.len() + room.monsters.len());
        let mut players = std::collections::HashMap::new();
        let mut monsters = std::collections::HashMap::new();
        for (sid, player) in &room.players {
            if player.hp > 0 && player.action != "dead" {
                players.insert(sid.clone(), bodies.len());
                bodies.push(ActorBody {
                    x: player.x,
                    y: player.y,
                    radius: PLAYER_BODY_RADIUS,
                });
            }
        }
        for (mid, monster) in &room.monsters {
            if monster.hp > 0 {
                monsters.insert(mid.clone(), bodies.len());
                bodies.push(ActorBody {
                    x: monster.x,
                    y: monster.y,
                    radius: actor_body_radius(monster.is_boss || monster.is_world_boss),
                });
            }
        }
        Self {
            bodies: ActorBodyIndex::new(bodies),
            players,
            monsters,
        }
    }

    fn move_actor(
        &mut self,
        source: Option<usize>,
        from: (f64, f64),
        to: (f64, f64),
        radius: f64,
        can_occupy: impl FnMut(f64, f64) -> bool,
    ) -> (f64, f64) {
        let nearby = self.bodies.nearby(from, to, radius, source);
        let position = resolve_actor_movement(from, to, radius, &nearby, can_occupy);
        if let Some(source) = source {
            self.bodies.update(
                source,
                ActorBody {
                    x: position.0,
                    y: position.1,
                    radius,
                },
            );
        }
        position
    }

    fn move_monster(
        &mut self,
        id: &str,
        monster: &mut MonsterInstance,
        to: (f64, f64),
        width: f64,
        height: f64,
    ) -> bool {
        let before = (monster.x, monster.y);
        (monster.x, monster.y) = self.move_actor(
            self.monsters.get(id).copied(),
            (monster.x, monster.y),
            to,
            actor_body_radius(monster.is_boss || monster.is_world_boss),
            |x, y| x >= 0.0 && y >= 0.0 && x < width && y < height,
        );
        (monster.x - before.0).hypot(monster.y - before.1) > 0.00001
    }

    fn move_player(
        &mut self,
        id: &str,
        player: &mut PlayerRoomEntity,
        to: (f64, f64),
        terrain: Option<&crate::map_terrain::MapTerrain>,
        mut can_occupy: impl FnMut(f64, f64) -> bool,
    ) -> bool {
        let before = (player.x, player.y);
        let mut terrain_from = before;
        (player.x, player.y) = self.move_actor(
            self.players.get(id).copied(),
            (player.x, player.y),
            to,
            PLAYER_BODY_RADIUS,
            |x, y| {
                if !can_occupy(x, y)
                    || terrain.is_some_and(|grid| {
                        !grid.can_travel(terrain_from, (x, y), PLAYER_BODY_RADIUS)
                    })
                {
                    return false;
                }
                terrain_from = (x, y);
                true
            },
        );
        (player.x - before.0).hypot(player.y - before.1) > 0.00001
    }
}

fn nearby_manual_movement_bodies(
    room: &MapRoom,
    session_id: &str,
    to: (f64, f64),
) -> Vec<ActorBody> {
    let Some(player) = room.players.get(session_id) else {
        return Vec::new();
    };
    let reach = (to.0 - player.x).hypot(to.1 - player.y) + PLAYER_BODY_RADIUS;
    if !reach.is_finite() {
        return Vec::new();
    }
    room.players
        .iter()
        .filter(|(sid, other)| sid.as_str() != session_id && other.hp > 0 && other.action != "dead")
        .map(|(_, other)| ActorBody {
            x: other.x,
            y: other.y,
            radius: PLAYER_BODY_RADIUS,
        })
        .chain(
            room.monsters
                .values()
                .filter(|monster| monster.hp > 0)
                .map(|monster| ActorBody {
                    x: monster.x,
                    y: monster.y,
                    radius: actor_body_radius(monster.is_boss || monster.is_world_boss),
                }),
        )
        .filter(|body| {
            (body.x - player.x).abs() <= reach + body.radius
                && (body.y - player.y).abs() <= reach + body.radius
        })
        .collect()
}

/// Keep only the target the auto-combat loop can actually use. Previously
/// every player cloned every eligible opponent at 12.5 Hz, including peaceful
/// PvE players who never consume that list. Manual targets still take priority
/// over nearest-player hunting, and arena eligibility remains authoritative.
fn select_auto_player_targets(
    state: &AppState,
    db: &crate::state::PersistentDb,
    room: &MapRoom,
    characters: &std::collections::HashMap<u64, Value>,
    arena_characters: &std::collections::HashMap<String, Value>,
    pvp_enabled: bool,
    now: i64,
) -> std::collections::HashMap<String, (String, f64, f64)> {
    let in_arena = room.map_id == crate::systems::arena::MAP;
    let public_pvp = pvp_enabled && !crate::systems::pvp::protected_map(state, room);
    let has_caravan = room
        .monsters
        .values()
        .any(|monster| monster.hp > 0 && crate::systems::tong_van::is_cart(&monster.kind));
    let has_spar = room.players.values().any(|p| {
        characters
            .get(&p.account_id)
            .is_some_and(|ch| crate::systems::ui_spar::active(ch, now))
    });
    if !in_arena
        && !public_pvp
        && !guild_events::is_event_map(&room.map_id)
        && !has_caravan
        && !has_spar
    {
        return std::collections::HashMap::new();
    }
    let mut selected = std::collections::HashMap::new();
    for (sid, player) in &room.players {
        if player.hp <= 0 || player.dead_at != 0 || player.meditate {
            continue;
        }
        let Some(source) = arena_characters
            .get(sid)
            .or_else(|| characters.get(&player.account_id))
        else {
            continue;
        };
        let eligible = |tid: &str, target: &PlayerRoomEntity| {
            tid != sid
                && target.hp > 0
                && target.dead_at == 0
                && crate::systems::arena::can_attack(room, sid, tid, now)
                    .or_else(|| {
                        guild_events::event_player_attack(
                            state,
                            db,
                            room,
                            player.account_id,
                            target.account_id,
                            now,
                        )
                    })
                    .unwrap_or_else(|| {
                        public_pvp
                            && characters.get(&target.account_id).is_some_and(|target_ch| {
                                crate::systems::pvp::can_attack(
                                    source, target_ch, false, false, false,
                                )
                            })
                    })
        };
        let manual = player.target_id.as_ref().and_then(|tid| {
            let target = room.players.get(tid)?;
            eligible(tid, target).then_some((tid, target))
        });
        let hunt_players = in_arena
            || crate::systems::ui_spar::active(source, now)
            || source["autoCfg"]["hunt"] == "player";
        let target = manual.or_else(|| {
            if !player.auto_combat || !hunt_players {
                return None;
            }
            room.players
                .iter()
                .filter(|(tid, target)| eligible(tid, target))
                .min_by(|(_, a), (_, b)| {
                    (a.x - player.x)
                        .hypot(a.y - player.y)
                        .total_cmp(&(b.x - player.x).hypot(b.y - player.y))
                })
        });
        if let Some((tid, target)) = target {
            selected.insert(sid.clone(), (tid.clone(), target.x, target.y));
        }
    }
    selected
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

/// Public save projection must never expose hidden event boards or RNG state.
/// Keep the durable original intact for replay and restart recovery.
pub(crate) fn character_for_client(mut character: Value) -> Value {
    if let Some(object) = character.as_object_mut() {
        for key in ["svFestival", "svFestivalReceipts", "svFestivalLastInput"] {
            object.remove(key);
        }
    }
    character
}

pub fn send_room_msg(tx: &mpsc::UnboundedSender<String>, msg_type: &str, data: Value) {
    let data = if msg_type == "me" {
        character_for_client(data)
    } else {
        data
    };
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

pub(crate) async fn commit_character_state<F>(
    state: &AppState,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    change: F,
) -> Option<Value>
where
    F: FnOnce(&mut Value) -> anyhow::Result<()>,
{
    commit_character_state_with(state, account_id, tx, change)
        .await
        .map(|(character, ())| character)
}

/// Include state added by automatic quest and liveops hooks in the same
/// committed reply, retaining any action-specific result alongside it.
async fn commit_character_state_with<T, F>(
    state: &AppState,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    change: F,
) -> Option<(Value, T)>
where
    F: FnOnce(&mut Value) -> anyhow::Result<T>,
{
    match state
        .mutate_persisted_finalized(
            |db| {
                let ch = db
                    .characters
                    .get_mut(&account_id)
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                Ok((Value::Null, change(ch)?))
            },
            |db, (character, _)| *character = db.characters[&account_id].clone(),
        )
        .await
    {
        Ok(character) => Some(character),
        Err(error) => {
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
    let mut deliveries = Vec::with_capacity(next.players.len());
    for (sid, player) in &mut next.players {
        let (staged, packets) = mpsc::unbounded_channel();
        deliveries.push((sid.clone(), player.tx.clone(), packets));
        player.tx = staged;
    }
    let (result, mut next, _) = state
        .mutate_persisted_finalized(
            |db| {
                let previous_progress: std::collections::HashMap<_, _> = next
                    .players
                    .values()
                    .filter_map(|player| {
                        db.characters.get(&player.account_id).map(|ch| {
                            (
                                player.account_id,
                                (ch["quests"].clone(), ch["thuongHoi"].clone()),
                            )
                        })
                    })
                    .collect();
                let result = change(db, &mut next)?;
                Ok((result, next, previous_progress))
            },
            |db, (_, next, previous_progress)| {
                let now = Utc::now().timestamp_millis();
                let mut progression_patches = serde_json::Map::new();
                let eligible_sessions: Vec<_> = next
                    .players
                    .iter()
                    .filter_map(|(sid, player)| {
                        let ch = db.characters.get(&player.account_id)?;
                        crate::systems::pvp::valid_player(state, next, player, ch)
                            .then(|| sid.clone())
                    })
                    .collect();
                for sid in eligible_sessions {
                    let Some(player) = next.players.get_mut(&sid) else {
                        continue;
                    };
                    let Some(ch) = db.characters.get(&player.account_id) else {
                        continue;
                    };
                    let unchanged = previous_progress.get(&player.account_id).is_some_and(
                        |(quests, thuong_hoi)| {
                            quests == &ch["quests"] && thuong_hoi == &ch["thuongHoi"]
                        },
                    );
                    if unchanged {
                        continue;
                    }
                    // State-level derived objectives, daily/weekly rollover,
                    // and trade-order progress follow the action. Append the
                    // committed result so staged snapshots cannot hide progress.
                    let old = (player.realm, player.layer, player.max_hp, player.max_mp);
                    player.realm = ch["realm"].as_i64().unwrap_or(player.realm);
                    player.layer = ch["layer"].as_i64().unwrap_or(player.layer);
                    player.max_hp = crate::systems::combat_effects::effective_max_hp(
                        state,
                        ch["stats"]["maxHp"].as_i64().unwrap_or(player.max_hp),
                        &player.effects,
                        now,
                    );
                    player.max_mp = ch["stats"]["maxMp"]
                        .as_i64()
                        .unwrap_or(player.max_mp)
                        .max(0);
                    player.hp = player.hp.clamp(0, player.max_hp);
                    player.mp = player.mp.clamp(0, player.max_mp);
                    let mut me = ch.clone();
                    me["hp"] = json!(player.hp);
                    me["mp"] = json!(player.mp);
                    send_room_msg(&player.tx, "me", me);
                    if old != (player.realm, player.layer, player.max_hp, player.max_mp) {
                        progression_patches
                            .insert(player.session_id.clone(), serialize_player_entity(player));
                    }
                }
                if !progression_patches.is_empty() {
                    broadcast_room_packet(
                        next,
                        &json!({"_op":"patch","players":progression_patches}),
                    );
                }
            },
        )
        .await?;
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

/// Coalesce movement notifications until the next authoritative tick. The
/// durable character write happens before this helper is called, so dropping a
/// queued notification cannot roll back or acknowledge gameplay state. A
/// single latest patch per session is sufficient: observers only need the
/// newest authoritative position.
fn queue_motion_patch(state: &AppState, room_id: &str, session_id: &str, patch: Value) {
    let Ok(mut pending) = state.pending_motion.lock() else {
        tracing::error!(
            room_id,
            session_id,
            "Movement notification queue is poisoned"
        );
        return;
    };
    pending
        .entry(room_id.to_owned())
        .or_default()
        .insert(session_id.to_owned(), patch);
}

fn take_motion_patches(state: &AppState, room_id: &str) -> serde_json::Map<String, Value> {
    state
        .pending_motion
        .lock()
        .ok()
        .and_then(|mut pending| pending.remove(room_id))
        .unwrap_or_default()
}

fn restore_motion_patches(
    state: &AppState,
    room_id: &str,
    patches: serde_json::Map<String, Value>,
) {
    if patches.is_empty() {
        return;
    }
    let Ok(mut pending) = state.pending_motion.lock() else {
        tracing::error!(
            room_id,
            "Movement notification queue is poisoned during restore"
        );
        return;
    };
    let queued = pending.entry(room_id.to_owned()).or_default();
    for (session_id, patch) in patches {
        queued.insert(session_id, patch);
    }
}

/// Refresh values without inflating ordinary movement into appearance data.
fn refresh_player_patch(player: &PlayerRoomEntity, patch: &mut serde_json::Map<String, Value>) {
    let small_motion = patch
        .keys()
        .all(|key| matches!(key.as_str(), "x" | "y" | "action"));
    if small_motion {
        for (key, value) in patch {
            *value = match key.as_str() {
                "x" => json!(player.x),
                "y" => json!(player.y),
                _ => json!(player.action),
            };
        }
    } else {
        let current = serialize_player_entity(player);
        for (key, value) in patch {
            if let Some(authoritative) = current.get(key) {
                *value = authoritative.clone();
            }
        }
    }
}

/// Include accepted manual input in this tick's single authoritative patch.
/// A subsequent chase, hit or respawn must win over the queued input sample.
fn merge_motion_patches(
    room: &MapRoom,
    patched_players: &mut serde_json::Map<String, Value>,
    pending_motion: &serde_json::Map<String, Value>,
) {
    for (sid, pending) in pending_motion {
        let Some(player) = room.players.get(sid) else {
            continue;
        };
        let patch = patched_players
            .entry(sid.clone())
            .or_insert_with(|| json!({}));
        let Some(patch) = patch.as_object_mut() else {
            continue;
        };
        if let Some(pending) = pending.as_object() {
            for (key, value) in pending {
                patch.entry(key.clone()).or_insert_with(|| value.clone());
            }
        }
        refresh_player_patch(player, patch);
        patch.insert("x".into(), json!(player.x));
        patch.insert("y".into(), json!(player.y));
    }
}

fn send_position_correction(
    tx: &mpsc::UnboundedSender<String>,
    player: &PlayerRoomEntity,
    base_speed: f64,
    reason: &'static str,
    request: &Value,
) {
    let now = Utc::now().timestamp_millis();
    let effects = combat_effects::serialize(&player.effects, now);
    let mut correction = json!({
        "x":player.x,"y":player.y,"now":now,"speed":base_speed,
        "effects":effects.as_object().map(|effects| effects.values().cloned().collect::<Vec<_>>())
            .unwrap_or_default(),
        "reason":reason
    });
    copy_movement_identity(request, &mut correction);
    send_room_msg(tx, "correct", correction);
}

/// Keep correlation optional for older clients. These values identify a
/// request, never grant movement credit or override authoritative coordinates.
fn movement_sequence(request: &Value) -> Option<u64> {
    request["s"]
        .as_u64()
        .filter(|sequence| (1..=9_007_199_254_740_991).contains(sequence))
}

fn copy_movement_identity(request: &Value, reply: &mut Value) {
    if let Some(sequence) = movement_sequence(request) {
        reply["s"] = json!(sequence);
    }
    if let Some(epoch) = request["e"]
        .as_u64()
        .filter(|epoch| *epoch <= 9_007_199_254_740_991)
    {
        reply["e"] = json!(epoch);
    }
}

pub fn add_item_to_inventory(
    state: &AppState,
    ch: &mut Value,
    item_id: &str,
    qty: i64,
    bound: bool,
) -> Result<(), &'static str> {
    if ch.get("inventory").is_none() {
        ch["inventory"] = json!([]);
    }
    let is_gear = state
        .items_catalog
        .get(item_id)
        .is_some_and(|item| item["kind"].as_str() == Some("gear"));
    let mut item = json!({"id":item_id,"qty":qty,"bound":bound});
    if is_gear {
        item["q"] = json!(0);
        item["plus"] = json!(0);
    }
    crate::systems::inventory_smith::insert_owned_item(state, ch, item)
}

/// Deliver a non-purchasable reward to the bag, or preserve it in durable mail
/// if the bag has no free slot. Purchases and mail claims fail their transaction
/// when the bag is full instead of creating another unclaimed mail.
pub(crate) fn add_item_to_inventory_or_mail(
    state: &AppState,
    ch: &mut Value,
    item_id: &str,
    qty: i64,
    bound: bool,
    now: i64,
) -> Result<(), &'static str> {
    let mut candidate = ch.clone();
    match add_item_to_inventory(state, &mut candidate, item_id, qty, bound) {
        Ok(()) => {
            *ch = candidate;
            Ok(())
        }
        Err("Túi đồ đã đầy.") => {
            let mail = ch.get_mut("mail");
            let mail = match mail {
                Some(value) if value.is_array() => value.as_array_mut().unwrap(),
                Some(_) => return Err("Hộp thư không hợp lệ."),
                None => {
                    ch["mail"] = json!([]);
                    ch["mail"].as_array_mut().unwrap()
                }
            };
            let id = format!("overflow:{}", Uuid::new_v4());
            let mut item = json!({"id":item_id,"qty":qty});
            if bound {
                item["bound"] = json!(true);
            } else {
                item["bound"] = json!(false);
            }
            mail.push(json!({
                "id":id,
                "from":"Hệ thống",
                "subject":"Vật phẩm gửi qua thư",
                "body":"Túi đồ đã đầy nên vật phẩm được gửi qua hộp thư.",
                "at":now,
                "items":[item],
                "claimed":false,
                "read":false
            }));
            Ok(())
        }
        Err(error) => Err(error),
    }
}

pub fn auto_accept_unlocked_quests(state: &AppState, ch: &mut Value) {
    crate::systems::quest_progress::accept_unlocked(state, ch);
}

pub fn grant_quest_rewards(
    state: &AppState,
    ch: &mut Value,
    q: &Value,
) -> Result<(), &'static str> {
    let mut candidate = ch.clone();
    let multiplier = state.quest_reward_multiplier();
    let scaled_exp = |amount: i64| ((amount.max(0) as f64 * multiplier).round() as i64).max(0);
    let sect = candidate
        .get("sect")
        .and_then(|v| v.as_str())
        .unwrap_or("thaiHu")
        .to_string();
    if let Some(rewards) = q.get("rewards").and_then(|v| v.as_object()) {
        crate::systems::quest_progress::apply_extra_rewards(
            state,
            &mut candidate,
            &json!(rewards),
            q,
            multiplier,
        )?;
        if let Some(lt) = rewards.get("linhThach").and_then(|v| v.as_i64()) {
            let cur = candidate
                .get("linhThach")
                .and_then(|v| v.as_i64())
                .unwrap_or(0);
            candidate["linhThach"] = json!(cur + lt);
        }
        if let Some(tv) = rewards.get("tuVi").and_then(|v| v.as_i64()) {
            let cur = candidate.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
            candidate["tuVi"] = json!(cur.saturating_add(scaled_exp(tv)));
        }
        if let Some(tv_pct) = rewards.get("tuViPct").and_then(|v| v.as_f64()) {
            let req = candidate
                .get("tuViReq")
                .and_then(|v| v.as_i64())
                .unwrap_or(18600) as f64;
            let add = (req * tv_pct * 0.1).round() as i64;
            let cur = candidate.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
            candidate["tuVi"] = json!(cur.saturating_add(scaled_exp(add.max(500))));
        }
        if let Some(items) = rewards.get("items").and_then(|v| v.as_array()) {
            for it in items {
                if let Some(id) = it.get("id").and_then(|v| v.as_str()) {
                    let qty = it.get("qty").and_then(|v| v.as_i64()).unwrap_or(1);
                    add_item_to_inventory_or_mail(
                        state,
                        &mut candidate,
                        id,
                        qty,
                        false,
                        Utc::now().timestamp_millis(),
                    )?;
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
                add_item_to_inventory_or_mail(
                    state,
                    &mut candidate,
                    &gear_id,
                    1,
                    false,
                    Utc::now().timestamp_millis(),
                )?;
            }
        }
    }
    check_auto_layer_up(state, &mut candidate);
    *ch = candidate;
    Ok(())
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
    complete_quest_by_id_at(state, ch, quest_id, Utc::now().timestamp_millis())
}

pub(crate) fn complete_quest_by_id_at(
    state: &AppState,
    ch: &mut Value,
    quest_id: &str,
    now: i64,
) -> Option<Value> {
    let q_def = state.quests_by_id.get(quest_id)?.clone();
    let mut candidate = ch.clone();
    crate::systems::quest_progress::reset_periods(state, &mut candidate, now);
    if !quest_is_complete_at(&candidate, &q_def, now) {
        return None;
    }
    if crate::systems::quest_progress::consume_collections(state, &mut candidate, &q_def).is_err() {
        return None;
    }
    let was_active = candidate
        .get_mut("quests")
        .and_then(|q| q.get_mut("active"))
        .and_then(|v| v.as_object_mut())
        .and_then(|obj| obj.remove(quest_id))
        .is_some();

    if !was_active {
        return None;
    }

    if q_def["type"] == "daily" || q_def["type"] == "weekly" {
        // The browser reads the same ledger for both daily and weekly quests.
        let day = candidate["quests"]["_periods"][if q_def["type"] == "daily" {
            "day"
        } else {
            "week"
        }]
        .clone();
        candidate["quests"]["daily"][quest_id] = day;
    } else if let Some(done_arr) = candidate
        .get_mut("quests")
        .and_then(|q| q.get_mut("done"))
        .and_then(|v| v.as_array_mut())
    {
        if !done_arr.iter().any(|x| x.as_str() == Some(quest_id)) {
            done_arr.push(json!(quest_id));
        }
    }

    if grant_quest_rewards(state, &mut candidate, &q_def).is_err() {
        return None;
    }
    if q_def["type"] == "weekly" && q_def["rotate"] == true {
        crate::systems::quest_progress::record_weekly_set(state, &mut candidate, now);
    }
    if q_def["type"] == "daily" {
        crate::systems::liveops::record_progress(state, &mut candidate, "daily", 1, now);
    }
    crate::systems::quest_progress::accept_unlocked_at(state, &mut candidate, now);
    *ch = candidate;
    q_def.get("teleport").cloned()
}

fn quest_requirements_met(ch: &Value, q: &Value) -> bool {
    crate::systems::quest_progress::requirements_met_at(ch, q, Utc::now().timestamp_millis())
}

fn quest_is_complete(ch: &Value, q: &Value) -> bool {
    quest_is_complete_at(ch, q, Utc::now().timestamp_millis())
}

fn quest_is_complete_at(ch: &Value, q: &Value, now: i64) -> bool {
    if !crate::systems::quest_progress::requirements_met_at(ch, q, now) {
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
    crate::systems::quest_progress::record_amount(state, ch, kind, None, 1);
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

pub(crate) fn room_garden_instance(room: &MapRoom) -> Option<&str> {
    if let Some(instance) = crate::systems::social_economy::tournament::room_instance(room) {
        return Some(instance);
    }
    if let Some(instance) = guild_events::room_instance(room) {
        return Some(instance);
    }
    let suffix = room
        .room_id
        .strip_prefix(&format!("room_{}_", room.map_id))?;
    let instance = suffix.split('_').next()?;
    (instance.starts_with('w')
        || garden_owner_id(instance).is_some()
        || (room.map_id == "luanKiemDai" && instance.starts_with('a'))
        || (room.map_id == "chuyenMonDai" && instance.starts_with("sect-")))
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
        || (map == "chuyenMonDai" && instance.starts_with("sect-"))
        || instance.starts_with('w')
        || crate::systems::social_economy::tournament::private_instance(map, instance)
        || guild_events::private_instance(map, instance);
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
                monsters: if map == "chuyenMonDai" {
                    sect_stage::seed_room(state)
                } else {
                    Default::default()
                },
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
    let mut candidate = ch.clone();
    add_item_to_inventory(state, &mut candidate, item, qty, false)?;
    candidate["linhThach"] = json!(balance - cost);
    *ch = candidate;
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
    let ultimate = def["type"] == "ultimate";
    let ordinary_cap: i64 = if ultimate { 5 } else { 10 };
    let realm_steps = realm.saturating_sub(3).max(0);
    let realm_cap =
        ordinary_cap.saturating_add(realm_steps.saturating_mul(if ultimate { 1 } else { 2 }));
    let cap = def["maxLevel"]
        .as_i64()
        .unwrap_or(20)
        .clamp(1, 100)
        .min(realm_cap);
    if n <= 0 || n > cap - current {
        return Err("Số cấp võ công không hợp lệ.");
    }
    let free = ch["skillFree"].as_i64().unwrap_or(0).max(0);
    let points = ch["skillPoints"].as_i64().unwrap_or(0).max(0);
    let cost: i64 = (current + 1..=current + n)
        .map(|next| {
            if def["basic"].is_object() && next == 1 {
                0
            } else if next > ordinary_cap {
                2
            } else {
                1
            }
        })
        .sum();
    if free.saturating_add(points) < cost {
        return Err("Không đủ điểm võ công.");
    }
    let used_free = cost.min(free);
    ch["skillFree"] = json!(free - used_free);
    ch["skillPoints"] = json!(points - (cost - used_free));
    ch["skills"][id] = json!(current + n);
    Ok(())
}

pub fn record_monster_kill_for_quests(state: &AppState, ch: &mut Value, monster_kind: &str) {
    let now = Utc::now().timestamp_millis();
    crate::systems::consumables::record_bestiary(state, ch, monster_kind, now);
    crate::systems::liveops::record_progress(state, ch, "kill", 1, now);
    crate::systems::social_relationships::record_partner_kill(ch, now);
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

    crate::systems::quest_progress::record_kill(state, ch, monster_kind);
    crate::systems::tide::record_kill(state, ch, monster_kind, now);
    if let Err(error) = crate::systems::thuong_hoi::record_kill(state, ch, monster_kind, now) {
        tracing::warn!(%error, monster_kind, "Could not advance the trade order after a committed kill");
    }
}

async fn handle_socket(socket: WebSocket, room_name: String, state: Arc<AppState>) {
    let mut shutdown = state.socket_shutdown_receiver();
    if *shutdown.borrow() {
        return;
    }
    let (ws_sender, mut ws_receiver) = socket.split();
    let (tx, rx) = mpsc::unbounded_channel::<String>();

    let mut writer_task = tokio::spawn(write_socket_messages(ws_sender, rx));
    let mut writer_finished = false;
    let join_deadline = tokio::time::sleep(std::time::Duration::from_secs(10));
    tokio::pin!(join_deadline);

    let mut joined_room: Option<Arc<RwLock<MapRoom>>> = None;
    let mut session_id = String::new();
    let mut account_id: u64 = 0;
    let mut session_token = String::new();
    let mut account_username = String::new();
    let mut rate_window = std::time::Instant::now();
    let mut packet_count = 0_u32;

    loop {
        if *shutdown.borrow() {
            break;
        }
        let msg = tokio::select! {
            biased;
            _ = shutdown.changed() => break,
            _ = &mut writer_task => {
                writer_finished = true;
                break;
            }
            _ = &mut join_deadline, if joined_room.is_none() => break,
            incoming = ws_receiver.next() => match incoming {
                Some(Ok(msg)) => msg,
                _ => break,
            },
        };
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

        // This is the command admission boundary. It shares a lock with
        // begin_socket_shutdown, and the guard spans the full handler await.
        // Shutdown is observed only between commands, never by cancelling one.
        let Some(_command) = state.socket_lifecycle.try_start_command() else {
            break;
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
            if let Err(error) = crate::systems::consumables_offline::reclaim(
                &state,
                account_id,
                token,
                Utc::now().timestamp_millis(),
            )
            .await
            {
                reject_action(&tx, &error.to_string());
                break;
            }
            if state.active_sessions.contains_key(&account_id) {
                reject_action(&tx, "Tài khoản đang đăng nhập ở phiên khác.");
                break;
            }

            let arrival = state
                .mutate_persisted_finalized(
                    |db| {
                        let username = db
                            .accounts
                            .iter()
                            .find(|(_, a)| a.id == account_id && !a.banned && a.token == token)
                            .map(|(username, _)| username.clone())
                            .ok_or_else(|| {
                                anyhow::anyhow!(
                                    "Phiên đăng nhập không hợp lệ hoặc tài khoản bị khóa."
                                )
                            })?;
                        let ch = db
                            .characters
                            .get_mut(&account_id)
                            .ok_or_else(|| anyhow::anyhow!("Chưa tạo nhân vật."))?;
                        crate::systems::consumables_offline::prepare_join(ch);
                        crate::systems::consumables_identity::expire_titles(
                            ch,
                            Utc::now().timestamp_millis(),
                        );
                        crate::systems::ui_actions::prepare_character(
                            ch,
                            Utc::now().timestamp_millis(),
                        )?;
                        crate::systems::soul::prepare_join(
                            &state,
                            ch,
                            Utc::now().timestamp_millis(),
                        );
                        crate::systems::sect_trial::resume(&state, ch)?;
                        crate::systems::vault::restore_character(
                            &state,
                            db,
                            account_id,
                            Utc::now().timestamp_millis(),
                        )?;
                        crate::systems::ui_spar::restore_character(
                            &state,
                            db,
                            account_id,
                            Utc::now().timestamp_millis(),
                        )?;
                        crate::systems::social_economy::tournament::prepare_join(
                            &state,
                            db,
                            account_id,
                            Utc::now().timestamp_millis(),
                        )?;
                        guild_events::prepare_join(
                            &state,
                            db,
                            account_id,
                            Utc::now().timestamp_millis(),
                        )?;
                        let ch = db.characters.get(&account_id).unwrap();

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
                        } else if map_id == "chuyenMonDai" {
                            if !crate::systems::sect_trial::active(ch)
                                || ch["_sectTrial"]["instance"].as_str() != Some(instance.as_str())
                            {
                                map_id = "vanKhe".into();
                                instance.clear();
                            }
                        } else if map_id == "dienVoTruong" {
                            if !crate::systems::social_economy::tournament::valid_instance(
                                &state,
                                db,
                                ch,
                                &map_id,
                                &instance,
                                Utc::now().timestamp_millis(),
                            ) {
                                map_id = "vanKhe".into();
                                instance.clear();
                            }
                        } else if let Some(valid) = guild_events::valid_instance(
                            &state,
                            db,
                            ch,
                            &map_id,
                            &instance,
                            Utc::now().timestamp_millis(),
                        ) {
                            if !valid {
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
                        ch["line"] = json!(if instance.is_empty() { line } else { 1 });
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

                        sanitize_arrival_position(&state, &map_id, ch)?;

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
                        ch["lastSeen"] = json!(Utc::now().timestamp_millis());
                        ch["_regenAt"] = json!(Utc::now().timestamp_millis());
                        Ok((Value::Null, map_id, instance, username))
                    },
                    |db, (ch, _, _, _)| *ch = db.characters[&account_id].clone(),
                )
                .await;
            let (ch_snapshot, map_id, instance, username) = match arrival {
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
            account_username = username;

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
            let mut effects = combat_effects::restore(&state, &ch_snapshot["effects"], now_ms);
            crate::systems::ui_actions::sync_training_effects(&ch_snapshot, &mut effects, now_ms);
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
                avatar: crate::systems::consumables_identity::visible_avatar(
                    &ch_snapshot,
                    &state.mechanics_raw,
                    now_ms,
                ),
                frame: ch_snapshot["cos"]["on"]["frame"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                outfit: crate::systems::consumables_identity::visible_cosmetic(
                    &ch_snapshot,
                    &state.mechanics_raw,
                    "outfit",
                    now_ms,
                ),
                bg: ch_snapshot["cos"]["on"]["bg"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                back: ch_snapshot["cos"]["on"]["back"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                spirit: ch_snapshot["cos"]["on"]["spirit"]
                    .as_str()
                    .unwrap_or("")
                    .to_string(),
                fxs: crate::systems::companion_home::room_fxs(&state, &ch_snapshot),
                ride: crate::systems::companion_home::room_ride(&ch_snapshot),
                pet: crate::systems::companion_home::room_pet(&ch_snapshot),
                ally: String::new(),
                title: crate::systems::consumables_identity::active_title(&ch_snapshot, now_ms),
                puppets: String::new(),
                color: 0,
                pk: 0,
                vip: 0,
                war_side: {
                    let db = state.db.read().await;
                    crate::systems::war::side_number(&db, &ch_snapshot)
                },
                war_rank: {
                    let db = state.db.read().await;
                    crate::systems::war::rank_number(&db, &ch_snapshot)
                },
                target_id: None,
                auto_combat: ch_snapshot
                    .get("auto")
                    .and_then(|v| v.as_bool())
                    .unwrap_or(false),
                meditate: false,
                last_attack_at: 0,
                combo_step: 0,
                dead_at: if hp <= 0 {
                    crate::systems::combat::bi_ngan::restored_dead_at(&ch_snapshot, now_ms)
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
            if let Some(mid) = options["mid"].as_str().map(str::trim).filter(|mid| {
                !mid.is_empty() && mid.len() <= 128 && mid.bytes().all(|b| b.is_ascii_graphic())
            }) {
                state
                    .session_devices
                    .insert(session_id.clone(), mid.to_owned());
            }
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
            let patch_text = patch_pkt.to_string();
            for (other_sid, other_p) in &room.players {
                if other_sid != &session_id {
                    let _ = other_p.tx.send(patch_text.clone());
                }
            }
            drop(room);

            let now_ms = Utc::now().timestamp_millis();
            let mut me_payload = character_for_client(ch_snapshot.clone());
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
            let (shop_payload, pending_hongbao) = {
                let db = state.db.read().await;
                (
                    crate::systems::shop::view_with_stock(
                        &state,
                        &ch_snapshot,
                        &db.shop_stock,
                        now_ms,
                    )
                    .unwrap_or_else(
                        |_| json!({"buys":{},"sold":{},"availableIds":[],"open":false}),
                    ),
                    crate::systems::ui_actions::pending_hongbao_packets(&db, account_id, now_ms),
                )
            };

            let mut welcome_pkt = json!({
                "_op": "welcome",
                "sessionId": session_id,
                "capabilities": {"moveAck": true},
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

            welcome_pkt["messages"].as_array_mut().unwrap().extend(
                pending_hongbao
                    .into_iter()
                    .map(|packet| json!({"type":"chat","data":packet})),
            );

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
            send_room_msg(&tx, "cross", travel::cross_capability(&join_cfg));
            crate::systems::social_relationships::restore(&state, account_id, &tx).await;
            crate::systems::social_trade::restore(&state, account_id, &tx).await;
            crate::systems::social_bonds::restore(&state, account_id, &tx).await;
            crate::systems::social_wedding::send_info(
                &state,
                &room_arc,
                &tx,
                Utc::now().timestamp_millis(),
            )
            .await;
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
                    .get(&account_username)
                    .is_some_and(|a| a.id == account_id && !a.banned && a.token == session_token)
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

    let mut keep_hunting = false;
    if let Some(room_arc) = joined_room {
        if let Err(error) = crate::systems::arena::checkpoint_checked(
            &state,
            &room_arc,
            Utc::now().timestamp_millis(),
        )
        .await
        {
            tracing::error!(%error, account_id, "Could not commit disconnected arena checkpoint");
            state.socket_lifecycle.record_cleanup_error(format!(
                "Could not checkpoint disconnected arena account {account_id}: {error}"
            ));
        }
        let mut room = room_arc.write().await;
        if room.map_id != crate::systems::arena::MAP {
            let result = state
                .mutate_persisted(|db| {
                    let current = state
                        .active_sessions
                        .get(&account_id)
                        .is_some_and(|sid| sid.value() == &session_id)
                        && db
                            .accounts
                            .values()
                            .any(|a| a.id == account_id && !a.banned && a.token == session_token);
                    if state
                        .active_sessions
                        .get(&account_id)
                        .is_some_and(|sid| sid.value() == &session_id)
                    {
                        if let Some(ch) = db.characters.get_mut(&account_id) {
                            ch["lastSeen"] = json!(Utc::now().timestamp_millis());
                        }
                    }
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
                            if current
                                && crate::systems::consumables_offline::start(
                                    &state,
                                    ch,
                                    player,
                                    Utc::now().timestamp_millis(),
                                )
                            {
                                return Ok(true);
                            }
                        }
                    }
                    Ok(false)
                })
                .await;
            match result {
                Ok(retained) => keep_hunting = retained,
                Err(error) => {
                    tracing::error!(%error, account_id, "Could not commit disconnected player checkpoint");
                    state.socket_lifecycle.record_cleanup_error(format!(
                        "Could not checkpoint disconnected account {account_id}: {error}"
                    ));
                }
            }
        }
        if !keep_hunting {
            room.players.remove(&session_id);
            let remove_pkt = json!({
                "_op": "patch",
                "removedPlayers": [session_id]
            });
            broadcast_room_packet(&room, &remove_pkt);
        }
    }
    if !session_id.is_empty() && !keep_hunting {
        state.session_devices.remove(&session_id);
        state
            .active_sessions
            .remove_if(&account_id, |_, sid| sid == &session_id);
    }
    drop(tx);
    if !writer_finished
        && tokio::time::timeout(std::time::Duration::from_secs(1), &mut writer_task)
            .await
            .is_err()
    {
        writer_task.abort();
        let _ = writer_task.await;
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
    if handle_sect_stage(state, room_arc, session_id, account_id, tx, msg_type, &data).await {
        return;
    }
    if crate::systems::social_economy::tournament::handle(
        state, room_arc, session_id, account_id, tx, msg_type, &data,
    )
    .await
    {
        return;
    }
    if guild_events::handle_message(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        return;
    }
    if crate::systems::hoang_lang_secret::handle(
        state, room_arc, session_id, account_id, tx, msg_type, &data,
    )
    .await
    {
        return;
    }
    if crate::systems::vault::handle(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        return;
    }
    if crate::systems::ui_spar::handle(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        return;
    }
    if crate::systems::menh_luan::handle(
        state, room_arc, session_id, account_id, tx, msg_type, &data,
    )
    .await
    {
        return;
    }
    if msg_type == "useItem"
        && crate::systems::ui_actions::handle_hongbao_use(
            state, room_arc, session_id, account_id, tx, &data,
        )
        .await
    {
        return;
    }
    if crate::systems::ui_actions::handle(
        state, room_arc, session_id, account_id, tx, msg_type, &data,
    )
    .await
    {
        return;
    }
    if crate::systems::guild_auction::handle(state, account_id, tx, msg_type, &data).await {
        return;
    }
    if travel::handle(state, room_arc, session_id, account_id, tx, msg_type, &data).await {
        return;
    }
    if crate::systems::treasure_hunt::handle_message(
        state, room_arc, session_id, account_id, tx, msg_type, &data,
    )
    .await
    {
        return;
    }
    if crate::systems::soul::handle(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        return;
    }
    if msg_type == "tideInfo" {
        crate::systems::tide::handle_info(state, tx, account_id).await;
        return;
    }
    if crate::systems::thuong_hoi::handle(
        state, room_arc, session_id, account_id, tx, msg_type, &data,
    )
    .await
    {
        return;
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
    if matches!(
        msg_type,
        "jadeHeart"
            | "jadeNurture"
            | "jadeWash"
            | "jadeWashKeep"
            | "jadeWashWish"
            | "kdDraw"
            | "kdPick"
            | "kdSpark"
            | "kdHon"
            | "vtPick"
            | "vtSpark"
            | "vtShop"
            | "tcForge"
            | "tcEquip"
            | "tcWash"
            | "tcWashWish"
            | "tcKeep"
            | "tcFeed"
            | "tcSalvage"
    ) {
        let room = room_arc.read().await;
        let available = room.players.get(session_id).is_some_and(|player| {
            player.account_id == account_id
                && player.hp > 0
                && player.dead_at == 0
                && !matches!(
                    player.action.as_str(),
                    "dead" | "breakthrough" | "tribulation"
                )
        });
        let db = state.db.read().await;
        let no_trial =
            db.characters
                .get(&account_id)
                .is_some_and(|character| match &character["trial"] {
                    Value::Null | Value::Bool(false) => true,
                    Value::Number(n) => n.as_f64() == Some(0.0),
                    Value::String(s) => s.is_empty(),
                    _ => false,
                });
        if !available || !no_trial {
            reject_action(
                tx,
                if msg_type.starts_with("jade") {
                    "Đang bận hoặc tử trận, không thể dưỡng ngọc."
                } else {
                    "Đang bận hoặc tử trận, không thể chiêu mộ."
                },
            );
            return;
        }
    }
    // Delegate to domain modules first
    if crate::systems::ky_duyen::handle_message(state, account_id, tx, msg_type, &data).await {
        sync_room_character_stats(state, room_arc, session_id, account_id).await;
        return;
    }
    if handle_cultivation_message(state, room_arc, session_id, account_id, tx, msg_type, &data)
        .await
    {
        if msg_type != "growBench" {
            sync_room_character_stats(state, room_arc, session_id, account_id).await;
        }
        return;
    }
    let service = match msg_type {
        "enhance" | "refine" | "socketOpen" | "gemSet" | "gemTake" | "gemFuse" | "inherit"
        | "smithCraft" | "smithTransfer" | "reforge" => Some("smith"),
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
            if matches!(msg_type, "smithCraft" | "smithTransfer") {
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

        "packBuy" => {
            crate::systems::shop::buy_pack(state, account_id, tx, &data).await;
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
                let (base_speed, now_ms) = {
                    let db = state.db.read().await;
                    let Some(ch) = db.characters.get(&account_id) else {
                        return;
                    };
                    // A busy room or persistence writer may have held either
                    // lock. Accrue credit and evaluate control effects at the
                    // actual acceptance time, not before waiting on the room.
                    let now_ms = Utc::now().timestamp_millis();
                    let base_speed = ch["stats"]["speed"].as_f64().unwrap_or(4.6);
                    if crate::systems::social_economy::guild_siege::is_map(&room.map_id)
                        && !crate::systems::social_economy::guild_siege::allow_move(
                            &db, &room, account_id, nx, ny, now_ms,
                        )
                    {
                        if let Some(player) = room.players.get(session_id) {
                            send_position_correction(tx, player, base_speed, "blocked", &data);
                        }
                        return;
                    }
                    (base_speed, now_ms)
                };
                let bodies = nearby_manual_movement_bodies(&room, session_id, (nx, ny));
                let room_map = room.map_id.clone();
                let room_instance = room_garden_instance(&room).unwrap_or("").to_owned();
                if let Some(p) = room.players.get_mut(session_id) {
                    let elapsed =
                        now_ms.saturating_sub(p.last_move_at).clamp(0, 2_000) as f64 / 1000.0;
                    let speed = (base_speed
                        * (1.0 + combat_effects::modifier(state, &p.effects, "speedPct", now_ms)))
                    .clamp(0.0, 30.0);
                    p.movement_credit =
                        (p.movement_credit + elapsed * speed).min((speed * 0.45).max(0.1));
                    p.last_move_at = p.last_move_at.max(now_ms);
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
                        send_position_correction(tx, p, base_speed, "movement_limit", &data);
                        return;
                    }
                    let requested = (nx, ny);
                    let mut terrain_from = (p.x, p.y);
                    let mut terrain_blocked = false;
                    let terrain = state.map_terrain.get(&room_map);
                    let (nx, ny) = resolve_actor_movement(
                        (p.x, p.y),
                        requested,
                        PLAYER_BODY_RADIUS,
                        &bodies,
                        |x, y| {
                            if x < 0.0 || y < 0.0 || x >= width || y >= height {
                                return false;
                            }
                            if terrain.is_some_and(|grid| {
                                !grid.can_travel(terrain_from, (x, y), PLAYER_BODY_RADIUS)
                            }) {
                                terrain_blocked = true;
                                return false;
                            }
                            terrain_from = (x, y);
                            true
                        },
                    );
                    if crate::systems::social_economy::guild_siege::is_map(&room_map) {
                        let db = state.db.read().await;
                        if !crate::systems::social_economy::guild_siege::allow_move_from(
                            &db,
                            &room_map,
                            &room_instance,
                            account_id,
                            p.x,
                            p.y,
                            nx,
                            ny,
                            now_ms,
                        ) {
                            send_position_correction(tx, p, base_speed, "blocked", &data);
                            return;
                        }
                    }
                    let distance = (nx - p.x).hypot(ny - p.y);
                    let progression = match state
                        .commit_player_position_with_progress(account_id, nx, ny)
                        .await
                    {
                        Ok(progression) => progression,
                        Err(error) => {
                            tracing::warn!(%error, account_id, "Movement position was not committed");
                            reject_action(tx, &error.to_string());
                            send_position_correction(tx, p, base_speed, "storage", &data);
                            return;
                        }
                    };
                    p.movement_credit -= distance;
                    p.x = nx;
                    p.y = ny;
                    if (requested.0 - nx).hypot(requested.1 - ny) > 0.0001 {
                        send_position_correction(
                            tx, p, base_speed,
                            if terrain_blocked { "blocked" } else { "body_collision" },
                            &data,
                        );
                    }
                    if movement_sequence(&data).is_some() {
                        // Reply only after the matching character COMMIT and
                        // room update. The client can retain its prediction
                        // during an auto-combat handoff until this sample is
                        // acknowledged, instead of restoring an older patch.
                        let mut ack = json!({
                            "x":p.x,"y":p.y,"now":Utc::now().timestamp_millis()
                        });
                        copy_movement_identity(&data, &mut ack);
                        send_room_msg(tx, "moveAck", ack);
                    }
                    let progressed = progression.is_some();
                    if let Some(mut ch) = progression {
                        p.realm = ch["realm"].as_i64().unwrap_or(p.realm);
                        p.layer = ch["layer"].as_i64().unwrap_or(p.layer);
                        p.max_hp = combat_effects::effective_max_hp(
                            state,
                            ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp),
                            &p.effects,
                            now_ms,
                        );
                        p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp).max(0);
                        p.hp = p.hp.clamp(0, p.max_hp);
                        p.mp = p.mp.clamp(0, p.max_mp);
                        ch["hp"] = json!(p.hp);
                        ch["mp"] = json!(p.mp);
                        send_room_msg(tx, "me", ch);
                    }
                    if p.meditate {
                        p.meditate = false;
                        p.action.clear();
                    }
                    // Ordinary steps need only a position delta. A reach
                    // reward may also change the character's level/stats.
                    p_val = Some(if progressed {
                        serialize_player_entity(p)
                    } else {
                        json!({"x":p.x,"y":p.y,"action":p.action})
                    });
                }
                if let Some(pv) = p_val {
                    // The position is durable at this point. Queue only the
                    // latest patch; the world tick emits one room-wide packet
                    // for all movement accepted during this interval.
                    queue_motion_patch(state, &room.room_id, session_id, pv);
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
                if !on {
                    p.target_id = None;
                }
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
            if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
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
                Ok(())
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
                .mutate_persisted_finalized(|db| {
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
                        if let Err(error) = crate::systems::thuong_hoi::record_talk(
                            state, ch, &npc_id, Utc::now().timestamp_millis(),
                        ) {
                            tracing::warn!(%error, %npc_id, "Could not advance trade-order talk objective");
                        }
                        Ok(Some(Value::Null))
                    } else {
                        Ok(None)
                    }
                }, |db, snapshot| {
                    if snapshot.is_some() { *snapshot = db.characters.get(&account_id).cloned(); }
                })
                .await;
            match result {
                Ok(Some(character)) => send_room_msg(tx, "me", character),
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
                if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                    crate::systems::quest_progress::reset_periods(state, ch, now_ms);
                    anyhow::ensure!(
                        crate::systems::quest_progress::eligible_at(state, ch, q_def, now_ms)
                            && ch["quests"]["active"].get(&qid).is_none(),
                        "Chưa thể nhận nhiệm vụ này."
                    );
                    let active = ch
                        .get_mut("quests")
                        .and_then(|q| q.get_mut("active"))
                        .and_then(|v| v.as_object_mut())
                        .ok_or_else(|| anyhow::anyhow!("Dữ liệu nhiệm vụ không hợp lệ."))?;
                    active.insert(qid.clone(), Value::Array(zeros));
                    ch["quests"]["lv"][&qid] = json!(
                        ch["realm"].as_i64().unwrap_or(0).saturating_mul(9)
                            + ch["layer"].as_i64().unwrap_or(1)
                            - 1
                    );
                    Ok(())
                })
                .await
                {
                    send_room_msg(tx, "me", me_val);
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
            if let Some((me_val, travel_map)) =
                commit_character_state_with(state, account_id, tx, |ch| {
                    crate::systems::quest_progress::refresh(state, ch);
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
                    Ok(travel_map)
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
            if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                if let Some(active) = ch
                    .get_mut("quests")
                    .and_then(|q| q.get_mut("active"))
                    .and_then(|v| v.as_object_mut())
                {
                    active.remove(&qid);
                }
                Ok(())
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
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
            if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                crate::systems::inventory_smith::equip_owned_item(state, ch, &data)?;
                state.recalculate_character_stats(ch);
                Ok(())
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
            }
        }

        "unequip" => {
            if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                crate::systems::inventory_smith::unequip_owned_item(state, ch, &data)?;
                state.recalculate_character_stats(ch);
                Ok(())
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
            let live_token = player.auth_token.clone();
            let result = state
                .mutate_persisted_finalized(
                    |db| {
                        let authorized = state
                            .active_sessions
                            .get(&account_id)
                            .is_some_and(|sid| sid.value() == session_id)
                            && !live_token.is_empty()
                            && db.accounts.values().any(|account| {
                                account.id == account_id
                                    && !account.banned
                                    && account.token == live_token
                            });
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
                        anyhow::ensure!(
                            level >= required,
                            "Cảnh giới chưa đủ để sử dụng vật phẩm."
                        );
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
                        let new_action = matches!(
                            item_id.as_str(),
                            "tayTuyDan"
                                | "tayKinhDan"
                                | "tinhNghiepDan"
                                | "linhThachLenh"
                                | "amDuongDan"
                                | "nuNhiHong"
                        ) || def["use"]["title"].is_string()
                            || item_id.starts_with("theTuLuyen")
                            || item_id.starts_with("theUyThac")
                            || item_id.starts_with("thePhucDuyen")
                            || item_id.starts_with("theSanBoss")
                            || item_id.starts_with("theBachYeu");
                        if new_action {
                            anyhow::ensure!(authorized, "Phiên đăng nhập đã hết hiệu lực.");
                            anyhow::ensure!(
                                data.get("n").is_none_or(|v| v
                                    .as_i64()
                                    .is_some_and(|n| (1..=999).contains(&n))),
                                "Số lượng vật phẩm không hợp lệ."
                            );
                        }
                        ch["hp"] = json!(live_hp);
                        ch["mp"] = json!(live_mp);
                        let action = crate::systems::consumables::apply(state, ch, def, consumed)?;
                        let identity = crate::systems::consumables_identity::apply(
                            ch,
                            def,
                            &state.mechanics_raw,
                            consumed,
                            now_ms,
                        )
                        .map_err(anyhow::Error::msg)?;
                        let garden_used = crate::systems::companion_home::use_garden_item(
                            ch, &item_id, consumed, now_ms,
                        )?;
                        let companion_used = crate::systems::companion_home::use_companion_item(
                            state, ch, &item_id, consumed, now_ms,
                        )?;
                        let expected_effect = crate::systems::item_buffs::effect_id(&item_id);
                        let use_effect = expected_effect
                            .filter(|id| def["use"]["effect"]["id"].as_str() == Some(*id))
                            .filter(|id| state.mechanics_raw["effects"][*id]["kind"] == "buff")
                            .map(|id| (id, def["use"]["effect"].clone()));
                        let effect_extends = use_effect.as_ref().is_some_and(|(id, _)| {
                            state.mechanics_raw["effects"][*id]["extend"]
                                .as_bool()
                                .unwrap_or(false)
                        });
                        let consumed = if let Some(action) = action.as_ref() {
                            action.consumed
                        } else if let Some(identity) = identity.as_ref() {
                            identity.consumed
                        } else if use_effect.is_some() && !effect_extends {
                            1
                        } else {
                            consumed
                        };
                        anyhow::ensure!(
                            garden_used
                                || companion_used
                                || action.is_some()
                                || identity.is_some()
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

                        if garden_used
                            || companion_used
                            || action.is_some_and(|a| a.recalculate)
                            || identity.is_some_and(|i| i.identity_changed)
                        {
                            state.recalculate_character_stats(ch);
                        }
                        Ok((Value::Null, garden_used, effects, new_action))
                    },
                    |db, (ch, _, _, _)| *ch = db.characters[&account_id].clone(),
                )
                .await;
            match result {
                Ok((me_val, garden_used, effects, new_action)) => {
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
                        if new_action {
                            crate::systems::consumables::sync_identity(state, &me_val, p, now_ms);
                        }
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
            if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                if let Some(inv) = ch.get_mut("inventory").and_then(|v| v.as_array_mut()) {
                    inv.sort_by(|a, b| {
                        let ida = a.get("id").and_then(|v| v.as_str()).unwrap_or("");
                        let idb = b.get("id").and_then(|v| v.as_str()).unwrap_or("");
                        ida.cmp(idb)
                    });
                }
                Ok(())
            })
            .await
            {
                send_room_msg(tx, "me", me_val);
            }
        }

        "attr" => {
            let key = data.get("key").and_then(|v| v.as_str()).unwrap_or("");
            let n = data.get("n").and_then(|v| v.as_i64()).unwrap_or(1).max(1);
            if ["canCot", "lucDao", "thanPhap", "linhThuc"].contains(&key) {
                if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                    let free = ch["attrFree"].as_i64().unwrap_or(0).max(0);
                    let avail = ch["attrPoints"].as_i64().unwrap_or(0).max(0);
                    let spend = n.min(free.saturating_add(avail));
                    if spend > 0 {
                        let free_spend = spend.min(free);
                        ch["attrFree"] = json!(free - free_spend);
                        ch["attrPoints"] = json!(avail - (spend - free_spend));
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
                    Ok(())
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
                if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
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
                    Ok(())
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
                if let Some(me_val) = commit_character_state(state, account_id, tx, |ch| {
                    purchase_npc_item(state, ch, npc, item_id, qty).map_err(anyhow::Error::msg)?;
                    Ok(())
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
                .mutate_persisted_finalized(|db| -> anyhow::Result<Option<Value>> {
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
                        let mut tu_vi_to_give = 0_i64;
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
                                    if let Some(value) = m.get("tuVi") {
                                        let amount = value.as_i64().filter(|amount| {
                                            (0..=9_007_199_254_740_991).contains(amount)
                                        }).ok_or_else(|| anyhow::anyhow!("Tu vi trong thư không hợp lệ."))?;
                                        tu_vi_to_give = tu_vi_to_give.checked_add(amount)
                                            .filter(|sum| *sum <= 9_007_199_254_740_991)
                                            .ok_or_else(|| anyhow::anyhow!("Tu vi trong thư vượt giới hạn."))?;
                                    }
                                    m["claimed"] = json!(true);
                                    if let Some(arr) = m.get("items").and_then(|v| v.as_array()) {
                                        for it in arr {
                                            if let Some(id) = it.get("id").and_then(|v| v.as_str())
                                            {
                                                let qty = it
                                                    .get("qty")
                                                    .and_then(|v| v.as_i64())
                                                    .unwrap_or(1);
                                                let bound = match it.get("bound") {
                                                    None => true,
                                                    Some(value) => value.as_bool().ok_or_else(|| {
                                                        anyhow::anyhow!("Trạng thái khóa vật phẩm trong thư không hợp lệ.")
                                                    })?,
                                                };
                                                let mut attachment = it.clone();
                                                attachment["id"] = json!(id);
                                                attachment["qty"] = json!(qty);
                                                attachment["bound"] = json!(bound);
                                                if state.items_catalog.get(id).is_some_and(|def| def["kind"] == "gear") {
                                                    if attachment.get("q").is_none() {
                                                        attachment["q"] = json!(0);
                                                    }
                                                    if attachment.get("plus").is_none() {
                                                        attachment["plus"] = json!(0);
                                                    }
                                                }
                                                items_to_give.push(attachment);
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
                        for item in items_to_give {
                            crate::systems::inventory_smith::insert_owned_item(state, ch, item)
                                .map_err(anyhow::Error::msg)?;
                        }
                        if tu_vi_to_give > 0 {
                            ch["tuVi"] = json!(ch["tuVi"].as_i64().unwrap_or(0).max(0)
                                .checked_add(tu_vi_to_give)
                                .filter(|sum| *sum <= 9_007_199_254_740_991)
                                .ok_or_else(|| anyhow::anyhow!("Tu vi vượt giới hạn."))?);
                            check_auto_layer_up(state, ch);
                            state.recalculate_character_stats(ch);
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
                    Ok(Some(Value::Null))
                }, |db, snapshot| {
                    if snapshot.is_some() { *snapshot = db.characters.get(&account_id).cloned(); }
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
                .mutate_persisted_finalized(
                    |db| {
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
                            )
                            .map_err(|error| {
                                if error == "Túi đồ đã đầy." {
                                    anyhow::anyhow!("INVENTORY_FULL")
                                } else {
                                    anyhow::anyhow!("INVALID_GIFT")
                                }
                            })?;
                        }
                        db.giftcodes
                            .get_mut(&code)
                            .unwrap()
                            .used_by
                            .push(account_id);
                        Ok(Value::Null)
                    },
                    |db, ch| *ch = db.characters[&account_id].clone(),
                )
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
                    "INVENTORY_FULL" => "Túi đồ đã đầy. Hãy để trống chỗ trước khi nhận giftcode.",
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
            let db = state.db.read().await;
            send_room_msg(
                tx,
                "rank",
                crate::systems::rankings::view(state, &db, account_id, &data, now_ms),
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
        json!({"hp":p.hp,"mp":p.mp,"stats":ch["stats"],"realm":p.realm,"layer":p.layer,"quests":ch["quests"],"now":Utc::now().timestamp_millis()}),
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
            m.damage_contributors.clear();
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

    #[test]
    fn festival_private_state_is_removed_from_public_character_without_mutating_save() {
        let saved = json!({
            "name":"public-player", "level":54,
            "svFestival":{"seed":782,"board":[0,1,0],"pending":{"answer":2}},
            "svFestivalReceipts":{"13":{"board":[0,1,0]}},
            "svFestivalLastInput":{"rid":13,"seed":782},
            "inventory":{"items":{"menhTinh":2}}
        });
        let public = character_for_client(saved.clone());
        assert_eq!(public["name"], "public-player");
        assert_eq!(public["inventory"], saved["inventory"]);
        for key in ["svFestival", "svFestivalReceipts", "svFestivalLastInput"] {
            assert!(
                public.get(key).is_none(),
                "{key} leaked into public character"
            );
            assert!(saved.get(key).is_some(), "durable {key} was removed");
        }
    }

    #[test]
    fn every_me_packet_uses_public_character_projection() {
        let (tx, mut rx) = mpsc::unbounded_channel();
        send_room_msg(
            &tx,
            "me",
            json!({"level":54,"svFestival":{"seed":1},
            "svFestivalReceipts":["secret"],"svFestivalLastInput":{"board":[2]}}),
        );
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "me");
        assert_eq!(packet["data"], json!({"level":54}));
        send_room_msg(&tx, "festival", json!({"op":"open","session":"public-id"}));
        let event: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(event["data"], json!({"op":"open","session":"public-id"}));
    }

    #[test]
    fn socket_admission_limit_rejects_bad_configuration() {
        assert_eq!(parse_connection_limit(None).unwrap(), 512);
        for limit in [1, 25, 10_000] {
            assert_eq!(
                parse_connection_limit(Some(&limit.to_string())).unwrap(),
                limit
            );
        }
        for raw in ["", "0", "-1", "10001", "many", "1.5"] {
            assert!(parse_connection_limit(Some(raw)).is_err(), "{raw}");
        }
    }

    #[test]
    fn production_requires_an_explicit_connection_ceiling_but_local_modes_keep_defaults() {
        assert_eq!(connection_limit_for(None, None).unwrap(), 512);
        assert_eq!(connection_limit_for(Some("test"), None).unwrap(), 512);
        assert!(connection_limit_for(Some("production"), None).is_err());
        assert!(connection_limit_for(Some("staging"), None).is_err());
        assert_eq!(
            connection_limit_for(Some("production"), Some("25")).unwrap(),
            25
        );
    }

    #[test]
    fn progression_tick_is_bounded_to_its_one_second_cadence() {
        let mut last = 10_000;
        assert!(!progression_tick_due(&mut last, 10_999));
        assert_eq!(last, 10_000);
        assert!(progression_tick_due(&mut last, 11_000));
        assert_eq!(last, 11_000);
        assert!(!progression_tick_due(&mut last, 11_500));
        assert!(!progression_tick_due(&mut last, 10_000));
        assert!(progression_tick_due(&mut last, 12_000));
    }

    #[tokio::test]
    async fn fast_world_progression_preserves_pet_attack_deadline() {
        let (state, room, _tx, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        room.players.get_mut("test").unwrap().auto_combat = true;
        let (x, y) = {
            let player = &room.players["test"];
            (player.x, player.y)
        };
        let mut monster = room.monsters.values().next().unwrap().clone();
        monster.id = "cadence-target".into();
        monster.x = x + 1.0;
        monster.y = y;
        monster.hp = monster.max_hp.max(1);
        room.monsters.clear();
        room.monsters.insert(monster.id.clone(), monster);
        let ch = db.characters.get_mut(&1).unwrap();
        ch["map"] = json!(room.map_id);
        ch["instance"] = json!("");
        ch["pets"] = json!({"list":[{"uid":"cadence-pet","sp":"ngocTho","lv":1,
            "apt":1,"star":0,"skills":[],"skillLv":{}}],"out":"cadence-pet"});
        ch["svAlly"] = Value::Null;
        let start = 100_000;
        tick_fast_world_progression(&state, &mut room, &mut db, start, false);
        assert_eq!(room.skill_pulses.len(), 1);
        assert_eq!(db.characters[&1]["svPetAt"], start + 1500);
        room.skill_pulses.clear();
        let mut next_attack = None;
        for offset in (80..=1600).step_by(80) {
            tick_fast_world_progression(&state, &mut room, &mut db, start + offset, false);
            if !room.skill_pulses.is_empty() {
                next_attack = Some(offset);
                break;
            }
        }
        assert_eq!(
            next_attack,
            Some(1520),
            "1500ms attacks retain the 80ms combat cadence"
        );
    }

    #[tokio::test]
    async fn fast_world_progression_preserves_thunder_hit_deadline() {
        let (state, room, _tx, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        let start = 100_000;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["map"] = json!(room.map_id);
        ch["pets"] = Value::Null;
        ch["svAlly"] = Value::Null;
        ch["trial"] = json!({"lk":true,"k":0,"map":room.map_id,
            "lastTick":start,"ends":start+60_000,"next":start});
        {
            let player = room.players.get_mut("test").unwrap();
            player.hp = 1000;
            player.max_hp = 1000;
        }
        tick_fast_world_progression(&state, &mut room, &mut db, start, false);
        assert_eq!(
            db.characters[&1]["trial"]["strikes"][0]["hitAt"],
            start + 1300
        );
        let mut first_hit = None;
        for offset in (80..=1440).step_by(80) {
            tick_fast_world_progression(&state, &mut room, &mut db, start + offset, false);
            if room.players["test"].hp < 1000 {
                first_hit = Some(offset);
                break;
            }
        }
        assert_eq!(
            first_hit,
            Some(1360),
            "1300ms telegraphs retain the 80ms combat cadence"
        );
        assert_eq!(room.players["test"].hp, 720);
    }

    #[test]
    fn fast_world_sword_reacts_to_combat_and_remount_deadlines() {
        let state = crate::state::test_support::state();
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx);
        let mut ch = state.initial_char_template.clone();
        let start = Utc::now().timestamp_millis();
        ch["sword"] = json!({"lv":10,"skin":"thanhPhong","off":false});
        ch["hp"] = json!(player.hp);
        ch["lastCombatAt"] = json!(start - 6000);
        ch["lastHurtAt"] = json!(start - 6000);
        state.recalculate_character_stats(&mut ch);
        let mounted_speed = ch["stats"]["speed"].as_f64().unwrap();
        assert!(crate::systems::companion_home::sword_runtime::tick(
            &state,
            &mut ch,
            &mut player,
            start,
        )
        .is_some());
        assert_eq!(player.ride, "thanhPhong");
        ch["lastHurtAt"] = json!(start);
        let patch = crate::systems::companion_home::sword_runtime::tick(
            &state,
            &mut ch,
            &mut player,
            start + 80,
        )
        .expect("damage dismounts on the next combat tick");
        assert_eq!(patch["ride"], "");
        assert!(player.ride.is_empty());
        assert!(ch["stats"]["speed"].as_f64().unwrap() < mounted_speed);
        crate::systems::companion_home::sword_runtime::tick(
            &state,
            &mut ch,
            &mut player,
            start + 4960,
        );
        assert!(player.ride.is_empty());
        crate::systems::companion_home::sword_runtime::tick(
            &state,
            &mut ch,
            &mut player,
            start + 5040,
        );
        assert_eq!(player.ride, "thanhPhong");
    }

    #[tokio::test]
    async fn socket_admission_releases_capacity_when_connection_ends() {
        let pool = Arc::new(Semaphore::new(1));
        let permit = pool.clone().try_acquire_owned().unwrap();
        assert!(pool.clone().try_acquire_owned().is_err());
        drop(permit);
        assert!(pool.try_acquire_owned().is_ok());
    }

    #[tokio::test]
    async fn socket_writer_preserves_packet_order_and_flushes_on_close() {
        let (tx, rx) = mpsc::unbounded_channel();
        let (sink, mut delivered) = futures::channel::mpsc::unbounded::<Message>();
        let writer = tokio::spawn(write_socket_messages(sink, rx));
        for packet in ["first", "second", "third"] {
            tx.send(packet.to_owned()).unwrap();
        }
        drop(tx);
        let mut packets = Vec::new();
        while let Some(Message::Text(packet)) = delivered.next().await {
            packets.push(packet);
        }
        writer.await.unwrap();
        assert_eq!(packets, ["first", "second", "third"]);
    }

    #[tokio::test]
    async fn socket_writer_disconnects_backlogged_peer_while_network_send_is_stalled() {
        for (messages, packet_bytes) in [
            (MAX_SOCKET_PENDING_MESSAGES + 2, 1),
            (3, MAX_SOCKET_PENDING_BYTES / 2 + 1),
        ] {
            let (tx, rx) = mpsc::unbounded_channel();
            let sink = Box::pin(futures::sink::unfold((), |(), _: Message| {
                std::future::pending::<Result<(), std::convert::Infallible>>()
            }));
            let writer = tokio::spawn(write_socket_messages(sink, rx));
            for _ in 0..messages {
                tx.send("x".repeat(packet_bytes)).unwrap();
            }
            tokio::time::timeout(std::time::Duration::from_secs(1), writer)
                .await
                .expect("backlog is observed without waiting for the five-second send timeout")
                .unwrap();
            assert!(tx.is_closed());
        }
    }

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
                gamota_user_id: None,
                gamota_real: false,
            },
        );
        state.active_sessions.insert(1, "test".into());
    }

    #[tokio::test]
    async fn grow_bench_client_route_remains_read_only_for_a_dead_player() {
        let (state, room, tx, mut rx) = fixture().await;
        state.db.write().await.characters.get_mut(&1).unwrap()["lastSeen"] =
            json!(Utc::now().timestamp_millis());
        room.write().await.players.get_mut("test").unwrap().hp = 0;
        let before_db = state.db.read().await.clone();
        let before_room = serialize_room_state(&*room.read().await);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "growBench",
            json!({"realm":99,"n":999999,"total":[1,1,1]}),
        )
        .await;
        let response: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(response["type"], "growBench");
        assert_eq!(response["data"]["realm"], before_db.characters[&1]["realm"]);
        assert_eq!(response["data"]["n"], 1);
        assert!(rx.try_recv().is_err());
        assert_eq!(*state.db.read().await, before_db);
        assert_eq!(serialize_room_state(&*room.read().await), before_room);
        assert!(!state.data_dir.join("runtime_db.json").exists());
    }

    #[tokio::test]
    async fn auto_walk_delta_keeps_same_tick_combat_fields_and_omits_cosmetics() {
        let (_state, room, _tx, _rx) = fixture().await;
        let mut player = room.read().await.players["test"].clone();
        player.x += 0.368;
        player.y += 0.125;
        let mut patches = serde_json::Map::new();
        patch_player_position(&mut patches, "test", &player);
        assert_eq!(patches["test"], json!({"x":player.x,"y":player.y}));
        assert!(
            patches["test"].to_string().len()
                < serialize_player_entity(&player).to_string().len() / 5
        );

        let combat = json!({"hp":17,"action":"hurt","effects":{"shield":{"until":5000}}});
        patches.insert("test".into(), combat.clone());
        patch_player_position(&mut patches, "test", &player);
        for key in ["hp", "action", "effects"] {
            assert_eq!(patches["test"][key], combat[key]);
        }
        assert_eq!(patches["test"]["x"], player.x);
        assert_eq!(patches["test"]["y"], player.y);
        assert_eq!(patches["test"].as_object().unwrap().len(), 5);
    }

    async fn auto_target_fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        std::collections::HashMap<u64, Value>,
    ) {
        let (state, room, tx, _rx) = fixture().await;
        let mut characters = std::collections::HashMap::new();
        {
            let mut room = room.write().await;
            room.map_id = state
                .maps
                .iter()
                .filter(|(id, map)| {
                    !id.starts_with("giaVien")
                        && id.as_str() != "tongMonDia"
                        && id.as_str() != crate::systems::arena::MAP
                        && !guild_events::is_event_map(id)
                        && map["peace"] != true
                        && map["safe"] != true
                })
                .map(|(id, _)| id)
                .min()
                .expect("ordinary public combat map")
                .clone();
            assert!(!crate::systems::pvp::protected_map(&state, &room));
            for (id, sid, x) in [
                (1, "test", 0.0),
                (2, "near", 2.0),
                (3, "far", 10.0),
                (4, "friend", 1.0),
            ] {
                let mut player = crate::state::test_support::player(id, tx.clone());
                player.session_id = sid.into();
                player.x = x;
                player.y = 0.0;
                player.auto_combat = true;
                room.players.insert(sid.into(), player);
                characters.insert(
                    id,
                    json!({"name":sid,"realm":2,"layer":1,
                    "pk":{"mode":"party"},"autoCfg":{"hunt":"monster"},
                    "party":if id == 1 || id == 4 { "friends" } else { "" }}),
                );
            }
        }
        (state, room, characters)
    }

    #[tokio::test]
    async fn auto_pvp_target_selection_preserves_manual_priority_and_hunt_rules() {
        let (state, room, mut characters) = auto_target_fixture().await;
        let mut room = room.write().await;
        let arena_characters = std::collections::HashMap::new();
        let select =
            |room: &MapRoom, characters: &std::collections::HashMap<u64, Value>, enabled| {
                select_auto_player_targets(
                    &state,
                    &crate::state::PersistentDb::default(),
                    room,
                    characters,
                    &arena_characters,
                    enabled,
                    1000,
                )
            };
        assert!(
            select(&room, &characters, true).is_empty(),
            "PvE requires no player target lists"
        );
        characters.get_mut(&1).unwrap()["autoCfg"]["hunt"] = json!("player");
        let targets = select(&room, &characters, true);
        assert_eq!(targets.len(), 1);
        assert_eq!(targets["test"], ("near".into(), 2.0, 0.0));
        room.players.get_mut("test").unwrap().target_id = Some("far".into());
        assert_eq!(select(&room, &characters, true)["test"].0, "far");
        room.players.get_mut("test").unwrap().target_id = Some("friend".into());
        assert_eq!(
            select(&room, &characters, true)["test"].0,
            "near",
            "party remains protected"
        );
        room.players.get_mut("near").unwrap().hp = 0;
        assert_eq!(select(&room, &characters, true)["test"].0, "far");

        let player = room.players.get_mut("test").unwrap();
        player.auto_combat = false;
        player.target_id = Some("far".into());
        characters.get_mut(&1).unwrap()["autoCfg"]["hunt"] = json!("monster");
        assert_eq!(
            select(&room, &characters, true)["test"].0,
            "far",
            "manual PvP works during PvE mode"
        );
        assert!(select(&room, &characters, false).is_empty());
        room.map_id = "__unknown_protected_map__".into();
        assert!(select(&room, &characters, true).is_empty());
    }

    #[tokio::test]
    async fn auto_pvp_target_selection_keeps_arena_timing_and_duel_membership() {
        let (state, room, characters) = auto_target_fixture().await;
        let mut room = room.write().await;
        room.map_id = crate::systems::arena::MAP.into();
        room.arena = Some(crate::systems::arena::ArenaBattle {
            owner: 1,
            owner_sid: "test".into(),
            foe_sid: "far".into(),
            instance: "duel".into(),
            attacker: characters[&1].clone(),
            foe: characters[&3].clone(),
            starts_at: 1000,
            ends_at: 2000,
            settled: false,
            return_at: 0,
            announced: true,
            last_ai_at: 0,
            ai_step: 0,
        });
        let arena_characters = std::collections::HashMap::new();
        let select = |room: &MapRoom, now| {
            select_auto_player_targets(
                &state,
                &crate::state::PersistentDb::default(),
                room,
                &characters,
                &arena_characters,
                false,
                now,
            )
        };
        assert!(select(&room, 999).is_empty());
        let targets = select(&room, 1000);
        assert_eq!(targets.len(), 2);
        assert_eq!(targets["test"].0, "far");
        assert_eq!(targets["far"].0, "test");
        assert!(!targets.contains_key("near"));
        assert!(select(&room, 2000).is_empty());
        room.arena.as_mut().unwrap().settled = true;
        assert!(select(&room, 1500).is_empty());
    }

    #[tokio::test]
    async fn movement_broadcast_is_a_small_delta_and_still_commits_position() {
        let (state, room, tx, mut rx) = fixture().await;
        let before = room.read().await.players["test"].clone();
        let x = before.x + 0.1;
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "pos",
            json!({"x":x,"y":before.y}),
        )
        .await;
        // Movement is persisted synchronously, while its room-wide observer
        // notification is coalesced until the next authoritative tick.
        assert!(rx.try_recv().is_err());
        let patches = take_motion_patches(&state, &room.read().await.room_id);
        let packet = json!({"_op":"patch", "players": patches}).to_string();
        let value: Value = serde_json::from_str(&packet).unwrap();
        assert_eq!(value["_op"], "patch");
        assert_eq!(
            value["players"]["test"],
            json!({"x":x,"y":before.y,"action":before.action})
        );
        assert!(packet.len() < serialize_player_entity(&before).to_string().len() / 2);
        assert_eq!(state.db.read().await.characters[&1]["x"], json!(x));
        assert_eq!(room.read().await.players["test"].x, x);
    }

    #[tokio::test]
    async fn movement_notifications_keep_only_the_latest_committed_position() {
        let (state, room, tx, mut rx) = fixture().await;
        let before = room.read().await.players["test"].clone();
        let first_x = before.x + 0.1;
        let second_x = first_x + 0.1;

        for x in [first_x, second_x] {
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "pos",
                json!({"x":x,"y":before.y}),
            )
            .await;
        }

        assert!(rx.try_recv().is_err());
        let patches = take_motion_patches(&state, &room.read().await.room_id);
        assert_eq!(patches.len(), 1);
        assert_eq!(patches["test"]["x"], json!(second_x));
        assert_eq!(state.db.read().await.characters[&1]["x"], json!(second_x));
        assert_eq!(room.read().await.players["test"].x, second_x);
    }

    #[tokio::test]
    async fn movement_storage_failure_keeps_published_and_durable_positions_unchanged() {
        let (state, room, tx, mut rx) = fixture().await;
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let player = room.read().await.players["test"].clone();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "pos",
            json!({"x":player.x+0.1,"y":player.y}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(path).await.unwrap(), bytes);
        let current = room.read().await;
        assert_eq!(current.players["test"].x, player.x);
        assert_eq!(current.players["test"].y, player.y);
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        assert!(packets.iter().any(|packet| packet["type"] == "correct"));
        assert!(packets.iter().all(|packet| packet["_op"] != "patch"));
    }

    #[tokio::test]
    async fn character_commands_do_not_publish_or_mutate_when_storage_commit_fails() {
        // Keep this storage protocol fixture on the canonical clear spawn;
        // (10, 10) is solid terrain and cannot exercise an accepted move.
        let (fixture_x, fixture_y) = (11.5, 16.5);
        let movement_x = fixture_x + 0.1;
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
            ("pos", json!({"x":movement_x,"y":fixture_y})),
            ("portal", json!({"index":0})),
            ("teleport", json!({"map":"lacPhong","npc":"commit-npc"})),
            ("pkMode", json!({"mode":"party"})),
        ] {
            let (mut state, room, tx, mut rx) = fixture().await;
            let rules = Arc::get_mut(&mut state).expect("isolated test state");
            assert!(
                rules.map_terrain["vanKhe"].can_travel(
                    (fixture_x, fixture_y),
                    (movement_x, fixture_y),
                    PLAYER_BODY_RADIUS,
                ),
                "The storage fixture must permit its requested movement"
            );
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
                .push(json!({"id":"commit-npc","x":fixture_x,"y":fixture_y}));
            rules.maps.get_mut("vanKhe").unwrap()["portals"] = json!([
                {"x":fixture_x,"y":fixture_y,"w":1,"h":1,"to":"vanKhe","tx":12,"ty":12}
            ]);
            if command == "teleport" {
                rules.npcs_catalog.get_mut("commit-npc").unwrap()["role"] = json!("teleport");
                state.active_sessions.insert(1, "test".into());
            }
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
                ch["x"] = json!(fixture_x);
                ch["y"] = json!(fixture_y);
                if command == "teleport" {
                    ch["visited"] = json!(["vanKhe", "lacPhong"]);
                }
            }
            {
                let mut current = room.write().await;
                let player = current.players.get_mut("test").unwrap();
                player.x = fixture_x;
                player.y = fixture_y;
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
            if command == "pos" {
                let current = room.read().await;
                assert_eq!(current.players["test"].x, fixture_x);
                assert_eq!(current.players["test"].y, fixture_y);
                assert!(take_motion_patches(&state, &current.room_id).is_empty());
            }
            tokio::fs::remove_dir(&obstruction).await.unwrap();
            handle_client_message(&state, &room, "test", 1, &tx, command, data.clone()).await;
            let mut accepted = false;
            while let Ok(packet) = rx.try_recv() {
                let packet: Value = serde_json::from_str(&packet).unwrap();
                accepted |= matches!(packet["type"].as_str(), Some("me" | "travel" | "correct"))
                    || packet["_op"] == "patch";
            }
            if command == "pos" {
                // Accepted movement is coalesced for the next world tick.
                let current = room.read().await;
                let patches = take_motion_patches(&state, &current.room_id);
                assert_eq!(patches["test"]["x"], movement_x);
                assert_eq!(patches["test"]["y"], fixture_y);
                assert_eq!(current.players["test"].x, movement_x);
                assert_eq!(state.db.read().await.characters[&1]["x"], movement_x);
                accepted = true;
            }
            assert!(
                accepted,
                "{command} must complete when its storage is restored"
            );
            if command == "teleport" {
                let committed = state.db.read().await.characters[&1].clone();
                assert_eq!(
                    committed["linhThach"],
                    before[&1]["linhThach"].as_i64().unwrap() - 50
                );
                assert_eq!(committed["map"], "lacPhong");
                assert!(!room.read().await.players.contains_key("test"));
            }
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
    async fn quest_rollover_publishes_only_to_the_current_room_session() {
        let (state, room, _tx, mut active_rx) = fixture().await;
        authorize_test_player(&state).await;
        let expired_periods = json!({"day":"2000-01-01","week":"W2000-01-03"});
        state.db.write().await.characters.get_mut(&1).unwrap()["quests"]["_periods"] =
            expired_periods.clone();
        let (stale_tx, mut stale_rx) = mpsc::unbounded_channel();
        let mut current = room.write().await;
        let mut stale = current.players["test"].clone();
        stale.session_id = "stale-session".into();
        stale.tx = stale_tx;
        stale.realm = -1;
        stale.layer = -1;
        stale.max_hp = 1;
        stale.max_mp = 1;
        stale.hp = 7;
        stale.mp = 9;
        let stale_before = serialize_player_entity(&stale);
        let stale_stats_before = (
            stale.realm,
            stale.layer,
            stale.max_hp,
            stale.max_mp,
            stale.hp,
            stale.mp,
        );
        current.players.insert(stale.session_id.clone(), stale);

        commit_room_change(&state, &mut current, |_, _| Ok(()))
            .await
            .unwrap();

        let committed = state.db.read().await.characters[&1].clone();
        assert_ne!(committed["quests"]["_periods"], expired_periods);
        assert!(committed["quests"]["_periods"]["day"].is_string());
        assert!(committed["quests"]["_periods"]["week"].is_string());
        let stale = &current.players["stale-session"];
        assert_eq!(serialize_player_entity(stale), stale_before);
        assert_eq!(
            (
                stale.realm,
                stale.layer,
                stale.max_hp,
                stale.max_mp,
                stale.hp,
                stale.mp
            ),
            stale_stats_before
        );
        let mut received_progression = false;
        while let Ok(packet) = active_rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            if packet["type"] == "me" {
                assert_eq!(packet["data"]["quests"], committed["quests"]);
                received_progression = true;
            }
        }
        assert!(
            received_progression,
            "the current session receives the committed quest rollover"
        );
        while let Ok(packet) = stale_rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(
                packet["type"], "me",
                "a stale session must not receive canonical character state"
            );
            assert!(packet["players"].get("stale-session").is_none());
        }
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
    async fn world_direct_hit_applies_equipped_jade_hurt_proc_and_persists_cooldown() {
        let (state, room, _tx, mut rx) = fixture().await;
        authorize_test_player(&state).await;
        let now = Utc::now().timestamp_millis();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["stats"] = json!({"maxHp":500,"maxMp":100,"def":0,"res":0,"effHit":10});
            ch["root"]["elements"] = json!(["kim"]);
            ch["equipment"] = json!({"jade":{"uid":"hurt-jade","id":"macNgoc_8",
                "qty":1,"tam":["linh","ho"]}});
        }
        let monster_id;
        {
            let mut current = room.write().await;
            let player = current.players.get_mut("test").unwrap();
            player.hp = 500;
            player.max_hp = 500;
            player.mp = 100;
            player.max_mp = 100;
            let mut monster = current.monsters.values().next().unwrap().clone();
            monster_id = monster.id.clone();
            monster.kind = "huyetLang".into();
            monster.element = "kim".into();
            monster.hp = 10_000;
            monster.max_hp = 10_000;
            monster.atk = 100;
            monster.behavior = "passive".into();
            monster.aggro_range = 0.0;
            monster.target_session = None;
            monster.effects.clear();
            monster.abilities = vec![json!({"id":"jade-hurt-test"})];
            monster.pending_telegraph = Some(PendingMonsterTelegraph {
                ability_id: "jade-hurt-test".into(),
                ability_name: "Jade test".into(),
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
            current.monsters.clear();
            current.monsters.insert(monster_id.clone(), monster);
        }
        let runner = tokio::spawn(run_world_loop(state.clone()));
        let received = tokio::time::timeout(std::time::Duration::from_secs(2), async {
            while let Some(packet) = rx.recv().await {
                let packet: Value = serde_json::from_str(&packet).unwrap();
                if packet["_op"] == "patch"
                    && packet["monsters"][&monster_id]["effects"]["weaken"].is_object()
                {
                    return packet;
                }
            }
            panic!("world socket closed before the authoritative Jade patch");
        })
        .await;
        runner.abort();
        let packet = received.expect("Phản Chấn is guaranteed by the authoritative effHit stat");
        assert!(packet["monsters"][&monster_id]["effects"]["weaken"].is_object());
        let current = room.read().await;
        assert!(current.players["test"].hp < 500);
        assert!(current.monsters[&monster_id].effects.contains_key("weaken"));
        let db = state.db.read().await;
        let ch = &db.characters[&1];
        assert!(ch["jadeProc"]["phanChan"].as_i64().unwrap() >= now + 15_000);
        let disk: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(disk.characters[&1]["jadeProc"], ch["jadeProc"]);
        assert_eq!(disk.characters[&1]["hp"], current.players["test"].hp);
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
            // Keep this synthetic combat sheet stable: first-time sword
            // initialization otherwise recalculates the real starter stats.
            ch["_swordMounted"] = json!(false);
            ch["_regenAt"] = json!(now);
            ch["hp"] = json!(500);
            ch["mp"] = json!(100);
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
        assert!((92..=108).contains(&lost), "telegraph health loss: {lost}");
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
    async fn world_hoan_duong_guard_saves_one_monster_dot_and_persists_its_consumption() {
        let (state, room, _tx, _rx) = fixture().await;
        authorize_test_player(&state).await;
        let now = Utc::now().timestamp_millis();
        {
            let mut r = room.write().await;
            r.monsters.clear();
            let p = r.players.get_mut("test").unwrap();
            p.hp = 1;
            combat_effects::apply(
                &state,
                &mut p.effects,
                &json!({"id":"hoanDuong","to":"target","durationMs":8000}),
                1,
                500,
                now,
            );
            combat_effects::apply_from(
                &state,
                &mut p.effects,
                &json!({"id":"poison","to":"target","durationMs":5000,"power":100.0}),
                1,
                500,
                now - 1000,
                Some(combat_effects::DotSource {
                    account_id: 0,
                    name: "monster-guard-test".into(),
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
                let r = room.read().await;
                if !r.players["test"].effects.contains_key("hoanDuong") {
                    assert!(r.players["test"].hp > 0);
                    assert_eq!(r.players["test"].dead_at, 0);
                    break;
                }
                drop(r);
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            loop {
                if room.read().await.players["test"].dead_at > 0 {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["svDeath"]["kind"],
            "monster"
        );
        let saved_effects = state.db.read().await.characters[&1]["effects"].clone();
        assert!(
            !combat_effects::restore(&state, &saved_effects, Utc::now().timestamp_millis())
                .contains_key("hoanDuong")
        );
        runner.abort();
    }

    #[tokio::test]
    async fn world_partner_dong_sinh_saves_monster_dot_and_publishes_native_cooldown() {
        let (state, room, tx, mut rx) = fixture().await;
        authorize_test_player(&state).await;
        let now = Utc::now().timestamp_millis();
        {
            let mut db = state.db.write().await;
            let mut spouse = db.characters[&1].clone();
            for (aid, other_name) in [(1, "Spouse"), (2, "Test")] {
                let ch = if aid == 1 {
                    db.characters.get_mut(&1).unwrap()
                } else {
                    &mut spouse
                };
                ch["name"] = json!(if aid == 1 { "Test" } else { "Spouse" });
                ch["partner"] = json!(other_name);
                ch["svPartner"] = json!({"since":10,"love":300});
                ch["stats"]["maxHp"] = json!(500);
                ch["hp"] = json!(if aid == 1 { 1 } else { 500 });
            }
            db.characters.insert(2, spouse);
            db.accounts.insert(
                "spouse".into(),
                crate::state::AccountRecord {
                    id: 2,
                    username: "spouse".into(),
                    password: String::new(),
                    token: "test-token".into(),
                    banned: false,
                    ban_reason: None,
                    created_at: 0,
                    gamota_user_id: None,
                    gamota_real: false,
                },
            );
        }
        state.active_sessions.insert(2, "spouse".into());
        {
            let mut r = room.write().await;
            r.monsters.clear();
            let mut spouse = crate::state::test_support::player(2, tx.clone());
            spouse.session_id = "spouse".into();
            spouse.name = "Spouse".into();
            spouse.x = 20.;
            spouse.hp = 500;
            spouse.max_hp = 500;
            r.players.insert("spouse".into(), spouse);
            let p = r.players.get_mut("test").unwrap();
            p.hp = 1;
            p.max_hp = 500;
            combat_effects::apply_from(
                &state,
                &mut p.effects,
                &json!({"id":"poison","to":"target","durationMs":5000,"power":100.}),
                1,
                500,
                now - 1000,
                Some(combat_effects::DotSource {
                    account_id: 0,
                    name: "partner-guard-test".into(),
                    attack: 100.,
                    dot_pct: 0.,
                    power: 0.,
                    stacks: 1,
                }),
            );
        }
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if state.db.read().await.characters[&1]["dongSinhAt"]
                    .as_i64()
                    .unwrap_or(0)
                    >= now
                {
                    let r = room.read().await;
                    assert!(r.players["test"].hp > 0);
                    assert_eq!(r.players["test"].dead_at, 0);
                    assert!(r.players["test"].effects.contains_key("dongSinh"));
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|s| serde_json::from_str(&s).unwrap())
            .collect();
        assert!(packets
            .iter()
            .any(|p| p["type"] == "me" && p["data"]["dongSinhAt"].as_i64().unwrap_or(0) >= now));
        runner.abort();
    }

    #[tokio::test]
    async fn world_partner_hunt_credits_ordinary_and_special_dot_and_reflection_deaths_once() {
        for (reflection, special) in [(false, false), (false, true), (true, true)] {
            let (state, room, tx, mut rx) = fixture().await;
            authorize_test_player(&state).await;
            let now = Utc::now().timestamp_millis();
            {
                let mut db = state.db.write().await;
                let mut spouse = db.characters[&1].clone();
                for (aid, other_name) in [(1, "Spouse"), (2, "Test")] {
                    let ch = if aid == 1 {
                        db.characters.get_mut(&1).unwrap()
                    } else {
                        &mut spouse
                    };
                    ch["name"] = json!(if aid == 1 { "Test" } else { "Spouse" });
                    ch["map"] = json!("vanKhe");
                    ch["instance"] = json!("");
                    ch["line"] = json!(1);
                    ch["partner"] = json!(other_name);
                    ch["svPartner"] = json!({"since":10,"love":300});
                    ch["stats"] = json!({"maxHp":500,"maxMp":100,"def":0,"res":0,
                        "dodge":0,"reflect":0.5});
                    ch["hp"] = json!(500);
                    ch["mp"] = json!(100);
                    ch["_swordMounted"] = json!(false);
                    ch["_regenAt"] = json!(now);
                    ch["pets"] = Value::Null;
                    ch["svAlly"] = Value::Null;
                }
                db.characters.insert(2, spouse);
                db.accounts.insert(
                    "spouse".into(),
                    crate::state::AccountRecord {
                        id: 2,
                        username: "spouse".into(),
                        password: String::new(),
                        token: "test-token".into(),
                        banned: false,
                        ban_reason: None,
                        created_at: 0,
                        gamota_user_id: None,
                        gamota_real: false,
                    },
                );
            }
            state.active_sessions.insert(2, "spouse".into());
            let monster_id;
            {
                let mut r = room.write().await;
                let mut spouse = crate::state::test_support::player(2, tx.clone());
                spouse.session_id = "spouse".into();
                spouse.name = "Spouse".into();
                spouse.x = 20.;
                spouse.hp = 500;
                spouse.max_hp = 500;
                r.players.insert("spouse".into(), spouse);
                let p = r.players.get_mut("test").unwrap();
                p.hp = 500;
                p.max_hp = 500;
                let mut monster = r.monsters.values().next().unwrap().clone();
                monster_id = monster.id.clone();
                monster.kind = "huyetLang".into();
                monster.hp = 1;
                monster.max_hp = 1000;
                // Exercise the common world-boss branch, whose reward belongs
                // to its own domain rather than the ordinary DOT reward path.
                monster.is_world_boss = special;
                monster.respawn_at = 0;
                monster.respawn_ms = 60_000;
                monster.atk = 100;
                monster.behavior = "passive".into();
                monster.aggro_range = 0.;
                monster.effects.clear();
                monster.target_session = None;
                if reflection {
                    monster.abilities = vec![json!({"id":"partnerHuntTest"})];
                    monster.pending_telegraph = Some(PendingMonsterTelegraph {
                        ability_id: "partnerHuntTest".into(),
                        ability_name: "Hunt test".into(),
                        target_session: Some("test".into()),
                        x: 11.5,
                        y: 16.5,
                        dir: 0.,
                        shape: json!({"kind":"circle","radius":2}),
                        power: 1.,
                        charge: false,
                        split: false,
                        execute_at: now - 1,
                    });
                } else {
                    monster.pending_telegraph = None;
                    combat_effects::apply_from(
                        &state,
                        &mut monster.effects,
                        &json!({"id":"poison","durationMs":30_000,"power":1.}),
                        1,
                        1000,
                        now - 1000,
                        Some(combat_effects::DotSource {
                            account_id: 1,
                            name: "Test".into(),
                            attack: 100.,
                            dot_pct: 0.,
                            power: 0.,
                            stacks: 1,
                        }),
                    );
                }
                r.monsters.clear();
                r.monsters.insert(monster_id.clone(), monster);
            }
            let runner = tokio::spawn(run_world_loop(state.clone()));
            let result = tokio::time::timeout(std::time::Duration::from_secs(2), async {
                loop {
                    if state.db.read().await.characters[&1]["svPartner"]["love"] == 301 {
                        break;
                    }
                    tokio::task::yield_now().await;
                }
            })
            .await;
            runner.abort();
            result.expect("both ordinary and domain-owned deaths grant actual shared hunt credit");
            assert_eq!(room.read().await.monsters[&monster_id].hp, 0);
            let db = state.db.read().await;
            let persisted: crate::state::PersistentDb = serde_json::from_slice(
                &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                    .await
                    .unwrap(),
            )
            .unwrap();
            for aid in [1, 2] {
                assert_eq!(
                    db.characters[&aid]["svPartner"]["love"], 301,
                    "reflection={reflection}, special={special}, account={aid}"
                );
                assert_eq!(
                    db.characters[&aid]["svPartnerHunt"]["kills"]
                        .as_array()
                        .unwrap()
                        .len(),
                    1
                );
                assert_eq!(
                    persisted.characters[&aid]["svPartnerHunt"],
                    db.characters[&aid]["svPartnerHunt"]
                );
            }
            assert!(std::iter::from_fn(|| rx.try_recv().ok())
                .map(|s| serde_json::from_str::<Value>(&s).unwrap())
                .any(|p| p["type"] == "partner"));
        }
    }

    #[tokio::test]
    async fn pack_protocol_purchase_and_mail_claim_keep_goods_tradable_once() {
        let (state, room, tx, _rx) = fixture().await;
        state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&1).unwrap();
                ch["wallet"]["phieu"] = json!(1000);
                ch["inventory"] = json!([]);
                ch["mail"] = json!([]);
                Ok(())
            })
            .await
            .unwrap();
        let request = json!({"pkg":"thienDao","requestId":"ws-pack-claim"});
        handle_client_message(&state, &room, "test", 1, &tx, "packBuy", request.clone()).await;
        let purchased = state.db.read().await.characters[&1].clone();
        assert_eq!(purchased["wallet"]["phieu"], 900);
        assert_eq!(purchased["mail"].as_array().unwrap().len(), 1);
        let mail = &purchased["mail"][0];
        let items = mail["items"].as_array().unwrap();
        assert!(!items.is_empty());
        assert!(items.iter().all(|item| item["bound"] == false));
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":mail["id"]}),
        )
        .await;
        let claimed = state.db.read().await.characters[&1].clone();
        assert_eq!(claimed["mail"][0]["claimed"], true);
        for attachment in items {
            let actual: i64 = claimed["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|item| {
                    item["id"] == attachment["id"] && !item["bound"].as_bool().unwrap_or(false)
                })
                .map(|item| item["qty"].as_i64().unwrap())
                .sum();
            assert_eq!(actual, attachment["qty"].as_i64().unwrap());
        }
        handle_client_message(&state, &room, "test", 1, &tx, "packBuy", request).await;
        handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
        assert_eq!(state.db.read().await.characters[&1], claimed);
        let saved: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(saved.characters[&1], claimed);
    }

    #[tokio::test]
    async fn mail_claim_preserves_binding_and_retries_atomically() {
        let (state, room, tx, mut rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["inventory"] = json!([]);
            ch["mail"] = json!([{"id":"pack-goods","claimed":false,"items":[
                {"id":"hoiKhiDan","qty":2,"bound":false},
                {"id":"hoiKhiDan","qty":3,"bound":true},
                {"id":"hoiKhiDan","qty":4}
            ]}]);
        }
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let file = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&file).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":"pack-goods"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&file).await.unwrap(), bytes);
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert!(!matches!(packet["type"].as_str(), Some("me" | "mail")));
        }
        tokio::fs::remove_dir(&obstruction).await.unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":"pack-goods"}),
        )
        .await;
        let claimed = state.db.read().await.characters[&1].clone();
        assert_eq!(claimed["mail"][0]["claimed"], true);
        let quantity = |bound: bool| {
            claimed["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|item| {
                    item["id"] == "hoiKhiDan" && item["bound"].as_bool().unwrap_or(false) == bound
                })
                .map(|item| item["qty"].as_i64().unwrap())
                .sum::<i64>()
        };
        assert_eq!(quantity(false), 2);
        assert_eq!(quantity(true), 7);
        let persisted: crate::state::PersistentDb =
            serde_json::from_slice(&tokio::fs::read(&file).await.unwrap()).unwrap();
        assert_eq!(persisted.characters[&1], claimed);
        handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
        assert_eq!(state.db.read().await.characters[&1], claimed);

        state.mutate_persisted(|db| {
            db.characters.get_mut(&1).unwrap()["mail"].as_array_mut().unwrap().push(
                json!({"id":"malformed","claimed":false,"items":[{"id":"hoiKhiDan","qty":1,"bound":"false"}]}));
            Ok(())
        }).await.unwrap();
        let before_invalid = state.db.read().await.characters[&1].clone();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":"malformed"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before_invalid);
    }

    #[tokio::test]
    async fn full_bag_mail_claim_does_not_claim_attachment_or_currency() {
        let (state, room, tx, mut rx) = fixture().await;
        let inventory: Vec<Value> = (0..64)
            .map(|index| json!({"uid":format!("mail-gear-{index}"),"id":"wp_thaiHu_1","qty":1}))
            .collect();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["inventory"] = json!(inventory);
            ch["linhThach"] = json!(123);
            ch["mail"] = json!([{"id":"overflow-test","claimed":false,"items":[
                {"id":"hoiKhiDan","qty":2,"bound":true,"linhThach":500}
            ]}]);
        }
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();

        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "mailClaim",
            json!({"id":"overflow-test"}),
        )
        .await;

        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(
            state.db.read().await.characters[&1]["mail"][0]["claimed"],
            false
        );
        let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(error["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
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
        add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 1002, false).unwrap();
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
        add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 2, true).unwrap();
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
        assert!(add_item_to_inventory(&state, &mut ch, "not-real", 2, false).is_err());
        assert!(add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 0, false).is_err());
        assert_eq!(ch, before);
    }

    #[test]
    fn full_bag_stacks_existing_items_or_delivers_overflow_by_mail() {
        let state = crate::state::test_support::state();
        let mut inventory: Vec<Value> = (0..63)
            .map(|index| json!({"uid":format!("gear-{index}"),"id":"wp_thaiHu_1","qty":1}))
            .collect();
        inventory.push(json!({"uid":"stack","id":"hoiKhiDan","qty":998}));
        let mut ch = json!({"inventory":inventory,"mail":[{"id":"existing-mail"}]});

        add_item_to_inventory(&state, &mut ch, "hoiKhiDan", 1, false).unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        assert_eq!(ch["inventory"][63]["qty"], 999);

        let before = ch.clone();
        assert_eq!(
            add_item_to_inventory(&state, &mut ch, "wp_thaiHu_1", 1, false),
            Err("Túi đồ đã đầy.")
        );
        assert_eq!(ch, before);

        add_item_to_inventory_or_mail(&state, &mut ch, "wp_thaiHu_1", 1, true, 42).unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        assert_eq!(ch["mail"].as_array().unwrap().len(), 2);
        assert_eq!(ch["mail"][0]["id"], "existing-mail");
        assert_eq!(ch["mail"][1]["items"][0]["id"], "wp_thaiHu_1");
        assert_eq!(ch["mail"][1]["items"][0]["bound"], true);
    }

    #[tokio::test]
    async fn starter_inventory_overflow_is_merged_with_welcome_mail() {
        let state = crate::state::test_support::state();
        state.config.write().await.starter.items = vec![
            json!({"id":"wp_thaiHu_1","qty":64}),
            json!({"id":"wp_thaiHu_1","qty":1}),
        ];

        let character = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        assert_eq!(character["inventory"].as_array().unwrap().len(), 64);
        let mail = character["mail"].as_array().unwrap();
        assert_eq!(mail.len(), 2);
        assert_eq!(mail[0]["id"], "tuTamAn:first");
        assert_eq!(mail[1]["items"][0]["id"], "wp_thaiHu_1");
    }

    #[test]
    fn equipment_grants_are_unique_single_item_slots() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"inventory":[]});
        add_item_to_inventory(&state, &mut ch, "wp_thaiHu_1", 2, true).unwrap();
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
            ch["realm"] = json!(1);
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
    async fn gear_preset_survives_real_unequip_bank_roundtrip_reload_and_failed_commits() {
        for fault in ["unequip", "bankPut", "bankTake"] {
            let (mut state, room, tx, mut rx) = fixture().await;
            let rules = Arc::get_mut(&mut state).unwrap();
            rules
                .npcs_catalog
                .insert("preset-banker".into(), json!({"role":"bank"}));
            rules.maps.get_mut("vanKhe").unwrap()["npcs"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"preset-banker","x":11.5,"y":16.5}));
            let item = json!({"id":"wp_thaiHu_1","uid":"saved-weapon","qty":1,"q":4,
                "plus":7,"star":3,"bound":true,"aff":[["crit",0.02]],"sock":["gem_kim_1"]});
            {
                let mut db = state.db.write().await;
                let ch = db.characters.get_mut(&1).unwrap();
                ch["inventory"] = json!([item]);
                ch["equipment"] = json!({});
                ch["bank"] = json!({"items":[]});
            }
            for (command, request) in [
                ("equip", json!({"uid":"saved-weapon"})),
                ("gearSave", json!({"i":0})),
                ("unequip", json!({"slot":"weapon"})),
                ("bankPut", json!({"uid":"saved-weapon"})),
                ("bankTake", json!({"uid":"saved-weapon"})),
                ("gearUse", json!({"i":0})),
            ] {
                handle_client_message(&state, &room, "test", 1, &tx, command, request).await;
                let ch = state.db.read().await.characters[&1].clone();
                let owned = match command {
                    "equip" | "gearSave" | "gearUse" => &ch["equipment"]["weapon"],
                    "bankPut" => &ch["bank"]["items"][0],
                    _ => &ch["inventory"][0],
                };
                assert_eq!(owned, &item, "{command} must move the original instance");
                if command != "equip" {
                    assert_eq!(ch["gearSets"][0]["weapon"], "saved-weapon", "{command}");
                }
                let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
                    .map(|packet| serde_json::from_str(&packet).unwrap())
                    .collect();
                assert!(
                    packets.iter().any(|packet| packet["type"] == "me"),
                    "{command}: {packets:?}"
                );
                assert!(
                    packets.iter().all(
                        |packet| packet["type"] != "toast" || packet["data"]["kind"] != "error"
                    ),
                    "{command}: {packets:?}"
                );
            }
            let reopened = AppState::load(state.base_dir.clone()).unwrap();
            assert_eq!(
                reopened.db.read().await.characters[&1]["equipment"]["weapon"],
                item
            );
            if fault != "unequip" {
                handle_client_message(
                    &state,
                    &room,
                    "test",
                    1,
                    &tx,
                    "unequip",
                    json!({"slot":"weapon"}),
                )
                .await;
            }
            if fault == "bankTake" {
                handle_client_message(
                    &state,
                    &room,
                    "test",
                    1,
                    &tx,
                    "bankPut",
                    json!({"uid":"saved-weapon"}),
                )
                .await;
            }
            while rx.try_recv().is_ok() {}
            let before = state.db.read().await.characters[&1].clone();
            let path = state.data_dir.join("runtime_db.json");
            let bytes = tokio::fs::read(&path).await.unwrap();
            tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
                .await
                .unwrap();
            let request = if fault == "unequip" {
                json!({"slot":"weapon"})
            } else {
                json!({"uid":"saved-weapon"})
            };
            handle_client_message(&state, &room, "test", 1, &tx, fault, request).await;
            assert_eq!(state.db.read().await.characters[&1], before, "{fault}");
            assert_eq!(tokio::fs::read(path).await.unwrap(), bytes, "{fault}");
            let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
                .map(|packet| serde_json::from_str(&packet).unwrap())
                .collect();
            assert!(packets
                .iter()
                .all(|packet| packet["type"] != "me" && packet["type"] != "wallet"));
            assert!(packets
                .iter()
                .any(|packet| packet["type"] == "toast" && packet["data"]["kind"] == "error"));
        }
    }

    #[tokio::test]
    async fn jade_growth_checks_live_free_action_before_mutating_owned_jade() {
        let (state, room, tx, mut rx) = fixture().await;
        state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] =
            json!([{"uid":"jade","id":"macNgoc_3","qty":1,"tam":[]}]);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        for action in ["dead", "breakthrough", "tribulation"] {
            {
                let mut current = room.write().await;
                let player = current.players.get_mut("test").unwrap();
                player.action = action.into();
                player.hp = if action == "dead" { 0 } else { 100 };
            }
            for operation in [
                "jadeHeart",
                "jadeNurture",
                "jadeWash",
                "jadeWashKeep",
                "jadeWashWish",
            ] {
                handle_client_message(
                    &state,
                    &room,
                    "test",
                    1,
                    &tx,
                    operation,
                    json!({"uid":"jade","at":0,"dir":"ho"}),
                )
                .await;
                assert_eq!(state.db.read().await.characters[&1], before);
                let response: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
                assert_eq!(response["type"], "toast");
                assert!(response["data"]["text"]
                    .as_str()
                    .unwrap()
                    .contains("Đang bận hoặc tử trận"));
                assert!(rx.try_recv().is_err());
            }
        }
        room.write()
            .await
            .players
            .get_mut("test")
            .unwrap()
            .action
            .clear();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "jadeHeart",
            json!({"uid":"jade","at":0,"dir":"ho"}),
        )
        .await;
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"][0]["tam"],
            json!(["ho"])
        );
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
        for command in ["gemFuse", "inherit", "craft", "smithTransfer"] {
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                command,
                json!({"gem":"gem_kim_1","npc":"vuongPhu","from":"source","to":"target","at":7}),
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
        assert!(packets.iter().any(|packet| packet["type"] == "smithResult"
            && packet["data"] == json!({"at":7,"ok":false,"made":[]})));
        assert!(packets
            .iter()
            .all(|packet| packet["type"] != "me" && packet["type"] != "wallet"));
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
                gamota_user_id: None,
                gamota_real: false,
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

        let inventory: Vec<Value> = (0..64)
            .map(|index| json!({"uid":format!("shop-gear-{index}"),"id":"wp_thaiHu_1","qty":1}))
            .collect();
        let full = json!({"linhThach":100,"inventory":inventory});
        let mut rejected = full.clone();
        assert_eq!(
            purchase_npc_item(&state, &mut rejected, "vuongPhu", "hoiKhiDan", 1),
            Err("Túi đồ đã đầy.")
        );
        assert_eq!(rejected, full);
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
    async fn skill_learning_matches_public_realm_caps_and_overcap_point_costs() {
        let state = crate::state::test_support::state();
        let mut basic = json!({"sect":"thaiHu","realm":0,"layer":1,
            "skills":{},"skillFree":0,"skillPoints":0});
        learn_skill(&state, &mut basic, "th_kiemPhap", 1).unwrap();
        assert_eq!(basic["skills"]["th_kiemPhap"], 1);
        assert_eq!(basic["skillPoints"], 0);

        let mut ch = json!({"sect":"thaiHu","realm":4,"layer":1,
            "skills":{"th_kiemKhi":9},"skillFree":2,"skillPoints":2});
        let before = ch.clone();
        assert!(learn_skill(&state, &mut ch, "th_kiemKhi", 3).is_err());
        assert_eq!(ch, before, "levels 10/11/12 cost 1+2+2, atomically");
        ch["skillPoints"] = json!(3);
        learn_skill(&state, &mut ch, "th_kiemKhi", 3).unwrap();
        assert_eq!(ch["skills"]["th_kiemKhi"], 12);
        assert_eq!(ch["skillFree"], 0);
        assert_eq!(ch["skillPoints"], 0);
        ch["skillPoints"] = json!(100);
        let before = ch.clone();
        assert!(learn_skill(&state, &mut ch, "th_kiemKhi", 1).is_err());
        assert_eq!(ch, before, "realm 4 ordinary skills cap at 12");

        ch["skills"]["th_vanKiem"] = json!(4);
        ch["skillPoints"] = json!(3);
        learn_skill(&state, &mut ch, "th_vanKiem", 2).unwrap();
        assert_eq!(ch["skills"]["th_vanKiem"], 6);
        assert_eq!(ch["skillPoints"], 0);
        assert!(learn_skill(&state, &mut ch, "th_vanKiem", 1).is_err());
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
    async fn full_bag_giftcode_does_not_change_rewards_or_usage() {
        let (state, room, tx, mut rx) = fixture().await;
        let inventory: Vec<Value> = (0..64)
            .map(|index| json!({"uid":format!("gift-gear-{index}"),"id":"wp_thaiHu_1","qty":1}))
            .collect();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["inventory"] = json!(inventory);
            ch["linhThach"] = json!(123);
            ch["wallet"]["ngoc"] = json!(7);
        }
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();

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

        let db = state.db.read().await;
        assert_eq!(db.characters[&1], before);
        assert!(db.giftcodes["TANTHU"].used_by.is_empty());
        let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(error["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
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
            assert_eq!(soul["data"]["enabled"], true);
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
                {"uid":"unsupported","id":"cuongHoaThach","qty":1}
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
        let effects_before_rejected =
            serde_json::to_value(&room.read().await.players["test"].effects).unwrap();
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
        assert_eq!(
            serde_json::to_value(&room.read().await.players["test"].effects).unwrap(),
            effects_before_rejected
        );
        let rejected_packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        assert!(rejected_packets
            .iter()
            .any(|packet| { packet["type"] == "toast" && packet["data"]["kind"] == "error" }));
    }

    #[tokio::test]
    async fn quest_progress_tp_apply_then_turn_in_uses_committed_training_and_pays_once() {
        let (mut state, room, tx, mut rx) = fixture().await;
        let rules = Arc::get_mut(&mut state).unwrap();
        let quest = json!({"id":"training-turn-in","turnIn":"training-master","objectives":[{"kind":"tamPhap"}],"rewards":{"linhThach":7}});
        rules.quests_catalog.push(quest.clone());
        rules.quests_by_id.insert("training-turn-in".into(), quest);
        rules.maps.get_mut("vanKhe").unwrap()["npcs"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id":"training-master","x":10,"y":10}));
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["realm"] = json!(1);
            ch["tamPhap"] = json!({"pages":[{}],"cur":0,"free":true});
            ch["quests"]["active"]["training-turn-in"] = json!([0]);
            ch["x"] = json!(10.0);
            ch["y"] = json!(10.0);
        }
        {
            let mut current = room.write().await;
            let player = current.players.get_mut("test").unwrap();
            player.realm = 1;
            player.x = 10.0;
            player.y = 10.0;
        }
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1]["linhThach"]
            .as_i64()
            .unwrap();
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "tpApply",
            json!({"add":{"satY":1}}),
        )
        .await;
        let trained = state.db.read().await.characters[&1].clone();
        assert_eq!(trained["tamPhap"]["pages"][0]["satY"], 1);
        assert_eq!(trained["quests"]["active"]["training-turn-in"], json!([1]));
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "questTurnIn",
            json!({"id":"training-turn-in"}),
        )
        .await;
        let completed = state.db.read().await.characters[&1].clone();
        assert_eq!(completed["linhThach"], before + 7);
        assert!(completed["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("training-turn-in")));
        let disk: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(disk.characters[&1], completed);
        handle_client_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "questTurnIn",
            json!({"id":"training-turn-in"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], completed);
        assert!(std::iter::from_fn(|| rx.try_recv().ok()).any(|packet| {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            packet["type"] == "me"
                && packet["data"]["quests"]["done"]
                    .as_array()
                    .is_some_and(|done| done.contains(&json!("training-turn-in")))
        }));
    }

    #[tokio::test]
    async fn quest_progress_reward_consumables_consume_extend_and_rollback_failed_commits() {
        for (item, effect) in [("tuLinhDan", "tuLinh"), ("chieuTaiDan", "chieuTai")] {
            let (state, room, tx, mut rx) = fixture().await;
            {
                let mut db = state.db.write().await;
                let ch = db.characters.get_mut(&1).unwrap();
                ch["realm"] = json!(6);
                ch["inventory"] = json!([{"uid":"reward-buff","id":item,"qty":3}]);
            }
            state.mutate_persisted(|_| Ok(())).await.unwrap();
            let path = state.data_dir.join("runtime_db.json");
            let obstruction = state.data_dir.join("runtime_db.json.tmp");
            let saved = tokio::fs::read(&path).await.unwrap();
            let before = state.db.read().await.characters[&1].clone();
            let before_live = room.read().await.players["test"].effects.clone();
            tokio::fs::create_dir(&obstruction).await.unwrap();
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "useItem",
                json!({"uid":"reward-buff","n":2}),
            )
            .await;
            assert_eq!(
                state.db.read().await.characters[&1],
                before,
                "{item} failed commit"
            );
            assert_eq!(tokio::fs::read(&path).await.unwrap(), saved);
            assert_eq!(
                serde_json::to_value(&room.read().await.players["test"].effects).unwrap(),
                serde_json::to_value(&before_live).unwrap()
            );
            let failed: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
                .map(|packet| serde_json::from_str(&packet).unwrap())
                .collect();
            assert!(failed
                .iter()
                .any(|p| p["type"] == "toast" && p["data"]["kind"] == "error"));
            assert!(!failed.iter().any(|p| p["type"] == "me"));
            tokio::fs::remove_dir(&obstruction).await.unwrap();
            let duration = state.items_catalog[item]["use"]["effect"]["durationMs"]
                .as_i64()
                .unwrap();
            let started = Utc::now().timestamp_millis();
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "useItem",
                json!({"uid":"reward-buff","n":2}),
            )
            .await;
            let first = state.db.read().await.characters[&1].clone();
            assert_eq!(first["inventory"][0]["qty"], 1);
            let until = first["effects"]
                .as_array()
                .unwrap()
                .iter()
                .find(|e| e["id"] == effect)
                .unwrap()["until"]
                .as_i64()
                .unwrap();
            assert!(until >= started + duration * 2, "{item} batch duration");
            assert!(room.read().await.players["test"]
                .effects
                .contains_key(effect));
            handle_client_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "useItem",
                json!({"uid":"reward-buff"}),
            )
            .await;
            let second = state.db.read().await.characters[&1].clone();
            assert!(second["inventory"].as_array().unwrap().is_empty());
            assert_eq!(
                second["effects"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .find(|e| e["id"] == effect)
                    .unwrap()["until"],
                until + duration
            );
            let disk: crate::state::PersistentDb =
                serde_json::from_slice(&tokio::fs::read(&path).await.unwrap()).unwrap();
            assert_eq!(disk.characters[&1], second);
        }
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
            add_item_to_inventory(&state, ch, "trucCoDan", 1, false).unwrap();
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
                    gamota_user_id: None,
                    gamota_real: false,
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
        assert_eq!(state.db.read().await.characters[&1]["line"], 1);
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
                gamota_user_id: None,
                gamota_real: false,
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
    async fn websocket_join_restores_equipped_appearance_pet_and_ride_preference() {
        use axum::{routing::get, Router};
        use tokio_tungstenite::{
            connect_async, tungstenite::Message as ClientMessage, MaybeTlsStream, WebSocketStream,
        };
        type Client = WebSocketStream<MaybeTlsStream<tokio::net::TcpStream>>;
        async fn packet(socket: &mut Client, kind: &str) -> Value {
            tokio::time::timeout(std::time::Duration::from_secs(3), async {
                loop {
                    let msg = socket.next().await.expect("socket remains open").unwrap();
                    if let ClientMessage::Text(raw) = msg {
                        let value: Value = serde_json::from_str(&raw).unwrap();
                        let matches_kind =
                            value["_op"] == kind || value["_op"] == "msg" && value["type"] == kind;
                        let full_character = kind != "me" || value["data"]["sword"].is_object();
                        if matches_kind && full_character {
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
            .build_new_character(1, "Appearance", "thaiHu", &json!({}), "kim")
            .await;
        for slot in ["frame", "outfit", "bg", "back", "spirit"] {
            let id = state.mechanics_raw["cosmetics"]
                .as_array()
                .unwrap()
                .iter()
                .find(|cosmetic| cosmetic["slot"] == slot)
                .unwrap()["id"]
                .clone();
            ch["cos"]["own"].as_array_mut().unwrap().push(id.clone());
            ch["cos"]["on"][slot] = id;
        }
        ch["cos"]["on"]["fxs"] = json!("test-fxs");
        let avatar = state.mechanics_raw["avatars"]
            .as_array()
            .unwrap()
            .iter()
            .find(|avatar| avatar["gender"] == ch["appearance"]["gender"])
            .unwrap()["id"]
            .clone();
        ch["avatar"] = json!({"on":avatar,"own":[avatar]});
        ch["titles"] = json!({"on":"test-title","own":["test-title"]});
        ch["pets"] = json!({"out":"pet-1","list":[{"uid":"pet-1","sp":"ngocTho","lv":7,"apt":1,"exp":0,"look":"xichNguyetTho"}]});
        ch["sword"] = json!({"lv":1,"skin":"thanhPhong","owned":["thanhPhong","bichNgoc"],"skins":["thanhPhong","bichNgoc"]});
        state.db.write().await.characters.insert(1, ch.clone());
        state.db.write().await.accounts.insert(
            "appearance".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "appearance".into(),
                password: "test".into(),
                token: "appearance-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
                gamota_user_id: None,
                gamota_real: false,
            },
        );
        state.token_to_account.insert("appearance-token".into(), 1);
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let address = listener.local_addr().unwrap();
        let app = Router::new()
            .route("/room/:name", get(ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });

        for (round, ride) in ["thanhPhong", "", "bichNgoc"].into_iter().enumerate() {
            let (mut socket, _) = connect_async(format!("ws://{address}/room/world"))
                .await
                .unwrap();
            socket
                .send(ClientMessage::Text(
                    json!({"_op":"join","options":{"token":"appearance-token"}}).to_string(),
                ))
                .await
                .unwrap();
            let welcome = packet(&mut socket, "welcome").await;
            let sid = welcome["sessionId"].as_str().unwrap();
            let player = &welcome["state"]["players"][sid];
            for slot in ["frame", "outfit", "bg", "back", "spirit", "fxs"] {
                assert_eq!(player[slot], ch["cos"]["on"][slot], "{slot} round {round}");
            }
            assert_eq!(player["avatar"], ch["avatar"]["on"]);
            assert_eq!(player["title"], "test-title");
            assert_eq!(player["pet"], "pet-1:ngocTho:7:xichNguyetTho");
            assert_eq!(player["ride"], ride);

            if round < 2 {
                if round == 1 {
                    socket
                        .send(ClientMessage::Text(
                            json!({"_op":"msg","type":"swordSkin","data":{"id":"bichNgoc"}})
                                .to_string(),
                        ))
                        .await
                        .unwrap();
                    let me = packet(&mut socket, "me").await;
                    assert_eq!(me["data"]["sword"]["skin"], "bichNgoc");
                    let room = state.get_or_create_room("vanKhe", 1).await;
                    assert!(room.read().await.players[sid].ride.is_empty());
                }
                socket
                    .send(ClientMessage::Text(
                        json!({"_op":"msg","type":"ride","data":{"on":round == 1}}).to_string(),
                    ))
                    .await
                    .unwrap();
                let me = packet(&mut socket, "me").await;
                assert_eq!(me["data"]["sword"]["off"], round == 0);
                let persisted: crate::state::PersistentDb = serde_json::from_slice(
                    &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                        .await
                        .unwrap(),
                )
                .unwrap();
                assert_eq!(persisted.characters[&1]["sword"], me["data"]["sword"]);
            }
            socket
                .send(ClientMessage::Text(json!({"_op":"leave"}).to_string()))
                .await
                .unwrap();
            tokio::time::timeout(std::time::Duration::from_secs(3), async {
                while !state.active_sessions.is_empty() {
                    tokio::task::yield_now().await;
                }
            })
            .await
            .unwrap();
        }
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
                gamota_user_id: None,
                gamota_real: false,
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
        assert_eq!(welcome["capabilities"]["moveAck"], true);
        assert_eq!(welcome["roomId"], "room_vanKhe_3");
        assert_eq!(state.db.read().await.characters[&1]["line"], 3);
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
                gamota_user_id: None,
                gamota_real: false,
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

/// Resolve each timed hit through the same durable event rules as a skill.
fn tick_monster_effects(
    state: &AppState,
    db: &mut crate::state::PersistentDb,
    room: &mut MapRoom,
    mid: &str,
    now: i64,
) -> anyhow::Result<combat_effects::TickOutcome> {
    let map = room.map_id.clone();
    let instance = room_garden_instance(room).unwrap_or("").to_owned();
    let reward_presence = crate::systems::consumables::room_reward_presence(state, db, room);
    let Some(monster) = room.monsters.get_mut(mid) else {
        return Ok(combat_effects::TickOutcome::default());
    };
    let mut effects = std::mem::take(&mut monster.effects);
    let mut hp = monster.hp;
    let max_hp = monster.max_hp;
    let tick = combat_effects::tick_with_damage_resolver(
        state,
        &mut effects,
        &mut hp,
        max_hp,
        0.0,
        now,
        |account, proposed, effects, hp| {
            if !guild_events::allow_monster_damage(state, db, room, account, mid, now) {
                return Ok(0);
            }
            let residual = combat_effects::absorb(state, effects, proposed, now);
            let Some(monster) = room.monsters.get_mut(mid) else {
                return Ok(0);
            };
            monster.hp = *hp;
            let actual = crate::systems::combat::resolve_monster_damage_with_presence(
                state,
                db,
                &map,
                &instance,
                account,
                monster,
                residual,
                now,
                &reward_presence,
            )?;
            if actual > 0 && account > 0 {
                monster.damage_contributors.insert(account, now);
            }
            guild_events::record_monster_damage(state, db, room, account, mid, actual, now)?;
            if let Some(monster) = room.monsters.get(mid) {
                *hp = monster.hp;
            }
            Ok(actual)
        },
    )?;
    if let Some(monster) = room.monsters.get_mut(mid) {
        monster.effects = effects;
        monster.hp = hp;
    }
    Ok(tick)
}

/// The incoming-hit path captures admission while the defender is alive.
/// A lethal hit still reflects its actual HP loss through the event ledger.
fn reflect_monster_hit(
    state: &AppState,
    db: &mut crate::state::PersistentDb,
    room: &mut MapRoom,
    account: u64,
    mid: &str,
    proposed: i64,
    now: i64,
) -> anyhow::Result<i64> {
    let map = room.map_id.clone();
    let instance = room_garden_instance(room).unwrap_or("").to_owned();
    let reward_presence = crate::systems::consumables::room_reward_presence(state, db, room);
    let Some(monster) = room.monsters.get_mut(mid).filter(|monster| monster.hp > 0) else {
        return Ok(0);
    };
    let residual = combat_effects::absorb(state, &mut monster.effects, proposed, now);
    let actual = crate::systems::combat::resolve_monster_damage_with_presence(
        state,
        db,
        &map,
        &instance,
        account,
        monster,
        residual,
        now,
        &reward_presence,
    )?;
    if actual > 0 && account > 0 {
        monster.damage_contributors.insert(account, now);
    }
    guild_events::record_monster_damage(state, db, room, account, mid, actual, now)?;
    Ok(actual)
}

fn tick_fast_world_progression(
    state: &AppState,
    room: &mut MapRoom,
    db: &mut crate::state::PersistentDb,
    now: i64,
    pvp_enabled: bool,
) {
    // Pet attack intervals and Lôi Kiếp telegraphs are combat deadlines, not
    // one-second maintenance. Reuse the authoritative combat transaction.
    crate::systems::cultivation::tick_progression(state, room, &mut db.characters, now);
    crate::systems::companion_home::tick_companions(state, room, db, now, pvp_enabled);
}

const WORLD_PROGRESSION_INTERVAL_MS: i64 = 1_000;

fn progression_tick_due(last: &mut i64, now: i64) -> bool {
    if now.saturating_sub(*last) < WORLD_PROGRESSION_INTERVAL_MS {
        return false;
    }
    *last = now;
    true
}

pub async fn run_world_loop(state: Arc<AppState>) {
    let (_shutdown, receiver) = tokio::sync::watch::channel(false);
    run_world_loop_until_shutdown(state, receiver).await;
}

/// Stop admitting simulation work before draining existing room commits.
/// The caller must await this task before revoking its storage authority.
pub async fn run_world_loop_until_shutdown(
    state: Arc<AppState>,
    mut shutdown: tokio::sync::watch::Receiver<bool>,
) {
    // 12.5 Hz (80ms) authoritative tick loop matching the client's 160ms interpolation buffer
    let mut interval = tokio::time::interval(std::time::Duration::from_millis(80));
    // Simulation uses wall-clock deadlines. Replaying missed ticks in a burst
    // only piles additional transactions onto an already overloaded VPS.
    interval.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
    let mut rooms = world_scheduler::RoomTickScheduler::new(32);
    let mut housekeeping = tokio::task::JoinSet::new();
    let mut last_tide_tick = 0_i64;
    let mut start_room = |room, now_ms, progression_due, motion_seconds| {
        let state = state.clone();
        async move { tick_world_room(state, room, now_ms, progression_due, motion_seconds).await }
    };
    loop {
        if *shutdown.borrow() {
            break;
        }
        tokio::select! {
            biased;
            _ = shutdown.changed() => break,
            _ = interval.tick() => {},
            _ = rooms.join_next(), if rooms.has_jobs() => {
                rooms.fill_slots(&mut start_room);
                continue;
            }
        }
        if *shutdown.borrow() {
            break;
        }
        let now_ms = Utc::now().timestamp_millis();
        while let Some(result) = housekeeping.try_join_next() {
            if let Err(error) = result {
                tracing::error!(%error, "Global world maintenance failed");
            }
        }
        if housekeeping.is_empty() {
            let global_state = state.clone();
            let tide_due = now_ms.saturating_sub(last_tide_tick) >= 1_000;
            if tide_due {
                last_tide_tick = now_ms;
            }
            housekeeping.spawn(async move {
                crate::systems::social_trade::tick(&global_state, now_ms).await;
                if tide_due {
                    crate::systems::tide::tick(&global_state, now_ms).await;
                }
                // Auction settlement scans all online rooms. Run it once as
                // global maintenance so an unrelated room lock cannot stop
                // every room's combat/movement tick at the same auction edge.
                crate::systems::guild_auction::tick(&global_state, now_ms).await;
            });
        }
        let room_arcs = state
            .rooms
            .iter()
            .map(|room| (room.key().clone(), room.value().clone()))
            .collect();
        rooms.dispatch(room_arcs, now_ms, &mut start_room);
    }
    rooms.drain().await;
    while let Some(result) = housekeeping.join_next().await {
        if let Err(error) = result {
            tracing::error!(%error, "Global world maintenance failed during shutdown");
        }
    }
}

async fn tick_world_room(
    state: Arc<AppState>,
    room_arc: Arc<RwLock<MapRoom>>,
    now_ms: i64,
    progression_due: bool,
    motion_seconds: f64,
) {
    // A queued room uses current deadlines rather than replaying an old frame.
    let now_ms = now_ms.max(Utc::now().timestamp_millis());
    let cfg = state.config.read().await.clone();
    {
        if progression_due {
            let candidates: Vec<_> = {
                let room = room_arc.read().await;
                let db = state.db.read().await;
                room.players
                    .iter()
                    .filter_map(|(sid, p)| {
                        let start = crate::systems::ui_actions::automatic_war_intent(
                            db.characters.get(&p.account_id)?,
                            now_ms,
                        )?;
                        (p.hp > 0
                            && p.dead_at == 0
                            && !p.tx.is_closed()
                            && db.characters[&p.account_id]["instance"]
                                .as_str()
                                .is_none_or(str::is_empty))
                        .then(|| (sid.clone(), p.account_id, p.tx.clone(), start))
                    })
                    .collect()
            };
            for (sid, aid, tx, start) in candidates {
                guild_events::automatic_war_join(&state, &room_arc, &sid, aid, &tx, now_ms, start)
                    .await;
            }
        }
        guild_events::tick(&state, &room_arc, now_ms).await;
        let mut auto_casts = Vec::new();
        let mut med_updates = Vec::new();
        let mut removed_sessions = Vec::new();

        {
            let mut room = room_arc.write().await;
            if room.players.is_empty() {
                return;
            }
            let pending_motion = take_motion_patches(&state, &room.room_id);
            let result = commit_room_change(&state, &mut room, |db, room| {
                crate::systems::ui_spar::checkpoint_room(&state, db, room, now_ms)?;
                let room_accounts: std::collections::HashSet<_> = room.players.values()
                    .map(|player| player.account_id).collect();
                let allowed_accounts: std::collections::HashMap<u64, String> = db
                    .accounts
                    .values()
                    .filter(|a| room_accounts.contains(&a.id) && !a.banned && !a.token.is_empty())
                    .map(|a| (a.id, a.token.clone()))
                    .collect();
                let combat_characters: std::collections::HashMap<u64, Value> = room_accounts.iter().filter_map(|account_id| {
                    let ch = db.characters.get(account_id)?;
                    Some((*account_id, json!({"name":ch["name"],"realm":ch["realm"],"layer":ch["layer"],
                        "pk":ch["pk"],"pkColor":ch["pkColor"],"party":ch["party"],"partner":ch["partner"],"guild":ch["guild"],
                        "autoCfg":ch["autoCfg"],"svSpar":ch["svSpar"],"stats":ch["stats"],"root":ch["root"],"sect":ch["sect"],"map":ch["map"],"instance":ch["instance"]})))
                }).collect();
                let mut player_hp_syncs = Vec::new();
                let mut dot_kills = Vec::new();
                let mut shared_hunt_deaths = Vec::new();
                let mut fallen_altar_enemies: Vec<(f64, f64, Option<String>)> = Vec::new();
                let mut removed = Vec::new();
                let room_id = room.room_id.clone();
                let room_map = room.map_id.clone();
                let room_instance = room_garden_instance(&room).map(str::to_owned);
                let map_bounds = state.maps.get(&room_map);
                let map_width = map_bounds.and_then(|map| map["w"].as_f64()).unwrap_or(64.0);
                let map_height = map_bounds.and_then(|map| map["h"].as_f64()).unwrap_or(64.0);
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
                    let lease_ok = db.characters.get_mut(&p.account_id).is_none_or(|ch|
                        crate::systems::consumables_offline::tick(&state, ch, p, now_ms, authenticated && located));
                    if !authenticated {
                        let _=p.tx.send(json!({"_op":"error","code":4001,"message":"Phiên đăng nhập đã hết hiệu lực."}).to_string());
                    }
                    if !authenticated || !located || !lease_ok {
                        removed_sessions.push((p.account_id,sid.clone()));
                        removed.push(sid.clone());
                    }
                    authenticated && located && lease_ok
                });
                if !removed.is_empty() {
                    broadcast_room_packet(&room, &json!({"_op":"patch","removedPlayers":removed}));
                }
                if room.players.is_empty() {
                    return Ok(());
                }

                let mut patched_monsters = serde_json::Map::new();
                let mut patched_players = serde_json::Map::new();
                for (sid, p) in &mut room.players {
                    if let Some(ch) = db.characters.get_mut(&p.account_id) {
                        crate::systems::ui_actions::prepare_character(ch, now_ms)?;
                        if crate::systems::ui_actions::sync_training_effects(ch, &mut p.effects, now_ms) {
                            patched_players.insert(sid.clone(), serialize_player_entity(p));
                        }
                        if crate::systems::consumables_identity::expire_titles(ch, now_ms) {
                            state.recalculate_character_stats(ch);
                            crate::systems::consumables::sync_identity(&state, ch, p, now_ms);
                            p.max_hp = combat_effects::effective_max_hp(&state,
                                ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp), &p.effects, now_ms);
                            p.hp = p.hp.min(p.max_hp);
                            ch["hp"] = json!(p.hp);
                            patched_players.insert(sid.clone(), serialize_player_entity(p));
                            send_room_msg(&p.tx, "me", ch.clone());
                        }
                    }
                }
                let mut fx_events = Vec::new();
                let mut removed_summons: Vec<_> = room
                    .monsters
                    .iter()
                    .filter(|(_, m)| m.respawn_ms < 0 && m.hp <= 0)
                    .map(|(id, _)| id.clone())
                    .collect();
                room.monsters.retain(|_, m| m.respawn_ms >= 0 || m.hp > 0);

                let previous_world_bosses: std::collections::HashSet<_> = room.monsters.iter()
                    .filter(|(_, monster)| monster.is_world_boss && monster.hp > 0)
                    .map(|(id, _)| id.clone()).collect();
                if crate::systems::world_boss::sync_room(&state, db, room, now_ms)? {
                    for id in &previous_world_bosses {
                        if !room.monsters.get(id).is_some_and(|monster| monster.hp > 0) {
                            removed_summons.push(id.clone());
                        }
                    }
                    for (id, monster) in &room.monsters {
                        if !monster.is_world_boss { continue; }
                        patched_monsters.insert(id.clone(), serialize_monster(monster));
                        if monster.hp > 0 && !previous_world_bosses.contains(id) {
                            fx_events.push(json!({"k":"spawn","id":id,"x":monster.x,"y":monster.y}));
                        }
                    }
                }

                let previous_field_encounters: std::collections::HashSet<_> = room.monsters.keys()
                    .filter(|id| crate::systems::tide::is_monster(id) || crate::systems::treasure_hunt::is_monster(id) || crate::systems::hoang_lang_secret::is_monster(id))
                    .cloned().collect();
                let tide_changed = crate::systems::tide::sync_room(&state, db, room, now_ms)?;
                let treasure_changed = crate::systems::treasure_hunt::sync_room(&state, db, room, now_ms)?;
                let secret_changed = crate::systems::hoang_lang_secret::sync_room(&state, db, room, now_ms)?;
                if tide_changed || treasure_changed || secret_changed {
                    for id in &previous_field_encounters {
                        if !room.monsters.contains_key(id) { removed_summons.push(id.clone()); }
                    }
                    for (id, monster) in &room.monsters {
                        if !crate::systems::tide::is_monster(id) && !crate::systems::treasure_hunt::is_monster(id) && !crate::systems::hoang_lang_secret::is_monster(id) { continue; }
                        patched_monsters.insert(id.clone(), serialize_monster(monster));
                        if monster.hp > 0 && !previous_field_encounters.contains(id) {
                            fx_events.push(json!({"k":"spawn","id":id,"x":monster.x,"y":monster.y}));
                        }
                    }
                }

                let mut near_partners = crate::systems::partner_combat::refresh_pair_effects(&state, db, room, now_ms);
                crate::systems::partner_combat::tick_dual_cultivation(&state, db, room, now_ms);
                crate::systems::partner_combat::mark_daily_near(db, room, &near_partners, now_ms);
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
                let mut soul_dot_deaths = Vec::new();
                let mut applied_player_dots = Vec::new();
                let spar_fighters: std::collections::HashSet<_> = room.players.values()
                    .filter(|p|db.characters.get(&p.account_id).is_some_and(|ch|
                        crate::systems::ui_spar::active(ch,now_ms)))
                    .map(|p|p.account_id).collect();
                let spar_protected_map = crate::systems::pvp::protected_map(&state,room);
                let event_map = guild_events::is_event_map(&room_map);
                let caravan_map = room.monsters.values()
                    .any(|monster| crate::systems::tong_van::is_cart(&monster.kind));
                let event_dot_pairs: std::collections::HashMap<(u64, u64), bool> = if event_map || caravan_map || room_map == "hoangLangBiKho" || !spar_fighters.is_empty() {
                    room.players.values().flat_map(|p| p.effects.values().flat_map(move |effect|
                        effect.dot_sources.iter().map(move |source| (source.account_id, p.account_id))))
                        .filter_map(|(source, target)| guild_events::event_player_attack(
                            &state, db, room, source, target, now_ms)
                            .map(|allowed| ((source, target), allowed)))
                        .collect()
                } else { Default::default() };
                let war_dot_multipliers: std::collections::HashMap<_, _> = event_dot_pairs.keys()
                    .map(|&(source, target)| ((source, target),
                        crate::systems::war::damage_multiplier(db, room, source, target, now_ms)))
                    .collect();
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
                    let target_account = p.account_id;
                    let tick = combat_effects::tick_with_damage_resolver(
                        &state,
                        &mut p.effects,
                        &mut p.hp,
                        p.max_hp,
                        number(stats, "healPct"),
                        now_ms,
                        |source, amount, effects, hp| {
                            if source > 0 && (event_dot_pairs.get(&(source, target_account)) == Some(&false)
                                || ((event_map || (spar_protected_map && spar_fighters.contains(&target_account)))
                                    && event_dot_pairs.get(&(source, target_account)) != Some(&true))) {
                                return Ok(0);
                            }
                            if db.characters.get(&target_account).is_some_and(|ch|
                                crate::systems::hoang_lang_secret::protected(ch, now_ms)) {
                                return Ok(0);
                            }
                            let amount = ((amount as f64)
                                * war_dot_multipliers.get(&(source, target_account)).copied().unwrap_or(1.0))
                                .round().max(0.0) as i64;
                            let dealt = combat_effects::absorb_with_base(&state, effects, amount,
                                number(stats, "dmgTakenPct"), now_ms).min(*hp).max(0);
                            let before_hp = *hp;
                            *hp -= dealt;
                            if source == 0 {
                                if let Some(character) = db.characters.get(&target_account) {
                                    crate::systems::combat::bi_ngan::save_from_monster(
                                        character, effects, hp, p.max_hp, &room_map, now_ms,
                                    );
                                }
                                crate::systems::partner_combat::save_from_monster(
                                    &state, db, near_partners.get(&target_account), effects, hp,
                                    p.max_hp, now_ms,
                                );
                            }
                            if crate::systems::ui_spar::note_hit(db,source,target_account,before_hp,*hp,now_ms)? {
                                *hp = (*hp).max(1);
                            }
                            if source > 0 && dealt > 0 {
                                applied_player_dots.push((source, target_account, dealt));
                            }
                            Ok(dealt)
                        },
                    )?;
                    if tick.dots.iter().any(|dot| dot.damage > 0)
                        && room_map != crate::systems::arena::MAP
                    {
                        if let Some(ch) = db.characters.get_mut(&p.account_id) {
                            ch["lastHurtAt"] = json!(now_ms);
                        }
                    }
                    if !event_map && !spar_fighters.contains(&p.account_id)
                        && tick.dots.iter().any(|dot| dot.source_account_id > 0 && dot.damage > 0) {
                        crate::systems::soul::player_damage(db, p);
                    }
                    if tick.changed {
                        if p.hp <= 0 && p.dead_at == 0 && !spar_fighters.contains(&p.account_id) {
                            p.hp = 0;
                            p.dead_at = now_ms;
                            p.action = "dead".into();
                            p.meditate = false;
                            p.auto_combat = false;
                            p.target_id = None;
                            crate::systems::combat::bi_ngan::record_death(db, p,
                                if tick.dots.last().is_some_and(|dot|dot.source_account_id > 0) {
                                    "player"
                                } else { "monster" }, now_ms);
                            fallen_altar_enemies.push((p.x,p.y,Some(sid.clone())));
                            crate::systems::partner_combat::remove_dead(&mut near_partners, p.account_id);
                            fx_events.push(json!({"k":"death","id":sid,"by":"dot"}));
                            send_room_msg(
                                &p.tx,
                                "died",
                                json!({"mon":tick.dots.last().map(|dot|dot.source_name.as_str()).unwrap_or(""),"lost":0}),
                            );
                            if let Some(dot) = tick.dots.last().filter(|dot|dot.source_account_id > 0) {
                                soul_dot_deaths.push((dot.source_account_id,p.account_id));
                            }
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
                for (attacker, victim, applied) in applied_player_dots {
                    guild_events::record_player_damage(db, room, attacker, victim, applied, now_ms)?;
                    if let Some(ch) = db.characters.get_mut(&attacker) {
                        crate::systems::hoang_lang_secret::end_protection(ch, now_ms);
                    }
                }
                crate::systems::ui_spar::checkpoint_room(&state, db, room, now_ms)?;
                for sid in patched_players.keys().cloned().collect::<Vec<_>>() {
                    if let Some(p)=room.players.get(&sid) {
                        if let Some(patch) = patched_players.get_mut(&sid).and_then(Value::as_object_mut) {
                            refresh_player_patch(p, patch);
                        }
                    }
                }
                for (killer, victim) in soul_dot_deaths {
                    if spar_fighters.contains(&killer) || spar_fighters.contains(&victim) {continue;}
                    if !guild_events::record_pvp_kill(&state, db, room, killer, victim, now_ms) {
                        let bounty_claimed = crate::systems::social_economy::record_pvp_kill(
                            &state, db, killer, victim, now_ms,
                        );
                        crate::systems::rankings::record_overworld_kill(
                            &state, db, room, killer, victim, now_ms, bounty_claimed,
                        );
                        crate::systems::soul::record_pvp_death(&state, db, room, killer, victim, now_ms);
                    }
                }
                let effect_monsters: Vec<_> = room.monsters.keys().cloned().collect();
                for mid in effect_monsters {
                    let tick = tick_monster_effects(&state, db, room, &mid, now_ms)?;
                    let Some(m) = room.monsters.get_mut(&mid) else { continue; };
                    if tick.changed {
                        for dot in &tick.dots {
                            if dot.damage > 0 && dot.source_account_id > 0 {
                                m.damage_contributors.insert(dot.source_account_id, now_ms);
                            }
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
                                if !sect_stage::is_training_dummy(&mid)
                                    && !crate::systems::tong_van::is_cart(&m.kind) {
                                    fallen_altar_enemies.push((m.x, m.y, None));
                                }
                                m.action = "dead".to_owned();
                                if !m.is_world_boss && !crate::systems::tong_van::is_cart(&m.kind) {
                                    m.respawn_at = crate::systems::combat::monster_respawn_at(
                                        m,
                                        now_ms,
                                        cfg.combat.monster_respawn_multiplier,
                                    );
                                }
                                if !sect_stage::is_training_dummy(&mid)
                                    && !crate::systems::tong_van::is_cart(&m.kind) {
                                    shared_hunt_deaths.push((killer_account_id,
                                        crate::systems::combat::monster_death_receipt(
                                            &room_id, &mid, m.respawn_at, now_ms,
                                        )));
                                }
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
                                if !guild_events::is_event_map(&room_map)
                                    && !crate::systems::tong_van::is_cart(&m.kind)
                                    && !crate::systems::tide::is_monster(&mid)
                                    && !crate::systems::treasure_hunt::is_monster(&mid)
                                    && !crate::systems::hoang_lang_secret::is_monster(&mid)
                                    && !crate::systems::vault::is_monster(&mid)
                                    && !m.is_world_boss {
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
                                    damage_contributors: std::mem::take(&mut m.damage_contributors),
                                });
                                }
                            }
                        }
                        patched_monsters.insert(mid.clone(), serialize_monster(m));
                    }
                }

                // 1. Respawn dead monsters
                for (mid, m) in room.monsters.iter_mut() {
                    if m.hp <= 0 && m.respawn_at > 0 && now_ms >= m.respawn_at
                        && !crate::systems::tong_van::is_cart(&m.kind)
                        && !crate::systems::war::is_monster(&m.kind)
                        && !crate::systems::hoang_lang_secret::is_monster(mid)
                        && !crate::systems::vault::is_monster(mid)
                        && !m.is_world_boss {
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
                        m.damage_contributors.clear();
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

                let cart_protected_accounts: std::collections::HashSet<u64> = player_snapshots
                    .iter()
                    .filter_map(|(_, aid, ..)| {
                        crate::systems::tong_van::protects_from_monster_aggro(db, room, *aid, now_ms)
                            .then_some(*aid)
                    })
                    .collect();
                let protected_monster_targets: std::collections::HashSet<(String, u64)> = if room_map == "chienTruong" || room_map == "hoangLangBiKho" { room.monsters.iter()
                    .flat_map(|(id, monster)| room.players.values().filter_map(|player| {
                        let blocked = db.characters.get(&player.account_id).is_some_and(|ch|
                            crate::systems::hoang_lang_secret::protected(ch, now_ms))
                            || crate::systems::war::monster_can_attack_player(db, room,
                                &monster.kind, player.account_id, now_ms) == Some(false);
                        blocked.then_some((id.clone(), player.account_id))
                    }).collect::<Vec<_>>())
                    .collect() } else { Default::default() };

                // 2. Monster & Boss AI: Telegraph execution, Aggro, Chase, Abilities & Patrol
                let mut monster_damage_to_players = Vec::<QueuedMonsterHit>::new();
                let mut summoned = Vec::new();
                let mut monster_bodies = RoomBodyIndex::new(room);

                for (mid, m) in room.monsters.iter_mut() {
                    if m.hp <= 0 {
                        continue;
                    }
                    if sect_stage::is_training_dummy(mid)
                        || crate::systems::tong_van::is_cart(&m.kind)
                        || crate::systems::tide::is_fleeing(mid, now_ms) {
                        m.target_session = None;
                        m.pending_telegraph = None;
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
                                let nx = (m.x + tele.dir.cos() * len).clamp(
                                    (m.spawn_x - 10.0).max(2.0),
                                    m.spawn_x + m.spawn_w + 10.0,
                                );
                                let ny = (m.y + tele.dir.sin() * len).clamp(
                                    (m.spawn_y - 10.0).max(2.0),
                                    m.spawn_y + m.spawn_h + 10.0,
                                );
                                monster_bodies.move_monster(mid, m, (nx, ny), map_width, map_height);
                                fx_events.push(json!({
                                    "k": "move",
                                    "id": mid,
                                    "x": m.x,
                                    "y": m.y,
                                    "kind": "dash"
                                }));
                                // Charge resolution may also apply the
                                // ability's self effects immediately above.
                                // Keep those fields in the charge snapshot.
                                patched_monsters.insert(mid.clone(), serialize_monster(m));
                            }

                            fx_events.push(json!({
                                "k": "boom",
                                "from": mid,
                                "monster": m.kind,
                                "ability": tele.ability_id,
                                "name": tele.ability_name,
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
                                        && !protected_monster_targets.contains(&(mid.clone(), player.1))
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
                    let ordinary_monster = !m.is_boss && !m.is_world_boss;
                    let leash_dist = if ordinary_monster { 15.0 } else { 22.0 };

                    if dist_from_spawn > leash_dist {
                        m.target_session = None;
                        m.patrol_x = spawn_cx;
                        m.patrol_y = spawn_cy;
                    }

                    let mut target_info: Option<(String, f64, f64, i64, i64)> = None;
                    if let Some(ref tsid) = m.target_session {
                        if let Some((sid, _acc, px, py, _php, prealm, player_layer, _med)) =
                            player_snapshots.iter().find(|p| &p.0 == tsid && p.4 > 0
                                && !protected_monster_targets.contains(&(mid.clone(), p.1)))
                        {
                            let d = ((px - m.x).powi(2) + (py - m.y).powi(2)).sqrt();
                            let player_in_territory = !ordinary_monster
                                || (px - spawn_cx).hypot(py - spawn_cy) <= leash_dist;
                            if d <= leash_dist && player_in_territory {
                                target_info = Some((sid.clone(), *px, *py, *prealm, *player_layer));
                            } else {
                                m.target_session = None;
                                if ordinary_monster {
                                    m.patrol_x = spawn_cx;
                                    m.patrol_y = spawn_cy;
                                }
                            }
                        } else {
                            m.target_session = None;
                            if ordinary_monster {
                                m.patrol_x = spawn_cx;
                                m.patrol_y = spawn_cy;
                            }
                        }
                    }

                    // Auto-aggro nearby players for aggressive monsters / bosses
                    if target_info.is_none()
                        && m.behavior != "passive"
                        && m.aggro_range > 0.0
                        && dist_from_spawn <= leash_dist * 0.8
                    {
                        let mut best_d = m.aggro_range;
                        for (sid, account, px, py, php, prealm, player_layer, med) in &player_snapshots
                        {
                            if *php <= 0 || *med || protected_monster_targets.contains(&(mid.clone(), *account)) || (ordinary_monster
                                && (cart_protected_accounts.contains(account)
                                    || (px - spawn_cx).hypot(py - spawn_cy) > leash_dist)) {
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
                                        "monster": m.kind,
                                        "ability": ab_id,
                                        "name": ab["name"],
                                        "el": normalize_base_element(&m.element),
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
                                (m.speed.max(1.8) * speed_mult * motion_seconds).min(dist - atk_range * 0.85);
                            if step > 0.01 {
                                let dx = (px - m.x) / dist;
                                let dy = (py - m.y) / dist;
                                let to = (m.x + dx * step, m.y + dy * step);
                                if monster_bodies.move_monster(mid, m, to, map_width, map_height) {
                                    patch_monster_position(&mut patched_monsters, mid, m);
                                }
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
                                    "to": tsid,
                                    "monster": m.kind,
                                    "proj": state.monsters_catalog.get(&m.kind)
                                        .and_then(|def| def["projectile"].as_str())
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
                            let step = (m.speed.max(1.5) * 0.38 * motion_seconds).min(pdist);
                            let to = (m.x + (pdx / pdist) * step, m.y + (pdy / pdist) * step);
                            if monster_bodies.move_monster(mid, m, to, map_width, map_height) {
                                patch_monster_position(&mut patched_monsters, mid, m);
                            }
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
                    if db.characters.get(&target.account_id).is_some_and(|ch|
                        crate::systems::hoang_lang_secret::protected(ch, now_ms)) {
                        continue;
                    }
                    let stats = &character["stats"];
                    let Some(monster) = room.monsters.get(&from_mid).filter(|m| m.hp > 0) else {
                        continue;
                    };
                    if crate::systems::war::monster_can_attack_player(db, room,
                        &monster.kind, target.account_id, now_ms) == Some(false) {
                        continue;
                    }
                    let rolls = {
                        let mut rng = rand::thread_rng();
                        [rng.gen::<f64>(), rng.gen::<f64>(), rng.gen::<f64>()]
                    };
                    let mut hit = monster_attack_damage(
                        &state,
                        &cfg.combat,
                        monster,
                        character,
                        &target.effects,
                        queued.power,
                        now_ms,
                        rolls,
                    );
                    if let Some(damage) = crate::systems::war::monster_hit_amount(
                        &state, &monster.kind, target.max_hp,
                    ) {
                        hit.damage = damage;
                        hit.crit = false;
                    }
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
                    // Entitlement is captured before the incoming hit: a
                    // lethal hit can still reflect its actual HP loss.
                    let can_reflect = guild_events::allow_monster_damage(
                        &state, db, room, target.account_id, &from_mid, now_ms,
                    );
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
                        let before_hp = p.hp;
                        p.hp -= lost_hp;
                        crate::systems::ui_spar::note_hit(db,0,p.account_id,before_hp,p.hp,now_ms)?;
                        if lost_hp > 0 {
                            if let Some(ch) = db.characters.get_mut(&p.account_id) {
                                ch["lastHurtAt"] = json!(now_ms);
                            }
                        }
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
                            if hit.damage > 0 {
                                if let (Some(character), Some(monster)) = (
                                    db.characters.get_mut(&p.account_id),
                                    room.monsters.get_mut(&from_mid),
                                ) {
                                    let eff_res = number(mon_definition, "effRes")
                                        + combat_effects::modifier(
                                            &state, &monster.effects, "effRes", now_ms,
                                        );
                                    let outcome = crate::systems::combat::jade::apply_hurt_procs(
                                        &state, character, p, &mut monster.effects, eff_res, now_ms,
                                    );
                                    if !outcome.triggered.is_empty() {
                                        patched_monsters.insert(
                                            from_mid.clone(), serialize_monster(monster),
                                        );
                                    }
                                }
                            }
                        }
                        if let Some(character) = db.characters.get(&p.account_id) {
                            if crate::systems::combat::bi_ngan::save_from_monster(
                                character, &mut p.effects, &mut p.hp, p.max_hp, &room_map, now_ms,
                            ) {
                                fx_events.push(json!({"k":"heal","to":to_sid,"amount":p.hp,"by":"hoanDuong"}));
                            }
                        }
                        if crate::systems::partner_combat::save_from_monster(
                            &state, db, near_partners.get(&p.account_id), &mut p.effects,
                            &mut p.hp, p.max_hp, now_ms,
                        ) {
                            fx_events.push(json!({"k":"heal","to":to_sid,"amount":p.hp,"by":"dongSinh"}));
                        }
                        if p.hp <= 0 && !db.characters.get(&p.account_id)
                            .is_some_and(|ch|crate::systems::ui_spar::active(ch,now_ms)) {
                            p.hp = 0;
                            p.action = "dead".to_string();
                            p.dead_at = now_ms;
                            p.meditate = false;
                            p.auto_combat = false;
                            p.target_id = None;
                            p.effects.clear();
                            crate::systems::combat::bi_ngan::record_death(db, p, "monster", now_ms);
                            fallen_altar_enemies.push((p.x, p.y, Some(to_sid.clone())));
                            crate::systems::partner_combat::remove_dead(&mut near_partners, p.account_id);
                            fx_events.push(json!({"k": "death", "id": to_sid}));
                            send_room_msg(&p.tx, "died", json!({"mon": mon_kind, "lost": 0}));
                        }
                        patched_players.insert(to_sid.clone(), serialize_player_entity(p));
                        player_hp_syncs.push(p.account_id);
                    }
                    if let Some((killer_account_id, killer_name, reflection)) = reflected {
                        if !can_reflect {
                            continue;
                        }
                        if room.monsters.get(&from_mid).is_some_and(|monster| monster.hp > 0) {
                            let dealt = reflect_monster_hit(
                                &state, db, room, killer_account_id, &from_mid, reflection, now_ms,
                            )?;
                            let Some(m) = room.monsters.get_mut(&from_mid) else { continue; };
                            fx_events.push(json!({"k":"hit","from":to_sid,"to":from_mid,"dmg":dealt,"by":"reflect"}));
                            if m.hp <= 0 {
                                if !sect_stage::is_training_dummy(&from_mid)
                                    && !crate::systems::tong_van::is_cart(&m.kind) {
                                    fallen_altar_enemies.push((m.x, m.y, None));
                                }
                                m.action = "dead".into();
                                if !m.is_world_boss && !crate::systems::tong_van::is_cart(&m.kind) {
                                    m.respawn_at = crate::systems::combat::monster_respawn_at(
                                        m,
                                        now_ms,
                                        cfg.combat.monster_respawn_multiplier,
                                    );
                                }
                                if !sect_stage::is_training_dummy(&from_mid)
                                    && !crate::systems::tong_van::is_cart(&m.kind) {
                                    shared_hunt_deaths.push((killer_account_id,
                                        crate::systems::combat::monster_death_receipt(
                                            &room_id, &from_mid, m.respawn_at, now_ms,
                                        )));
                                }
                                m.target_session = None;
                                m.pending_telegraph = None;
                                m.triggered_phases.clear();
                                m.enraged = false;
                                m.last_killer = killer_name.clone();
                                m.effects.clear();
                                fx_events.push(
                                    json!({"k":"death","id":from_mid,"to":to_sid,"by":"reflect"}),
                                );
                                if !guild_events::is_event_map(&room_map)
                                    && !crate::systems::tong_van::is_cart(&m.kind)
                                    && !crate::systems::tide::is_monster(&from_mid)
                                    && !crate::systems::treasure_hunt::is_monster(&from_mid)
                                    && !crate::systems::hoang_lang_secret::is_monster(&from_mid)
                                    && !crate::systems::vault::is_monster(&from_mid)
                                    && !m.is_world_boss {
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
                                    damage_contributors: std::mem::take(&mut m.damage_contributors),
                                });
                                }
                            }
                            patched_monsters.insert(from_mid.clone(), serialize_monster(m));
                        }
                    }
                }

                for (x, y, victim) in fallen_altar_enemies {
                    crate::systems::combat::bi_ngan::enemy_fell(
                        &state, db, room, x, y, victim.as_deref(), now_ms,
                    )?;
                }
                if !shared_hunt_deaths.is_empty() {
                    let hunt_partners = crate::systems::partner_combat::nearby(&state, db, room, now_ms);
                    for (killer, death) in shared_hunt_deaths {
                        crate::systems::partner_combat::grant_hunt_kill(
                            db, room, hunt_partners.get(&killer), &death, now_ms,
                        );
                    }
                }
                crate::systems::soul::tick(&state, db, room, now_ms);
                // Soul capture/release can change a player after an effect or
                // monster hit staged its patch earlier in this same tick.
                // Publish only the final authoritative room snapshot.
                for (sid, patch) in &mut patched_players {
                    if let Some(player) = room.players.get(sid) {
                        *patch = serialize_player_entity(player);
                    }
                }
                // Hồi sinh người chơi đã tử trận sau PLAYER_RESPAWN_MS ở đầu bản đồ
                let map_spawn = state
                    .maps
                    .get(&room.map_id)
                    .and_then(|m| m.get("spawn").and_then(|v| v.as_array()).cloned())
                    .and_then(|a| Some((a.first()?.as_f64()?, a.get(1)?.as_f64()?)));
                crate::systems::ui_spar::checkpoint_room(&state, db, room, now_ms)?;
                for sid in patched_players.keys().cloned().collect::<Vec<_>>() {
                    if let Some(p)=room.players.get(&sid) {
                        patched_players.insert(sid,serialize_player_entity(p));
                    }
                }
                let in_arena = room.map_id == crate::systems::arena::MAP;
                let event_respawns: std::collections::HashMap<_,_> = room.players.values()
                    .filter_map(|player| guild_events::respawn_position(db,room,player.account_id,now_ms)
                        .map(|position|(player.account_id,position)))
                    .collect();
                for (sid, p) in room.players.iter_mut() {
                    if in_arena
                        || db.characters.get(&p.account_id).is_some_and(|ch|crate::systems::soul::held(ch,now_ms))
                        || db.characters.get(&p.account_id).is_some_and(|ch|crate::systems::vault::suppress_revive(ch,now_ms))
                        || db.characters.get(&p.account_id).is_some_and(|ch|crate::systems::ui_spar::active(ch,now_ms))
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
                    if let Some((sx, sy)) = event_respawns.get(&p.account_id).copied().or(map_spawn) {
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

                let player_targets = select_auto_player_targets(
                    &state, db, room, &combat_characters, &arena_characters,
                    cfg.combat.pvp_enabled, now_ms,
                );
                let arena_waiting = in_arena
                    && room
                        .arena
                        .as_ref()
                        .is_none_or(|b| b.settled || now_ms < b.starts_at || now_ms >= b.ends_at);
                // Damage, summons and respawns may have changed the live body
                // set since monster AI. Rebuild once before player movement.
                let mut player_bodies = RoomBodyIndex::new(room);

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

                    let selected_player = player_targets.get(sid).cloned();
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
                                let step = (speed.clamp(0.0, 30.0) * motion_seconds)
                                    .min((distance - range * 0.85).max(0.0));
                                if distance > 0.0 && step > 0.0 {
                                    let nx = p.x + (tx - p.x) / distance * step;
                                    let ny = p.y + (ty - p.y) / distance * step;
                                    let terrain = state.map_terrain.get(&room_map);
                                    let Some((nx, ny)) = terrain.map_or(Some((nx, ny)), |grid| {
                                        grid.steer_toward(
                                            (p.x, p.y), (tx, ty), step,
                                            PLAYER_BODY_RADIUS, range * 0.85,
                                        )
                                    }) else {
                                        continue;
                                    };
                                    let (ox, oy, aid) = (p.x, p.y, p.account_id);
                                    if player_bodies.move_player(sid, p, (nx, ny), terrain, |x, y| {
                                        x >= 0.0 && y >= 0.0 && x < map_width && y < map_height
                                            && (!crate::systems::social_economy::guild_siege::is_map(&room_map)
                                                || crate::systems::social_economy::guild_siege::allow_move_from(
                                                    db,&room_map,room_instance.as_deref().unwrap_or(""),
                                                    aid,ox,oy,x,y,now_ms,
                                                ))
                                    }) {
                                        patch_player_position(&mut patched_players, sid, p);
                                    }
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
                                let speed = combat_characters
                                    .get(&p.account_id)
                                    .map(|ch| number(&ch["stats"], "speed"))
                                    .unwrap_or(4.6)
                                    * (1.0
                                        + combat_effects::modifier(
                                            &state, &p.effects, "speedPct", now_ms,
                                        ))
                                    .max(0.0);
                                let step = (speed.clamp(0.0, 30.0) * motion_seconds).min(dist - 1.45);
                                if step > 0.01 {
                                    let dx = (mx - p.x) / dist;
                                    let dy = (my - p.y) / dist;
                                    let nx = p.x + dx * step;
                                    let ny = p.y + dy * step;
                                    let terrain = state.map_terrain.get(&room_map);
                                    let Some((nx, ny)) = terrain.map_or(Some((nx, ny)), |grid| {
                                        grid.steer_toward(
                                            (p.x, p.y), (mx, my), step,
                                            PLAYER_BODY_RADIUS, 1.45,
                                        )
                                    }) else {
                                        continue;
                                    };
                                    let (ox, oy, aid) = (p.x, p.y, p.account_id);
                                    if player_bodies.move_player(sid, p, (nx, ny), terrain, |x, y| {
                                        x >= 0.0 && y >= 0.0 && x < map_width && y < map_height
                                            && (!crate::systems::social_economy::guild_siege::is_map(&room_map)
                                                || crate::systems::social_economy::guild_siege::allow_move_from(
                                                    db,&room_map,room_instance.as_deref().unwrap_or(""),
                                                    aid,ox,oy,x,y,now_ms,
                                                ))
                                    }) {
                                        patch_player_position(&mut patched_players, sid, p);
                                    }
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

                tick_fast_world_progression(&state, room, db, now_ms, cfg.combat.pvp_enabled);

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
                        if let Some(patch) =
                            crate::systems::companion_home::sword_runtime::tick(
                                &state, ch, p, now_ms,
                            )
                        {
                            patched_players.insert(p.session_id.clone(), patch);
                        }
                        let effects = combat_effects::serialize(&p.effects, now_ms);
                        ch["effects"] = json!(effects
                            .as_object()
                            .map(|o| o.values().cloned().collect::<Vec<_>>())
                            .unwrap_or_default());
                        if player_hp_syncs.contains(&p.account_id) {
                            send_room_msg(&p.tx, "me", json!({
                                "hp":p.hp,"mp":p.mp,"x":p.x,"y":p.y,
                                "effects":ch["effects"],"dongSinhAt":ch["dongSinhAt"],"now":now_ms
                            }));
                        }
                    }
                }
                crate::systems::hoang_lang_secret::checkpoint_room(&state, db, room, now_ms)?;
                crate::systems::vault::checkpoint_room(&state, db, room, now_ms)?;
                crate::systems::ui_spar::checkpoint_room(&state, db, room, now_ms)?;
                // Checkpoints can restore a fighter after auto movement.
                // Refresh the staged fields without turning an ordinary
                // coordinate update into another appearance snapshot.
                for (sid, patch) in &mut patched_players {
                    if let (Some(player), Some(patch)) =
                        (room.players.get(sid), patch.as_object_mut())
                    {
                        refresh_player_patch(player, patch);
                    }
                }
                crate::systems::partner_combat::mark_daily_near(db, room, &near_partners, now_ms);
                for kill in dot_kills {
                    let killer_account_id = kill.killer_account_id;
                    let credited = crate::systems::combat::credited_accounts(
                        &state, db, room, &kill.damage_contributors,
                    );
                    if let Some(reward) = crate::systems::combat::grant_dot_kill_with_room_credits_in_db(
                        &state, db, room, kill, &cfg, &credited,
                    )? {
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

                merge_motion_patches(room, &mut patched_players, &pending_motion);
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
                restore_motion_patches(&state, &room.room_id, pending_motion);
                tracing::error!(%error, "Could not commit authoritative world tick");
                return;
            }
            for (account_id, sid) in removed_sessions {
                state.session_devices.remove(&sid);
                state
                    .active_sessions
                    .remove_if(&account_id, |_, active| active == &sid);
            }
        }

        crate::systems::arena::tick(&state, &room_arc, now_ms).await;
        if progression_due {
            crate::systems::social_economy::tournament::tick(&state, &room_arc, now_ms).await;
            crate::systems::mentor_progression::publish(&state, &room_arc).await;
        }
        crate::systems::social_economy::tick_activities(&state, &room_arc, now_ms).await;

        if progression_due {
            let mut room = room_arc.write().await;
            let result = commit_room_change(&state, &mut room, |db, room| {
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
                        let seen_at = ch["lastSeen"].as_i64().unwrap_or(0);
                        if now_ms.saturating_sub(seen_at) >= 60_000 || seen_at > now_ms {
                            ch["lastSeen"] = json!(now_ms);
                        }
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
            execute_repeated_skill_cast(
                &state,
                &room_arc,
                &sid,
                acc_id,
                &p_tx,
                &skill_id,
                target_mid,
                is_auto,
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
                let partner_bonuses =
                    crate::systems::partner_combat::tick_dual_cultivation(&state, db, room, now_ms);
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
                            * (1.0
                                + garden_bonuses.get(&acc_id).copied().unwrap_or(0.0)
                                + partner_bonuses.get(&acc_id).copied().unwrap_or(0.0)))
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
