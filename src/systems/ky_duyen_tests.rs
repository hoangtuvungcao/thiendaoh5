use super::*;

fn now() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-28T10:00:00+07:00")
        .unwrap()
        .timestamp_millis()
}
fn state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    let raw = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    raw["dailyTasks"] = json!({"task":{"key":"task","need":1,"points":100}});
    raw["liveopsEvents"] = json!([
        {"id":"kd-test","kind":"rank","count":"kdDraw","from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
        {"id":"spend-test","kind":"rank","count":"spend","from":"2000-01-01 00:00","to":"2099-12-31 23:59"}
    ]);
    state
}
fn character() -> Value {
    json!({"name":"Kỳ Duyên","realm":3,"layer":1,"sect":"thaiHu","appearance":{"gender":"nam"},
        "wallet":{"ngoc":10000,"khoa":10000},"linhThach":0,"inventory":[],"equipment":{},
        "cos":{"own":[],"on":{}},"sword":{"lv":1,"owned":[],"skins":[]},
        "welfare":{"kd":{"wish":"hongTuyen"}}})
}
fn qty(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|r| r["id"] == id)
        .map(|r| number(&r["qty"]))
        .sum()
}
fn run(state: &AppState, ch: &mut Value, command: &str, data: Value, roll: f64) -> Result<Value> {
    apply(state, ch, command, &data, now(), &mut || roll)
}

#[test]
fn public_defaults_and_all_catalog_rewards_resolve() {
    let state = state();
    let mut ch = character();
    ch["welfare"]["kd"] = json!({});
    assert_eq!(banner(&ch, now()).unwrap()["id"], "coThan");
    ch["appearance"]["gender"] = json!("nu");
    assert_eq!(banner(&ch, now()).unwrap()["id"], "ngheThuong");
    assert_eq!(
        banner(&ch, now() - 10 * 86_400_000).unwrap()["id"],
        "beNguyet"
    );
    ch.as_object_mut().unwrap().remove("sword");
    assert_eq!(banner(&ch, now()).unwrap()["id"], "hongTuyen");
    for b in cat()["banners"].as_array().unwrap() {
        for slot in ["outfit", "frame", "bg", "layer", "spirit", "mount"] {
            if let Ok(id) = slot_id(b, slot) {
                unlock(&state, &mut character(), id, slot == "mount").unwrap();
            }
        }
    }
    for pool in cat()["xamPools"]
        .as_object()
        .unwrap()
        .values()
        .chain(std::iter::once(&cat()["blind"]["pool"]))
    {
        for row in pool.as_array().unwrap() {
            if row["reward"].is_object() {
                grant(&state, &mut character(), &row["reward"]).unwrap();
            }
        }
    }
    for token in cat()["honTokens"].as_object().unwrap().values() {
        assert!(state.items_catalog.contains_key(token.as_str().unwrap()));
    }
    for b in cat()["banners"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|b| b["prem"].is_object())
    {
        assert!(cat()["titles"]
            .as_array()
            .unwrap()
            .iter()
            .any(|t| t["id"] == b["prem"]["title"]));
    }
}

fn almost_complete_set(b: &Value, missing: &str) -> Value {
    let mut ch = character();
    if let Some(gender) = b["gender"].as_str() {
        ch["appearance"]["gender"] = json!(gender);
    }
    ch["welfare"]["kd"]["wish"] = b["id"].clone();
    ch["welfare"]["kd"]["pts"] = json!(10_000);
    ch["cos"]["own"] = json!(["outfit", "frame", "bg", "layer", "spirit"]
        .into_iter()
        .filter(|slot| *slot != missing)
        .map(|slot| slot_id(b, slot).unwrap())
        .collect::<Vec<_>>());
    if missing != "mount" {
        ch["sword"]["owned"] = json!([slot_id(b, "mount").unwrap()]);
    }
    ch
}

