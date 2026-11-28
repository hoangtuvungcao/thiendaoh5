use super::*;
use std::collections::HashMap;

const NOW: i64 = 1_800_000_000_000;

fn fixture() -> (
    Arc<AppState>,
    PersistentDb,
    MapRoom,
    Vec<mpsc::UnboundedReceiver<String>>,
) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    let mut players = HashMap::new();
    let mut receivers = vec![];
    for (aid, sid, name, x) in [
        (1, "one", "One", 20.),
        (2, "two", "Two", 22.),
        (3, "three", "Three", 24.),
    ] {
        let (tx, rx) = mpsc::unbounded_channel();
        receivers.push(rx);
        let mut p = crate::state::test_support::player(aid, tx);
        p.session_id = sid.into();
        p.name = name.into();
        p.x = x;
        p.y = 20.;
        p.hp = 300;
        p.mp = 80;
        p.realm = 1;
        p.layer = 9;
        players.insert(sid.into(), p);
        state.active_sessions.insert(aid, sid.into());
        db.characters.insert(
            aid,
            json!({"name":name,"realm":1,"layer":9,"map":"vanKhe","line":1,
            "instance":"","hp":300,"mp":80,"stats":{"maxHp":500,"maxMp":100},
            "inventory":[{"id":"test","qty":7}],"mail":[],"pk":4,"tuVi":123,"linhThach":456}),
        );
    }
    let room = MapRoom {
        room_id: "room_vanKhe_1".into(),
        map_id: "vanKhe".into(),
        line: 1,
        players,
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 4,
        skill_pulses: vec![],
        arena: None,
    };
    (state, db, room, receivers)
}
fn start(state: &AppState, db: &mut PersistentDb, room: &mut MapRoom) -> Round {
    ask(state, db, room, "one", 1, &json!({"name":"Two"}), NOW).unwrap();
    reply(
        state,
        db,
        room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW,
    )
    .unwrap();
    load(db).unwrap().rounds.values().next().unwrap().clone()
}

#[test]
fn invitation_binds_both_sessions_and_cannot_be_forged_or_replayed() {
    let (state, mut db, mut room, _rx) = fixture();
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW
    )
    .is_err());
    ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW,
    )
    .unwrap();
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "three",
        3,
        &json!({"from":"One","accept":true}),
        NOW
    )
    .is_err());
    state.active_sessions.insert(1, "new-one".into());
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW
    )
    .is_err());
    state.active_sessions.insert(1, "one".into());
    reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW,
    )
    .unwrap();
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW
    )
    .is_err());
    assert_eq!(load(&db).unwrap().rounds.len(), 1);
}

#[test]
fn acceptance_rechecks_expiry_distance_level_and_combat() {
    let (state, mut db, mut room, _rx) = fixture();
    ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW,
    )
    .unwrap();
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW + INVITE
    )
    .is_err());
    ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW + INVITE,
    )
    .unwrap();
    room.players.get_mut("two").unwrap().x = 40.;
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW + INVITE
    )
    .is_err());
    room.players.get_mut("two").unwrap().x = 22.;
    db.characters.get_mut(&2).unwrap()["lastHurtAt"] = json!(NOW + INVITE);
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW + INVITE
    )
    .is_err());
    db.characters.get_mut(&2).unwrap()["lastHurtAt"] = json!(0);
    db.characters.get_mut(&2).unwrap()["realm"] = json!(0);
    db.characters.get_mut(&2).unwrap()["layer"] = json!(1);
    assert!(reply(
        &state,
        &mut db,
        &mut room,
        "two",
        2,
        &json!({"from":"One","accept":true}),
        NOW + INVITE
    )
    .is_err());
}

#[test]
fn admission_is_countdown_then_mutual_opponent_and_physical_room_only() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    assert_eq!(can_attack(&db, &room, 1, 2, r.starts - 1), Some(false));
    assert_eq!(can_attack(&db, &room, 1, 2, r.starts), Some(true));
    assert_eq!(can_attack(&db, &room, 2, 1, r.starts), Some(true));
    assert_eq!(can_attack(&db, &room, 1, 3, r.starts), Some(false));
    assert_eq!(can_attack(&db, &room, 3, 1, r.starts), None);
    assert_eq!(can_attack(&db, &room, 1, 2, r.ends), Some(false));
    room.room_id = "room_vanKhe_2".into();
    assert_eq!(can_attack(&db, &room, 1, 2, r.starts), Some(false));
}

