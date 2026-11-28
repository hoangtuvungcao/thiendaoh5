use super::*;

const NOW: i64 = 1_800_000_000_000;

fn character() -> Value {
    json!({
        "name":"Identity", "hp":250, "realm":3, "layer":2, "sect":"thaiHu",
        "appearance":{"gender":"nam","hair":3,"hairColor":4,"skin":2,"extra":"keep"},
        "titles":{"on":"","own":[]}, "avatar":{"on":"","own":[]},
        "cos":{"on":{},"own":[],"star":{}},
        "inventory":[{"id":"keep","uid":"bag","qty":17}],
        "attrs":{"canCot":9},"skills":{"thuong":3},"tuVi":12345
    })
}

fn token(title: &str, days: Option<i64>) -> Value {
    let mut item = json!({"id":"token","kind":"consumable","use":{"title":title}});
    if let Some(days) = days {
        item["use"]["titleDays"] = json!(days);
    }
    item
}

fn gender_item() -> Value {
    json!({"id":"amDuongDan","kind":"consumable"})
}

fn mechanics() -> Value {
    crate::catalog::document("tkl_full_mechanics").clone()
}

#[test]
fn all_103_public_title_tokens_use_their_own_metadata() {
    let items = &crate::catalog::document("tkl_full_items")["items"];
    let rows: Vec<&Value> = match items {
        Value::Array(rows) => rows.iter().collect(),
        Value::Object(rows) => rows.values().collect(),
        _ => panic!("public item catalog is missing"),
    };
    let rows: Vec<_> = rows
        .into_iter()
        .filter(|item| item["use"]["title"].is_string())
        .collect();
    assert_eq!(rows.len(), 103);
    let mut timed = 0;
    for item in rows {
        let mut ch = character();
        let id = item["use"]["title"].as_str().unwrap();
        let outcome = apply(&mut ch, item, &json!({}), 1, NOW).unwrap().unwrap();
        assert_eq!(
            outcome,
            Outcome {
                consumed: 1,
                identity_changed: true
            }
        );
        assert_eq!(ch["titles"]["own"], json!([id]), "{}", item["id"]);
        assert_eq!(active_title(&ch, NOW), id);
        if let Some(days) = item["use"]["titleDays"].as_i64() {
            timed += 1;
            assert_eq!(ch["titles"]["exp"][id], NOW + days * DAY);
            assert!(!owns_title(&ch, id, NOW + days * DAY));
        } else {
            assert!(ch["titles"]["exp"][id].is_null());
            assert!(owns_title(&ch, id, MAX_SAFE_INTEGER));
        }
    }
    assert_eq!(timed, 9);
}

#[test]
fn timed_title_extends_from_deadline_and_preserves_another_selection() {
    let mut ch = character();
    ch["titles"] = json!({"on":"other","own":["other","timed"],"exp":{"timed":NOW+DAY}});
    let outcome = apply(&mut ch, &token("timed", Some(30)), &json!({}), 3, NOW)
        .unwrap()
        .unwrap();
    assert_eq!(outcome.consumed, 3);
    assert_eq!(ch["titles"]["exp"]["timed"], NOW + 91 * DAY);
    assert_eq!(ch["titles"]["own"], json!(["other", "timed"]));
    assert_eq!(active_title(&ch, NOW), "other");
}

#[test]
fn expired_title_restarts_from_now_and_expiry_clears_active_ownership() {
    let mut ch = character();
    ch["titles"] = json!({"on":"timed","own":["timed","permanent"],"exp":{"timed":NOW-1}});
    apply(&mut ch, &token("timed", Some(30)), &json!({}), 1, NOW).unwrap();
    assert_eq!(ch["titles"]["exp"]["timed"], NOW + 30 * DAY);
    assert!(owns_title(&ch, "timed", NOW + 30 * DAY - 1));
    assert!(expire_titles(&mut ch, NOW + 30 * DAY));
    assert_eq!(ch["titles"]["own"], json!(["permanent"]));
    assert_eq!(ch["titles"]["on"], "");
    assert!(ch["titles"]["exp"]["timed"].is_null());
    assert!(!expire_titles(&mut ch, NOW + 30 * DAY));
    assert!(owns_title(&ch, "permanent", MAX_SAFE_INTEGER));
}

