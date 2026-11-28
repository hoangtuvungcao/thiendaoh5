use super::*;
use crate::state::test_support;

#[tokio::test]
async fn automatic_war_signup_commits_intent_ticket_and_travel_together_then_replays_once() {
    let state = test_support::state();
    let start = chrono::DateTime::parse_from_rfc3339("2026-11-29T15:00:00+07:00")
        .unwrap()
        .timestamp_millis();
    let now = start - 60_000;
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut ch = state
        .build_new_character(1, "AutoWar", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(2);
    ch["layer"] = json!(7);
    ch["hp"] = json!(500);
    ch["map"] = json!("vanKhe");
    ch["instance"] = json!("");
    ch["warAuto"] = json!({"s":[0],"tk":false});
    let player = test_support::player(1, tx.clone());
    ch["x"] = json!(player.x);
    ch["y"] = json!(player.y);
    state.db.write().await.characters.insert(1, ch);
    state.active_sessions.insert(1, "test".into());
    room.write().await.players.insert("test".into(), player);
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let temp = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&temp).await.unwrap();
    automatic_war_join(&state, &room, "test", 1, &tx, now, start).await;
    assert_eq!(*state.db.read().await, before);
    assert!(room.read().await.players.contains_key("test"));
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "travel");
        assert_ne!(packet["type"], "me");
    }
    tokio::fs::remove_dir(&temp).await.unwrap();
    automatic_war_join(&state, &room, "test", 1, &tx, now, start).await;
    let committed = state.db.read().await.clone();
    assert_eq!(committed.characters[&1]["svWarAutoStart"], start);
    assert_eq!(committed.characters[&1]["map"], "chienTruong");
    assert_eq!(committed.characters[&1]["warDay"]["used"], 1);
    assert!(!room.read().await.players.contains_key("test"));
    let mut travel = 0;
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        travel += usize::from(packet["type"] == "travel");
    }
    assert_eq!(travel, 1);
    automatic_war_join(&state, &room, "test", 1, &tx, now, start).await;
    assert_eq!(*state.db.read().await, committed);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        reopened.db.read().await.characters[&1],
        committed.characters[&1]
    );
}

#[tokio::test]
async fn automatic_war_signup_rejects_unselected_window_and_unapproved_paid_entry() {
    for (selected, used) in [(vec![1], false), (vec![0], true)] {
        let state = test_support::state();
        let start = chrono::DateTime::parse_from_rfc3339("2026-11-29T15:00:00+07:00")
            .unwrap()
            .timestamp_millis();
        let now = start - 60_000;
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut ch = state
            .build_new_character(1, "AutoWarReject", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(7);
        ch["hp"] = json!(500);
        ch["warAuto"] = json!({"s":selected,"tk":false});
        if used {
            ch["warDay"] = json!({"day":"2026-11-29","used":1});
        }
        ch["map"] = json!("vanKhe");
        ch["instance"] = json!("");
        state.db.write().await.characters.insert(1, ch);
        state.active_sessions.insert(1, "test".into());
        room.write()
            .await
            .players
            .insert("test".into(), test_support::player(1, tx.clone()));
        let before = state.db.read().await.clone();
        automatic_war_join(&state, &room, "test", 1, &tx, now, start).await;
        assert_eq!(*state.db.read().await, before);
        assert!(room.read().await.players.contains_key("test"));
    }
}
