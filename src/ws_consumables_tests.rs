use super::*;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(
            1,
            "ConsumableActor",
            "thaiHu",
            &json!({"gender":"nam","hair":2,"hairColor":3,"skin":1}),
            "kim",
        )
        .await;
    ch["map"] = json!("vanKhe");
    ch["line"] = json!(1);
    ch["instance"] = json!("");
    ch["inventory"] = json!([]);
    let (tx, rx) = mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(1, tx.clone());
    p.hp = ch["hp"].as_i64().unwrap();
    p.mp = ch["mp"].as_i64().unwrap();
    p.max_hp = ch["stats"]["maxHp"].as_i64().unwrap();
    p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap();
    let room = state.get_or_create_room("vanKhe", 1).await;
    room.write().await.players.insert("test".into(), p);
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, ch);
        db.accounts.insert(
            "consumable".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "consumable".into(),
                password: "unused".into(),
                token: "test-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
                gamota_user_id: None,
                gamota_real: false,
            },
        );
    }
    state.active_sessions.insert(1, "test".into());
    (state, room, tx, rx)
}

async fn use_item(
    state: &Arc<AppState>,
    room: &Arc<RwLock<MapRoom>>,
    tx: &mpsc::UnboundedSender<String>,
    data: Value,
) {
    handle_client_message(state, room, "test", 1, tx, "useItem", data).await;
}

#[tokio::test]
async fn catalog_consumables_have_real_atomic_effects_uid_retries_and_live_identity() {
    let (state, room, tx, _) = fixture().await;
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["attrs"] = json!({"canCot":4,"lucDao":8,"thanPhap":0,"linhThuc":0});
        ch["attrPoints"] = json!(0);
        ch["skills"] = json!({"th_kiemPhap":3});
        ch["skillPoints"] = json!(0);
        ch["pk"] = json!({"karma":7,"mode":"justice"});
        ch["pkColor"] = json!(1);
        ch["linhThach"] = json!(0);
        ch["inventory"] = json!([
            {"uid":"attrs","id":"tayTuyDan","qty":2},{"uid":"skills","id":"tayKinhDan","qty":2},
            {"uid":"karma","id":"tinhNghiepDan","qty":3},{"uid":"stone","id":"linhThachLenh","qty":1},
            {"uid":"title","id":"lenhKiemKhach","qty":2},{"uid":"gender","id":"amDuongDan","qty":2}]);
    }
    for uid in ["attrs", "skills"] {
        use_item(&state, &room, &tx, json!({"uid":uid,"n":999})).await;
    }
    let after_reset = state.db.read().await.characters[&1].clone();
    assert_eq!(after_reset["attrPoints"], 12);
    assert_eq!(after_reset["skillPoints"], 2);
    assert_eq!(after_reset["skills"]["th_kiemPhap"], 1);
    for uid in ["attrs", "skills"] {
        use_item(&state, &room, &tx, json!({"uid":uid})).await;
    }
    assert_eq!(state.db.read().await.characters[&1], after_reset);
    use_item(
        &state,
        &room,
        &tx,
        json!({"uid":"karma","n":999,"karma":-9999}),
    )
    .await;
    let ch = state.db.read().await.characters[&1].clone();
    assert_eq!(ch["pk"]["karma"], 0);
    assert_eq!(ch["pkColor"], 0);
    assert_eq!(
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .find(|i| i["uid"] == "karma")
            .unwrap()["qty"],
        1
    );
    assert_eq!(room.read().await.players["test"].pk, 0);
    use_item(
        &state,
        &room,
        &tx,
        json!({"uid":"stone","n":999,"linhThach":999_999_999}),
    )
    .await;
    assert_eq!(state.db.read().await.characters[&1]["linhThach"], 50_000);
    let after = state.db.read().await.characters[&1].clone();
    use_item(&state, &room, &tx, json!({"uid":"stone"})).await;
    assert_eq!(state.db.read().await.characters[&1], after);
    use_item(
        &state,
        &room,
        &tx,
        json!({"uid":"title","n":2,"title":"forged"}),
    )
    .await;
    assert_eq!(
        state.db.read().await.characters[&1]["titles"]["on"],
        "kiemKhach"
    );
    assert_eq!(room.read().await.players["test"].title, "kiemKhach");
    let after = state.db.read().await.characters[&1].clone();
    use_item(&state, &room, &tx, json!({"uid":"title"})).await;
    assert_eq!(state.db.read().await.characters[&1], after);
    use_item(
        &state,
        &room,
        &tx,
        json!({"uid":"gender","n":2,"gender":"nam"}),
    )
    .await;
    let ch = state.db.read().await.characters[&1].clone();
    assert_eq!(
        ch["appearance"],
        json!({"gender":"nu","hair":2,"hairColor":3,"skin":1})
    );
    assert_eq!(room.read().await.players["test"].gender, "nu");
    assert_eq!(room.read().await.players["test"].look, "nu.2.3.1");
    assert_eq!(
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .find(|i| i["uid"] == "gender")
            .unwrap()["qty"],
        1
    );
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(restored.db.read().await.characters[&1], ch);
}

