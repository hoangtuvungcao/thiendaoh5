use super::*;
use crate::state::test_support;
use crate::systems::combat;

fn now() -> i64 {
    1_795_927_200_000
}

fn room(map: &str, instance: &str) -> MapRoom {
    MapRoom {
        room_id: format!("room_{map}_{instance}_1"),
        map_id: map.into(),
        line: 1,
        players: HashMap::new(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: Vec::new(),
        arena: None,
    }
}

fn fixture() -> (Arc<AppState>, PersistentDb) {
    let state = test_support::state();
    let id = (0..10000)
        .map(|i| format!("wtest{i}"))
        .find(|id| gate_roll(id) < 0.25)
        .unwrap();
    let run = json!({"id":id,"kind":"hoangLang","map":"hoangLang1","members":[1,2],
        "started":now()-60_000,"ends":now()+600_000,"sessionEnds":now()+3_000_000,
        "back":{"map":"vanKhe","x":11.5,"y":16.5},"settled":false,"score":8,"hp":{}});
    let mut db = PersistentDb::default();
    for aid in [1, 2] {
        let mut ch = state.initial_char_template.clone();
        ch["accountId"] = json!(aid);
        ch["name"] = json!(format!("Player{aid}"));
        ch["sect"] = json!("thaiHu");
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["map"] = json!("hoangLang1");
        ch["instance"] = json!(id);
        ch["line"] = json!(1);
        ch["hp"] = json!(1000);
        ch["x"] = json!(36.);
        ch["y"] = json!(30.);
        ch["inventory"] = json!([]);
        ch["mail"] = json!([]);
        ch["tuVi"] = json!(0);
        ch["linhThach"] = json!(0);
        ch["svActivity"] = run.clone();
        assert!(on_floor_clear(&state, &mut ch, &run, now()).unwrap());
        db.characters.insert(aid, ch);
        state.active_sessions.insert(aid, format!("s{aid}"));
    }
    (state, db)
}

fn enter(state: &AppState, db: &mut PersistentDb, aid: u64) -> String {
    enter_gate(state, db, aid, now()).unwrap()["instance"]
        .as_str()
        .unwrap()
        .into()
}

fn add_player(state: &AppState, room: &mut MapRoom, aid: u64) -> mpsc::UnboundedReceiver<String> {
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = test_support::player(aid, tx);
    player.hp = 1000;
    player.x = 28.;
    player.y = 35.5;
    player.session_id = format!("s{aid}");
    state.active_sessions.insert(aid, format!("s{aid}"));
    room.players.insert(format!("s{aid}"), player);
    rx
}

#[test]
fn gate_roll_is_per_server_run_and_matches_public_floor_probabilities() {
    let (state, mut db) = fixture();
    let ch = db.characters.get_mut(&1).unwrap();
    let saved = ch["svActivity"].clone();
    assert!(!floor_reward_due(&saved));
    assert!(holds_main_activity(&saved));
    assert!(on_floor_clear(&state, ch, &saved, now() + 1).unwrap());
    assert_eq!(
        ch["svActivity"], saved,
        "repeat clear cannot change gate timer or payout receipt"
    );
    let mut counts = [0; 3];
    for i in 0..10000 {
        for (f, chance) in [0.25, 0.35, 0.5].iter().enumerate() {
            counts[f] += usize::from(gate_roll(&format!("w{i}")) < *chance);
        }
    }
    // A deterministic run hash must cover all outcomes, without per-account rolls.
    assert!(counts[0] > 0 && counts[0] < counts[1] && counts[1] < counts[2] && counts[2] < 10000);
}

#[test]
fn gate_requires_live_owned_floor_proximity_timer_and_membership() {
    let (state, db) = fixture();
    for change in [
        json!({"hp":0}),
        json!({"map":"vanKhe"}),
        json!({"instance":"wother"}),
        json!({"line":2}),
        json!({"x":39.0001}),
        json!({"y":33.0001}),
    ] {
        let mut trial = db.clone();
        for (key, value) in change.as_object().unwrap() {
            trial.characters.get_mut(&1).unwrap()[key] = value.clone();
        }
        assert!(
            enter_gate(&state, &mut trial, 1, now()).is_err(),
            "{change}"
        );
    }
    let mut trial = db.clone();
    trial.characters.get_mut(&1).unwrap()["svActivity"]["members"] = json!([2]);
    assert!(enter_gate(&state, &mut trial, 1, now()).is_err());
    let mut trial = db.clone();
    trial.characters.get_mut(&1).unwrap()["x"] = json!(39.);
    assert!(
        enter_gate(&state, &mut trial, 1, now()).is_ok(),
        "inclusive public 3-tile boundary"
    );
    let mut trial = db.clone();
    assert!(enter_gate(&state, &mut trial, 1, now() + GATE_MS).is_err());
}

#[test]
fn admission_is_free_shared_once_and_protection_ends_on_real_attack() {
    let (state, mut db) = fixture();
    let original = db.characters[&1].clone();
    let id = enter(&state, &mut db, 1);
    let id2 = enter(&state, &mut db, 2);
    assert_eq!(id, id2);
    assert_eq!(db.characters[&1]["inventory"], original["inventory"]);
    assert_eq!(db.characters[&1]["linhThach"], original["linhThach"]);
    assert!(protected(&db.characters[&1], now()));
    assert!(!protected(&db.characters[&1], now() + SAFE_MS));
    assert!(enter_gate(&state, &mut db, 1, now()).is_err());
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let mut m = room
        .monsters
        .values()
        .find(|m| m.kind == "tromMo")
        .unwrap()
        .clone();
    assert_eq!(
        monster_damage(&state, &mut db, MAP, &id, 1, &mut m, 1, now() + 1).unwrap(),
        Some(1)
    );
    assert!(!protected(&db.characters[&1], now() + 1));
    assert!(protected(&db.characters[&2], now() + 1));
}

#[test]
fn initial_wave_and_live_refills_are_bounded_and_use_real_monsters() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    assert!(sync_room(&state, &mut db, &mut room, now()).unwrap());
    assert_eq!(
        room.monsters
            .values()
            .filter(|m| m.kind == "tromMo")
            .count(),
        8
    );
    assert_eq!(
        room.monsters
            .values()
            .filter(|m| m.kind == "baoHap")
            .count(),
        4
    );
    let boss = room.monsters.values().find(|m| m.is_boss).unwrap();
    assert_eq!(boss.kind, BOSSES[0]);
    assert!(!boss.abilities.is_empty());
    assert!(!boss.boss_phases.is_empty());
    assert!(boss.boss_phases[0]["summon"].is_object());
    assert_eq!(
        boss.hp,
        state.monsters_catalog[&boss.kind]["hp"].as_i64().unwrap()
    );
    assert!(room
        .monsters
        .values()
        .all(|m| m.respawn_ms < 0 && m.drops.is_empty() && m.gear_drop.is_none()));
    for at in [WAVE_MS, WAVE_MS * 2, WAVE_MS * 3] {
        sync_room(&state, &mut db, &mut room, now() + at).unwrap();
        assert_eq!(
            room.monsters.len(),
            13,
            "uncleared waves do not stack bosses or free loot"
        );
        assert!(room.monsters.len() <= CAP);
    }
    assert_eq!(
        load(&db).unwrap().rounds[&id].next_wave,
        now() + 4 * WAVE_MS
    );
}

