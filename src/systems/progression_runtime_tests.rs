use super::*;

#[tokio::test]
async fn constellation_draw_packet_contains_committed_pity_and_failed_save_sends_no_result() {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Constellation", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(9);
    ch["layer"] = json!(1);
    ch["tt"] = json!({"wp":38});
    ch["map"] = json!("vanKhe");
    ch["inventory"] = json!([{"id":"quanTinhLenh","qty":1,"uid":"draw"}]);
    state.db.write().await.characters.insert(1, ch);
    state.save_db().await.unwrap();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, mut rx) = mpsc::unbounded_channel();
    room.write().await.players.insert(
        "test".into(),
        crate::state::test_support::player(1, tx.clone()),
    );
    let before = state.db.read().await.characters[&1].clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        handle_cultivation_message(&state, &room, "test", 1, &tx, "ttDraw", &json!({"n":1})).await
    );
    assert_eq!(state.db.read().await.characters[&1], before);
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "ttDrawn");
    }
    tokio::fs::remove_dir(obstruction).await.unwrap();
    assert!(
        handle_cultivation_message(&state, &room, "test", 1, &tx, "ttDraw", &json!({"n":1})).await
    );
    let saved = state.db.read().await.characters[&1].clone();
    let mut found = false;
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        if packet["type"] == "ttDrawn" {
            assert_eq!(packet["data"]["wp"], saved["tt"]["wp"]);
            assert_eq!(packet["data"]["got"], saved["tt"]["lastDraw"]);
            found = true;
        }
    }
    assert!(found);
    let durable: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(durable.characters[&1]["tt"], saved["tt"]);
}

#[tokio::test]
async fn lightning_quit_result_is_sent_only_after_the_trial_is_durably_closed() {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Lightning", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(8);
    ch["layer"] = json!(1);
    ch["map"] = json!("vanKhe");
    let now = chrono::Utc::now().timestamp_millis();
    ch["trial"] = json!({"lk":{"k":9},"k":9,"at":now-3000,"ends":now+60_000,"practice":false});
    ch["action"] = json!("tribulation");
    state.db.write().await.characters.insert(1, ch);
    state.save_db().await.unwrap();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, mut rx) = mpsc::unbounded_channel();
    room.write().await.players.insert(
        "test".into(),
        crate::state::test_support::player(1, tx.clone()),
    );
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(handle_cultivation_message(&state, &room, "test", 1, &tx, "lkQuit", &json!({})).await);
    assert!(state.db.read().await.characters[&1]["trial"].is_object());
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "actResult");
    }
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    assert!(handle_cultivation_message(&state, &room, "test", 1, &tx, "lkQuit", &json!({})).await);
    assert!(state.db.read().await.characters[&1]["trial"].is_null());
    let mut results = Vec::new();
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        if packet["type"] == "actResult" {
            results.push(packet["data"].clone());
        }
    }
    assert_eq!(results.len(), 1);
    assert_eq!(results[0]["act"], "loiKiep");
    assert_eq!(results[0]["won"], false);
    assert_eq!(results[0]["left"], true);
    assert_eq!(results[0]["k"], 10);
    assert_eq!(results[0]["items"], json!([]));
    let durable: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(durable.characters[&1]["trial"].is_null());
}