#[tokio::test]
async fn every_public_card_and_wine_use_extends_one_live_effect_and_survives_reload() {
    let (state, room, tx, _) = fixture().await;
    let now = Utc::now().timestamp_millis();
    let families = ["TuLuyen", "UyThac", "PhucDuyen", "SanBoss", "BachYeu"];
    let mut inv = Vec::new();
    for family in families {
        for days in [7, 30] {
            let id = format!("the{family}{days}");
            inv.push(json!({"uid":id,"id":id,"qty":2}));
        }
    }
    inv.push(json!({"uid":"wine","id":"nuNhiHong","qty":2}));
    state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] = json!(inv);
    for family in families {
        for days in [7, 30] {
            let id = format!("the{family}{days}");
            use_item(
                &state,
                &room,
                &tx,
                json!({"uid":id,"n":2,"durationMs":i64::MAX}),
            )
            .await;
        }
    }
    use_item(&state, &room, &tx, json!({"uid":"wine","n":2})).await;
    let current = Utc::now().timestamp_millis();
    let ch = state.db.read().await.characters[&1].clone();
    assert!(ch["inventory"].as_array().unwrap().is_empty());
    for (effect, duration) in families
        .iter()
        .map(|f| (format!("the{f}"), 74 * 86_400_000_i64))
        .chain(std::iter::once(("nuNhiHong".into(), 3_600_000)))
    {
        let until = room.read().await.players["test"].effects[&effect].until;
        assert!(
            until >= now + duration && until <= current + duration,
            "{effect}: {until}"
        );
        let restored = combat_effects::restore(&state, &ch["effects"], current);
        assert_eq!(restored[&effect].until, until);
        assert_eq!(restored[&effect].stacks, 1);
    }
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(restored.db.read().await.characters[&1], ch);
}

#[tokio::test]
async fn new_consumable_actions_reject_invalid_quantity_locks_and_stale_authority_without_debit() {
    let (state, room, tx, _) = fixture().await;
    state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] = json!([
        {"uid":"stone","id":"linhThachLenh","qty":2},
        {"uid":"locked","id":"theTuLuyen7","qty":2,"locked":true}]);
    let before = state.db.read().await.characters[&1].clone();
    for data in [
        json!({"uid":"stone","n":0}),
        json!({"uid":"stone","n":1.5}),
        json!({"uid":"stone","n":"2"}),
        json!({"uid":"stone","n":1000}),
        json!({"uid":"missing"}),
        json!({"uid":"locked"}),
    ] {
        use_item(&state, &room, &tx, data).await;
        assert_eq!(state.db.read().await.characters[&1], before);
    }
    state.active_sessions.insert(1, "newer".into());
    use_item(&state, &room, &tx, json!({"uid":"stone"})).await;
    assert_eq!(state.db.read().await.characters[&1], before);
    state.active_sessions.insert(1, "test".into());
    state
        .db
        .write()
        .await
        .accounts
        .get_mut("consumable")
        .unwrap()
        .token = "rotated".into();
    use_item(&state, &room, &tx, json!({"uid":"stone"})).await;
    assert_eq!(state.db.read().await.characters[&1], before);
}

