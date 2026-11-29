use super::*;

const NOW: i64 = 1_795_946_400_000;

fn character() -> Value {
    json!({"id":"r-1","name":"Tournament","realm":6,"layer":1,"sect":"thaiHu","gender":"nu",
        "titles":{"own":["dao10"],"on":"dao10"},"mail":[],"inventory":[{"id":"hoiKhiDan","qty":999}]})
}

#[test]
fn tournament_activity_drops_match_public_for_all_levels_finishes_and_rng_draws() {
    let script = r#"const m=await import('./web/src/game/data/activityDrops.js');const rows=[];for(let lv=0;lv<=250;lv++)for(const kills of [0,.5,650,750,800,850,900,2025])for(const start of [0,1,2,3]){const rolls=[0,.18,.49999999999999994,.9999999999999999];let draws=0;const result=m.f('thiDau',lv,kills,()=>rolls[(start+draws++)%4],undefined,0);rows.push([lv,kills,start,result,draws]);}console.log(JSON.stringify(rows));"#;
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node Thi Đấu reward contract");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(rows.as_array().unwrap().len(), 8_032);
    for row in rows.as_array().unwrap() {
        let start = row[2].as_u64().unwrap() as usize;
        let rolls = [0., 0.18, 0.49999999999999994, 0.9999999999999999];
        let mut draws = 0;
        let got = activity_rewards::items(
            "thiDau",
            row[0].as_i64().unwrap(),
            row[1].as_f64().unwrap(),
            None,
            || {
                let roll = rolls[(start + draws) % 4];
                draws += 1;
                roll
            },
        )
        .unwrap();
        assert_eq!(got, *row[3].as_array().unwrap(), "{}", row);
        assert_eq!(draws, row[4].as_u64().unwrap() as usize, "{}", row);
    }
}

#[test]
fn tournament_mail_and_timed_titles_are_atomic_and_idempotent_after_mail_deletion() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    let original_bag = ch["inventory"].clone();
    let result = json!({"pages":75,"finish":"champ"});
    grant(
        &state,
        &mut ch,
        "2026-11-29",
        NOW,
        NOW + 3 * DAY,
        &result,
        Some("dst_thaiHu"),
    )
    .unwrap();
    assert_eq!(ch["inventory"], original_bag);
    assert_eq!(ch["mail"].as_array().unwrap().len(), 1);
    assert_eq!(
        ch["mail"][0]["items"][0],
        json!({"id":"matTichTrang","qty":75})
    );
    assert_eq!(ch["titles"]["on"], "dao10");
    assert_eq!(ch["titles"]["exp"]["dst_thaiHu"], NOW + 3 * DAY);
    ch["mail"] = json!([]);
    let settled = ch.clone();
    grant(
        &state,
        &mut ch,
        "2026-11-29",
        NOW + 1,
        NOW + 9 * DAY,
        &result,
        Some("dst_thaiHu"),
    )
    .unwrap();
    assert_eq!(
        ch, settled,
        "deleting a claimed/expired mail cannot regrant pages or extend title"
    );
}

#[test]
fn tournament_preserves_permanent_titles_and_extends_existing_timed_titles() {
    let state = crate::state::test_support::state();
    let result = json!({"pages":75,"finish":"champ"});
    for old_exp in [Value::Null, json!(0), json!(NOW + 9 * DAY)] {
        let mut ch = character();
        ch["titles"]["own"]
            .as_array_mut()
            .unwrap()
            .push(json!("thuTichDeTu"));
        ch["titles"]["exp"] = json!({"thuTichDeTu":old_exp});
        grant(
            &state,
            &mut ch,
            "one",
            NOW,
            NOW + 3 * DAY,
            &result,
            Some("thuTichDeTu"),
        )
        .unwrap();
        assert_eq!(ch["titles"]["exp"]["thuTichDeTu"], old_exp);
        assert_eq!(ch["titles"]["own"].as_array().unwrap().len(), 2);
    }
    let mut ch = character();
    grant(
        &state,
        &mut ch,
        "one",
        NOW,
        NOW + 3 * DAY,
        &result,
        Some("thuTichDeTu"),
    )
    .unwrap();
    grant(
        &state,
        &mut ch,
        "two",
        NOW + DAY,
        NOW + 7 * DAY,
        &result,
        Some("thuTichDeTu"),
    )
    .unwrap();
    assert_eq!(ch["titles"]["exp"]["thuTichDeTu"], NOW + 7 * DAY);
    let mut legacy = character();
    legacy.as_object_mut().unwrap().remove("gender");
    legacy["appearance"] = json!({"gender":"nu"});
    grant(
        &state,
        &mut legacy,
        "legacy",
        NOW,
        NOW + DAY,
        &result,
        Some("dst_thaiHu"),
    )
    .unwrap();
    assert!(legacy["titles"]["own"]
        .as_array()
        .unwrap()
        .iter()
        .any(|id| id == "dst_thaiHu"));
}

