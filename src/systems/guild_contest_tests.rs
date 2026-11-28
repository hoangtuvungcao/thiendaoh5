use super::*;
use std::sync::Arc;

fn at(date: &str) -> i64 {
    chrono::DateTime::parse_from_rfc3339(date)
        .unwrap()
        .timestamp_millis()
}

fn character(aid: u64, lv: i64, guild: &str) -> Value {
    json!({"name":format!("Player{aid}"),"sect":"thaiHu","realm":lv/9,"layer":lv%9+1,
        "hp":1000,"mp":1000,"map":"vanKhe","instance":"","x":11.5,"y":16.5,
        "guild":guild,"inventory":[],"mail":[],"wallet":{"ngoc":1000,"khoa":0},
        "root":{"elements":["kim"],"pure":{"kim":20}}})
}

fn fixture(now: i64) -> (Arc<AppState>, PersistentDb) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    db.characters.insert(1, character(1, 20, "g1"));
    db.characters.insert(2, character(2, 20, "g2"));
    db.characters.insert(3, character(3, 20, "g1"));
    db.guilds = vec![
        json!({"id":"g1","name":"First","emblem":"long","exp":0,"members":[{"aid":1,"since":now-2*DAY,"contribution":0,"total":0},{"aid":3,"since":now-2*DAY,"contribution":0,"total":0}]}),
        json!({"id":"g2","name":"Second","emblem":"ho","exp":0,"members":[{"aid":2,"since":now-2*DAY,"contribution":0,"total":0}]}),
    ];
    (state, db)
}

fn join(state: &AppState, db: &mut PersistentDb, aid: u64, id: &str, now: i64) -> Value {
    action(state, db, aid, "contestJoin", &json!({"id":id}), now).unwrap()
}

fn make_room(map: &str, inst: &str) -> MapRoom {
    MapRoom {
        room_id: format!("room_{map}_{inst}_1"),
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

fn boss(
    state: &AppState,
    db: &PersistentDb,
    id: &str,
    now: i64,
    inst: &str,
    kind: &str,
) -> MonsterInstance {
    let w = window(id, now).unwrap();
    let r = &db.liveops_state[&key(id, w.start)];
    let row = &r["rooms"][inst]["monsters"][kind];
    spawn(state, kind, kind, row, number(&r["rooms"][inst]["level"])).unwrap()
}

#[test]
fn schedules_match_vietnam_public_daily_weekly_and_announce_windows() {
    let early = at("2026-11-29T13:24:59+07:00");
    assert_eq!(window("tienMinh", early).unwrap().phase, "idle");
    let announce = window("tienMinh", early + 1000).unwrap();
    assert_eq!(announce.phase, "announce");
    assert_eq!(announce.start, at("2026-11-29T13:30:00+07:00"));
    assert_eq!(announce.end - announce.start, 900_000);
    assert_eq!(window("tienMinh", announce.start).unwrap().phase, "live");
    let next = window("tienMinh", announce.end).unwrap();
    assert_eq!(next.start, at("2026-11-29T19:30:00+07:00"));
    for day in ["2026-11-29", "2026-11-30", "2026-12-02", "2026-12-04"] {
        assert_eq!(
            window("thanTuong", at(&format!("{day}T21:00:00+07:00")))
                .unwrap()
                .phase,
            "live"
        );
    }
    assert_eq!(
        window("thanTuong", at("2026-12-01T21:00:00+07:00"))
            .unwrap()
            .phase,
        "idle"
    );
    assert_eq!(tier("tienMinh", 19), None);
    assert_eq!(tier("tienMinh", 20), Some(0));
    assert_eq!(tier("tienMinh", 40), Some(1));
    assert_eq!(tier("tienMinh", 99), Some(3));
    assert_eq!(tier("thanTuong", 0), Some(0));
}

#[test]
fn join_is_membership_tier_and_schedule_authoritative_and_idempotent() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(now);
    let original = db.characters[&1].clone();
    let packet = join(&state, &mut db, 1, "tienMinh", now);
    assert_eq!(packet["id"], "tienMinh");
    assert_eq!(packet["phase"], "live");
    assert_eq!(db.characters[&1]["map"], "tienMinhDai");
    assert_eq!(db.characters[&1]["instance"], "t1");
    assert!(valid_instance(
        &db,
        &db.characters[&1],
        "tienMinhDai",
        "t1",
        now
    ));
    let unchanged = db.clone();
    join(&state, &mut db, 1, "tienMinh", now + 1);
    assert_eq!(db, unchanged);
    assert_eq!(db.characters[&1]["inventory"], original["inventory"]);
    let before = db.clone();
    assert!(action(
        &state,
        &mut db,
        1,
        "contestJoin",
        &json!({"id":"thanTuong","pts":999999,"tier":0}),
        now
    )
    .is_err());
    assert_eq!(db, before);
    db.characters.get_mut(&2).unwrap()["guild"] = json!("g1");
    let before = db.clone();
    assert!(action(
        &state,
        &mut db,
        2,
        "contestJoin",
        &json!({"id":"tienMinh"}),
        now
    )
    .is_err());
    assert_eq!(db, before);
}

#[test]
fn locked_busy_dead_low_level_and_unknown_commands_leave_no_round_or_charge() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, db) = fixture(now);
    for (key, value) in [
        ("hp", json!(0)),
        ("breakthrough", json!({"ends":now+1})),
        ("trial", json!({"id":"other"})),
        ("instance", json!("w-other")),
    ] {
        let mut db = db.clone();
        db.characters.get_mut(&1).unwrap()[key] = value;
        let before = db.clone();
        assert!(action(
            &state,
            &mut db,
            1,
            "contestJoin",
            &json!({"id":"tienMinh"}),
            now
        )
        .is_err());
        assert_eq!(db, before);
    }
    let mut db = db;
    db.characters.insert(1, character(1, 19, "g1"));
    let before = db.clone();
    assert!(action(
        &state,
        &mut db,
        1,
        "contestJoin",
        &json!({"id":"tienMinh"}),
        now
    )
    .is_err());
    assert_eq!(db, before);
    assert!(action(
        &state,
        &mut db,
        1,
        "contestScore",
        &json!({"id":"tienMinh","pts":999999}),
        now
    )
    .is_err());
    let later = at("2026-11-29T15:30:00+07:00");
    join(&state, &mut db, 1, "thanTuong", later);
    assert_eq!(db.characters[&1]["instance"], "all");
}

