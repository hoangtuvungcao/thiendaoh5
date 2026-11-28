use super::*;

const NOW: i64 = 1_800_000_000_000;

fn member() -> Member {
    Member {
        back: json!({"map":"lacPhong","x":26.5,"y":27.5}),
        training: false,
        dead: false,
        left: false,
        contribution: 0,
        last_credit: 0,
        attack: 0,
        guard: 0,
        chose: None,
        vote: None,
        banked: 0,
        missed: Value::Null,
        receipts: vec![],
    }
}
fn run(id: &str) -> Run {
    let spec = dungeon(id, NOW).unwrap();
    Run {
        id: "wvtest".into(),
        vault: id.into(),
        map: spec["map"].as_str().unwrap().into(),
        spec,
        diff: "normal".into(),
        level: 60,
        started: NOW,
        ends: NOW + 720_000,
        phase: "prep".into(),
        until: NOW + PREP,
        step: 0,
        completed: 0,
        floor: 1,
        voting: false,
        outcome: String::new(),
        returned: false,
        last_tick: NOW,
        guard_until: 0,
        pillars: vec![],
        escort_at: 0.,
        escort_hp: 100.,
        escort_blocked: false,
        next_hazard: 0,
        hazard_at: 0,
        hazard_index: 0,
        members: BTreeMap::from([(1, member()), (2, member())]),
        mobs: BTreeMap::new(),
    }
}
fn character(r: &Run) -> Value {
    let mut ch = json!({"name":"Vault test","sect":"thaiHu","realm":6,"layer":7,"map":r.map,"instance":r.id,"line":1,"hp":500,"mp":100,"stats":{"maxHp":500,"maxMp":100},"inventory":[],"mail":[]});
    mirror(&mut ch, r, &r.members[&1]);
    ch
}
fn room(r: &Run) -> (MapRoom, mpsc::UnboundedReceiver<String>) {
    let (tx, rx) = mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(1, tx);
    p.session_id = "one".into();
    p.x = 24.;
    p.y = 29.;
    (
        MapRoom {
            room_id: format!("room_{}_{}_1", r.map, r.id),
            map_id: r.map.clone(),
            line: 1,
            players: HashMap::from([("one".into(), p)]),
            monsters: HashMap::new(),
            zones: HashMap::new(),
            next_short_n: 2,
            skill_pulses: vec![],
            arena: None,
        },
        rx,
    )
}

#[test]
fn empty_rewards_are_explicit_and_public_difficulty_is_preserved() {
    for id in ["phongLo", "tranYeuThap"] {
        let r = run(id);
        assert_eq!(r.spec["reward"], json!([]));
        assert!(clear_items(&r, NOW).unwrap().is_empty());
    }
    let mut r = run("huyetYMatThat");
    assert_eq!(clear_items(&r, r.ends - 1).unwrap()[0]["qty"], 3);
    assert_eq!(clear_items(&r, NOW).unwrap()[0]["qty"], 5);
    r.diff = "hard".into();
    assert_eq!(clear_items(&r, NOW).unwrap()[0]["qty"], 6);
    assert!(difficulty("forged").is_err());
}

#[test]
fn content_dates_and_guild_gate_fail_closed() {
    assert!(dungeon("tinhKieu", NOW).is_err());
    assert!(dungeon("tongMonThu", NOW).is_err());
    assert!(dungeon("missing", NOW).is_err());
}

#[test]
fn contribution_requires_real_amount_and_distinct_seconds() {
    let mut m = member();
    credit(&mut m, 0, NOW);
    assert_eq!(m.contribution, 0);
    for i in 0..20 {
        credit(&mut m, 1, NOW + i);
    }
    assert_eq!(m.contribution, 1);
    credit(&mut m, 1, NOW + 1000);
    credit(&mut m, 1, NOW + 2000);
    credit(&mut m, 1, NOW + 3000);
    assert_eq!(m.contribution, 3);
    m.dead = true;
    m.contribution = 0;
    credit(&mut m, 50, NOW + 4000);
    assert_eq!(m.contribution, 0);
    m.dead = false;
    m.left = true;
    credit(&mut m, 50, NOW + 5000);
    assert_eq!(m.contribution, 0);
}

