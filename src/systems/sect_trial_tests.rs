use super::*;

fn character() -> Value {
    json!({"sect":"thaiHu","realm":4,"layer":1,"hp":100,"map":"vanKhe","instance":"","x":11.5,"y":16.5,
        "inventory":[{"id":"chuyenMonLenh","qty":2,"uid":"token"}],"equipment":{},
        "skills":{"th_kiemPhap":1},"hotbar":[{"t":"skill","id":"th_kiemPhap"},null],
        "attrs":{"canCot":0,"lucDao":0,"thanPhap":0,"linhThuc":0},"attrFree":0,"skillFree":0})
}

fn run(state: &AppState, ch: &mut Value, msg: &str, data: Value) -> Result<bool> {
    action(state, ch, msg, &data, 1_795_843_800_000)
}

fn enter_stage(state: &AppState, ch: &mut Value) {
    run(state, ch, "changeSect", json!({"uid":"token"})).unwrap();
}

#[test]
fn entry_spends_once_enters_private_stage_and_keeps_original_sect() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    let before_sect = ch["sect"].clone();
    enter_stage(&state, &mut ch);
    assert!(active(&ch));
    assert_eq!(ch["sect"], before_sect);
    assert_eq!(ch["map"], MAP);
    assert_eq!(ch["x"], 18.5);
    assert_eq!(ch["y"], 25.5);
    assert_eq!(ch["instance"], ch[META]["instance"]);
    assert!(private_instance(&ch["instance"]).is_some());
    assert_eq!(ch["inventory"][0]["qty"], 1);
    assert_eq!(ch[META]["originalSect"], "thaiHu");
    assert_eq!(
        ch[META]["return"],
        json!({"map":"vanKhe","instance":"","x":11.5,"y":16.5})
    );
    assert!(ch["trial"].is_null());
    let before = ch.clone();
    assert!(run(&state, &mut ch, "changeSect", json!({"uid":"token"})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn trial_switch_refunds_public_skill_costs_attrs_and_resets_only_loadouts() {
    let state = crate::state::test_support::state();
    let active_skill = state
        .skills_catalog
        .values()
        .find(|s| {
            s["sect"] == "thaiHu"
                && s["type"] != "passive"
                && s["type"] != "ultimate"
                && s["basic"] != true
        })
        .unwrap()["id"]
        .as_str()
        .unwrap()
        .to_owned();
    let ultimate = state
        .skills_catalog
        .values()
        .find(|s| s["sect"] == "thaiHu" && s["type"] == "ultimate")
        .unwrap()["id"]
        .as_str()
        .unwrap()
        .to_owned();
    let passive = state
        .skills_catalog
        .values()
        .find(|s| {
            s["sect"] == "thaiHu"
                && s["type"] == "passive"
                && s["basic"] != true
                && !s["basic"].is_object()
        })
        .unwrap()["id"]
        .as_str()
        .unwrap()
        .to_owned();
    let old_basic = state.find_basic_skill_for_sect("thaiHu");
    assert_ne!(
        passive, old_basic,
        "fixture passive must not overwrite the basic skill"
    );
    let new_basic = state.find_basic_skill_for_sect("tinhLien");
    let mut ch = character();
    ch["skills"] = json!({&old_basic:11,&active_skill:12,&ultimate:7,&passive:20,"unknown":99});
    ch["hotbar"] = json!([{"t":"skill","id":old_basic},{"t":"skill","id":active_skill},{"t":"item","id":"hoiKhiDan"},{"t":"skill","id":"unknown"}]);
    ch["attrs"] = json!({"canCot":2,"lucDao":3,"thanPhap":4,"linhThuc":5});
    ch["attrFree"] = json!(6);
    ch["attrPoints"] = json!(7);
    ch["skillFree"] = json!(8);
    ch["skillPoints"] = json!(9);
    ch["tamPhap"] =
        json!({"pages":[{"core0":3,"satY":8},{"core1":5}],"cur":1,"free":false,"cd":123});
    ch["bienThuc"] = json!({&active_skill:1});
    ch["root"] = json!({"elements":["kim"],"pure":{"kim":80}});
    ch["tuLuyen"] = json!({"mt":3});
    enter_stage(&state, &mut ch);
    run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).unwrap();
    assert_eq!(ch["sect"], "tinhLien");
    assert_eq!(ch["attrFree"], 20);
    assert_eq!(ch["attrPoints"], 7);
    assert_eq!(
        ch["attrs"],
        json!({"canCot":0,"lucDao":0,"thanPhap":0,"linhThuc":0})
    );
    // basic11:11, active12:14, ultimate7:9, passive/unknown:0.
    assert_eq!(ch["skillFree"], 8 + 11 + 14 + 9);
    assert_eq!(ch["skillPoints"], 9);
    assert_eq!(ch["skills"], json!({&new_basic:1}));
    assert_eq!(ch["hotbar"][0], json!({"t":"skill","id":new_basic}));
    assert!(ch["hotbar"][1].is_null());
    assert_eq!(ch["hotbar"][2], json!({"t":"item","id":"hoiKhiDan"}));
    assert_eq!(ch["hotbar"][3], json!({"t":"skill","id":"unknown"}));
    assert_eq!(
        ch["tamPhap"],
        json!({"pages":[{},{}],"cur":1,"free":false,"cd":123})
    );
    assert!(ch["bienThuc"].is_null());
    assert_eq!(ch["root"]["pure"]["kim"], 80);
    assert_eq!(ch["tuLuyen"]["mt"], 3);
    let free = ch["skillFree"].clone();
    run(&state, &mut ch, "trialSect", json!({"sect":"thaiHu"})).unwrap();
    assert_eq!(
        ch["skillFree"], free,
        "free basic must not mint points on repeated switches"
    );
    assert_eq!(ch["inventory"][0]["qty"], 1);
}

#[test]
fn only_original_sect_weapons_convert_in_every_owned_location_preserving_rolls() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    let gear = |uid: &str| json!({"id":"wp_thaiHu_1","uid":uid,"q":5,"plus":8,"stars":3,"gems":[{"id":"gem"}],"aff":[["crit",1]],"bound":true,"locked":true});
    ch["equipment"]["weapon"] = gear("equipped");
    ch["inventory"].as_array_mut().unwrap().push(gear("bag"));
    ch["overflow"] = json!([gear("overflow")]);
    ch["bank"] = json!({"items":[gear("bank"),{"id":"wp_uMinh_1","uid":"foreign"}],"custom":1});
    enter_stage(&state, &mut ch);
    assert_eq!(ch[META]["weaponUids"].as_array().unwrap().len(), 4);
    ch["inventory"]
        .as_array_mut()
        .unwrap()
        .push(gear("acquired-later"));
    run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).unwrap();
    for item in weapon_items(&ch).into_iter().filter(|it| {
        ["equipped", "bag", "overflow", "bank"].contains(&it["uid"].as_str().unwrap_or(""))
    }) {
        let mut expected = gear(item["uid"].as_str().unwrap());
        expected["id"] = json!("wp_tinhLien_1");
        assert_eq!(*item, expected);
    }
    assert_eq!(ch["bank"]["items"][1]["id"], "wp_uMinh_1");
    assert_eq!(ch["bank"]["custom"], 1);
    assert_eq!(
        ch["inventory"].as_array().unwrap().last().unwrap()["id"],
        "wp_thaiHu_1"
    );
    run(&state, &mut ch, "trialSect", json!({"sect":"viemHoang"})).unwrap();
    assert_eq!(ch["equipment"]["weapon"]["id"], "wp_viemHoang_1");
    assert_eq!(
        ch["inventory"].as_array().unwrap().last().unwrap()["id"],
        "wp_thaiHu_1"
    );
}