#[test]
fn killed_mobs_do_not_respawn_before_next_wave_or_after_restart() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let mut m = room
        .monsters
        .values()
        .find(|m| m.kind == "baoHap")
        .unwrap()
        .clone();
    let mid = m.id.clone();
    let hp = m.hp;
    assert_eq!(
        monster_damage(&state, &mut db, MAP, &id, 1, &mut m, hp, now() + 1).unwrap(),
        Some(hp)
    );
    let paid = db.characters[&1].clone();
    assert_eq!(
        monster_damage(&state, &mut db, MAP, &id, 1, &mut m, hp, now() + 2).unwrap(),
        Some(0)
    );
    assert_eq!(db.characters[&1], paid);
    let saved = serde_json::to_vec(&db).unwrap();
    let mut db: PersistentDb = serde_json::from_slice(&saved).unwrap();
    let mut fresh = super::tests::room(MAP, &id);
    let _rx2 = add_player(&state, &mut fresh, 1);
    sync_room(&state, &mut db, &mut fresh, now() + 10).unwrap();
    assert!(!fresh.monsters.contains_key(&mid));
    assert_eq!(
        fresh
            .monsters
            .values()
            .filter(|m| m.kind == "baoHap")
            .count(),
        3
    );
    sync_room(&state, &mut db, &mut fresh, now() + WAVE_MS).unwrap();
    assert_eq!(
        fresh
            .monsters
            .values()
            .filter(|m| m.kind == "baoHap")
            .count(),
        4
    );
    assert!(!fresh.monsters.contains_key(&mid));
}

#[test]
fn chest_jade_is_bound_raw_quantity_and_denied_materials_are_not_granted() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let mut m = room
        .monsters
        .values()
        .find(|m| m.kind == "baoHap")
        .unwrap()
        .clone();
    let hp = m.hp;
    monster_damage(&state, &mut db, MAP, &id, 1, &mut m, hp, now() + 1).unwrap();
    let mail = db.characters[&1]["mail"].as_array().unwrap();
    assert_eq!(mail.len(), 1);
    let items = mail[0]["items"].as_array().unwrap();
    let jade = items.iter().find(|i| i["id"] == "longVanNgocBich").unwrap();
    assert_eq!(jade["bound"], true);
    assert!((1..=2).contains(&jade["qty"].as_i64().unwrap()));
    assert!(!items.iter().any(|i| [
        "cuongHoaThach",
        "hoPhuThach",
        "taiTaoTinh",
        "thuNoan",
        "tangBaoDo",
        "thaiSoLinhDich"
    ]
    .iter()
    .any(|id| i["id"] == *id)));
    assert!(mail[0]["tuVi"].as_i64().unwrap() > 0);
    assert!(mail[0]["linhThach"].as_i64().unwrap() > 0);
}

