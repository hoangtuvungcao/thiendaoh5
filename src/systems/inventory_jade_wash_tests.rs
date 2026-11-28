use super::*;

fn now() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-28T05:00:00Z")
        .unwrap()
        .timestamp_millis()
}

fn character() -> Value {
    json!({
        "realm":11,"layer":1,"hp":100,"linhThach":100_000_000,
        "equipment":{},"wallet":{"ngoc":1000,"khoa":1000},
        "inventory":[{"id":"tayNgocThach","qty":99},
            {"id":"macNgoc_11","uid":"jade","qty":1,"q":3,"tam":[],
             "jv":[{"k":"atk","r":55},{"k":"cdr","r":99},{"k":"pen","r":60}]}]
    })
}

fn item(ch: &Value) -> &Value {
    item_at(ch, &gear_path(ch, "jade").unwrap())
}

fn stones(ch: &Value) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == "tayNgocThach")
        .map(|item| item["qty"].as_i64().unwrap())
        .sum()
}

fn act(state: &AppState, ch: &mut Value, msg: &str, data: Value) -> Result<()> {
    action_with_roll(state, ch, msg, &data, now(), &mut || 0.5)
}

#[test]
fn jade_quest_evolution_matches_public_rescale_heart_and_rarity_migrations() {
    let state = crate::state::test_support::state();
    for (target, expected) in [
        (
            3,
            json!({"id":"macNgoc_3","uid":"jade","q":3,"plus":7,
            "aff":[["patk",292.0],["maxHp",2920.0],["crit",0.015]],"tam":[]}),
        ),
        (
            5,
            json!({"id":"macNgoc_5","uid":"jade","q":3,"plus":7,
            "aff":[["patk",167.0],["maxHp",1665.0],["crit",0.012]],"tam":[],
            "jv":[{"k":"effHit","r":59},{"k":"aspdPct","r":59},{"k":"healPct","r":59}]}),
        ),
        (
            8,
            json!({"id":"macNgoc_8","uid":"jade","q":4,"plus":7,
            "aff":[["patk",160.0],["maxHp",1598.0],["crit",0.011],["healPct",0.153]],"tam":["ho"],
            "jv":[{"k":"effHit","r":59},{"k":"aspdPct","r":59},{"k":"healPct","r":59},{"k":"cdr","r":59}]}),
        ),
        (
            11,
            json!({"id":"macNgoc_11","uid":"jade","q":5,"plus":7,
            "aff":[["patk",158.0],["maxHp",1582.0],["crit",0.011],["healPct",0.202],["reflect",0.135]],"tam":["ho","linh"],
            "jv":[{"k":"effHit","r":59},{"k":"aspdPct","r":59},{"k":"healPct","r":59},{"k":"cdr","r":59},{"k":"maxHpPct","r":59}]}),
        ),
    ] {
        let old = json!({"id":format!("macNgoc_{}",target-1),"uid":"jade","q":3,"plus":7,
            "aff":[["patk",100],["maxHp",999],["crit",0.01]]});
        let mut ch = json!({"equipment":{"jade":old},"inventory":[]});
        evolve_owned(&state, &mut ch, target, &mut || 0.5).unwrap();
        assert_eq!(ch["equipment"]["jade"], expected, "stage {target}");
    }
    let mut ch = json!({"equipment":{},"inventory":[],"overflow":[{
        "id":"macNgoc_7","q":3,"uid":"jade","aff":[["patk",100]],"tam":["sat"],
        "jv":[{"k":"atk","r":98},{"k":"pen","r":67},{"k":"cdr","r":55}]}]});
    evolve_owned(&state, &mut ch, 8, &mut || 0.5).unwrap();
    assert_eq!(ch["overflow"][0]["tam"], json!(["sat"]));
    assert_eq!(ch["overflow"][0]["jv"][0], json!({"k":"atk","r":98}));
    assert_eq!(ch["overflow"][0]["jv"].as_array().unwrap().len(), 4);
    let before = ch.clone();
    for invalid in [1, 8, 10, 12] {
        assert!(evolve_owned(&state, &mut ch, invalid, &mut || 0.5).is_err());
        assert_eq!(ch, before);
    }
}

