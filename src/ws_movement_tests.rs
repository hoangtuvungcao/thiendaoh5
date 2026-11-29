use super::*;

#[path = "ws_auto_combat_tests.rs"]
mod auto_combat_tests;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let mut state = crate::state::test_support::state();
    // These protocol fixtures use an open arena, independent of the real
    // vanKhe artwork. Canonical terrain is exercised by terrain_fixture below.
    Arc::get_mut(&mut state)
        .unwrap()
        .map_terrain
        .remove("vanKhe");
    let mut ch = state
        .build_new_character(1, "Movement", "thaiHu", &json!({}), "kim")
        .await;
    ch["x"] = json!(12.0);
    ch["y"] = json!(16.0);
    ch["map"] = json!("vanKhe");
    ch["auto"] = json!(false);
    // Match a settled world session: the first mount-state initialization
    // legitimately publishes a full player/stat update, outside movement.
    assert!(!crate::systems::companion_home::sword_runtime::mounted(
        &ch,
        Utc::now().timestamp_millis(),
    ));
    ch["_swordMounted"] = json!(false);
    state.db.write().await.characters.insert(1, ch.clone());
    state.db.write().await.accounts.insert(
        "movement".into(),
        crate::state::AccountRecord {
            id: 1,
            username: "movement".into(),
            password: "test".into(),
            token: "test-token".into(),
            banned: false,
            ban_reason: None,
            created_at: 0,
            gamota_user_id: None,
            gamota_real: false,
        },
    );
    state.active_sessions.insert(1, "test".into());
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx.clone());
    player.x = 12.0;
    player.y = 16.0;
    player.hp = ch["hp"].as_i64().unwrap();
    player.mp = ch["mp"].as_i64().unwrap();
    player.max_hp = ch["stats"]["maxHp"].as_i64().unwrap();
    player.max_mp = ch["stats"]["maxMp"].as_i64().unwrap();
    let mut current = room.write().await;
    let mut monster = current.monsters.values().next().unwrap().clone();
    monster.id = "movement_monster".into();
    monster.x = 18.0;
    monster.y = 16.0;
    monster.spawn_x = 16.0;
    monster.spawn_y = 14.0;
    monster.spawn_w = 4.0;
    monster.spawn_h = 4.0;
    monster.patrol_x = monster.x;
    monster.patrol_y = monster.y;
    monster.behavior = "passive".into();
    monster.aggro_range = 0.0;
    monster.next_patrol_at = i64::MAX;
    monster.abilities.clear();
    monster.boss_phases.clear();
    monster.is_boss = false;
    monster.is_world_boss = false;
    current.monsters.clear();
    current.monsters.insert(monster.id.clone(), monster);
    current.players.insert("test".into(), player);
    drop(current);
    (state, room, tx, rx)
}

async fn terrain_fixture(
    from: (f64, f64),
    target: (f64, f64),
) -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let (state, old_room, tx, rx) = fixture().await;
    let (mut player, mut monster) = {
        let mut old = old_room.write().await;
        (
            old.players.remove("test").unwrap(),
            old.monsters.remove("movement_monster").unwrap(),
        )
    };
    player.x = from.0;
    player.y = from.1;
    monster.x = target.0;
    monster.y = target.1;
    monster.spawn_x = target.0 - 2.0;
    monster.spawn_y = target.1 - 2.0;
    monster.patrol_x = target.0;
    monster.patrol_y = target.1;
    monster.hp = 100_000;
    monster.max_hp = monster.hp;
    let room = state.get_or_create_room("smTinhLien", 1).await;
    {
        let mut current = room.write().await;
        current.players.clear();
        current.monsters.clear();
        current.players.insert("test".into(), player);
        current.monsters.insert(monster.id.clone(), monster);
    }
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["map"] = json!("smTinhLien");
        ch["x"] = json!(from.0);
        ch["y"] = json!(from.1);
    }
    (state, room, tx, rx)
}

fn packets(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect()
}