#[test]
fn ko_restores_resources_and_changes_no_progression_or_rewards() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    let before = db.characters[&2].clone();
    assert!(note_hit(&mut db, 1, 2, 300, 0, r.starts).unwrap());
    room.players.get_mut("two").unwrap().hp = 1;
    room.players.get_mut("two").unwrap().mp = 3;
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(room.players["two"].hp, 300);
    assert_eq!(room.players["two"].mp, 80);
    assert!(!active(&db.characters[&2], r.starts));
    for key in ["inventory", "mail", "pk", "tuVi", "linhThach"] {
        assert_eq!(db.characters[&2][key], before[key], "{key}");
    }
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .winner,
        Some(1)
    );
    room.players.get_mut("two").unwrap().hp = 250;
    checkpoint_room(&state, &mut db, &mut room, r.starts + 1).unwrap();
    assert_eq!(
        room.players["two"].hp, 250,
        "settlement must not replay a heal"
    );
}

#[test]
fn outsider_actual_damage_interrupts_but_absorbed_zero_damage_does_not() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    assert!(!note_hit(&mut db, 3, 1, 300, 300, r.starts).unwrap());
    assert!(load(&db).unwrap().rounds[&r.id].pending.is_none());
    assert!(!note_hit(&mut db, 3, 1, 300, 290, r.starts).unwrap());
    room.players.get_mut("one").unwrap().hp = 290;
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    let out = load(&db).unwrap().rounds[&r.id].pending.clone().unwrap();
    assert_eq!(out.reason, "hit");
    assert_eq!(out.winner, None);
    assert_eq!(room.players["one"].hp, 300);
}

#[test]
fn first_terminal_event_cannot_be_replaced_by_quit_or_reflection() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    note_hit(&mut db, 1, 2, 300, 0, r.starts).unwrap();
    note_hit(&mut db, 2, 1, 300, 0, r.starts).unwrap();
    quit(&state, &mut db, &mut room, "one", 1, r.starts).unwrap();
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .winner,
        Some(1)
    );
}

#[test]
fn boundary_uses_public_tolerance_and_resets_full_grace_on_return() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    room.players.get_mut("one").unwrap().x = r.x + r.r + 0.34;
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(load(&db).unwrap().rounds[&r.id].fighters[0].out_at, 0);
    room.players.get_mut("one").unwrap().x = r.x + r.r + 0.36;
    checkpoint_room(&state, &mut db, &mut room, r.starts + 1).unwrap();
    assert_eq!(
        load(&db).unwrap().rounds[&r.id].fighters[0].out_at,
        r.starts + 1 + GRACE
    );
    room.players.get_mut("one").unwrap().x = r.x;
    checkpoint_room(&state, &mut db, &mut room, r.starts + GRACE).unwrap();
    room.players.get_mut("one").unwrap().x = r.x + r.r + 1.;
    checkpoint_room(&state, &mut db, &mut room, r.starts + GRACE + 1).unwrap();
    checkpoint_room(&state, &mut db, &mut room, r.starts + 2 * GRACE + 1).unwrap();
    let b = load(&db).unwrap();
    let out = b.rounds[&r.id].pending.as_ref().unwrap();
    assert_eq!(out.reason, "out");
    assert_eq!(out.winner, Some(2));
}

#[test]
fn timeout_compares_ratios_and_public_one_percent_draw_threshold() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    room.players.get_mut("one").unwrap().max_hp = 1000;
    room.players.get_mut("one").unwrap().hp = 600;
    room.players.get_mut("two").unwrap().hp = 299;
    checkpoint_room(&state, &mut db, &mut room, r.ends).unwrap();
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .winner,
        None
    );
    let a = &room.players["one"];
    let mut b = room.players["two"].clone();
    b.hp = 100;
    assert_eq!(timeout(a, &b), Some(1));
}

#[test]
fn disconnect_and_login_restore_both_fighters_and_project_opponent_once() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    room.players.get_mut("one").unwrap().hp = 1;
    room.players.get_mut("two").unwrap().hp = 2;
    assert!(restore_character(&state, &mut db, 1, r.starts).unwrap());
    assert_eq!(db.characters[&1]["hp"], 300);
    assert_eq!(db.characters[&2]["hp"], 300);
    assert!(db.characters[&2]["svSparReturn"].is_object());
    room.players.remove("one");
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(room.players["two"].hp, 300);
    assert!(!restore_character(&state, &mut db, 1, r.starts).unwrap());
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    state.active_sessions.remove(&1);
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .winner,
        Some(2)
    );
}

