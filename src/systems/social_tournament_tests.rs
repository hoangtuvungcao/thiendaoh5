use super::*;
use std::collections::HashMap;

fn start() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-29T18:50:00+07:00")
        .unwrap()
        .timestamp_millis()
}
fn fixture(
    n: u64,
) -> (
    Arc<AppState>,
    PersistentDb,
    MapRoom,
    Vec<mpsc::UnboundedReceiver<String>>,
) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    let mut players = HashMap::new();
    let mut receivers = vec![];
    for aid in 1..=n {
        let sid = format!("player-{aid}");
        let (tx, rx) = mpsc::unbounded_channel();
        receivers.push(rx);
        let mut p = crate::state::test_support::player(aid, tx);
        p.session_id = sid.clone();
        p.name = format!("Player {aid}");
        p.realm = 2;
        p.layer = 1;
        p.hp = 300;
        p.max_hp = 500;
        p.mp = 80;
        p.max_mp = 100;
        p.x = 20.;
        p.y = 20.;
        db.characters.insert(aid,json!({"id":format!("char-{aid}"),"name":p.name,"sect":"thaiHu","gender":"nam","realm":2,"layer":1,"map":"vanKhe","instance":"","line":1,
            "hp":300,"mp":80,"stats":{"maxHp":500,"maxMp":100},"record":{},"inventory":[],"mail":[],"titles":{"own":[],"on":""}}));
        state.active_sessions.insert(aid, sid.clone());
        players.insert(sid, p);
    }
    let room = MapRoom {
        room_id: "room_vanKhe_1".into(),
        map_id: "vanKhe".into(),
        line: 1,
        players,
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: n as u32 + 1,
        skill_pulses: vec![],
        arena: None,
    };
    (state, db, room, receivers)
}
fn join_all(state: &AppState, db: &mut PersistentDb, room: &mut MapRoom, n: u64) {
    for aid in 1..=n {
        join(state, db, room, &format!("player-{aid}"), aid, start()).unwrap();
    }
    room.map_id = MAP.into();
    room.room_id = format!("room_{MAP}_{}_1", instance(start(), 1));
}
fn first_room(db: &PersistentDb) -> TournamentRoom {
    load(db).unwrap().events[&start()].rooms[0].clone()
}

