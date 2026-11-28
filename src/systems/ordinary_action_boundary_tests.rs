use super::*;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Ordinary Actions", "thaiHu", &json!({}), "kim")
        .await;
    ch["map"] = json!("vanKhe");
    ch["instance"] = json!(1);
    ch["realm"] = json!(3);
    ch["layer"] = json!(1);
    ch["hp"] = json!(100);
    ch["mp"] = json!(20);
    ch["linhThach"] = json!(100_000_000);
    ch["sword"] = json!({"lv":1,"skin":"thanhPhong","owned":[]});
    ch["root"] = json!({"elements":["kim"],"pure":{"kim":25}});
    ch["inventory"] = json!([
        {"uid":"crystal","id":"kiemTinh","qty":100},
        {"uid":"pill","id":"tayCanDan","qty":1},
        {"uid":"maps","id":"tangBaoDo","qty":10,"bound":true}
    ]);
    state.db.write().await.characters.insert(1, ch);
    state.mutate_persisted(|_| Ok(())).await.unwrap();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx.clone());
    player.hp = 100;
    player.mp = 20;
    room.write().await.players.insert("test".into(), player);
    state.active_sessions.insert(1, "test".into());
    (state, room, tx, rx)
}

fn requests() -> [(&'static str, Value); 3] {
    [
        ("swordUp", json!({"n":1,"price":0,"lv":999})),
        ("changeRoot", json!({"uid":"pill","el":"moc","refund":999})),
        ("treasureFuse", json!({"n":2,"id":"forged","bound":false})),
    ]
}

fn count(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == id)
        .map(|item| item["qty"].as_i64().unwrap_or(1))
        .sum()
}

fn assert_committed_me(packet: &Value, saved: &Value) {
    // Compare the actual JSON representation. serde_json's float parser may
    // round a derived stat by one ULP, but all persisted fields still match.
    assert_eq!(packet["data"], wire_value(saved));
}

fn wire_value(value: &Value) -> Value {
    serde_json::from_slice(&serde_json::to_vec(value).unwrap()).unwrap()
}

#[tokio::test]
async fn ordinary_commands_commit_before_ack_rollback_failed_saves_and_survive_reopen() {
    for (command, request) in requests() {
        let (state, room, tx, mut rx) = fixture().await;
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let disk = tokio::fs::read(&path).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        assert!(handle_cultivation_message(&state, &room, "test", 1, &tx, command, &request).await);
        assert_eq!(state.db.read().await.characters[&1], before, "{command}");
        assert_eq!(tokio::fs::read(&path).await.unwrap(), disk, "{command}");
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me", "{command}");
        }
        tokio::fs::remove_dir(obstruction).await.unwrap();
        assert!(handle_cultivation_message(&state, &room, "test", 1, &tx, command, &request).await);
        let saved = state.db.read().await.characters[&1].clone();
        match command {
            "swordUp" => {
                assert_eq!(saved["sword"]["lv"], 2);
                assert_eq!(count(&saved, "kiemTinh"), 98);
                assert_eq!(
                    saved["linhThach"],
                    before["linhThach"].as_i64().unwrap() - 400
                );
            }
            "changeRoot" => {
                assert_eq!(saved["root"]["elements"], json!(["moc"]));
                assert_eq!(saved["root"]["pure"], json!({"moc":20}));
                assert_eq!(count(&saved, "tayCanDan"), 0);
                assert_eq!(count(&saved, "tinhPhach_kim"), 10);
            }
            "treasureFuse" => {
                assert_eq!(count(&saved, "tangBaoDo"), 0);
                assert_eq!(count(&saved, "tangBaoDoCC"), 2);
                assert!(saved["inventory"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .filter(|item| item["id"] == "tangBaoDoCC")
                    .all(|item| item["bound"] == true));
            }
            _ => unreachable!(),
        }
        let mut acknowledged = false;
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            if packet["type"] == "me" {
                assert_committed_me(&packet, &saved);
                acknowledged = true;
            }
        }
        assert!(acknowledged, "{command}");
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], wire_value(&saved));
    }
}

#[tokio::test]
async fn ordinary_commands_require_current_session_location_and_live_free_state() {
    for (command, request) in requests() {
        for mode in [
            "dead",
            "breakthrough",
            "tribulation",
            "zero-hp",
            "dead-at",
            "session",
            "location",
            "trial",
            "persisted-dead",
        ] {
            let (state, room, tx, mut rx) = fixture().await;
            match mode {
                "dead" | "breakthrough" | "tribulation" => {
                    room.write().await.players.get_mut("test").unwrap().action = mode.into();
                }
                "zero-hp" => room.write().await.players.get_mut("test").unwrap().hp = 0,
                "dead-at" => room.write().await.players.get_mut("test").unwrap().dead_at = 1,
                "session" => {
                    state.active_sessions.insert(1, "new-session".into());
                }
                "location" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["map"] =
                        json!("thanhSon")
                }
                "trial" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!({})
                }
                "persisted-dead" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["hp"] = json!(0)
                }
                _ => unreachable!(),
            }
            let before = state.db.read().await.characters[&1].clone();
            assert!(
                handle_cultivation_message(&state, &room, "test", 1, &tx, command, &request).await
            );
            assert_eq!(
                state.db.read().await.characters[&1],
                before,
                "{command} {mode}"
            );
            while let Ok(packet) = rx.try_recv() {
                let packet: Value = serde_json::from_str(&packet).unwrap();
                assert_ne!(packet["type"], "me", "{command} {mode}");
            }
        }
    }
}

#[tokio::test]
async fn sword_upgrade_uses_live_health_without_healing_from_a_stale_db_snapshot() {
    let (state, room, tx, mut rx) = fixture().await;
    {
        let mut room = room.write().await;
        let player = room.players.get_mut("test").unwrap();
        player.hp = 17;
        player.mp = 3;
    }
    handle_cultivation_message(&state, &room, "test", 1, &tx, "swordUp", &json!({})).await;
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["sword"]["lv"], 2);
    assert_eq!(saved["hp"], 17);
    assert_eq!(saved["mp"], 3);
    let mut acknowledged = false;
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        if packet["type"] == "me" {
            assert_committed_me(&packet, &saved);
            acknowledged = true;
        }
    }
    assert!(acknowledged);
}
