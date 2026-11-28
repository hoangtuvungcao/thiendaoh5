use super::*;
use crate::state::test_support;
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::mpsc;

fn now() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-29T12:00:00+07:00")
        .unwrap()
        .timestamp_millis()
}

fn ch(name: &str, power: i64) -> Value {
    json!({"name":name,"sect":"thaiHu","realm":2,"layer":3,"power":power,"tuVi":7,
        "appearance":{"gender":"nam"},"map":"bichThao","instance":"",
        "wallet":{"topupVnd":power,"tienNgoc":987654},"inventory":[{"id":"PRIVATE_ITEM"}]})
}

fn board(state: &AppState, db: &PersistentDb, aid: u64, kind: &str) -> Value {
    view(state, db, aid, &json!({"kind":kind}), now())
}

#[test]
fn legacy_power_realm_sect_contract_and_deterministic_ties_are_preserved() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    db.characters.insert(9, ch("Nine", 100));
    db.characters.insert(2, ch("Two", 100));
    db.characters.insert(1, ch("One", 50));
    let power = view(&state, &db, 9, &json!({}), now());
    assert_eq!(power["rows"][0]["name"], "Two");
    assert_eq!(power["rows"][1]["name"], "Nine");
    assert_eq!(power["me"], json!({"pos":2,"value":100,"fine":7,"dq":0}));
    assert_eq!(power["kind"], "power");
    assert_eq!(power["total"], 3);
    db.characters.get_mut(&9).unwrap()["tuVi"] = json!(8);
    db.characters.get_mut(&1).unwrap()["sect"] = json!("tinhLien");
    let realm = board(&state, &db, 9, "realm");
    assert_eq!(realm["rows"][0]["name"], "Nine");
    assert_eq!(realm["me"]["value"], 23);
    db.characters.get_mut(&1).unwrap()["layer"] = json!(99);
    assert_eq!(board(&state, &db, 1, "realm")["me"]["value"], 29);
    let sect = view(
        &state,
        &db,
        1,
        &json!({"kind":"sect","sect":"thaiHu"}),
        now(),
    );
    assert_eq!(sect["total"], 2);
    assert!(sect["me"].is_null());
    assert_eq!(sect["sect"], "thaiHu");
    assert_eq!(
        view(&state, &db, 9, &json!({"kind":"power","x":true}), now())["x"],
        false
    );
}

#[test]
fn progression_scores_use_actual_saved_subsystems_not_generic_levels() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    let mut character = ch("Cultivator", 250_000);
    character["sword"] = json!({"lv":8});
    character["root"] = json!({"awake":2,"elements":["kim"],"pure":{"kim":60}});
    character["tuLuyen"] = json!({
        "lt":{"s":3,"ph":{"0":[{"q":0},{"q":5}],"1":[{"q":2},{"q":6},{"q":7}]}},
        "km":{"n":[9,2],"c":{"0":3,"1":2}},
        "nt":{"lv":7,"forms":{"long":3,"ho":2}}
    });
    character["ml"] = json!({"on":"equipped","lv":4,"nurture":3,"list":[
        {"uid":"unequipped","q":5,"lines":[{"r":100}]},
        {"uid":"equipped","q":3,"lines":[{"r":100},{"r":50}]}
    ]});
    character["tt"] = json!({"n":{"thanhLong":2,"huyenVu":3},"luc":123});
    character["pets"] = json!({"list":[{"lv":10,"apt":3,"star":2,"skills":[]},
        {"lv":1,"apt":1,"star":0,"skills":[]}]});
    character["record"] = json!({"alchemyBatches":12,"pkKills":2,"hiepKills":1});
    character["smithCrafted"] = json!(8);
    db.characters.insert(1, character);
    for (kind, expected) in [
        ("topup", 250_000),
        ("sword", 8),
        ("root", 2060),
        ("luyenThe", 131),
        ("kinhMach", 310),
        ("nguyenThan", 570),
        ("menhLuan", 875),
        ("tinhTu", 5123),
        ("pet", 124),
        ("alchemy", 12),
        ("smith", 8),
        ("pk", 2),
        ("hiep", 1),
    ] {
        let result = board(&state, &db, 1, kind);
        assert_eq!(result["open"], true, "{kind}");
        assert_eq!(result["me"]["value"], expected, "{kind}");
        assert_eq!(result["rows"][0]["value"], expected, "{kind}");
    }
}