#[test]
fn private_room_sync_uses_real_bosses_without_normal_farm_rewards_and_restores_hp() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(now);
    join(&state, &mut db, 1, "tienMinh", now);
    let mut room = make_room("tienMinhDai", "t1");
    assert!(sync_room(&state, &mut db, &mut room, now).unwrap());
    assert_eq!(room.monsters.len(), 1);
    let mon = &room.monsters["minhChuLangTieu"];
    assert_eq!(mon.tu_vi, 0);
    assert_eq!(mon.linh_thach, (0, 0));
    assert_eq!(mon.respawn_ms, -1);
    assert!(mon.drops.is_empty() && mon.gear_drop.is_none() && mon.loot_drop.is_none());
    assert_eq!(mon.atk, 262);
    assert_eq!(mon.def, 101);
    assert_eq!(mon.boss_phases.len(), 2);
    let mut mon = room.monsters.remove("minhChuLangTieu").unwrap();
    let original_hp = mon.hp;
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "tienMinhDai",
            "t1",
            1,
            &mut mon,
            4547,
            now + 1000
        )
        .unwrap(),
        Some(4547)
    );
    assert_eq!(mon.hp, original_hp - 4547);
    room.monsters.insert(mon.id.clone(), mon);
    let mut restarted = make_room("tienMinhDai", "t1");
    sync_room(&state, &mut db, &mut restarted, now + 2000).unwrap();
    assert_eq!(restarted.monsters["minhChuLangTieu"].hp, original_hp - 4547);
    assert!(!sync_room(&state, &mut db, &mut restarted, now + 2001).unwrap());
}

#[test]
fn gathering_roster_scales_bosses_and_live_rooms_then_freezes_after_combat() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(now);
    db.characters.insert(3, character(3, 38, "g1"));
    join(&state, &mut db, 1, "tienMinh", now);
    let mut room = make_room("tienMinhDai", "t1");
    sync_room(&state, &mut db, &mut room, now).unwrap();
    let initial = room.monsters["minhChuLangTieu"].max_hp;
    join(&state, &mut db, 3, "tienMinh", now + 1);
    assert!(sync_room(&state, &mut db, &mut room, now + 1).unwrap());
    let mut mon = room.monsters.remove("minhChuLangTieu").unwrap();
    assert_eq!(mon.max_hp, STANDARD_ATK[29] * 3800);
    assert!(mon.max_hp > initial);
    assert_eq!(mon.atk, BOSS_ATK[29]);
    assert_eq!(
        view(&state, &db, 1, "tienMinh", now + 1).unwrap()["level"],
        29
    );
    monster_damage(
        &state,
        &mut db,
        "tienMinhDai",
        "t1",
        1,
        &mut mon,
        1000,
        now + 2,
    )
    .unwrap();
    let frozen_hp = mon.hp;
    room.monsters.insert(mon.id.clone(), mon);
    join(&state, &mut db, 2, "tienMinh", now + 3);
    assert!(!sync_room(&state, &mut db, &mut room, now + 3).unwrap());
    assert_eq!(room.monsters["minhChuLangTieu"].hp, frozen_hp);
    assert_eq!(
        room.monsters["minhChuLangTieu"].max_hp,
        STANDARD_ATK[29] * 3800
    );
    assert_eq!(
        view(&state, &db, 1, "tienMinh", now + 3).unwrap()["level"],
        29
    );
}

