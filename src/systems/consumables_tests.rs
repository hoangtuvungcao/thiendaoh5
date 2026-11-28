use super::*;

#[test]
fn attribute_reset_refunds_all_four_allocations_once_without_touching_other_progress() {
    let state = crate::state::test_support::state();
    let mut ch = json!({"attrs":{"canCot":4,"lucDao":8,"thanPhap":2,"linhThuc":1},
        "attrPoints":3,"attrFree":7,"skills":{"th_kiemKhi":3},"tuVi":123,"record":{"bosses":9}});
    let item = &state.items_catalog["tayTuyDan"];
    assert_eq!(
        apply(&state, &mut ch, item, 99).unwrap().unwrap().consumed,
        1
    );
    assert_eq!(ch["attrPoints"], 18);
    assert_eq!(ch["attrFree"], 7);
    assert_eq!(
        ch["attrs"],
        json!({"canCot":0,"lucDao":0,"thanPhap":0,"linhThuc":0})
    );
    assert_eq!(ch["skills"]["th_kiemKhi"], 3);
    assert_eq!(ch["record"]["bosses"], 9);
    let after = ch.clone();
    assert!(apply(&state, &mut ch, item, 1).is_err());
    assert_eq!(ch, after);
}

#[test]
fn skill_reset_matches_real_enlightenment_cost_and_retains_zero_cost_basic_attack() {
    let state = crate::state::test_support::state();
    let mut ch = json!({"skills":{"th_kiemPhap":13,"th_kiemKhi":3,"th_vanKiem":6},
        "skillPoints":2,"skillFree":4,"sect":"thaiHu",
        "hotbar":[{"t":"skill","id":"th_kiemPhap"},{"t":"skill","id":"th_kiemKhi"},
        {"t":"item","id":"hoiKhiDan"},null]});
    assert!(state.skills_catalog["th_kiemPhap"]["basic"].is_object());
    apply(&state, &mut ch, &state.items_catalog["tayKinhDan"], 10).unwrap();
    // Basic costs 15, ordinary costs three, ultimate costs 5+2.
    assert_eq!(ch["skillPoints"], 27);
    assert_eq!(ch["skillFree"], 4);
    assert_eq!(ch["skills"], json!({"th_kiemPhap":1}));
    assert_eq!(
        ch["hotbar"],
        json!([{"t":"skill","id":"th_kiemPhap"},null,
        {"t":"item","id":"hoiKhiDan"},null])
    );
    let after = ch.clone();
    assert!(apply(&state, &mut ch, &state.items_catalog["tayKinhDan"], 1).is_err());
    assert_eq!(ch, after);
    ch["skills"]["not-in-catalog"] = json!(99);
    let before = ch.clone();
    assert!(apply(&state, &mut ch, &state.items_catalog["tayKinhDan"], 1).is_err());
    assert_eq!(ch, before);
}

#[test]
fn karma_only_spends_needed_pills_and_clears_actual_red_state_at_zero() {
    let state = crate::state::test_support::state();
    let mut ch = json!({"pk":{"karma":12,"mode":"justice"},"pkColor":1});
    let item = &state.items_catalog["tinhNghiepDan"];
    assert_eq!(
        apply(&state, &mut ch, item, 1).unwrap().unwrap().consumed,
        1
    );
    assert_eq!(ch["pk"]["karma"], 7);
    assert_eq!(ch["pkColor"], 1);
    assert_eq!(
        apply(&state, &mut ch, item, 99).unwrap().unwrap().consumed,
        2
    );
    assert_eq!(ch["pk"]["karma"], 0);
    assert_eq!(ch["pkColor"], 0);
    assert_eq!(ch["pk"]["mode"], "justice");
    let after = ch.clone();
    assert!(apply(&state, &mut ch, item, 1).is_err());
    assert_eq!(ch, after);
}

#[test]
fn stone_income_uses_current_server_level_and_overflow_rolls_back_all_fields() {
    let state = crate::state::test_support::state();
    let item = &state.items_catalog["linhThachLenh"];
    let mut ch = json!({"realm":0,"layer":1,"linhThach":3});
    assert_eq!(
        apply(&state, &mut ch, item, 2).unwrap().unwrap().consumed,
        2
    );
    assert_eq!(ch["linhThach"], 100_003);
    ch["realm"] = json!(1);
    apply(&state, &mut ch, item, 1).unwrap();
    assert_eq!(ch["linhThach"], 375_003);
    ch["linhThach"] = json!(SAFE);
    let before = ch.clone();
    assert!(apply(&state, &mut ch, item, 1).is_err());
    assert_eq!(ch, before);
    ch = json!({"attrs":{"canCot":1},"attrPoints":SAFE});
    let before = ch.clone();
    assert!(apply(&state, &mut ch, &state.items_catalog["tayTuyDan"], 1).is_err());
    assert_eq!(ch, before);
}