#[test]
fn missing_locked_wrong_and_duplicate_token_uids_never_enter_or_charge() {
    let state = crate::state::test_support::state();
    for inventory in [
        json!([]),
        json!([{"id":"chuyenMonLenh","uid":"token","locked":true}]),
        json!([{"id":"tayCanDan","uid":"token"}]),
        json!([{"id":"chuyenMonLenh","uid":"token","qty":0}]),
        json!([{"id":"chuyenMonLenh","uid":"token"},{"id":"chuyenMonLenh","uid":"token"}]),
    ] {
        let mut ch = character();
        ch["inventory"] = inventory;
        let before = ch.clone();
        assert!(run(&state, &mut ch, "changeSect", json!({"uid":"token"})).is_err());
        assert_eq!(ch, before);
    }
    for (key, value) in [
        ("hp", json!(0)),
        ("trial", json!({"lk":true})),
        ("map", json!(MAP)),
        ("instance", json!("unrelated")),
        ("action", json!("tribulation")),
    ] {
        let mut ch = character();
        ch[key] = value;
        let before = ch.clone();
        assert!(run(&state, &mut ch, "changeSect", json!({"uid":"token"})).is_err());
        assert_eq!(ch, before);
    }
}

#[test]
fn switch_requires_paid_canonical_private_stage_and_valid_open_distinct_sect() {
    let mut state = crate::state::test_support::state();
    let mut ch = character();
    let before = ch.clone();
    assert!(run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).is_err());
    assert_eq!(ch, before);
    enter_stage(&state, &mut ch);
    for data in [
        json!({"sect":"thaiHu"}),
        json!({"sect":"missing"}),
        json!({}),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, "trialSect", data).is_err());
        assert_eq!(ch, before);
    }
    std::sync::Arc::get_mut(&mut state)
        .unwrap()
        .sects_catalog
        .get_mut("tinhLien")
        .unwrap()["wip"] = json!(true);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).is_err());
    assert_eq!(ch, before);
    ch["instance"] = json!("sect-forged");
    let before = ch.clone();
    assert!(run(&state, &mut ch, "trialSect", json!({"sect":"viemHoang"})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn failed_refund_validation_rolls_back_sect_weapons_stats_and_metadata() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["equipment"]["weapon"] = json!({"id":"wp_thaiHu_1","uid":"gear"});
    ch["attrs"]["canCot"] = json!(1);
    ch["attrFree"] = json!(MAX_SAFE_INTEGER);
    enter_stage(&state, &mut ch);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn reconnect_resumes_same_paid_stage_and_exit_locks_selection_without_refund() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    enter_stage(&state, &mut ch);
    let instance = ch["instance"].clone();
    ch["x"] = json!(10.);
    ch["y"] = json!(12.);
    assert!(!resume(&state, &mut ch).unwrap());
    ch["map"] = json!("vanKhe");
    ch["instance"] = json!("");
    assert!(resume(&state, &mut ch).unwrap());
    assert_eq!(ch["map"], MAP);
    assert_eq!(ch["instance"], instance);
    assert_eq!(ch["x"], 18.5);
    assert_eq!(ch["inventory"][0]["qty"], 1);
    run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).unwrap();
    assert!(
        ch["tamPhap"].is_null(),
        "a missing Tâm Pháp must remain available for normal initialization"
    );
    assert!(exit(&state, &mut ch).unwrap());
    assert!(!active(&ch));
    assert_eq!(ch["sect"], "tinhLien");
    assert_eq!(ch["map"], "vanKhe");
    assert_eq!(ch["instance"], "");
    assert_eq!(ch["x"], 11.5);
    assert_eq!(ch["y"], 16.5);
    assert_eq!(ch["inventory"][0]["qty"], 1);
    assert!(!exit(&state, &mut ch).unwrap());
    enter_stage(&state, &mut ch);
    assert!(ch["inventory"].as_array().unwrap().is_empty());
    assert_ne!(ch["instance"], instance);
    assert!(exit(&state, &mut ch).unwrap()); // A visit with no switch also costs a token.
    assert!(ch["inventory"].as_array().unwrap().is_empty());
}

