use super::*;

type Rx = mpsc::UnboundedReceiver<String>;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    Rx,
) {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "UiOwner", "thaiHu", &json!({}), "kim")
        .await;
    ch["map"] = json!("vanKhe");
    ch["instance"] = Value::Null;
    ch["realm"] = json!(1);
    ch["layer"] = json!(1);
    ch["wallet"]["ngoc"] = json!(1000);
    ch["hp"] = json!(500);
    ch["mp"] = json!(100);
    ch["tut"] = json!(0);
    state.recalculate_character_stats(&mut ch);
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, ch);
        db.accounts.insert(
            "ui-owner".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "ui-owner".into(),
                password: String::new(),
                token: "test-token".into(),
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 1,
            },
        );
    }
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, rx) = mpsc::unbounded_channel();
    room.write().await.players.insert(
        "test".into(),
        crate::state::test_support::player(1, tx.clone()),
    );
    state.active_sessions.insert(1, "test".into());
    state.mutate_persisted(|_| Ok(())).await.unwrap();
    (state, room, tx, rx)
}

fn drain(rx: &mut Rx) -> Vec<Value> {
    let mut packets = Vec::new();
    while let Ok(packet) = rx.try_recv() {
        packets.push(serde_json::from_str(&packet).unwrap());
    }
    packets
}

#[tokio::test]
async fn tutorial_is_a_monotone_mask_and_malformed_requests_do_not_award_assets() {
    let (state, room, tx, mut rx) = fixture().await;
    assert!(
        handle(
            &state,
            &room,
            "test",
            1,
            &tx,
            "tut",
            &json!({"m":3,"ngoc":9999999})
        )
        .await
    );
    assert_eq!(state.db.read().await.characters[&1]["tut"], 3);
    drain(&mut rx);
    handle(&state, &room, "test", 1, &tx, "tut", &json!({"m":1})).await;
    assert_eq!(state.db.read().await.characters[&1]["tut"], 3);
    let before = state.db.read().await.characters[&1].clone();
    for data in [
        json!({"m":-1}),
        json!({"m":2147483648_u64}),
        json!({"m":1.5}),
        json!({}),
        Value::Null,
    ] {
        drain(&mut rx);
        handle(&state, &room, "test", 1, &tx, "tut", &data).await;
        assert_eq!(state.db.read().await.characters[&1], before);
        let packets = drain(&mut rx);
        assert_eq!(packets.len(), 1);
        assert_eq!(packets[0]["type"], "toast");
    }
}

#[tokio::test]
async fn wrong_sender_stale_session_rotated_token_ban_and_room_drift_cannot_mutate() {
    let (state, room, tx, mut rx) = fixture().await;
    let before = state.db.read().await.characters[&1].clone();
    let (forged, mut forged_rx) = mpsc::unbounded_channel();
    handle(
        &state,
        &room,
        "test",
        1,
        &forged,
        "warAuto",
        &json!({"s":[0],"tk":true}),
    )
    .await;
    assert_eq!(drain(&mut forged_rx)[0]["type"], "toast");
    state.active_sessions.insert(1, "replacement".into());
    handle(&state, &room, "test", 1, &tx, "tut", &json!({"m":1})).await;
    assert_eq!(drain(&mut rx)[0]["type"], "toast");
    state.active_sessions.insert(1, "test".into());
    state
        .db
        .write()
        .await
        .accounts
        .get_mut("ui-owner")
        .unwrap()
        .token = "rotated".into();
    handle(&state, &room, "test", 1, &tx, "tut", &json!({"m":1})).await;
    assert_eq!(drain(&mut rx)[0]["type"], "toast");
    {
        let mut db = state.db.write().await;
        db.accounts.get_mut("ui-owner").unwrap().token = "test-token".into();
        db.accounts.get_mut("ui-owner").unwrap().banned = true;
    }
    handle(&state, &room, "test", 1, &tx, "tut", &json!({"m":1})).await;
    assert_eq!(drain(&mut rx)[0]["type"], "toast");
    assert_eq!(state.db.read().await.characters[&1], before);
    {
        let mut db = state.db.write().await;
        db.accounts.get_mut("ui-owner").unwrap().banned = false;
        db.characters.get_mut(&1).unwrap()["map"] = json!("lacPhong");
    }
    let before = state.db.read().await.characters[&1].clone();
    handle(&state, &room, "test", 1, &tx, "tut", &json!({"m":1})).await;
    assert_eq!(drain(&mut rx)[0]["type"], "toast");
    assert_eq!(state.db.read().await.characters[&1], before);
}

