use super::*;
use std::sync::Arc;
use tokio::sync::mpsc;

fn at(s: &str) -> i64 {
    chrono::DateTime::parse_from_rfc3339(s)
        .unwrap()
        .timestamp_millis()
}
fn start() -> i64 {
    at("2026-11-29T15:00:00+07:00")
}
fn character(aid: u64, level: i64) -> Value {
    json!({"name":format!("War{aid}"),"sect":"thaiHu","realm":level/9,"layer":level%9+1,"hp":1000,"mp":1000,"map":"lacPhong","instance":"","x":32.5,"y":33.,"inventory":[],"mail":[],"root":{"elements":["kim"]}})
}
fn fixture(n: u64) -> (Arc<AppState>, PersistentDb) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    for aid in 1..=n {
        db.characters.insert(aid, character(aid, 24));
    }
    (state, db)
}
fn join(state: &AppState, db: &mut PersistentDb, aid: u64) -> Value {
    transaction(
        state,
        db,
        aid,
        "warJoin",
        &json!({"side":"ta","points":999999,"kills":999999,"reward":true}),
        start() - 60_000,
    )
    .unwrap()
}
fn member(db: &PersistentDb, aid: u64) -> Member {
    load(db, start()).unwrap().unwrap().members[&aid.to_string()].clone()
}
fn room(
    state: &AppState,
    db: &PersistentDb,
    ids: &[u64],
) -> (MapRoom, Vec<mpsc::UnboundedReceiver<String>>) {
    let inst = member(db, ids[0]).instance;
    let mut room = MapRoom {
        room_id: format!("room_{MAP}_{inst}_1"),
        map_id: MAP.into(),
        line: 1,
        players: HashMap::new(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: vec![],
        arena: None,
    };
    let mut receivers = Vec::new();
    for aid in ids {
        let (tx, rx) = mpsc::unbounded_channel();
        receivers.push(rx);
        let sid = format!("war-session-{aid}");
        state.active_sessions.insert(*aid, sid.clone());
        let ch = &db.characters[aid];
        room.players.insert(
            sid.clone(),
            PlayerRoomEntity {
                session_id: sid,
                account_id: *aid,
                auth_token: String::new(),
                short_n: *aid as u32,
                name: ch["name"].as_str().unwrap().into(),
                x: 40. + *aid as f64,
                y: 28.,
                sect: "thaiHu".into(),
                realm: 2,
                layer: 7,
                hp: 1000,
                max_hp: 1000,
                mp: 1000,
                max_mp: 1000,
                action: "idle".into(),
                gender: String::new(),
                guild: String::new(),
                look: String::new(),
                avatar: String::new(),
                frame: String::new(),
                outfit: String::new(),
                bg: String::new(),
                back: String::new(),
                spirit: String::new(),
                fxs: String::new(),
                ride: String::new(),
                pet: String::new(),
                ally: String::new(),
                title: String::new(),
                puppets: String::new(),
                color: 0,
                pk: 0,
                vip: 0,
                war_side: side_number(db, ch),
                war_rank: rank_number(db, ch),
                target_id: None,
                auto_combat: false,
                meditate: false,
                last_attack_at: 0,
                combo_step: 0,
                auto_skill_idx: 0,
                skill_cooldowns: HashMap::new(),
                effects: HashMap::new(),
                last_move_at: 0,
                movement_credit: 0.,
                dead_at: 0,
                tx,
            },
        );
    }
    (room, receivers)
}
fn modify_member(db: &mut PersistentDb, aid: u64, f: impl FnOnce(&mut Member)) {
    let mut r = load(db, start()).unwrap().unwrap();
    f(r.members.get_mut(&aid.to_string()).unwrap());
    save(db, &r).unwrap();
}
fn corpse(room: &mut MapRoom, aid: u64, now: i64) {
    let p = room
        .players
        .values_mut()
        .find(|p| p.account_id == aid)
        .unwrap();
    p.hp = 0;
    p.action = "dead".into();
    p.dead_at = now;
}

#[test]
fn war_public_schedules_registration_live_and_next_round_are_exact() {
    for time in ["15:00:00", "20:30:00", "23:35:00"] {
        let s = at(&format!("2026-11-29T{time}+07:00"));
        assert_eq!(window(s - 300_001).phase, "idle");
        assert_eq!(window(s - 300_000).phase, "announce");
        assert_eq!(window(s).phase, "live");
        assert_eq!(window(s).end - s, 20 * 60_000);
        assert_eq!(window(s + 1_199_999).start, s);
        assert!(window(s + DURATION).start > s);
    }
    assert_eq!(
        window(at("2026-11-29T23:55:00+07:00")).start,
        at("2026-11-30T15:00:00+07:00")
    );
}

#[test]
fn war_join_replay_side_and_live_reentry_use_one_durable_entry() {
    let (state, mut db) = fixture(2);
    let first = join(&state, &mut db, 1);
    join(&state, &mut db, 2);
    assert_eq!(first["side"], "chinh");
    assert_eq!(member(&db, 2).side, "ta");
    assert_eq!(member(&db, 1).points, 0);
    assert_eq!(db.characters[&1]["warDay"]["used"], 1);
    let before = db.clone();
    join(&state, &mut db, 1);
    assert_eq!(db, before);
    let original = member(&db, 1);
    leave(&state, &mut db, 1, start()).unwrap();
    assert_eq!(db.characters[&1]["map"], "lacPhong");
    assert_eq!(db.characters[&1]["x"], 32.5);
    transaction(&state, &mut db, 1, "warJoin", &json!({}), start() + 1000).unwrap();
    assert_eq!(member(&db, 1).side, original.side);
    assert_eq!(member(&db, 1).instance, original.instance);
    assert!(!member(&db, 1).ticket);
    assert!(db.characters[&1]["inventory"]
        .as_array()
        .unwrap()
        .is_empty());
    assert_eq!(side_number(&db, &db.characters[&2]), Some(2));
}

#[test]
fn war_new_registration_closes_at_start_and_validation_never_charges() {
    let (state, mut db) = fixture(1);
    // The command helper may sweep due activity maintenance. Compare rejected
    // admission against the same maintenance baseline, including its floor.
    expire(&state, &mut db, start() - 300_001).unwrap();
    for now in [start() - 300_001, start(), start() + 1, start() + DURATION] {
        let mut db = db.clone();
        let before = db.clone();
        assert!(transaction(&state, &mut db, 1, "warJoin", &json!({}), now).is_err());
        assert_eq!(db, before);
    }
    for (k, v) in [
        ("hp", json!(0)),
        ("realm", json!(0)),
        ("breakthrough", json!({"end":start()})),
        ("trial", json!({"id":"other"})),
        ("instance", json!("private-other")),
    ] {
        let mut db = db.clone();
        db.characters.get_mut(&1).unwrap()[k] = v;
        let before = db.clone();
        assert!(transaction(&state, &mut db, 1, "warJoin", &json!({}), start() - 1).is_err());
        assert_eq!(db, before);
    }
}

#[test]
fn war_overhead_rank_uses_authoritative_points_and_requires_current_room() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    for (points, expected) in [
        (0, 1),
        (79, 1),
        (80, 2),
        (199, 2),
        (200, 3),
        (340, 4),
        (500, 5),
    ] {
        modify_member(&mut db, 1, |m| m.points = points);
        assert_eq!(rank_number(&db, &db.characters[&1]), Some(expected));
    }
    for (key, value) in [("map", json!("lacPhong")), ("instance", json!("b9.9"))] {
        let mut forged = db.characters[&1].clone();
        forged[key] = value;
        assert_eq!(rank_number(&db, &forged), None);
    }
    let mut forged = db.characters[&1].clone();
    forged[META]["instance"] = json!("b9.9");
    assert_eq!(rank_number(&db, &forged), None);
    db.liveops_state
        .insert(key(start()), json!({"broken":true}));
    assert_eq!(rank_number(&db, &db.characters[&1]), None);
}