#[test]
fn orphan_or_corrupt_trial_state_cannot_reenter_without_a_token() {
    let state = crate::state::test_support::state();
    for meta in [
        Value::Null,
        json!({"v":1,"instance":"sect-forged"}),
        json!({"v":2,"instance":format!("sect-{}",uuid::Uuid::new_v4())}),
    ] {
        let mut ch = character();
        ch["map"] = json!(MAP);
        ch["instance"] = json!("sect-forged");
        ch[META] = meta;
        let tokens = ch["inventory"].clone();
        assert!(resume(&state, &mut ch).unwrap());
        assert_eq!(ch["map"], "vanKhe");
        assert_eq!(ch["instance"], "");
        assert!(!active(&ch));
        assert_eq!(ch["inventory"], tokens);
        assert!(run(&state, &mut ch, "trialSect", json!({"sect":"tinhLien"})).is_err());
    }
}

#[tokio::test]
async fn stage_metadata_and_selection_survive_durable_save_and_restart() {
    let state = crate::state::test_support::state();
    state
        .mutate_persisted(|db| {
            db.characters.insert(1, character());
            Ok(())
        })
        .await
        .unwrap();
    state
        .mutate_persisted(|db| {
            let ch = db.characters.get_mut(&1).unwrap();
            action(
                &state,
                ch,
                "changeSect",
                &json!({"uid":"token"}),
                1_795_843_800_000,
            )?;
            action(
                &state,
                ch,
                "trialSect",
                &json!({"sect":"tinhLien"}),
                1_795_843_800_001,
            )?;
            Ok(())
        })
        .await
        .unwrap();
    let saved = state.db.read().await.characters[&1].clone();
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    let mut ch = reopened.db.read().await.characters[&1].clone();
    assert_eq!(ch, saved);
    assert!(!resume(&reopened, &mut ch).unwrap());
    assert!(active(&ch));
    assert_eq!(ch["sect"], "tinhLien");
    assert_eq!(ch["inventory"][0]["qty"], 1);
    reopened
        .mutate_persisted(|db| {
            exit(&reopened, db.characters.get_mut(&1).unwrap())?;
            Ok(())
        })
        .await
        .unwrap();
    let final_state = AppState::load(reopened.base_dir.clone()).unwrap();
    let ch = &final_state.db.read().await.characters[&1];
    assert_eq!(ch["map"], "vanKhe");
    assert_eq!(ch["sect"], "tinhLien");
    assert!(!active(ch));
}