#[tokio::test]
async fn divine_craft_rejects_full_bag_without_losing_fragments_and_replays_award_nothing() {
    let (state, room, tx, mut rx) = fixture().await;
    let mut bag = (0..63)
        .map(|at| json!({"uid":format!("filler-{at}"),"id":"hoiKhiDan","qty":1}))
        .collect::<Vec<_>>();
    bag.push(json!({"uid":"fragments","id":"thanThuTanTrang","qty":200}));
    state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] = json!(bag);
    let before = state.db.read().await.characters[&1].clone();
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "petGodCraft",
        &json!({"skill":"lietDiem","at":200}),
    )
    .await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(drain(&mut rx)[0]["type"], "toast");
    state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] = json!([
        {"uid":"fragments","id":"thanThuTanTrang","qty":100}]);
    let request = json!({"skill":"lietDiem","at":100});
    handle(&state, &room, "test", 1, &tx, "petGodCraft", &request).await;
    let ch = state.db.read().await.characters[&1].clone();
    assert_eq!(ch["inventory"].as_array().unwrap().len(), 1);
    assert_eq!(ch["inventory"][0]["id"], "thanThuThu_lietDiem");
    assert_eq!(ch["inventory"][0]["qty"], 1);
    drain(&mut rx);
    handle(&state, &room, "test", 1, &tx, "petGodCraft", &request).await;
    assert_eq!(state.db.read().await.characters[&1], ch);
    assert_eq!(drain(&mut rx)[0]["type"], "toast");
}

#[tokio::test]
async fn failed_storage_preserves_training_wallet_live_effects_and_all_success_packets() {
    let (state, room, tx, mut rx) = fixture().await;
    let before = state.db.read().await.characters[&1].clone();
    std::fs::create_dir(state.data_dir.join("runtime_db.json.tmp")).unwrap();
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "tuTam",
        &json!({"act":"buy"}),
    )
    .await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert!(!room.read().await.players["test"]
        .effects
        .contains_key("tuTam"));
    let packets = drain(&mut rx);
    assert_eq!(packets.len(), 1);
    assert_eq!(packets[0]["type"], "toast");
}

#[tokio::test]
async fn failed_hongbao_storage_keeps_the_source_and_emits_no_guild_chat() {
    let (state, room, tx, mut rx) = fixture().await;
    {
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["guild"] = json!("g");
        db.characters.get_mut(&1).unwrap()["inventory"] = json!([
            {"uid":"envelope","id":"hongBao250","qty":1}]);
        db.guilds
            .push(json!({"id":"g","members":[{"aid":1,"since":1}]}));
    }
    let before = state.db.read().await.clone();
    std::fs::create_dir(state.data_dir.join("runtime_db.json.tmp")).unwrap();
    assert!(handle_hongbao_use(&state, &room, "test", 1, &tx, &json!({"uid":"envelope"})).await);
    assert_eq!(*state.db.read().await, before);
    let packets = drain(&mut rx);
    assert_eq!(packets.len(), 1);
    assert_eq!(packets[0]["type"], "toast");
}

#[tokio::test]
async fn failed_hongbao_claim_storage_preserves_the_durable_budget_and_wallet() {
    let (state, room, tx, mut rx) = fixture().await;
    let now = chrono::Utc::now().timestamp_millis();
    {
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["guild"] = json!("g");
        db.guilds
            .push(json!({"id":"g","members":[{"aid":1,"since":1}]}));
        db.liveops_state.insert(
            "ui:guild-hongbao:v1".into(),
            json!([
            {"id":"hb:storage","guild":"g","from":2,"name":"Sender",
             "created":now-1000,"expires":now+100000,"total":50,"parts":[50],"claims":{}}]),
        );
    }
    let before = state.db.read().await.clone();
    std::fs::create_dir(state.data_dir.join("runtime_db.json.tmp")).unwrap();
    assert!(
        handle(
            &state,
            &room,
            "test",
            1,
            &tx,
            "hbGrab",
            &json!({"id":"hb:storage"})
        )
        .await
    );
    assert_eq!(*state.db.read().await, before);
    let packets = drain(&mut rx);
    assert_eq!(packets.len(), 1);
    assert_eq!(packets[0]["type"], "toast");
}

#[tokio::test]
async fn hongbao_reconnect_buttons_project_from_the_saved_budget_without_a_new_issuance() {
    let (state, room, tx, mut rx) = fixture().await;
    {
        let mut db = state.db.write().await;
        let source = db.characters.get_mut(&1).unwrap();
        source["guild"] = json!("g");
        source["inventory"] = json!([{"uid":"envelope","id":"hongBao250","qty":1}]);
        let mut receiver = source.clone();
        receiver["name"] = json!("Receiver");
        receiver["inventory"] = json!([]);
        db.characters.insert(2, receiver);
        db.guilds
            .push(json!({"id":"g","members":[{"aid":1,"since":1},{"aid":2,"since":1}]}));
    }
    assert!(handle_hongbao_use(&state, &room, "test", 1, &tx, &json!({"uid":"envelope"})).await);
    let issued = drain(&mut rx)
        .into_iter()
        .find(|packet| packet["type"] == "chat")
        .unwrap();
    let disk: PersistentDb =
        serde_json::from_slice(&std::fs::read(state.data_dir.join("runtime_db.json")).unwrap())
            .unwrap();
    let before = disk.clone();
    assert_eq!(
        pending_hongbao_packets(&disk, 2, chrono::Utc::now().timestamp_millis()),
        vec![issued["data"].clone()]
    );
    assert_eq!(disk, before);
    assert!(drain(&mut rx).is_empty());
}