#[test]
fn last_piece_from_draw_or_exchange_grants_every_public_premium_title_once() {
    let state = state();
    let sets: Vec<_> = cat()["banners"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|b| b["prem"].is_object())
        .collect();
    assert_eq!(sets.len(), 6, "include the Nov20 gender sets");
    for b in sets {
        let title = b["prem"]["title"].as_str().unwrap();
        let mut ch = almost_complete_set(b, "frame");
        ch["welfare"]["kd"]["pity"] = json!(99);
        run(&state, &mut ch, "kdDraw", json!({"kind":"xam","n":1}), 0.).unwrap();
        assert_eq!(ch["titles"]["own"], json!([title]));
        assert_eq!(ch["titles"]["on"], "");
        ch["titles"]["on"] = json!(title);
        run(&state, &mut ch, "kdPick", json!({"banner":b["id"]}), 0.).unwrap();
        assert_eq!(ch["titles"]["own"], json!([title]));
        assert_eq!(ch["titles"]["on"], title);

        let mut ch = almost_complete_set(b, "mount");
        run(
            &state,
            &mut ch,
            "kdSpark",
            json!({"id":b["prem"]["mount"]}),
            0.,
        )
        .unwrap();
        assert_eq!(ch["titles"]["own"], json!([title]));
    }
}

#[test]
fn title_requires_all_six_owned_pieces_correct_gender_and_release() {
    let state = state();
    let b = cat()["banners"]
        .as_array()
        .unwrap()
        .iter()
        .find(|b| b["id"] == "coThan")
        .unwrap();
    let mut ch = almost_complete_set(b, "mount");
    ch["sword"]["skins"] = json!([b["prem"]["mount"]]);
    run(
        &state,
        &mut ch,
        "kdHon",
        json!({"legend":"vuongLam","n":1}),
        0.,
    )
    .unwrap();
    assert!(
        ch["titles"].is_null(),
        "a skin alias does not own the sixth piece"
    );
    ch["sword"]["owned"] = json!([b["prem"]["mount"]]);
    ch["appearance"]["gender"] = json!("nu");
    run(
        &state,
        &mut ch,
        "kdHon",
        json!({"legend":"vuongLam","n":1}),
        0.,
    )
    .unwrap();
    assert!(ch["titles"].is_null());
    ch["appearance"]["gender"] = json!("nam");
    apply(
        &state,
        &mut ch,
        "kdHon",
        &json!({"legend":"vuongLam","n":1}),
        now() - 10 * 86_400_000,
        &mut || 0.,
    )
    .unwrap();
    assert!(ch["titles"].is_null());
    run(
        &state,
        &mut ch,
        "kdHon",
        json!({"legend":"vuongLam","n":1}),
        0.,
    )
    .unwrap();
    assert_eq!(ch["titles"]["own"], json!(["coThanGiangThe"]));
}

#[test]
fn nov20_sets_enforce_gender_release_and_authoritative_peak_prices() {
    let state = state();
    let mut ch = character();
    ch["welfare"]["kd"]["pts"] = json!(10_000);
    for (cmd, req, at) in [
        ("kdPick", json!({"banner":"ngheThuong"}), now()),
        ("kdSpark", json!({"id":"yNgheThuong"}), now()),
        (
            "kdPick",
            json!({"banner":"coThan"}),
            now() - 10 * 86_400_000,
        ),
        (
            "kdSpark",
            json!({"id":"coThanKimTruong"}),
            now() - 10 * 86_400_000,
        ),
    ] {
        let before = ch.clone();
        assert!(apply(&state, &mut ch, cmd, &req, at, &mut || 0.).is_err());
        assert_eq!(ch, before);
    }
    run(&state, &mut ch, "kdPick", json!({"banner":"coThan"}), 0.).unwrap();
    let receipt = run(&state, &mut ch, "kdDraw", json!({"kind":"xam","n":1}), 0.).unwrap();
    assert_eq!(receipt["got"][0]["id"], "yCoThan");
    run(
        &state,
        &mut ch,
        "kdSpark",
        json!({"id":"coThanKimTruong","price":1}),
        0.,
    )
    .unwrap();
    assert_eq!(ch["welfare"]["kd"]["pts"], 8801);
}

#[test]
fn persisted_dead_busy_and_trial_states_reject_all_mutations_before_rng_or_cost() {
    let state = state();
    for (field, value) in [
        ("hp", json!(0)),
        ("hp", json!(-1)),
        ("action", json!("dead")),
        ("action", json!("breakthrough")),
        ("action", json!("tribulation")),
        ("trial", json!(true)),
        ("trial", json!({})),
        ("trial", json!([])),
        ("trial", json!(1)),
        ("trial", json!("ongoing")),
    ] {
        for (command, req) in [
            ("kdDraw", json!({"kind":"xam","n":1})),
            ("kdPick", json!({"banner":"hongTuyen"})),
            ("kdSpark", json!({"id":"yHongTuyen"})),
            ("kdHon", json!({"legend":"vuongLam","n":1})),
            ("vtPick", json!({"sp":"conBang"})),
            ("vtSpark", json!({"sp":"huyenQuy"})),
            ("vtShop", json!({"id":"duong"})),
        ] {
            let mut ch = character();
            ch[field] = value.clone();
            let before = ch.clone();
            assert!(apply(&state, &mut ch, command, &req, now(), &mut || panic!(
                "invalid state drew RNG"
            ))
            .is_err());
            assert_eq!(ch, before);
        }
    }
}

