use super::*;
use crate::state::test_support;

fn start(kind: &str) -> i64 {
    (0..3)
        .map(|offset| -VN_OFFSET_MS + offset * PERIOD_MS)
        .find(|start| variant(*start) == kind)
        .unwrap()
}

fn empty_room(map: &str, line: u32) -> MapRoom {
    MapRoom {
        room_id: format!("room_{map}_{line}"),
        map_id: map.into(),
        line,
        players: HashMap::new(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: Vec::new(),
        arena: None,
    }
}

fn fixture(count: u64) -> (Arc<AppState>, PersistentDb, MapRoom) {
    let state = test_support::state();
    assert!(eligible_map(&state, "huyetTrach"));
    let mut db = PersistentDb::default();
    let mut room = empty_room("huyetTrach", 1);
    for account in 1..=count {
        let mut ch = state.initial_char_template.clone();
        ch["name"] = json!(format!("Player{account}"));
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        ch["map"] = json!("huyetTrach");
        ch["instance"] = json!("");
        ch["hp"] = json!(1000);
        ch["mail"] = json!([]);
        db.characters.insert(account, ch);
        let (tx, rx) = mpsc::unbounded_channel();
        // Keep the receiver alive so it models an authenticated connection.
        std::mem::forget(rx);
        let mut player = test_support::player(account, tx);
        let session = format!("session-{account}");
        player.session_id = session.clone();
        player.realm = 1;
        player.layer = 1;
        player.hp = 1000;
        state.active_sessions.insert(account, session.clone());
        room.players.insert(session, player);
    }
    (state, db, room)
}

fn points(db: &PersistentDb, account: u64, start: i64) -> i64 {
    number(&round_row(&db.characters[&account], start)["pts"])
}

fn hit(
    state: &AppState,
    db: &mut PersistentDb,
    monster: &mut MonsterInstance,
    account: u64,
    amount: i64,
    now: i64,
) -> i64 {
    monster_damage(state, db, "huyetTrach", "", account, monster, amount, now)
        .unwrap()
        .unwrap()
}

fn leader(room: &MapRoom) -> MonsterInstance {
    room.monsters
        .values()
        .find(|monster| is_monster(&monster.id))
        .unwrap()
        .clone()
}

#[test]
fn schedule_matches_vietnam_six_hour_twenty_minute_cycle() {
    let midnight = -VN_OFFSET_MS;
    assert_eq!(window(midnight).start, midnight);
    assert!(window(midnight).phase_live);
    assert!(window(midnight + DURATION_MS - 1).phase_live);
    assert!(!window(midnight + DURATION_MS).phase_live);
    assert_eq!(window(midnight + DURATION_MS).next, midnight + PERIOD_MS);
    assert_eq!(variant(midnight), "tran");
    assert_eq!(variant(midnight + PERIOD_MS), "vuong");
    assert_eq!(variant(midnight + PERIOD_MS * 2), "flee");
}

#[test]
fn event_rules_match_archived_public_gameplay_constants() {
    let script = "import * as p from './web/src/game/data/activityDrops.v2.js';console.log(JSON.stringify({schedule:p.Zn,tran:p.er,flee:p.qn,points:p.Xn,threshold:p.Yn,top:p.$n,scale:p.or(100,2)}))";
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node is needed for archived public gameplay contracts");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let source: Value = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(source["schedule"]["periodMs"], PERIOD_MS);
    assert_eq!(source["schedule"]["durationMs"], DURATION_MS);
    assert_eq!(
        source["tran"],
        json!({"everyMs":TRAN_EVERY,"lastMs":TRAN_DURATION,"r":TRAN_RADIUS as i64,
        "holdMs":TRAN_HOLD,"minMs":TRAN_MIN,"pts":5})
    );
    assert_eq!(
        source["flee"],
        json!({"at":FLEE_AT,"escape":FLEE_DURATION,"speed":0.85,"pts":15})
    );
    assert_eq!(source["points"], json!({"mob":1,"leader":10}));
    assert_eq!(source["threshold"], 0.02);
    assert_eq!(source["top"], json!(TOP_REWARDS));
    assert_eq!(source["scale"], 700);
}

#[test]
fn normal_kills_validate_map_level_and_instance_and_milestones_are_once() {
    let (state, mut db, _) = fixture(1);
    let start = start("tran");
    let now = start + 1000;
    let kind = state.maps["huyetTrach"]["spawns"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|spawn| spawn["monster"].as_str())
        .find(|kind| {
            state.monsters_catalog[*kind]["level"].as_i64().unwrap_or(0) >= LEVEL_MIN
                && !state.monsters_catalog[*kind]["boss"].is_object()
                && !state.monsters_catalog[*kind]["elite"].is_object()
        })
        .unwrap();
    let ch = db.characters.get_mut(&1).unwrap();
    for _ in 0..20 {
        assert!(record_kill(&state, ch, kind, now));
    }
    assert_eq!(round_row(ch, start)["pts"], 20);
    assert_eq!(ch["mail"][0]["id"], format!("tide:{start}:0"));
    ch["mail"] = json!([]);
    assert!(record_kill(&state, ch, kind, now));
    assert!(ch["mail"].as_array().unwrap().is_empty());
    let before = ch.clone();
    assert!(!record_kill(&state, ch, kind, start + DURATION_MS));
    assert_eq!(*ch, before);
    ch["instance"] = json!("private");
    let before = ch.clone();
    assert!(!record_kill(&state, ch, kind, now));
    assert_eq!(*ch, before);
    ch["instance"] = json!("");
    ch["map"] = json!("lacPhong");
    assert!(!record_kill(&state, ch, kind, now));
}

#[test]
fn leader_qualifies_real_two_percent_damage_and_never_repeats_after_restart() {
    let (state, mut db, mut room) = fixture(3);
    let start = start("tran");
    let now = start + LEADER_AT;
    sync_room(&state, &mut db, &mut room, now - 1).unwrap();
    assert!(room.monsters.is_empty());
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let mut boss = leader(&room);
    assert_eq!(
        allow_monster_damage(&state, &db, &room, 1, &boss.id, now),
        Some(true)
    );
    let max = boss.max_hp;
    let threshold = (max * 2 + 99) / 100;
    assert_eq!(
        hit(&state, &mut db, &mut boss, 1, threshold - 1, now),
        threshold - 1
    );
    assert_eq!(
        hit(&state, &mut db, &mut boss, 2, threshold, now),
        threshold
    );
    assert_eq!(
        hit(&state, &mut db, &mut boss, 3, i64::MAX, now),
        max - (threshold - 1) - threshold
    );
    assert_eq!(points(&db, 1, start), 0);
    assert_eq!(points(&db, 2, start), 10);
    assert_eq!(points(&db, 3, start), 10);
    let snapshot = db.clone();
    assert_eq!(hit(&state, &mut db, &mut boss, 3, max, now), 0);
    assert_eq!(db, snapshot);
    let mut restored: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    let mut second = empty_room("huyetTrach", 1);
    sync_room(&state, &mut restored, &mut second, now + 1000).unwrap();
    assert!(second.monsters.is_empty());
    assert_eq!(points(&restored, 2, start), 10);
}

#[test]
fn stale_projection_wrong_map_private_room_and_unbound_session_cannot_score() {
    let (state, mut db, mut room) = fixture(1);
    let start = start("tran");
    let now = start + LEADER_AT;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let mut boss = leader(&room);
    let before = db.clone();
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "huyetTrach",
            "private",
            1,
            &mut boss,
            1,
            now
        )
        .unwrap(),
        Some(0)
    );
    assert_eq!(
        monster_damage(&state, &mut db, "vanKhe", "", 1, &mut boss, 1, now).unwrap(),
        Some(0)
    );
    state.active_sessions.remove(&1);
    assert_eq!(
        hit(
            &state,
            &mut db,
            &mut boss,
            1,
            before.characters[&1]["hp"].as_i64().unwrap(),
            now
        ),
        0
    );
    assert_eq!(db, before);
    state.active_sessions.insert(1, "session-1".into());
    assert_eq!(
        hit(
            &state,
            &mut db,
            &mut boss,
            1,
            1,
            start + PERIOD_MS + LEADER_AT
        ),
        0
    );
    room.room_id = "room_huyetTrach_private_1".into();
    assert_eq!(
        allow_monster_damage(&state, &db, &room, 1, &boss.id, now),
        Some(false)
    );
    assert!(sync_room(&state, &mut db, &mut room, now).unwrap());
    assert!(room.monsters.is_empty());
}

