use super::*;

async fn melee_fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let (state, room, tx, rx) = fixture().await;
    let basic = state.find_basic_skill_for_sect("tinhLien");
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["sect"] = json!("tinhLien");
        ch["skills"] = json!({&basic:1});
        ch["hotbar"] = json!([{"t":"skill","id":basic}]);
        ch["lastCombatAt"] = json!(0);
        ch["cooldowns"] = json!({});
        ch["stats"]["speed"] = json!(4.6);
        ch["stats"]["patk"] = json!(1000);
        ch["stats"]["matk"] = json!(1000);
        ch["stats"]["hit"] = json!(100.0);
    }
    {
        let mut current = room.write().await;
        current.players.get_mut("test").unwrap().sect = "tinhLien".into();
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.hp = 1;
        monster.max_hp = 1;
        monster.def = 0;
        monster.effects.clear();
        monster.drops.clear();
        monster.gear_drop = None;
    }
    (state, room, tx, rx)
}

fn attack_events(delivered: &[Value]) -> impl Iterator<Item = &Value> {
    delivered
        .iter()
        .filter(|packet| packet["type"] == "fx")
        .flat_map(|packet| packet["data"].as_array().into_iter().flatten())
        .filter(|event| {
            event["from"] == "test" && matches!(event["k"].as_str(), Some("atk" | "cast" | "hit"))
        })
}

#[tokio::test]
async fn auto_approach_routes_around_canonical_terrain_before_dealing_damage() {
    let (state, room, tx, mut rx) = terrain_fixture((36.0, 10.5), (24.22, 8.47)).await;
    let basic = state.find_basic_skill_for_sect("tinhLien");
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["sect"] = json!("tinhLien");
        ch["skills"] = json!({&basic:1});
        ch["hotbar"] = json!([{"t":"skill","id":basic}]);
        ch["stats"]["speed"] = json!(4.6);
        ch["stats"]["patk"] = json!(1000);
        ch["stats"]["matk"] = json!(1000);
        ch["stats"]["hit"] = json!(100.0);
    }
    room.write().await.players.get_mut("test").unwrap().sect = "tinhLien".into();
    room.write()
        .await
        .monsters
        .get_mut("movement_monster")
        .unwrap()
        .def = 0;
    let terrain = &state.map_terrain["smTinhLien"];
    assert!(!terrain.can_travel((36.0, 10.5), (24.22, 8.47), PLAYER_BODY_RADIUS));
    handle_client_message(&state, &room, "test", 1, &tx, "auto", json!({"on":true})).await;
    packets(&mut rx);
    let now = Utc::now().timestamp_millis();
    let mut reached = false;
    let mut moved = false;
    for frame in 0..400 {
        let before = {
            let current = room.read().await;
            let p = &current.players["test"];
            (p.x, p.y)
        };
        tick_world_room(state.clone(), room.clone(), now + frame * 80, false, 0.08).await;
        let current = room.read().await;
        let p = &current.players["test"];
        assert!(
            terrain.can_occupy(p.x, p.y, PLAYER_BODY_RADIUS),
            "Every authoritative footprint must be clear"
        );
        assert!(terrain.can_travel(before, (p.x, p.y), PLAYER_BODY_RADIUS));
        assert!((p.x - before.0).hypot(p.y - before.1) <= 4.6 * 0.08 + 1e-8);
        moved |= (p.x - before.0).hypot(p.y - before.1) > 0.0001;
        let delivered = packets(&mut rx);
        let distance = (p.x - 24.22).hypot(p.y - 8.47);
        if distance > 1.85 {
            assert!(
                attack_events(&delivered).next().is_none(),
                "Routing cannot attack a distant target"
            );
        }
        if attack_events(&delivered)
            .any(|event| event["k"] == "hit" && event["dmg"].as_i64().unwrap_or(0) > 0)
        {
            assert!(current.monsters["movement_monster"].hp < 100_000);
            reached = true;
            break;
        }
    }
    assert!(moved, "Auto must leave the spawn to approach");
    assert!(
        reached,
        "Auto must route around static terrain and reach melee range"
    );
}

