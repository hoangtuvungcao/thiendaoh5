use super::*;

fn hunter() -> (Value, PlayerRoomEntity) {
    let (tx, _) = tokio::sync::mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(1, tx);
    p.session_id = "offline-1".into();
    p.auto_combat = true;
    let ch = json!({"map":"bichThao","instance":"","line":1,"auto":true,
        "autoCfg":{"away":true},"effects":[],"wallet":{"topupVnd":0}});
    (ch, p)
}

#[test]
fn lease_admission_requires_real_auto_hunter_on_public_field_and_uses_public_budgets() {
    let state = crate::state::test_support::state();
    let (mut ch, mut p) = hunter();
    assert_eq!(budget(&state, &ch, 1000), 4 * HOUR);
    ch["wallet"]["topupVnd"] = json!(500_000);
    assert_eq!(budget(&state, &ch, 1000), 6 * HOUR);
    ch["wallet"]["topupVnd"] = json!(5_000_000);
    assert_eq!(budget(&state, &ch, 1000), 8 * HOUR);
    ch["wallet"]["topupVnd"] = json!(250_000_000);
    assert_eq!(budget(&state, &ch, 1000), 10 * HOUR);
    ch["effects"] = json!([{"id":"theUyThac","until":2000}]);
    assert_eq!(budget(&state, &ch, 1999), 16 * HOUR);
    assert_eq!(budget(&state, &ch, 2000), 10 * HOUR);
    assert!(start(&state, &mut ch, &p, 1000));
    assert!(active(&ch, "offline-1"));
    let after = ch.clone();
    p.auto_combat = false;
    assert!(!start(&state, &mut ch, &p, 1000));
    assert_eq!(ch, after);
    p.auto_combat = true;
    for path in ["away", "dead", "instance", "private"] {
        let mut ch = after.clone();
        let mut p = p.clone();
        match path {
            "away" => ch["autoCfg"]["away"] = json!(false),
            "dead" => p.hp = 0,
            "instance" => ch["instance"] = json!("forged"),
            "private" => ch["map"] = json!("phongLo"),
            _ => unreachable!(),
        }
        let before = ch.clone();
        assert!(!start(&state, &mut ch, &p, 1000), "{path}");
        assert_eq!(ch, before);
    }
}

#[test]
fn daily_budget_is_durable_bounded_and_repeated_tick_does_not_double_charge() {
    let state = crate::state::test_support::state();
    let (mut ch, p) = hunter();
    let now = 1_800_000_000_000;
    ch["effects"] = json!([{"id":"theUyThac","until":now + DAY}]);
    ch["awayDay"] = json!({"day":day(now),"ms":16 * HOUR - 1000});
    assert!(start(&state, &mut ch, &p, now));
    assert!(tick(&state, &mut ch, &p, now + 500, true));
    assert_eq!(ch["awayDay"]["ms"], 16 * HOUR - 500);
    let after = ch.clone();
    assert!(tick(&state, &mut ch, &p, now + 500, true));
    assert_eq!(ch, after);
    let mut disk: Value = serde_json::from_slice(&serde_json::to_vec(&ch).unwrap()).unwrap();
    assert!(!tick(&state, &mut disk, &p, now + 1000, true));
    assert_eq!(disk["awayDay"]["ms"], 16 * HOUR);
    assert!(!active(&disk, &p.session_id));
    assert!(!start(&state, &mut disk, &p, now + 1001));
    assert!(start(&state, &mut disk, &p, day_start(now) + DAY));
    assert_eq!(disk["awayDay"]["ms"], 0);
}

#[test]
fn midnight_and_card_expiry_recompute_current_day_allowance_without_backlog_rewards() {
    let state = crate::state::test_support::state();
    let (mut ch, p) = hunter();
    let boundary = day_start(1_800_000_000_000) + DAY;
    assert!(start(&state, &mut ch, &p, boundary - 500));
    assert!(tick(&state, &mut ch, &p, boundary + 500, true));
    assert_eq!(ch["awayDay"], json!({"day":day(boundary),"ms":500}));
    ch["effects"] = json!([{"id":"theUyThac","until":boundary + 2000}]);
    ch["awayDay"]["ms"] = json!(5 * HOUR);
    assert!(tick(&state, &mut ch, &p, boundary + 1999, true));
    assert!(!tick(&state, &mut ch, &p, boundary + 2000, true));
    let before = ch.clone();
    prepare_join(&mut ch);
    assert_eq!(ch, before); // Already cancelled; restart never adds a payout.
    assert!(ch["tuVi"].is_null());
    assert!(ch["linhThach"].is_null());
}

#[test]
fn expected_sid_authentication_death_and_restart_cancel_only_detached_lease() {
    let state = crate::state::test_support::state();
    for reason in ["auth", "dead", "auto"] {
        let (mut ch, mut p) = hunter();
        assert!(start(&state, &mut ch, &p, 1000));
        match reason {
            "dead" => p.hp = 0,
            "auto" => p.auto_combat = false,
            _ => {}
        }
        assert!(!tick(&state, &mut ch, &p, 1001, reason != "auth"));
        assert!(ch["_offlineHunt"].is_null());
    }
    let (mut ch, p) = hunter();
    assert!(start(&state, &mut ch, &p, 1000));
    let before = ch.clone();
    let mut other = p.clone();
    other.session_id = "new-online-session".into();
    assert!(tick(&state, &mut ch, &other, 100_000, true));
    assert_eq!(ch, before);
    prepare_join(&mut ch);
    assert!(ch["_offlineHunt"].is_null());
    assert_eq!(ch["awayDay"], before["awayDay"]);
}

#[tokio::test]
async fn reconnect_reclaim_is_atomic_authenticates_current_token_and_preserves_live_checkpoint() {
    let state = crate::state::test_support::state();
    let (mut ch, p) = hunter();
    assert!(start(&state, &mut ch, &p, 1000));
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, ch);
        db.accounts.insert(
            "offline".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "offline".into(),
                password: "unused".into(),
                token: "current".into(),
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
    }
    state.active_sessions.insert(1, p.session_id.clone());
    let room = state.get_or_create_room("bichThao", 1).await;
    room.write()
        .await
        .players
        .insert(p.session_id.clone(), p.clone());
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    assert!(reclaim(&state, 1, "stale", 1100).await.is_err());
    assert_eq!(state.db.read().await.characters[&1], before);
    tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    assert!(reclaim(&state, 1, "current", 1100).await.is_err());
    assert_eq!(state.db.read().await.characters[&1], before);
    assert!(room.read().await.players.contains_key(&p.session_id));
    assert_eq!(
        state.active_sessions.get(&1).unwrap().value(),
        &p.session_id
    );
    tokio::fs::remove_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    assert!(reclaim(&state, 1, "current", 1100).await.unwrap());
    assert!(room.read().await.players.is_empty());
    assert!(!state.active_sessions.contains_key(&1));
    let after = state.db.read().await.characters[&1].clone();
    assert!(after["_offlineHunt"].is_null());
    assert_eq!(after["hp"], p.hp);
    assert_eq!(after["x"], p.x);
    assert_eq!(after["awayDay"]["ms"], 100);
    assert!(!reclaim(&state, 1, "current", 1200).await.unwrap());
    assert_eq!(state.db.read().await.characters[&1], after);
}
