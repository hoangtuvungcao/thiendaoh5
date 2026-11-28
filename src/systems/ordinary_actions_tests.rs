use super::*;

fn character() -> Value {
    json!({"realm":2,"layer":1,"hp":100,"linhThach":1_000_000_000,
        "inventory":[],"wallet":{"topupVnd":0},"root":{"elements":["kim"],"pure":{"kim":25}}})
}

fn run(state: &AppState, ch: &mut Value, msg: &str, data: Value) -> Result<bool> {
    action(state, ch, msg, &data, 1_795_843_800_000)
}

fn count_item(ch: &Value, id: &str, bound: bool) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|it| it["id"] == id && it["bound"].as_bool().unwrap_or(false) == bound)
        .map(|it| it["qty"].as_i64().unwrap_or(1))
        .sum()
}

#[test]
fn sword_unlock_upgrade_batch_prices_and_tier_ownership_follow_public() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["realm"] = json!(1);
    ch["layer"] = json!(6); // level14.
    assert!(!ensure_sword_unlock(&mut ch));
    assert!(run(&state, &mut ch, "swordUp", json!({})).is_err());
    ch["layer"] = json!(7);
    assert!(ensure_sword_unlock(&mut ch));
    assert_eq!(ch["sword"]["lv"], 1);
    assert_eq!(ch["sword"]["skins"], json!(["thanhPhong"]));
    assert!(!ensure_sword_unlock(&mut ch));
    ch["sword"]["lv"] = json!(9);
    ch["sword"]["skin"] = json!("premium");
    ch["sword"]["owned"] = json!(["premium"]);
    ch["inventory"] = json!([{"id":"kiemTinh","qty":100,"uid":"crystal"}]);
    let money = ch["linhThach"].as_i64().unwrap();
    // Public companion.v2.js Zn(9/10): 10,800 + 27,200 linh thạch.
    let expected_money = 38_000;
    assert_eq!(sword_price(9).unwrap().0, 5);
    assert_eq!(sword_price(10).unwrap().0, 10);
    run(&state, &mut ch, "swordUp", json!({"n":2})).unwrap();
    assert_eq!(ch["linhThach"], money - expected_money);
    assert_eq!(count_item(&ch, "kiemTinh", false), 85);
    assert_eq!(ch["sword"]["lv"], 11);
    assert_eq!(ch["sword"]["skin"], "premium");
    assert_eq!(ch["sword"]["owned"], json!(["premium"]));
    assert!(ch["sword"]["skins"]
        .as_array()
        .unwrap()
        .contains(&json!("bichNgoc")));
}

#[test]
fn sword_level_modifiers_softcap_without_cosmetic_double_count() {
    let mut ch = character();
    for (level, effective) in [
        (1, 1.),
        (50, 50.),
        (51, 50.9),
        (60, 59.),
        (61, 59.81),
        (70, 67.1),
    ] {
        ch["sword"] = json!({"lv":level,"owned":["premium"]});
        let mods = sword_modifiers(&ch);
        assert_eq!(mods.len(), 2);
        assert!((mods["maxHpPct"] - effective * 0.0006).abs() < 1e-12);
        assert!((mods["dmgPct"] - effective * 0.0003).abs() < 1e-12);
    }
    ch["sword"]["lv"] = json!(0);
    assert!(sword_modifiers(&ch).is_empty());
}

#[test]
fn sword_utilities_follow_open_tiers_public_choices_and_level_speed_cap() {
    let mut ch = character();
    assert_eq!(sword_ride_speed_bonus(&ch), 0.0);
    assert_eq!(sword_remount_ms(&ch), 5_000);
    assert_eq!(sword_regen_multiplier(&ch), 1.0);
    assert_eq!(sword_teleport_cost(&ch, 51), 51);
    ch["sword"] = json!({"lv":1,"kq":[0,1,2,1,0]});
    assert!((sword_ride_speed_bonus(&ch) - 0.4).abs() < 1e-12);
    ch["sword"]["lv"] = json!(41);
    assert!((sword_ride_speed_bonus(&ch) - 0.89).abs() < 1e-12);
    ch["sword"]["lv"] = json!(50);
    assert!((sword_ride_speed_bonus(&ch) - 0.944).abs() < 1e-12);
    ch["sword"]["lv"] = json!(999);
    assert!((sword_ride_speed_bonus(&ch) - 0.944).abs() < 1e-12);
    ch["sword"]["off"] = json!(true);
    assert_eq!(sword_ride_speed_bonus(&ch), 0.0);
    ch["sword"]["kq"] = json!([1, 0, 0, 2, 1]);
    assert_eq!(sword_remount_ms(&ch), 1_000);
    assert_eq!(sword_teleport_cost(&ch, 51), 31);
    ch["sword"]["kq"] = json!([2, 2, null, 0, 2]);
    assert_eq!(sword_regen_multiplier(&ch), 4.0);
    ch["sword"]["kq"] = json!([null, 0, 1, 2, null]);
    assert_eq!(sword_teleport_cost(&ch, 51), 20);
    assert_eq!(sword_teleport_cost(&ch, -1), 0);
}