#[test]
fn tien_minh_damage_normalizes_by_room_and_min_chu_is_immortal() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(now);
    join(&state, &mut db, 1, "tienMinh", now);
    let mut mon = boss(&state, &db, "tienMinh", now, "t1", "minhChuLangTieu");
    monster_damage(
        &state,
        &mut db,
        "tienMinhDai",
        "t1",
        1,
        &mut mon,
        4547,
        now + 1,
    )
    .unwrap();
    assert_eq!(
        view(&state, &db, 1, "tienMinh", now + 1).unwrap()["me"]["pts"],
        1
    );
    for (hp, mult) in [(59000, 2), (29000, 3)] {
        mon.hp = hp;
        mon.max_hp = 100000;
        let r = db.liveops_state.get_mut(&key("tienMinh", now)).unwrap();
        r["rooms"]["t1"]["monsters"]["minhChuLangTieu"]["hp"] = json!(hp);
        r["rooms"]["t1"]["monsters"]["minhChuLangTieu"]["maxHp"] = json!(100000);
        let old = points(&r["members"]["1"]["pts"]);
        monster_damage(
            &state,
            &mut db,
            "tienMinhDai",
            "t1",
            1,
            &mut mon,
            4547,
            now + 2,
        )
        .unwrap();
        assert_eq!(
            view(&state, &db, 1, "tienMinh", now + 2).unwrap()["me"]["pts"],
            old + mult
        );
    }
    monster_damage(
        &state,
        &mut db,
        "tienMinhDai",
        "t1",
        1,
        &mut mon,
        i64::MAX,
        now + 3,
    )
    .unwrap();
    assert_eq!(mon.hp, 1);
    assert!(mon.respawn_at == 0);
    let previous = score(&db.liveops_state[&key("tienMinh", now)]["members"]["1"]["pts"]);
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "tienMinhDai",
            "t1",
            1,
            &mut mon,
            4547,
            now + 4
        )
        .unwrap(),
        Some(4547)
    );
    assert_eq!(mon.hp, 1);
    assert_eq!(
        score(&db.liveops_state[&key("tienMinh", now)]["members"]["1"]["pts"]),
        previous + 3.
    );
}

#[test]
fn than_tuong_health_budget_and_finite_pool_use_damage_not_last_hitter() {
    let start = at("2026-11-29T15:30:00+07:00");
    let (state, mut db) = fixture(start);
    join(&state, &mut db, 1, "thanTuong", start);
    join(&state, &mut db, 2, "thanTuong", start);
    let kind = "thanTuongThietKy";
    let mut mon = boss(&state, &db, "thanTuong", start, "all", kind);
    let hp = mon.hp;
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "phongThanCoDia",
            "all",
            1,
            &mut mon,
            i64::MAX,
            start + 1
        )
        .unwrap(),
        Some(0)
    );
    assert_eq!(mon.hp, hp);
    let now = start + 800_000;
    let first = hp * 3 / 4;
    monster_damage(
        &state,
        &mut db,
        "phongThanCoDia",
        "all",
        1,
        &mut mon,
        first,
        now,
    )
    .unwrap();
    monster_damage(
        &state,
        &mut db,
        "phongThanCoDia",
        "all",
        2,
        &mut mon,
        i64::MAX,
        now + 1,
    )
    .unwrap();
    assert_eq!(mon.hp, 0);
    assert_eq!(mon.respawn_at, i64::MAX);
    let r = &db.liveops_state[&key("thanTuong", start)];
    let total = score(&r["members"]["1"]["pts"]) + score(&r["members"]["2"]["pts"]);
    assert!((total - 1000.).abs() < 1e-6);
    assert_eq!(r["bossWins"]["g1"], 1);
    assert_eq!(r["bonus"]["g1"], 300);
    assert!(r["bossWins"]["g2"].is_null());
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "phongThanCoDia",
            "all",
            2,
            &mut mon,
            i64::MAX,
            now + 2
        )
        .unwrap(),
        Some(0)
    );
}