#[test]
fn root_default_purity_meridian_arrays_and_unequipped_wheel_are_handled() {
    let state = test_support::state();
    let mut character = ch("Defaults", 0);
    character["root"] = json!({"elements":["hoa"]});
    character["tuLuyen"] = json!({"km":{"n":[9],"c":[1,2]}});
    character["ml"] = json!({"on":"missing","lv":99,"list":[{"uid":"other","q":5}]});
    let mut db = PersistentDb::default();
    db.characters.insert(1, character);
    assert_eq!(board(&state, &db, 1, "root")["me"]["value"], 20);
    assert_eq!(board(&state, &db, 1, "kinhMach")["me"]["value"], 210);
    assert_eq!(board(&state, &db, 1, "menhLuan")["total"], 0);
}

#[test]
fn cosmetic_rank_reuses_owned_gender_and_nonfestival_catalog_rules() {
    let mut state = test_support::state();
    let mutable = Arc::get_mut(&mut state).unwrap();
    mutable.mechanics_raw = json!({"avatars":[
        {"id":"a","tier":4,"unlock":{"by":"free"}},
        {"id":"female","gender":"nu","tier":5,"unlock":{"by":"free"}},
        {"id":"fest","fest":"event","tier":5,"unlock":{"by":"free"}}
    ],"cosmetics":[{"id":"c","tier":5,"src":{"by":"own"}}],
    "flyingSwords":[{"id":"s","cosTier":3}]});
    let mut character = ch("Collector", 1);
    character["cos"] = json!({"own":["c","c"]});
    character["sword"] = json!({"owned":["s","s"]});
    let mut db = PersistentDb::default();
    db.characters.insert(1, character);
    assert_eq!(board(&state, &db, 1, "cos")["me"]["value"], 12);
}

#[test]
fn weekly_lightning_and_war_never_backfill_permanent_or_stale_progress() {
    let state = test_support::state();
    let week = super::super::quest_progress::periods(now()).1;
    let mut db = PersistentDb::default();
    let mut a = ch("Current", 1);
    a["lk"] = json!({"n":81,"best":{"wk":week,"k":3,"ms":900}});
    a["warWk"] = json!({"wk":week,"pts":100});
    let mut b = ch("Fallback", 1);
    b["lk"] = json!({"n":81,"best":{"wk":"W2000-01-01","k":81,"ms":0},
        "last":{"wk":week.trim_start_matches('W'),"k":3,"ms":400}});
    b["warWk"] = json!({"wk":"W2000-01-01","pts":9999,"last":{"wk":week,"pts":80}});
    let mut c = ch("Stale", 1);
    c["lk"] = json!({"n":81,"best":{"wk":"W2000-01-01","k":81,"ms":0}});
    c["warWk"] = json!({"wk":"W2000-01-01","pts":9999});
    db.characters.extend([(1, a), (2, b), (3, c)]);
    let lk = board(&state, &db, 1, "loiKiep");
    assert_eq!(lk["total"], 2);
    assert_eq!(lk["rows"][0]["name"], "Fallback");
    assert_eq!(lk["rows"][0]["value"], 399_599);
    assert_eq!(lk["me"], json!({"pos":2,"value":399099}));
    assert_eq!(
        board(&state, &db, 2, "war")["me"],
        json!({"pos":2,"value":80})
    );
    let next_monday = now() + 86_400_000;
    for kind in ["loiKiep", "war"] {
        assert_eq!(
            view(&state, &db, 1, &json!({"kind":kind}), next_monday)["total"],
            0
        );
    }
}

