use super::*;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let mut state = crate::state::test_support::state();
    {
        let s = Arc::get_mut(&mut state).unwrap();
        s.maps.insert(
            "vanKhe".into(),
            json!({"id":"vanKhe","w":40,"h":30,
            "spawn":[11.5,16.5],"npcs":[{"id":"testTele","x":10,"y":10}],"spawns":[]}),
        );
        s.maps.insert(
            "lacPhong".into(),
            json!({"id":"lacPhong","w":40,"h":30,
            "spawn":[7,8],"npcs":[{"id":"testTele","x":30,"y":25}],
            "spawns":[{"monster":"travelMob","x":1,"y":1,"w":2,"h":2,"n":1}]}),
        );
        // These synthetic pricing maps intentionally have no static obstacles.
        s.map_terrain.remove("vanKhe");
        s.map_terrain.remove("lacPhong");
        s.monsters_catalog
            .insert("travelMob".into(), json!({"id":"travelMob","level":6}));
        s.npcs_catalog.insert(
            "testTele".into(),
            json!({"id":"testTele","role":"teleport"}),
        );
        s.mechanics_raw["vipLevels"] = json!([
            {"need":0,"freeTeleport":false},{"need":100,"freeTeleport":true}]);
    }
    let mut ch = state
        .build_new_character(1, "Traveler", "thaiHu", &json!({}), "kim")
        .await;
    ch["map"] = json!("vanKhe");
    ch["instance"] = json!("");
    ch["visited"] = json!(["vanKhe", "lacPhong"]);
    ch["linhThach"] = json!(10_000);
    ch["wallet"]["topupVnd"] = json!(0);
    ch["hp"] = json!(100);
    ch["mp"] = json!(40);
    state
        .mutate_persisted(|db| {
            db.characters.insert(1, ch);
            Ok(())
        })
        .await
        .unwrap();
    let (tx, rx) = mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(1, tx.clone());
    p.x = 11.0;
    p.y = 11.0;
    p.hp = 17;
    p.mp = 3;
    let room = state.get_or_create_room("vanKhe", 1).await;
    room.write().await.players.insert("test".into(), p);
    state.active_sessions.insert(1, "test".into());
    (state, room, tx, rx)
}

fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect()
}

#[tokio::test]
async fn quick_travel_rejects_blocked_terrain_before_charging_and_keeps_valid_costs() {
    let state = crate::state::test_support::state();
    let map = "vanKhe";
    let terrain = &state.map_terrain[map];
    assert!(!terrain.can_occupy(18.0, 16.0, PLAYER_BODY_RADIUS));
    assert!(terrain.can_occupy(12.0, 16.0, PLAYER_BODY_RADIUS));
    let mut ch = state
        .build_new_character(1, "Traveler", "thaiHu", &json!({}), "kim")
        .await;
    let sx = state.maps[map]["spawn"][0].as_f64().unwrap();
    let sy = state.maps[map]["spawn"][1].as_f64().unwrap();
    ch["map"] = json!(map);
    ch["instance"] = json!("");
    ch["x"] = json!(sx);
    ch["y"] = json!(sy);
    ch["linhThach"] = json!(10_000);
    ch["wallet"]["topupVnd"] = json!(0);
    ch["hp"] = json!(100);
    ch["mp"] = json!(40);
    state.db.write().await.characters.insert(1, ch.clone());
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx.clone());
    player.x = sx;
    player.y = sy;
    player.hp = 100;
    player.mp = 40;
    let room = state.get_or_create_room(map, 1).await;
    room.write().await.players.insert("test".into(), player);
    state.active_sessions.insert(1, "test".into());
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "teleport",
        &json!({"map":map,"x":18,"y":16}),
    )
    .await;
    assert_eq!(state.db.read().await.characters[&1], ch);
    let current = room.read().await;
    assert_eq!(
        (current.players["test"].x, current.players["test"].y),
        (sx, sy)
    );
    drop(current);
    let delivered = drain(&mut rx);
    assert!(delivered
        .iter()
        .any(|p| p["type"] == "toast" && p.to_string().contains("địa hình")));
    assert!(delivered
        .iter()
        .all(|p| p["type"] != "me" && p["type"] != "travel" && p["type"] != "correct"));

    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "teleport",
        &json!({"map":map,"x":12,"y":16}),
    )
    .await;
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["x"], 12.0);
    assert_eq!(saved["y"], 16.0);
    assert!(saved["linhThach"].as_i64().unwrap() < 10_000);
    assert!(drain(&mut rx)
        .iter()
        .any(|p| p["type"] == "correct" && p["data"]["teleport"] == true));
}

