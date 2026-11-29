//! Reference checks for replacing the allocating, post-sweep projection.
use super::*;

// Deliberately keep the old projection independent of the production
// comparator, including the old missing-versus-null behavior.
fn legacy_inputs(ch: &Value) -> Value {
    let mut value = serde_json::Map::new();
    for field in [
        "name",
        "sect",
        "appearance",
        "gender",
        "realm",
        "layer",
        "tuVi",
        "power",
        "sword",
        "tower",
        "dq",
        "tuLuyen",
        "pt",
        "phapTuong",
        "dv",
        "lk",
        "tt",
        "pets",
        "titles",
        "avatar",
        "cos",
        "guild",
    ] {
        if let Some(v) = ch.get(field) {
            value.insert(field.to_owned(), v.clone());
        }
    }
    value.insert("welfare".into(), json!({"ev":ch["welfare"]["ev"]}));
    value.insert("wallet".into(), json!({"events":ch["wallet"]["events"]}));
    Value::Object(value)
}

#[test]
fn borrowed_comparison_exactly_matches_legacy_projection() {
    let base = json!({
        "name":"One", "realm":0, "power":10,
        "welfare":{"ev":{"race":{"r":1,"n":7}},"act":{"n":3}},
        "wallet":{"events":{"sold:race:0":2},"khoa":10}
    });
    let fields = [
        "name",
        "sect",
        "appearance",
        "gender",
        "realm",
        "layer",
        "tuVi",
        "power",
        "sword",
        "tower",
        "dq",
        "tuLuyen",
        "pt",
        "phapTuong",
        "dv",
        "lk",
        "tt",
        "pets",
        "titles",
        "avatar",
        "cos",
        "guild",
        "inventory",
        "overflow",
        "mail",
        "online",
        "session",
        "x",
    ];
    for field in fields {
        for replacement in [
            Value::Null,
            json!(0),
            json!(false),
            json!([]),
            json!({"n":2}),
        ] {
            let mut changed = base.clone();
            changed[field] = replacement;
            assert_eq!(
                board_inputs_changed(&base, &changed, None),
                legacy_inputs(&base) != legacy_inputs(&changed),
                "field {field}: {changed}"
            );
            assert_eq!(
                board_inputs_changed(&changed, &base, None),
                legacy_inputs(&changed) != legacy_inputs(&base),
                "reverse field {field}"
            );
        }
    }
    for path in [
        "/welfare/ev/race/n",
        "/welfare/ev/race/r",
        "/welfare/ev/race/at",
        "/welfare/ev/race/got",
        "/welfare/act/n",
        "/wallet/events/sold:race:0",
        "/wallet/khoa",
    ] {
        let mut changed = base.clone();
        // Create the optional path before testing the mutation.
        if changed.pointer(path).is_none() {
            let key = path.rsplit('/').next().unwrap();
            changed["welfare"]["ev"]["race"][key] = json!(0);
        }
        *changed.pointer_mut(path).unwrap() = json!(999);
        assert_eq!(
            board_inputs_changed(&base, &changed, None),
            legacy_inputs(&base) != legacy_inputs(&changed),
            "path {path}"
        );
    }
    // Nested absent and explicit null are equivalent in the former projection.
    for absent in [json!({}), json!({"welfare":null,"wallet":null})] {
        let explicit = json!({"welfare":{"ev":null},"wallet":{"events":null}});
        assert!(!board_inputs_changed(&absent, &explicit, None));
    }
}

fn now() -> i64 {
    stamp("2026-11-30 10:00").unwrap()
}