#[test]
fn star_rank_uses_attainment_then_stable_account_order_for_equal_scores() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    for (aid, at) in [(1, 200), (2, 100), (3, 0), (4, 0)] {
        let mut character = ch(&format!("P{aid}"), 0);
        character["tt"] = json!({"n":{"thanhLong":1},"luc":5,"at":at});
        db.characters.insert(aid, character);
    }
    let rows = board(&state, &db, 1, "tinhTu")["rows"].clone();
    let names: Vec<_> = rows
        .as_array()
        .unwrap()
        .iter()
        .map(|r| r["name"].as_str().unwrap())
        .collect();
    assert_eq!(names, ["P2", "P1", "P3", "P4"]);
}

#[test]
fn guild_rank_deduplicates_members_and_uses_actual_leader_and_membership() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    for (aid, guild) in [(1, "g1"), (2, "g1"), (3, "g2"), (9, "other")] {
        let mut character = ch(&format!("Real{aid}"), 1);
        character["guild"] = json!(guild);
        db.characters.insert(aid, character);
    }
    db.guilds = vec![
        json!({"id":"g1","name":"First","exp":200,"level":4,"emblem":"lotus","members":[
            {"aid":1,"rank":0,"name":"Forged"},{"aid":2,"rank":2},{"aid":2,"rank":2},{"aid":9,"rank":0},{"aid":99,"rank":0}]}),
        json!({"id":"g1","name":"Duplicate","exp":9999,"members":[{"aid":1,"rank":0}]}),
        json!({"id":"g2","name":"Second","exp":100,"members":[{"aid":3,"rank":0}]}),
        json!({"id":"empty","name":"Stale","exp":9999,"members":[{"aid":9,"rank":0}]}),
    ];
    let result = board(&state, &db, 2, "guild");
    assert_eq!(result["total"], 2);
    assert_eq!(result["rows"][0]["members"], 2);
    assert_eq!(result["rows"][0]["leader"], "Real1");
    assert_eq!(result["rows"][0]["emblem"], "lotus");
    assert_eq!(result["me"], json!({"pos":1,"value":200}));
    assert_eq!(board(&state, &db, 1, "guild")["me"], result["me"]);
    assert!(board(&state, &db, 9, "guild")["me"].is_null());
}

#[test]
fn love_rank_requires_reciprocal_couple_and_shares_one_row_between_members() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    for (aid, name, partner, love) in [
        (1, "A", "B", 120),
        (2, "B", "A", 100),
        (3, "C", "A", 9999),
        (4, "D", "Gone", 9999),
    ] {
        let mut character = ch(name, 1);
        character["partner"] = json!(partner);
        character["svPartner"] = json!({"love":love});
        db.characters.insert(aid, character);
    }
    let result = board(&state, &db, 1, "love");
    assert_eq!(result["total"], 1);
    assert_eq!(result["rows"][0]["name"], "A");
    assert_eq!(result["rows"][0]["sub"], "B");
    assert_eq!(result["me"], json!({"pos":1,"value":100}));
    assert_eq!(board(&state, &db, 2, "love")["me"], result["me"]);
    assert!(board(&state, &db, 3, "love")["me"].is_null());
}

#[test]
fn pagination_keeps_global_rank_total_and_self_and_bounds_adversarial_limits() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    for aid in 1..=120 {
        db.characters
            .insert(aid, ch(&format!("P{aid}"), 1000 - aid as i64));
    }
    let result = board(&state, &db, 120, "topup");
    assert_eq!(result["rows"].as_array().unwrap().len(), 50);
    assert_eq!(result["total"], 120);
    assert_eq!(result["me"], json!({"pos":120,"value":880}));
    assert_eq!(
        board(&state, &db, 120, "power")["rows"]
            .as_array()
            .unwrap()
            .len(),
        120
    );
    let page = view(
        &state,
        &db,
        120,
        &json!({"kind":"topup","page":2,"per":2}),
        now(),
    );
    assert_eq!(page["rows"][0]["rank"], 3);
    assert_eq!(page["rows"][1]["rank"], 4);
    assert_eq!(page["me"], result["me"]);
    assert_eq!(
        view(&state, &db, 1, &json!({"kind":"topup","per":9999}), now())["rows"]
            .as_array()
            .unwrap()
            .len(),
        100
    );
    assert_eq!(
        view(
            &state,
            &db,
            1,
            &json!({"kind":"topup","page":u64::MAX,"per":100}),
            now()
        )["rows"],
        json!([])
    );
}