#[tokio::test]
async fn auto_melee_publishes_approach_before_damage_then_chases_the_next_monster() {
    let (state, room, tx, mut rx) = melee_fixture().await;
    let basic = state.find_basic_skill_for_sect("tinhLien");
    let range = state.skills_catalog[&basic]["range"].as_f64().unwrap();
    {
        let mut current = room.write().await;
        let mut next = current.monsters["movement_monster"].clone();
        next.id = "next_monster".into();
        next.x = 24.0;
        next.hp = 100_000;
        next.max_hp = next.hp;
        current.monsters.insert(next.id.clone(), next);
    }
    handle_client_message(&state, &room, "test", 1, &tx, "auto", json!({"on":true})).await;
    packets(&mut rx);

    // A manual cast cannot bypass the same authoritative melee range while
    // the automatic movement is still approaching the target.
    execute_skill_cast(
        &state,
        &room,
        "test",
        1,
        &tx,
        &basic,
        Some("movement_monster".into()),
    )
    .await;
    assert_eq!(room.read().await.monsters["movement_monster"].hp, 1);
    assert!(attack_events(&packets(&mut rx)).next().is_none());

    let now = Utc::now().timestamp_millis();
    let mut approach_frames = 0;
    let mut kill_frame = None;
    for frame in 0..30 {
        let before = {
            let current = room.read().await;
            let p = &current.players["test"];
            (p.x, (18.0 - p.x).hypot(16.0 - p.y))
        };
        tick_world_room(state.clone(), room.clone(), now + frame * 80, false, 0.08).await;
        let delivered = packets(&mut rx);
        let current = room.read().await;
        let p = &current.players["test"];
        if before.1 > 1.85 {
            approach_frames += 1;
            assert!(
                p.x > before.0,
                "The authoritative player must approach the selected monster"
            );
            assert!(
                (p.x - before.0) <= 4.6 * 0.08 + 1e-8,
                "Approaching must obey movement speed"
            );
            assert_eq!(
                current.monsters["movement_monster"].hp, 1,
                "Approaching must not damage a distant monster"
            );
            assert!(attack_events(&delivered).next().is_none());
            let patch = delivered
                .iter()
                .find(|packet| {
                    packet["_op"] == "patch" && packet["players"]["test"]["x"].is_number()
                })
                .expect("Every authoritative chase step must reach the client");
            assert_eq!(patch["players"]["test"]["x"], json!(p.x));
            assert_eq!(patch["players"]["test"]["y"], json!(p.y));
        }
        if current.monsters["movement_monster"].hp == 0 {
            assert!((18.0 - p.x).hypot(16.0 - p.y) <= range + 0.35);
            assert!(attack_events(&delivered)
                .any(|event| event["k"] == "hit" && event["to"] == "movement_monster"));
            kill_frame = Some(frame);
            break;
        }
    }
    assert!(
        approach_frames > 1,
        "The player must visibly travel through several positions before hitting"
    );
    let kill_frame = kill_frame.expect("The automatic attack must kill after reaching melee range");
    let previous_x = room.read().await.players["test"].x;
    tick_world_room(
        state.clone(),
        room.clone(),
        now + (kill_frame + 1) * 80,
        false,
        0.08,
    )
    .await;
    let delivered = packets(&mut rx);
    let current = room.read().await;
    let p = &current.players["test"];
    assert_eq!(p.target_id.as_deref(), Some("next_monster"));
    assert!(
        p.x > previous_x,
        "Killing one monster must begin a new approach to the next target"
    );
    assert_eq!(current.monsters["next_monster"].hp, 100_000);
    assert!(attack_events(&delivered).next().is_none());
    assert!(delivered
        .iter()
        .any(|packet| packet["players"]["test"]["x"] == json!(p.x)));
    assert_eq!(state.db.read().await.characters[&1]["x"], json!(p.x));
}

#[tokio::test]
async fn rooted_auto_melee_cannot_hit_a_distant_monster_from_a_stationary_position() {
    let (state, room, tx, mut rx) = melee_fixture().await;
    let now = Utc::now().timestamp_millis();
    handle_client_message(&state, &room, "test", 1, &tx, "auto", json!({"on":true})).await;
    packets(&mut rx);
    {
        let mut current = room.write().await;
        let p = current.players.get_mut("test").unwrap();
        assert!(combat_effects::apply(
            &state,
            &mut p.effects,
            &json!({"id":"root","durationMs":30_000}),
            1,
            p.max_hp,
            now
        ));
    }
    for frame in 0..4 {
        tick_world_room(state.clone(), room.clone(), now + frame * 80, false, 0.08).await;
        let current = room.read().await;
        let p = &current.players["test"];
        assert_eq!((p.x, p.y), (12.0, 16.0));
        assert_eq!(current.monsters["movement_monster"].hp, 1);
        assert!(attack_events(&packets(&mut rx)).next().is_none());
    }
}