#[test]
fn modifiers_and_spectating_require_physical_native_admission() {
    let mut r = run("phongLo");
    r.members.get_mut(&1).unwrap().attack = 2;
    r.members.get_mut(&1).unwrap().guard = 1;
    let mut ch = character(&r);
    let mods = modifiers(&ch, NOW);
    assert_eq!(mods["patkPct"], 0.16);
    assert_eq!(mods["matkPct"], 0.16);
    assert_eq!(mods["dmgTakenPct"], -0.08);
    assert!(suppress_revive(&ch, NOW));
    ch["instance"] = json!("other");
    assert!(modifiers(&ch, NOW).is_empty());
    assert!(!suppress_revive(&ch, NOW));
    ch["instance"] = json!(r.id);
    assert!(modifiers(&ch, r.ends).is_empty());
    assert!(!suppress_revive(&ch, r.ends));
}

#[test]
fn legacy_budget_is_not_reset_by_native_migration() {
    let mut ch = json!({"svActivityDay":{"day":day(NOW),"huyetYMatThat":2}});
    assert_eq!(used(&ch, "huyetYMatThat", NOW), 2);
    use_run(&mut ch, "huyetYMatThat", NOW);
    assert_eq!(used(&ch, "huyetYMatThat", NOW), 3);
    assert_eq!(used(&ch, "huyetYMatThat", NOW + DAY), 0);
}

#[test]
fn client_packet_has_real_run_id_catalog_id_phases_and_choice_identity() {
    let mut r = run("phongLo");
    r.members.get_mut(&1).unwrap().chose = Some("guard".into());
    let p = packet(&r, 1);
    assert_eq!(p["id"], "wvtest");
    assert_eq!(p["vault"], "phongLo");
    assert_eq!(p["survival"]["chose"], "guard");
    r.phase = "battle".into();
    assert_eq!(packet(&r, 1)["phase"], "wave");
    assert_eq!(packet(&r, 1)["survival"]["until"], 0);
    r.step = 4;
    assert_eq!(packet(&r, 1)["phase"], "boss");
    terminal(&mut r, "cleared", NOW);
    assert_eq!(packet(&r, 1)["phase"], "won");
    assert_eq!(packet(&r, 1)["endsAt"], NOW + EXIT);
}

#[test]
fn mail_receipts_are_idempotent_and_preserve_old_mail() {
    let mut ch = json!({"mail":[{"id":"old","items":[]}]});
    mail(
        &mut ch,
        "test",
        vec![json!({"id":"hoaTuy","qty":1})],
        NOW,
        "Test",
    )
    .unwrap();
    let saved = ch.clone();
    mail(
        &mut ch,
        "test",
        vec![json!({"id":"hoaTuy","qty":999})],
        NOW + 1,
        "Forged",
    )
    .unwrap();
    assert_eq!(ch, saved);
    assert_eq!(ch["mail"].as_array().unwrap().len(), 2);
}

#[test]
fn book_validation_rejects_cross_run_monsters_and_bad_hp() {
    let mut b = Book::default();
    let mut r = run("phongLo");
    r.mobs.insert(
        "vlt:other:0:0".into(),
        Mob {
            id: "vlt:other:0:0".into(),
            kind: "thiQuy".into(),
            x: 1.,
            y: 1.,
            hp: 10,
            max_hp: 10,
            atk: 1,
            def: 0,
            triggered: vec![],
            cooldowns: HashMap::new(),
            enraged: false,
        },
    );
    b.runs.insert(r.id.clone(), r);
    let mut db = PersistentDb::default();
    save(&mut db, &b).unwrap();
    assert!(load(&db).is_err());
}

#[test]
fn path_interpolation_uses_distance_and_clamps_endpoint() {
    let p = [(0., 0.), (3., 0.), (3., 4.)];
    assert_eq!(path_length(&p), 7.);
    assert_eq!(path_at(&p, 5.), (3., 2.));
    assert_eq!(path_at(&p, 99.), (3., 4.));
}