#[test]
fn war_extra_daily_round_consumes_one_real_bound_ticket_and_replay_is_free() {
    let (state, mut db) = fixture(1);
    expire(&state, &mut db, start() - 1).unwrap();
    let ch = db.characters.get_mut(&1).unwrap();
    ch["warDay"] = json!({"day":"2026-11-29","used":1});
    let before = db.clone();
    assert!(transaction(&state, &mut db, 1, "warJoin", &json!({}), start() - 1).is_err());
    assert_eq!(db, before);
    db.characters.get_mut(&1).unwrap()["inventory"] =
        json!([{"id":"chinhTaLenh","qty":2,"bound":true}]);
    join(&state, &mut db, 1);
    assert!(member(&db, 1).ticket);
    assert_eq!(db.characters[&1]["inventory"][0]["qty"], 1);
    let before = db.clone();
    join(&state, &mut db, 1);
    assert_eq!(db, before);
}

#[tokio::test]
async fn war_rejected_command_rolls_back_maintenance_and_economy_in_durable_boundary() {
    let (state, mut db) = fixture(1);
    db.characters.get_mut(&1).unwrap()["warDay"] = json!({"day":"2026-11-29","used":1});
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let before_file = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
    assert!(!before.liveops_state.contains_key(WEEK_RETIRED));
    assert!(state
        .mutate_persisted(|db| { transaction(&state, db, 1, "warJoin", &json!({}), start() - 1) })
        .await
        .is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(
        std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
        before_file
    );
}

#[test]
fn war_fortieth_capacity_and_side_counts_are_server_owned() {
    let (state, mut db) = fixture(41);
    for aid in 1..=41 {
        join(&state, &mut db, aid);
    }
    let r = load(&db, start()).unwrap().unwrap();
    assert_eq!(r.rooms.len(), 2);
    let first = &member(&db, 1).instance;
    assert_eq!(
        r.members.values().filter(|m| m.instance == *first).count(),
        40
    );
    assert_eq!(
        r.members
            .values()
            .filter(|m| m.instance == *first && m.side == "chinh")
            .count(),
        20
    );
    assert_ne!(member(&db, 41).instance, *first);
}

#[test]
fn war_live_scoreboard_matches_client_contract_and_is_private_to_each_battle() {
    let (state, mut db) = fixture(42);
    let empty = view(&state, &db, 9, start() + 1000).unwrap();
    assert_eq!(empty["top"], json!([]));
    assert!(empty["me"].is_null());

    db.characters.insert(8, character(8, 36));
    // Realm bands prefer existing capacity; they do not create private rooms.
    // Fill the first battle before registering the separate-board actor.
    for aid in (1..=7).chain(10..=42) {
        join(&state, &mut db, aid);
    }
    join(&state, &mut db, 8);
    assert_ne!(member(&db, 1).instance, member(&db, 8).instance);
    let mut round = load(&db, start()).unwrap().unwrap();
    for (aid, points, kills) in [
        (1_u64, 20_u64, 4_u64),
        (2, 80, 2),
        (3, 80, 5),
        (4, 80, 5),
        (5, 60, 0),
        (6, 40, 0),
        (7, 30, 0),
        (8, 9999, 9999),
    ] {
        let m = round.members.get_mut(&aid.to_string()).unwrap();
        m.points = points;
        m.kills = kills;
        m.assists = aid;
    }
    save(&mut db, &round).unwrap();
    let before = db.clone();
    let payload = view(&state, &db, 1, start() + 1000).unwrap();
    assert_eq!(payload["phase"], "live");
    assert_eq!(
        payload["top"],
        json!([
            {"name":"War3","side":"chinh","points":80,"kills":5},
            {"name":"War4","side":"ta","points":80,"kills":5},
            {"name":"War2","side":"ta","points":80,"kills":2},
            {"name":"War5","side":"chinh","points":60,"kills":0},
            {"name":"War6","side":"ta","points":40,"kills":0}
        ])
    );
    assert_eq!(
        payload["me"],
        json!({"pos":7,"rank":1,"points":20,"kills":4,"assists":1})
    );
    let other = view(&state, &db, 8, start() + 1000).unwrap();
    assert_eq!(
        other["top"],
        json!([{"name":"War8","side":"chinh","points":9999,"kills":9999}])
    );
    assert_eq!(other["me"]["pos"], 1);
    let outsider = view(&state, &db, 9, start() + 1000).unwrap();
    assert_eq!(outsider["top"], json!([]));
    assert!(outsider["me"].is_null());
    assert_eq!(db, before);

    let restored: PersistentDb = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    assert_eq!(view(&state, &restored, 1, start() + 1000).unwrap(), payload);
}

#[test]
fn war_private_admission_rejects_tampered_round_account_and_instance() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    let ch = db.characters[&1].clone();
    let inst = ch["instance"].as_str().unwrap();
    assert!(valid_instance(&db, &ch, MAP, inst, start()));
    for (k, v) in [
        ("aid", json!(2)),
        ("round", json!(start() + 1)),
        ("instance", json!("other")),
    ] {
        let mut forged = ch.clone();
        forged[META][k] = v;
        assert!(!valid_instance(&db, &forged, MAP, inst, start()));
    }
    assert!(!valid_instance(&db, &ch, "lacPhong", inst, start()));
    assert!(!valid_instance(&db, &ch, MAP, inst, start() + DURATION));
}

#[test]
fn war_bases_protection_factions_support_and_khi_the_are_authoritative() {
    let (state, mut db) = fixture(3);
    for aid in 1..=3 {
        join(&state, &mut db, aid);
    }
    let (mut room, _rx) = room(&state, &db, &[1, 2, 3]);
    let now = start() + 1000;
    assert!(allow_player_damage(&db, &room, 1, 2, now));
    assert!(!allow_player_damage(&db, &room, 1, 3, now));
    assert!(can_support(&db, &room, 1, 3, now));
    assert!(!can_support(&db, &room, 1, 2, now));
    assert!(damage_multiplier(&db, &room, 2, 1, now) > 0.5);
    assert!(damage_multiplier(&db, &room, 1, 2, now) < 0.5);
    let p = room.players.get_mut("war-session-2").unwrap();
    p.x = 79.5;
    p.y = 28.;
    assert!(!allow_player_damage(&db, &room, 1, 2, now));
    assert_eq!(
        monster_can_attack_player(&db, &room, "warBinhChinh", 2, now),
        Some(false)
    );
    room.players.get_mut("war-session-2").unwrap().x = 43.;
    modify_member(&mut db, 2, |m| m.protected_until = now + 1);
    assert!(!allow_player_damage(&db, &room, 1, 2, now));
    assert!(!allow_player_damage(&db, &room, 1, 2, start() - 1));
}