#[test]
fn announce_stale_room_missing_membership_and_nonparticipants_cannot_mint_damage() {
    let start = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(start);
    join(&state, &mut db, 1, "tienMinh", start - 300_000);
    let mut mon = boss(&state, &db, "tienMinh", start, "t1", "minhChuLangTieu");
    for (aid, map, inst, now) in [
        (1, "tienMinhDai", "t1", start - 1),
        (2, "tienMinhDai", "t1", start + 1),
        (1, "tienMinhDai", "t2", start + 1),
        (1, "tienMinhDai", "t1", start + 900_000),
    ] {
        let old = mon.hp;
        assert_eq!(
            monster_damage(&state, &mut db, map, inst, aid, &mut mon, 100000, now).unwrap(),
            Some(0)
        );
        assert_eq!(mon.hp, old);
    }
    db.guilds[0]["members"] = json!([]);
    let before = db.clone();
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "tienMinhDai",
            "t1",
            1,
            &mut mon,
            1000,
            start + 1
        )
        .unwrap(),
        Some(0)
    );
    assert_eq!(db, before);
}

#[test]
fn pvp_follows_tong_van_keep_steal_and_team_rules_without_currency_rewards() {
    for id in IDS {
        let now = at(if id == "tienMinh" {
            "2026-11-29T13:30:00+07:00"
        } else {
            "2026-11-29T15:30:00+07:00"
        });
        let (state, mut db) = fixture(now);
        join(&state, &mut db, 1, id, now);
        join(&state, &mut db, 2, id, now);
        join(&state, &mut db, 3, id, now);
        let k = key(id, now);
        db.liveops_state.get_mut(&k).unwrap()["members"]["2"]["pts"] = json!(100.);
        let before = db.characters.clone();
        assert!(record_pvp(&state, &mut db, 1, 2, now + 1).unwrap());
        assert_eq!(db.characters, before);
        let r = &db.liveops_state[&k];
        assert_eq!(points(&r["members"]["1"]["pts"]), 10);
        assert_eq!(
            points(&r["members"]["2"]["pts"]),
            if id == "tienMinh" { 90 } else { 100 }
        );
        assert_eq!(r["members"]["2"]["deaths"], 1);
        assert!(!record_pvp(&state, &mut db, 1, 3, now + 2).unwrap());
        db.characters.get_mut(&1).unwrap()["team"] = json!("same");
        db.characters.get_mut(&2).unwrap()["team"] = json!("same");
        let old = db.clone();
        assert!(!record_pvp(&state, &mut db, 1, 2, now + 3).unwrap());
        assert_eq!(db, old);
    }
}

#[test]
fn settlement_is_daily_once_but_second_round_still_counts_for_guild_and_auction() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(now);
    join(&state, &mut db, 1, "tienMinh", now);
    join(&state, &mut db, 3, "tienMinh", now);
    let k = key("tienMinh", now);
    db.liveops_state.get_mut(&k).unwrap()["members"]["1"]["pts"] = json!(20.);
    assert!(expire(&state, &mut db, now + 900_000).unwrap());
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
    assert_eq!(db.characters[&3]["mail"].as_array().unwrap().len(), 1);
    assert_eq!(db.guilds[0]["exp"], 3000);
    assert_eq!(db.characters[&1]["mail"][0]["tuVi"], 815173);
    assert_eq!(db.characters[&3]["mail"][0]["tuVi"], 434759);
    let snapshot = db.clone();
    assert!(!expire(&state, &mut db, now + 900_001).unwrap());
    assert_eq!(db, snapshot);
    leave(&state, &mut db, 1, now + 900_001).unwrap();
    let later = at("2026-11-29T19:30:00+07:00");
    join(&state, &mut db, 1, "tienMinh", later);
    db.liveops_state.get_mut(&key("tienMinh", later)).unwrap()["members"]["1"]["pts"] = json!(20.);
    expire(&state, &mut db, later + 900_000).unwrap();
    assert_eq!(db.characters[&1]["mail"], snapshot.characters[&1]["mail"]);
    assert_eq!(db.guilds[0]["members"][0]["contribution"], 120);
    assert_eq!(db.guilds[0]["exp"], 6000);
    assert_eq!(db.liveops_state[&k]["top"][0]["pts"], 20);
    assert_eq!(
        view(&state, &db, 1, "tienMinh", later + 900_000).unwrap()["last"]["round"],
        later
    );
}