#[test]
fn flee_starts_early_moves_away_and_expires_without_credit() {
    let (state, mut db, mut room) = fixture(1);
    let start = start("flee");
    let now = start + FLEE_AT;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let boss = leader(&room);
    let player = room.players.get_mut("session-1").unwrap();
    player.x = boss.x - 1.;
    player.y = boss.y;
    sync_room(&state, &mut db, &mut room, now + 80).unwrap();
    let moved = leader(&room);
    assert!(moved.x > boss.x);
    assert!(is_fleeing(&moved.id, now));
    sync_room(&state, &mut db, &mut room, now + FLEE_DURATION).unwrap();
    assert!(room.monsters.is_empty());
    let mut stale = moved;
    assert_eq!(
        hit(
            &state,
            &mut db,
            &mut stale,
            1,
            i64::MAX,
            now + FLEE_DURATION
        ),
        0
    );
    assert_eq!(points(&db, 1, start), 0);
}

#[test]
fn flee_kill_awards_fifteen_and_independent_lines_keep_their_health() {
    let (state, mut db, mut room) = fixture(1);
    let start = start("flee");
    let now = start + FLEE_AT;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let mut boss = leader(&room);
    let mut other = empty_room("huyetTrach", 2);
    sync_room(&state, &mut db, &mut other, now).unwrap();
    let other_boss = leader(&other);
    assert_ne!(boss.id, other_boss.id);
    let mut cross_line = other_boss.clone();
    let before = db.clone();
    assert_eq!(hit(&state, &mut db, &mut cross_line, 1, i64::MAX, now), 0);
    assert_eq!(db, before);
    hit(&state, &mut db, &mut boss, 1, i64::MAX, now);
    assert_eq!(points(&db, 1, start), 15);
    sync_room(&state, &mut db, &mut other, now + 80).unwrap();
    assert_eq!(leader(&other).hp, other_boss.hp);
}

