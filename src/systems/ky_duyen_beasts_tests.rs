use super::*;
use std::sync::Arc;

fn state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    let mechanics = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    mechanics["liveopsEvents"] = json!([
        {"id":"beastDraw","kind":"task","count":"thuDraw",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"}
    ]);
    state
}

fn character() -> Value {
    json!({"realm":9,"layer":1,"sect":"thaiHu","appearance":{"gender":"nam"},
        "inventory":[],"equipment":{},"linhThach":0,"bagExtra":0,
        "wallet":{"ngoc":100000,"khoa":0,"phieu":0,"topupVnd":0},
        "pets":{"list":[],"skins":[],"book":[]}})
}

fn now() -> i64 {
    1_795_843_800_000 // 2026-11-28 12:30 UTC+7.
}

fn count(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == id)
        .map(|item| item["qty"].as_i64().unwrap_or(1))
        .sum()
}

fn completed_activity(state: &AppState, ch: &mut Value, now: i64) {
    let tasks = state.mechanics_raw["dailyTasks"].as_object().unwrap();
    let mut counts = serde_json::Map::new();
    for task in tasks.values() {
        counts.insert(task["key"].as_str().unwrap().into(), task["need"].clone());
    }
    ch["welfare"] = json!({"act":{"day":super::super::day(now),"n":counts,"got":0}});
}

#[test]
fn paid_and_bound_token_draws_use_their_actual_reward_pools_and_points() {
    let state = state();
    let mut ch = character();
    ch["inventory"] = json!([
        {"id":"vanThuHuong","qty":2,"uid":"unbound-token","bound":false},
        {"id":"vanThuHuong","qty":3,"uid":"bound-token","bound":true}
    ]);
    let receipt = apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"thu","n":10,"cost":0,"paid":10}),
        now(),
        &mut || 0.5,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 99900);
    assert_eq!(count(&ch, "vanThuHuong"), 0);
    assert_eq!(ch["welfare"]["kd"]["vt"]["n"], 10);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 10);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 7);
    assert_eq!(ch["welfare"]["ev"]["beastDraw"]["n"], 10);
    assert_eq!(count(&ch, "duongThuDan"), 30);
    assert_eq!(count(&ch, "linhThuTinh"), 14);
    assert_eq!(receipt["kind"], "thu");
    let got = receipt["got"].as_array().unwrap();
    assert_eq!(got.len(), 10);
    assert!(got[..3]
        .iter()
        .all(|got| got["reward"]["items"][0]["id"] == "duongThuDan"));
    assert!(got[3..]
        .iter()
        .all(|got| got["reward"]["items"][0]["id"] == "linhThuTinh"));
    let log = ch["welfare"]["kd"]["vt"]["log"].as_array().unwrap();
    assert!(log[..7].iter().all(|row| row[0] == now() && row[2] == 1));
    assert!(log[7..].iter().all(|row| row[2] == 0));
}

#[test]
fn hundred_draws_use_discount_keep_thirty_logs_and_record_actual_draw_progress() {
    let state = state();
    let mut ch = character();
    let receipt = apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"thu","n":100}),
        now(),
        &mut || 0.99,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 98200);
    assert_eq!(receipt["got"].as_array().unwrap().len(), 100);
    assert_eq!(ch["welfare"]["kd"]["vt"]["n"], 100);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 100);
    assert_eq!(
        ch["welfare"]["kd"]["vt"]["log"].as_array().unwrap().len(),
        30
    );
    assert_eq!(ch["welfare"]["ev"]["beastDraw"]["n"], 100);
    assert_eq!(count(&ch, "noan_tyHuu"), 5);
}

#[test]
fn focused_than_pity_has_priority_over_di_pity_then_di_pity_uses_another_roll() {
    let state = state();
    let mut ch = character();
    apply(
        &state,
        &mut ch,
        "vtPick",
        &json!({"sp":"chucLong","pts":999999}),
        now(),
        &mut || panic!("pick never rolls"),
    )
    .unwrap();
    ch["welfare"]["kd"]["vt"]["pity"] = json!(199);
    ch["welfare"]["kd"]["vt"]["pityDi"] = json!(19);
    let than = apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"thu","n":1}),
        now(),
        &mut || 0.99,
    )
    .unwrap();
    assert_eq!(
        than["got"][0],
        json!({"sp":"chucLong","tier":"than","dup":0,"pity":true})
    );
    assert_eq!(count(&ch, "noan_chucLong"), 1);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pity"], 0);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pityDi"], 20);
    assert_eq!(ch["welfare"]["kd"]["vt"]["got"], json!(["chucLong"]));
    let mut rolls = [0.99, 0.25].into_iter();
    let di = apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"thu","n":1}),
        now(),
        &mut || rolls.next().unwrap(),
    )
    .unwrap();
    assert_eq!(
        di["got"][0],
        json!({"sp":"quyNguu","tier":"di","dup":0,"pity":true})
    );
    assert_eq!(ch["welfare"]["kd"]["vt"]["pity"], 1);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pityDi"], 0);
    assert_eq!(ch["welfare"]["kd"]["vt"]["got"], json!(["chucLong"]));
}