#[test]
fn waves_guard_and_boss_restore_from_durable_book() {
    let state = crate::state::test_support::state();
    let mut r = run("phongLo");
    start_stage(&state, &mut r, NOW).unwrap();
    assert_eq!(r.mobs.len(), 8);
    assert_eq!(r.phase, "battle");
    r.step = 2;
    start_stage(&state, &mut r, NOW).unwrap();
    assert_eq!(r.guard_until, NOW + GUARD);
    assert_eq!(r.pillars, vec![100., 100.]);
    r.step = 4;
    start_stage(&state, &mut r, NOW).unwrap();
    assert_eq!(r.mobs.len(), 1);
    assert_eq!(r.mobs.values().next().unwrap().kind, "phongLoGiamSu");
    let mut db = PersistentDb::default();
    let mut b = Book::default();
    b.runs.insert(r.id.clone(), r.clone());
    save(&mut db, &b).unwrap();
    let restored = load(&db).unwrap();
    assert_eq!(
        restored.runs[&r.id].mobs.values().next().unwrap().hp,
        r.mobs.values().next().unwrap().hp
    );
}

#[test]
fn checkpoint_rewards_require_life_contribution_and_paid_entry_and_pay_once() {
    let state = crate::state::test_support::state();
    let mut r = run("phongLo");
    r.members.insert(3, member());
    r.members.insert(4, member());
    r.members.get_mut(&1).unwrap().contribution = 3;
    r.members.get_mut(&2).unwrap().dead = true;
    r.members.get_mut(&3).unwrap().training = true;
    let mut db = PersistentDb::default();
    for aid in 1..=4 {
        db.characters.insert(aid, character(&r));
    }
    bank(&state, &mut db, &mut r, 2, NOW).unwrap();
    assert_eq!(r.members[&1].banked, 2);
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
    assert_eq!(r.members[&2].missed["reason"], "dead");
    assert_eq!(r.members[&3].missed["reason"], "training");
    assert_eq!(r.members[&4].missed["reason"], "score");
    let before = db.characters[&1]["mail"].clone();
    bank(&state, &mut db, &mut r, 2, NOW + 1000).unwrap();
    assert_eq!(db.characters[&1]["mail"], before);
    r.members.get_mut(&1).unwrap().dead = true;
    bank(&state, &mut db, &mut r, 4, NOW + 2000).unwrap();
    assert_eq!(r.members[&1].banked, 2);
    assert_eq!(db.characters[&1]["mail"], before);
}

#[test]
fn majority_vote_timeout_withdraws_and_never_spawns_next_stage() {
    let state = crate::state::test_support::state();
    state.active_sessions.insert(1, "one".into());
    let mut r = run("phongLo");
    r.phase = "rest".into();
    r.completed = 2;
    r.step = 1;
    r.until = NOW;
    r.voting = true;
    r.members.get_mut(&1).unwrap().vote = Some(true);
    let (mut room, _rx) = room(&r);
    let mut db = PersistentDb::default();
    db.characters.insert(1, character(&r));
    db.characters.insert(2, character(&r));
    update_run(&state, &mut db, &mut room, &mut r, NOW).unwrap();
    assert_eq!(r.outcome, "withdraw");
    assert!(r.mobs.is_empty());
    assert_eq!(r.step, 1);
}