fn state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    let mut events = Vec::new();
    for by in [
        "power", "level", "sword", "pet", "dv", "lk", "tower", "tt", "dq", "cos", "guild",
    ] {
        events.push(
            json!({"id":by,"kind":"rank","from":"2026-11-27 00:00","to":"2026-12-06 23:59",
            "rank":{"by":by,"min":1,"top":[{"upTo":3,"reward":{"khoa":10}}]}}),
        );
    }
    for count in ["smithOrder", "spend", "evChest", "powerUp"] {
        events.push(json!({"id":count,"kind":"rank","count":count,"from":"2026-11-27 00:00","to":"2026-12-06 23:59",
            "rank":{"min":1,"top":[{"upTo":3,"reward":{"khoa":10}}]}}));
    }
    events.push(json!({"id":"expired","kind":"rank","count":"smithOrder",
        "from":"2026-11-27 00:00","to":"2026-11-28 23:59",
        "rank":{"min":1,"top":[{"upTo":3,"reward":{"khoa":25}}]}}));
    events.push(
        json!({"id":"pool","kind":"task","count":"points","pool":{"min":100},
        "from":"2026-11-27 00:00","to":"2026-11-28 23:59",
        "tiers":[{"need":200,"reward":{"khoa":5}}]}),
    );
    Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!(events);
    state
}

fn fixture() -> PersistentDb {
    let mut db = PersistentDb::default();
    db.characters.insert(1, json!({"name":"One","sect":"thaiHu","realm":0,"layer":1,
        "appearance":{"gender":"nu"},"power":100,"tuVi":1000,"sword":{"lv":29},
        "tower":{"best":49},"dq":{"vi":49},"dv":{"lv":1},"lk":{"n":1},
        "tt":{"n":{"thanhLong":1},"luc":5},"pets":{"list":[]},"mail":[],
        "tuLuyen":{"km":{"n":[0,0,0,0,0,0,0,0]},"lt":{"s":89},"nt":{"forms":{"thanhLong":9}}},
        "welfare":{"ev":{"pool":{"n":300,"got":0},"expired":{"n":10,"r":stamp("2026-11-27 00:00").unwrap()}}},
        "wallet":{"events":{}},"inventory":[]}));
    db.characters.insert(
        2,
        json!({"name":"Two","realm":0,"layer":2,"power":200,"mail":[],
        "welfare":{"ev":{"pool":{"n":100,"got":0}}},"wallet":{"events":{}},"inventory":[]}),
    );
    db.guilds.push(
        json!({"id":"g","name":"Guild","emblem":1,"level":1,"exp":100,
        "members":[{"aid":1,"since":now()-10*DAY},{"aid":2,"since":now()-10*DAY}]}),
    );
    db
}

/// Execute the old order using its original post-sweep, reduced DB snapshot.
fn legacy_apply(state: &AppState, db: &mut PersistentDb, action: fn(&mut PersistentDb)) {
    super::super::event_pool::sweep_expired(state, db, now()).unwrap();
    settle(state, db, now()).unwrap();
    let before = PersistentDb {
        characters: db
            .characters
            .iter()
            .map(|(aid, ch)| (*aid, legacy_inputs(ch)))
            .collect(),
        guilds: db.guilds.clone(),
        ..PersistentDb::default()
    };
    action(db);
    super::super::firsts::capture(state, &before, db, now()).unwrap();
    let baseline = MutationBaseline {
        committed: &before,
        swept_events: Default::default(),
    };
    after_mutation(state, &baseline, db, now()).unwrap();
}

fn modern_apply(state: &AppState, db: &mut PersistentDb, action: fn(&mut PersistentDb)) -> usize {
    let committed = db.clone();
    let baseline = super::super::before_mutation(state, &committed, db, now()).unwrap();
    let overrides = baseline.swept_events.len();
    action(db);
    super::super::after_mutation(state, &baseline, db, now()).unwrap();
    overrides
}

