//! Authoritative implementations of the active horn/report/quiz packets.
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{reject_action, send_room_msg};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

#[path = "social_horn_filter.rs"]
mod horn_filter;
#[path = "social_quiz.rs"]
mod quiz;

pub(super) fn valid_quiz_courtyard(db: &PersistentDb, ch: &Value, instance: &str) -> bool {
    quiz::valid_courtyard(db, ch, instance)
}

const CONFIG: &str = "social:utilities:config";
const HORN_QUEUE: &str = "social:horn:queue";
const HORN_DURATION: i64 = 10_000; // active net.js display duration

#[derive(Clone)]
pub(super) struct OnlineActor {
    pub room: Arc<RwLock<MapRoom>>,
    pub sid: String,
    pub tx: mpsc::UnboundedSender<String>,
    pub map: String,
    pub instance: String,
    pub x: f64,
    pub y: f64,
    pub alive: bool,
    pub last_attack_at: i64,
}

fn snapshot_actor(
    room_arc: &Arc<RwLock<MapRoom>>,
    room: &MapRoom,
    sid: &str,
    p: &PlayerRoomEntity,
) -> OnlineActor {
    let instance = room
        .room_id
        .strip_prefix(&format!("room_{}_", room.map_id))
        .and_then(|suffix| suffix.rsplit_once('_'))
        .map(|(instance, _)| instance)
        .unwrap_or("")
        .to_string();
    OnlineActor {
        room: room_arc.clone(),
        sid: sid.to_string(),
        tx: p.tx.clone(),
        map: room.map_id.clone(),
        instance,
        x: p.x,
        y: p.y,
        alive: p.hp > 0 && p.dead_at == 0,
        last_attack_at: p.last_attack_at,
    }
}

/// Take room snapshots before acquiring any persistent-db lock. Combat takes
/// the locks in the other order, so awaiting a room while holding db deadlocks.
pub(super) async fn online(state: &AppState) -> HashMap<u64, OnlineActor> {
    let rooms: Vec<_> = state.rooms.iter().map(|r| r.value().clone()).collect();
    let mut players = HashMap::new();
    for room_arc in rooms {
        let room = room_arc.read().await;
        for (sid, p) in &room.players {
            if !p.tx.is_closed()
                && state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|active| active.value() == sid)
            {
                players.insert(p.account_id, snapshot_actor(&room_arc, &room, sid, p));
            }
        }
    }
    players
}

pub(super) fn require_session(
    state: &AppState,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    players: &HashMap<u64, OnlineActor>,
) -> anyhow::Result<String> {
    let actor = players
        .get(&aid)
        .filter(|p| p.tx.same_channel(tx))
        .ok_or_else(|| anyhow::anyhow!("Phiên chơi đã thay đổi. Vui lòng kết nối lại."))?;
    session_current(state, aid, &actor.sid)?;
    Ok(actor.sid.clone())
}

pub(super) fn session_current(state: &AppState, aid: u64, sid: &str) -> anyhow::Result<()> {
    anyhow::ensure!(
        state
            .active_sessions
            .get(&aid)
            .is_some_and(|s| s.value() == sid),
        "Phiên chơi đã thay đổi. Vui lòng kết nối lại."
    );
    Ok(())
}

pub(super) fn allowed_actor(db: &PersistentDb, aid: u64) -> anyhow::Result<&Value> {
    anyhow::ensure!(
        !db.accounts.values().any(|a| a.id == aid && a.banned),
        "Tài khoản đang bị khóa."
    );
    db.characters
        .get(&aid)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))
}

fn actor_key(aid: u64) -> String {
    format!("social:utilities:actor:{aid}")
}

fn setting(db: &PersistentDb, name: &str, fallback: i64, lo: i64, hi: i64) -> i64 {
    db.liveops_state
        .get(CONFIG)
        .and_then(|c| c[name].as_i64())
        .unwrap_or(fallback)
        .clamp(lo, hi)
}

fn vip(state: &AppState, ch: &Value) -> usize {
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0).max(0);
    state.mechanics_raw["vipLevels"]
        .as_array()
        .and_then(|levels| {
            levels
                .iter()
                .enumerate()
                .rev()
                .find(|(_, v)| v["need"].as_i64().is_some_and(|need| need <= paid))
                .map(|(i, _)| i)
        })
        .unwrap_or(0)
}

struct HornResult {
    packet: Value,
    me: Value,
    replay: bool,
}

