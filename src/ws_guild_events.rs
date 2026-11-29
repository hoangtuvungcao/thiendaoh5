//! Shared room identity and authoritative guards for guild activities.
//!
//! An event's instance is part of its address. In particular, a territory ID
//! or a guild ID must never fall through to the public map room merely because
//! it does not use the older `w` activity prefix.
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::systems::{guild_contest, social_economy::guild_siege, war};
use crate::ws::{broadcast_room_packet, reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

pub(crate) fn is_event_map(map: &str) -> bool {
    matches!(
        map,
        "tongMonDia"
            | "tienMinhDai"
            | "phongThanCoDia"
            | "siegeCamp"
            | "siegeTown"
            | "siegeCity"
            | "chienTruong"
    )
}

/// This is address classification only. Admission is separately checked against
/// the durable guild, round and participant records by `valid_instance`.
pub(crate) fn private_instance(map: &str, instance: &str) -> bool {
    is_event_map(map)
        && !instance.is_empty()
        && instance.len() <= 160
        && instance.bytes().all(|b| {
            b.is_ascii_alphanumeric()
                || matches!(b, b'-' | b'_' | b':')
                || (war::is_map(map) && b == b'.')
        })
}

/// Preserve the complete instance when a guild/round ID contains underscores.
pub(crate) fn room_instance(room: &MapRoom) -> Option<&str> {
    let suffix = room
        .room_id
        .strip_prefix("room_")?
        .strip_prefix(room.map_id.as_str())?
        .strip_prefix('_')?;
    let (instance, line) = suffix.rsplit_once('_')?;
    (line == "1" && room.line == 1 && private_instance(&room.map_id, instance)).then_some(instance)
}

/// `None` leaves ordinary-map admission with the original resolver.
pub(crate) fn valid_instance(
    state: &AppState,
    db: &PersistentDb,
    ch: &Value,
    map: &str,
    instance: &str,
    now: i64,
) -> Option<bool> {
    if !is_event_map(map) {
        return None;
    }
    Some(
        private_instance(map, instance)
            && if map == "tongMonDia" {
                crate::systems::social_economy::valid_quiz_courtyard(db, ch, instance)
            } else if guild_contest::is_contest_map(map) {
                guild_contest::valid_instance(db, ch, map, instance, now)
            } else if war::is_map(map) {
                war::valid_instance(db, ch, map, instance, now)
            } else {
                guild_siege::valid_instance(state, db, ch, map, instance, now)
            },
    )
}

/// Revalidate durable admission before a reconnect chooses its physical room.
/// Expired rounds settle first, including rounds that ended during a restart.
pub(crate) fn prepare_join(
    state: &AppState,
    db: &mut PersistentDb,
    account: u64,
    now: i64,
) -> Result<()> {
    guild_contest::expire(state, db, now)?;
    guild_contest::resume(state, db, account, now)?;
    war::expire(state, db, now)?;
    war::resume(state, db, account, now)?;
    crate::systems::hoang_lang_secret::resume(state, db, account, now)?;
    let Some(ch) = db.characters.get(&account) else {
        return Ok(());
    };
    let map = ch["map"].as_str().unwrap_or("").to_owned();
    if guild_siege::is_map(&map) {
        // This advances declarations/end settlement before testing the saved
        // entitlement; an expired battle cannot remain a reconnect portal.
        guild_siege::transaction(state, db, account, "siegeInfo", &json!({}), now)?;
        let ch = &db.characters[&account];
        if !guild_siege::valid_instance(
            state,
            db,
            ch,
            &map,
            ch["instance"].as_str().unwrap_or(""),
            now,
        ) {
            guild_siege::leave(state, db, account, now)?;
        }
    }
    Ok(())
}

fn live_player<'a>(
    state: &AppState,
    db: &PersistentDb,
    room: &'a MapRoom,
    account: u64,
) -> Option<&'a PlayerRoomEntity> {
    if account == 0 {
        return None;
    }
    let session = state.active_sessions.get(&account)?;
    let player = room.players.get(session.value())?;
    let ch = db.characters.get(&account)?;
    let instance = crate::ws::room_garden_instance(room)?;
    (player.account_id == account
        && player.session_id == *session.value()
        && !player.tx.is_closed()
        && ch["map"].as_str() == Some(room.map_id.as_str())
        && ch["instance"].as_str() == Some(instance))
    .then_some(player)
}