#[test]
fn private_room_stale_line_duplicate_and_fast_invites_fail() {
    let (state, mut db, mut room, _rx) = fixture();
    room.room_id = "room_vanKhe_wforged_1".into();
    assert!(ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW
    )
    .is_err());
    room.room_id = "room_vanKhe_1".into();
    db.characters.get_mut(&2).unwrap()["line"] = json!(2);
    assert!(ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW
    )
    .is_err());
    db.characters.get_mut(&2).unwrap()["line"] = json!(1);
    ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW,
    )
    .unwrap();
    assert!(ask(
        &state,
        &mut db,
        &mut room,
        "one",
        1,
        &json!({"name":"Two"}),
        NOW + 1
    )
    .is_err());
}

#[test]
fn orphaned_mirror_recovers_without_rewards_and_deadline_keeps_protection() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    assert!(active(&db.characters[&1], r.ends + 99_999));
    db.liveops_state.remove(KEY);
    assert_eq!(can_attack(&db, &room, 1, 2, r.starts), Some(false));
    db.characters.get_mut(&1).unwrap()["hp"] = json!(0);
    assert!(restore_character(&state, &mut db, 1, r.ends).unwrap());
    assert_eq!(db.characters[&1]["hp"], 300);
    assert_eq!(db.characters[&1]["mail"], json!([]));
}

#[tokio::test]
async fn buffered_acceptance_rolls_back_resources_book_and_packets() {
    let (state, db, mut room, mut receivers) = fixture();
    *state.db.write().await = db;
    crate::ws::commit_room_change(&state, &mut room, |db, room| {
        ask(&state, db, room, "one", 1, &json!({"name":"Two"}), NOW)
    })
    .await
    .unwrap();
    for rx in &mut receivers {
        while rx.try_recv().is_ok() {}
    }
    let before = state.db.read().await.liveops_state[KEY].clone();
    let result: Result<()> = crate::ws::commit_room_change(&state, &mut room, |db, room| {
        reply(
            &state,
            db,
            room,
            "two",
            2,
            &json!({"from":"One","accept":true}),
            NOW,
        )?;
        room.players.get_mut("one").unwrap().hp = 1;
        Err(anyhow!("reject staged acceptance"))
    })
    .await;
    assert!(result.is_err());
    assert_eq!(room.players["one"].hp, 300);
    assert_eq!(state.db.read().await.liveops_state[KEY], before);
    assert!(receivers.iter_mut().all(|rx| rx.try_recv().is_err()));
}

#[test]
fn monster_hits_interrupt_and_fatal_environment_damage_is_not_a_real_death() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    assert!(!note_hit(&mut db, 0, 1, 300, 290, r.starts).unwrap());
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .reason,
        "hit"
    );
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    note_hit(&mut db, 0, 1, 300, 0, r.starts).unwrap();
    room.players.get_mut("one").unwrap().hp = 0;
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(room.players["one"].hp, 300);
    assert_eq!(room.players["one"].dead_at, 0);
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .winner,
        Some(2)
    );
}

#[test]
fn travel_settles_from_destination_even_when_original_room_is_empty() {
    let (state, mut db, mut room, _rx) = fixture();
    let r = start(&state, &mut db, &mut room);
    room.players.remove("two");
    room.players.remove("three");
    room.room_id = "room_bichThao_1".into();
    room.map_id = "bichThao".into();
    db.characters.get_mut(&1).unwrap()["map"] = json!("bichThao");
    room.players.get_mut("one").unwrap().hp = 1;
    checkpoint_room(&state, &mut db, &mut room, r.starts).unwrap();
    assert_eq!(room.players["one"].hp, 300);
    assert_eq!(db.characters[&1]["map"], "bichThao");
    assert_eq!(
        load(&db).unwrap().rounds[&r.id]
            .pending
            .as_ref()
            .unwrap()
            .winner,
        Some(2)
    );
    assert!(db.characters[&2]["svSparReturn"].is_object());
}