#[test]
fn war_real_pvp_death_assists_and_duplicate_corpse_are_durable() {
    let (state, mut db) = fixture(3);
    for aid in 1..=3 {
        join(&state, &mut db, aid);
    }
    let (mut room, _rx) = room(&state, &db, &[1, 2, 3]);
    let now = start() + 40_000;
    record_player_damage(&mut db, &room, 3, 2, 100, now - 1000).unwrap();
    record_player_damage(&mut db, &room, 1, 2, 900, now).unwrap();
    record_pvp_kill(&state, &mut db, &room, 1, 2, now).unwrap();
    assert_eq!(member(&db, 1).kills, 0);
    corpse(&mut room, 2, now);
    record_pvp_kill(&state, &mut db, &room, 1, 2, now).unwrap();
    assert_eq!(member(&db, 1).kills, 1);
    assert_eq!(member(&db, 1).points, 6);
    assert_eq!(member(&db, 3).assists, 1);
    assert_eq!(member(&db, 3).points, 3);
    let durable: PersistentDb = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    db = durable;
    let before = db.clone();
    record_pvp_kill(&state, &mut db, &room, 1, 2, now + 1).unwrap();
    assert_eq!(db, before);
    corpse(&mut room, 2, now + 14_000);
    record_pvp_kill(&state, &mut db, &room, 1, 2, now + 14_000).unwrap();
    assert_eq!(member(&db, 1).kills, 1);
    assert_eq!(db.characters[&1]["record"]["pvpKills"], 1);
}

#[test]
fn war_assists_expire_and_streak_shutdown_uses_public_points() {
    let (state, mut db) = fixture(3);
    for aid in 1..=3 {
        join(&state, &mut db, aid);
    }
    let (mut room, _rx) = room(&state, &db, &[1, 2, 3]);
    let now = start() + 70_000;
    modify_member(&mut db, 1, |m| m.streak = 2);
    modify_member(&mut db, 2, |m| {
        m.streak = 5;
        m.points = 500;
    });
    record_player_damage(&mut db, &room, 3, 2, 100, now - ASSIST - 1).unwrap();
    corpse(&mut room, 2, now);
    record_pvp_kill(&state, &mut db, &room, 1, 2, now).unwrap();
    assert_eq!(member(&db, 1).points, 12 + 1 + 6);
    assert_eq!(member(&db, 3).assists, 0);
    assert_eq!(member(&db, 2).streak, 0);
}

fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    let mut packets = Vec::new();
    while let Ok(packet) = rx.try_recv() {
        packets.push(serde_json::from_str(&packet).unwrap());
    }
    packets
}

#[test]
fn war_pvp_feedback_matches_public_packet_contract_and_personal_relationships() {
    let (state, mut db) = fixture(5);
    for aid in 1..=5 {
        join(&state, &mut db, aid);
    }
    db.characters.get_mut(&1).unwrap()["party"] = json!("squad");
    db.characters.get_mut(&3).unwrap()["party"] = json!({"id":"squad"});
    db.characters.get_mut(&2).unwrap()["guild"] = json!("order");
    db.characters.get_mut(&4).unwrap()["guild"] = json!("order");
    let (mut room, mut rx) = room(&state, &db, &[1, 2, 3, 4, 5]);
    let now = start() + 70_000;
    modify_member(&mut db, 1, |m| m.streak = 2);
    modify_member(&mut db, 2, |m| m.streak = 5);
    record_player_damage(&mut db, &room, 3, 2, 100, now - 1000).unwrap();
    corpse(&mut room, 2, now);
    record_pvp_kill(&state, &mut db, &room, 1, 2, now).unwrap();
    for (i, rx) in rx.iter_mut().enumerate() {
        let packets = drain(rx);
        let feed: Vec<_> = packets.iter().filter(|p| p["type"] == "warFeed").collect();
        assert_eq!(feed.len(), 3);
        assert_eq!(
            feed[0]["data"],
            json!({"k":"kill","a":{"n":"War1","s":"chinh"},"b":{"n":"War2","s":"ta"},"r":([1,2,3,4,0][i]),"x":0})
        );
        assert_eq!(feed[1]["data"]["k"], "streak");
        assert_eq!(feed[1]["data"]["x"], 3);
        assert_eq!(feed[2]["data"]["k"], "shutdown");
        assert_eq!(feed[2]["data"]["x"], 5);
        let points: Vec<_> = packets.iter().filter(|p| p["type"] == "warPts").collect();
        match i {
            0 => assert_eq!(points[0]["data"]["n"], 13),
            2 => assert_eq!(points[0]["data"]["n"], 3),
            _ => assert!(points.is_empty()),
        }
    }
    record_pvp_kill(&state, &mut db, &room, 1, 2, now + 1).unwrap();
    corpse(&mut room, 2, now + 14_000);
    record_pvp_kill(&state, &mut db, &room, 1, 2, now + 14_000).unwrap();
    assert!(rx.iter_mut().all(|rx| drain(rx).is_empty()));
}

#[tokio::test]
async fn war_pvp_feedback_is_published_only_after_durable_room_commit() {
    let (state, mut db) = fixture(2);
    join(&state, &mut db, 1);
    join(&state, &mut db, 2);
    let (mut room, mut rx) = room(&state, &db, &[1, 2]);
    let now = start() + 40_000;
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    let kill = |db: &mut PersistentDb, pending: &mut MapRoom| {
        corpse(pending, 2, now);
        record_pvp_kill(&state, db, pending, 1, 2, now)
    };
    assert!(crate::ws::commit_room_change(&state, &mut room, kill)
        .await
        .is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.players["war-session-2"].hp, 1000);
    assert!(rx.iter_mut().all(|rx| drain(rx).is_empty()));
    std::fs::remove_dir(&blocked).unwrap();
    assert!(crate::ws::commit_room_change(&state, &mut room, kill)
        .await
        .unwrap());
    let killer = drain(&mut rx[0]);
    let victim = drain(&mut rx[1]);
    assert!(killer
        .iter()
        .any(|p| p["type"] == "warPts" && p["data"]["n"] == 6));
    assert!(killer
        .iter()
        .any(|p| p["type"] == "warFeed" && p["data"]["r"] == 1));
    assert!(victim
        .iter()
        .any(|p| p["type"] == "warFeed" && p["data"]["r"] == 2));
}

#[test]
fn war_flag_capture_requires_real_hp_and_stale_generation_cannot_score() {
    let (state, mut db) = fixture(2);
    join(&state, &mut db, 1);
    join(&state, &mut db, 2);
    let (mut room, _rx) = room(&state, &db, &[1, 2]);
    let now = start() + 20_000;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let inst = member(&db, 1).instance;
    let id = room
        .monsters
        .iter()
        .find(|(_, m)| m.kind == "warKyThien")
        .unwrap()
        .0
        .clone();
    assert!(allow_monster_damage(&db, &room, 1, &id, now));
    let mut mon = room.monsters[&id].clone();
    let hp = mon.hp;
    monster_damage(&state, &mut db, MAP, &inst, 1, &mut mon, hp - 1, now).unwrap();
    assert_eq!(member(&db, 1).points, 0);
    assert_eq!(mon.hp, 1);
    let mut stale = mon.clone();
    monster_damage(&state, &mut db, MAP, &inst, 1, &mut mon, 1, now + 1).unwrap();
    assert_eq!(member(&db, 1).points, 2);
    let before = db.clone();
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            MAP,
            &inst,
            2,
            &mut stale,
            i64::MAX,
            now + 2
        )
        .unwrap(),
        Some(0)
    );
    assert_eq!(db, before);
    sync_room(&state, &mut db, &mut room, now + 2).unwrap();
    assert!(!room.monsters.contains_key(&id));
    let id = room
        .monsters
        .iter()
        .find(|(_, m)| m.kind == "warKyThien")
        .unwrap()
        .0
        .clone();
    assert!(!allow_monster_damage(&db, &room, 1, &id, now + 20_001));
    let v = view(&state, &db, 1, now + 2).unwrap();
    assert!(v["flags"]
        .as_array()
        .unwrap()
        .iter()
        .any(|f| f["key"] == "thien" && f["owner"] == "chinh"));
}