#[test]
fn mixed_bound_tokens_use_exact_remainder_discount_and_paid_count() {
    let state = state();
    let mut ch = character();
    ch["inventory"] = json!([
        {"id":"vanThuHuong","qty":2}, {"id":"vanThuHuong","qty":5,"bound":true},
        {"id":"vanThuHuong","qty":100,"locked":true}
    ]);
    assert_eq!(
        charge_draw(&state, &mut ch, "thu", 10, false, now()).unwrap(),
        5
    );
    assert_eq!(ch["wallet"]["ngoc"], 9940);
    assert_eq!(qty(&ch, "vanThuHuong"), 100);
    assert_eq!(ch["welfare"]["ev"]["spend-test"]["n"], 60);
    assert_eq!(
        charge_draw(&state, &mut ch, "xam", 100, false, now()).unwrap(),
        100
    );
    assert_eq!(ch["wallet"]["ngoc"], 8140);
    assert_eq!(ch["wallet"]["khoa"], 10000);
    let before = ch.clone();
    ch["wallet"]["ngoc"] = json!(0);
    let poor = ch.clone();
    assert!(charge_draw(&state, &mut ch, "thu", 10, false, now()).is_err());
    assert_eq!(ch, poor);
    assert_eq!(before["inventory"], ch["inventory"]);
}

#[test]
fn xam_hundred_pity_targets_missing_small_piece_and_survives_batches() {
    let state = state();
    let mut ch = character();
    ch["welfare"]["kd"]["pity"] = json!(99);
    ch["cos"]["own"] = json!(["khungHongTuyen", "nenHongTuyen"]);
    let r = run(&state, &mut ch, "kdDraw", json!({"kind":"xam","n":1}), 0.).unwrap();
    assert_eq!(r["got"][0]["id"], "hqHongTuyen");
    assert_eq!(r["got"][0]["dup"], 0);
    assert_eq!(ch["welfare"]["kd"]["pity"], 0);
    assert_eq!(ch["welfare"]["kd"]["n"], 1);
    assert!(owns(&ch["cos"]["own"], "hqHongTuyen"));
    ch["welfare"]["kd"]["pity"] = json!(95);
    let r = run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"xam","n":10}),
        0.99,
    )
    .unwrap();
    assert_eq!(r["got"].as_array().unwrap().len(), 10);
    assert!(r["got"][4].get("id").is_some());
    assert_eq!(ch["welfare"]["kd"]["pity"], 5);
    assert_eq!(ch["welfare"]["ev"]["kd-test"]["n"], 11);
}

#[test]
fn new_unlocks_in_the_same_batch_convert_duplicates_into_exact_points() {
    let state = state();
    let mut ch = character();
    let r = run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"xam","n":100,"got":[{"id":"forged"}],"pity":0}),
        0.,
    )
    .unwrap();
    assert_eq!(r["got"][0]["id"], "yHongTuyen");
    assert_eq!(r["got"][0]["dup"], 0);
    assert_eq!(r["got"][1]["dup"], 60);
    assert_eq!(ch["welfare"]["kd"]["pts"], 6040);
    assert_eq!(ch["cos"]["own"], json!(["yHongTuyen"]));
    assert_eq!(ch["wallet"]["ngoc"], 8200);
    assert_eq!(ch["welfare"]["ev"]["kd-test"]["n"], 100);
}