#[tokio::test]
async fn manual_movement_rejects_tree_footprint_and_preserves_clear_motion() {
    let (state, room, tx, mut rx) = terrain_fixture((24.6, 8.5), (23.5, 8.5)).await;
    let terrain = &state.map_terrain["smTinhLien"];
    assert!(
        terrain.can_occupy(24.8, 8.5, 0.0),
        "The center tile is clear"
    );
    assert!(!terrain.can_occupy(24.8, 8.5, PLAYER_BODY_RADIUS));
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":24.8,"y":8.5,"s":81,"e":9}),
    )
    .await;
    let delivered = packets(&mut rx);
    let correction = delivered.iter().find(|p| p["type"] == "correct").unwrap();
    assert_eq!(correction["data"]["reason"], "blocked");
    assert_eq!(correction["data"]["x"], 24.6);
    assert_eq!(correction["data"]["s"], 81);
    assert_eq!(room.read().await.players["test"].x, 24.6);
    assert_eq!(state.db.read().await.characters[&1]["x"], 24.6);
    assert!(delivered
        .iter()
        .all(|p| p["type"] != "moveAck" || p["data"]["x"] == 24.6));

    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":24.5,"y":8.5,"s":82,"e":9}),
    )
    .await;
    let delivered = packets(&mut rx);
    assert!(delivered
        .iter()
        .any(|p| p["type"] == "moveAck" && p["data"]["x"] == 24.5));
    assert_eq!(room.read().await.players["test"].x, 24.5);
    assert_eq!(state.db.read().await.characters[&1]["x"], 24.5);
}

#[test]
fn arrival_repairs_only_invalid_feet_and_preserves_safe_saved_positions() {
    let state = crate::state::test_support::state();
    let map = "smTinhLien";
    assert!(
        state.map_terrain.contains_key(map),
        "The SQL geometry must match the canonical mask"
    );
    for position in [
        json!({"x":24.810887229654032,"y":8.554829286340263}),
        json!({"x":-1,"y":8.5}),
        json!({"x":500,"y":8.5}),
        json!({"x":null,"y":8.5}),
        json!({"y":8.5}),
    ] {
        let mut ch = json!({"map":map,"wallet":{"ngoc":123},"hp":71,"bag":[{"id":"test","qty":2}]});
        for (key, value) in position.as_object().unwrap() {
            ch[key] = value.clone();
        }
        let wallet = ch["wallet"].clone();
        let bag = ch["bag"].clone();
        assert!(sanitize_arrival_position(&state, map, &mut ch).unwrap());
        assert_eq!(ch["x"].as_f64(), state.maps[map]["spawn"][0].as_f64());
        assert_eq!(ch["y"].as_f64(), state.maps[map]["spawn"][1].as_f64());
        assert_eq!(ch["wallet"], wallet);
        assert_eq!(ch["bag"], bag);
        assert_eq!(ch["hp"], 71);
        assert_eq!(ch["map"], map);
        assert!(
            !sanitize_arrival_position(&state, map, &mut ch).unwrap(),
            "Repair is idempotent"
        );
    }
    let mut safe = json!({"map":map,"x":24.6,"y":8.5,"hp":71,"wallet":{"ngoc":123}});
    let original = safe.clone();
    assert!(!sanitize_arrival_position(&state, map, &mut safe).unwrap());
    assert_eq!(safe, original);
}

#[tokio::test]
async fn acknowledged_movement_waits_for_commit_and_preserves_request_identity() {
    let (state, room, tx, mut rx) = fixture().await;
    let barrier = state.save_lock.lock().await;
    let movement = handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":12.1,"y":16.0,"s":41,"e":3}),
    );
    tokio::pin!(movement);
    assert!(futures::poll!(&mut movement).is_pending());
    assert!(
        rx.try_recv().is_err(),
        "Uncommitted input has no acknowledgement"
    );
    assert_eq!(state.db.read().await.characters[&1]["x"], 12.0);
    drop(barrier);
    movement.await;
    let delivered = packets(&mut rx);
    assert_eq!(delivered.len(), 1);
    let ack = &delivered[0];
    assert_eq!(ack["type"], "moveAck");
    assert_eq!(ack["data"]["s"], 41);
    assert_eq!(ack["data"]["e"], 3);
    assert_eq!(ack["data"]["x"], 12.1);
    assert_eq!(ack["data"]["y"], 16.0);
    assert!(ack["data"]["now"].as_i64().unwrap() > 0);
    assert_eq!(state.db.read().await.characters[&1]["x"], 12.1);
    assert_eq!(room.read().await.players["test"].x, 12.1);
}