#[test]
fn secret_native_currency_uses_cards_and_actual_admitted_room_party_not_saved_roster() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    assert_eq!(enter(&state, &mut db, 2), id);
    let mut room = room(MAP, &id);
    let mut receivers = vec![
        add_player(&state, &mut room, 1),
        add_player(&state, &mut room, 2),
    ];
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let mut intruder = db.characters[&1].clone();
    intruder["accountId"] = json!(3);
    db.characters.insert(3, intruder);
    receivers.push(add_player(&state, &mut room, 3));
    for aid in 1..=3 {
        let token = room.players[&format!("s{aid}")].auth_token.clone();
        db.accounts.insert(
            format!("secret-{aid}"),
            crate::state::AccountRecord {
                id: aid,
                username: format!("secret-{aid}"),
                password: "unused".into(),
                token,
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        let ch = db.characters.get_mut(&aid).unwrap();
        ch["party"] = json!("secret-party");
        ch["svParty"] = json!({"id":"secret-party","members":[1,2,3]});
        ch["effects"] = json!([{"id":"nuNhiHong","until":now()+3}]);
        if aid == 1 {
            ch["effects"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"theTuLuyen","until":now()+3}));
        }
    }
    let chests: Vec<_> = room
        .monsters
        .values()
        .filter(|m| m.kind == "baoHap")
        .cloned()
        .collect();
    assert!(chests.len() >= 3);
    for (index, at, percent) in [(0, now() + 1, 35), (1, now() + 2, 30), (2, now() + 3, 0)] {
        if index == 1 {
            db.accounts.get_mut("secret-2").unwrap().token = "rotated".into();
        }
        let presence = super::super::consumables::room_reward_presence(&state, &db, &room);
        assert!(
            presence.contains(&3),
            "the physical intruder has no admission entitlement"
        );
        let mut m = chests[index].clone();
        let hp = m.hp;
        combat::resolve_monster_damage_with_presence(
            &state, &mut db, MAP, &id, 1, &mut m, hp, at, &presence,
        )
        .unwrap();
        let mail = db.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .last()
            .unwrap();
        let base = state.monsters_catalog["baoHap"]["tuVi"].as_i64().unwrap();
        assert_eq!(mail["tuVi"], (base * (100 + percent) + 50) / 100);
        let before = db.characters[&1].clone();
        combat::resolve_monster_damage_with_presence(
            &state, &mut db, MAP, &id, 1, &mut m, hp, at, &presence,
        )
        .unwrap();
        assert_eq!(db.characters[&1], before);
    }
    // A guaranteed chest row consumes identical random draws with or without
    // buffs, so its original currency roll is directly comparable.
    let book = load(&db).unwrap();
    let round = &book.rounds[&id];
    let mob = round.mobs.values().find(|m| m.kind == "baoHap").unwrap();
    let mut base = db.characters[&1].clone();
    base["mail"] = json!([]);
    base["effects"] = json!([]);
    let mut buffed = base.clone();
    buffed["effects"] = json!([{"id":"tuLinh","until":now()+10},
        {"id":"theTuLuyen","until":now()+10},{"id":"hyKhi","until":now()+10},
        {"id":"chieuTai","until":now()+10},{"id":"thePhucDuyen","until":now()+10}]);
    rewards_with_wine(
        &state,
        &mut base,
        round,
        mob,
        &mut loot::Ledger::default(),
        now() + 1,
        0,
    )
    .unwrap();
    rewards_with_wine(
        &state,
        &mut buffed,
        round,
        mob,
        &mut loot::Ledger::default(),
        now() + 1,
        10,
    )
    .unwrap();
    assert_eq!(base["mail"][0]["items"], buffed["mail"][0]["items"]);
    assert_eq!(
        buffed["mail"][0]["tuVi"],
        (base["mail"][0]["tuVi"].as_i64().unwrap() * 170 + 50) / 100
    );
    assert_eq!(
        buffed["mail"][0]["linhThach"],
        (base["mail"][0]["linhThach"].as_i64().unwrap() * 150 + 50) / 100
    );
}