#[test]
fn war_objective_feed_recovers_after_restart_and_stays_in_its_room_once() {
    let (state, mut db) = fixture(3);
    for aid in 1..=3 {
        join(&state, &mut db, aid);
    }
    let inst = member(&db, 1).instance;
    let other_inst = "b0.2";
    let mut r = load(&db, start()).unwrap().unwrap();
    r.rooms.insert(other_inst.into(), battle(24, start()));
    r.members.get_mut("3").unwrap().instance = other_inst.into();
    save(&mut db, &r).unwrap();
    let ch = db.characters.get_mut(&3).unwrap();
    ch["instance"] = json!(other_inst);
    ch[META]["instance"] = json!(other_inst);
    let (mut current, mut rx) = room(&state, &db, &[1, 2]);
    let (mut other, mut other_rx) = room(&state, &db, &[3]);
    let now = start() + 480_001;
    sync_room(&state, &mut db, &mut current, now).unwrap();
    sync_room(&state, &mut db, &mut other, now).unwrap();
    let mut flag = current
        .monsters
        .values()
        .find(|m| m.kind == "warKyThien")
        .unwrap()
        .clone();
    let mut general = current
        .monsters
        .values()
        .find(|m| m.kind == "warTuongTa")
        .unwrap()
        .clone();
    for monster in [&mut flag, &mut general] {
        assert!(
            monster_damage(&state, &mut db, MAP, &inst, 1, monster, i64::MAX, now)
                .unwrap()
                .is_some_and(|n| n > 0)
        );
    }
    assert_eq!(member(&db, 1).points, 12);
    assert_eq!(
        load(&db, start()).unwrap().unwrap().rooms[&inst].scores["chinh"],
        72
    );
    assert_eq!(
        load(&db, start()).unwrap().unwrap().rooms[&inst]
            .pending_feed
            .len(),
        2
    );
    assert!(rx.iter_mut().all(|rx| drain(rx).is_empty()));
    for monster in [&mut flag, &mut general] {
        assert_eq!(
            monster_damage(&state, &mut db, MAP, &inst, 1, monster, i64::MAX, now + 1).unwrap(),
            Some(0)
        );
    }
    db = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    sync_room(&state, &mut db, &mut other, now + 1).unwrap();
    assert!(drain(&mut other_rx[0]).is_empty());
    assert_eq!(
        load(&db, start()).unwrap().unwrap().rooms[&inst]
            .pending_feed
            .len(),
        2
    );
    sync_room(&state, &mut db, &mut current, now + 1).unwrap();
    for rx in &mut rx {
        let packets = drain(rx);
        let feed: Vec<_> = packets.iter().filter(|p| p["type"] == "warFeed").collect();
        assert_eq!(feed.len(), 2);
        assert!(feed
            .iter()
            .any(|p| p["data"] == json!({"k":"flag","a":{"s":"chinh"},"b":{"m":"warKyThien"}})));
        assert!(feed.iter().any(
            |p| p["data"] == json!({"k":"leadSlain","a":{"s":"chinh"},"b":{"m":"warTuongTa"}})
        ));
    }
    assert!(load(&db, start()).unwrap().unwrap().rooms[&inst]
        .pending_feed
        .is_empty());
    db = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    sync_room(&state, &mut db, &mut current, now + 2).unwrap();
    assert!(rx.iter_mut().all(|rx| drain(rx).is_empty()));
    assert!(drain(&mut other_rx[0]).is_empty());
}

#[tokio::test]
async fn war_objective_feed_flush_rolls_back_on_failed_persistence_and_retries_once() {
    let (state, mut db) = fixture(2);
    join(&state, &mut db, 1);
    join(&state, &mut db, 2);
    let (mut current, mut rx) = room(&state, &db, &[1, 2]);
    let now = start() + 20_000;
    sync_room(&state, &mut db, &mut current, now).unwrap();
    let inst = member(&db, 1).instance;
    let mut flag = current
        .monsters
        .values()
        .find(|m| m.kind == "warKyThien")
        .unwrap()
        .clone();
    monster_damage(&state, &mut db, MAP, &inst, 1, &mut flag, i64::MAX, now).unwrap();
    // Simulate restart after the objective transaction committed its event,
    // before a room transaction had a chance to flush that event.
    *state.db.write().await = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut current, |db, pending| {
            sync_room(&state, db, pending, now + 1)
        })
        .await
        .is_err()
    );
    assert_eq!(*state.db.read().await, before);
    assert_eq!(
        load(&*state.db.read().await, start())
            .unwrap()
            .unwrap()
            .rooms[&inst]
            .pending_feed
            .len(),
        1
    );
    assert!(rx.iter_mut().all(|rx| drain(rx).is_empty()));
    std::fs::remove_dir(&blocked).unwrap();
    crate::ws::commit_room_change(&state, &mut current, |db, pending| {
        sync_room(&state, db, pending, now + 2)
    })
    .await
    .unwrap();
    for rx in &mut rx {
        let packets = drain(rx);
        assert_eq!(
            packets
                .iter()
                .filter(|p| p["type"] == "warFeed"
                    && p["data"] == json!({"k":"flag","a":{"s":"chinh"},"b":{"m":"warKyThien"}}))
                .count(),
            1
        );
    }
    crate::ws::commit_room_change(&state, &mut current, |db, pending| {
        sync_room(&state, db, pending, now + 3)
    })
    .await
    .unwrap();
    assert!(rx.iter_mut().all(|rx| drain(rx).is_empty()));
    assert!(load(&*state.db.read().await, start())
        .unwrap()
        .unwrap()
        .rooms[&inst]
        .pending_feed
        .is_empty());
}

#[test]
fn war_objective_feed_queue_is_backward_compatible_with_existing_rounds() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    let inst = member(&db, 1).instance;
    db.liveops_state.get_mut(&key(start())).unwrap()["rooms"][&inst]
        .as_object_mut()
        .unwrap()
        .remove("pending_feed");
    assert!(load(&db, start()).unwrap().unwrap().rooms[&inst]
        .pending_feed
        .is_empty());
}