#[test]
fn jade_glyph_initialization_and_growth_preserve_rolls_and_match_public_node_oracle() {
    let mut ch = character();
    ch["inventory"][1].as_object_mut().unwrap().remove("jv");
    initialize_owned(&mut ch, &mut || 0.5);
    assert_eq!(
        item(&ch)["jv"],
        json!([
            {"k":"effHit","r":59},{"k":"aspdPct","r":59},{"k":"healPct","r":59}
        ])
    );
    let before = ch.clone();
    initialize_owned(&mut ch, &mut || panic!("existing glyphs must not reroll"));
    assert_eq!(ch, before);
    ch["inventory"][1]["q"] = json!(5);
    initialize_owned(&mut ch, &mut || 0.5);
    assert_eq!(
        &item(&ch)["jv"].as_array().unwrap()[..3],
        before["inventory"][1]["jv"].as_array().unwrap()
    );
    assert_eq!(glyphs(item(&ch), "jv").unwrap().len(), 5);
    let mut early = json!({"equipment":{"jade":{"id":"macNgoc_4","q":3}},"inventory":[]});
    initialize_owned(&mut early, &mut || panic!("glyphs open from stage five"));
    assert!(early["equipment"]["jade"].get("jv").is_none());
    let old = [
        json!({"k":"atk","r":55}),
        json!({"k":"cdr","r":99}),
        json!({"k":"pen","r":60}),
    ];
    assert_eq!(
        roll_glyphs(
            &old,
            &HashSet::from([1]),
            Some("critDmg"),
            true,
            &mut || 0.5
        ),
        vec![
            json!({"k":"healPct","r":59}),
            json!({"k":"cdr","r":99}),
            json!({"k":"critDmg","r":98})
        ]
    );
}