#[test]
fn rank_view_ignores_client_scores_never_mutates_or_leaks_private_save_and_restarts_identically() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    db.characters.insert(7, ch("Real", 100));
    let original = db.clone();
    let result = view(
        &state,
        &db,
        7,
        &json!({"kind":"topup","value":99999999,"score":99999999,
        "rows":[{"name":"Fake","value":99999999}],"wallet":{"topupVnd":99999999}}),
        now(),
    );
    assert_eq!(result, board(&state, &db, 7, "topup"));
    assert_eq!(db, original);
    let encoded = result.to_string();
    for secret in [
        "987654",
        "PRIVATE_ITEM",
        "wallet",
        "account_id",
        "inventory",
        "topupVnd",
    ] {
        assert!(!encoded.contains(secret), "{secret}");
    }
    let restarted: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    assert_eq!(board(&state, &restarted, 7, "topup"), result);
}

#[test]
fn cross_server_and_unknown_boards_are_explicitly_unavailable() {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    db.characters.insert(1, ch("Real", 100));
    for request in [
        json!({"kind":"xwar","x":true}),
        json!({"kind":"unknown"}),
        json!({"kind":"topup","x":true}),
    ] {
        let result = view(&state, &db, 1, &request, now());
        assert_eq!(result["open"], false);
        assert_eq!(result["rows"], json!([]));
        assert_eq!(result["total"], 0);
        assert!(result["me"].is_null());
    }
}