#[test]
fn war_troop_respawn_and_general_kill_survive_restart_without_generic_loot() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    let (mut room, _rx) = room(&state, &db, &[1]);
    let now = start() + 20_000;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    assert_eq!(room.monsters.len(), 45);
    let inst = member(&db, 1).instance;
    assert!(!room
        .monsters
        .values()
        .any(|m| m.kind.starts_with("warTuong")));
    let (id, mut mon) = room
        .monsters
        .iter()
        .find(|(_, m)| m.kind == "warBinhTa")
        .map(|(i, m)| (i.clone(), m.clone()))
        .unwrap();
    assert_eq!(
        monster_damage(&state, &mut db, MAP, &inst, 1, &mut mon, i64::MAX, now).unwrap(),
        Some(mon.max_hp)
    );
    assert_eq!(mon.hp, 0);
    assert_eq!(member(&db, 1).points, 1);
    assert_eq!(mon.tu_vi, 0);
    assert_eq!(mon.linh_thach, (0, 0));
    assert!(mon.drops.is_empty());
    db = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    sync_room(&state, &mut db, &mut room, now + 59_999).unwrap();
    assert_eq!(room.monsters[&id].hp, 0);
    sync_room(&state, &mut db, &mut room, now + 60_000).unwrap();
    assert!(!room.monsters.contains_key(&id));
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            MAP,
            &inst,
            1,
            &mut mon,
            i64::MAX,
            now + 60_000
        )
        .unwrap(),
        Some(0)
    );
    sync_room(&state, &mut db, &mut room, start() + 480_000).unwrap();
    let mut general = room
        .monsters
        .values()
        .find(|m| m.kind == "warTuongTa")
        .unwrap()
        .clone();
    monster_damage(
        &state,
        &mut db,
        MAP,
        &inst,
        1,
        &mut general,
        i64::MAX,
        start() + 480_001,
    )
    .unwrap();
    assert_eq!(member(&db, 1).points, 11);
    let r = load(&db, start()).unwrap().unwrap();
    assert_eq!(r.rooms[&inst].scores["chinh"], 71);
    sync_room(&state, &mut db, &mut room, start() + 900_000).unwrap();
    assert_eq!(room.monsters[&general.id].hp, 0);
}

#[test]
fn war_live_attendance_holds_and_restart_do_not_credit_offline_intervals() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    let (mut room, _rx) = room(&state, &db, &[1]);
    sync_room(&state, &mut db, &mut room, start()).unwrap();
    sync_room(&state, &mut db, &mut room, start() + 1000).unwrap();
    assert_eq!(member(&db, 1).stay, 1000);
    sync_room(&state, &mut db, &mut room, start() + 60_000).unwrap();
    assert_eq!(member(&db, 1).stay, 1000);
    state.active_sessions.insert(1, "new-session".into());
    sync_room(&state, &mut db, &mut room, start() + 61_000).unwrap();
    assert_eq!(member(&db, 1).stay, 1000);
    expire(&state, &mut db, start() + DURATION).unwrap();
    assert!(db.characters[&1]["mail"].as_array().unwrap().is_empty());
    assert!(resume(&state, &mut db, 1, start() + DURATION).unwrap());
    assert_eq!(db.characters[&1]["map"], "lacPhong");
}

#[test]
fn war_settlement_rewards_qualified_full_bags_once_and_reconnect_returns() {
    let (state, mut db) = fixture(2);
    join(&state, &mut db, 1);
    join(&state, &mut db, 2);
    let inst = member(&db, 1).instance;
    modify_member(&mut db, 1, |m| {
        m.points = 8;
        m.stay = 900_000;
    });
    modify_member(&mut db, 2, |m| m.points = 9999);
    let mut r = load(&db, start()).unwrap().unwrap();
    r.rooms
        .get_mut(&inst)
        .unwrap()
        .scores
        .insert("chinh".into(), 8);
    save(&mut db, &r).unwrap();
    db.characters.get_mut(&1).unwrap()["inventory"] = json!((0..500)
        .map(|_| json!({"id":"hoiKhiDan","qty":999}))
        .collect::<Vec<_>>());
    db.characters.get_mut(&1).unwrap()["warWk"] =
        json!({"wk":"W2026-11-16","pts":99,"last":{"wk":"W2026-11-09","pts":50}});
    let inventory = db.characters[&1]["inventory"].clone();
    expire(&state, &mut db, start() + DURATION).unwrap();
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
    assert_eq!(db.characters[&2]["mail"].as_array().unwrap().len(), 0);
    assert_eq!(db.characters[&1]["inventory"], inventory);
    let mail = &db.characters[&1]["mail"][0];
    assert!(mail["tuVi"].as_i64().unwrap() > 0);
    assert!(mail["linhThach"].is_null());
    assert!(mail["items"]
        .as_array()
        .unwrap()
        .iter()
        .any(|i| i["id"] == "chienHuan" && i["qty"] == 18));
    assert_eq!(db.characters[&1]["warWk"]["pts"], 68);
    assert_eq!(
        db.characters[&1]["warWk"]["last"],
        json!({"wk":"W2026-11-16","pts":99})
    );
    let before = db.clone();
    expire(&state, &mut db, start() + DURATION + 1).unwrap();
    assert_eq!(db, before);
    assert!(resume(&state, &mut db, 1, start() + DURATION).unwrap());
    assert_eq!(db.characters[&1]["map"], "lacPhong");
    assert_eq!(db.characters[&1]["instance"], "");
}

#[test]
fn war_winner_bonus_does_not_qualify_absent_players_and_ticket_huan_is_halved() {
    let (state, mut db) = fixture(1);
    db.characters.get_mut(&1).unwrap()["warDay"] = json!({"day":"2026-11-29","used":1});
    db.characters.get_mut(&1).unwrap()["inventory"] = json!([{"id":"chinhTaLenh","qty":1}]);
    join(&state, &mut db, 1);
    let mut m = member(&db, 1);
    m.points = 1;
    let items = reward_items(&state, &m, "win", start() + DURATION).unwrap();
    assert_eq!(items[1]["qty"], 4);
    let mut r = load(&db, start()).unwrap().unwrap();
    r.rooms
        .get_mut(&m.instance)
        .unwrap()
        .scores
        .insert("chinh".into(), 1);
    save(&mut db, &r).unwrap();
    expire(&state, &mut db, start() + DURATION).unwrap();
    assert_eq!(member(&db, 1).points, 60);
    assert!(db.characters[&1]["mail"].as_array().unwrap().is_empty());
    assert!(db.characters[&1]["warWk"].is_null());
}

#[test]
fn war_weekly_rewards_titles_and_expiry_are_durable_and_bounded() {
    let (state, mut db) = fixture(12);
    let week = "W2026-11-23";
    let points: serde_json::Map<String, Value> = (1..=12)
        .map(|aid| (aid.to_string(), json!(1000 - aid)))
        .collect();
    db.liveops_state.insert(
        format!("warweek:v1:{week}"),
        json!({"points":points,"settled":false}),
    );
    let now = at("2026-11-30T00:00:00+07:00");
    expire(&state, &mut db, now).unwrap();
    assert_eq!(db.characters[&1]["mail"][0]["items"][0]["qty"], 40);
    assert_eq!(db.characters[&2]["mail"][0]["items"][0]["qty"], 30);
    assert_eq!(db.characters[&10]["mail"][0]["items"][0]["qty"], 15);
    assert!(db.characters[&11]["mail"].as_array().unwrap().is_empty());
    assert_eq!(title_bonus(&db.characters[&1], now), 0.01);
    assert_eq!(title_bonus(&db.characters[&2], now), 0.007);
    assert_eq!(title_bonus(&db.characters[&3], now), 0.005);
    assert_eq!(title_bonus(&db.characters[&4], now), 0.);
    let before = db.clone();
    expire(&state, &mut db, now + 1).unwrap();
    assert_eq!(db, before);
    expire(&state, &mut db, at("2026-12-07T00:00:00+07:00")).unwrap();
    assert_eq!(title_bonus(&db.characters[&1], now + 7 * DAY), 0.);
    assert!(!db.characters[&1]["titles"]["own"]
        .as_array()
        .unwrap()
        .iter()
        .any(|v| v == "ctChienThan"));
}