#[test]
fn settlement_restores_only_preexisting_unexpired_effects() {
    let (state, mut db, mut room, _rx) = fixture();
    let original = super::super::combat_effects::CombatEffect {
        id: "bleed".into(),
        until: NOW + 60_000,
        stacks: 1,
        shield: 0.,
        next_tick: NOW + 1000,
        dot_sources: vec![],
    };
    room.players
        .get_mut("one")
        .unwrap()
        .effects
        .insert("bleed".into(), original);
    let r = start(&state, &mut db, &mut room);
    room.players.get_mut("one").unwrap().effects.clear();
    quit(&state, &mut db, &mut room, "one", 1, r.starts).unwrap();
    assert!(room.players["one"].effects.contains_key("bleed"));
    assert_eq!(room.players["one"].effects["bleed"].until, NOW + 60_000);
    assert_eq!(db.characters[&1]["effects"].as_array().unwrap().len(), 1);
}

#[tokio::test]
async fn native_pvp_ko_bypasses_safe_map_only_for_pair_and_never_awards_pk() {
    let (mut state, db, mut room, mut receivers) = fixture();
    Arc::get_mut(&mut state)
        .unwrap()
        .maps
        .get_mut("vanKhe")
        .unwrap()["safe"] = json!(true);
    *state.db.write().await = db;
    let r = crate::ws::commit_room_change(&state, &mut room, |db, room| {
        db.characters.get_mut(&1).unwrap()["stats"]["patk"] = json!(1_000_000);
        Ok(start(&state, db, room))
    })
    .await
    .unwrap();
    assert!(super::super::pvp::protected_map(&state, &room));
    room.players.get_mut("two").unwrap().hp = 1;
    let before = state.db.read().await.characters[&1].clone();
    for rx in &mut receivers {
        while rx.try_recv().is_ok() {}
    }
    let def = json!({"power":1000,"shape":{"kind":"single"},"range":6,"element":"kim"});
    assert!(
        !super::super::pvp::apply_pvp_hits(
            &state,
            &mut room,
            "one",
            1,
            "test",
            &def,
            1,
            24.,
            20.,
            0.,
            1,
            Some("three"),
            r.starts
        )
        .await
    );
    assert!(
        super::super::pvp::apply_pvp_hits(
            &state,
            &mut room,
            "one",
            1,
            "test",
            &def,
            1,
            22.,
            20.,
            0.,
            1,
            Some("two"),
            r.starts
        )
        .await
    );
    assert_eq!(room.players["two"].hp, 300);
    assert_eq!(room.players["two"].dead_at, 0);
    assert_eq!(room.players["three"].hp, 300);
    let db = state.db.read().await;
    for key in ["pk", "tuVi", "linhThach", "mail", "inventory"] {
        assert_eq!(db.characters[&1][key], before[key], "{key}");
    }
    assert!(!active(&db.characters[&1], r.starts));
    for rx in &mut receivers {
        while let Ok(raw) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&raw).unwrap();
            assert_ne!(packet["type"], "died");
        }
    }
}

#[tokio::test]
async fn native_pvp_failed_storage_rolls_back_ko_match_and_all_success_packets() {
    let (state, db, mut room, mut receivers) = fixture();
    *state.db.write().await = db;
    let r = crate::ws::commit_room_change(&state, &mut room, |db, room| {
        db.characters.get_mut(&1).unwrap()["stats"]["patk"] = json!(1_000_000);
        Ok(start(&state, db, room))
    })
    .await
    .unwrap();
    room.players.get_mut("two").unwrap().hp = 1;
    let before = serde_json::to_value(&*state.db.read().await).unwrap();
    let disk = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
    std::fs::create_dir(state.data_dir.join("runtime_db.json.tmp")).unwrap();
    for rx in &mut receivers {
        while rx.try_recv().is_ok() {}
    }
    let def = json!({"power":1000,"shape":{"kind":"single"},"range":6,"element":"kim"});
    assert!(
        !super::super::pvp::apply_pvp_hits(
            &state,
            &mut room,
            "one",
            1,
            "test",
            &def,
            1,
            22.,
            20.,
            0.,
            1,
            Some("two"),
            r.starts
        )
        .await
    );
    assert_eq!(room.players["two"].hp, 1);
    assert_eq!(room.players["two"].dead_at, 0);
    assert_eq!(
        serde_json::to_value(&*state.db.read().await).unwrap(),
        before
    );
    assert_eq!(
        std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
        disk
    );
    assert!(receivers.iter_mut().all(|rx| rx.try_recv().is_err()));
}