fn available(player: &PlayerRoomEntity) -> bool {
    player.hp > 0
        && player.dead_at == 0
        && !matches!(
            player.action.as_str(),
            "dead" | "breakthrough" | "tribulation"
        )
}

/// An event decides its own hostility; a false admission never falls through
/// to ordinary PK flags. The court is always protected.
pub(crate) fn event_player_attack(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    attacker: u64,
    target: u64,
    now: i64,
) -> Option<bool> {
    if let Some(allowed) = crate::systems::ui_spar::can_attack(db, room, attacker, target, now) {
        return Some(
            allowed
                && [attacker, target].into_iter().all(|aid| {
                    state.active_sessions.get(&aid).is_some_and(|sid| {
                        room.players.get(sid.value()).is_some_and(|p| {
                            p.account_id == aid && p.session_id == *sid.value() && available(p)
                        })
                    })
                }),
        );
    }
    if db
        .characters
        .get(&target)
        .is_some_and(|ch| crate::systems::hoang_lang_secret::protected(ch, now))
    {
        return Some(false);
    }
    if let Some(allowed) = crate::systems::social_economy::tournament::can_attack(
        db, room, attacker, target, now,
    ) {
        return Some(allowed);
    }
    if let Some(allowed) =
        crate::systems::tong_van::allow_player_damage(state, db, room, attacker, target, now)
    {
        return Some(allowed);
    }
    if !is_event_map(&room.map_id) {
        return None;
    }
    let actor = live_player(state, db, room, attacker);
    let victim = live_player(state, db, room, target);
    let live = attacker != target && actor.is_some_and(available) && victim.is_some_and(available);
    Some(
        live && if guild_contest::is_contest_map(&room.map_id) {
            guild_contest::allow_player_damage(db, room, attacker, target, now)
        } else if guild_siege::is_map(&room.map_id) {
            guild_siege::allow_player_damage(db, room, attacker, target, now)
        } else if war::is_map(&room.map_id) {
            war::allow_player_damage(db, room, attacker, target, now)
        } else {
            false
        },
    )
}

/// Spawn protection and a closed event window do not turn a hostile guild
/// into a healing ally. Support uses durable social identity, separately from
/// whether an offensive hit is currently permitted.
pub(crate) fn event_can_support(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    actor: u64,
    target: u64,
    now: i64,
) -> Option<bool> {
    if let Some(allowed) = crate::systems::social_economy::tournament::can_support(room, actor, target) {
        return Some(allowed
            && live_player(state, db, room, actor).is_some_and(available)
            && live_player(state, db, room, target).is_some_and(available));
    }
    if let Some(allowed) =
        crate::systems::tong_van::can_support(state, db, room, actor, target, now)
    {
        return Some(allowed);
    }
    if !is_event_map(&room.map_id) {
        return None;
    }
    if war::is_map(&room.map_id) {
        return Some(
            live_player(state, db, room, actor).is_some_and(available)
                && live_player(state, db, room, target).is_some_and(available)
                && war::can_support(db, room, actor, target, now),
        );
    }
    let (Some(a), Some(b)) = (db.characters.get(&actor), db.characters.get(&target)) else {
        return Some(false);
    };
    let Some(instance) = room_instance(room) else {
        return Some(false);
    };
    let admitted = [a, b]
        .iter()
        .all(|ch| valid_instance(state, db, ch, &room.map_id, instance, now) == Some(true));
    let live = live_player(state, db, room, actor).is_some_and(available)
        && live_player(state, db, room, target).is_some_and(available);
    let same = |key: &str| {
        a[key]
            .as_str()
            .is_some_and(|id| !id.is_empty() && b[key].as_str() == Some(id))
            || a[key]["id"]
                .as_str()
                .is_some_and(|id| !id.is_empty() && b[key]["id"].as_str() == Some(id))
    };
    Some(
        admitted
            && live
            && (actor == target
                || same("guild")
                || same("party")
                || same("team")
                || same("teamId")),
    )
}