#[test]
fn war_corrupt_ledger_and_mail_fail_closed_without_recreating_entitlements() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    db.liveops_state.get_mut(&key(start())).unwrap()["members"] = json!("corrupt");
    let before = db.clone();
    assert!(transaction(&state, &mut db, 1, "warJoin", &json!({}), start() - 1).is_err());
    assert_eq!(db, before);
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    modify_member(&mut db, 1, |m| {
        m.points = 2;
        m.stay = 900_000;
    });
    db.characters.get_mut(&1).unwrap()["mail"] = json!({"wrong":true});
    assert!(expire(&state, &mut db, start() + DURATION).is_err());
    assert!(!load(&db, start()).unwrap().unwrap().settled);
}

#[test]
fn war_public_material_and_cultivation_curves_match_every_level() {
    let output=std::process::Command::new("node").args(["--input-type=module","-e","import * as d from './web/src/game/data/activityDrops.js';import * as m from './web/src/game/data/maps.js';console.log(JSON.stringify(Array.from({length:99},(_,level)=>({level,items:[...d._('war',level,400,'kim',0)],xp:m.Ut(level,400)}))))"]).current_dir(env!("CARGO_MANIFEST_DIR")).output().unwrap();
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Vec<Value> = serde_json::from_slice(&output.stdout).unwrap();
    for row in rows {
        let level = row["level"].as_i64().unwrap();
        let (a, b) = materials(level);
        let items = row["items"].as_array().unwrap();
        if a == 0. {
            assert!(items.is_empty());
        } else {
            assert!((a - items[0][1].as_f64().unwrap()).abs() < 1e-12);
            assert!((b - items[1][1].as_f64().unwrap()).abs() < 1e-12);
        }
        assert_eq!(
            xp(level, 400.),
            row["xp"].as_i64().unwrap(),
            "level {level}"
        );
    }
}

#[test]
fn war_native_pvp_hits_record_nonlethal_contribution_and_assist_on_real_death() {
    let (state, mut db) = fixture(3);
    for aid in 1..=3 {
        join(&state, &mut db, aid);
        let ch = db.characters.get_mut(&aid).unwrap();
        ch["pk"] = json!({"mode":"peace"});
        ch["hp"] = json!(1_000_000);
        ch["stats"] = json!({"maxHp":1_000_000,"maxMp":1000,"patk":2000,"matk":2000,
            "def":0,"res":0,"crit":0,"critDmg":1.5,"hit":100,"dodge":0,"reflect":0,"lifesteal":0});
    }
    let (mut room, _rx) = room(&state, &db, &[1, 2, 3]);
    for p in room.players.values_mut() {
        p.hp = 1_000_000;
        p.max_hp = 1_000_000;
    }
    let now = start() + 20_000;
    let def = json!({"power":1,"shape":{"kind":"single"},"range":5,"element":"kim"});
    let hit = |aid: u64, now: i64, room: &mut MapRoom, db: &mut PersistentDb| {
        crate::systems::pvp::apply_pvp_hits_with_policy_in_transaction(
            &state,
            room,
            db,
            &format!("war-session-{aid}"),
            aid,
            "war-native-regression",
            &def,
            1,
            42.,
            28.,
            0.,
            1,
            Some("war-session-2"),
            now,
            false,
        )
    };
    let before = room.players["war-session-2"].hp;
    assert!(hit(3, now, &mut room, &mut db));
    let lost = before - room.players["war-session-2"].hp;
    assert!(lost > 0 && room.players["war-session-2"].hp > 0);
    let r = load(&db, start()).unwrap().unwrap();
    let inst = &member(&db, 1).instance;
    assert_eq!(r.rooms[inst].hits["2"]["3"].damage, lost);
    assert_eq!(member(&db, 3).assists, 0);
    room.players.get_mut("war-session-2").unwrap().hp = 1;
    assert!(hit(1, now + 1000, &mut room, &mut db));
    assert_eq!(room.players["war-session-2"].hp, 0);
    assert_eq!(member(&db, 1).kills, 1);
    assert_eq!(member(&db, 3).assists, 1);
    assert_eq!(member(&db, 3).points, 3);
    let before = member(&db, 1).points;
    hit(1, now + 2000, &mut room, &mut db);
    assert_eq!(member(&db, 1).points, before);
    assert_eq!(db.characters[&1]["pk"]["mode"], "peace");
}

#[test]
fn war_native_dot_damage_contributes_actual_hp_and_enemy_bases_block_it() {
    use crate::systems::combat_effects::{self, CombatEffect, DotSource};
    let (state, mut db) = fixture(3);
    for aid in 1..=3 {
        join(&state, &mut db, aid);
    }
    let (mut room, _rx) = room(&state, &db, &[1, 2, 3]);
    let now = start() + 20_000;
    let effect_id = state.mechanics_raw["effects"]
        .as_object()
        .unwrap()
        .iter()
        .find(|(_, v)| v["dot"] == true)
        .unwrap()
        .0
        .clone();
    let mut effects = HashMap::from([(
        effect_id.clone(),
        CombatEffect {
            id: effect_id,
            until: now + 10_000,
            stacks: 1,
            shield: 0.,
            next_tick: now,
            dot_sources: vec![DotSource {
                account_id: 3,
                name: "War3".into(),
                attack: 200.,
                dot_pct: 0.,
                power: 0.5,
                stacks: 1,
            }],
        },
    )]);
    let mut hp = 1000;
    let outcome = combat_effects::tick_with_damage_resolver(
        &state,
        &mut effects,
        &mut hp,
        1000,
        0.,
        now,
        |source, amount, effects, hp| {
            if crate::ws::guild_events::event_player_attack(&state, &db, &room, source, 2, now)
                != Some(true)
            {
                return Ok(0);
            }
            let amount =
                (amount as f64 * damage_multiplier(&db, &room, source, 2, now)).round() as i64;
            let actual = combat_effects::absorb_with_base(&state, effects, amount, 0., now)
                .min(*hp)
                .max(0);
            *hp -= actual;
            Ok(actual)
        },
    )
    .unwrap();
    assert_eq!(outcome.dots.len(), 1);
    let expected = (100.0 * damage_multiplier(&db, &room, 3, 2, now)).round() as i64;
    assert_eq!(hp, 1000 - expected);
    room.players.get_mut("war-session-2").unwrap().hp = hp;
    for dot in outcome.dots {
        crate::ws::guild_events::record_player_damage(
            &mut db,
            &room,
            dot.source_account_id,
            2,
            dot.damage,
            now,
        )
        .unwrap();
    }
    let r = load(&db, start()).unwrap().unwrap();
    assert_eq!(
        r.rooms[&member(&db, 1).instance].hits["2"]["3"].damage,
        expected
    );
    corpse(&mut room, 2, now + 1000);
    crate::ws::guild_events::record_pvp_kill(&state, &mut db, &room, 1, 2, now + 1000);
    assert_eq!(member(&db, 3).assists, 1);
    let p = room.players.get_mut("war-session-2").unwrap();
    p.hp = 1000;
    p.action = "idle".into();
    p.dead_at = 0;
    p.x = 79.5;
    assert_eq!(
        crate::ws::guild_events::event_player_attack(&state, &db, &room, 3, 2, now + 20_000),
        Some(false)
    );
}

