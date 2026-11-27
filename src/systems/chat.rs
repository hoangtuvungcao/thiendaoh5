//! Route chat by authoritative room, membership and recipient information.
use crate::state::{AppState, MapRoom};
use crate::ws::{reject_action, send_room_msg};
use chrono::Utc;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

pub async fn send(
    state: &Arc<AppState>,
    source: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
) {
    if let Err(message) = route(state, source, session, account, data).await {
        reject_action(tx, message);
    }
}

async fn route(
    state: &Arc<AppState>,
    source: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    data: &Value,
) -> Result<(), &'static str> {
    let channel = data["ch"].as_str().unwrap_or("map");
    if !matches!(
        channel,
        "map" | "world" | "sect" | "party" | "guild" | "whisper"
    ) {
        return Err("Kênh trò chuyện không hợp lệ.");
    }
    let text = data["text"].as_str().unwrap_or("").trim();
    if text.is_empty()
        || text.chars().count() > 500
        || text.chars().any(|c| c.is_control() && c != '\n')
    {
        return Err("Tin nhắn cần từ 1–500 ký tự hợp lệ.");
    }
    // Never hold the database lock while awaiting a room lock: combat uses
    // the opposite lock order. Keep only canonical, still-current sessions.
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect();
    let mut online = HashMap::new();
    for room in rooms {
        let same_room = Arc::ptr_eq(&room, source);
        let room = room.read().await;
        for (sid, player) in &room.players {
            if state
                .active_sessions
                .get(&player.account_id)
                .is_some_and(|active| active.value() == sid)
            {
                online.insert(
                    player.account_id,
                    (sid.clone(), player.tx.clone(), same_room),
                );
            }
        }
    }
    if !online
        .get(&account)
        .is_some_and(|(sid, _, here)| sid == session && *here)
    {
        return Err("Phiên trò chuyện đã thay đổi. Vui lòng kết nối lại.");
    }
    let db = state.db.read().await;
    let actor = db
        .characters
        .get(&account)
        .ok_or("Không tìm thấy nhân vật.")?;
    let name = actor["name"].as_str().ok_or("Tên nhân vật không hợp lệ.")?;
    let mut recipients = Vec::new();
    let mut target_name = None;
    if channel == "whisper" {
        let wanted = data["to"].as_str().unwrap_or("").trim();
        if wanted.is_empty() {
            return Err("Chưa chọn người nhận tin nhắn riêng.");
        }
        let matches: Vec<_> = db
            .characters
            .iter()
            .filter(|(_, ch)| ch["name"].as_str() == Some(wanted))
            .collect();
        if matches.len() != 1 {
            return Err("Không tìm thấy duy nhất người nhận này.");
        }
        let (&target, target_ch) = matches[0];
        if target == account {
            return Err("Không thể gửi tin nhắn riêng cho chính mình.");
        }
        if !online.contains_key(&target) {
            return Err("Người nhận hiện không trực tuyến.");
        }
        target_name = target_ch["name"].as_str();
        recipients.push(target);
    } else {
        let group_key = match channel {
            "party" => Some("party"),
            "guild" => Some("guild"),
            "sect" => Some("sect"),
            _ => None,
        };
        let group = group_key
            .and_then(|key| actor[key].as_str())
            .filter(|group| !group.is_empty());
        if group_key.is_some() && group.is_none() {
            return Err("Bạn chưa tham gia nhóm của kênh trò chuyện này.");
        }
        if channel == "party"
            && !actor["svParty"]["members"]
                .as_array()
                .is_some_and(|members| members.contains(&json!(account)))
        {
            return Err("Thông tin tổ đội không hợp lệ. Vui lòng vào lại tổ đội.");
        }
        for (&id, (_, _, here)) in &online {
            if id == account {
                continue;
            }
            let Some(other) = db.characters.get(&id) else {
                continue;
            };
            let eligible = match channel {
                "map" => *here,
                "world" => true,
                "sect" | "guild" => group_key.is_some_and(|key| other[key].as_str() == group),
                "party" => {
                    other["party"].as_str() == group
                        && actor["svParty"]["members"]
                            .as_array()
                            .is_some_and(|members| members.contains(&json!(id)))
                        && other["svParty"]["members"]
                            .as_array()
                            .is_some_and(|members| members.contains(&json!(account)))
                }
                _ => false,
            };
            if eligible {
                recipients.push(id);
            }
        }
    }
    let mut packet = json!({"id":uuid::Uuid::new_v4().to_string(), "ch":channel,"from":name,"text":text,"time":Utc::now().timestamp_millis()});
    if let Some(target) = target_name {
        packet["to"] = json!(target);
    }
    // Enqueue the recipient first; an offline whisper must never look sent.
    let wire = json!({"_op":"msg","type":"chat","data":packet}).to_string();
    let mut delivered = false;
    for id in recipients {
        if let Some((sid, target, _)) = online.get(&id) {
            if state
                .active_sessions
                .get(&id)
                .is_some_and(|active| active.value() == sid)
                && target.send(wire.clone()).is_ok()
            {
                delivered = true;
            }
        }
    }
    if channel == "whisper" && !delivered {
        return Err("Người nhận vừa ngắt kết nối. Tin nhắn chưa được gửi.");
    }
    if let Some((_, sender, _)) = online.get(&account) {
        send_room_msg(sender, "chat", packet);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    async fn fixture() -> (
        Arc<AppState>,
        Vec<Arc<RwLock<MapRoom>>>,
        Vec<mpsc::UnboundedSender<String>>,
        Vec<mpsc::UnboundedReceiver<String>>,
    ) {
        let state = crate::state::test_support::state();
        let rooms = vec![
            state.get_or_create_room("vanKhe", 1).await,
            state.get_or_create_room("vanKhe", 2).await,
        ];
        let mut senders = Vec::new();
        let mut receivers = Vec::new();
        for id in 1..=3 {
            let (tx, rx) = mpsc::unbounded_channel();
            let sid = format!("s{id}");
            let mut p = crate::state::test_support::player(id, tx.clone());
            p.name = format!("P{id}");
            state.db.write().await.characters.insert(
                id,
                json!({"name":p.name,"sect":if id == 3 {"uMinh"} else {"thaiHu"}}),
            );
            rooms[if id == 2 { 1 } else { 0 }]
                .write()
                .await
                .players
                .insert(sid.clone(), p);
            state.active_sessions.insert(id, sid);
            senders.push(tx);
            receivers.push(rx);
        }
        (state, rooms, senders, receivers)
    }

    fn received(rx: &mut mpsc::UnboundedReceiver<String>) -> Value {
        serde_json::from_str(&rx.try_recv().unwrap()).unwrap()
    }

    #[tokio::test]
    async fn whisper_crosses_rooms_without_leaking_to_bystanders_or_echoing_failed_delivery() {
        let (state, rooms, tx, mut rx) = fixture().await;
        send(
            &state,
            &rooms[0],
            "s1",
            1,
            &tx[0],
            &json!({"ch":"whisper","to":"P2","text":"private"}),
        )
        .await;
        let sender = received(&mut rx[0]);
        let target = received(&mut rx[1]);
        assert_eq!(sender, target);
        assert_eq!(target["data"]["to"], "P2");
        assert!(target["data"]["time"].as_i64().unwrap() > 0);
        assert!(target["data"].get("at").is_none());
        assert!(rx[2].try_recv().is_err());
        state.active_sessions.remove(&2);
        send(
            &state,
            &rooms[0],
            "s1",
            1,
            &tx[0],
            &json!({"ch":"whisper","to":"P2","text":"offline"}),
        )
        .await;
        assert_eq!(received(&mut rx[0])["type"], "toast");
        assert!(rx[1].try_recv().is_err());
        assert!(rx[2].try_recv().is_err());
    }

    #[tokio::test]
    async fn chat_channels_use_actual_room_sect_and_mutual_party_membership() {
        let (state, rooms, tx, mut rx) = fixture().await;
        for (ch, expected) in [
            ("world", [true, true, true]),
            ("map", [true, false, true]),
            ("sect", [true, true, false]),
        ] {
            send(
                &state,
                &rooms[0],
                "s1",
                1,
                &tx[0],
                &json!({"ch":ch,"text":"hello"}),
            )
            .await;
            for (receiver, yes) in rx.iter_mut().zip(expected) {
                assert_eq!(receiver.try_recv().is_ok(), yes, "{ch}");
            }
        }
        for id in [1, 2] {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&id).unwrap();
            ch["party"] = json!("team");
            ch["svParty"] = json!({"members":[1,2]});
        }
        state.db.write().await.characters.get_mut(&3).unwrap()["party"] = json!("team");
        send(
            &state,
            &rooms[0],
            "s1",
            1,
            &tx[0],
            &json!({"ch":"party","text":"team only"}),
        )
        .await;
        assert_eq!(received(&mut rx[0])["type"], "chat");
        assert_eq!(received(&mut rx[1])["type"], "chat");
        assert!(rx[2].try_recv().is_err());
        for id in [1, 2] {
            state.db.write().await.characters.get_mut(&id).unwrap()["guild"] = json!("guild-one");
        }
        state.db.write().await.characters.get_mut(&3).unwrap()["guild"] = json!("guild-two");
        send(
            &state,
            &rooms[0],
            "s1",
            1,
            &tx[0],
            &json!({"ch":"guild","text":"guild only"}),
        )
        .await;
        assert_eq!(received(&mut rx[0])["type"], "chat");
        assert_eq!(received(&mut rx[1])["type"], "chat");
        assert!(rx[2].try_recv().is_err());
    }

    #[tokio::test]
    async fn invalid_private_groups_targets_and_spoofed_system_messages_fail_closed() {
        let (state, rooms, tx, mut rx) = fixture().await;
        for payload in [
            json!({"ch":"system","text":"fake"}),
            json!({"ch":"guild","text":"no guild"}),
            json!({"ch":"party","text":"no party"}),
            json!({"ch":"whisper","to":"P1","text":"self"}),
            json!({"ch":"whisper","to":"missing","text":"absent"}),
            json!({"ch":"world","text":"x".repeat(501)}),
        ] {
            send(&state, &rooms[0], "s1", 1, &tx[0], &payload).await;
            assert_eq!(received(&mut rx[0])["type"], "toast");
            assert!(rx[1].try_recv().is_err());
            assert!(rx[2].try_recv().is_err());
        }
        state.active_sessions.insert(1, "later-session".into());
        send(
            &state,
            &rooms[0],
            "s1",
            1,
            &tx[0],
            &json!({"ch":"world","text":"stale session"}),
        )
        .await;
        assert_eq!(received(&mut rx[0])["type"], "toast");
        assert!(rx[1].try_recv().is_err());
        assert!(rx[2].try_recv().is_err());
    }
}