#[test]
fn permanent_is_protected_and_timed_can_upgrade_without_losing_other_titles() {
    let mut ch = character();
    ch["titles"] = json!({"on":"same","own":["same","other"],"exp":{"other":NOW+DAY}});
    let before = ch.clone();
    for item in [token("same", None), token("same", Some(30))] {
        assert!(apply(&mut ch, &item, &json!({}), 2, NOW).is_err());
        assert_eq!(ch, before);
    }
    ch["titles"]["exp"]["same"] = json!(NOW + DAY);
    let out = apply(&mut ch, &token("same", None), &json!({}), 999, NOW)
        .unwrap()
        .unwrap();
    assert_eq!(out.consumed, 1);
    assert!(ch["titles"]["exp"]["same"].is_null());
    assert_eq!(ch["titles"]["exp"]["other"], NOW + DAY);
    assert_eq!(active_title(&ch, MAX_SAFE_INTEGER), "same");
}

#[test]
fn overflow_invalid_duration_and_invalid_count_are_atomic() {
    for (item, n, now) in [
        (token("title", Some(i64::MAX)), 999, NOW),
        (token("title", Some(0)), 1, NOW),
        (token("title", Some(-1)), 1, NOW),
        (token("title", Some(30)), 1, MAX_SAFE_INTEGER),
        (token("title", None), 0, NOW),
        (token("title", None), 1000, NOW),
    ] {
        let mut ch = character();
        let before = ch.clone();
        assert!(apply(&mut ch, &item, &json!({}), n, now).is_err());
        assert_eq!(ch, before);
    }
}

#[test]
fn expiry_does_not_create_permanence_from_corrupt_timed_metadata() {
    let mut ch = character();
    ch["titles"] =
        json!({"on":"corrupt","own":["corrupt","forever"],"exp":{"corrupt":"bad","forever":0}});
    assert!(!owns_title(&ch, "corrupt", NOW));
    assert!(owns_title(&ch, "forever", NOW));
    assert!(expire_titles(&mut ch, NOW));
    assert_eq!(ch["titles"]["own"], json!(["forever"]));
    assert_eq!(ch["titles"]["on"], "");
}

#[test]
fn gender_swap_maps_both_stories_preserves_stars_and_all_unrelated_progress() {
    let mut ch = character();
    ch["cos"] = json!({"on":{"outfit":"yVuongLam","back":"hqCoThan"},"own":["yVuongLam","yTieuPham","hqCoThan","other"],"star":{"yVuongLam":8,"yTieuPham":3,"other":4},"fxOff":true});
    let before = ch.clone();
    let out = apply(&mut ch, &gender_item(), &mechanics(), 999, NOW)
        .unwrap()
        .unwrap();
    assert_eq!(out.consumed, 1);
    assert_eq!(ch["appearance"]["gender"], "nu");
    assert_eq!(ch["cos"]["on"]["outfit"], "yLyMoUyen");
    assert!(owned(&ch["cos"]["own"], "yLyMoUyen"));
    assert!(owned(&ch["cos"]["own"], "yTuyetKy"));
    assert!(!owned(&ch["cos"]["own"], "yVuongLam"));
    assert_eq!(ch["cos"]["star"]["yLyMoUyen"], 8);
    assert_eq!(ch["cos"]["star"]["yTuyetKy"], 3);
    assert!(ch["cos"]["star"]["yVuongLam"].is_null());
    for key in ["hair", "hairColor", "skin", "extra"] {
        assert_eq!(ch["appearance"][key], before["appearance"][key]);
    }
    for key in [
        "skills",
        "attrs",
        "tuVi",
        "realm",
        "layer",
        "sect",
        "inventory",
        "titles",
        "avatar",
    ] {
        assert_eq!(ch[key], before[key]);
    }
    assert_eq!(ch["cos"]["fxOff"], true);
    assert_eq!(ch["cos"]["on"]["back"], "hqCoThan");
    assert_eq!(ch["cos"]["star"]["other"], 4);
    assert_eq!(visible_cosmetic(&ch, &mechanics(), "back", NOW), "");
    apply(&mut ch, &gender_item(), &mechanics(), 1, NOW).unwrap();
    assert_eq!(ch["appearance"], before["appearance"]);
    assert_eq!(ch["cos"]["on"]["outfit"], "yVuongLam");
    assert_eq!(ch["cos"]["star"]["yVuongLam"], 8);
    assert_eq!(ch["cos"]["star"]["yTieuPham"], 3);
    assert_eq!(visible_cosmetic(&ch, &mechanics(), "back", NOW), "hqCoThan");
}