#[tokio::test]
async fn public_world_npc_and_coordinate_routes_charge_exact_server_cost_and_spawn() {
    for (request, cost, xy) in [
        (json!({"map":"lacPhong","price":0}), 272, (7.0, 8.0)),
        (json!({"map":"lacPhong","npc":"testTele"}), 50, (7.0, 8.0)),
        (
            json!({"map":"lacPhong","x":18,"y":15,"price":0}),
            544,
            (18.0, 15.0),
        ),
    ] {
        let (state, room, tx, mut rx) = fixture().await;
        assert!(handle(&state, &room, "test", 1, &tx, "teleport", &request).await);
        let saved = state.db.read().await.characters[&1].clone();
        assert_eq!(saved["linhThach"], 10_000 - cost);
        assert_eq!(saved["map"], "lacPhong");
        assert_eq!(saved["x"].as_f64(), Some(xy.0));
        assert_eq!(saved["y"].as_f64(), Some(xy.1));
        assert_eq!(saved["hp"], 17);
        assert_eq!(saved["mp"], 3);
        assert!(!room.read().await.players.contains_key("test"));
        let packets = drain(&mut rx);
        let encoded: Value = serde_json::from_slice(&serde_json::to_vec(&saved).unwrap()).unwrap();
        assert!(packets
            .iter()
            .any(|p| p["type"] == "me" && p["data"] == encoded));
        assert!(packets
            .iter()
            .any(|p| p["type"] == "travel" && p["data"]["map"] == "lacPhong"));
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], encoded);
    }
}

#[tokio::test]
async fn vip_and_open_sword_teleport_choices_apply_real_discounts_without_client_claims() {
    for (mode, expected) in [
        ("vip", 0),
        ("unpaid-vip-claim", 272),
        ("sword", 109),
        ("unopened", 272),
    ] {
        let (state, room, tx, mut rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            match mode {
                "vip" => ch["wallet"]["topupVnd"] = json!(100),
                "unpaid-vip-claim" => {
                    ch["vip"] = json!(99);
                    ch["wallet"]["vip"] = json!(99);
                }
                "sword" => ch["sword"] = json!({"lv":41,"kq":[null,0,1,2,null]}),
                "unopened" => ch["sword"] = json!({"lv":1,"kq":[null,0,1,2,null]}),
                _ => unreachable!(),
            }
        }
        handle(
            &state,
            &room,
            "test",
            1,
            &tx,
            "teleport",
            &json!({"map":"lacPhong","free":true,"discount":1}),
        )
        .await;
        assert_eq!(
            state.db.read().await.characters[&1]["linhThach"],
            10_000 - expected,
            "{mode}"
        );
        assert!(drain(&mut rx).iter().any(|p| p["type"] == "travel"));
    }
}

#[tokio::test]
async fn invalid_coords_source_npc_identity_proximity_and_wallet_never_mutate() {
    for (mode, data) in [
        ("normal", json!({"map":"lacPhong","x":-1,"y":15})),
        ("normal", json!({"map":"lacPhong","x":18})),
        ("normal", json!({"map":"lacPhong","x":"18","y":15})),
        ("normal", json!({"map":"lacPhong","x":40,"y":15})),
        (
            "normal",
            json!({"map":"lacPhong","npc":"testTele","x":18,"y":15}),
        ),
        ("normal", json!({"map":"lacPhong","npc":"missing"})),
        ("far", json!({"map":"lacPhong","npc":"testTele"})),
        ("no-source", json!({"map":"lacPhong","npc":"testTele"})),
        ("wrong-role", json!({"map":"lacPhong","npc":"testTele"})),
        ("poor", json!({"map":"lacPhong"})),
    ] {
        let (mut state, room, tx, mut rx) = fixture().await;
        match mode {
            "far" => {
                let mut r = room.write().await;
                r.players.get_mut("test").unwrap().x = 30.;
            }
            "no-source" => {
                Arc::get_mut(&mut state)
                    .unwrap()
                    .maps
                    .get_mut("vanKhe")
                    .unwrap()["npcs"] = json!([])
            }
            "wrong-role" => {
                Arc::get_mut(&mut state)
                    .unwrap()
                    .npcs_catalog
                    .get_mut("testTele")
                    .unwrap()["role"] = json!("shop")
            }
            "poor" => {
                state.db.write().await.characters.get_mut(&1).unwrap()["linhThach"] = json!(0)
            }
            _ => {}
        }
        let before = state.db.read().await.characters[&1].clone();
        let p = serialize_player_entity(&room.read().await.players["test"]);
        handle(&state, &room, "test", 1, &tx, "teleport", &data).await;
        assert_eq!(
            state.db.read().await.characters[&1],
            before,
            "{mode} {data}"
        );
        assert_eq!(
            serialize_player_entity(&room.read().await.players["test"]),
            p
        );
        assert!(drain(&mut rx).iter().all(|p| p["type"] == "toast"));
    }
}