#[tokio::test]
async fn failed_card_commit_keeps_inventory_room_effects_and_packets_atomic_then_retry_applies_once(
) {
    let (state, room, tx, mut rx) = fixture().await;
    state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] = json!([
        {"uid":"card","id":"theUyThac7","qty":1}]);
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    use_item(&state, &room, &tx, json!({"uid":"card"})).await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert!(room.read().await.players["test"].effects.is_empty());
    while let Ok(raw) = rx.try_recv() {
        let v: Value = serde_json::from_str(&raw).unwrap();
        assert_ne!(v["type"], "me");
        assert_ne!(v["_op"], "patch");
    }
    tokio::fs::remove_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    use_item(&state, &room, &tx, json!({"uid":"card"})).await;
    let after = state.db.read().await.characters[&1].clone();
    assert!(after["inventory"].as_array().unwrap().is_empty());
    assert!(room.read().await.players["test"]
        .effects
        .contains_key("theUyThac"));
    use_item(&state, &room, &tx, json!({"uid":"card"})).await;
    assert_eq!(state.db.read().await.characters[&1], after);
}

#[tokio::test]
async fn live_title_expiry_removes_entitlement_room_selection_and_persists_once() {
    let (state, room, _, _) = fixture().await;
    let title = state
        .items_catalog
        .values()
        .find(|item| {
            item["use"]["titleDays"]
                .as_i64()
                .is_some_and(|days| days > 0)
        })
        .unwrap()["use"]["title"]
        .as_str()
        .unwrap()
        .to_owned();
    let now = Utc::now().timestamp_millis();
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["titles"] = json!({"on":title,"own":[title,"permanent-other"],
            "exp":{&title:now+80}});
        state.recalculate_character_stats(ch);
    }
    room.write().await.players.get_mut("test").unwrap().title = title.clone();
    let runner = tokio::spawn(run_world_loop(state.clone()));
    tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            if state.db.read().await.characters[&1]["titles"]["on"] == "" {
                break;
            }
            tokio::task::yield_now().await;
        }
    })
    .await
    .expect("world maintenance removes the real expired title");
    runner.abort();
    assert!(room.read().await.players["test"].title.is_empty());
    let after = state.db.read().await.characters[&1]["titles"].clone();
    assert_eq!(after["own"], json!(["permanent-other"]));
    assert!(after["exp"][&title].is_null());
    let persisted: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(persisted.characters[&1]["titles"], after);
}