#[test]
fn free_draws_require_server_daily_points_and_are_separate_per_game() {
    let state = state();
    let mut ch = character();
    let before = ch.clone();
    assert!(run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"xam","n":1,"free":true,"points":100}),
        0.99
    )
    .is_err());
    assert_eq!(ch, before);
    ch["welfare"]["act"] = json!({"day":day(now()),"n":{"task":1}});
    run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"xam","n":1,"free":true}),
        0.99,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 10000);
    assert_eq!(ch["welfare"]["kd"]["day"], day(now()));
    let before = ch.clone();
    assert!(run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"xam","n":1,"free":true}),
        0.99
    )
    .is_err());
    assert_eq!(ch, before);
    run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"thu","n":1,"free":true}),
        0.99,
    )
    .unwrap();
    assert_eq!(ch["welfare"]["kd"]["vt"]["day"], day(now()));
    assert_eq!(ch["wallet"]["ngoc"], 10000);
    let tomorrow = now() + 86_400_000;
    ch["welfare"]["act"]["day"] = json!(day(tomorrow));
    apply(
        &state,
        &mut ch,
        "kdDraw",
        &json!({"kind":"xam","n":1,"free":true}),
        tomorrow,
        &mut || 0.99,
    )
    .unwrap();
    assert_eq!(ch["welfare"]["kd"]["n"], 2);
}

#[test]
fn blind_wish_hidden_and_same_batch_duplicate_points_match_public_rules() {
    let state = state();
    let mut ch = character();
    run(&state, &mut ch, "kdPick", json!({"ride":"thanBut"}), 0.).unwrap();
    let r = run(
        &state,
        &mut ch,
        "kdDraw",
        json!({"kind":"tui","n":1}),
        0.0002,
    )
    .unwrap();
    assert_eq!(r["got"][0]["id"], "thanBut");
    assert_eq!(r["got"][0]["hidden"], false);
    assert!(owns(&ch["sword"]["owned"], "thanBut"));
    assert!(owns(&ch["sword"]["skins"], "thanBut"));
    let r = run(&state, &mut ch, "kdDraw", json!({"kind":"tui","n":10}), 0.).unwrap();
    assert_eq!(r["got"][0]["id"], "nhuY");
    assert_eq!(r["got"][1]["dup"], 40);
    assert_eq!(ch["welfare"]["kd"]["pts"], 371);
    assert_eq!(ch["welfare"]["kd"]["t"], 11);
    assert_eq!(ch["welfare"]["ev"]["kd-test"]["n"], 11);
}

#[test]
fn exchanges_check_catalog_release_ownership_prices_and_capacity() {
    let state = state();
    let mut ch = character();
    ch["welfare"]["kd"]["pts"] = json!(2000);
    run(
        &state,
        &mut ch,
        "kdSpark",
        json!({"id":"yHongTuyen","price":0}),
        0.,
    )
    .unwrap();
    assert_eq!(ch["welfare"]["kd"]["pts"], 1800);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "kdSpark", json!({"id":"yHongTuyen"}), 0.).is_err());
    assert_eq!(ch, before);
    run(&state, &mut ch, "kdSpark", json!({"id":"beNguyetCau"}), 0.).unwrap();
    assert_eq!(ch["welfare"]["kd"]["pts"], 1000);
    run(
        &state,
        &mut ch,
        "kdHon",
        json!({"legend":"vuongLam","n":20}),
        0.,
    )
    .unwrap();
    assert_eq!(qty(&ch, "honAnVuongLam"), 20);
    assert_eq!(ch["welfare"]["kd"]["pts"], 960);
    assert!(ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .all(|v| v["bound"] == true));
    let old = chrono::DateTime::parse_from_rfc3339("2026-10-29T12:00:00+07:00")
        .unwrap()
        .timestamp_millis();
    let before = ch.clone();
    assert!(apply(
        &state,
        &mut ch,
        "kdSpark",
        &json!({"id":"yTuTinh"}),
        old,
        &mut || 0.
    )
    .is_err());
    assert_eq!(ch, before);
}

#[test]
fn malformed_locked_full_bag_and_sword_gates_leave_everything_unchanged() {
    let state = state();
    let mut ch = character();
    for req in [
        json!({"kind":"xam","n":0}),
        json!({"kind":"xam","n":11}),
        json!({"kind":"xam","n":1.5}),
        json!({"kind":"xam","n":1,"free":"false"}),
        json!({"kind":"tui","n":10,"free":true}),
        json!({"kind":"forged","n":1}),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, "kdDraw", req, 0.99).is_err());
        assert_eq!(ch, before);
    }
    for (cmd, req) in [
        ("kdPick", json!({"banner":"forged"})),
        ("kdPick", json!({"ride":"nhuY"})),
        ("kdHon", json!({"legend":"vuongLam","n":-1})),
        ("kdSpark", json!({"id":"forged"})),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, cmd, req, 0.).is_err());
        assert_eq!(ch, before);
    }
    ch["inventory"] = json!((0..64)
        .map(|i| json!({"id":"wp_thaiHu_1","uid":format!("full-{i}"),"qty":1}))
        .collect::<Vec<_>>());
    let before = ch.clone();
    assert!(run(&state, &mut ch, "kdDraw", json!({"kind":"xam","n":1}), 0.99).is_err());
    assert_eq!(ch, before);
    ch["inventory"] = json!([{"id":"kyDuyenThiem","qty":1,"locked":true}]);
    ch["wallet"]["ngoc"] = json!(0);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "kdDraw", json!({"kind":"xam","n":1}), 0.).is_err());
    assert_eq!(ch, before);
    ch.as_object_mut().unwrap().remove("sword");
    let before = ch.clone();
    assert!(run(&state, &mut ch, "kdDraw", json!({"kind":"tui","n":1}), 0.).is_err());
    assert_eq!(ch, before);
}