#[tokio::test]
async fn war_native_objective_damage_and_failed_save_roll_back_hp_and_score() {
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    let (mut room, _rx) = room(&state, &db, &[1]);
    let now = start() + 20_000;
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let inst = member(&db, 1).instance;
    let mid = room
        .monsters
        .iter()
        .find(|(_, m)| m.kind == "warBinhTa")
        .unwrap()
        .0
        .clone();
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let hp = room.monsters[&mid].hp;
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    let hit = |db: &mut PersistentDb, pending: &mut MapRoom| {
        let mon = pending.monsters.get_mut(&mid).unwrap();
        crate::systems::combat::resolve_monster_damage(
            &state,
            db,
            MAP,
            &inst,
            1,
            mon,
            i64::MAX,
            now,
        )
    };
    assert!(crate::ws::commit_room_change(&state, &mut room, hit)
        .await
        .is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.monsters[&mid].hp, hp);
    std::fs::remove_dir(&blocked).unwrap();
    assert_eq!(
        crate::ws::commit_room_change(&state, &mut room, hit)
            .await
            .unwrap(),
        hp
    );
    let db = state.db.read().await;
    assert_eq!(member(&db, 1).points, 1);
    assert_eq!(room.monsters[&mid].hp, 0);
    assert!(room.monsters[&mid].drops.is_empty());
}

#[test]
fn war_public_material_binding_and_rounding_match_seeded_client_resolver() {
    let output=std::process::Command::new("node").args(["--input-type=module","-e","import * as d from './web/src/game/data/activityDrops.js';let rows=[];for(const level of [24,35,53,98])for(const kills of [400,300,250])for(const seed of [1,42,123456]){let n=seed;let random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);rows.push({level,kills,seed,items:d.f('war',level,kills,random,'kim',0)});}console.log(JSON.stringify(rows));"]).current_dir(env!("CARGO_MANIFEST_DIR")).output().unwrap();
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Vec<Value> = serde_json::from_slice(&output.stdout).unwrap();
    let (state, mut db) = fixture(1);
    join(&state, &mut db, 1);
    let mut m = member(&db, 1);
    m.points = 1;
    for row in rows {
        m.level = row["level"].as_i64().unwrap();
        let outcome = match row["kills"].as_i64().unwrap() {
            400 => "win",
            300 => "draw",
            _ => "lose",
        };
        let mut n = row["seed"].as_u64().unwrap() as u32;
        let items = reward_items_with_random(&state, &m, outcome, 0, || {
            n = n.wrapping_mul(1664525).wrapping_add(1013904223);
            n as f64 / 4294967296.
        })
        .unwrap();
        let actual: Vec<_> = items
            .into_iter()
            .filter(|i| i["id"] == "yeuHuyet" || i["id"] == "tayPhachDan")
            .collect();
        assert_eq!(
            actual,
            row["items"].as_array().unwrap().clone(),
            "row {row}"
        );
    }
}

#[test]
fn war_monster_hits_follow_public_target_health_percentages() {
    let (state, _) = fixture(0);
    for side in ["Chinh", "Ta"] {
        assert_eq!(
            monster_hit_amount(&state, &format!("warBinh{side}"), 9000),
            Some(100)
        );
        assert_eq!(
            monster_hit_amount(&state, &format!("warTinh{side}"), 9000),
            Some(200)
        );
        assert_eq!(
            monster_hit_amount(&state, &format!("warTuong{side}"), 9000),
            Some(360)
        );
        assert_eq!(
            monster_hit_amount(&state, &format!("warBinh{side}"), 0),
            Some(1)
        );
    }
    assert_eq!(monster_hit_amount(&state, "warKyThien", 9000), Some(0));
    assert_eq!(monster_hit_amount(&state, "huyetLang", 9000), None);
    let output=std::process::Command::new("node").args(["--input-type=module","-e","import * as m from './web/src/game/data/maps.js';console.log(JSON.stringify(Object.values(m.m).filter(x=>x.warSide).map(x=>[x.id,x.hitPct])))"]).current_dir(env!("CARGO_MANIFEST_DIR")).output().unwrap();
    assert!(output.status.success());
    let rows: Vec<(String, f64)> = serde_json::from_slice(&output.stdout).unwrap();
    for (kind, ratio) in rows {
        if kind.starts_with("war") {
            assert_eq!(
                monster_hit_amount(&state, &kind, 9000),
                Some((9000. * ratio).round() as i64)
            );
        }
    }
}

fn seed_settled_week_history(db: &mut PersistentDb, monday: i64, oldest: i64) {
    for ago in -2_i64..=oldest {
        let week = crate::systems::quest_progress::periods(monday - ago * 7 * DAY).1;
        db.liveops_state.insert(
            format!("{WEEK_PREFIX}{week}"),
            json!({"points":{"1":5},"settled":true}),
        );
    }
}

fn unresolved_history_round(time: i64) -> Round {
    let mut r = empty_round(Window {
        start: time,
        end: time + DURATION,
        phase: "live",
    });
    let instance = format!("w-history-{time}");
    r.rooms.insert(instance.clone(), battle(24, time));
    r.members.insert(
        "1".into(),
        Member {
            name: "War1".into(),
            side: "chinh".into(),
            instance,
            level: 24,
            element: "kim".into(),
            joined: time,
            ticket: false,
            points: 5,
            kills: 1,
            assists: 0,
            streak: 0,
            last_seen: time + DURATION,
            stay: 900_000,
            last_death: 0,
            protected_until: time,
        },
    );
    r
}

#[test]
fn war_week_history_bounds_settled_rows_and_keeps_current_future_and_unsettled_weeks() {
    let (_, mut db) = fixture(1);
    let monday = at("2026-11-30T00:00:00+07:00");
    let now = monday + 12 * 60 * 60_000;
    assert_eq!(week_start("W2026-11-30"), Some(monday));
    assert_eq!(week_start("W2026-11-29"), None);
    assert_eq!(week_start("W2026-02-30"), None);
    seed_settled_week_history(&mut db, monday, 160);
    let pending = crate::systems::quest_progress::periods(monday - 10 * 7 * DAY).1;
    db.liveops_state
        .get_mut(&format!("{WEEK_PREFIX}{pending}"))
        .unwrap()["settled"] = json!(false);
    db.liveops_state
        .insert("unrelated-history".into(), json!({"preserve":true}));

    assert!(prune_week_history(&mut db, now).unwrap());
    let cutoff = crate::systems::quest_progress::periods(monday - WEEK_HISTORY).1;
    assert_eq!(retired_before(&db).unwrap(), Some(cutoff.clone()));
    assert_eq!(
        db.liveops_state[WEEK_RETIRED],
        json!({"v":1,"before":cutoff})
    );
    assert_eq!(
        db.liveops_state
            .keys()
            .filter(|key| key.starts_with(WEEK_PREFIX))
            .count(),
        55
    );
    for ago in -2_i64..=160 {
        let week = crate::systems::quest_progress::periods(monday - ago * 7 * DAY).1;
        assert_eq!(
            db.liveops_state
                .contains_key(&format!("{WEEK_PREFIX}{week}")),
            ago <= 52,
            "week {week}"
        );
        assert_eq!(week_is_retired(&db, &week).unwrap(), ago > 52);
    }
    assert_eq!(
        db.liveops_state[&format!("{WEEK_PREFIX}{pending}")]["settled"],
        false
    );
    assert_eq!(
        db.liveops_state["unrelated-history"],
        json!({"preserve":true})
    );
    let before = db.clone();
    assert!(!prune_week_history(&mut db, now - 7 * DAY).unwrap());
    assert_eq!(
        db, before,
        "an older clock must not move the retirement floor backwards"
    );
}