/// Event kills use only their own ledger and never open a soul-capture or
/// ordinary bounty transaction. The caller has already applied the real hit.
pub(crate) fn record_pvp_kill(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
) -> bool {
    match crate::systems::tong_van::record_pvp_kill(db, room, killer, victim, now) {
        Ok(true) => return true,
        Ok(false) => {}
        Err(error) => {
            tracing::warn!("Cannot record Tông Vận PvP: {error}");
            return true;
        }
    }
    if !is_event_map(&room.map_id) {
        return false;
    }
    let current = live_player(state, db, room, killer).is_some()
        && live_player(state, db, room, victim).is_some();
    if current && guild_contest::is_contest_map(&room.map_id) {
        if let Err(error) = guild_contest::record_pvp(state, db, killer, victim, now) {
            tracing::warn!("Cannot record contest PvP: {error}");
        }
    } else if current && guild_siege::is_map(&room.map_id) {
        guild_siege::record_pvp_kill(db, room, killer, victim, now);
    } else if current && war::is_map(&room.map_id) {
        if let Err(error) = war::record_pvp_kill(state, db, room, killer, victim, now) {
            tracing::warn!("Cannot record Chiến Trường PvP: {error}");
        }
    }
    true
}

/// Receipts use actual HP lost after mitigation; zero/overkill never score.
pub(crate) fn record_player_damage(
    db: &mut PersistentDb,
    room: &MapRoom,
    attacker: u64,
    victim: u64,
    applied: i64,
    now: i64,
) -> Result<()> {
    if applied > 0 && war::is_map(&room.map_id) {
        war::record_player_damage(db, room, attacker, victim, applied, now)?;
    }
    Ok(())
}

pub(crate) fn allow_monster_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    account: u64,
    monster: &str,
    now: i64,
) -> bool {
    if let Some(allowed) =
        crate::systems::tong_van::allow_monster_damage(state, db, room, account, monster, now)
    {
        return allowed;
    }
    if let Some(allowed) =
        crate::systems::tide::allow_monster_damage(state, db, room, account, monster, now)
    {
        return allowed;
    }
    if let Some(allowed) =
        crate::systems::treasure_hunt::allow_monster_damage(state, db, room, account, monster, now)
    {
        return allowed;
    }
    if let Some(allowed) =
        crate::systems::world_boss::allow_monster_damage(state, db, room, account, monster, now)
    {
        return allowed;
    }
    if let Some(allowed) = crate::systems::hoang_lang_secret::allow_monster_damage(
        state, db, room, account, monster, now,
    ) {
        return allowed;
    }
    if !is_event_map(&room.map_id) {
        return true;
    }
    if !live_player(state, db, room, account).is_some_and(available) {
        return false;
    }
    let Some(ch) = db.characters.get(&account) else {
        return false;
    };
    let Some(instance) = room_instance(room) else {
        return false;
    };
    if guild_contest::is_contest_map(&room.map_id) {
        guild_contest::valid_instance(db, ch, &room.map_id, instance, now)
    } else if guild_siege::is_map(&room.map_id) {
        guild_siege::allow_monster_damage(db, room, account, monster, now)
    } else if war::is_map(&room.map_id) {
        war::allow_monster_damage(db, room, account, monster, now)
    } else {
        false
    }
}

pub(crate) fn record_monster_damage(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    account: u64,
    monster: &str,
    applied: i64,
    now: i64,
) -> Result<()> {
    if guild_siege::is_map(&room.map_id) && applied > 0 {
        guild_siege::record_structure_damage(state, db, room, account, monster, applied, now)?;
    }
    Ok(())
}

pub(crate) fn respawn_position(
    db: &PersistentDb,
    room: &MapRoom,
    account: u64,
    now: i64,
) -> Option<(f64, f64)> {
    war::respawn_position(db, room, account, now)
        .or_else(|| guild_siege::respawn_position(db, room, account, now))
}

/// The existing social handlers have no room parameter. Keep the event
/// transaction here so its real session and coordinates stay locked through
/// persistence, and publish travel only after its admission has committed.
#[allow(clippy::too_many_arguments)]
pub(crate) async fn handle_message(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    handle_message_at(
        state,
        room_arc,
        session,
        account,
        tx,
        msg,
        data,
        chrono::Utc::now().timestamp_millis(),
    )
    .await
}