#[test]
fn tournament_calendar_stages_and_bands_match_public_helpers() {
    let script = r#"const m=await import('./web/src/game/data/thiDau.js');const rows=[];let base=Date.parse('2026-11-23T00:00:00+07:00');for(let i=0;i<14*24*12;i++){let at=base+i*300000;let w=m.M(at);rows.push([at,w.phase,w.startsAt,w.endsAt,m.R(w,at)]);}console.log(JSON.stringify(rows));"#;
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .unwrap();
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
    for row in rows.as_array().unwrap() {
        let at = row[0].as_i64().unwrap();
        let w = window(at);
        assert_eq!(
            json!([w.phase, w.start, w.end]),
            json!([row[1], row[2], row[3]]),
            "{at}"
        );
        let (s, a, b) = stage(w.start, at);
        assert_eq!(json!({"stage":s,"startsAt":a,"endsAt":b}), row[4], "{at}");
    }
    assert_eq!(window(start() - 300001).phase, "idle");
    assert_eq!(window(start() - 300000).phase, "announce");
    assert_eq!(window(start()).phase, "live");
    assert_ne!(window(start() + 1_800_000).start, start());
    for (level, expected) in [
        (18, 0),
        (35, 0),
        (36, 1),
        (53, 1),
        (54, 2),
        (71, 2),
        (72, 3),
        (250, 3),
    ] {
        assert_eq!(band(level), expected);
    }
}
#[test]
fn tournament_server_opening_counts_public_calendar_days() {
    let mut db = PersistentDb::default();
    assert!(unlocked(&db, start()));
    db.liveops_state
        .insert("server:openedAt".into(), json!(start()));
    assert!(!unlocked(&db, start() - 1));
    assert!(!unlocked(&db, start() + 5 * DAY));
    assert!(unlocked(&db, start() + 6 * DAY));
}
#[test]
fn tournament_native_info_and_join_have_real_roster_and_no_bot_battle() {
    let (state, mut db, mut room, _rx) = fixture(2);
    let now = start();
    let before = info(&db, 1, now).unwrap();
    assert_eq!(before["unlocked"], true);
    assert!(before["room"].is_null());
    assert!(before["me"].is_null());
    join_all(&state, &mut db, &mut room, 2);
    let view = info(&db, 1, now).unwrap();
    assert_eq!(view["room"]["n"], 2);
    assert_eq!(view["room"]["band"], 0);
    assert_eq!(view["me"]["state"], "queue");
    assert_eq!(view["board"].as_array().unwrap().len(), 2);
    assert!(db
        .characters
        .values()
        .all(|ch| ch["svArena"].is_null() && ch["_battle"].is_null()));
    assert!(valid_instance(
        &state,
        &db,
        &db.characters[&1],
        MAP,
        &instance(now, 1),
        now
    ));
    assert!(!valid_instance(
        &state,
        &db,
        &db.characters[&1],
        MAP,
        &instance(now, 2),
        now
    ));
    assert_eq!(room_instance(&room), Some(instance(now, 1).as_str()));
    join(&state, &mut db, &room, "player-1", 1, now + 1).unwrap();
    assert_eq!(first_room(&db).members.len(), 2);
}
#[test]
fn tournament_registration_checks_calendar_level_session_and_frozen_roster() {
    let (state, mut db, room, _rx) = fixture(2);
    assert!(join(&state, &mut db, &room, "player-1", 1, start() - 1).is_err());
    assert!(join(&state, &mut db, &room, "player-2", 1, start()).is_err());
    db.characters.get_mut(&1).unwrap()["realm"] = json!(1);
    assert!(join(&state, &mut db, &room, "player-1", 1, start()).is_err());
    db.characters.get_mut(&1).unwrap()["realm"] = json!(2);
    assert!(join(&state, &mut db, &room, "player-1", 1, start() + 960000).is_err());
    assert!(load(&db).unwrap().events.is_empty());
}
#[test]
fn tournament_room_capacity_and_adjacent_band_policy() {
    let (state, mut db, room, _rx) = fixture(33);
    for aid in 1..=33 {
        join(
            &state,
            &mut db,
            &room,
            &format!("player-{aid}"),
            aid,
            start(),
        )
        .unwrap();
    }
    let book = load(&db).unwrap();
    let rooms = &book.events[&start()].rooms;
    assert_eq!(
        rooms.iter().map(|r| r.members.len()).collect::<Vec<_>>(),
        vec![16, 16, 1]
    );
}
#[test]
fn tournament_source_seed_order_finish_and_participation_pages() {
    for n in 1..=16 {
        let (state, mut db, room, _rx) = fixture(n);
        for aid in 1..=n {
            join(
                &state,
                &mut db,
                &room,
                &format!("player-{aid}"),
                aid,
                start(),
            )
            .unwrap();
        }
        let mut r = first_room(&db);
        freeze(&mut r);
        for round in 0..r.bracket.len() {
            for slot in 0..r.bracket[round].len() {
                let b = r.bracket[round][slot].clone();
                decide(&mut r, round, slot, b.a.max(b.b));
            }
        }
        assert!(champion(&r) > 0);
        assert_eq!(finish(&r, champion(&r)), "champ");
        let mut p = r.members[&1].clone();
        p.fought = 3;
        p.win = 2;
        p.lose = 1;
        assert_eq!(credited(&p), 3);
        assert_eq!(pages(&p, 1, n as usize, "champ"), 75);
        p.fought = 2;
        p.win = 3;
        p.lose = 0;
        assert_eq!(credited(&p), 1);
        assert_eq!(pages(&p, 1, n as usize, "champ"), 0);
    }
    let b = make_bracket(&(1..=8).collect::<Vec<_>>());
    assert_eq!(
        b[0].iter().map(|b| (b.a, b.b)).collect::<Vec<_>>(),
        vec![(1, 8), (4, 5), (2, 7), (3, 6)]
    );
}
#[test]
fn tournament_real_pair_is_nonlethal_and_result_consumes_once() {
    let (state, mut db, mut room, _rx) = fixture(2);
    join_all(&state, &mut db, &mut room, 2);
    let mut r = first_room(&db);
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut r,
        start(),
        start(),
        start() + 960000,
    )
    .unwrap();
    let m = r.matches.values().next().unwrap().clone();
    assert_eq!(m.starts, start() + 5000);
    assert_eq!(can_attack(&db, &room, 1, 2, m.starts - 1), Some(false));
    assert_eq!(can_attack(&db, &room, 1, 2, m.starts), Some(true));
    assert_eq!(can_attack(&db, &room, 1, 99, m.starts), Some(false));
    assert!(crate::systems::ui_spar::note_hit(&mut db, 1, 2, 500, 0, m.starts + 15000).unwrap());
    room.players.get_mut("player-2").unwrap().hp = 1;
    crate::systems::ui_spar::checkpoint_room(&state, &mut db, &mut room, m.starts + 15000).unwrap();
    consume(&state, &mut db, &mut r, m.starts + 15000, start()).unwrap();
    let settled = r.clone();
    assert_eq!(r.members[&1].win, 1);
    assert_eq!(r.members[&2].lose, 1);
    assert_eq!(r.members[&1].fought, 1);
    assert!(r.matches[&m.id].done);
    assert_eq!(
        r.members[&2].fought, 0,
        "a passive opponent never earns contribution credit"
    );
    consume(&state, &mut db, &mut r, m.ends + 5000, start()).unwrap();
    assert_eq!(r.members[&1].pts, settled.members[&1].pts);
    assert_eq!(db.characters[&2]["hp"], 300);
    assert!(db.characters[&1]["svSpar"].is_null());
    assert_eq!(can_support(&room, 1, 2), Some(false));
}
#[test]
fn tournament_odd_roster_bye_waits_twenty_seconds_and_is_durable() {
    let (state, mut db, mut room, _rx) = fixture(1);
    join_all(&state, &mut db, &mut room, 1);
    let mut r = first_room(&db);
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut r,
        start(),
        start() + 19999,
        start() + 960000,
    )
    .unwrap();
    assert_eq!(r.members[&1].bye, 0);
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut r,
        start(),
        start() + 20000,
        start() + 960000,
    )
    .unwrap();
    assert_eq!(r.members[&1].bye, 1);
    assert_eq!(r.members[&1].pts, 2);
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut r,
        start(),
        start() + 20001,
        start() + 960000,
    )
    .unwrap();
    assert_eq!(r.members[&1].bye, 1);
}
#[test]
fn tournament_leave_forfeits_real_match_and_restores_public_location() {
    let (state, mut db, mut room, _rx) = fixture(2);
    join_all(&state, &mut db, &mut room, 2);
    let mut book = load(&db).unwrap();
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut book.events.get_mut(&start()).unwrap().rooms[0],
        start(),
        start(),
        start() + 960000,
    )
    .unwrap();
    save(&mut db, &book).unwrap();
    let out = leave(&state, &mut db, &mut room, 1, start() + 6000).unwrap();
    assert_eq!(out["map"], "vanKhe");
    assert_eq!(out["instance"], "");
    assert_eq!(first_room(&db).members[&2].win, 1);
    assert_eq!(first_room(&db).members[&1].fought, 0);
    assert_eq!(db.characters[&1]["hp"], 300);
    assert!(db.characters[&2]["svSpar"].is_null());
}
#[test]
fn tournament_honor_mails_once_and_expiry_restores_after_restart() {
    let (state, mut db, mut room, _rx) = fixture(2);
    join_all(&state, &mut db, &mut room, 2);
    let mut book = load(&db).unwrap();
    for p in book.events.get_mut(&start()).unwrap().rooms[0]
        .members
        .values_mut()
    {
        p.fought = 3;
        p.win = 2;
        p.lose = 1;
    }
    maintain(&state, &mut db, &mut book, start() + 1620000).unwrap();
    save(&mut db, &book).unwrap();
    assert!(book.events[&start()].settled);
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
    assert_eq!(
        db.characters[&1]["svTournamentResult"]["result"]["pages"],
        75
    );
    assert_eq!(
        db.characters[&1]["record"]["act"]["thiDau"],
        json!({"n":1,"w":1,"best":7,"sum":7})
    );
    let ranking = crate::systems::rankings::view(
        &state,
        &db,
        1,
        &json!({"kind":"thiDau"}),
        start() + 1620000,
    );
    assert_eq!(ranking["open"], true);
    assert_eq!(ranking["rows"][0]["value"], 7);
    let before = db.characters.clone();
    maintain(&state, &mut db, &mut book, start() + 1620001).unwrap();
    assert_eq!(db.characters, before);
    prepare_join(&state, &mut db, 1, start() + 1800000).unwrap();
    assert_eq!(db.characters[&1]["map"], "vanKhe");
    assert_eq!(db.characters[&1]["instance"], "");
}