#[test]
fn sword_utilities_ignore_invalid_and_unopened_choices() {
    let mut ch = character();
    ch["sword"] = json!({"lv":1,"kq":[null,0,1,2,0]});
    assert_eq!(sword_teleport_cost(&ch, 51), 51);
    ch["sword"]["kq"] = json!([false, "0", -1, 3, 1.5, 0]);
    ch["sword"]["lv"] = json!(41);
    assert_eq!(sword_remount_ms(&ch), 5_000);
    assert_eq!(sword_regen_multiplier(&ch), 1.0);
    assert_eq!(sword_teleport_cost(&ch, 51), 51);
    assert!((sword_ride_speed_bonus(&ch) - 0.59).abs() < 1e-12);
    ch["sword"]["lv"] = json!(0);
    assert_eq!(sword_ride_speed_bonus(&ch), 0.0);
    ch["sword"]["kq"] = json!([1, 0, 0, 2, 1]);
    assert_eq!(sword_remount_ms(&ch), 5_000);
}

#[test]
fn sword_invalid_batch_locked_crystals_and_unaffordable_requests_roll_back() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["inventory"] = json!([{"id":"kiemTinh","qty":100000,"locked":true}]);
    for data in [
        json!({}),
        json!({"n":0}),
        json!({"n":101}),
        json!({"n":1.5}),
        json!({"n":"1"}),
        json!({"n":null}),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, "swordUp", data).is_err());
        assert_eq!(ch, before);
    }
    ch["inventory"][0]["locked"] = json!(false);
    ch["linhThach"] = json!(0);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "swordUp", json!({"n":2})).is_err());
    assert_eq!(ch, before);
    ch["linhThach"] = json!(MAX_SAFE_INTEGER);
    ch["sword"] = json!({"lv":MAX_SAFE_INTEGER-100});
    let before = ch.clone();
    assert!(run(&state, &mut ch, "swordUp", json!({"n":100})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn root_change_requires_exact_owned_pill_and_refunds_only_selected_essence() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["inventory"] = json!([{"id":"tayCanDan","qty":2,"uid":"pill"}]);
    ch["root"] = json!({"elements":["kim","moc"],"pure":{"kim":41,"moc":32},"awake":2,"song":{"el":"tho"},"custom":1});
    let balance = ch["linhThach"].clone();
    run(
        &state,
        &mut ch,
        "changeRoot",
        json!({"uid":"pill","el":"hoa"}),
    )
    .unwrap();
    assert_eq!(ch["root"]["elements"], json!(["hoa", "moc"]));
    assert_eq!(ch["root"]["pure"], json!({"hoa":20,"moc":32}));
    assert_eq!(ch["root"]["awake"], 2);
    assert_eq!(ch["root"]["song"]["el"], "tho");
    assert_eq!(ch["root"]["custom"], 1);
    assert_eq!(ch["linhThach"], balance);
    assert_eq!(count_item(&ch, "tayCanDan", false), 1);
    assert_eq!(count_item(&ch, "tinhPhach_kim", false), 43); // 20*2 + 1*3.
    ch["root"]["variant"] = json!("loi");
    let before = ch.clone();
    assert!(run(
        &state,
        &mut ch,
        "changeRoot",
        json!({"uid":"pill","el":"thuy"})
    )
    .is_err());
    assert_eq!(ch, before);
    run(
        &state,
        &mut ch,
        "changeRoot",
        json!({"uid":"pill","el":"thuy","sub":true}),
    )
    .unwrap();
    assert_eq!(ch["root"]["variant"], "loi");
    assert_eq!(ch["root"]["elements"], json!(["hoa", "thuy"]));
    assert_eq!(ch["root"]["pure"], json!({"hoa":20,"thuy":20}));
    assert_eq!(count_item(&ch, "tinhPhach_moc", false), 24);
}

#[test]
fn root_rejects_stale_locked_wrong_uid_duplicate_elements_and_full_refund_bag() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["root"]["song"] = json!({"el":"tho"});
    ch["inventory"] = json!([
        {"id":"tayCanDan","qty":2,"uid":"pill"},
        {"id":"tayCanDan","qty":1,"uid":"locked","locked":true},
        {"id":"kiemTinh","qty":1,"uid":"wrong"}
    ]);
    for data in [
        json!({"uid":"stale","el":"moc"}),
        json!({"uid":"locked","el":"moc"}),
        json!({"uid":"wrong","el":"moc"}),
        json!({"uid":"pill","el":"kim"}),
        json!({"uid":"pill","el":"tho"}),
        json!({"uid":"pill","el":"invalid"}),
        json!({"uid":"pill","el":"moc","sub":true}),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, "changeRoot", data).is_err());
        assert_eq!(ch, before);
    }
    while ch["inventory"].as_array().unwrap().len() < 64 {
        ch["inventory"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id":"kiemTinh","qty":9999,"uid":uuid::Uuid::new_v4().to_string()}));
    }
    let before = ch.clone();
    assert!(run(
        &state,
        &mut ch,
        "changeRoot",
        json!({"uid":"pill","el":"moc"})
    )
    .is_err());
    assert_eq!(ch, before);
}