#[allow(clippy::too_many_arguments)]
async fn handle_message_at(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
    now: i64,
) -> bool {
    handle_message_inner(state, room_arc, session, account, tx, msg, data, now, None).await
}

/// Automatic signup uses the ordinary admission, transaction and travel path.
/// Its option is internal and never read from client-supplied data.
pub(crate) async fn automatic_war_join(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    now: i64,
    start: i64,
) {
    handle_message_inner(
        state,
        room_arc,
        session,
        account,
        tx,
        "warJoin",
        &json!({}),
        now,
        Some(start),
    )
    .await;
}

#[allow(clippy::too_many_arguments)]
async fn handle_message_inner(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
    now: i64,
    automatic_start: Option<i64>,
) -> bool {
    if guild_siege::handles(msg) {
        return guild_siege::handle(state, room_arc, account, tx, msg, data).await;
    }
    let leaving = msg == "activityLeave" && {
        let room = room_arc.read().await;
        guild_contest::is_contest_map(&room.map_id)
            || guild_siege::is_map(&room.map_id)
            || war::is_map(&room.map_id)
    };
    if !guild_contest::handles(msg) && !war::handles(msg) && !leaving {
        return false;
    }
    let mut room = room_arc.write().await;
    let Some(actor) = room
        .players
        .get(session)
        .filter(|p| {
            p.account_id == account
                && p.tx.same_channel(tx)
                && !tx.is_closed()
                && state
                    .active_sessions
                    .get(&account)
                    .is_some_and(|sid| sid.value() == session)
        })
        .cloned()
    else {
        reject_action(tx, "Phiên chơi đã thay đổi.");
        return true;
    };
    if matches!(msg, "contestJoin" | "warJoin") && !available(&actor) {
        reject_action(tx, "Đang bận hoặc tử trận, chưa thể vào hoạt động.");
        return true;
    }
    if msg == "warJoin" && automatic_start.is_none() && !war::is_map(&room.map_id) {
        let near = data["npc"] == "chienSu"
            && state
                .maps
                .get(&room.map_id)
                .and_then(|map| map["npcs"].as_array())
                .is_some_and(|npcs| {
                    npcs.iter().any(|npc| {
                        npc["id"] == "chienSu"
                            && npc["x"]
                                .as_f64()
                                .zip(npc["y"].as_f64())
                                .is_some_and(|(x, y)| (actor.x - x).hypot(actor.y - y) <= 5.0)
                    })
                });
        if !near {
            reject_action(tx, "Hãy đến gần Chiến Sứ để báo danh.");
            return true;
        }
    }
    let war_command = war::handles(msg) || (leaving && war::is_map(&room.map_id));
    let result = state
        .mutate_persisted_finalized(
            |db| {
                let ch = db
                    .characters
                    .get(&account)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(
                    crate::ws::character_matches_room(ch, &room),
                    "Nhân vật đã chuyển bản đồ."
                );
                if let Some(start) = automatic_start {
                    ensure!(
                        msg == "warJoin"
                            && crate::systems::ui_actions::automatic_war_intent(ch, now)
                                == Some(start)
                            && ch["instance"].as_str().is_none_or(str::is_empty),
                        "Không còn đủ điều kiện tự động báo danh."
                    );
                }
                guild_contest::expire(state, db, now)?;
                war::expire(state, db, now)?;
                let packet = if war_command {
                    war::transaction(
                        state,
                        db,
                        account,
                        if leaving { "warLeave" } else { msg },
                        data,
                        now,
                    )?
                } else if leaving {
                    if guild_contest::is_contest_map(&room.map_id) {
                        guild_contest::leave(state, db, account, now)?;
                    } else {
                        guild_siege::leave(state, db, account, now)?;
                    }
                    Value::Null
                } else {
                    guild_contest::action(state, db, account, msg, data, now)?
                };
                if let Some(start) = automatic_start {
                    db.characters.get_mut(&account).unwrap()["svWarAutoStart"] = json!(start);
                }
                let ch = &db.characters[&account];
                let travel = !crate::ws::character_matches_room(ch, &room);
                Ok(json!({"contest":packet,"travel":travel,"me":Value::Null}))
            },
            |db, out| {
                out["me"] = db.characters.get(&account).cloned().unwrap_or(Value::Null);
                if war_command {
                    if let Ok(view) = war::view(state, db, account, now) {
                        out["contest"] = view;
                    }
                } else if !leaving {
                    if let Some(id) = data["id"].as_str() {
                        if let Ok(view) = guild_contest::view(state, db, account, id, now) {
                            out["contest"] = view;
                        }
                    }
                }
            },
        )
        .await;
    match result {
        Err(error) => reject_action(tx, &error.to_string()),
        Ok(out) => {
            send_room_msg(tx, "me", out["me"].clone());
            if !out["contest"].is_null() {
                send_room_msg(
                    tx,
                    if war_command { "war" } else { "contest" },
                    out["contest"].clone(),
                );
            }
            if out["travel"] == true {
                room.players.remove(session);
                broadcast_room_packet(&room, &json!({"_op":"patch","removedPlayers":[session]}));
                let ch = &out["me"];
                send_room_msg(
                    tx,
                    "travel",
                    json!({"map":ch["map"],"instance":ch["instance"],
                    "line":ch["line"].as_u64().filter(|n|*n>0).unwrap_or(1),"x":ch["x"],"y":ch["y"]}),
                );
            }
        }
    }
    true
}