async fn nearby_durable_monster(room: &Arc<RwLock<MapRoom>>) {
    let mut current = room.write().await;
    let p = current.players.get_mut("test").unwrap();
    p.x = 16.5;
    let monster = current.monsters.get_mut("movement_monster").unwrap();
    monster.hp = 100_000;
    monster.max_hp = monster.hp;
}

#[tokio::test]
async fn disabling_auto_clears_its_target_and_stops_nearby_basic_attacks() {
    let (state, room, tx, mut rx) = melee_fixture().await;
    nearby_durable_monster(&room).await;
    handle_client_message(&state, &room, "test", 1, &tx, "auto", json!({"on":true})).await;
    let now = Utc::now().timestamp_millis();
    tick_world_room(state.clone(), room.clone(), now, false, 0.08).await;
    let hp = room.read().await.monsters["movement_monster"].hp;
    assert!(
        hp < 100_000,
        "Explicit auto must still attack a nearby monster"
    );

    handle_client_message(&state, &room, "test", 1, &tx, "auto", json!({"on":false})).await;
    {
        let current = room.read().await;
        assert!(!current.players["test"].auto_combat);
        assert_eq!(current.players["test"].target_id, None);
    }
    assert_eq!(state.db.read().await.characters[&1]["auto"], false);
    packets(&mut rx);
    for frame in 1..8 {
        tick_world_room(state.clone(), room.clone(), now + frame * 800, false, 0.08).await;
        assert_eq!(room.read().await.monsters["movement_monster"].hp, hp);
        assert!(attack_events(&packets(&mut rx)).next().is_none());
    }
}

#[tokio::test]
async fn clearing_manual_target_stops_repeat_but_a_fresh_click_can_attack() {
    let (state, room, tx, mut rx) = melee_fixture().await;
    nearby_durable_monster(&room).await;
    let now = Utc::now().timestamp_millis();
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "target",
        json!({"id":"movement_monster"}),
    )
    .await;
    tick_world_room(state.clone(), room.clone(), now, false, 0.08).await;
    let hp = room.read().await.monsters["movement_monster"].hp;
    assert!(hp < 100_000, "A deliberate manual target must still attack");

    handle_client_message(&state, &room, "test", 1, &tx, "target", json!({"id":null})).await;
    packets(&mut rx);
    for frame in 1..8 {
        tick_world_room(state.clone(), room.clone(), now + frame * 800, false, 0.08).await;
        assert_eq!(room.read().await.monsters["movement_monster"].hp, hp);
        assert!(attack_events(&packets(&mut rx)).next().is_none());
    }
}

#[tokio::test]
async fn idle_near_an_aggressive_monster_does_not_start_player_attacks() {
    let (state, room, _tx, mut rx) = melee_fixture().await;
    nearby_durable_monster(&room).await;
    {
        let mut current = room.write().await;
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.behavior = "aggressive".into();
        monster.aggro_range = 4.0;
        monster.range = 1.8;
        monster.atk = 1;
    }
    let now = Utc::now().timestamp_millis();
    for frame in 0..8 {
        tick_world_room(state.clone(), room.clone(), now + frame * 800, false, 0.08).await;
        let current = room.read().await;
        assert!(!current.players["test"].auto_combat);
        assert_eq!(current.players["test"].target_id, None);
        assert_eq!(current.monsters["movement_monster"].hp, 100_000);
        assert!(attack_events(&packets(&mut rx)).next().is_none());
    }
}