#[test]
fn maxed_species_convert_duplicates_but_unhatched_duplicates_still_grant_eggs() {
    let state = state();
    for star in [4, 5] {
        let mut ch = character();
        ch["pets"]["list"] = json!([{"sp":"conBang","star":star}]);
        let receipt = apply(
            &state,
            &mut ch,
            "kdDraw",
            &json!({"kind":"thu","n":10}),
            now(),
            &mut || 0.0,
        )
        .unwrap();
        assert_eq!(ch["wallet"]["ngoc"], 99820);
        let duplicate = if star == 5 { 40 } else { 0 };
        assert!(receipt["got"]
            .as_array()
            .unwrap()
            .iter()
            .all(|got| got["dup"] == duplicate));
        assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 10 * (duplicate + 1));
        assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 10 * (duplicate + 1));
        assert_eq!(count(&ch, "noan_conBang"), if star == 5 { 0 } else { 10 });
        assert_eq!(ch["welfare"]["kd"]["vt"]["got"], json!(["conBang"]));
    }
    let mut ch = character();
    ch["pets"]["book"] = json!(["conBang"]);
    apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"thu","n":1}),
        now(),
        &mut || 0.0,
    )
    .unwrap();
    assert!(ch["welfare"]["kd"]["vt"]["got"].is_null());

    let mut ch = character();
    ch["pets"]["list"] = json!([{"sp":"conBang","star":5}]);
    ch["inventory"] = json!([{"id":"vanThuHuong","qty":10,"uid":"bound","bound":true}]);
    apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"thu","n":10}),
        now(),
        &mut || 0.0,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 100000);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 410);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 0);
}

#[test]
fn free_activity_draw_has_daily_limit_no_paid_points_and_counts_for_liveops() {
    let state = state();
    let mut ch = character();
    completed_activity(&state, &mut ch, now());
    let req = json!({"kind":"thu","n":1,"free":true});
    apply(&state, &mut ch, "kdDraw", &req, now(), &mut || 0.5).unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 100000);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 1);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 0);
    assert_eq!(ch["welfare"]["ev"]["beastDraw"]["n"], 1);
    let before = ch.clone();
    assert!(apply(&state, &mut ch, "kdDraw", &req, now(), &mut || 0.5).is_err());
    assert_eq!(ch, before);

    let tomorrow = now() + 86_400_000;
    ch["welfare"]["act"]["day"] = json!(super::super::day(tomorrow));
    apply(&state, &mut ch, "kdDraw", &req, tomorrow, &mut || 0.5).unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 100000);
    assert_eq!(ch["welfare"]["kd"]["vt"]["n"], 2);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 2);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 0);
    assert_eq!(
        ch["welfare"]["kd"]["vt"]["day"],
        super::super::day(tomorrow)
    );
}

#[test]
fn spark_costs_and_weekly_than_cap_are_authoritative_and_preserve_paid_subset() {
    let state = state();
    let mut ch = character();
    ch["welfare"] = json!({"kd":{"vt":{"pts":4000,"paid":3900}}});
    for n in 1..=3 {
        apply(
            &state,
            &mut ch,
            "vtSpark",
            &json!({"sp":"conBang","cost":0,"n":100}),
            now(),
            &mut || panic!("spark never rolls"),
        )
        .unwrap();
        assert_eq!(count(&ch, "noan_conBang"), n);
        assert_eq!(
            ch["welfare"]["kd"]["vt"]["than"],
            json!({"w":week(now()),"n":n})
        );
        assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 4000 - n * 1000);
        assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 4000 - n * 1000);
    }
    let before = ch.clone();
    assert!(apply(
        &state,
        &mut ch,
        "vtSpark",
        &json!({"sp":"conBang"}),
        now(),
        &mut || 0.0
    )
    .is_err());
    assert_eq!(ch, before);
    apply(
        &state,
        &mut ch,
        "vtSpark",
        &json!({"sp":"conBang"}),
        now() + 7 * 86_400_000,
        &mut || 0.0,
    )
    .unwrap();
    assert_eq!(ch["welfare"]["kd"]["vt"]["than"]["n"], 1);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 0);

    let mut ch = character();
    ch["welfare"] = json!({"kd":{"vt":{"pts":50,"paid":30}}});
    apply(
        &state,
        &mut ch,
        "vtSpark",
        &json!({"sp":"huyenQuy"}),
        now(),
        &mut || 0.0,
    )
    .unwrap();
    assert_eq!(count(&ch, "noan_huyenQuy"), 1);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 0);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 0);
}