/// Call before ordinary monster/player combat. Room mutations and event
/// receipts share the existing buffered persistence boundary.
pub(crate) async fn tick(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) {
    let mut room = room_arc.write().await;
    if !is_event_map(&room.map_id) || room.map_id == "tongMonDia" {
        return;
    }
    let last = room
        .zones
        .get("guild:runtimeTick")
        .and_then(|v| v["at"].as_i64())
        .unwrap_or(0);
    if now >= last && now.saturating_sub(last) < 1000 {
        return;
    }
    let result = crate::ws::commit_room_change(state, &mut room, |db, pending| {
        let previous_monsters: Vec<_> = pending.monsters.keys().cloned().collect();
        guild_contest::expire(state, db, now)?;
        war::expire(state, db, now)?;
        if guild_contest::is_contest_map(&pending.map_id) {
            guild_contest::sync_room(state, db, pending, now)?;
        } else if war::is_map(&pending.map_id) {
            war::sync_room(state, db, pending, now)?;
        } else if let Some(territory) = room_instance(pending).map(str::to_owned) {
            guild_siege::tick(state, db, pending, &territory, now)?;
        }
        let players: Vec<_> = pending.players.iter().map(|(sid,p)|(sid.clone(),p.account_id)).collect();
        let mut removed = Vec::new();
        for (sid, account) in players {
            prepare_join(state, db, account, now)?;
            let Some(ch) = db.characters.get(&account) else { continue; };
            let Some(player) = pending.players.get(&sid) else { continue; };
            if !crate::ws::character_matches_room(ch, pending) {
                send_room_msg(&player.tx,"me",ch.clone());
                send_room_msg(&player.tx,"travel",json!({"map":ch["map"],"instance":ch["instance"],"line":ch["line"].as_u64().filter(|n|*n>0).unwrap_or(1)}));
                removed.push(sid);
            } else if guild_contest::is_contest_map(&pending.map_id) {
                let id = if pending.map_id == "tienMinhDai" {"tienMinh"} else {"thanTuong"};
                send_room_msg(&player.tx,"contest",guild_contest::view(state,db,account,id,now)?);
            } else if war::is_map(&pending.map_id) {
                send_room_msg(&player.tx,"war",war::view(state,db,account,now)?);
            } else {
                send_room_msg(&player.tx,"siege",guild_siege::info(db,account,now));
                send_room_msg(&player.tx,"siegeHold",guild_siege::hold(db));
            }
        }
        for sid in &removed { pending.players.remove(sid); }
        for player in pending.players.values_mut() {
            player.war_side = db.characters.get(&player.account_id)
                .and_then(|ch| war::side_number(db, ch));
            player.war_rank = db.characters.get(&player.account_id)
                .and_then(|ch| war::rank_number(db, ch));
        }
        let monsters: serde_json::Map<_,_> = pending.monsters.iter()
            .map(|(id,m)|(id.clone(),crate::ws::serialize_monster(m))).collect();
        let removed_monsters: Vec<_> = previous_monsters.into_iter()
            .filter(|id|!pending.monsters.contains_key(id)).collect();
        let players: serde_json::Map<_,_> = pending.players.iter()
            .map(|(id,p)|(id.clone(),crate::ws::serialize_player_entity(p))).collect();
        broadcast_room_packet(pending,&json!({"_op":"patch","players":players,"monsters":monsters,
            "removedPlayers":removed,"removedMonsters":removed_monsters}));
        pending.zones.insert("guild:runtimeTick".into(),json!({"at":now}));
        Ok(())
    }).await;
    if let Err(error) = result {
        tracing::warn!("Cannot tick guild event room: {error}");
    }
}