#[test]
fn secret_exchange_only_rewards_match_both_public_activities_and_calendar_rng() {
    let state = test_support::state();
    // Read only the approved repository fixture, as the existing shared
    // activity-reward source-contract tests do. Neither source activity has
    // base items: every returned item must come from an active exchange.
    let script = r#"
const m = await import('./web/src/game/data/activityDrops.js');
const fs = await import('node:fs');
const parts = fs.readFileSync('database.sql', 'utf8').split('$h5_doc$');
let events = [];
for (let i = 1; i < parts.length; i += 2)
  if (parts[i - 1].includes("VALUES ('tkl_full_mechanics'"))
    events = JSON.parse(parts[i]).liveopsEvents.filter(e => e.kind === 'exchange');
const parse = s => Date.parse(s.replace(' ', 'T') + ':00+07:00');
const dates = [Date.parse('2026-11-29T12:00:00+07:00')];
for (const e of events) {
  const a = parse(e.from), b = parse(e.to) + 59999;
  dates.push(a - 1, a, a + 1, b, b + 1);
}
const rows = [];
for (const act of ['boss', 'hoangLang'])
  for (const lv of [0, 18, 50, 98])
    for (const at of dates)
      for (const roll of [0, .18, .9999999999999999]) {
        let draws = 0;
        const expected = m.f(act, lv, 1, () => { draws++; return roll; }, 'kim', at);
        rows.push([act, lv, at, roll, expected, draws]);
      }
console.log(JSON.stringify(rows));
"#;
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node secret exchange reward contract");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
    for row in rows.as_array().unwrap() {
        let mut draws = 0;
        let items = exchange_items(&state, row[2].as_i64().unwrap(), || {
            draws += 1;
            row[3].as_f64().unwrap()
        })
        .unwrap();
        assert_eq!(items, *row[4].as_array().unwrap(), "source reward: {row}");
        assert_eq!(draws, row[5].as_u64().unwrap(), "source RNG: {row}");
    }
}

#[test]
fn all_vault_bosses_share_exact_daily_quota_and_capped_kills_do_not_advance_pity() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut book = load(&db).unwrap();
    let r = book.rounds.get_mut(&id).unwrap();
    let original = r.clone();
    for (i, kind) in BOSSES.iter().enumerate() {
        let m = new_mob(&state, &id, &format!("test{i}"), kind, 28., 10., false).unwrap();
        let ch = db.characters.get_mut(&1).unwrap();
        rewards(
            &state,
            ch,
            &original,
            &m,
            book.ledgers.entry(1).or_default(),
            now() + i as i64,
        )
        .unwrap();
        assert_eq!(used(ch, "hoangLangThuLinh", now()).unwrap(), i as i64 + 1);
        let jade = ch["mail"].as_array().unwrap().last().unwrap()["items"]
            .as_array()
            .unwrap()
            .iter()
            .find(|i| i["id"] == "longVanNgocBich")
            .unwrap();
        assert!((5..=8).contains(&jade["qty"].as_i64().unwrap()));
        assert_eq!(jade["bound"], true);
    }
    let before = serde_json::to_value(&book.ledgers[&1]).unwrap();
    let count = db.characters[&1]["mail"].as_array().unwrap().len();
    let m = new_mob(&state, &id, "capped", BOSSES[0], 28., 10., false).unwrap();
    rewards(
        &state,
        db.characters.get_mut(&1).unwrap(),
        &original,
        &m,
        book.ledgers.entry(1).or_default(),
        now() + 4,
    )
    .unwrap();
    assert_eq!(
        used(&db.characters[&1], "hoangLangThuLinh", now()).unwrap(),
        3
    );
    assert_eq!(serde_json::to_value(&book.ledgers[&1]).unwrap(), before);
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), count);
    assert_eq!(
        used(&db.characters[&1], "hoangLangThuLinh", now() + DAY).unwrap(),
        0
    );
}

#[test]
fn death_and_voluntary_exit_lock_that_vault_and_return_to_its_floor_gate() {
    for died in [true, false] {
        let (state, mut db) = fixture();
        let id = enter(&state, &mut db, 1);
        if died {
            db.characters.get_mut(&1).unwrap()["hp"] = json!(0);
            assert!(resume(&state, &mut db, 1, now() + 1).unwrap());
        } else {
            leave(&state, &mut db, 1, now() + 1).unwrap();
        }
        let ch = &db.characters[&1];
        assert_eq!(ch["map"], "hoangLang1");
        assert_eq!(ch["svActivity"]["hoangLangGate"]["phase"], "returned");
        assert_eq!(ch["x"], 36.);
        assert_eq!(ch["y"], 30.);
        assert!(ch["hp"].as_i64().unwrap() > 0);
        assert!(load(&db).unwrap().rounds[&id].members[&1].locked);
        assert!(enter_gate(&state, &mut db, 1, now() + 2).is_err());
        leave(&state, &mut db, 1, now() + 3).unwrap();
        assert_eq!(db.characters[&1]["map"], "vanKhe");
    }
}

#[test]
fn exact_expiry_returns_on_reconnect_and_floor_wait_expiry_really_exits() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    assert!(!resume(&state, &mut db, 1, now() + VAULT_MS - 1).unwrap());
    assert!(resume(&state, &mut db, 1, now() + VAULT_MS).unwrap());
    assert_eq!(db.characters[&1]["map"], "hoangLang1");
    assert!(load(&db).unwrap().rounds[&id].closed);
    assert_eq!(db.characters[&1]["svActivity"]["ends"], now() + 3_000_000);
    assert!(resume(&state, &mut db, 2, now() + GATE_MS).unwrap());
    assert_eq!(db.characters[&2]["map"], "vanKhe");
    assert!(resume(&state, &mut db, 1, now() + 3_000_000).unwrap());
    assert_eq!(db.characters[&1]["map"], "vanKhe");
}