#[tokio::test]
async fn failed_movement_commit_returns_correlated_correction_without_acknowledging_input() {
    let (state, room, tx, mut rx) = fixture().await;
    state.save_db().await.unwrap();
    tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":12.1,"y":16.0,"s":42,"e":3}),
    )
    .await;
    let delivered = packets(&mut rx);
    assert!(delivered.iter().all(|packet| packet["type"] != "moveAck"));
    let correction = delivered
        .iter()
        .find(|packet| packet["type"] == "correct")
        .unwrap();
    assert_eq!(correction["data"]["s"], 42);
    assert_eq!(correction["data"]["e"], 3);
    assert_eq!(correction["data"]["reason"], "storage");
    assert_eq!(correction["data"]["x"], 12.0);
    assert_eq!(state.db.read().await.characters[&1]["x"], 12.0);
    assert_eq!(room.read().await.players["test"].x, 12.0);
}

#[tokio::test]
async fn waiting_for_the_room_accrues_movement_credit_before_acceptance() {
    let (state, room, tx, mut rx) = fixture().await;
    let held_db = state.db.write().await;
    let movement = handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":12.1,"y":16.0,"s":1}),
    );
    tokio::pin!(movement);
    // Pause during the initial session check, then queue a competing room
    // writer ahead of the movement branch's write lock.
    assert!(futures::poll!(&mut movement).is_pending());
    let competing_writer = room.write();
    tokio::pin!(competing_writer);
    assert!(futures::poll!(&mut competing_writer).is_pending());
    drop(held_db);
    assert!(futures::poll!(&mut movement).is_pending());
    let mut held_room = competing_writer.await;
    let player = held_room.players.get_mut("test").unwrap();
    player.last_move_at = Utc::now().timestamp_millis();
    player.movement_credit = 0.0;
    tokio::time::sleep(std::time::Duration::from_millis(60)).await;
    drop(held_room);
    movement.await;
    assert_eq!(room.read().await.players["test"].x, 12.1);
    let delivered = packets(&mut rx);
    assert!(delivered.iter().any(|packet| packet["type"] == "moveAck"));
    assert!(delivered.iter().all(|packet| packet["type"] != "correct"));
}

#[test]
fn movement_identity_accepts_only_exact_nonnegative_safe_integers() {
    let mut reply = json!({});
    copy_movement_identity(&json!({"s":9_007_199_254_740_991_u64,"e":0}), &mut reply);
    assert_eq!(reply, json!({"s":9_007_199_254_740_991_u64,"e":0}));
    for invalid in [
        json!(0),
        json!(-1),
        json!(1.5),
        json!("1"),
        json!(9_007_199_254_740_992_u64),
    ] {
        let mut reply = json!({});
        copy_movement_identity(&json!({"s":invalid}), &mut reply);
        assert!(reply.as_object().unwrap().is_empty());
    }
}

#[tokio::test]
async fn auction_scanning_a_blocked_room_does_not_stop_other_room_movement() {
    let (state, room, _tx, _rx) = fixture().await;
    room.write()
        .await
        .players
        .get_mut("test")
        .unwrap()
        .auto_combat = true;
    state.db.write().await.liveops_state.insert(
        "guild:auction:v1".into(),
        json!({"next_id":1,"lots":[],"events":{},"publish_pending":true}),
    );
    let blocked = state.get_or_create_room("vanKhe", 2).await;
    let held_room = blocked.write().await;
    let (shutdown, receiver) = tokio::sync::watch::channel(false);
    let runner = tokio::spawn(run_world_loop_until_shutdown(state.clone(), receiver));
    let motion = tokio::time::timeout(std::time::Duration::from_secs(2), async {
        loop {
            if room.read().await.players["test"].x > 12.0 {
                return;
            }
            tokio::task::yield_now().await;
        }
    })
    .await;
    shutdown.send(true).unwrap();
    drop(held_room);
    tokio::time::timeout(std::time::Duration::from_secs(3), runner)
        .await
        .unwrap()
        .unwrap();
    motion.expect("Global auction scans must not sit in the movement critical path");
}