#[test]
fn treasure_fusion_uses_five_maps_per_result_and_preserves_recipe_binding() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["inventory"] = json!([
        {"id":"tangBaoDo","qty":10,"uid":"free"},
        {"id":"tangBaoDo","qty":5,"uid":"linked","bound":true},
        {"id":"tangBaoDo","qty":10,"uid":"locked","locked":true}
    ]);
    let balance = ch["linhThach"].clone();
    run(&state, &mut ch, "treasureFuse", json!({"n":3})).unwrap();
    assert_eq!(count_item(&ch, "tangBaoDoCC", true), 1);
    assert_eq!(count_item(&ch, "tangBaoDoCC", false), 2);
    assert_eq!(count_item(&ch, "tangBaoDo", false), 10); // locked stack survives.
    assert_eq!(ch["linhThach"], balance);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "treasureFuse", json!({})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn treasure_partial_material_capacity_and_bad_counts_never_charge() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["inventory"] = json!([{"id":"tangBaoDo","qty":9,"uid":"maps"}]);
    for data in [
        json!({"n":2}),
        json!({"n":21}),
        json!({"n":-1}),
        json!({"n":"2"}),
        json!({"n":null}),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, "treasureFuse", data).is_err());
        assert_eq!(ch, before);
    }
    ch["inventory"][0]["qty"] = json!(10);
    while ch["inventory"].as_array().unwrap().len() < 64 {
        ch["inventory"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id":"kiemTinh","qty":1}));
    }
    let before = ch.clone();
    // Consuming five leaves the input slot occupied, hence no output slot.
    assert!(run(&state, &mut ch, "treasureFuse", json!({})).is_err());
    assert_eq!(ch, before);
    run(&state, &mut ch, "treasureFuse", json!({"n":2})).unwrap();
    assert_eq!(count_item(&ch, "tangBaoDoCC", false), 2);
}

#[test]
fn ordinary_actions_respect_dead_busy_and_trial_gates_and_ignore_unknown() {
    let state = crate::state::test_support::state();
    for (key, value) in [
        ("hp", json!(0)),
        ("trial", json!({"lk":true})),
        ("action", json!("tribulation")),
    ] {
        let mut ch = character();
        ch[key] = value;
        ch["inventory"] = json!([{"id":"tangBaoDo","qty":5}]);
        let before = ch.clone();
        assert!(run(&state, &mut ch, "treasureFuse", json!({})).is_err());
        assert_eq!(ch, before);
    }
    let mut ch = character();
    let before = ch.clone();
    assert!(!run(&state, &mut ch, "other", json!({})).unwrap());
    assert_eq!(ch, before);
}