fn death_fixture(map: &str, at: i64) -> (PersistentDb, MapRoom) {
    let mut db = PersistentDb::default();
    let mut room = MapRoom {
        room_id: format!("room_{map}_1"),
        map_id: map.into(),
        line: 1,
        players: HashMap::new(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: vec![],
        arena: None,
    };
    for aid in 1..=3 {
        let mut character = ch(&format!("P{aid}"), 100);
        character["map"] = json!(map);
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut player = test_support::player(aid, tx);
        player.session_id = format!("s{aid}");
        if aid == 2 {
            player.hp = 0;
            player.dead_at = at;
            character["hp"] = json!(0);
        }
        room.players.insert(player.session_id.clone(), player);
        db.characters.insert(aid, character);
    }
    (db, room)
}

#[test]
fn actual_overworld_death_counts_pk_and_red_or_bounty_once() {
    let state = test_support::state();
    for (red, bounty, justice) in [(0, false, 0), (1, false, 1), (0, true, 1), (3, true, 1)] {
        let (mut db, room) = death_fixture("bichThao", now());
        db.characters.get_mut(&2).unwrap()["pkColor"] = json!(red);
        assert!(record_overworld_kill(
            &state,
            &mut db,
            &room,
            1,
            2,
            now(),
            bounty
        ));
        assert_eq!(db.characters[&1]["record"]["pkKills"], 1);
        assert_eq!(n(&db.characters[&1]["record"]["hiepKills"]), justice);
        assert_eq!(db.characters[&2]["svRankDeathAt"], now());
        assert_eq!(db.characters[&2]["pkColor"], red);
        assert_eq!(db.characters[&1]["wallet"]["tienNgoc"], 987654);
    }
}

#[test]
fn death_receipt_survives_restart_blocks_other_sources_and_allows_next_actual_death() {
    let state = test_support::state();
    let (mut db, mut room) = death_fixture("bichThao", now());
    assert!(record_overworld_kill(
        &state,
        &mut db,
        &room,
        1,
        2,
        now(),
        false
    ));
    let mut restarted: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    let before = restarted.clone();
    for killer in [1, 3] {
        assert!(!record_overworld_kill(
            &state,
            &mut restarted,
            &room,
            killer,
            2,
            now(),
            true
        ));
        assert_eq!(restarted, before);
    }
    let next = now() + 1;
    room.players.get_mut("s2").unwrap().dead_at = next;
    assert!(record_overworld_kill(
        &state,
        &mut restarted,
        &room,
        1,
        2,
        next,
        false
    ));
    assert_eq!(restarted.characters[&1]["record"]["pkKills"], 2);
    assert_eq!(n(&restarted.characters[&1]["record"]["hiepKills"]), 0);
}

#[test]
fn ineligible_deaths_are_rejected_without_any_counter_or_receipt_mutation() {
    let state = test_support::state();
    for case in 0..15 {
        let (mut db, mut room) = death_fixture("bichThao", now());
        let (mut killer, mut victim, mut at) = (1, 2, now());
        match case {
            0 => killer = 0,
            1 => victim = 0,
            2 => killer = 2,
            3 => {
                db.characters.remove(&1);
            }
            4 => {
                room.players.remove("s1");
            }
            5 => {
                room.players.remove("s2");
            }
            6 => room.players.get_mut("s2").unwrap().hp = 1,
            7 => room.players.get_mut("s2").unwrap().dead_at = now() - 1,
            8 => db.characters.get_mut(&1).unwrap()["map"] = json!("elsewhere"),
            9 => db.characters.get_mut(&2).unwrap()["map"] = json!("elsewhere"),
            10 => db.characters.get_mut(&1).unwrap()["instance"] = json!("w-secret"),
            11 => db.characters.get_mut(&2).unwrap()["instance"] = json!("w-vault"),
            12 => room.room_id = "room_bichThao_w-secret_1".into(),
            13 => db.characters.get_mut(&2).unwrap()["instance"] = json!({"bad":true}),
            _ => {
                at = 0;
                room.players.get_mut("s2").unwrap().dead_at = 0;
            }
        }
        let before = db.clone();
        assert!(
            !record_overworld_kill(&state, &mut db, &room, killer, victim, at, true),
            "case {case}"
        );
        assert_eq!(db, before, "case {case}");
    }
}

#[test]
fn safe_instanced_event_and_arena_maps_and_superseded_sessions_never_count() {
    let mut state = test_support::state();
    let mutable = Arc::get_mut(&mut state).unwrap();
    mutable
        .maps
        .insert("rankSafe".into(), json!({"peace":true}));
    mutable
        .maps
        .insert("rankInstance".into(), json!({"instanced":true}));
    for map in [
        "tongMonDia",
        "tienMinhDai",
        "phongThanCoDia",
        "siegeCamp",
        "siegeTown",
        "siegeCity",
        "chienTruong",
        super::super::arena::MAP,
    ] {
        mutable
            .maps
            .insert(map.into(), json!({"peace":false,"instanced":false}));
    }
    for map in [
        "rankSafe",
        "rankInstance",
        "tongMonDia",
        "tienMinhDai",
        "phongThanCoDia",
        "siegeCamp",
        "siegeTown",
        "siegeCity",
        "chienTruong",
        super::super::arena::MAP,
        "absent-map",
    ] {
        let (mut db, room) = death_fixture(map, now());
        let before = db.clone();
        assert!(
            !record_overworld_kill(&state, &mut db, &room, 1, 2, now(), true),
            "{map}"
        );
        assert_eq!(db, before, "{map}");
    }
    for aid in [1, 2] {
        state.active_sessions.insert(aid, "superseded".into());
        let (mut db, room) = death_fixture("bichThao", now());
        let before = db.clone();
        assert!(!record_overworld_kill(
            &state,
            &mut db,
            &room,
            1,
            2,
            now(),
            true
        ));
        assert_eq!(db, before);
        state.active_sessions.remove(&aid);
    }
}