#[test]
fn jade_wash_costs_are_triangular_one_daily_discount_and_pending_receipts_block_rerolls() {
    let state = crate::state::test_support::state();
    for locked in 0..=4 {
        let mut ch = character();
        ch["inventory"][1]["q"] = json!(5);
        initialize_owned(&mut ch, &mut || 0.5);
        let old = item(&ch)["jv"].clone();
        let request = json!({"uid":"jade","locks":(0..locked).collect::<Vec<usize>>(),
            "cost":0,"lines":[{"k":"atk","r":100}]});
        act(&state, &mut ch, "jadeWash", request.clone()).unwrap();
        let price = (locked * (locked + 1) / 2) as i64;
        assert_eq!(stones(&ch), 99 - price);
        assert_eq!(item(&ch)["jv"], old);
        assert_eq!(item(&ch)["jvf"], "2026-11-28");
        let candidate = glyphs(item(&ch), "jvp").unwrap();
        for at in 0..locked {
            assert_eq!(candidate[at], old[at]);
        }
        let before = ch.clone();
        assert!(act(&state, &mut ch, "jadeWash", request.clone()).is_err());
        assert_eq!(ch, before);
        act(
            &state,
            &mut ch,
            "jadeWashKeep",
            json!({"uid":"jade","take":false}),
        )
        .unwrap();
        assert_eq!(item(&ch)["jv"], old);
        act(&state, &mut ch, "jadeWash", request.clone()).unwrap();
        assert_eq!(stones(&ch), 99 - 2 * price - 1);
        act(
            &state,
            &mut ch,
            "jadeWashKeep",
            json!({"uid":"jade","take":true}),
        )
        .unwrap();
        assert_eq!(item(&ch)["jv"], json!(candidate));
        action_with_roll(
            &state,
            &mut ch,
            "jadeWash",
            &request,
            now() + 86_400_000,
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(stones(&ch), 99 - 3 * price - 1);
    }
}

#[test]
fn jade_wish_pity_forces_only_unlocked_wished_line_and_counts_at_roll_time() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["inventory"][1]["jvt"] = json!("critDmg");
    ch["inventory"][1]["jvn"] = json!(149);
    act(
        &state,
        &mut ch,
        "jadeWash",
        json!({"uid":"jade","locks":[1]}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 0);
    assert_eq!(item(&ch)["jvp"][1], json!({"k":"cdr","r":99}));
    assert_eq!(item(&ch)["jvp"][2], json!({"k":"critDmg","r":98}));
    act(
        &state,
        &mut ch,
        "jadeWashKeep",
        json!({"uid":"jade","take":false}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 0);
    ch["inventory"][1]["jvt"] = json!("cdr");
    ch["inventory"][1]["jvn"] = json!(149);
    act(
        &state,
        &mut ch,
        "jadeWash",
        json!({"uid":"jade","locks":[1]}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 149); // Holding the wished key pauses its pity.
    act(
        &state,
        &mut ch,
        "jadeWashKeep",
        json!({"uid":"jade","take":false}),
    )
    .unwrap();
    ch["inventory"][1]["jvt"] = json!("critDmg");
    ch["inventory"][1]["jvn"] = json!(3);
    act(
        &state,
        &mut ch,
        "jadeWash",
        json!({"uid":"jade","locks":[]}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 4);
}

#[test]
fn jade_wish_changes_reset_only_when_changed_and_clear_both_saved_fields() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    act(
        &state,
        &mut ch,
        "jadeWashWish",
        json!({"uid":"jade","key":"critDmg"}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 0);
    ch["inventory"][1]["jvn"] = json!(123);
    act(
        &state,
        &mut ch,
        "jadeWashWish",
        json!({"uid":"jade","key":"critDmg"}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 123);
    act(
        &state,
        &mut ch,
        "jadeWashWish",
        json!({"uid":"jade","key":"pen"}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvn"], 0);
    act(
        &state,
        &mut ch,
        "jadeWashWish",
        json!({"uid":"jade","key":null}),
    )
    .unwrap();
    assert!(item(&ch).get("jvt").is_none());
    assert!(item(&ch).get("jvn").is_none());
    assert_eq!(stones(&ch), 99);
}

#[test]
fn jade_wash_targets_selected_owned_uid_and_keeps_legacy_equipment_first_selection() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    let mut equipped = ch["inventory"][1].clone();
    equipped["uid"] = json!("equipped");
    ch["equipment"]["jade"] = equipped;
    act(&state, &mut ch, "jadeWashWish", json!({"key":"pen"})).unwrap();
    assert_eq!(ch["equipment"]["jade"]["jvt"], "pen");
    assert!(item(&ch).get("jvt").is_none());
    act(
        &state,
        &mut ch,
        "jadeWashWish",
        json!({"uid":"jade","key":"critDmg"}),
    )
    .unwrap();
    assert_eq!(item(&ch)["jvt"], "critDmg");
    assert_eq!(ch["equipment"]["jade"]["jvt"], "pen");
    ch["inventory"][0]["qty"] = json!(1);
    act(
        &state,
        &mut ch,
        "jadeWash",
        json!({"uid":"jade","locks":[1]}),
    )
    .unwrap();
    assert_eq!(ch["inventory"][0]["uid"], "jade");
    assert_eq!(stones(&ch), 0);
}

#[test]
fn jade_wash_rejects_bad_locks_foreign_uids_invalid_glyphs_and_forged_receipts_atomically() {
    let state = crate::state::test_support::state();
    for locks in [
        json!([0, 0]),
        json!([0, 1, 2]),
        json!([-1]),
        json!([0.5]),
        json!(["0"]),
        json!([3]),
        json!({}),
    ] {
        let mut ch = character();
        let before = ch.clone();
        assert!(act(
            &state,
            &mut ch,
            "jadeWash",
            json!({"uid":"jade","locks":locks})
        )
        .is_err());
        assert_eq!(ch, before);
    }
    for (command, data) in [
        ("jadeWash", json!({"uid":"foreign","locks":[]})),
        ("jadeWash", json!({"uid":null,"locks":[]})),
        ("jadeWashWish", json!({"uid":"jade","key":"unknown"})),
        ("jadeWashWish", json!({"uid":"jade"})),
        (
            "jadeWashKeep",
            json!({"uid":"jade","take":true,"jvp":[{"k":"atk","r":100}]}),
        ),
        ("jadeWashKeep", json!({"uid":"jade","take":"true"})),
    ] {
        let mut ch = character();
        let before = ch.clone();
        assert!(act(&state, &mut ch, command, data).is_err());
        assert_eq!(ch, before);
    }
    for bad in [
        json!([{ "k":"unknown","r":100}]),
        json!([{ "k":"atk","r":101}]),
        json!([{ "k":"atk","r":54}]),
        json!([{ "k":"atk","r":55},{"k":"atk","r":55}]),
    ] {
        let mut ch = character();
        ch["inventory"][1]["jv"] = bad;
        let before = ch.clone();
        assert!(act(
            &state,
            &mut ch,
            "jadeWash",
            json!({"uid":"jade","locks":[]})
        )
        .is_err());
        assert_eq!(ch, before);
    }
    let mut ch = character();
    ch["inventory"][1]["jvp"] = json!([{ "k":"atk","r":100}]);
    for (command, data) in [
        ("jadeWashKeep", json!({"uid":"jade","take":true})),
        ("jadeWashWish", json!({"uid":"jade","key":"pen"})),
    ] {
        let before = ch.clone();
        assert!(act(&state, &mut ch, command, data).is_err());
        assert_eq!(ch, before);
    }
    let mut ch = character();
    ch["inventory"][0]["locked"] = json!(true);
    let before = ch.clone();
    assert!(act(
        &state,
        &mut ch,
        "jadeWash",
        json!({"uid":"jade","locks":[1]})
    )
    .is_err());
    assert_eq!(ch, before);
}

#[tokio::test]
async fn jade_wash_handlers_commit_authoritative_candidates_and_roll_back_failed_saves() {
    for command in ["jadeWash", "jadeWashKeep", "jadeWashWish"] {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Wash", "thaiHu", &json!({}), "kim")
            .await;
        ch.as_object_mut()
            .unwrap()
            .extend(character().as_object().unwrap().clone());
        if command == "jadeWashKeep" {
            ch["inventory"][1]["jvp"] = json!([
                {"k":"effHit","r":59},{"k":"aspdPct","r":59},{"k":"healPct","r":59}
            ]);
        }
        state.recalculate_character_stats(&mut ch);
        state.db.write().await.characters.insert(1, ch);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let data = json!({"uid":"jade","locks":[1],"take":true,"key":"critDmg","cost":0,
            "lines":[{"k":"atk","r":100}]});
        let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(super::super::handle_inventory_smith_message(&state, 1, &tx, command, &data).await);
        assert_eq!(state.db.read().await.characters[&1], before);
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "toast");
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(blocked).unwrap();
        assert!(super::super::handle_inventory_smith_message(&state, 1, &tx, command, &data).await);
        let committed = state.db.read().await.characters[&1].clone();
        match command {
            "jadeWash" => {
                assert_eq!(stones(&committed), 98);
                assert_eq!(item(&committed)["jvp"][1], item(&before)["jv"][1]);
            }
            "jadeWashKeep" => {
                assert_eq!(item(&committed)["jv"], item(&before)["jvp"]);
                assert!(item(&committed).get("jvp").is_none());
            }
            "jadeWashWish" => {
                assert_eq!(item(&committed)["jvt"], "critDmg");
                assert_eq!(item(&committed)["jvn"], 0);
            }
            _ => unreachable!(),
        }
        let disk: crate::state::PersistentDb =
            serde_json::from_slice(&std::fs::read(state.data_dir.join("runtime_db.json")).unwrap())
                .unwrap();
        assert_eq!(disk.characters[&1], committed);
        let wallet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(wallet["type"], "wallet");
        let me: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(me["type"], "me");
        assert_eq!(me["data"], committed);
        assert!(rx.try_recv().is_err());
    }
}