#[tokio::test]
async fn active_pet_waits_for_combat_intent_and_stops_after_explicit_cancellation() {
    for use_auto in [false, true] {
        let (state, room, tx, mut rx) = melee_fixture().await;
        nearby_durable_monster(&room).await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["pets"] = json!({
                "out":"idle-pet",
                "list":[{"uid":"idle-pet","sp":"ngocTho","lv":1,
                    "apt":1,"star":0,"skills":[],"skillLv":{}}]
            });
            ch["svAlly"] = Value::Null;
            ch["svPetAt"] = json!(0);
        }
        room.write().await.players.get_mut("test").unwrap().pet = "idle-pet:ngocTho:1:".into();

        let now = Utc::now().timestamp_millis();
        for frame in 0..4 {
            tick_world_room(state.clone(), room.clone(), now + frame * 1600, false, 0.08).await;
            let current = room.read().await;
            assert!(!current.players["test"].auto_combat);
            assert_eq!(current.players["test"].target_id, None);
            assert_eq!(current.monsters["movement_monster"].hp, 100_000);
            assert!(current.skill_pulses.is_empty());
            assert!(attack_events(&packets(&mut rx)).next().is_none());
            assert_eq!(state.db.read().await.characters[&1]["svPetAt"], 0);
        }

        let (op, data) = if use_auto {
            ("auto", json!({"on":true}))
        } else {
            ("target", json!({"id":"movement_monster"}))
        };
        handle_client_message(&state, &room, "test", 1, &tx, op, data).await;
        packets(&mut rx);
        let active_at = now + 6400;
        tick_world_room(state.clone(), room.clone(), active_at, false, 0.08).await;
        assert!(room.read().await.monsters["movement_monster"].hp < 100_000);
        assert_eq!(
            state.db.read().await.characters[&1]["svPetAt"],
            active_at + 1500,
            "Explicit combat must schedule the active pet at its normal cadence"
        );
        let delivered = packets(&mut rx);
        assert!(
            attack_events(&delivered)
                .filter(|event| event["k"] == "hit" && event["to"] == "movement_monster")
                .count()
                >= 2,
            "Explicit combat must allow both the player's attack and the pet's impact"
        );

        // Queue one legitimate pet impact, then cancel before the pending-impact
        // executor runs. This isolates cancellation from the combat tick cadence.
        let queued_at = active_at + 1600;
        {
            let mut current = room.write().await;
            let mut db = state.db.write().await;
            assert!(current.skill_pulses.is_empty());
            tick_fast_world_progression(&state, &mut current, &mut db, queued_at, false);
            assert_eq!(current.skill_pulses.len(), 1);
            assert_eq!(
                current.skill_pulses[0].definition.as_ref().unwrap()["_companion"],
                true
            );
            assert_eq!(
                current.skill_pulses[0].target.as_deref(),
                Some("movement_monster")
            );
        }
        handle_client_message(&state, &room, "test", 1, &tx, "auto", json!({"on":false})).await;
        handle_client_message(&state, &room, "test", 1, &tx, "target", json!({"id":null})).await;
        packets(&mut rx);
        let before_drain = room.read().await.monsters["movement_monster"].hp;
        crate::systems::combat::execute_pending_pulses(&state, &room, queued_at).await;
        let settled_hp = room.read().await.monsters["movement_monster"].hp;
        assert!(
            settled_hp < before_drain,
            "A previously launched pet impact may finish after cancellation"
        );
        assert!(attack_events(&packets(&mut rx)).any(|event| event["k"] == "hit"));

        for frame in 1..5 {
            tick_world_room(
                state.clone(),
                room.clone(),
                queued_at + frame * 1600,
                false,
                0.08,
            )
            .await;
            let current = room.read().await;
            assert!(!current.players["test"].auto_combat);
            assert_eq!(current.players["test"].target_id, None);
            assert_eq!(current.monsters["movement_monster"].hp, settled_hp);
            assert!(current.skill_pulses.is_empty());
            assert!(attack_events(&packets(&mut rx)).next().is_none());
            assert_eq!(
                state.db.read().await.characters[&1]["svPetAt"],
                queued_at + 1500,
                "Cancellation must prevent new pet pulses after the queued impact drains"
            );
        }
    }
}

