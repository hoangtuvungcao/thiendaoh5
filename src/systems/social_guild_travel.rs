//! Public guild teleport: unlocked at 1.4M guild experience, five trips per
//! Vietnam day, unlimited with the purchased VIP row's freeTeleport benefit.
//! Room locks keep both sessions and the exact destination fixed until the
//! location/count commit succeeds; packets and room changes follow that commit.
use super::{current, online, truthy, Live, Sender};
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{
    broadcast_room_packet, character_matches_room, reject_action, send_room_msg,
    serialize_player_entity,
};
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};
use std::sync::Arc;

const UNLOCK_EXP: i64 = 1_400_000;
const DAILY_TRIPS: u64 = 5;

fn public_room<'a>(state: &'a AppState, key: &str, room: &MapRoom) -> Result<&'a Value> {
    let map = state
        .maps
        .get(&room.map_id)
        .ok_or_else(|| anyhow!("Bản đồ không hợp lệ."))?;
    ensure!(
        room.line > 0
            && key == format!("{}:{}", room.map_id, room.line)
            && room.room_id == format!("room_{}_{}", room.map_id, room.line)
            && !truthy(&map["instanced"])
            && !truthy(&map["hidden"])
            && room.map_id != "chienTruong"
            && room.arena.is_none(),
        "Không thể dùng Truyền Tống Trận trong phụ bản hoặc chiến trường."
    );
    Ok(map)
}

fn live_player<'a>(
    state: &AppState,
    room: &'a MapRoom,
    who: u64,
    expected: &Live,
) -> Result<&'a PlayerRoomEntity> {
    let p = room
        .players
        .get(&expected.session)
        .ok_or_else(|| anyhow!("Đạo hữu đã chuyển bản đồ, hãy thử lại."))?;
    ensure!(
        p.account_id == who
            && p.session_id == expected.session
            && p.tx.same_channel(&expected.tx)
            && !p.tx.is_closed()
            && state
                .active_sessions
                .get(&who)
                .is_some_and(|sid| sid.value() == &expected.session),
        "Phiên chơi đã thay đổi, hãy thử lại."
    );
    Ok(p)
}

fn unlimited(state: &AppState, ch: &Value) -> bool {
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0).max(0);
    state.mechanics_raw["vipLevels"]
        .as_array()
        .and_then(|rows| {
            rows.iter()
                .filter_map(|row| {
                    let need = row["need"].as_i64()?;
                    (need >= 0 && paid >= need).then_some((need, row))
                })
                .max_by_key(|(need, _)| *need)
        })
        .is_some_and(|(_, row)| row["freeTeleport"] == true)
}

fn target_id(db: &PersistentDb, wanted: &str) -> Result<u64> {
    let mut matches = db
        .characters
        .iter()
        .filter(|(_, ch)| ch["name"].as_str() == Some(wanted));
    let id = *matches
        .next()
        .ok_or_else(|| anyhow!("Không tìm thấy đồng môn này."))?
        .0;
    ensure!(matches.next().is_none(), "Tên đồng môn không duy nhất.");
    Ok(id)
}