#[test]
fn both_owned_counterparts_swap_levels_without_duplicate_entitlements_or_stars() {
    for (male_stars, female_stars) in [(9, 2), (2, 9), (0, 0)] {
        let mut ch = character();
        ch["cos"] = json!({"on":{"outfit":"yVuongLam"},"own":["yVuongLam","yLyMoUyen"],"star":{"yVuongLam":male_stars,"yLyMoUyen":female_stars}});
        apply(&mut ch, &gender_item(), &mechanics(), 1, NOW).unwrap();
        assert_eq!(ch["cos"]["own"].as_array().unwrap().len(), 2);
        assert!(owned(&ch["cos"]["own"], "yVuongLam"));
        assert!(owned(&ch["cos"]["own"], "yLyMoUyen"));
        assert_eq!(
            stars(&ch, "yLyMoUyen").unwrap(),
            male_stars.max(female_stars)
        );
        assert_eq!(
            stars(&ch, "yVuongLam").unwrap() + stars(&ch, "yLyMoUyen").unwrap(),
            male_stars + female_stars
        );
    }
}

#[test]
fn incompatible_portrait_is_hidden_and_restored_without_deleting_ownership() {
    let mut ch = character();
    ch["avatar"] = json!({"on":"nam_thanhVan","own":["nam_thanhVan","nu_thanhVan","legacy"]});
    let before = ch["avatar"].clone();
    assert_eq!(visible_avatar(&ch, &mechanics(), NOW), "nam_thanhVan");
    apply(&mut ch, &gender_item(), &mechanics(), 1, NOW).unwrap();
    assert_eq!(ch["avatar"], before);
    assert_eq!(visible_avatar(&ch, &mechanics(), NOW), "");
    apply(&mut ch, &gender_item(), &mechanics(), 1, NOW).unwrap();
    assert_eq!(ch["avatar"], before);
    assert_eq!(visible_avatar(&ch, &mechanics(), NOW), "nam_thanhVan");
}

#[test]
fn title_unlocked_portrait_respects_real_expiry_even_before_cleanup() {
    let mut ch = character();
    ch["titles"] = json!({"on":"boss100","own":["boss100"],"exp":{"boss100":NOW+1}});
    ch["avatar"]["on"] = json!("nam_hoTuong");
    assert_eq!(visible_avatar(&ch, &mechanics(), NOW), "nam_hoTuong");
    assert_eq!(visible_avatar(&ch, &mechanics(), NOW + 1), "");
}

#[test]
fn gender_preconditions_and_catalog_failures_leave_the_whole_character_unchanged() {
    let base = character();
    let mut invalid = Vec::new();
    let mut ch = base.clone();
    ch["appearance"].as_object_mut().unwrap().remove("gender");
    invalid.push(ch);
    let mut ch = base.clone();
    ch["appearance"]["gender"] = json!("unknown");
    invalid.push(ch);
    let mut ch = base.clone();
    ch["hp"] = json!(0);
    invalid.push(ch);
    for action in ["dead", "breakthrough", "tribulation"] {
        let mut ch = base.clone();
        ch["action"] = json!(action);
        invalid.push(ch);
    }
    for key in ["trial", "_sectTrial", "svActivity"] {
        let mut ch = base.clone();
        ch[key] = json!({"run":"active"});
        invalid.push(ch);
    }
    let mut ch = base.clone();
    ch["arena"] = json!({"_battle":{"id":"active"}});
    invalid.push(ch);
    let mut ch = base.clone();
    ch["cos"]["own"] = json!(["yVuongLam"]);
    ch["cos"]["star"]["yVuongLam"] = json!(-1);
    invalid.push(ch);
    for mut ch in invalid {
        let before = ch.clone();
        assert!(apply(&mut ch, &gender_item(), &mechanics(), 1, NOW).is_err());
        assert_eq!(ch, before);
    }
    let mut ch = base;
    ch["cos"]["own"] = json!(["yVuongLam"]);
    let before = ch.clone();
    assert!(apply(&mut ch, &gender_item(), &json!({"cosmetics":[]}), 1, NOW).is_err());
    assert_eq!(ch, before);
}

#[test]
fn unrelated_item_is_unhandled_without_even_normalizing_character() {
    let mut ch = json!({"unusual":"preserve"});
    let before = ch.clone();
    assert_eq!(
        apply(&mut ch, &json!({"id":"other"}), &json!({}), 0, -1).unwrap(),
        None
    );
    assert_eq!(ch, before);
}