#[test]
fn full_hook_matches_legacy_across_rank_metadata_counters_firsts_and_membership() {
    let state = state();
    let mut modern = fixture();
    let expired = event_entry(&state, "expired").unwrap();
    let round = stamp("2026-11-27 00:00").unwrap();
    modern.liveops_state.insert(
        key("expired", round),
        build_board(
            &state,
            &modern,
            expired,
            round,
            now() - 2 * DAY,
            now() - 3 * DAY,
        ),
    );
    let mut legacy = modern.clone();
    let actions: [fn(&mut PersistentDb); 11] = [
        |_| {},
        |db| {
            let ch = db.characters.get_mut(&1).unwrap();
            ch["name"] = json!("Renamed");
            ch["appearance"]["gender"] = json!("nam");
            ch["power"] = json!(140);
            ch["realm"] = json!(1);
        },
        |db| {
            let ch = db.characters.get_mut(&1).unwrap();
            ch["sword"]["lv"] = json!(30);
            ch["tower"]["best"] = json!(50);
            ch["dq"]["vi"] = json!(50);
            ch["tuLuyen"] =
                json!({"lt":{"s":90},"km":{"n":[9,9,9,9,9,9,9,9]},"nt":{"forms":{"thanhLong":10}}});
        },
        |db| {
            let ch = db.characters.get_mut(&1).unwrap();
            for id in ["smithOrder", "spend", "evChest"] {
                ch["welfare"]["ev"][id] =
                    json!({"r":stamp("2026-11-27 00:00").unwrap(),"n":15,"at":now()-100});
            }
        },
        |db| {
            let ch = db.characters.get_mut(&1).unwrap();
            ch["wallet"]["events"] =
                json!({"sold:spend:0":4,"sold:evChest:0":3,"soldAt:evChest:0":now()});
            ch["welfare"]["ev"]["smithOrder"]["r"] = json!(1);
        },
        |db| {
            let ch = db.characters.get_mut(&1).unwrap();
            ch["power"] = json!(90);
            ch["tuVi"] = json!(2000);
            ch["layer"] = json!(5);
            ch["tt"]["n"]["thanhLong"] = json!(2);
            ch["pets"]["list"] = json!([{"lv":3,"apt":2,"star":1}]);
        },
        |db| {
            db.characters.get_mut(&1).unwrap()["power"] = json!(170);
            db.guilds[0]["exp"] = json!(200);
            db.guilds[0]["members"][1]["since"] = json!(now());
        },
        |db| {
            let ch = db.characters.get_mut(&1).unwrap();
            ch["mail"] = json!([]);
            ch["inventory"] = json!([{"id":"ignored","qty":50}]);
            ch["wallet"]["khoa"] = json!(999);
            ch["x"] = json!(77);
        },
        |db| {
            db.characters.insert(
                3,
                json!({"name":"Existing high level","realm":10,"power":500,"mail":[]}),
            );
        },
        |db| {
            let ch = db.characters.remove(&2).unwrap();
            db.characters.insert(4, ch);
        },
        |_| {},
    ];
    for (i, action) in actions.into_iter().enumerate() {
        let overrides = modern_apply(&state, &mut modern, action);
        legacy_apply(&state, &mut legacy, action);
        assert_eq!(modern, legacy, "action {i}");
        assert_eq!(
            overrides,
            if i == 0 { 2 } else { 0 },
            "action {i} overrides"
        );
    }
    assert_eq!(modern.liveops_state["first:realm1"]["rows"][0]["aid"], 1);
    assert!(modern
        .liveops_state
        .iter()
        .filter(|(key, _)| key.starts_with("first:"))
        .filter_map(|(_, board)| board["rows"].as_array())
        .flatten()
        .all(|row| row["aid"] != 3));
}

#[test]
fn sweep_only_preserves_absent_active_boards_and_action_still_changes_swept_events() {
    let state = state();
    let mut modern = fixture();
    let mut legacy = modern.clone();
    assert_eq!(modern_apply(&state, &mut modern, |_| {}), 2);
    legacy_apply(&state, &mut legacy, |_| {});
    assert_eq!(modern, legacy);
    assert!(modern.liveops_state.is_empty());
    assert_eq!(modern.characters[&1]["mail"][0]["khoa"], 5);
    assert_eq!(modern_apply(&state, &mut modern, |_| {}), 0);

    let mut modern = fixture();
    let mut legacy = modern.clone();
    let action: fn(&mut PersistentDb) = |db| {
        db.characters.get_mut(&1).unwrap()["welfare"]["ev"]["pool"]["n"] = json!(999);
    };
    assert_eq!(modern_apply(&state, &mut modern, action), 2);
    legacy_apply(&state, &mut legacy, action);
    assert_eq!(modern, legacy);
    assert!(!modern.liveops_state.is_empty());
}