#[tokio::test]
async fn manual_sample_and_auto_chase_publish_one_current_position_with_elapsed_speed() {
    let (state, room, tx, mut rx) = fixture().await;
    state.db.write().await.characters.get_mut(&1).unwrap()["stats"]["speed"] = json!(6.0);
    room.write()
        .await
        .players
        .get_mut("test")
        .unwrap()
        .auto_combat = true;
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":12.1,"y":16.0}),
    )
    .await;
    assert!(rx.try_recv().is_err());
    tick_world_room(
        state.clone(),
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.16,
    )
    .await;

    let x = room.read().await.players["test"].x;
    assert!(
        (x - 13.06).abs() < 0.00001,
        "elapsed time and equipped speed must both apply: {x}"
    );
    assert_eq!(state.db.read().await.characters[&1]["x"], json!(x));
    let positions: Vec<_> = packets(&mut rx)
        .into_iter()
        .filter(|packet| packet["_op"] == "patch" && packet["players"]["test"]["x"].is_number())
        .collect();
    assert_eq!(
        positions.len(),
        1,
        "old manual input must not follow the current tick"
    );
    assert_eq!(positions[0]["players"]["test"]["x"], json!(x));
    assert!(positions[0]["players"]["test"].get("look").is_none());
    assert!(take_motion_patches(&state, &room.read().await.room_id).is_empty());
}

#[tokio::test]
async fn initial_mount_state_refresh_keeps_metadata_and_the_current_movement_position() {
    let (state, room, tx, mut rx) = fixture().await;
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch.as_object_mut().unwrap().remove("_swordMounted");
        ch["stats"]["speed"] = json!(6.0);
    }
    room.write()
        .await
        .players
        .get_mut("test")
        .unwrap()
        .auto_combat = true;
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":12.1,"y":16.0}),
    )
    .await;
    assert!(rx.try_recv().is_err());
    tick_world_room(
        state.clone(),
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.16,
    )
    .await;

    let (x, look) = {
        let current = room.read().await;
        let player = &current.players["test"];
        (player.x, player.look.clone())
    };
    assert!((x - 13.06).abs() < 0.00001);
    let delivered = packets(&mut rx);
    let positions: Vec<_> = delivered
        .iter()
        .filter(|packet| packet["_op"] == "patch" && packet["players"]["test"]["x"].is_number())
        .collect();
    assert_eq!(positions.len(), 1);
    assert_eq!(positions[0]["players"]["test"]["x"], json!(x));
    assert_eq!(positions[0]["players"]["test"]["look"], json!(look));
    assert!(delivered
        .iter()
        .any(|packet| packet["type"] == "me" && packet["data"]["stats"].is_object()));
    let db = state.db.read().await;
    assert_eq!(db.characters[&1]["x"], json!(x));
    assert_eq!(db.characters[&1]["_swordMounted"], json!(false));
}

#[tokio::test]
async fn failed_tick_retains_the_committed_manual_sample_until_successful_publication() {
    let (state, room, tx, mut rx) = fixture().await;
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":12.1,"y":16.0}),
    )
    .await;
    state.set_test_persist_failure(true);
    tick_world_room(
        state.clone(),
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.08,
    )
    .await;
    assert!(packets(&mut rx)
        .iter()
        .all(|packet| packet["_op"] != "patch"));
    assert_eq!(room.read().await.players["test"].x, 12.1);
    assert_eq!(state.db.read().await.characters[&1]["x"], json!(12.1));
    state.set_test_persist_failure(false);
    tick_world_room(
        state.clone(),
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.08,
    )
    .await;
    let delivered = packets(&mut rx);
    assert!(delivered
        .iter()
        .any(|packet| packet["players"]["test"]["x"] == json!(12.1)));
}