#[tokio::test]
async fn durable_handler_withholds_every_receipt_on_failed_save_then_retry_survives_reopen() {
    let state = state();
    state.db.write().await.characters.insert(1, character());
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let disk = tokio::fs::read(&path).await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    let (tx, mut rx) = mpsc::unbounded_channel();
    handle_message(&state, 1, &tx, "kdDraw", &json!({"kind":"xam","n":10})).await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), disk);
    while let Ok(p) = rx.try_recv() {
        let p: Value = serde_json::from_str(&p).unwrap();
        assert!(!["me", "wallet", "kd"].contains(&p["type"].as_str().unwrap_or("")));
    }
    tokio::fs::remove_dir(obstruction).await.unwrap();
    handle_message(&state, 1, &tx, "kdDraw", &json!({"kind":"xam","n":10})).await;
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["welfare"]["kd"]["n"], 10);
    assert_eq!(saved["wallet"]["ngoc"], 9820);
    let mut types = Vec::new();
    while let Ok(p) = rx.try_recv() {
        let p: Value = serde_json::from_str(&p).unwrap();
        types.push(p["type"].as_str().unwrap().to_owned());
        if p["type"] == "me" {
            assert_eq!(p["data"], saved, "publish the final canonical snapshot");
        }
        if p["type"] == "kd" {
            assert_eq!(p["data"]["got"].as_array().unwrap().len(), 10);
        }
    }
    assert_eq!(types, vec!["wallet", "me", "kd"]);
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(restored.db.read().await.characters[&1], saved);
}

#[tokio::test]
async fn final_set_piece_and_title_commit_together_and_survive_reopen() {
    let state = state();
    let b = cat()["banners"]
        .as_array()
        .unwrap()
        .iter()
        .find(|b| b["id"] == "coThan")
        .unwrap();
    let ch = almost_complete_set(b, "mount");
    state.db.write().await.characters.insert(1, ch.clone());
    state.save_db().await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    let req = json!({"id":"coThanKimTruong"});
    let (tx, mut rx) = mpsc::unbounded_channel();
    handle_message(&state, 1, &tx, "kdSpark", &req).await;
    assert_eq!(state.db.read().await.characters[&1], ch);
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert!(!["me", "wallet"].contains(&packet["type"].as_str().unwrap_or("")));
    }
    tokio::fs::remove_dir(obstruction).await.unwrap();
    handle_message(&state, 1, &tx, "kdSpark", &req).await;
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["titles"]["own"], json!(["coThanGiangThe"]));
    assert!(owns(&saved["sword"]["owned"], "coThanKimTruong"));
    assert_eq!(saved["welfare"]["kd"]["pts"], 8800);
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(restored.db.read().await.characters[&1], saved);
}

#[tokio::test]
async fn local_feed_reports_only_persisted_server_draws_and_is_read_only() {
    let state = state();
    let mut ch = character();
    run(&state, &mut ch, "kdDraw", json!({"kind":"xam","n":1}), 0.).unwrap();
    ch["trial"] = json!(true);
    ch["hp"] = json!(0);
    state.db.write().await.characters.insert(1, ch.clone());
    state.save_db().await.unwrap();
    let (tx, mut rx) = mpsc::unbounded_channel();
    handle_message(&state, 1, &tx, "kdFeed", &json!({"rows":[{"id":"forged"}]})).await;
    let p: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
    assert_eq!(p["type"], "kdFeed");
    assert_eq!(p["data"]["rows"][0]["id"], "yHongTuyen");
    assert_eq!(state.db.read().await.characters[&1], ch);
}