#[test]
fn tournament_contribution_uses_real_two_percent_damage_not_elapsed_seconds() {
    let (state, mut db, mut room, _rx) = fixture(2);
    join_all(&state, &mut db, &mut room, 2);
    let mut r = first_room(&db);
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut r,
        start(),
        start(),
        start() + 960000,
    )
    .unwrap();
    let m = r.matches.values().next().unwrap().clone();
    crate::systems::ui_spar::note_hit(&mut db, 1, 2, 500, 490, m.starts + 1).unwrap();
    crate::systems::ui_spar::note_hit(&mut db, 2, 1, 500, 491, m.starts + 1).unwrap();
    crate::systems::ui_spar::finish_scheduled(
        &state,
        &mut db,
        &m.id,
        Some(1),
        "quit",
        m.starts + 2,
    )
    .unwrap();
    consume(&state, &mut db, &mut r, m.starts + 2, start()).unwrap();
    assert_eq!(
        r.members[&1].fought, 1,
        "exactly2% HP damage earns credit even in a quick match"
    );
    assert_eq!(
        r.members[&2].fought, 0,
        "less than2% remains uncredited however long it lasts"
    );
}

#[test]
fn tournament_qualifier_twelve_attempt_cap_includes_byes() {
    let (state, mut db, mut room, _rx) = fixture(2);
    join_all(&state, &mut db, &mut room, 2);
    let mut r = first_room(&db);
    {
        let p = r.members.get_mut(&1).unwrap();
        p.win = 6;
        p.lose = 5;
        p.bye = 1;
    }
    qualifiers(
        &state,
        &mut db,
        &mut room,
        &mut r,
        start(),
        start() + 30000,
        start() + 960000,
    )
    .unwrap();
    assert!(r.matches.is_empty());
    assert_eq!(
        r.members[&1].win + r.members[&1].lose + r.members[&1].bye,
        12
    );
}

