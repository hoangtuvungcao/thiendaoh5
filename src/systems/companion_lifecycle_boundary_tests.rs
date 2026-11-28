use super::*;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Companion Boundary", "thaiHu", &json!({}), "kim")
        .await;
    ch["map"] = json!("vanKhe");
    ch["instance"] = json!("");
    ch["realm"] = json!(3);
    ch["layer"] = json!(1);
    ch["hp"] = json!(100);
    ch["mp"] = json!(40);
    ch["wallet"]["ngoc"] = json!(1000);
    ch["sword"] = json!({"lv":11,"skin":"thanhPhong","owned":[],"kq":[]});
    ch["friends"] = json!([{"name":"Remote Ally"}]);
    ch["pets"] = json!({"list":[{"uid":"pet-a","sp":"ngocTho","lv":10,
        "apt":3,"star":0,"skills":[],"skillLv":{}}],
        "out":"","guard":[],"book":[],"skins":[]});
    state.recalculate_character_stats(&mut ch);
    let mut ally = state
        .build_new_character(2, "Remote Ally", "thaiHu", &json!({}), "moc")
        .await;
    ally["realm"] = json!(2);
    ally["layer"] = json!(1);
    ally["map"] = json!("thanhSon");
    state
        .mutate_persisted(|db| {
            db.characters.insert(1, ch);
            db.characters.insert(2, ally);
            Ok(())
        })
        .await
        .unwrap();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx.clone());
    player.hp = 17;
    player.mp = 3;
    room.write().await.players.insert("test".into(), player);
    state.active_sessions.insert(1, "test".into());
    (state, room, tx, rx)
}

fn requests() -> [(&'static str, Value); 5] {
    [
        ("petSlotBuy", json!({"at":0,"cost":0})),
        ("petOut", json!({"uid":"pet-a"})),
        ("swordKq", json!({"tier":1,"pick":2})),
        ("allyCall", json!({"name":"Remote Ally"})),
        ("allyDismiss", json!({})),
    ]
}

fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect()
}

fn wire(value: &Value) -> Value {
    serde_json::from_slice(&serde_json::to_vec(value).unwrap()).unwrap()
}

#[tokio::test]
async fn companion_actions_preserve_live_vitals_and_ack_final_committed_character() {
    for (command, request) in requests() {
        let (state, room, tx, mut rx) = fixture().await;
        assert!(handle(&state, &room, "test", 1, &tx, command, &request).await);
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["hp"], 17, "{command}");
        assert_eq!(committed["mp"], 3, "{command}");
        match command {
            "petSlotBuy" => {
                assert_eq!(committed["pets"]["extra"], 1);
                assert_eq!(committed["wallet"]["ngoc"], 920);
            }
            "petOut" => assert_eq!(committed["pets"]["out"], "pet-a"),
            "swordKq" => assert_eq!(committed["sword"]["kq"][1], 2),
            "allyCall" => {
                assert_eq!(committed["svAlly"]["aid"], 2);
                assert_eq!(committed["allyDay"]["used"], 1);
            }
            "allyDismiss" => assert!(committed["svAlly"].is_null()),
            _ => unreachable!(),
        }
        let packets = drain(&mut rx);
        assert!(
            packets
                .iter()
                .any(|packet| packet["type"] == "me" && packet["data"] == wire(&committed)),
            "{command}"
        );
        let live = room.read().await;
        let player = &live.players["test"];
        assert_eq!((player.hp, player.mp), (17, 3), "{command}");
        assert_eq!(player.max_hp, committed["stats"]["maxHp"].as_i64().unwrap());
        assert_eq!(player.max_mp, committed["stats"]["maxMp"].as_i64().unwrap());
        assert_eq!(player.pet, room_pet(&committed));
        assert_eq!(
            player.ally,
            committed["svAlly"]["name"].as_str().unwrap_or("")
        );
        drop(live);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], wire(&committed));
    }
}

#[tokio::test]
async fn companion_actions_do_not_publish_or_change_room_when_save_fails() {
    for (command, request) in requests() {
        let (state, room, tx, mut rx) = fixture().await;
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let disk = tokio::fs::read(&path).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        assert!(handle(&state, &room, "test", 1, &tx, command, &request).await);
        assert_eq!(state.db.read().await.characters[&1], before, "{command}");
        assert_eq!(tokio::fs::read(&path).await.unwrap(), disk, "{command}");
        let live = room.read().await;
        let player = &live.players["test"];
        assert_eq!((player.hp, player.mp), (17, 3));
        assert!(player.pet.is_empty());
        assert!(player.ally.is_empty());
        drop(live);
        let packets = drain(&mut rx);
        assert!(
            packets
                .iter()
                .all(|packet| !matches!(packet["type"].as_str(), Some("me" | "wallet" | "ally"))),
            "{command}"
        );
        assert!(packets.iter().all(|packet| packet["_op"] != "patch"));
        tokio::fs::remove_dir(obstruction).await.unwrap();
        assert!(handle(&state, &room, "test", 1, &tx, command, &request).await);
        assert!(drain(&mut rx).iter().any(|packet| packet["type"] == "me"));
    }
}