fn horn_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    data: &Value,
    now: i64,
) -> anyhow::Result<HornResult> {
    anyhow::ensure!(now > 0, "Thời gian máy chủ không hợp lệ.");
    let custom = db
        .liveops_state
        .get(CONFIG)
        .map(|c| &c["words"])
        .unwrap_or(&Value::Null);
    let text = horn_filter::validate(&data["text"], custom)?;
    let ch = allowed_actor(db, aid)?;
    anyhow::ensure!(vip(state, ch) >= 1, "Loa thế giới yêu cầu VIP 1.");
    let name = ch["name"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow::anyhow!("Tên nhân vật không hợp lệ."))?
        .to_string();
    let sect = ch["sect"].clone();
    let cooldown = setting(db, "hornCooldownMs", 30_000, 1_000, 300_000);
    let cap = setting(db, "hornMaxPending", 6, 1, 60);
    let key = actor_key(aid);
    if let Some(last) = db.liveops_state.get(&key).and_then(|v| v.get("horn")) {
        let elapsed = now.saturating_sub(last["at"].as_i64().unwrap_or(0));
        if elapsed < cooldown {
            anyhow::ensure!(elapsed >= 0, "Hãy đợi lượt loa trước kết thúc.");
            if last["packet"]["text"] == text {
                return Ok(HornResult {
                    packet: last["packet"].clone(),
                    me: ch.clone(),
                    replay: true,
                });
            }
            anyhow::bail!("Loa đang hồi, hãy thử lại sau.");
        }
    }
    let next = db
        .liveops_state
        .get(HORN_QUEUE)
        .and_then(|q| q["nextAt"].as_i64())
        .unwrap_or(now)
        .max(now);
    anyhow::ensure!(
        next < now.saturating_add(cap * HORN_DURATION),
        "Hàng chờ loa đã đầy, hãy thử lại sau khoảng một phút. Kim Loa vẫn được giữ."
    );
    let packet = json!({"id":uuid::Uuid::new_v4().to_string(),"ch":"world","from":name,
        "text":text,"time":now,"horn":true,"vip":vip(state,ch),"sect":sect});
    let ch = db.characters.get_mut(&aid).unwrap();
    anyhow::ensure!(
        crate::systems::cultivation::consume_item_by_id(ch, "kimLoa", 1),
        "Cần một Kim Loa không khóa để phát loa."
    );
    let me = ch.clone();
    db.liveops_state.insert(
        HORN_QUEUE.into(),
        json!({"nextAt":next.saturating_add(HORN_DURATION)}),
    );
    let ledger = db.liveops_state.entry(key).or_insert_with(|| json!({}));
    ledger["horn"] = json!({"at":now,"packet":packet});
    Ok(HornResult {
        packet,
        me,
        replay: false,
    })
}