#[tokio::test]
async fn motion_merge_keeps_manual_delta_small_and_refreshes_stale_progression_fields() {
    let (_state, room, _tx, _rx) = fixture().await;
    let mut room = room.write().await;
    let player = room.players.get_mut("test").unwrap();
    player.hp = 17;
    player.action = "hurt".into();
    let pending = serde_json::Map::from_iter([
        (
            "test".into(),
            json!({"x":11.0,"y":15.0,"action":"","hp":999}),
        ),
        ("left".into(), json!({"x":1.0,"y":2.0})),
    ]);
    let mut patch = serde_json::Map::new();
    merge_motion_patches(&room, &mut patch, &pending);
    assert_eq!(
        patch["test"],
        json!({"x":12.0,"y":16.0,"action":"hurt","hp":17})
    );
    assert!(!patch.contains_key("left"));
    assert!(patch["test"].get("look").is_none());
}

#[tokio::test]
async fn manual_movement_stops_at_the_boss_body_and_commits_only_the_resolved_position() {
    let (state, room, tx, mut rx) = fixture().await;
    {
        let mut room = room.write().await;
        let boss = room.monsters.get_mut("movement_monster").unwrap();
        boss.is_boss = true;
        boss.x = 13.5;
        boss.y = 16.0;
    }
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":13.2,"y":16.0}),
    )
    .await;
    let current = room.read().await;
    let x = current.players["test"].x;
    assert!(
        x > 12.59 && x < 12.601,
        "the player must stop at the boss's foot circle: {x}"
    );
    assert_eq!(state.db.read().await.characters[&1]["x"], json!(x));
    let correction = packets(&mut rx)
        .into_iter()
        .find(|packet| packet["type"] == "correct")
        .unwrap();
    assert_eq!(correction["data"]["x"], json!(x));
    assert_eq!(correction["data"]["reason"], "body_collision");
    assert!(correction["data"]["effects"].is_array());
    assert!(correction["data"]["now"].as_i64().unwrap() > 0);
    assert_eq!(
        take_motion_patches(&state, &current.room_id)["test"]["x"],
        json!(x)
    );
}

#[tokio::test]
async fn movement_limit_correction_includes_the_timed_slow_and_base_speed() {
    let (state, room, tx, mut rx) = fixture().await;
    {
        let mut room = room.write().await;
        let player = room.players.get_mut("test").unwrap();
        player.last_move_at = Utc::now().timestamp_millis();
        player.movement_credit = 0.0;
        assert!(combat_effects::apply(
            &state,
            &mut player.effects,
            &json!({"id":"slow","durationMs":10000}),
            1,
            player.max_hp,
            Utc::now().timestamp_millis(),
        ));
    }
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "pos",
        json!({"x":13.0,"y":16.0,"s":19,"e":7}),
    )
    .await;
    let delivered = packets(&mut rx);
    assert!(delivered.iter().all(|packet| packet["type"] != "moveAck"));
    let correction = delivered
        .into_iter()
        .find(|packet| packet["type"] == "correct")
        .unwrap();
    assert_eq!(correction["data"]["reason"], "movement_limit");
    assert_eq!(correction["data"]["x"], 12.0);
    assert_eq!(correction["data"]["s"], 19);
    assert_eq!(correction["data"]["e"], 7);
    assert_eq!(
        correction["data"]["speed"],
        state.db.read().await.characters[&1]["stats"]["speed"]
    );
    assert!(correction["data"]["effects"]
        .as_array()
        .unwrap()
        .iter()
        .any(|effect| effect["id"] == "slow"));
}