#[test]
fn ended_or_forged_reconnect_restores_only_a_valid_ordinary_return() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(now);
    join(&state, &mut db, 1, "tienMinh", now);
    assert!(!resume(&state, &mut db, 1, now + 1).unwrap());
    let before = db.clone();
    assert!(!resume(&state, &mut db, 2, now + 1).unwrap());
    assert_eq!(db, before);
    assert!(resume(&state, &mut db, 1, now + 900_000).unwrap());
    assert_eq!(db.characters[&1]["map"], "vanKhe");
    assert_eq!(db.characters[&1]["instance"], "");
    assert!(db.characters[&1][META].is_null());
    db.characters.get_mut(&2).unwrap()["map"] = json!("phongThanCoDia");
    db.characters.get_mut(&2).unwrap()["instance"] = json!("all");
    db.characters.get_mut(&2).unwrap()[META] = json!({"id":"thanTuong","aid":2,"round":now,"instance":"all","return":{"map":"tienMinhDai","instance":"t1","x":1,"y":1}});
    resume(&state, &mut db, 2, now + 1).unwrap();
    assert_eq!(db.characters[&2]["map"], "vanKhe");
}

#[test]
fn captured_generals_add_auction_lots_to_rank_awards_once() {
    let now = at("2026-11-29T15:30:00+07:00");
    let (state, mut db) = fixture(now);
    join(&state, &mut db, 1, "thanTuong", now);
    join(&state, &mut db, 2, "thanTuong", now);
    let k = key("thanTuong", now);
    let r = db.liveops_state.get_mut(&k).unwrap();
    r["members"]["1"]["pts"] = json!(20.);
    r["members"]["2"]["pts"] = json!(10.);
    r["bossWins"] = json!({"g1":2,"g2":1});
    assert!(expire(&state, &mut db, now + 1_800_000).unwrap());
    let lots = db.liveops_state["guild:auction:v1"]["lots"]
        .as_array()
        .unwrap();
    assert_eq!(lots.iter().filter(|lot| lot["guild"] == "g1").count(), 4);
    assert_eq!(lots.iter().filter(|lot| lot["guild"] == "g2").count(), 2);
    let after = db.clone();
    assert!(!expire(&state, &mut db, now + 1_800_001).unwrap());
    assert_eq!(db, after);
}

#[test]
fn permanent_daily_receipts_survive_deleted_mail_and_later_day_settlement() {
    let first = at("2026-11-29T13:30:00+07:00");
    let (state, mut db) = fixture(first);
    for now in [first, first + DAY] {
        if now != first {
            leave(&state, &mut db, 1, now).unwrap();
        }
        join(&state, &mut db, 1, "tienMinh", now);
        db.liveops_state.get_mut(&key("tienMinh", now)).unwrap()["members"]["1"]["pts"] =
            json!(20.);
        expire(&state, &mut db, now + 900_000).unwrap();
    }
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 2);
    let contribution = db.guilds[0]["members"][0]["contribution"].clone();
    db.characters.get_mut(&1).unwrap()["mail"] = json!([]);
    db.liveops_state.get_mut(&key("tienMinh", first)).unwrap()["settled"] = json!(false);
    expire(&state, &mut db, first + DAY + 900_000).unwrap();
    assert_eq!(db.characters[&1]["mail"], json!([]));
    assert_eq!(db.guilds[0]["members"][0]["contribution"], contribution);
}

#[tokio::test]
async fn persisted_ledger_survives_restart_and_failed_commit_cannot_grant_mail_or_score() {
    let now = at("2026-11-29T13:30:00+07:00");
    let (state, db) = fixture(now);
    *state.db.write().await = db;
    state
        .mutate_persisted(|db| {
            join(&state, db, 1, "tienMinh", now);
            Ok(())
        })
        .await
        .unwrap();
    let before = state.db.read().await.clone();
    let failed: Result<()> = state
        .mutate_persisted(|db| {
            db.liveops_state.get_mut(&key("tienMinh", now)).unwrap()["members"]["1"]["pts"] =
                json!(20.);
            expire(&state, db, now + 900_000)?;
            Err(anyhow!("injected failure"))
        })
        .await;
    assert!(failed.is_err());
    assert_eq!(*state.db.read().await, before);
    let restarted = AppState::load(state.base_dir.clone()).unwrap();
    let restored = restarted.db.read().await;
    assert!(valid_instance(
        &restored,
        &restored.characters[&1],
        "tienMinhDai",
        "t1",
        now + 1
    ));
    assert_eq!(restored.characters[&1]["mail"], json!([]));
}