fn place(room: &mut MapRoom, x: f64, y: f64) {
    for player in room.players.values_mut() {
        player.x = x;
        player.y = y;
    }
}

#[test]
fn formation_requires_observed_ten_seconds_and_minimum_individual_contribution() {
    let (state, mut db, mut room) = fixture(3);
    let start = start("tran");
    let now = start + TRAN_EVERY;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let view = info_payload_for(&state, &db, 1, now, Some(("huyetTrach", 1)));
    let x = view["tran"]["x"].as_f64().unwrap();
    let y = view["tran"]["y"].as_f64().unwrap();
    place(&mut room, x, y);
    room.players.get_mut("session-3").unwrap().x = x + 10.;
    for second in 1..=8 {
        sync_room(&state, &mut db, &mut room, now + second * 1000).unwrap();
    }
    room.players.get_mut("session-3").unwrap().x = x;
    for second in 9..=11 {
        sync_room(&state, &mut db, &mut room, now + second * 1000).unwrap();
    }
    assert_eq!(points(&db, 1, start), 5);
    assert_eq!(points(&db, 2, start), 5);
    assert_eq!(points(&db, 3, start), 0);
    let view = info_payload_for(&state, &db, 1, now + 11000, Some(("huyetTrach", 1)));
    assert!(view["tran"].is_null());
    assert_eq!(view["tranDone"], 1);
    let after = db.clone();
    sync_room(&state, &mut db, &mut room, now + 12000).unwrap();
    assert_eq!(points(&db, 1, start), points(&after, 1, start));
}

#[test]
fn formation_gaps_death_and_reconnect_do_not_fabricate_hold_time() {
    let (state, mut db, mut room) = fixture(1);
    let start = start("tran");
    let now = start + TRAN_EVERY;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let formation = load(&db).unwrap().encounters[&encounter_key(start, "huyetTrach", 1)]
        .tran
        .clone()
        .unwrap();
    place(&mut room, formation.x, formation.y);
    for second in 1..=5 {
        sync_room(&state, &mut db, &mut room, now + second * 1000).unwrap();
    }
    sync_room(&state, &mut db, &mut room, now + 20000).unwrap();
    assert_eq!(
        info_payload_for(&state, &db, 1, now + 20000, Some(("huyetTrach", 1)))["tran"]["hold"],
        0
    );
    for second in 21..=23 {
        sync_room(&state, &mut db, &mut room, now + second * 1000).unwrap();
    }
    room.players.get_mut("session-1").unwrap().hp = 0;
    sync_room(&state, &mut db, &mut room, now + 24000).unwrap();
    assert_eq!(
        info_payload_for(&state, &db, 1, now + 24000, Some(("huyetTrach", 1)))["tran"]["hold"],
        0
    );
    room.players.get_mut("session-1").unwrap().hp = 1000;
    state.active_sessions.insert(1, "replacement".into());
    for second in 25..=39 {
        sync_room(&state, &mut db, &mut room, now + second * 1000).unwrap();
    }
    assert_eq!(points(&db, 1, start), 0);
    assert_eq!(
        info_payload_for(&state, &db, 1, now + 40000, Some(("huyetTrach", 1)))["tran"],
        Value::Null
    );
}

