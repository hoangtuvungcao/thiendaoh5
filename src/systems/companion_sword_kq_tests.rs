use super::*;

async fn fixture() -> (Arc<AppState>, PersistentDb) {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Kiếm Quyết", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(4);
    ch["layer"] = json!(1);
    ch["hp"] = json!(100);
    ch["sword"] = json!({"lv":41,"skin":"thanhPhong","owned":[],"kq":[1]});
    ch["inventory"] = json!([]);
    normalize(&mut ch);
    state.recalculate_character_stats(&mut ch);
    let mut db = PersistentDb::default();
    db.characters.insert(1, ch);
    (state, db)
}

#[tokio::test]
async fn switching_sword_choices_is_free_handles_short_legacy_arrays_and_preserves_power() {
    let (state, mut db) = fixture().await;
    let balance = db.characters[&1]["linhThach"].clone();
    let wallet = db.characters[&1]["wallet"].clone();
    let mut stats = db.characters[&1]["stats"].clone();
    let baseline_speed = stats["speed"].as_f64().unwrap();
    stats.as_object_mut().unwrap().remove("speed");
    let power = db.characters[&1]["power"].clone();
    // Level 41 supplies 0.35 + 40 * 0.006 = 0.59 mounted speed;
    // tier 0 choice 0 adds exactly 0.05, while these tier 4 choices add none.
    let baseline_multiplier = 1.0 + 0.35 + 40.0 * 0.006;
    for (tier, pick, choice_speed) in [
        (4, 2, 0.0),
        (0, 0, 0.05),
        (0, 1, 0.0),
        (0, 1, 0.0),
        (4, 1, 0.0),
    ] {
        let ch = transaction(
            &state,
            &mut db,
            1,
            "swordKq",
            &json!({"tier":tier,"pick":pick,"cost":0}),
            0,
        )
        .unwrap();
        assert_eq!(ch["sword"]["kq"].as_array().unwrap().len(), 5);
        assert_eq!(ch["sword"]["kq"][tier as usize], pick);
        assert_eq!(ch["linhThach"], balance);
        assert_eq!(ch["wallet"], wallet);
        let expected_speed =
            baseline_speed * (baseline_multiplier + choice_speed) / baseline_multiplier;
        assert!((ch["stats"]["speed"].as_f64().unwrap() - expected_speed).abs() < 1e-12);
        assert!(
            (crate::systems::cultivation::sword_ride_speed_bonus(&ch) - (0.59 + choice_speed))
                .abs()
                < 1e-12
        );
        let mut current_stats = ch["stats"].clone();
        current_stats.as_object_mut().unwrap().remove("speed");
        assert_eq!(current_stats, stats);
        assert_eq!(ch["power"], power);
        assert!(ch["inventory"].as_array().unwrap().is_empty());
    }
}

#[tokio::test]
async fn sword_choices_require_unlocked_sword_and_open_tier_with_valid_integer_choices() {
    let (state, baseline) = fixture().await;
    for (mode, data) in [
        ("normal", json!({"tier":5,"pick":0})),
        ("normal", json!({"tier":0,"pick":3})),
        ("normal", json!({"tier":0,"pick":1.5})),
        ("normal", json!({"tier":"0","pick":0})),
        ("normal", json!({})),
        ("level", json!({"tier":1,"pick":0})),
        ("missing", json!({"tier":0,"pick":0})),
        ("zero", json!({"tier":0,"pick":0})),
        ("character-level", json!({"tier":0,"pick":0})),
    ] {
        let mut db = baseline.clone();
        let ch = db.characters.get_mut(&1).unwrap();
        match mode {
            "level" => ch["sword"]["lv"] = json!(1),
            "missing" => {
                ch.as_object_mut().unwrap().remove("sword");
            }
            "zero" => ch["sword"]["lv"] = json!(0),
            "character-level" => {
                ch["realm"] = json!(1);
                ch["layer"] = json!(6);
            }
            _ => {}
        }
        let before = db.clone();
        assert!(transaction(&state, &mut db, 1, "swordKq", &data, 0).is_err());
        assert_eq!(db, before, "{mode} {data}");
    }
}

#[tokio::test]
async fn sword_choice_failed_save_rolls_back_and_success_survives_restart() {
    let (state, db) = fixture().await;
    state
        .mutate_persisted(|current| {
            current.characters.insert(1, db.characters[&1].clone());
            Ok(())
        })
        .await
        .unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let disk = tokio::fs::read(&path).await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(state
        .mutate_persisted(|db| transaction(
            &state,
            db,
            1,
            "swordKq",
            &json!({"tier":4,"pick":1}),
            0,
        ))
        .await
        .is_err());
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), disk);
    tokio::fs::remove_dir(obstruction).await.unwrap();
    state
        .mutate_persisted(|db| {
            transaction(&state, db, 1, "swordKq", &json!({"tier":4,"pick":1}), 0)?;
            Ok(())
        })
        .await
        .unwrap();
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["sword"]["kq"][4], 1);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    let encoded: Value = serde_json::from_slice(&serde_json::to_vec(&saved).unwrap()).unwrap();
    assert_eq!(reopened.db.read().await.characters[&1], encoded);
}