#[tokio::test]
async fn training_expiry_survives_room_serialization_and_turning_off_is_refunded_once() {
    let (state, room, tx, mut rx) = fixture().await;
    handle(&state, &room, "test", 1, &tx, "tuTam", &json!({"act":"on"})).await;
    let started = state.db.read().await.characters[&1].clone();
    assert!(tu_tam_active(
        &started,
        chrono::Utc::now().timestamp_millis()
    ));
    assert!(room.read().await.players["test"]
        .effects
        .contains_key("tuTam"));
    state.db.write().await.characters.get_mut(&1).unwrap()["effects"] = json!([]);
    assert!(tu_tam_active(
        &state.db.read().await.characters[&1],
        chrono::Utc::now().timestamp_millis()
    ));
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "tuTam",
        &json!({"act":"off"}),
    )
    .await;
    let paused = state.db.read().await.characters[&1].clone();
    assert!(!tu_tam_active(
        &paused,
        chrono::Utc::now().timestamp_millis()
    ));
    assert!(!room.read().await.players["test"]
        .effects
        .contains_key("tuTam"));
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "tuTam",
        &json!({"act":"off"}),
    )
    .await;
    assert_eq!(
        state.db.read().await.characters[&1]["tuTam"],
        paused["tuTam"]
    );
    assert!(drain(&mut rx).iter().any(|packet| packet["type"] == "me"));
}

#[tokio::test]
async fn training_reconnect_restores_the_display_until_its_authoritative_expiry() {
    let (state, room, tx, _rx) = fixture().await;
    handle(&state, &room, "test", 1, &tx, "tuTam", &json!({"act":"on"})).await;
    let mut saved = state.db.read().await.characters[&1].clone();
    let now = chrono::Utc::now().timestamp_millis();
    let until = saved["svTuTamUntil"].as_i64().unwrap();
    // The private entitlement also recovers a missing display snapshot after
    // ordinary live-effect serialization, without trusting a client timer.
    saved["effects"] = json!([]);
    prepare_character(&mut saved, now).unwrap();
    let mut restored = crate::systems::combat_effects::restore(&state, &saved["effects"], now);
    sync_training_effects(&saved, &mut restored, now);
    let mut reconnected = crate::state::test_support::player(1, tx);
    reconnected.effects = restored;
    assert_eq!(
        serialize_player_entity(&reconnected)["effects"]["tuTam"]["until"],
        until
    );
    assert!(tu_tam_active(&saved, until - 1));
    assert!(sync_training_effects(
        &saved,
        &mut reconnected.effects,
        until
    ));
    assert!(!tu_tam_active(&saved, until));
    assert!(serialize_player_entity(&reconnected)["effects"]["tuTam"].is_null());
    prepare_character(&mut saved, until).unwrap();
    assert_eq!(saved["svTuTamUntil"], 0);
}

#[tokio::test]
async fn festival_errors_keep_the_correlated_festival_response_protocol() {
    let (state, room, tx, mut rx) = fixture().await;
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "festival",
        &json!({
        "request":"ui-error-1","event":"missing","round":"missing",
        "action":"forgeReward","ngoc":999999999}),
    )
    .await;
    let packets = drain(&mut rx);
    let response = packets
        .iter()
        .find(|packet| packet["type"] == "festival")
        .unwrap();
    assert_eq!(response["data"]["request"], "ui-error-1");
    assert_eq!(response["data"]["error"], "invalid");
    assert!(!packets.iter().any(|packet| packet["type"] == "toast"));
    assert_eq!(state.db.read().await.characters[&1]["wallet"]["ngoc"], 1000);
}

#[tokio::test]
async fn translation_uses_the_public_capability_off_protocol() {
    let (state, room, tx, mut rx) = fixture().await;
    let before = state.db.read().await.clone();
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "translate",
        &json!({"text":"Xin chào","to":"en"}),
    )
    .await;
    let packets = drain(&mut rx);
    assert_eq!(packets.len(), 1);
    assert_eq!(packets[0]["type"], "translated");
    assert_eq!(
        packets[0]["data"],
        json!({"text":"Xin chào","to":"en","err":"off"})
    );
    assert_eq!(*state.db.read().await, before);
}
