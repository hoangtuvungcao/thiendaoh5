use super::*;

fn member() -> Contributor {
    Contributor {
        damage: 100,
        level: 0,
        sect: "thaiHu".into(),
        first: 1,
        guild: None,
    }
}

#[test]
fn level_scaling_is_finite_bounded_and_preserves_low_level_chances() {
    assert_eq!(level_factor(-1), 1.);
    assert_eq!(level_factor(0), 1.);
    for level in 0..=250 {
        let factor = level_factor(level);
        assert!(
            factor.is_finite() && factor > 0. && factor <= 1.,
            "{level}: {factor}"
        );
    }
    assert!(level_factor(94) < level_factor(40));
}

#[test]
fn set_pools_are_sorted_and_exclude_other_sects_and_non_gear() {
    let mut state = crate::state::test_support::state();
    let state = std::sync::Arc::get_mut(&mut state).unwrap();
    for (id, def) in [
        (
            "zz_test_set",
            json!({"kind":"gear","set":"test-only","sect":"thaiHu"}),
        ),
        ("aa_test_set", json!({"kind":"gear","set":"test-only"})),
        (
            "other_test_set",
            json!({"kind":"gear","set":"test-only","sect":"kiemTam"}),
        ),
        ("pill_test_set", json!({"kind":"pill","set":"test-only"})),
    ] {
        state.items_catalog.insert(id.into(), def);
    }
    assert_eq!(
        set_pool(state, "test-only", "thaiHu"),
        ["aa_test_set", "zz_test_set"]
    );
    assert_eq!(
        set_pool(state, "test-only", "kiemTam"),
        ["aa_test_set", "other_test_set"]
    );
    assert!(set_pool(state, "missing-set", "thaiHu").is_empty());
}

#[test]
fn unique_lookup_prefers_own_sect_and_never_grants_another_sects_variant() {
    let mut state = crate::state::test_support::state();
    let state = std::sync::Arc::get_mut(&mut state).unwrap();
    state
        .items_catalog
        .insert("u_test".into(), json!({"kind":"gear","unique":true}));
    state.items_catalog.insert(
        "u_test_thaiHu".into(),
        json!({"kind":"gear","unique":true,"sect":"thaiHu"}),
    );
    assert_eq!(
        unique_id(state, "u_test", "thaiHu").unwrap(),
        "u_test_thaiHu"
    );
    assert_eq!(unique_id(state, "u_test", "kiemTam").unwrap(), "u_test");
    state.items_catalog.get_mut("u_test").unwrap()["sect"] = json!("thaiHu");
    assert!(unique_id(state, "u_test", "kiemTam").is_err());
    assert!(unique_id(state, "missing-unique", "thaiHu").is_err());
}

#[test]
fn pity_counts_eligible_attempts_and_resets_only_when_the_unique_is_granted() {
    let state = crate::state::test_support::state();
    let boss = json!({"id":"test-pity","level":0,"gear":{"rarityBonus":1.5},
        "loot":{"uniques":[{"id":"u_nhaVuong","chance":0,"pity":3}]}});
    let mut ledger = Ledger::default();
    for next in 1..=2 {
        let mut draws = 0;
        let items = gear_roll(&state, &boss, &member(), &mut ledger, &mut || {
            draws += 1;
            0.5
        })
        .unwrap();
        assert!(items.is_empty());
        assert_eq!(draws, 1);
        assert_eq!(ledger.pity["test-pity:u_nhaVuong"], next);
    }
    let mut draws = 0;
    let items = gear_roll(&state, &boss, &member(), &mut ledger, &mut || {
        draws += 1;
        0.5
    })
    .unwrap();
    assert_eq!(items.len(), 1);
    assert_eq!(items[0]["id"], "u_nhaVuong");
    assert_eq!(items[0]["bound"], false);
    assert!(
        draws > 1,
        "the guaranteed attempt still consumes its chance draw and gear RNG"
    );
    assert_eq!(ledger.pity["test-pity:u_nhaVuong"], 0);
    assert!(
        gear_roll(&state, &boss, &member(), &mut ledger, &mut || 0.5)
            .unwrap()
            .is_empty()
    );
    assert_eq!(ledger.pity["test-pity:u_nhaVuong"], 1);
}