#[test]
fn authoritative_damage_and_real_allied_heal_survive_projection_rebuild() {
    let state = crate::state::test_support::state();
    state.active_sessions.insert(1, "one".into());
    let mut r = run("phongLo");
    start_stage(&state, &mut r, NOW).unwrap();
    let id = r.mobs.keys().next().unwrap().clone();
    r.mobs.get_mut(&id).unwrap().hp = 100;
    let mut projected = project(&state, &r.mobs[&id], NOW);
    projected.hp = 99999;
    let mut db = PersistentDb::default();
    db.characters.insert(1, character(&r));
    db.characters.insert(2, character(&r));
    let mut b = Book::default();
    b.runs.insert(r.id.clone(), r.clone());
    save(&mut db, &b).unwrap();
    assert_eq!(
        monster_damage(&state, &mut db, &r.map, &r.id, 99, &mut projected, 20, NOW).unwrap(),
        Some(0)
    );
    assert_eq!(
        monster_damage(&state, &mut db, &r.map, &r.id, 1, &mut projected, 20, NOW).unwrap(),
        Some(20)
    );
    assert_eq!(projected.hp, 80);
    record_heal(&mut db, &r.map, &r.id, 1, 1, 50, NOW + 1000).unwrap();
    assert_eq!(load(&db).unwrap().runs[&r.id].members[&1].contribution, 1);
    record_heal(&mut db, &r.map, &r.id, 1, 2, 0, NOW + 1000).unwrap();
    record_heal(&mut db, &r.map, &r.id, 1, 2, 50, NOW + 1000).unwrap();
    assert_eq!(load(&db).unwrap().runs[&r.id].members[&1].contribution, 2);
    let restored = load(&db).unwrap();
    assert_eq!(project(&state, &restored.runs[&r.id].mobs[&id], NOW).hp, 80);
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            &r.map,
            &r.id,
            1,
            &mut projected,
            999,
            NOW + 2000
        )
        .unwrap(),
        Some(80)
    );
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            &r.map,
            &r.id,
            1,
            &mut projected,
            999,
            NOW + 3000
        )
        .unwrap(),
        Some(0)
    );
    assert_eq!(db.characters[&1]["mail"], json!([]));
}

#[test]
fn guard_requires_elapsed_hold_and_collapse_applies_real_server_hp() {
    let state = crate::state::test_support::state();
    let mut r = run("phongLo");
    r.step = 2;
    start_stage(&state, &mut r, NOW).unwrap();
    let (mut room, _rx) = room(&r);
    let mut db = PersistentDb::default();
    db.characters.insert(1, character(&r));
    for m in r.mobs.values_mut() {
        m.hp = 0;
    }
    assert!(!stage_hazards(&state, &mut db, &mut room, &mut r, NOW + GUARD - 1).unwrap());
    assert!(stage_hazards(&state, &mut db, &mut room, &mut r, NOW + GUARD).unwrap());
    r.step = 3;
    start_stage(&state, &mut r, NOW).unwrap();
    r.hazard_at = NOW + 1;
    r.hazard_index = 0;
    let xy = &state.maps["phongLo"]["vault"]["floor"][0];
    let p = room.players.get_mut("one").unwrap();
    p.x = xy[0].as_f64().unwrap();
    p.y = xy[1].as_f64().unwrap();
    stage_hazards(&state, &mut db, &mut room, &mut r, NOW + 1).unwrap();
    assert_eq!(room.players["one"].hp, 250);
    assert_eq!(db.characters[&1]["hp"], 250);
}

#[test]
fn tower_rewards_have_weekly_record_receipts_and_35_seal_cap() {
    let state = crate::state::test_support::state();
    let mut r = run("tranYeuThap");
    let mut db = PersistentDb::default();
    db.characters.insert(1, character(&r));
    db.characters.insert(2, character(&r));
    for floor in 1..=36 {
        r.floor = floor;
        tower_reward(&state, &mut db, &mut r, NOW).unwrap();
    }
    let ch = &db.characters[&1];
    assert_eq!(ch["tower"]["weekBest"], 36);
    assert_eq!(ch["tower"]["weekHon"], 35);
    assert_eq!(ch["mail"].as_array().unwrap().len(), 36);
    assert_eq!(
        ch["mail"]
            .as_array()
            .unwrap()
            .iter()
            .flat_map(|m| m["items"].as_array().unwrap())
            .filter(|i| i["id"] == "honAnVuongLam")
            .count(),
        35
    );
    tower_reward(&state, &mut db, &mut r, NOW).unwrap();
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 36);
}

#[test]
fn sweep_xp_matches_public_interpolation_and_kill_units() {
    assert_eq!(sweep_tuvi(0, 150), 90_000);
    assert_eq!(sweep_tuvi(18, 150), 198_660);
    assert_eq!(sweep_tuvi(45, 150), 423_000);
    assert!(sweep_tuvi(30, 300) > sweep_tuvi(30, 150));
}