#[allow(clippy::too_many_arguments)]
fn change(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    other: u64,
    wanted: &str,
    actor: &Live,
    target: &Live,
    source: &MapRoom,
    destination: &MapRoom,
    now: i64,
) -> Result<Value> {
    ensure!(now > 0, "Thời gian máy chủ không hợp lệ.");
    ensure!(who != other, "Không thể truyền tống đến chính mình.");
    ensure!(target_id(db, wanted)? == other, "Đồng môn đã đổi tên.");
    ensure!(
        !db.accounts
            .values()
            .any(|a| (a.id == who || a.id == other) && a.banned),
        "Tài khoản đang bị khóa."
    );
    let source_player = live_player(state, source, who, actor)?;
    let target_player = live_player(state, destination, other, target)?;
    let ch = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let target_ch = db
        .characters
        .get(&other)
        .ok_or_else(|| anyhow!("Không tìm thấy đồng môn."))?;
    ensure!(
        character_matches_room(ch, source) && character_matches_room(target_ch, destination),
        "Đạo hữu đã chuyển bản đồ, hãy thử lại."
    );
    ensure!(
        source_player.hp > 0
            && source_player.dead_at == 0
            && !matches!(
                source_player.action.as_str(),
                "dead" | "breakthrough" | "tribulation"
            )
            && !truthy(&ch["trial"]),
        "Đang bận hoặc tử trận, chưa thể truyền tống."
    );
    public_room(state, &actor.room, source)?;
    let map = public_room(state, &target.room, destination)?;
    let guild_id = ch["guild"]
        .as_str()
        .filter(|id| !id.is_empty() && target_ch["guild"].as_str() == Some(*id))
        .ok_or_else(|| anyhow!("Chỉ truyền tống đến người cùng tông môn."))?;
    let mut guilds = db
        .guilds
        .iter()
        .filter(|guild| guild["id"].as_str() == Some(guild_id));
    let guild = guilds
        .next()
        .ok_or_else(|| anyhow!("Không tìm thấy tông môn."))?;
    ensure!(guilds.next().is_none(), "Tông môn không hợp lệ.");
    let members = guild["members"]
        .as_array()
        .ok_or_else(|| anyhow!("Danh sách đồng môn không hợp lệ."))?;
    ensure!(
        [who, other]
            .iter()
            .all(|aid| members.iter().any(|m| m["aid"].as_u64() == Some(*aid))),
        "Không còn là đồng môn trong cùng tông môn."
    );
    ensure!(
        guild["exp"].as_i64().unwrap_or(0) >= UNLOCK_EXP,
        "Tông môn chưa mở Truyền Tống Trận."
    );
    let day = crate::systems::social_economy::activity_day(now);
    let used = if ch["guildGoDay"]["day"] == day {
        ch["guildGoDay"]["n"].as_u64().unwrap_or(0)
    } else {
        0
    };
    ensure!(
        unlimited(state, ch) || used < DAILY_TRIPS,
        "Đã hết 5 lượt truyền tống hôm nay. Tiên Duyên 2 được không giới hạn."
    );
    let (x, y) = (target_player.x, target_player.y);
    let (w, h) = (
        map["w"].as_f64().unwrap_or(f64::NAN),
        map["h"].as_f64().unwrap_or(f64::NAN),
    );
    ensure!(
        w.is_finite()
            && h.is_finite()
            && w > 0.0
            && h > 0.0
            && x.is_finite()
            && y.is_finite()
            && x >= 0.0
            && y >= 0.0
            && x < w
            && y < h,
        "Vị trí đồng môn không hợp lệ, hãy thử lại."
    );
    let ch = db.characters.get_mut(&who).unwrap();
    ch["map"] = json!(destination.map_id);
    ch["instance"] = json!("");
    ch["line"] = json!(destination.line);
    ch["x"] = json!(x);
    ch["y"] = json!(y);
    ch["guildGoDay"] = json!({"day":day,"n":used.saturating_add(1)});
    // The finalizer supplies the complete canonical character after automatic
    // quest/event hooks; no pre-hook character is published to the client.
    Ok(Value::Null)
}