#[test]
fn wine_counts_unique_same_room_party_drinkers_and_expiry_without_stacking_duplicates() {
    let mut db = PersistentDb::default();
    for id in 1..=7 {
        db.characters.insert(
            id,
            json!({"party":"p","svParty":{"id":"p","members":[1,2,3,4,5,6,7]},
            "map":"bichThao","instance":"","line":1,
            "effects":[{"id":"nuNhiHong","until":2000},{"id":"nuNhiHong","until":2000}]}),
        );
    }
    assert_eq!(party_wine_pct(&db, 1, &[1, 2, 3, 4, 5, 6, 7, 1], 1999), 25);
    assert_eq!(party_wine_pct(&db, 1, &[1, 1, 2], 1999), 10);
    db.characters.get_mut(&2).unwrap()["svParty"]["members"] = json!([2]);
    assert_eq!(party_wine_pct(&db, 1, &[1, 2], 1999), 5);
    db.characters.get_mut(&2).unwrap()["line"] = json!(2);
    db.characters.get_mut(&3).unwrap()["instance"] = json!("other");
    db.characters.get_mut(&4).unwrap()["party"] = json!("other");
    assert_eq!(party_wine_pct(&db, 1, &[1, 2, 3, 4], 1999), 5);
    assert_eq!(party_wine_pct(&db, 1, &[1, 2, 3, 4, 5], 2000), 0);
    db.characters.get_mut(&1).unwrap()["party"] = Value::Null;
    assert_eq!(party_wine_pct(&db, 1, &[1, 5], 1999), 0);
}

#[test]
fn bestiary_records_only_real_public_species_and_card_doubles_until_exact_expiry() {
    let state = crate::state::test_support::state();
    let mut ch = json!({"effects":[{"id":"theBachYeu","until":2000}]});
    record_bestiary(&state, &mut ch, "huyetLang", 1999);
    assert_eq!(ch["bestiary"]["huyetLang"], 2);
    record_bestiary(&state, &mut ch, "huyetLang", 2000);
    assert_eq!(ch["bestiary"]["huyetLang"], 3);
    let after = ch.clone();
    record_bestiary(&state, &mut ch, "unknown", 1000);
    assert_eq!(ch, after);
    for (id, monster) in &state.monsters_catalog {
        if monster["boss"].is_object() && monster["base"].is_null() {
            record_bestiary(&state, &mut ch, id, 1000);
            assert_eq!(ch, after, "boss {id}");
        }
    }
    let restored: Value = serde_json::from_str(&serde_json::to_string(&ch).unwrap()).unwrap();
    assert_eq!(restored, ch);
}

#[test]
fn card_reward_families_affect_real_rewards_and_expire_at_boundary() {
    use crate::systems::item_buffs::RewardBonuses;
    let ch = json!({"effects":[{"id":"theTuLuyen","until":2000},
        {"id":"thePhucDuyen","ends":2000},{"id":"tuLinh","until":2000},
        {"id":"chieuTai","until":2000}]});
    let bonus = RewardBonuses::from_character(&ch, 1999).with_party_wine(25);
    assert_eq!(bonus.tu_vi_gain(100), 175);
    assert_eq!(bonus.linh_thach_gain(100, false), 150);
    assert_eq!(bonus.linh_thach_gain(100, true), 120);
    assert!((bonus.nongear_drop_chance(0.4, true) - 0.5).abs() < 1e-10);
    assert!((bonus.nongear_drop_chance(0.4, false) - 0.44).abs() < 1e-10);
    assert!((bonus.gear_drop_chance(0.4) - 0.44).abs() < 1e-10);
    let expired = RewardBonuses::from_character(&ch, 2000);
    assert_eq!(expired.tu_vi_gain(100), 100);
    assert_eq!(expired.linh_thach_gain(100, false), 100);
    assert_eq!(expired.gear_drop_chance(0.4), 0.4);
}