#[test]
fn tournament_membership_survives_rename_and_rejoin_cannot_leave_another_instance() {
    let (state, mut db, mut room, _rx) = fixture(1);
    join_all(&state, &mut db, &mut room, 1);
    db.characters.get_mut(&1).unwrap()["name"] = json!("Renamed");
    assert!(valid_instance(
        &state,
        &db,
        &db.characters[&1],
        MAP,
        &instance(start(), 1),
        start()
    ));
    db.characters.get_mut(&1).unwrap()["map"] = json!("vanKhe");
    db.characters.get_mut(&1).unwrap()["instance"] = json!("other-private");
    room.map_id = "vanKhe".into();
    room.room_id = "room_vanKhe_other-private_1".into();
    assert!(join(&state, &mut db, &room, "player-1", 1, start() + 10000).is_err());
    assert_eq!(db.characters[&1]["instance"], "other-private");
}

#[tokio::test]
async fn tournament_failed_room_commit_does_not_publish_or_leave_live_spar() {
    let (state, mut db, mut room, mut receivers) = fixture(2);
    join_all(&state, &mut db, &mut room, 2);
    *state.db.write().await = db.clone();
    let before = db.clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&obstruction).unwrap();
    let result = crate::ws::commit_room_change(&state, &mut room, |db, room| {
        let mut r = first_room(db);
        qualifiers(&state, db, room, &mut r, start(), start(), start() + 960000)?;
        Ok(())
    })
    .await;
    std::fs::remove_dir(&obstruction).unwrap();
    assert!(result.is_err());
    assert_eq!(*state.db.read().await, before);
    assert!(receivers.iter_mut().all(|rx| rx.try_recv().is_err()));
    assert_eq!(room.players["player-1"].hp, 300);
}