#[tokio::test]
async fn teleport_requires_live_current_free_session_discovered_public_map_and_own_sect() {
    for mode in [
        "dead",
        "busy",
        "stale-session",
        "stale-location",
        "trial",
        "private-source",
        "hidden-destination",
        "unvisited",
        "foreign-sect",
    ] {
        let (mut state, room, tx, mut rx) = fixture().await;
        match mode {
            "dead" => room.write().await.players.get_mut("test").unwrap().hp = 0,
            "busy" => {
                room.write().await.players.get_mut("test").unwrap().action = "breakthrough".into()
            }
            "stale-session" => {
                state.active_sessions.insert(1, "new".into());
            }
            "stale-location" => {
                state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!("other")
            }
            "trial" => state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!({}),
            "private-source" => room.write().await.room_id = "room_vanKhe_private_1".into(),
            "hidden-destination" => {
                Arc::get_mut(&mut state)
                    .unwrap()
                    .maps
                    .get_mut("lacPhong")
                    .unwrap()["hidden"] = json!(true)
            }
            "unvisited" => {
                state.db.write().await.characters.get_mut(&1).unwrap()["visited"] =
                    json!(["vanKhe"])
            }
            "foreign-sect" => {
                Arc::get_mut(&mut state)
                    .unwrap()
                    .maps
                    .get_mut("lacPhong")
                    .unwrap()["sect"] = json!("uMinh")
            }
            _ => unreachable!(),
        }
        let before = state.db.read().await.characters[&1].clone();
        handle(
            &state,
            &room,
            "test",
            1,
            &tx,
            "teleport",
            &json!({"map":"lacPhong"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before, "{mode}");
        assert!(room.read().await.players.contains_key("test"));
        assert!(drain(&mut rx).iter().all(|p| p["type"] == "toast"));
    }
}

#[tokio::test]
async fn same_map_teleport_corrects_live_position_and_failed_saves_never_publish_or_charge() {
    let (state, room, tx, mut rx) = fixture().await;
    let before = state.db.read().await.characters[&1].clone();
    let disk = tokio::fs::read(state.data_dir.join("runtime_db.json"))
        .await
        .unwrap();
    let block = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&block).await.unwrap();
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "teleport",
        &json!({"map":"lacPhong"}),
    )
    .await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(
        tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
        disk
    );
    assert!(room.read().await.players.contains_key("test"));
    assert!(drain(&mut rx).iter().all(|p| p["type"] == "toast"));
    tokio::fs::remove_dir(&block).await.unwrap();
    handle(
        &state,
        &room,
        "test",
        1,
        &tx,
        "teleport",
        &json!({"map":"vanKhe","x":20,"y":22}),
    )
    .await;
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["linhThach"], 9600);
    let live = room.read().await.players["test"].clone();
    assert_eq!((live.x, live.y), (20., 22.));
    assert_eq!(saved["hp"], 17);
    let packets = drain(&mut rx);
    assert!(packets.iter().any(|p| p["type"] == "correct"
        && p["data"]["x"].as_f64() == Some(20.0)
        && p["data"]["y"].as_f64() == Some(22.0)
        && p["data"]["teleport"] == true));
    assert!(!packets.iter().any(|p| p["type"] == "travel"));
}

#[tokio::test]
async fn single_server_cross_info_and_go_are_truthful_read_only_and_never_fake_travel() {
    let (state, room, tx, mut rx) = fixture().await;
    let before = state.db.read().await.clone();
    for msg in ["crossInfo", "crossGo"] {
        assert!(
            handle(
                &state,
                &room,
                "test",
                1,
                &tx,
                msg,
                &json!({"server":"forged"})
            )
            .await
        );
        let packets = drain(&mut rx);
        let cross = packets.iter().find(|p| p["type"] == "cross").unwrap();
        assert_eq!(cross["data"]["go"], false);
        assert!(cross["data"]["home"].is_null());
        assert_eq!(cross["data"]["destinations"], json!([]));
        assert!(packets
            .iter()
            .all(|p| !matches!(p["type"].as_str(), Some("crossGo" | "travel" | "me"))));
        assert_eq!(*state.db.read().await, before);
        assert!(room.read().await.players.contains_key("test"));
    }
    assert!(!handle(&state, &room, "test", 1, &tx, "unknown", &json!({})).await);
}