#[test]
fn sync_removes_returned_physical_players_before_combat_and_uses_flat_status() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let mut rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let info = status(&db.characters[&1], &load(&db).unwrap(), now());
    assert!(info.get("level").is_some());
    assert!(info["vault"]["endsAt"].is_i64());
    assert!(info.get("data").is_none());
    assert!(sync_room(&state, &mut db, &mut room, now() + VAULT_MS).unwrap());
    assert!(room.players.is_empty());
    assert!(room.monsters.is_empty());
    let mut traveled = false;
    while let Ok(s) = rx.try_recv() {
        let v: Value = serde_json::from_str(&s).unwrap();
        traveled |= v["type"] == "travel";
    }
    assert!(traveled);
}

#[test]
fn stale_sessions_other_rooms_and_expired_rounds_cannot_damage_or_mint_rewards() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let mut m = room.monsters.values().next().unwrap().clone();
    assert_eq!(
        allow_monster_damage(&state, &db, &room, 1, &m.id, now()),
        Some(true)
    );
    state.active_sessions.insert(1, "replacement".into());
    assert_eq!(
        allow_monster_damage(&state, &db, &room, 1, &m.id, now()),
        Some(false)
    );
    state.active_sessions.insert(1, "s1".into());
    let before = db.clone();
    let hp = m.hp;
    assert_eq!(
        monster_damage(&state, &mut db, "hoangLang1", &id, 1, &mut m, hp, now()).unwrap(),
        Some(0)
    );
    assert_eq!(
        monster_damage(&state, &mut db, MAP, "wother", 1, &mut m, hp, now()).unwrap(),
        Some(0)
    );
    assert_eq!(
        monster_damage(&state, &mut db, MAP, &id, 1, &mut m, hp, now() + VAULT_MS).unwrap(),
        Some(0)
    );
    assert_eq!(db, before);
}

#[test]
fn server_summons_remain_real_damageable_and_never_pay_generic_or_secret_loot() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let parent = room
        .monsters
        .values()
        .find(|m| m.is_boss)
        .unwrap()
        .id
        .clone();
    let mut summon = new_mob(&state, &id, "summon", "tromMo", 28., 10., true).unwrap();
    summon.id = format!("summon_{parent}_server-generated");
    let mut mon = projection(&state, &summon, now()).unwrap();
    let hp = mon.hp;
    assert!(is_monster(&mon.id));
    let before = db.characters[&1]["mail"].clone();
    assert_eq!(
        monster_damage(&state, &mut db, MAP, &id, 1, &mut mon, hp, now() + 1).unwrap(),
        Some(hp)
    );
    assert_eq!(db.characters[&1]["mail"], before);
    assert!(load(&db).unwrap().rounds[&id].mobs[&mon.id].paid);
}

#[test]
fn native_phase_and_live_summons_checkpoint_together_even_when_a_boss_is_hit_before_next_tick() {
    let (state, mut db) = fixture();
    let id = enter(&state, &mut db, 1);
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    let parent = room
        .monsters
        .values()
        .find(|m| m.is_boss)
        .unwrap()
        .id
        .clone();
    let mut summon = new_mob(&state, &id, "summon", "tromMo", 28., 10., true).unwrap();
    summon.id = format!("summon_{parent}_live-server-generated");
    room.monsters.insert(
        summon.id.clone(),
        projection(&state, &summon, now() + 1).unwrap(),
    );
    let boss = room.monsters.get_mut(&parent).unwrap();
    boss.triggered_phases.push(0);
    boss.enraged = true;
    monster_damage(&state, &mut db, MAP, &id, 1, boss, 1, now() + 1).unwrap();
    assert!(
        load(&db).unwrap().rounds[&id].mobs[&parent]
            .triggered
            .is_empty(),
        "one hit cannot persist a consumed phase without its adds"
    );
    checkpoint_room(&state, &mut db, &room, now() + 1).unwrap();
    let persisted = load(&db).unwrap();
    assert_eq!(persisted.rounds[&id].mobs[&parent].triggered, [0]);
    assert!(persisted.rounds[&id].mobs.contains_key(&summon.id));
    let mut restored: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    let mut fresh = super::tests::room(MAP, &id);
    let _rx2 = add_player(&state, &mut fresh, 1);
    sync_room(&state, &mut restored, &mut fresh, now() + 2).unwrap();
    assert_eq!(fresh.monsters[&parent].triggered_phases, [0]);
    assert!(fresh.monsters[&parent].enraged);
    assert_eq!(fresh.monsters[&summon.id].hp, summon.hp);
    assert_eq!(fresh.monsters.len(), 14);
}