#[test]
fn tournament_zero_credit_and_rejected_settlements_never_mutate_character() {
    let state = crate::state::test_support::state();
    let result = json!({"pages":75,"finish":"champ"});
    let mut ch = character();
    let before = ch.clone();
    grant(
        &state,
        &mut ch,
        "zero",
        NOW,
        NOW + DAY,
        &json!({"pages":0,"finish":"champ"}),
        Some("dst_thaiHu"),
    )
    .unwrap();
    assert_eq!(ch, before);
    for (key, val, title) in [
        ("mail", json!({}), None),
        ("titles", json!([]), Some("dst_thaiHu")),
        ("thiDauRewards", json!([]), None),
    ] {
        let mut ch = character();
        ch[key] = val;
        let before = ch.clone();
        assert!(grant(&state, &mut ch, "invalid", NOW, NOW + DAY, &result, title).is_err());
        assert_eq!(ch, before);
    }
    let mut ch = character();
    let before = ch.clone();
    for bad in [
        json!({"pages":76,"finish":"champ"}),
        json!({"pages":1,"finish":"forged"}),
        json!({"pages":1.5,"finish":"none"}),
    ] {
        assert!(grant(&state, &mut ch, "invalid", NOW, NOW + DAY, &bad, None).is_err());
        assert_eq!(ch, before);
    }
    assert!(grant(
        &state,
        &mut ch,
        "invalid",
        NOW,
        NOW + DAY,
        &result,
        Some("dsh_forged")
    )
    .is_err());
    assert_eq!(ch, before);
}

#[test]
fn tournament_mail_merges_live_exchange_tokens_without_client_chosen_rewards() {
    let mut state = crate::state::test_support::state();
    std::sync::Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
        {"kind":"exchange","from":"2026-01-01 00:00","to":"2026-12-31 23:59","exchange":{"token":"hoaDang","chance":1}},
        {"kind":"exchange","off":true,"from":"2026-01-01 00:00","to":"2026-12-31 23:59","exchange":{"token":"hoaDang","chance":1}}
    ]);
    let mut ch = character();
    let result = json!({"pages":30,"finish":"none","items":[{"id":"hoaDang","qty":999999}]});
    grant(&state, &mut ch, "exchange", NOW, NOW + DAY, &result, None).unwrap();
    let tokens: i64 = ch["mail"][0]["items"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == "hoaDang")
        .map(|item| item["qty"].as_i64().unwrap())
        .sum();
    assert_eq!(tokens, 650);
}

#[tokio::test]
async fn tournament_receipt_mail_and_title_rollback_together_and_survive_restart() {
    let state = crate::state::test_support::state();
    state.db.write().await.characters.insert(1, character());
    state.save_db().await.unwrap();
    let result = json!({"pages":75,"finish":"champ"});
    let before = state.db.read().await.characters[&1].clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&obstruction).unwrap();
    assert!(state
        .mutate_persisted(|db| grant(
            &state,
            db.characters.get_mut(&1).unwrap(),
            "persisted",
            NOW,
            NOW + DAY,
            &result,
            Some("dst_thaiHu")
        ))
        .await
        .is_err());
    assert_eq!(state.db.read().await.characters[&1], before);
    std::fs::remove_dir(&obstruction).unwrap();
    state
        .mutate_persisted(|db| {
            grant(
                &state,
                db.characters.get_mut(&1).unwrap(),
                "persisted",
                NOW,
                NOW + DAY,
                &result,
                Some("dst_thaiHu"),
            )
        })
        .await
        .unwrap();
    let saved = state.db.read().await.characters[&1].clone();
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(restored.db.read().await.characters[&1], saved);
    restored
        .mutate_persisted(|db| {
            grant(
                &restored,
                db.characters.get_mut(&1).unwrap(),
                "persisted",
                NOW + 1,
                NOW + 2 * DAY,
                &result,
                Some("dst_thaiHu"),
            )
        })
        .await
        .unwrap();
    assert_eq!(restored.db.read().await.characters[&1], saved);
}