#[cfg(test)]
#[path = "ws_auto_war_tests.rs"]
mod auto_war_tests;

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;
    use serde_json::json;
    use std::collections::HashMap;
    use tokio::sync::mpsc;

    fn room(map: &str, instance: &str) -> MapRoom {
        MapRoom {
            room_id: format!("room_{map}_{instance}_1"),
            map_id: map.into(),
            line: 1,
            players: HashMap::new(),
            monsters: HashMap::new(),
            zones: HashMap::new(),
            next_short_n: 1,
            skill_pulses: vec![],
            arena: None,
        }
    }

    #[test]
    fn guild_and_contest_addresses_keep_the_full_private_instance() {
        for (map, instance) in [
            ("tongMonDia", "guild_uuid_12"),
            ("tienMinhDai", "contest:123:t1"),
            ("phongThanCoDia", "contest-123-all"),
            ("siegeCamp", "thanhLong"),
            ("siegeTown", "thanhKhau"),
            ("siegeCity", "toLong"),
            ("chienTruong", "b0.1"),
        ] {
            assert_eq!(room_instance(&room(map, instance)), Some(instance));
        }
        assert_eq!(room_instance(&room("vanKhe", "thanhLong")), None);
        assert!(!private_instance("tongMonDia", ""));
        assert!(!private_instance("tongMonDia", "guild/../../public"));
        let mut malformed = room("tongMonDia", "guild_uuid_12");
        malformed.line = 2;
        assert_eq!(room_instance(&malformed), None);
    }

    #[test]
    fn live_actor_requires_current_session_and_exact_private_room() {
        let state = test_support::state();
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut player = test_support::player(1, tx);
        player.session_id = "current".into();
        let mut room = room("tongMonDia", "guild_1");
        room.players.insert("current".into(), player);
        let mut db = PersistentDb::default();
        db.characters
            .insert(1, json!({"map":"tongMonDia","instance":"guild_1"}));
        assert!(live_player(&state, &db, &room, 1).is_none());
        state.active_sessions.insert(1, "current".into());
        assert!(available(live_player(&state, &db, &room, 1).unwrap()));
        db.characters.get_mut(&1).unwrap()["instance"] = json!("guild_2");
        assert!(live_player(&state, &db, &room, 1).is_none());
        db.characters.get_mut(&1).unwrap()["instance"] = json!("guild_1");
        state.active_sessions.insert(1, "replacement".into());
        assert!(live_player(&state, &db, &room, 1).is_none());
    }

    #[tokio::test]
    async fn war_wire_admission_uses_npc_private_side_and_commit_before_travel() {
        let state = test_support::state();
        let start = chrono::DateTime::parse_from_rfc3339("2026-11-29T15:00:00+07:00")
            .unwrap()
            .timestamp_millis();
        let now = start - 60_000;
        let (map, x, y) = state
            .maps
            .iter()
            .find_map(|(id, map)| {
                map["npcs"].as_array()?.iter().find_map(|npc| {
                    (npc["id"] == "chienSu").then(|| {
                        (
                            id.clone(),
                            npc["x"].as_f64().unwrap(),
                            npc["y"].as_f64().unwrap(),
                        )
                    })
                })
            })
            .expect("public Chiến Sứ placement");
        let source = state.get_or_create_room(&map, 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        let mut ch = state
            .build_new_character(1, "RuntimeWar", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(7);
        ch["map"] = json!(map);
        ch["instance"] = json!("");
        ch["hp"] = json!(500);
        ch["x"] = json!(x);
        ch["y"] = json!(y);
        state.db.write().await.characters.insert(1, ch);
        let mut player = test_support::player(1, tx.clone());
        player.x = x;
        player.y = y;
        state.active_sessions.insert(1, "test".into());
        source
            .write()
            .await
            .players
            .insert("test".into(), player.clone());
        state.save_db().await.unwrap();
        let before = state.db.read().await.clone();
        assert!(
            handle_message_at(
                &state,
                &source,
                "test",
                1,
                &tx,
                "warJoin",
                &json!({"npc":"forged","side":2,"points":999999}),
                now
            )
            .await
        );
        assert_eq!(*state.db.read().await, before);
        while rx.try_recv().is_ok() {}
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(
            handle_message_at(
                &state,
                &source,
                "test",
                1,
                &tx,
                "warJoin",
                &json!({"npc":"chienSu"}),
                now
            )
            .await
        );
        assert_eq!(*state.db.read().await, before);
        assert!(source.read().await.players.contains_key("test"));
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "travel");
        }
        std::fs::remove_dir(&blocked).unwrap();
        assert!(
            handle_message_at(
                &state,
                &source,
                "test",
                1,
                &tx,
                "warJoin",
                &json!({"npc":"chienSu","side":2,"points":999999}),
                now
            )
            .await
        );
        let joined = state.db.read().await.characters[&1].clone();
        let instance = joined["instance"].as_str().unwrap();
        assert_eq!(joined["map"], "chienTruong");
        assert!(private_instance("chienTruong", instance));
        assert!(!source.read().await.players.contains_key("test"));
        let mut saw_travel = false;
        let mut saw_war = false;
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            saw_travel |= packet["type"] == "travel";
            saw_war |= packet["type"] == "war";
        }
        assert!(saw_travel && saw_war);
        let destination = crate::ws::get_character_room(&state, "chienTruong", 1, instance).await;
        let other = crate::ws::get_character_room(&state, "chienTruong", 1, "b0.999").await;
        assert!(!Arc::ptr_eq(&destination, &other));
        player.x = joined["x"].as_f64().unwrap();
        player.y = joined["y"].as_f64().unwrap();
        destination
            .write()
            .await
            .players
            .insert("test".into(), player);
        {
            let mut db = state.db.write().await;
            *db = serde_json::from_slice(&serde_json::to_vec(&*db).unwrap()).unwrap();
            prepare_join(&state, &mut db, 1, now + 1).unwrap();
            assert_eq!(
                valid_instance(
                    &state,
                    &db,
                    &db.characters[&1],
                    "chienTruong",
                    instance,
                    now + 1
                ),
                Some(true)
            );
        }
        std::fs::create_dir(&blocked).unwrap();
        tick(&state, &destination, start + 1).await;
        assert!(destination.read().await.monsters.is_empty());
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(&blocked).unwrap();
        tick(&state, &destination, start + 1).await;
        {
            let room = destination.read().await;
            assert!(!room.monsters.is_empty());
            let db = state.db.read().await;
            let expected = war::side_number(&db, &db.characters[&1]);
            assert!(expected.is_some());
            assert_eq!(
                crate::ws::serialize_player_entity(&room.players["test"])["side"],
                json!(expected)
            );
            assert_eq!(
                crate::ws::serialize_player_entity(&room.players["test"])["ws"],
                json!(expected.unwrap()),
                "the shipped hostility and faction-color consumer reads ws"
            );
        }
        while rx.try_recv().is_ok() {}
        tick(&state, &destination, start + 1_200_001).await;
        assert!(destination.read().await.players.is_empty());
        assert_eq!(state.db.read().await.characters[&1]["map"], map);
        assert_eq!(state.db.read().await.characters[&1]["instance"], "");
        assert!(rx.try_recv().is_ok());
    }

    #[tokio::test]
    async fn contest_admission_tick_exit_and_reconnect_share_durable_private_identity() {
        let state = test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
            .unwrap()
            .timestamp_millis();
        let (tx, mut rx) = mpsc::unbounded_channel();
        let source = state.get_or_create_room("vanKhe", 1).await;
        let mut ch = state
            .build_new_character(1, "RuntimeContest", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(3);
        ch["guild"] = json!("runtime_guild");
        ch["map"] = json!("vanKhe");
        ch["instance"] = json!("");
        ch["hp"] = json!(500);
        {
            let mut db = state.db.write().await;
            db.characters.insert(1, ch);
            db.guilds = vec![json!({"id":"runtime_guild","name":"Runtime Guild","exp":0,
                "members":[{"aid":1,"since":now-172800000,"contribution":0,"total":0}]})];
        }
        let mut player = test_support::player(1, tx.clone());
        player.session_id = "runtime_current".into();
        state.active_sessions.insert(1, player.session_id.clone());
        source
            .write()
            .await
            .players
            .insert(player.session_id.clone(), player.clone());
        state.save_db().await.unwrap();
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(
            handle_message_at(
                &state,
                &source,
                "runtime_current",
                1,
                &tx,
                "contestJoin",
                &json!({"id":"tienMinh"}),
                now
            )
            .await
        );
        assert_eq!(*state.db.read().await, before);
        assert!(source.read().await.players.contains_key("runtime_current"));
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "travel");
        }
        std::fs::remove_dir(&blocked).unwrap();
        assert!(
            handle_message_at(
                &state,
                &source,
                "runtime_current",
                1,
                &tx,
                "contestJoin",
                &json!({"id":"tienMinh"}),
                now
            )
            .await
        );
        let joined = state.db.read().await.characters[&1].clone();
        assert_eq!(joined["map"], "tienMinhDai");
        assert_eq!(joined["instance"], "t1");
        assert!(!source.read().await.players.contains_key("runtime_current"));
        let mut travel = false;
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            if packet["type"] == "me" {
                assert_eq!(packet["data"], joined);
            }
            if packet["type"] == "travel" {
                travel = true;
                assert_eq!(packet["data"]["instance"], "t1");
            }
        }
        assert!(travel);
        let destination = crate::ws::get_character_room(&state, "tienMinhDai", 1, "t1").await;
        let other = crate::ws::get_character_room(&state, "tienMinhDai", 1, "t2").await;
        assert!(!Arc::ptr_eq(&destination, &other));
        destination
            .write()
            .await
            .players
            .insert("runtime_current".into(), player);
        {
            let mut db = state.db.write().await;
            let serialized = serde_json::to_string(&*db).unwrap();
            *db = serde_json::from_str(&serialized).unwrap();
            prepare_join(&state, &mut db, 1, now + 1).unwrap();
            assert_eq!(db.characters[&1]["instance"], "t1");
            assert_eq!(
                valid_instance(
                    &state,
                    &db,
                    &db.characters[&1],
                    "tienMinhDai",
                    "t1",
                    now + 1
                ),
                Some(true)
            );
        }
        std::fs::create_dir(&blocked).unwrap();
        tick(&state, &destination, now + 2).await;
        assert!(
            destination.read().await.monsters.is_empty(),
            "failed persistence cannot leak a spawned boss"
        );
        assert!(
            rx.try_recv().is_err(),
            "failed tick cannot publish event state"
        );
        std::fs::remove_dir(&blocked).unwrap();
        tick(&state, &destination, now + 2).await;
        assert!(destination
            .read()
            .await
            .monsters
            .contains_key("minhChuLangTieu"));
        while rx.try_recv().is_ok() {}
        assert!(
            handle_message_at(
                &state,
                &destination,
                "runtime_current",
                1,
                &tx,
                "activityLeave",
                &json!({}),
                now + 3
            )
            .await
        );
        let returned = &state.db.read().await.characters[&1];
        assert_eq!(returned["map"], "vanKhe");
        assert_eq!(returned["instance"], "");
        assert!(returned["_guildContest"].is_null());
        assert!(destination.read().await.players.is_empty());
    }
}