#[tokio::test]
async fn chasing_monster_uses_elapsed_time_and_the_room_body_index_updates_sequentially() {
    let (state, room, _tx, mut rx) = fixture().await;
    {
        let mut room = room.write().await;
        let monster = room.monsters.get_mut("movement_monster").unwrap();
        monster.speed = 2.4;
        monster.target_session = Some("test".into());
        monster.behavior = "melee".into();
    }
    tick_world_room(
        state,
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.16,
    )
    .await;
    let mut room = room.write().await;
    assert!((room.monsters["movement_monster"].x - 17.616).abs() < 0.00001);
    let delivered = packets(&mut rx);
    let motion = delivered
        .iter()
        .find(|packet| packet["monsters"]["movement_monster"]["x"].is_number())
        .expect("A chase must publish its authoritative coordinates");
    assert_eq!(
        motion["monsters"]["movement_monster"],
        json!({"x":17.62,"y":16.0})
    );
    let monster = room.monsters.get_mut("movement_monster").unwrap();
    monster.is_boss = true;
    monster.x = 13.5;
    let mut bodies = RoomBodyIndex::new(&room);
    let boss = room.monsters.get_mut("movement_monster").unwrap();
    bodies.move_monster("movement_monster", boss, (12.0, 16.0), 48.0, 36.0);
    let boss_x = boss.x;
    let player = room.players.get_mut("test").unwrap();
    bodies.move_player("test", player, (15.0, 16.0), None, |_, _| true);
    assert!(
        boss_x - player.x >= 0.8999,
        "later moves must see earlier resolved positions"
    );
}

#[tokio::test]
async fn monster_skill_events_keep_catalog_identity_for_species_visuals() {
    let (state, room, _tx, mut rx) = fixture().await;
    let (kind, projectile) = state
        .monsters_catalog
        .iter()
        .find_map(|(kind, def)| {
            def["projectile"]
                .as_str()
                .map(|projectile| (kind.clone(), projectile.to_owned()))
        })
        .expect("The monster catalog has ranged species");
    let now = Utc::now().timestamp_millis();
    {
        let mut current = room.write().await;
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.kind = kind.clone();
        monster.x = 13.5;
        monster.y = 16.0;
        monster.atk = 0;
        monster.range = 5.0;
        monster.target_session = Some("test".into());
        monster.last_attack_at = now - 10_000;
        monster.abilities = vec![json!({
            "id":"species-test","name":"Species skill","cooldownMs":10000,
            "windupMs":1,"at":"self","shape":{"kind":"circle","radius":3},"power":0
        })];
    }
    tick_world_room(state.clone(), room.clone(), now, false, 0.08).await;
    let tele = packets(&mut rx)
        .into_iter()
        .flat_map(|packet| packet["data"].as_array().cloned().unwrap_or_default())
        .find(|event| event["k"] == "tele")
        .unwrap();
    assert_eq!(tele["monster"], kind);
    assert_eq!(tele["ability"], "species-test");
    assert_eq!(tele["name"], "Species skill");
    assert!(tele["el"].is_string());
    // The room tick uses its actual acceptance time and clamps the windup
    // to at least 80 ms. Advance to that stored deadline instead of an
    // earlier wall-clock sample, which can precede it on a busy test run.
    let execute_at = room.read().await.monsters["movement_monster"]
        .pending_telegraph
        .as_ref()
        .expect("The species skill must stage a telegraph")
        .execute_at;
    assert!(execute_at >= now + 80);
    tick_world_room(state.clone(), room.clone(), execute_at, false, 0.08).await;
    let boom = packets(&mut rx)
        .into_iter()
        .flat_map(|packet| packet["data"].as_array().cloned().unwrap_or_default())
        .find(|event| event["k"] == "boom")
        .unwrap();
    assert_eq!(boom["monster"], kind);
    assert_eq!(boom["ability"], "species-test");
    assert_eq!(boom["name"], "Species skill");
    {
        let mut current = room.write().await;
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.abilities.clear();
        monster.last_attack_at = now - 10_000;
    }
    tick_world_room(state, room, execute_at + 80, false, 0.08).await;
    let attack = packets(&mut rx)
        .into_iter()
        .flat_map(|packet| packet["data"].as_array().cloned().unwrap_or_default())
        .find(|event| event["k"] == "atk" && event["from"] == "movement_monster")
        .unwrap();
    assert_eq!(attack["monster"], kind);
    assert_eq!(attack["proj"], projectile);
}