#[tokio::test]
async fn real_cast_and_jade_damage_leave_summon_phase_for_native_tick_and_serialized_restart() {
    let (state, mut db) = fixture();
    let t = chrono::Utc::now().timestamp_millis();
    for ch in db.characters.values_mut() {
        ch["svActivity"]["started"] = json!(t - 60_000);
        ch["svActivity"]["ends"] = json!(t + 600_000);
        ch["svActivity"]["sessionEnds"] = json!(t + 3_000_000);
        ch["svActivity"]["hoangLangGate"]["endsAt"] = json!(t + GATE_MS);
    }
    let id = enter_gate(&state, &mut db, 1, t).unwrap()["instance"]
        .as_str()
        .unwrap()
        .to_owned();
    let (boss_id, before_hp, phase_index, phase_at, summon_kind, summon_count) = {
        let mut book = load(&db).unwrap();
        let boss = book
            .rounds
            .get_mut(&id)
            .unwrap()
            .mobs
            .values_mut()
            .find(|mob| mob.kind == BOSSES[0])
            .unwrap();
        let phases = state.monsters_catalog[&boss.kind]["boss"]["phases"]
            .as_array()
            .unwrap();
        let (phase_index, phase) = phases
            .iter()
            .enumerate()
            .find(|(_, phase)| phase["summon"].is_object())
            .unwrap();
        let phase_at = phase["at"].as_f64().unwrap();
        assert_eq!(phase_at, 0.4);
        boss.hp = (boss.max_hp as f64 * phase_at).floor() as i64 + 1;
        let values = (
            boss.id.clone(),
            boss.hp,
            phase_index,
            phase_at,
            phase["summon"]["monster"].as_str().unwrap().to_owned(),
            phase["summon"]["count"].as_u64().unwrap() as usize,
        );
        save(&mut db, &book).unwrap();
        values
    };
    let ch = db.characters.get_mut(&1).unwrap();
    ch["stats"] = json!({"patk":50_000,"matk":50_000,"crit":1.0,"critDmg":1.5,
        "hit":100.0,"pen":1.0,"aspd":1.0,"maxHp":100_000_000,"maxMp":10_000});
    ch["hp"] = json!(100_000_000);
    ch["mp"] = json!(10_000);
    ch["cooldowns"] = json!({});
    ch["lastCombatAt"] = json!(0);
    // The first heart is hurt-only: this cast has exactly the ordinary hit and lienKich.
    ch["equipment"]["jade"] = json!({"uid":"cast-jade","id":"macNgoc_8",
        "tam":["ho","sat"],"q":3,"qty":1});
    db.accounts.insert(
        "player1".into(),
        crate::state::AccountRecord {
            id: 1,
            username: "player1".into(),
            password: "test".into(),
            token: "test-token".into(),
            gamota_user_id: None,
            gamota_real: false,
            banned: false,
            ban_reason: None,
            created_at: t,
        },
    );
    let mut physical = room(MAP, &id);
    let mut rx = add_player(&state, &mut physical, 1);
    sync_room(&state, &mut db, &mut physical, t).unwrap();
    let boss = &physical.monsters[&boss_id];
    assert!(boss.hp as f64 / boss.max_hp as f64 > phase_at);
    let (x, y) = (boss.x + 0.5, boss.y);
    let player = physical.players.get_mut("s1").unwrap();
    player.x = x;
    player.y = y;
    player.realm = 2;
    player.hp = 100_000_000;
    player.max_hp = 100_000_000;
    player.mp = 10_000;
    player.max_mp = 10_000;
    let tx = player.tx.clone();
    db.characters.get_mut(&1).unwrap()["x"] = json!(x);
    db.characters.get_mut(&1).unwrap()["y"] = json!(y);
    *state.db.write().await = db;
    let room_id = physical.room_id.clone();
    let physical = Arc::new(RwLock::new(physical));
    state.rooms.insert(room_id, physical.clone());
    let skill = state.find_basic_skill_for_sect("thaiHu");
    let mut cast = Box::pin(combat::execute_skill_cast(
        &state,
        &physical,
        "s1",
        1,
        &tx,
        &skill,
        Some(boss_id.clone()),
    ));
    // Scope both overrides to every actual poll, including polls after commit awaits.
    std::future::poll_fn(|cx| {
        combat::with_test_critical_hit(true, || {
            combat::jade::with_test_roll(0.0, || std::future::Future::poll(cast.as_mut(), cx))
        })
    })
    .await;

    let mut hits = Vec::new();
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        if packet["type"] == "fx" {
            hits.extend(
                packet["data"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .filter(|fx| fx["k"] == "hit" && fx["to"] == boss_id)
                    .cloned(),
            );
        }
    }
    assert_eq!(hits.len(), 2, "real cast must emit ordinary and jade hits");
    let ordinary = hits.iter().find(|hit| hit.get("by").is_none()).unwrap();
    let jade = hits
        .iter()
        .find(|hit| hit["by"] == "jade" && hit["proc"] == "lienKich")
        .unwrap();
    assert_eq!(ordinary["crit"], true);
    let ordinary_damage = ordinary["dmg"].as_i64().unwrap();
    let jade_damage = jade["dmg"].as_i64().unwrap();
    assert!(ordinary_damage > 0 && jade_damage > 0);
    let after_hp = {
        let mut room = physical.write().await;
        room.players.get_mut("s1").unwrap().target_id = None;
        let boss = &room.monsters[&boss_id];
        assert!(boss.hp > 0 && boss.hp as f64 / boss.max_hp as f64 <= phase_at);
        assert!(
            boss.triggered_phases.is_empty(),
            "cast cannot consume native summon phase"
        );
        boss.hp
    };
    assert_eq!(before_hp - after_hp, ordinary_damage + jade_damage);
    {
        let db = state.db.read().await;
        let saved = load(&*db).unwrap();
        assert_eq!(saved.rounds[&id].mobs[&boss_id].hp, after_hp);
        assert!(saved.rounds[&id].mobs[&boss_id].triggered.is_empty());
        assert!(saved.rounds[&id].mobs.values().all(|mob| !mob.summoned));
        assert!(db.characters[&1]["jadeProc"]["lienKich"].as_i64().unwrap() > t);
    }

    let runner = tokio::spawn(crate::ws::run_world_loop(state.clone()));
    let prefix = format!("summon_{boss_id}_");
    let observed = tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            {
                let room = physical.read().await;
                if room.monsters[&boss_id]
                    .triggered_phases
                    .contains(&phase_index)
                    && room
                        .monsters
                        .keys()
                        .filter(|mid| mid.starts_with(&prefix))
                        .count()
                        == summon_count
                {
                    break;
                }
            }
            tokio::time::sleep(std::time::Duration::from_millis(10)).await;
        }
    })
    .await;
    runner.abort();
    let _ = runner.await;
    observed.expect("native room AI must create configured phase adds");
    let adds: Vec<_> = {
        let room = physical.read().await;
        assert_eq!(room.monsters[&boss_id].triggered_phases, [phase_index]);
        room.monsters
            .values()
            .filter(|mob| mob.id.starts_with(&prefix))
            .map(|mob| (mob.id.clone(), mob.hp))
            .collect()
    };
    assert_eq!(adds.len(), summon_count);
    let mut restored: PersistentDb = {
        let db = state.db.read().await;
        let saved = load(&*db).unwrap();
        assert_eq!(saved.rounds[&id].mobs[&boss_id].triggered, [phase_index]);
        for (mid, hp) in &adds {
            let mob = &saved.rounds[&id].mobs[mid];
            assert_eq!(mob.kind, summon_kind);
            assert_eq!(mob.hp, *hp);
            assert!(mob.summoned);
        }
        serde_json::from_slice(&serde_json::to_vec(&*db).unwrap()).unwrap()
    };
    let restarted = test_support::state();
    let mut fresh = room(MAP, &id);
    let _rx = add_player(&restarted, &mut fresh, 1);
    sync_room(
        &restarted,
        &mut restored,
        &mut fresh,
        chrono::Utc::now().timestamp_millis(),
    )
    .unwrap();
    assert_eq!(fresh.monsters[&boss_id].hp, after_hp);
    assert_eq!(fresh.monsters[&boss_id].triggered_phases, [phase_index]);
    for (mid, hp) in adds {
        assert_eq!(fresh.monsters[&mid].kind, summon_kind);
        assert_eq!(fresh.monsters[&mid].hp, hp);
    }
}