#[tokio::test]
async fn companion_actions_reject_dead_busy_trial_stale_map_session_and_channel() {
    for (command, request) in requests() {
        for mode in [
            "live-dead",
            "dead-at",
            "busy",
            "session",
            "player-session",
            "channel",
            "map",
            "persisted-dead",
            "persisted-busy",
            "trial",
        ] {
            let policy = action_policy(command);
            if (policy == "any" && matches!(mode, "live-dead" | "dead-at" | "persisted-dead"))
                || (policy != "free" && matches!(mode, "busy" | "persisted-busy" | "trial"))
            {
                continue;
            }
            let (state, room, tx, mut rx) = fixture().await;
            let mut wrong_channel_rx = None;
            match mode {
                "live-dead" => room.write().await.players.get_mut("test").unwrap().hp = 0,
                "dead-at" => room.write().await.players.get_mut("test").unwrap().dead_at = 1,
                "busy" => {
                    room.write().await.players.get_mut("test").unwrap().action =
                        "tribulation".into()
                }
                "session" => {
                    state.active_sessions.insert(1, "new-session".into());
                }
                "player-session" => {
                    room.write()
                        .await
                        .players
                        .get_mut("test")
                        .unwrap()
                        .session_id = "new-session".into()
                }
                "channel" => {
                    let (other_tx, other_rx) = mpsc::unbounded_channel();
                    room.write().await.players.get_mut("test").unwrap().tx = other_tx;
                    wrong_channel_rx = Some(other_rx);
                }
                "map" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["map"] =
                        json!("thanhSon")
                }
                "persisted-dead" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["hp"] = json!(0)
                }
                "persisted-busy" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["action"] =
                        json!("breakthrough")
                }
                "trial" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!({})
                }
                _ => unreachable!(),
            }
            let before = state.db.read().await.characters[&1].clone();
            assert!(handle(&state, &room, "test", 1, &tx, command, &request).await);
            assert_eq!(
                state.db.read().await.characters[&1],
                before,
                "{command} {mode}"
            );
            assert!(
                drain(&mut rx).iter().all(|packet| packet["type"] != "me"),
                "{command} {mode}"
            );
            drop(wrong_channel_rx);
        }
    }
}

#[tokio::test]
async fn companion_public_any_and_alive_actions_preserve_their_available_states() {
    for (command, request) in [
        ("petOut", json!({"uid":"pet-a"})),
        ("petDeploy", json!({"uid":"pet-a"})),
        ("petName", json!({"uid":"pet-a","name":"Pet Name"})),
        ("petGuard", json!({"uid":"pet-a","on":true})),
        ("petLock", json!({"uid":"pet-a","on":true})),
        ("swordKq", json!({"tier":1,"pick":2})),
        ("allyDismiss", json!({})),
        ("allyCall", json!({"name":"Remote Ally"})),
    ] {
        for mode in ["dead", "busy", "trial"] {
            if mode == "dead" && action_policy(command) == "alive" {
                continue;
            }
            let (state, room, tx, mut rx) = fixture().await;
            match mode {
                "dead" => {
                    let mut live = room.write().await;
                    let player = live.players.get_mut("test").unwrap();
                    player.hp = 0;
                    player.dead_at = 1;
                    player.action = "dead".into();
                    let mut db = state.db.write().await;
                    let ch = db.characters.get_mut(&1).unwrap();
                    ch["hp"] = json!(0);
                    ch["action"] = json!("dead");
                }
                "busy" => {
                    room.write().await.players.get_mut("test").unwrap().action =
                        "breakthrough".into();
                    state.db.write().await.characters.get_mut(&1).unwrap()["action"] =
                        json!("breakthrough");
                }
                "trial" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!({});
                }
                _ => unreachable!(),
            }
            assert!(handle(&state, &room, "test", 1, &tx, command, &request).await);
            let committed = state.db.read().await.characters[&1].clone();
            assert!(
                drain(&mut rx)
                    .iter()
                    .any(|packet| packet["type"] == "me" && packet["data"] == wire(&committed)),
                "{command} must be available while {mode}"
            );
            assert_eq!(committed["hp"], if mode == "dead" { 0 } else { 17 });
            assert_eq!(committed["mp"], 3);
        }
    }
}

#[tokio::test]
async fn companion_transaction_rechecks_session_and_map_after_waiting_for_save_lock() {
    for mode in ["session", "map"] {
        let (state, room, tx, mut rx) = fixture().await;
        let save_guard = state.save_lock.lock().await;
        let work = {
            let state = state.clone();
            let room = room.clone();
            let tx = tx.clone();
            tokio::spawn(async move {
                handle(
                    &state,
                    &room,
                    "test",
                    1,
                    &tx,
                    "petSlotBuy",
                    &json!({"at":0}),
                )
                .await
            })
        };
        let mut held_write_guard = false;
        for _ in 0..1000 {
            if room.try_read().is_err() {
                held_write_guard = true;
                break;
            }
            tokio::task::yield_now().await;
        }
        assert!(
            held_write_guard,
            "handler must hold room write while awaiting commit"
        );
        if mode == "session" {
            state.active_sessions.insert(1, "new-session".into());
        } else {
            state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!("thanhSon");
        }
        let before = state.db.read().await.characters[&1].clone();
        drop(save_guard);
        assert!(work.await.unwrap());
        assert_eq!(state.db.read().await.characters[&1], before);
        assert!(drain(&mut rx).iter().all(|packet| packet["type"] != "me"));
    }
}

#[tokio::test]
async fn ally_list_is_read_only_and_does_not_require_a_writable_store() {
    let (state, room, tx, mut rx) = fixture().await;
    room.write().await.players.get_mut("test").unwrap().action = "breakthrough".into();
    let before = state.db.read().await.characters[&1].clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(obstruction).await.unwrap();
    assert!(handle(&state, &room, "test", 1, &tx, "allyList", &json!({})).await);
    assert_eq!(state.db.read().await.characters[&1], before);
    let packets = drain(&mut rx);
    let listed = packets
        .iter()
        .find(|packet| packet["type"] == "allies")
        .unwrap();
    assert_eq!(listed["data"]["list"][0]["aid"], 2);
    assert_eq!(listed["data"]["list"][0]["kind"], "friend");
    assert!(packets.iter().all(|packet| packet["type"] != "me"));
}