#[test]
fn vt_shop_enforces_paid_points_and_skin_ownership_without_trusting_request_rewards() {
    let state = state();
    let mut ch = character();
    ch["welfare"] = json!({"kd":{"vt":{"pts":3000,"paid":10}}});
    let before = ch.clone();
    assert!(apply(
        &state,
        &mut ch,
        "vtShop",
        &json!({"id":"than","paid":false,"pts":0}),
        now(),
        &mut || 0.0
    )
    .is_err());
    assert_eq!(ch, before);
    apply(
        &state,
        &mut ch,
        "vtShop",
        &json!({"id":"skinVuMonLongNu","give":{"ngoc":999999}}),
        now(),
        &mut || 0.0,
    )
    .unwrap();
    assert_eq!(count(&ch, "huyenHinh_vuMonLongNu"), 1);
    assert_eq!(ch["wallet"]["ngoc"], 100000);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 800);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 10);
    let before = ch.clone();
    assert!(apply(
        &state,
        &mut ch,
        "vtShop",
        &json!({"id":"skinVuMonLongNu"}),
        now(),
        &mut || 0.0
    )
    .is_err());
    assert_eq!(ch, before);
    ch["inventory"] = json!([]);
    ch["pets"]["skins"] = json!(["vuMonLongNu"]);
    ch["welfare"]["kd"]["vt"]["pts"] = json!(3000);
    let before = ch.clone();
    assert!(apply(
        &state,
        &mut ch,
        "vtShop",
        &json!({"id":"skinVuMonLongNu"}),
        now(),
        &mut || 0.0
    )
    .is_err());
    assert_eq!(ch, before);

    let mut ch = character();
    ch["welfare"] = json!({"kd":{"vt":{"pts":160,"paid":150}}});
    apply(
        &state,
        &mut ch,
        "vtShop",
        &json!({"id":"than"}),
        now(),
        &mut || 0.0,
    )
    .unwrap();
    assert_eq!(count(&ch, "thanThuTinh"), 1);
    assert_eq!(ch["welfare"]["kd"]["vt"]["pts"], 20);
    assert_eq!(ch["welfare"]["kd"]["vt"]["paid"], 10);
}

#[test]
fn malformed_requests_rng_overflow_insufficient_money_and_full_bag_are_atomic() {
    let state = state();
    let mut cases = Vec::new();
    for req in [
        json!({"kind":"thu","n":0}),
        json!({"kind":"thu","n":1.5}),
        json!({"kind":"thu","n":"10"}),
        json!({"kind":"thu","n":1,"free":"yes"}),
        json!({"kind":"thu","n":10,"free":true}),
    ] {
        cases.push((character(), "kdDraw", req, 0.5));
    }
    cases.push((character(), "vtPick", json!({"sp":"huyenQuy"}), 0.5));
    cases.push((character(), "vtSpark", json!({"sp":"does-not-exist"}), 0.5));
    cases.push((character(), "vtShop", json!({"id":"does-not-exist"}), 0.5));
    cases.push((character(), "kdDraw", json!({"kind":"thu","n":1}), f64::NAN));
    cases.push((character(), "kdDraw", json!({"kind":"thu","n":1}), 1.0));
    let mut poor = character();
    poor["wallet"]["ngoc"] = json!(19);
    cases.push((poor, "kdDraw", json!({"kind":"thu","n":1}), 0.5));
    let mut full = character();
    full["inventory"] = json!((0..64)
        .map(|n| json!({"id":"wp_thaiHu_1","qty":1,"uid":format!("full-{n}")}))
        .collect::<Vec<_>>());
    cases.push((full, "kdDraw", json!({"kind":"thu","n":1}), 0.5));
    let mut overflow = character();
    overflow["welfare"] = json!({"kd":{"vt":{"pts":SAFE}}});
    cases.push((overflow, "kdDraw", json!({"kind":"thu","n":1}), 0.5));
    let mut malformed = character();
    malformed["welfare"] = json!({"kd":{"vt":{"paid":"1"}}});
    cases.push((malformed, "kdDraw", json!({"kind":"thu","n":1}), 0.5));
    let mut maxed = character();
    maxed["pets"]["list"] = json!([{"sp":"conBang","star":5}]);
    maxed["welfare"] = json!({"kd":{"vt":{"pts":2000,"paid":2000}}});
    cases.push((maxed, "vtSpark", json!({"sp":"conBang"}), 0.5));
    for (original, msg, request, roll) in cases {
        let mut ch = original.clone();
        assert!(
            apply(&state, &mut ch, msg, &request, now(), &mut || roll).is_err(),
            "{msg} {request}"
        );
        assert_eq!(ch, original, "{msg} {request}");
    }
}