#[tokio::test]
async fn failed_commit_keeps_native_hp_mail_and_gate_admission_unchanged_then_retries_once() {
    let (state, db) = fixture();
    *state.db.write().await = db;
    let path = state.data_dir.join("runtime_db.json");
    std::fs::create_dir(&path).unwrap();
    assert!(state
        .mutate_persisted(|db| enter_gate(&state, db, 1, now()))
        .await
        .is_err());
    assert_eq!(state.db.read().await.characters[&1]["map"], "hoangLang1");
    assert!(!state.db.read().await.liveops_state.contains_key(KEY));
    std::fs::remove_dir(&path).unwrap();
    let out = state
        .mutate_persisted(|db| enter_gate(&state, db, 1, now()))
        .await
        .unwrap();
    let id = out["instance"].as_str().unwrap().to_owned();
    let mut room = room(MAP, &id);
    let _rx = add_player(&state, &mut room, 1);
    crate::ws::commit_room_change(&state, &mut room, |db, room| {
        sync_room(&state, db, room, now())
    })
    .await
    .unwrap();
    let mid = room
        .monsters
        .values()
        .find(|m| m.kind == "baoHap")
        .unwrap()
        .id
        .clone();
    let hp = room.monsters[&mid].hp;
    let before = state.db.read().await.clone();
    std::fs::remove_file(&path).unwrap();
    std::fs::create_dir(&path).unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, room| {
            monster_damage(
                &state,
                db,
                MAP,
                &id,
                1,
                room.monsters.get_mut(&mid).unwrap(),
                hp,
                now() + 1,
            )
        })
        .await
        .is_err()
    );
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.monsters[&mid].hp, hp);
    std::fs::remove_dir(&path).unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, room| {
        monster_damage(
            &state,
            db,
            MAP,
            &id,
            1,
            room.monsters.get_mut(&mid).unwrap(),
            hp,
            now() + 1,
        )
    })
    .await
    .unwrap();
    assert_eq!(
        state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    let reopened = AppState::load_with_catalog_overrides(
        state.base_dir.clone(),
        crate::catalog::test_documents(),
    )
    .unwrap();
    assert_eq!(
        reopened.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
}

#[tokio::test]
async fn gate_command_uses_live_physical_coordinates_and_removes_actor_only_after_commit() {
    let (state, mut db) = fixture();
    let t = chrono::Utc::now().timestamp_millis();
    let floor_id = db.characters[&1]["instance"].as_str().unwrap().to_owned();
    for ch in db.characters.values_mut() {
        ch["svActivity"]["ends"] = json!(t + 600_000);
        ch["svActivity"]["sessionEnds"] = json!(t + 3_000_000);
        ch["svActivity"]["hoangLangGate"]["endsAt"] = json!(t + GATE_MS);
    }
    *state.db.write().await = db;
    let mut physical = room("hoangLang1", &floor_id);
    let mut rx = add_player(&state, &mut physical, 1);
    physical.players.get_mut("s1").unwrap().x = 50.;
    physical.players.get_mut("s1").unwrap().y = 50.;
    let tx = physical.players["s1"].tx.clone();
    let physical = Arc::new(RwLock::new(physical));
    assert!(
        handle(
            &state,
            &physical,
            "s1",
            1,
            &tx,
            "hoangLangGate",
            &json!({"x":36,"y":30,"win":true})
        )
        .await
    );
    assert_eq!(state.db.read().await.characters[&1]["map"], "hoangLang1");
    assert!(physical.read().await.players.contains_key("s1"));
    assert!(!state.db.read().await.liveops_state.contains_key(KEY));
    // Persisted coordinates now lie far away; only the live actor can prove
    // the inclusive three-tile boundary used by this successful command.
    {
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["x"] = json!(0);
        db.characters.get_mut(&1).unwrap()["y"] = json!(0);
    }
    {
        let mut room = physical.write().await;
        room.players.get_mut("s1").unwrap().x = 39.;
        room.players.get_mut("s1").unwrap().y = 30.;
    }
    assert!(
        handle(
            &state,
            &physical,
            "s1",
            1,
            &tx,
            "hoangLangGate",
            &Value::Null
        )
        .await
    );
    assert_eq!(state.db.read().await.characters[&1]["map"], MAP);
    assert!(!physical.read().await.players.contains_key("s1"));
    let mut travels = 0;
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        travels += usize::from(packet["type"] == "travel");
    }
    assert_eq!(travels, 1);
}