fn report_transaction(
    db: &mut PersistentDb,
    aid: u64,
    data: &Value,
    now: i64,
) -> anyhow::Result<bool> {
    anyhow::ensure!(now > 0, "Thời gian máy chủ không hợp lệ.");
    let actor = allowed_actor(db, aid)?;
    let reporter = actor["name"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow::anyhow!("Tên nhân vật không hợp lệ."))?
        .to_string();
    let name = data["name"]
        .as_str()
        .filter(|s| !s.is_empty() && s.chars().count() <= 80)
        .ok_or_else(|| anyhow::anyhow!("Tên người chơi cần báo cáo không hợp lệ."))?;
    let reason = data["reason"]
        .as_str()
        .filter(|s| matches!(*s, "spam" | "abuse" | "cheat" | "scam" | "name" | "other"))
        .ok_or_else(|| anyhow::anyhow!("Lý do báo cáo không hợp lệ."))?;
    let note = match data.get("note") {
        None => "",
        Some(v) => v
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("Ghi chú báo cáo không hợp lệ."))?
            .trim(),
    };
    anyhow::ensure!(
        note.chars().count() <= 200 && !note.chars().any(|c| horn_filter::invisible(c)),
        "Ghi chú tối đa 200 ký tự hợp lệ."
    );
    let targets: Vec<_> = db
        .characters
        .iter()
        .filter(|(_, ch)| ch["name"].as_str() == Some(name))
        .map(|(&id, ch)| (id, ch["name"].clone()))
        .collect();
    anyhow::ensure!(
        targets.len() == 1,
        "Không tìm thấy duy nhất người chơi cần báo cáo."
    );
    let (target, target_name) = targets[0].clone();
    anyhow::ensure!(target != aid, "Không thể báo cáo chính mình.");
    let day = super::activity_day(now);
    let key = actor_key(aid);
    let cap = setting(db, "reportDailyCap", 20, 1, 100);
    let cooldown = setting(db, "reportCooldownMs", 10_000, 1_000, 300_000);
    let duplicate_window = setting(db, "reportDuplicateMs", 60_000, 1_000, 300_000);
    let previous = db
        .liveops_state
        .get(&key)
        .map(|v| v["reports"].clone())
        .unwrap_or(Value::Null);
    let same_day = previous["day"] == day;
    let mut receipts = if same_day {
        previous["receipts"].as_array().cloned().unwrap_or_default()
    } else {
        Vec::new()
    };
    if receipts.iter().any(|r| {
        r["target"] == target
            && r["reason"] == reason
            && r["note"] == note
            && r["at"]
                .as_i64()
                .is_some_and(|at| now >= at && now.saturating_sub(at) < duplicate_window)
    }) {
        return Ok(true);
    }
    let used = if same_day {
        previous["used"].as_i64().unwrap_or(0).max(0)
    } else {
        0
    };
    let last = if same_day {
        previous["lastAt"].as_i64().unwrap_or(0)
    } else {
        0
    };
    anyhow::ensure!(used < cap, "Đã đạt giới hạn báo cáo trong ngày.");
    anyhow::ensure!(
        last == 0 || now.saturating_sub(last) >= cooldown,
        "Bạn báo cáo quá nhanh. Hãy thử lại sau."
    );
    let id = uuid::Uuid::new_v4().to_string();
    let event = json!({"id":id,"action":"player_report","at":now,"reporterId":aid,"reporter":reporter,
        "targetId":target,"target":target_name,"reason":reason,"note":note});
    db.admin_history.insert(0, event);
    db.admin_history.truncate(5000);
    receipts.push(json!({"id":id,"target":target,"reason":reason,"note":note,"at":now}));
    // Receipts are bounded even after an operator reduces the daily cap.
    if receipts.len() > 100 {
        receipts.drain(..receipts.len() - 100);
    }
    let ledger = db.liveops_state.entry(key).or_insert_with(|| json!({}));
    ledger["reports"] = json!({"day":day,"used":used+1,"lastAt":now,"receipts":receipts});
    Ok(false)
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    if quiz::handle(state, aid, tx, msg, data).await {
        return true;
    }
    handle_at(
        state,
        aid,
        tx,
        msg,
        data,
        chrono::Utc::now().timestamp_millis(),
    )
    .await
}

async fn handle_at(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
    now: i64,
) -> bool {
    if !matches!(msg, "horn" | "report") {
        return false;
    }
    let players = online(state).await;
    let sid = match require_session(state, aid, tx, &players) {
        Ok(s) => s,
        Err(e) => {
            reject_action(tx, &e.to_string());
            return true;
        }
    };
    if msg == "horn" {
        let result = state
            .mutate_persisted_finalized(
                |db| {
                    session_current(state, aid, &sid)?;
                    horn_transaction(state, db, aid, data, now)
                },
                |db, r| {
                    if let Some(ch) = db.characters.get(&aid) {
                        r.me = ch.clone();
                    }
                },
            )
            .await;
        match result {
            Ok(result) => {
                if session_current(state, aid, &sid).is_ok() {
                    send_room_msg(tx, "me", result.me);
                }
                if !result.replay {
                    for (id, p) in players {
                        if session_current(state, id, &p.sid).is_ok() {
                            send_room_msg(&p.tx, "chat", result.packet.clone());
                        }
                    }
                }
            }
            Err(e) => reject_action(tx, &e.to_string()),
        }
    } else {
        let result = state
            .mutate_persisted(|db| {
                session_current(state, aid, &sid)?;
                report_transaction(db, aid, data, now)
            })
            .await;
        match result {
            Ok(_) if session_current(state, aid, &sid).is_ok() => send_room_msg(
                tx,
                "toast",
                json!({"kind":"success","text":"Đã tiếp nhận báo cáo để quản trị viên xem xét."}),
            ),
            Ok(_) => {}
            Err(e) => reject_action(tx, &e.to_string()),
        }
    }
    true
}

pub(super) async fn tick(state: &Arc<AppState>, room: &Arc<RwLock<MapRoom>>, now: i64) {
    quiz::tick(state, room, now).await;
}

#[cfg(test)]
mod tests {
    use super::*;