#[tokio::test]
async fn queued_repeat_cannot_restore_a_cancelled_target_but_explicit_cast_still_works() {
    for was_auto in [false, true] {
        let (state, room, tx, mut rx) = melee_fixture().await;
        nearby_durable_monster(&room).await;
        let basic = state.find_basic_skill_for_sect("tinhLien");
        {
            let mut current = room.write().await;
            let player = current.players.get_mut("test").unwrap();
            player.auto_combat = was_auto;
            player.target_id = Some("movement_monster".into());
        }
        let (op, data) = if was_auto {
            ("auto", json!({"on":false}))
        } else {
            ("target", json!({"id":null}))
        };
        handle_client_message(&state, &room, "test", 1, &tx, op, data).await;
        packets(&mut rx);

        // This cast was already selected by a prior world tick. Cancellation
        // must still win when its damage commit eventually acquires the room.
        execute_repeated_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            &basic,
            "movement_monster".into(),
            was_auto,
        )
        .await;
        assert_eq!(room.read().await.monsters["movement_monster"].hp, 100_000);
        assert_eq!(room.read().await.players["test"].target_id, None);
        assert!(attack_events(&packets(&mut rx)).next().is_none());

        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            &basic,
            Some("movement_monster".into()),
        )
        .await;
        assert!(room.read().await.monsters["movement_monster"].hp < 100_000);
        assert!(attack_events(&packets(&mut rx)).any(|event| event["k"] == "hit"));
    }
}

#[tokio::test]
async fn delayed_multihit_damage_does_not_restore_a_cancelled_attack_target() {
    let (state, room, tx, mut rx) = fixture().await;
    nearby_durable_monster(&room).await;
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["skills"]["th_phiKiem"] = json!(1);
        ch["stats"]["patk"] = json!(1000);
        ch["stats"]["matk"] = json!(1000);
        ch["stats"]["hit"] = json!(100.0);
    }
    {
        let mut current = room.write().await;
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.def = 0;
        monster.atk = 1;
    }
    execute_skill_cast(
        &state,
        &room,
        "test",
        1,
        &tx,
        "th_phiKiem",
        Some("movement_monster".into()),
    )
    .await;
    let first_hp = room.read().await.monsters["movement_monster"].hp;
    assert!(first_hp < 100_000);
    assert_eq!(room.read().await.skill_pulses.len(), 2);
    handle_client_message(&state, &room, "test", 1, &tx, "target", json!({"id":null})).await;

    let now = Utc::now().timestamp_millis();
    crate::systems::combat::execute_pending_pulses(&state, &room, now + 1000).await;
    let after_hp = room.read().await.monsters["movement_monster"].hp;
    assert!(
        after_hp < first_hp,
        "Previously launched impacts must still deal damage"
    );
    assert_eq!(room.read().await.players["test"].target_id, None);
    assert!(room.read().await.skill_pulses.is_empty());
    packets(&mut rx);
    tick_world_room(state.clone(), room.clone(), now + 2000, false, 0.08).await;
    assert_eq!(room.read().await.monsters["movement_monster"].hp, after_hp);
    assert!(attack_events(&packets(&mut rx)).next().is_none());
}

#[tokio::test]
async fn ordinary_monster_drops_a_player_outside_its_spawn_territory_and_returns() {
    let (state, room, _tx, _rx) = melee_fixture().await;
    {
        let mut current = room.write().await;
        current.players.get_mut("test").unwrap().x = 34.0;
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.x = 32.0;
        monster.speed = 2.4;
        monster.range = 1.3;
        monster.behavior = "aggressive".into();
        monster.aggro_range = 4.5;
        monster.target_session = Some("test".into());
    }
    tick_world_room(
        state,
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.08,
    )
    .await;
    let current = room.read().await;
    let monster = &current.monsters["movement_monster"];
    assert_eq!(monster.target_session, None);
    assert!(
        monster.x < 32.0,
        "A disengaged monster must move back toward its spawn"
    );
    assert_eq!((monster.patrol_x, monster.patrol_y), (18.0, 16.0));
}

#[tokio::test]
async fn returning_ordinary_monster_does_not_reacquire_a_player_outside_its_territory() {
    let (state, room, _tx, _rx) = melee_fixture().await;
    {
        let mut current = room.write().await;
        current.players.get_mut("test").unwrap().x = 34.0;
        let monster = current.monsters.get_mut("movement_monster").unwrap();
        monster.x = 29.9;
        monster.speed = 2.4;
        monster.range = 1.3;
        monster.behavior = "aggressive".into();
        monster.aggro_range = 4.5;
        monster.target_session = None;
        monster.patrol_x = 18.0;
        monster.patrol_y = 16.0;
    }
    tick_world_room(
        state,
        room.clone(),
        Utc::now().timestamp_millis(),
        false,
        0.08,
    )
    .await;
    let current = room.read().await;
    let monster = &current.monsters["movement_monster"];
    assert_eq!(monster.target_session, None);
    assert!(
        monster.x < 29.9,
        "Returning must not become another chase at the leash edge"
    );
}