#[tokio::test]
async fn failed_room_transaction_rolls_back_banked_mail_and_never_emits_success() {
    let state = crate::state::test_support::state();
    state.active_sessions.insert(1, "one".into());
    let mut r = run("phongLo");
    r.members.get_mut(&1).unwrap().contribution = 3;
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, character(&r));
        db.characters.insert(2, character(&r));
        let mut b = Book::default();
        b.runs.insert(r.id.clone(), r.clone());
        save(&mut db, &b).unwrap();
    }
    let (mut room, mut rx) = room(&r);
    let before_hp = room.players["one"].hp;
    let result: Result<()> = crate::ws::commit_room_change(&state, &mut room, |db, room| {
        let mut b = load(db)?;
        let saved = b.runs.get_mut(&r.id).unwrap();
        bank(&state, db, saved, 2, NOW)?;
        save(db, &b)?;
        room.players.get_mut("one").unwrap().hp = 1;
        send_room_msg_to(room, 1, "vault", json!({"banked":2}));
        Err(anyhow!("test rejection after staging bank"))
    })
    .await;
    assert!(result.is_err());
    assert_eq!(room.players["one"].hp, before_hp);
    assert!(rx.try_recv().is_err());
    let db = state.db.read().await;
    assert_eq!(db.characters[&1]["mail"], json!([]));
    assert_eq!(load(&db).unwrap().runs[&r.id].members[&1].banked, 0);
}

#[tokio::test]
async fn successful_bank_transaction_is_exact_once_and_choice_replays_fail() {
    let state = crate::state::test_support::state();
    state.active_sessions.insert(1, "one".into());
    let mut r = run("phongLo");
    r.members.get_mut(&1).unwrap().contribution = 3;
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, character(&r));
        db.characters.insert(2, character(&r));
        let mut b = Book::default();
        b.runs.insert(r.id.clone(), r.clone());
        save(&mut db, &b).unwrap();
    }
    let (mut room, mut rx) = room(&r);
    for _ in 0..2 {
        crate::ws::commit_room_change(&state, &mut room, |db, room| {
            let mut b = load(db)?;
            let saved = b.runs.get_mut(&r.id).unwrap();
            bank(&state, db, saved, 2, NOW)?;
            send_room_msg_to(room, 1, "vault", packet(saved, 1));
            save(db, &b)
        })
        .await
        .unwrap();
    }
    assert!(rx.try_recv().is_ok());
    assert_eq!(
        state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    let initial = choice_stage(&r);
    crate::ws::commit_room_change(&state, &mut room, |db, room| {
        choice(
            &state,
            db,
            room,
            "one",
            1,
            &json!({"id":r.id,"stage":initial,"boon":"attack"}),
            NOW,
        )
    })
    .await
    .unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, room| choice(
            &state,
            db,
            room,
            "one",
            1,
            &json!({"id":r.id,"stage":initial,"boon":"heal"}),
            NOW
        ))
        .await
        .is_err()
    );
    assert_eq!(
        state.db.read().await.characters[&1]["svActivity"]["attack"],
        1
    );
    r.phase = "rest".into();
    r.completed = 1;
    assert_ne!(choice_stage(&r), initial);
}

#[test]
fn disconnected_expired_runs_restore_origin_and_preserve_banked_mail() {
    let state = crate::state::test_support::state();
    let mut r = run("phongLo");
    r.members.get_mut(&1).unwrap().banked = 2;
    let mut db = PersistentDb::default();
    let mut ch = character(&r);
    mail(
        &mut ch,
        "banked",
        vec![json!({"id":"hoaTuy","qty":1})],
        NOW,
        "Banked",
    )
    .unwrap();
    db.characters.insert(1, ch);
    db.characters.insert(2, character(&r));
    let mut b = Book::default();
    b.runs.insert(r.id.clone(), r.clone());
    save(&mut db, &b).unwrap();
    assert!(restore_character(&state, &mut db, 1, r.ends + 1).unwrap());
    assert_eq!(db.characters[&1]["map"], "lacPhong");
    assert_eq!(db.characters[&1]["instance"], "");
    assert_eq!(db.characters[&1]["svActivity"]["settled"], true);
    assert_eq!(db.characters[&1]["mail"][0]["id"], "banked");
    assert_eq!(load(&db).unwrap().runs[&r.id].outcome, "timeout");
}