    async fn fixture() -> (
        Arc<AppState>,
        Vec<mpsc::UnboundedSender<String>>,
        Vec<mpsc::UnboundedReceiver<String>>,
    ) {
        let state = crate::state::test_support::state();
        let mut txs = Vec::new();
        let mut rxs = Vec::new();
        for id in 1..=3 {
            let room = state.get_or_create_room("vanKhe", id as u32).await;
            let (tx, rx) = mpsc::unbounded_channel();
            let sid = format!("u{id}");
            let mut p = crate::state::test_support::player(id, tx.clone());
            p.name = format!("P{id}");
            p.session_id = sid.clone();
            room.write().await.players.insert(sid.clone(), p);
            state.active_sessions.insert(id, sid);
            state.db.write().await.characters.insert(id,json!({"name":format!("P{id}"),"sect":"thaiHu","realm":0,"layer":1,
                "wallet":{"topupVnd":1000000000,"ngoc":0,"khoa":0},"inventory":[{"id":"kimLoa","qty":3}]}));
            txs.push(tx);
            rxs.push(rx);
        }
        (state, txs, rxs)
    }
    fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
        let mut values = Vec::new();
        while let Ok(s) = rx.try_recv() {
            values.push(serde_json::from_str(&s).unwrap());
        }
        values
    }
    fn horn_count(ch: &Value) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|s| s["id"] == "kimLoa")
            .map(|s| s["qty"].as_i64().unwrap_or(1))
            .sum()
    }

    #[tokio::test]
    async fn horn_commits_canonical_identity_once_and_does_not_consume_on_rejection() {
        let (state, tx, mut rx) = fixture().await;
        let now = 1_800_000_000_000;
        handle_at(
            &state,
            1,
            &tx[0],
            "horn",
            &json!({"text":"Tuyển người săn boss","from":"Admin","vip":99,"qty":0}),
            now,
        )
        .await;
        let own = drain(&mut rx[0]);
        let world = drain(&mut rx[1]);
        assert_eq!(
            own.iter().find(|v| v["type"] == "chat").unwrap()["data"],
            world[0]["data"]
        );
        assert_eq!(world[0]["data"]["from"], "P1");
        assert_eq!(world[0]["data"]["horn"], true);
        assert_eq!(horn_count(&state.db.read().await.characters[&1]), 2);
        drain(&mut rx[2]);
        handle_at(
            &state,
            1,
            &tx[0],
            "horn",
            &json!({"text":"Tuyển người săn boss"}),
            now + 1,
        )
        .await;
        assert!(!drain(&mut rx[0]).iter().any(|v| v["type"] == "chat"));
        assert!(drain(&mut rx[1]).is_empty());
        assert_eq!(horn_count(&state.db.read().await.characters[&1]), 2);
        for data in [
            json!({"text":"Tin khác"}),
            json!({"text":"https://abc.com"}),
            json!({"text":"d\u{200b}km"}),
        ] {
            handle_at(&state, 1, &tx[0], "horn", &data, now + 2).await;
            assert_eq!(drain(&mut rx[0])[0]["type"], "toast");
        }
        assert_eq!(horn_count(&state.db.read().await.characters[&1]), 2);
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(horn_count(&restored.db.read().await.characters[&1]), 2);
        assert_eq!(
            restored.db.read().await.liveops_state[&actor_key(1)]["horn"]["packet"]["text"],
            "Tuyển người săn boss"
        );
    }

    #[tokio::test]
    async fn horn_vip_item_queue_and_session_authority_are_checked_on_server() {
        let (state, tx, mut rx) = fixture().await;
        let now = 1_800_000_000_000;
        state.db.write().await.characters.get_mut(&1).unwrap()["wallet"]["topupVnd"] = json!(0);
        handle_at(
            &state,
            1,
            &tx[0],
            "horn",
            &json!({"text":"Xin chào","vip":99}),
            now,
        )
        .await;
        assert_eq!(drain(&mut rx[0])[0]["type"], "toast");
        state.db.write().await.characters.get_mut(&1).unwrap()["wallet"]["topupVnd"] =
            json!(1000000000);
        state.db.write().await.characters.get_mut(&1).unwrap()["inventory"][0]["locked"] =
            json!(true);
        handle_at(&state, 1, &tx[0], "horn", &json!({"text":"Xin chào"}), now).await;
        assert_eq!(drain(&mut rx[0])[0]["type"], "toast");
        state.db.write().await.characters.get_mut(&1).unwrap()["inventory"][0]["locked"] =
            json!(false);
        state
            .db
            .write()
            .await
            .liveops_state
            .insert(HORN_QUEUE.into(), json!({"nextAt":now+60_000}));
        handle_at(&state, 1, &tx[0], "horn", &json!({"text":"Xin chào"}), now).await;
        assert_eq!(drain(&mut rx[0])[0]["type"], "toast");
        assert_eq!(horn_count(&state.db.read().await.characters[&1]), 3);
        state.db.write().await.liveops_state.remove(HORN_QUEUE);
        let (forged, mut forged_rx) = mpsc::unbounded_channel();
        handle_at(&state, 1, &forged, "horn", &json!({"text":"Xin chào"}), now).await;
        assert_eq!(drain(&mut forged_rx)[0]["type"], "toast");
        state.active_sessions.insert(1, "replacement".into());
        handle_at(&state, 1, &tx[0], "horn", &json!({"text":"Xin chào"}), now).await;
        assert_eq!(drain(&mut rx[0])[0]["type"], "toast");
        assert_eq!(horn_count(&state.db.read().await.characters[&1]), 3);
        assert!(drain(&mut rx[1]).is_empty());
    }

    #[tokio::test]
    async fn failed_storage_rolls_back_horn_and_report_without_world_or_success_packets() {
        let (state, tx, mut rx) = fixture().await;
        let now = 1_800_000_000_000;
        let before = state.db.read().await.clone();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&obstruction).unwrap();
        handle_at(
            &state,
            1,
            &tx[0],
            "horn",
            &json!({"text":"Xin chào đạo hữu"}),
            now,
        )
        .await;
        assert_eq!(drain(&mut rx[0])[0]["type"], "toast");
        assert!(drain(&mut rx[1]).is_empty());
        assert_eq!(state.db.read().await.characters, before.characters);
        assert_eq!(state.db.read().await.liveops_state, before.liveops_state);
        handle_at(
            &state,
            1,
            &tx[0],
            "report",
            &json!({"name":"P2","reason":"cheat"}),
            now,
        )
        .await;
        assert_eq!(drain(&mut rx[0])[0]["data"]["kind"], "error");
        assert_eq!(state.db.read().await.admin_history, before.admin_history);
        std::fs::remove_dir(&obstruction).unwrap();
        handle_at(
            &state,
            1,
            &tx[0],
            "report",
            &json!({"name":"P2","reason":"cheat"}),
            now,
        )
        .await;
        assert_eq!(drain(&mut rx[0])[0]["data"]["kind"], "success");
        assert_eq!(state.db.read().await.admin_history.len(), 1);
        handle_at(
            &state,
            1,
            &tx[0],
            "horn",
            &json!({"text":"Xin chào đạo hữu"}),
            now,
        )
        .await;
        assert!(drain(&mut rx[1]).iter().any(|v| v["type"] == "chat"));
        assert_eq!(horn_count(&state.db.read().await.characters[&1]), 2);
    }

    #[tokio::test]
    async fn reports_are_durable_canonical_deduplicated_bounded_and_never_punish_targets() {
        let (state, tx, mut rx) = fixture().await;
        let now = 1_800_000_000_000;
        let target = state.db.read().await.characters[&2].clone();
        let data = json!({"name":"P2","reason":"cheat","note":"Kiểm tra giúp","reporterId":99,"targetId":3,"ban":true});
        for t in [now, now + 1] {
            handle_at(&state, 1, &tx[0], "report", &data, t).await;
        }
        assert!(drain(&mut rx[0])
            .iter()
            .all(|v| v["data"]["kind"] == "success"));
        let db = state.db.read().await;
        assert_eq!(db.admin_history.len(), 1);
        assert_eq!(db.admin_history[0]["reporterId"], 1);
        assert_eq!(db.admin_history[0]["targetId"], 2);
        assert_eq!(db.admin_history[0]["action"], "player_report");
        assert_eq!(db.characters[&2], target);
        drop(db);
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            restored.db.read().await.admin_history[0]["note"],
            "Kiểm tra giúp"
        );
        for bad in [
            json!({"name":"P1","reason":"spam"}),
            json!({"name":"P2","reason":"ban"}),
            json!({"name":"Missing","reason":"spam"}),
            json!({"name":"P2","reason":"spam","note":"界".repeat(201)}),
        ] {
            handle_at(&state, 1, &tx[0], "report", &bad, now + 20_000).await;
            assert_eq!(drain(&mut rx[0])[0]["data"]["kind"], "error");
        }
        state
            .db
            .write()
            .await
            .liveops_state
            .insert(CONFIG.into(), json!({"reportDailyCap":1}));
        handle_at(
            &state,
            1,
            &tx[0],
            "report",
            &json!({"name":"P3","reason":"spam"}),
            now + 20_000,
        )
        .await;
        assert_eq!(drain(&mut rx[0])[0]["data"]["kind"], "error");
        handle_at(
            &state,
            1,
            &tx[0],
            "report",
            &json!({"name":"P3","reason":"spam"}),
            now + 86_400_000,
        )
        .await;
        assert_eq!(drain(&mut rx[0])[0]["data"]["kind"], "success");
        assert_eq!(state.db.read().await.admin_history.len(), 2);
        assert!(drain(&mut rx[1]).is_empty());
    }
}