#[tokio::test]
async fn gate_command_rejects_stale_transport_and_failed_persistence_keeps_physical_actor() {
    let (state, mut db) = fixture();
    let t = chrono::Utc::now().timestamp_millis();
    let floor_id = db.characters[&1]["instance"].as_str().unwrap().to_owned();
    for ch in db.characters.values_mut() {
        ch["svActivity"]["ends"] = json!(t + 600_000);
        ch["svActivity"]["sessionEnds"] = json!(t + 3_000_000);
        ch["svActivity"]["hoangLangGate"]["endsAt"] = json!(t + GATE_MS);
    }
    *state.db.write().await = db;
    let mut physical = room("hoangLang1", &floor_id);
    let mut rx = add_player(&state, &mut physical, 1);
    physical.players.get_mut("s1").unwrap().x = 36.;
    physical.players.get_mut("s1").unwrap().y = 30.;
    let tx = physical.players["s1"].tx.clone();
    let physical = Arc::new(RwLock::new(physical));
    let (wrong_tx, _wrong_rx) = mpsc::unbounded_channel();
    let before = state.db.read().await.clone();
    assert!(
        handle(
            &state,
            &physical,
            "s1",
            1,
            &wrong_tx,
            "hoangLangGate",
            &Value::Null
        )
        .await
    );
    assert_eq!(*state.db.read().await, before);
    state.active_sessions.insert(1, "replacement".into());
    assert!(
        handle(
            &state,
            &physical,
            "s1",
            1,
            &tx,
            "hoangLangGate",
            &Value::Null
        )
        .await
    );
    assert_eq!(*state.db.read().await, before);
    state.active_sessions.insert(1, "s1".into());
    let path = state.data_dir.join("runtime_db.json");
    std::fs::create_dir(&path).unwrap();
    assert!(
        handle(
            &state,
            &physical,
            "s1",
            1,
            &tx,
            "hoangLangGate",
            &Value::Null
        )
        .await
    );
    assert_eq!(*state.db.read().await, before);
    assert!(physical.read().await.players.contains_key("s1"));
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "travel");
        assert_ne!(packet["type"], "me");
    }
    std::fs::remove_dir(&path).unwrap();
}