#[test]
fn top_three_settles_offline_once_with_deterministic_ties_and_mail_receipts() {
    let (state, mut db, _) = fixture(5);
    let start = start("tran");
    for (account, points) in [(1, 12), (2, 12), (3, 10), (4, 9), (5, 0)] {
        let ch = db.characters.get_mut(&account).unwrap();
        if points > 0 {
            add_points(&state, ch, start, points, start + 1000).unwrap();
        }
    }
    assert!(expire(&state, &mut db, start + DURATION_MS).unwrap());
    for (account, quantity) in [(1, 5), (2, 3), (3, 2)] {
        let mail = &db.characters[&account]["mail"][0];
        assert_eq!(mail["items"][0]["qty"], quantity);
    }
    assert!(db.characters[&4]["mail"].as_array().unwrap().is_empty());
    let book = load(&db).unwrap();
    assert_eq!(
        book.rounds[&start]
            .top
            .iter()
            .map(|row| row.account)
            .collect::<Vec<_>>(),
        [1, 2, 3]
    );
    db.characters.get_mut(&1).unwrap()["mail"] = json!([]);
    let mut restored: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    assert!(!expire(&state, &mut restored, start + DURATION_MS + 1000).unwrap());
    assert!(restored.characters[&1]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    assert_eq!(restored, db);
}

#[test]
fn reward_validation_prevents_partial_settlement_and_history_is_bounded() {
    let (state, mut db, _) = fixture(3);
    let start = start("tran");
    for account in 1..=3 {
        add_points(
            &state,
            db.characters.get_mut(&account).unwrap(),
            start,
            10,
            start + 1000,
        )
        .unwrap();
    }
    db.characters.get_mut(&2).unwrap()["mail"] = json!({"invalid":true});
    let before = db.clone();
    assert!(expire(&state, &mut db, start + DURATION_MS).is_err());
    assert_eq!(db, before);
    db.characters.get_mut(&2).unwrap()["mail"] = json!([]);
    expire(&state, &mut db, start + DURATION_MS).unwrap();
    expire(&state, &mut db, start + DURATION_MS + 8 * DAY_MS).unwrap();
    assert!(load(&db).unwrap().rounds.is_empty());
    for ch in db.characters.values() {
        assert!(ch["welfare"]["tide"]["rounds"]
            .as_object()
            .unwrap()
            .is_empty());
    }
    let after = db.clone();
    assert!(!expire(&state, &mut db, start + DURATION_MS + 8 * DAY_MS + 1000).unwrap());
    assert_eq!(db, after);
}

#[tokio::test]
async fn offline_tick_persists_settlement_without_active_rooms() {
    let (state, db, _) = fixture(1);
    *state.db.write().await = db;
    let start = start("tran");
    state
        .mutate_persisted(|db| {
            add_points(
                &state,
                db.characters.get_mut(&1).unwrap(),
                start,
                10,
                start + 1000,
            )?;
            Ok(())
        })
        .await
        .unwrap();
    tick(&state, start + DURATION_MS).await;
    let db = state.db.read().await;
    assert_eq!(db.characters[&1]["mail"][0]["items"][0]["qty"], 5);
    assert!(load(&db).unwrap().rounds[&start].settled);
}

#[tokio::test]
async fn failed_storage_rolls_back_leader_health_points_and_milestone_mail_together() {
    let (state, mut db, mut room) = fixture(1);
    let start = start("tran");
    let now = start + LEADER_AT;
    add_points(&state, db.characters.get_mut(&1).unwrap(), start, 10, now).unwrap();
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let monster = leader(&room);
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    let failed = crate::ws::commit_room_change(&state, &mut room, |db, pending| {
        monster_damage(
            &state,
            db,
            "huyetTrach",
            "",
            1,
            pending.monsters.get_mut(&monster.id).unwrap(),
            i64::MAX,
            now,
        )
    })
    .await;
    assert!(failed.is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.monsters[&monster.id].hp, monster.max_hp);
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, pending| {
        monster_damage(
            &state,
            db,
            "huyetTrach",
            "",
            1,
            pending.monsters.get_mut(&monster.id).unwrap(),
            i64::MAX,
            now,
        )
    })
    .await
    .unwrap();
    let db = state.db.read().await;
    assert_eq!(points(&db, 1, start), 20);
    assert_eq!(room.monsters[&monster.id].hp, 0);
    let expected = format!("tide:{start}:0");
    assert_eq!(
        db.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|mail| mail["id"] == expected)
            .count(),
        1
    );
}