async fn execute(
    state: &Arc<AppState>,
    who: u64,
    tx: &Sender,
    data: &Value,
    now: i64,
) -> Result<()> {
    let wanted = data["name"]
        .as_str()
        .filter(|name| !name.is_empty())
        .ok_or_else(|| anyhow!("Tên đồng môn không hợp lệ."))?;
    let other = {
        let db = state.db.read().await;
        target_id(&db, wanted)?
    };
    ensure!(who != other, "Không thể truyền tống đến chính mình.");
    let live = online(state).await;
    let actor = current(state, &live, who)?;
    let target = current(state, &live, other)?;
    ensure!(
        actor.tx.same_channel(tx),
        "Phiên chơi đã thay đổi, hãy kết nối lại."
    );
    // Opposite trips cannot deadlock: every caller locks rooms in key order.
    let mut keys = vec![actor.room.clone(), target.room.clone()];
    keys.sort();
    keys.dedup();
    let mut rooms = Vec::with_capacity(keys.len());
    for key in &keys {
        let room = state
            .rooms
            .get(key)
            .map(|room| room.value().clone())
            .ok_or_else(|| anyhow!("Đạo hữu đã chuyển bản đồ, hãy thử lại."))?;
        rooms.push(room.write_owned().await);
    }
    let source = keys.iter().position(|key| *key == actor.room).unwrap();
    let destination = keys.iter().position(|key| *key == target.room).unwrap();
    let me = state
        .mutate_persisted_finalized(
            |db| {
                change(
                    state,
                    db,
                    who,
                    other,
                    wanted,
                    actor,
                    target,
                    &rooms[source],
                    &rooms[destination],
                    now,
                )
            },
            |db, me| *me = db.characters[&who].clone(),
        )
        .await?;
    // There are no await points after the durable commit. Keep the old socket
    // out of the source room when changing lines as well as changing maps.
    let map = me["map"].as_str().expect("committed map");
    let line = me["line"].as_u64().expect("committed line");
    let (x, y) = (
        me["x"].as_f64().expect("committed x"),
        me["y"].as_f64().expect("committed y"),
    );
    let same_room = actor.room == format!("{map}:{line}");
    let room = &mut rooms[source];
    if same_room {
        let p = room
            .players
            .get_mut(&actor.session)
            .expect("source room remained locked");
        p.x = x;
        p.y = y;
        p.last_move_at = now;
        p.movement_credit = 0.0;
        let patch = serialize_player_entity(p);
        broadcast_room_packet(
            room,
            &json!({"_op":"patch","players":{actor.session.clone():patch}}),
        );
    } else {
        room.players.remove(&actor.session);
        broadcast_room_packet(
            room,
            &json!({"_op":"patch","removedPlayers":[actor.session]}),
        );
    }
    send_room_msg(tx, "me", me.clone());
    send_room_msg(tx, "wallet", me["wallet"].clone());
    if same_room {
        send_room_msg(tx, "correct", json!({"x":x,"y":y,"teleport":true}));
    } else {
        send_room_msg(tx, "travel", json!({"map":map,"instance":"","line":line}));
    }
    Ok(())
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    who: u64,
    tx: &Sender,
    cmd: &str,
    data: &Value,
) -> bool {
    if cmd != "guildGo" {
        return false;
    }
    if let Err(error) = execute(state, who, tx, data, chrono::Utc::now().timestamp_millis()).await {
        reject_action(tx, &error.to_string());
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use tokio::sync::mpsc;

    struct Fixture {
        state: Arc<AppState>,
        tx: Sender,
        actor: mpsc::UnboundedReceiver<String>,
        target: mpsc::UnboundedReceiver<String>,
    }

    async fn fixture(same_room: bool) -> Fixture {
        let state = crate::state::test_support::state();
        let (tx, actor) = mpsc::unbounded_channel();
        let (target_tx, target) = mpsc::unbounded_channel();
        for (aid, name, line, player_tx) in [
            (1, "Alpha", 1, tx.clone()),
            (2, "Beta", if same_room { 1 } else { 2 }, target_tx),
        ] {
            let sid = format!("guild-session-{aid}");
            state.active_sessions.insert(aid, sid.clone());
            let mut ch = state.initial_char_template.clone();
            ch["name"] = json!(name);
            ch["map"] = json!("vanKhe");
            ch["instance"] = json!("");
            ch["line"] = json!(line);
            ch["guild"] = json!("guild-1");
            ch["x"] = json!(1.0);
            ch["y"] = json!(2.0);
            ch["trial"] = Value::Null;
            state.db.write().await.characters.insert(aid, ch);
            let mut p = crate::state::test_support::player(aid, player_tx);
            p.session_id = sid.clone();
            p.name = name.into();
            p.guild = "guild-1".into();
            if aid == 2 {
                p.x = 25.25;
                p.y = 21.75;
            }
            state
                .get_or_create_room("vanKhe", line)
                .await
                .write()
                .await
                .players
                .insert(sid, p);
        }
        state
            .db
            .write()
            .await
            .guilds
            .push(json!({"id":"guild-1","exp":UNLOCK_EXP,
            "members":[{"aid":1,"name":"Alpha"},{"aid":2,"name":"Beta"}]}));
        Fixture {
            state,
            tx,
            actor,
            target,
        }
    }

    fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
        let mut messages = vec![];
        while let Ok(s) = rx.try_recv() {
            messages.push(serde_json::from_str(&s).unwrap());
        }
        messages
    }

    const NOW: i64 = 1_795_846_800_000;

    #[tokio::test]
    async fn live_destination_line_and_coords_are_committed_and_old_socket_removed() {
        let mut f = fixture(false).await;
        execute(
            &f.state,
            1,
            &f.tx,
            &json!({"name":"Beta","map":"fake","line":9,"x":99,"y":99}),
            NOW,
        )
        .await
        .unwrap();
        let canonical = f.state.db.read().await.characters[&1].clone();
        assert_eq!(canonical["map"], "vanKhe");
        assert_eq!(canonical["line"], 2);
        assert_eq!(canonical["x"], 25.25);
        assert_eq!(canonical["y"], 21.75);
        assert_eq!(
            canonical["guildGoDay"],
            json!({"day":crate::systems::social_economy::activity_day(NOW),"n":1})
        );
        assert!(!f
            .state
            .get_or_create_room("vanKhe", 1)
            .await
            .read()
            .await
            .players
            .contains_key("guild-session-1"));
        assert!(!f
            .state
            .get_or_create_room("vanKhe", 2)
            .await
            .read()
            .await
            .players
            .contains_key("guild-session-1"));
        let messages = drain(&mut f.actor);
        assert!(messages.iter().any(|p| p["type"] == "travel"
            && p["data"] == json!({"map":"vanKhe","instance":"","line":2})));
        assert!(messages
            .iter()
            .any(|p| p["type"] == "me" && p["data"] == canonical));
        let saved: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(f.state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(saved.characters[&1], canonical);
    }

    #[tokio::test]
    async fn same_room_sends_final_character_correction_and_observer_patch() {
        let mut f = fixture(true).await;
        execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), NOW)
            .await
            .unwrap();
        let room = f.state.get_or_create_room("vanKhe", 1).await;
        let room = room.read().await;
        let p = &room.players["guild-session-1"];
        assert_eq!((p.x, p.y, p.movement_credit), (25.25, 21.75, 0.0));
        let messages = drain(&mut f.actor);
        assert!(messages
            .iter()
            .any(|p| p["type"] == "correct" && p["data"]["teleport"] == true));
        assert!(!messages.iter().any(|p| p["type"] == "travel"));
        assert!(drain(&mut f.target)
            .iter()
            .any(|p| p["_op"] == "patch" && p["players"]["guild-session-1"]["x"] == 25.25));
    }

    #[tokio::test]
    async fn five_daily_trips_reset_at_vietnam_midnight_and_vip_uses_paid_benefit() {
        let mut f = fixture(true).await;
        let before_midnight = chrono::DateTime::parse_from_rfc3339("2026-11-28T16:59:59Z")
            .unwrap()
            .timestamp_millis();
        for _ in 0..5 {
            execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), before_midnight)
                .await
                .unwrap();
        }
        let before = f.state.db.read().await.characters[&1].clone();
        assert!(
            execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), before_midnight)
                .await
                .is_err()
        );
        assert_eq!(f.state.db.read().await.characters[&1], before);
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["wallet"]["vip"] = json!(99);
        }
        assert!(
            execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), before_midnight)
                .await
                .is_err()
        );
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["wallet"]["topupVnd"] = json!(100_000);
        }
        execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), before_midnight)
            .await
            .unwrap();
        assert_eq!(f.state.db.read().await.characters[&1]["guildGoDay"]["n"], 6);
        f.state.db.write().await.characters.get_mut(&1).unwrap()["wallet"]["topupVnd"] = json!(0);
        execute(
            &f.state,
            1,
            &f.tx,
            &json!({"name":"Beta"}),
            before_midnight + 1_000,
        )
        .await
        .unwrap();
        assert_eq!(f.state.db.read().await.characters[&1]["guildGoDay"]["n"], 1);
        drain(&mut f.actor);
    }

    #[tokio::test]
    async fn unlock_and_canonical_guild_membership_cannot_be_forged_by_name() {
        let f = fixture(true).await;
        for case in 0..3 {
            {
                let mut db = f.state.db.write().await;
                db.guilds[0]["exp"] = json!(if case == 0 {
                    UNLOCK_EXP - 1
                } else {
                    UNLOCK_EXP
                });
                db.guilds[0]["members"][1]["aid"] = json!(if case == 1 { 99 } else { 2 });
                db.characters.get_mut(&2).unwrap()["guild"] =
                    json!(if case == 2 { "other-guild" } else { "guild-1" });
            }
            let before = f.state.db.read().await.characters[&1].clone();
            assert!(execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), NOW)
                .await
                .is_err());
            assert_eq!(f.state.db.read().await.characters[&1], before);
        }
    }

    #[tokio::test]
    async fn stale_sessions_busy_dead_trial_and_invalid_live_coords_do_not_spend_trips() {
        let f = fixture(true).await;
        let room = f.state.get_or_create_room("vanKhe", 1).await;
        for case in 0..7 {
            {
                let mut r = room.write().await;
                let p = r.players.get_mut("guild-session-1").unwrap();
                p.hp = if case == 0 { 0 } else { 500 };
                p.action = match case {
                    1 => "breakthrough",
                    2 => "tribulation",
                    _ => "",
                }
                .into();
                let p = r.players.get_mut("guild-session-2").unwrap();
                p.x = if case == 4 {
                    f64::NAN
                } else if case == 5 {
                    f.state.maps["vanKhe"]["w"].as_f64().unwrap()
                } else {
                    25.25
                };
                f.state.db.write().await.characters.get_mut(&1).unwrap()["trial"] =
                    if case == 3 { json!({}) } else { Value::Null };
                f.state.active_sessions.insert(
                    2,
                    if case == 6 {
                        "replaced"
                    } else {
                        "guild-session-2"
                    }
                    .into(),
                );
            }
            let before = f.state.db.read().await.characters[&1].clone();
            assert!(
                execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), NOW)
                    .await
                    .is_err(),
                "case {case}"
            );
            assert_eq!(
                f.state.db.read().await.characters[&1],
                before,
                "case {case}"
            );
        }
        f.state.active_sessions.insert(2, "guild-session-2".into());
        let (forged_tx, _rx) = mpsc::unbounded_channel();
        assert!(
            execute(&f.state, 1, &forged_tx, &json!({"name":"Beta"}), NOW)
                .await
                .is_err()
        );
    }

    #[tokio::test]
    async fn private_source_or_target_room_is_rejected_without_spending() {
        let f = fixture(true).await;
        let room = f.state.get_or_create_room("vanKhe", 1).await;
        room.write().await.room_id = "room_vanKhe_wprivate_1".into();
        let before = f.state.db.read().await.characters[&1].clone();
        assert!(execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), NOW)
            .await
            .is_err());
        assert_eq!(f.state.db.read().await.characters[&1], before);
    }

    #[tokio::test]
    async fn storage_failure_publishes_no_travel_or_room_changes_and_retry_spends_once() {
        let mut f = fixture(false).await;
        let blocked = f.state.data_dir.join("runtime_db.json");
        std::fs::create_dir(&blocked).unwrap();
        let before = f.state.db.read().await.characters[&1].clone();
        assert!(execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), NOW)
            .await
            .is_err());
        assert_eq!(f.state.db.read().await.characters[&1], before);
        assert!(f
            .state
            .get_or_create_room("vanKhe", 1)
            .await
            .read()
            .await
            .players
            .contains_key("guild-session-1"));
        assert!(drain(&mut f.actor).is_empty());
        assert!(drain(&mut f.target).is_empty());
        std::fs::remove_dir(&blocked).unwrap();
        execute(&f.state, 1, &f.tx, &json!({"name":"Beta"}), NOW)
            .await
            .unwrap();
        assert_eq!(f.state.db.read().await.characters[&1]["guildGoDay"]["n"], 1);
    }
}