#[test]
fn limited_rows_keep_raw_chances_and_halve_them_after_the_normal_quota() {
    let state = crate::state::test_support::state();
    let boss = json!({"drops":[
        {"item":"hoiKhiDan","rare":true,"chance":0.5,"qty":[2,4]},
        {"item":"missing-normal-item","chance":1,"qty":[1,1]},
        {"item":"missing-quest-item","rare":true,"quest":true,"chance":1,"qty":[1,1]}
    ]});
    let mut values = [0.49, 0.9999999999999999].into_iter();
    assert_eq!(
        limited_roll(&state, &boss, false, &mut || values.next().unwrap()).unwrap(),
        vec![json!({"id":"hoiKhiDan","qty":4,"bound":false})]
    );
    let mut draws = 0;
    assert!(limited_roll(&state, &boss, true, &mut || {
        draws += 1;
        0.25
    })
    .unwrap()
    .is_empty());
    assert_eq!(draws, 1, "strict chance boundary must not draw a quantity");
    let mut values = [0.249, 0.].into_iter();
    assert_eq!(
        limited_roll(&state, &boss, true, &mut || values.next().unwrap()).unwrap(),
        vec![json!({"id":"hoiKhiDan","qty":2,"bound":false})]
    );
}

#[test]
fn invalid_limited_rows_and_rng_are_rejected_without_returning_rewards() {
    let state = crate::state::test_support::state();
    let boss = json!({"drops":[{"item":"hoiKhiDan","rare":true,"chance":1,"qty":[1,1]}]});
    for value in [-0.1, 1., f64::NAN, f64::INFINITY] {
        assert!(limited_roll(&state, &boss, false, &mut || value).is_err());
    }
    for row in [
        json!({"item":"missing-item","rare":true,"chance":1,"qty":[1,1]}),
        json!({"item":"hoiKhiDan","rare":true,"chance":1.1,"qty":[1,1]}),
        json!({"item":"hoiKhiDan","rare":true,"chance":1,"qty":[2,1]}),
        json!({"item":"hoiKhiDan","rare":true,"chance":1,"qty":[0,1]}),
        json!({"item":"hoiKhiDan","rare":true,"chance":1,"qty":[1,1_000_001]}),
    ] {
        assert!(limited_roll(&state, &json!({"drops":[row]}), false, &mut || 0.).is_err());
    }
}

#[test]
fn fortune_changes_actual_set_unique_and_limited_checks_until_exact_expiry() {
    let state = crate::state::test_support::state();
    let character = json!({"effects":[{"id":"thePhucDuyen","until":2000}]});
    let active = RewardBonuses::from_character(&character, 1999);
    let expired = RewardBonuses::from_character(&character, 2000);
    for loot in [
        json!({"set":{"id":"huyetNguyet","chance":0.5}}),
        json!({"uniques":[{"id":"u_nhaVuong","chance":0.5,"pity":3}]}),
    ] {
        let boss = json!({"id":"buff-boundary","level":0,"loot":loot});
        let mut missed = Ledger::default();
        let mut draws = 0;
        assert!(gear_rolls_with_bonuses(
            &state,
            &boss,
            &member(),
            &mut missed,
            1,
            expired,
            &mut || {
                draws += 1;
                0.52
            },
        )
        .unwrap()
        .is_empty());
        assert_eq!(draws, 1);
        let mut won = Ledger::default();
        let granted =
            gear_rolls_with_bonuses(&state, &boss, &member(), &mut won, 1, active, &mut || 0.52)
                .unwrap();
        assert_eq!(granted.len(), 1);
        if boss["loot"]["uniques"].is_array() {
            assert_eq!(missed.pity["buff-boundary:u_nhaVuong"], 1);
            assert_eq!(won.pity["buff-boundary:u_nhaVuong"], 0);
        }
    }
    let boss = json!({"drops":[{"item":"hoiKhiDan","rare":true,"chance":0.5,"qty":[1,1]}]});
    assert!(
        limited_roll_with_bonuses(&state, &boss, true, expired, false, &mut || 0.26)
            .unwrap()
            .is_empty()
    );
    assert_eq!(
        limited_roll_with_bonuses(&state, &boss, true, active, false, &mut || 0.26).unwrap(),
        vec![json!({"id":"hoiKhiDan","qty":1,"bound":false})]
    );
}