#[tokio::test]
async fn socket_disconnect_keeps_real_offline_fighter_and_reconnect_reclaims_exact_session() {
    use axum::{routing::get, Router};
    use tokio_tungstenite::{connect_async, tungstenite::Message as ClientMessage};
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "OfflineActor", "thaiHu", &json!({"gender":"nam"}), "kim")
        .await;
    ch["map"] = json!("bichThao");
    ch["instance"] = json!("");
    ch["line"] = json!(1);
    ch["realm"] = json!(2);
    ch["layer"] = json!(1);
    ch["auto"] = json!(true);
    ch["autoCfg"] = json!({"away":true});
    state.recalculate_character_stats(&mut ch);
    ch["hp"] = ch["stats"]["maxHp"].clone();
    ch["mp"] = ch["stats"]["maxMp"].clone();
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, ch);
        db.accounts.insert(
            "offline".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "offline".into(),
                password: "unused".into(),
                token: "offline-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
                gamota_user_id: None,
                gamota_real: false,
            },
        );
    }
    state.token_to_account.insert("offline-token".into(), 1);
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    let app = Router::new()
        .route("/room/:name", get(ws_handler))
        .with_state(state.clone());
    let server = tokio::spawn(async move {
        axum::serve(listener, app).await.unwrap();
    });
    let (mut socket, _) = connect_async(format!("ws://{address}/room/world"))
        .await
        .unwrap();
    socket
        .send(ClientMessage::Text(
            json!({"_op":"join","options":{"token":"offline-token"}}).to_string(),
        ))
        .await
        .unwrap();
    let welcome: Value = tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            if let ClientMessage::Text(raw) = socket.next().await.unwrap().unwrap() {
                let v: Value = serde_json::from_str(&raw).unwrap();
                if v["_op"] == "welcome" {
                    break v;
                }
            }
        }
    })
    .await
    .unwrap();
    let old = welcome["sessionId"].as_str().unwrap().to_owned();
    let room = state.get_or_create_room("bichThao", 1).await;
    {
        let mut r = room.write().await;
        let (id, x, y) = {
            let (id, m) = r
                .monsters
                .iter_mut()
                .find(|(_, m)| !m.is_boss && !m.is_world_boss)
                .unwrap();
            m.hp = 1;
            (id.clone(), m.x, m.y)
        };
        let p = r.players.get_mut(&old).unwrap();
        p.x = x;
        p.y = y;
        p.target_id = Some(id);
    }
    socket.close(None).await.unwrap();
    tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            if crate::systems::consumables_offline::active(
                &state.db.read().await.characters[&1],
                &old,
            ) {
                break;
            }
            tokio::task::yield_now().await;
        }
    })
    .await
    .expect("disconnect persists real offline lease");
    assert!(room.read().await.players.contains_key(&old));
    assert_eq!(state.active_sessions.get(&1).unwrap().value(), &old);
    let before = state.db.read().await.characters[&1]["tuVi"]
        .as_i64()
        .unwrap();
    let runner = tokio::spawn(run_world_loop(state.clone()));
    tokio::time::timeout(std::time::Duration::from_secs(5), async {
        loop {
            if state.db.read().await.characters[&1]["tuVi"]
                .as_i64()
                .unwrap()
                > before
            {
                break;
            }
            tokio::task::yield_now().await;
        }
    })
    .await
    .expect("retained offline fighter executes normal combat and earns a real kill reward");
    assert!(
        state.db.read().await.characters[&1]["awayDay"]["ms"]
            .as_i64()
            .unwrap()
            > 0
    );
    let (mut again, _) = connect_async(format!("ws://{address}/room/world"))
        .await
        .unwrap();
    again
        .send(ClientMessage::Text(
            json!({"_op":"join","options":{"token":"offline-token"}}).to_string(),
        ))
        .await
        .unwrap();
    let next: Value = tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            if let ClientMessage::Text(raw) = again.next().await.unwrap().unwrap() {
                let v: Value = serde_json::from_str(&raw).unwrap();
                if v["_op"] == "welcome" {
                    break v;
                }
            }
        }
    })
    .await
    .expect("offline session reclaimed before occupied-session rejection");
    let new = next["sessionId"].as_str().unwrap();
    assert_ne!(new, old);
    assert_eq!(state.active_sessions.get(&1).unwrap().value(), new);
    assert!(!room.read().await.players.contains_key(&old));
    assert_eq!(
        room.read()
            .await
            .players
            .values()
            .filter(|p| p.account_id == 1)
            .count(),
        1
    );
    assert!(state.db.read().await.characters[&1]["_offlineHunt"].is_null());
    state.db.write().await.characters.get_mut(&1).unwrap()["auto"] = json!(false);
    room.write().await.players.get_mut(new).unwrap().auto_combat = false;
    again.close(None).await.unwrap();
    tokio::time::timeout(std::time::Duration::from_secs(3), async {
        while state.active_sessions.contains_key(&1) {
            tokio::task::yield_now().await;
        }
    })
    .await
    .unwrap();
    runner.abort();
    server.abort();
}

#[tokio::test]
async fn world_tick_terminates_offline_hunter_on_ban_token_rotation_account_delete_and_budget() {
    for reason in ["ban", "token", "delete", "budget"] {
        let (state, old_room, tx, _) = fixture().await;
        let mut p = old_room.write().await.players.remove("test").unwrap();
        p.auto_combat = true;
        let now = Utc::now().timestamp_millis();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["map"] = json!("bichThao");
            ch["auto"] = json!(true);
            ch["autoCfg"] = json!({"away":true});
            assert!(crate::systems::consumables_offline::start(
                &state, ch, &p, now
            ));
            if reason == "budget" {
                ch["awayDay"]["ms"] = json!(4 * 3_600_000_i64);
            }
            match reason {
                "ban" => db.accounts.get_mut("consumable").unwrap().banned = true,
                "token" => db.accounts.get_mut("consumable").unwrap().token = "rotated".into(),
                "delete" => {
                    db.accounts.remove("consumable");
                }
                "budget" => {}
                _ => unreachable!(),
            }
        }
        let room = state.get_or_create_room("bichThao", 1).await;
        room.write().await.players.insert("test".into(), p);
        let runner = tokio::spawn(run_world_loop(state.clone()));
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            while state.active_sessions.contains_key(&1) {
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap_or_else(|_| panic!("offline lease removed: {reason}"));
        assert!(room.read().await.players.is_empty(), "{reason}");
        assert!(
            state.db.read().await.characters[&1]["_offlineHunt"].is_null(),
            "{reason}"
        );
        assert_eq!(state.db.read().await.characters[&1]["tuVi"], 0, "{reason}");
        runner.abort();
        drop(tx);
    }
}