#[test]
fn war_old_pending_round_and_week_pin_retirement_until_both_rewards_are_settled() {
    let (state, mut db) = fixture(1);
    let monday = at("2026-11-30T00:00:00+07:00");
    let now = monday + 12 * 60 * 60_000;
    let old_start = monday - 80 * 7 * DAY + 15 * 60 * 60_000;
    let round = unresolved_history_round(old_start);
    let round_week = crate::systems::quest_progress::periods(old_start).1;
    let pending_week = crate::systems::quest_progress::periods(monday - 81 * 7 * DAY).1;
    seed_settled_week_history(&mut db, monday, 100);
    db.liveops_state
        .remove(&format!("{WEEK_PREFIX}{round_week}"));
    db.liveops_state.insert(
        format!("{WEEK_PREFIX}{pending_week}"),
        json!({"points":{"1":7},"settled":false}),
    );
    save(&mut db, &round).unwrap();
    assert!(prune_week_history(&mut db, now).unwrap());
    assert_eq!(retired_before(&db).unwrap(), Some(pending_week.clone()));
    assert!(!week_is_retired(&db, &round_week).unwrap());
    let boundary = crate::systems::quest_progress::periods(monday - 82 * 7 * DAY).1;
    assert!(!db
        .liveops_state
        .contains_key(&format!("{WEEK_PREFIX}{boundary}")));
    let intermediate = crate::systems::quest_progress::periods(monday - 70 * 7 * DAY).1;
    assert!(db
        .liveops_state
        .contains_key(&format!("{WEEK_PREFIX}{intermediate}")));
    assert!(load(&db, old_start).unwrap().is_some());

    assert!(expire(&state, &mut db, now).unwrap());
    let mails = db.characters[&1]["mail"].as_array().unwrap();
    for receipt in [
        format!("war:{old_start}"),
        format!("warweek:{round_week}"),
        format!("warweek:{pending_week}"),
    ] {
        assert_eq!(
            mails.iter().filter(|mail| mail["id"] == receipt).count(),
            1,
            "{receipt}"
        );
    }
    assert_eq!(mails.len(), 3);
    let cutoff = crate::systems::quest_progress::periods(monday - WEEK_HISTORY).1;
    assert_eq!(retired_before(&db).unwrap(), Some(cutoff));
    assert!(!db
        .liveops_state
        .contains_key(&format!("{WEEK_PREFIX}{round_week}")));
    assert!(!db
        .liveops_state
        .contains_key(&format!("{WEEK_PREFIX}{pending_week}")));
    assert!(load(&db, old_start).unwrap().is_none());
    let before = db.clone();
    expire(&state, &mut db, now + 1).unwrap();
    assert_eq!(db, before);
}

#[test]
fn war_retired_week_and_round_replay_cannot_mint_rewards_after_serialized_restart() {
    let (state, mut db) = fixture(1);
    let monday = at("2026-11-30T00:00:00+07:00");
    let now = monday + 12 * 60 * 60_000;
    let old_start = monday - 80 * 7 * DAY + 15 * 60 * 60_000;
    let round = unresolved_history_round(old_start);
    let week = crate::systems::quest_progress::periods(old_start).1;
    save(&mut db, &round).unwrap();
    expire(&state, &mut db, now).unwrap();
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 2);
    assert!(week_is_retired(&db, &week).unwrap());
    assert!(!db
        .liveops_state
        .contains_key(&format!("{WEEK_PREFIX}{week}")));

    let mut restarted: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    // Old claimed mail may be deleted, and later weeks replace this personal
    // shortcut. The durable retirement floor must remain the replay barrier.
    restarted.characters.get_mut(&1).unwrap()["mail"] = json!([]);
    restarted.characters.get_mut(&1).unwrap()["_warWeeklyReceipt"] = json!("warweek:W2026-11-23");
    let before = restarted.clone();
    assert!(save(&mut restarted, &round).is_err());
    assert_eq!(restarted, before);
    let weekly_key = format!("{WEEK_PREFIX}{week}");
    restarted.liveops_state.insert(
        weekly_key.clone(),
        json!({"points":{"1":999},"settled":false}),
    );
    let paid = restarted.characters[&1].clone();
    let floor = restarted.liveops_state[WEEK_RETIRED].clone();
    assert!(settle_week(&state, &mut restarted, now + 1).is_err());
    assert_eq!(restarted.characters[&1], paid);
    assert_eq!(restarted.liveops_state[WEEK_RETIRED], floor);

    restarted.liveops_state.remove(&weekly_key);
    restarted
        .liveops_state
        .insert(key(old_start), serde_json::to_value(&round).unwrap());
    assert!(expire(&state, &mut restarted, now + 2).is_err());
    assert_eq!(restarted.characters[&1], paid);
    assert_eq!(restarted.liveops_state[WEEK_RETIRED], floor);
    assert!(!restarted.liveops_state.contains_key(&weekly_key));
}

#[tokio::test]
async fn war_failed_persisted_prune_rolls_back_week_rows_and_retirement_watermark_together() {
    let (state, mut db) = fixture(1);
    let monday = at("2026-11-30T00:00:00+07:00");
    let now = monday + 12 * 60 * 60_000;
    seed_settled_week_history(&mut db, monday, 90);
    let old_week = crate::systems::quest_progress::periods(monday - 80 * 7 * DAY).1;
    let old_key = format!("{WEEK_PREFIX}{old_week}");
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let path = state.data_dir.join("runtime_db.json");
    let disk_before = std::fs::read(&path).unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    assert!(state
        .mutate_persisted(|db| prune_week_history(db, now))
        .await
        .is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(std::fs::read(&path).unwrap(), disk_before);
    assert!(state.db.read().await.liveops_state.contains_key(&old_key));
    assert!(retired_before(&*state.db.read().await).unwrap().is_none());

    std::fs::remove_dir(&blocked).unwrap();
    assert!(state
        .mutate_persisted(|db| prune_week_history(db, now))
        .await
        .unwrap());
    let committed = state.db.read().await.clone();
    assert!(!committed.liveops_state.contains_key(&old_key));
    assert_eq!(
        retired_before(&committed).unwrap(),
        Some(crate::systems::quest_progress::periods(monday - WEEK_HISTORY).1)
    );
    assert_ne!(std::fs::read(&path).unwrap(), disk_before);
    let restarted: PersistentDb = serde_json::from_slice(&std::fs::read(path).unwrap()).unwrap();
    assert_eq!(restarted, committed);
    assert!(week_is_retired(&restarted, &old_week).unwrap());
}
