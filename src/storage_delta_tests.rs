use super::*;
use serde_json::json;

fn fixture() -> PersistentDb {
    let mut db = PersistentDb {
        revision: 7,
        next_account_id: 3,
        tu_vi_rate: 1.0,
        ..PersistentDb::default()
    };
    db.accounts.insert(
        "keeper".into(),
        AccountRecord {
            id: 1,
            username: "keeper".into(),
            password: "$argon2id$fixture".into(),
            token: "fixture-token".into(),
            banned: false,
            ban_reason: None,
            created_at: 1,
            gamota_user_id: None,
            gamota_real: false,
        },
    );
    db.characters.insert(1, json!({"name":"Keeper","coins":10}));
    db.characters
        .insert(2, json!({"name":"Offline","bag":[{"id":"item","qty":2}]}));
    db.orders.insert(
        "order".into(),
        serde_json::from_value(json!({
            "code":"order","account_id":1,"character_name":"Keeper","pkg":"test",
            "amount":1,"phieu":1,"bonus_phieu":0,"status":"pending","delivered":false,
            "bank":"test","account":"0","memo":"fixture","expires_at":2,"created_at":1
        }))
        .unwrap(),
    );
    db.giftcodes.insert(
        "gift".into(),
        GiftcodeRecord {
            code: "gift".into(),
            items: vec![json!({"id":"item","qty":1})],
            linh_thach: 10,
            ngoc: 1,
            max_uses: 10,
            used_by: vec![1],
        },
    );
    db.market_listings = vec![json!({"id":"listing","sellerId":1})];
    db.market_sales = vec![json!({"id":"sale","price":1})];
    db.shop_stock.insert("stock".into(), json!({"sold":1}));
    db.liveops_state.insert("event".into(), json!({"round":1}));
    db.guilds = vec![
        json!({"id":"guild-z","name":"Z"}),
        json!({"id":"guild-a","name":"A"}),
    ];
    db.admin_history = vec![json!({"action":"created"})];
    db.sepay_transactions
        .insert("receipt".into(), json!({"at":1}));
    db
}

fn account_validation_fixture() -> PersistentDb {
    PersistentDb {
        next_account_id: 3,
        tu_vi_rate: 1.0,
        accounts: fixture().accounts,
        ..PersistentDb::default()
    }
}

#[test]
fn legacy_account_records_default_to_unlinked_gamota_identity() {
    let account: AccountRecord = serde_json::from_value(json!({
        "id":1,"username":"legacy","password":"$argon2id$fixture",
        "token":"legacy-token","banned":false,"ban_reason":null,"created_at":1
    }))
    .unwrap();
    assert_eq!(account.gamota_user_id, None);
    assert!(!account.gamota_real);
}

#[test]
fn snapshot_validation_accepts_unlinked_and_distinct_gamota_identities() {
    let mut db = account_validation_fixture();
    let mut second = db.accounts["keeper"].clone();
    second.id = 2;
    second.username = "second".into();
    second.token = "second-token".into();
    db.accounts.insert(second.username.clone(), second);
    validate_snapshot(&db).unwrap();

    let first = db.accounts.get_mut("keeper").unwrap();
    first.gamota_user_id = Some("Opaque-User-ID".into());
    first.gamota_real = true;
    let second = db.accounts.get_mut("second").unwrap();
    second.gamota_user_id = Some("opaque-user-id".into());
    validate_snapshot(&db).unwrap();
}

#[test]
fn snapshot_validation_rejects_empty_gamota_identities() {
    for user_id in ["", " \t\n"] {
        let mut db = account_validation_fixture();
        db.accounts.get_mut("keeper").unwrap().gamota_user_id = Some(user_id.into());
        let error = validate_snapshot(&db).unwrap_err();
        assert!(error
            .to_string()
            .contains("Gamota user IDs must be non-empty and unique"));
    }
}

#[test]
fn snapshot_validation_rejects_duplicate_gamota_identities() {
    let mut db = account_validation_fixture();
    db.accounts.get_mut("keeper").unwrap().gamota_user_id = Some("shared-gamota-id".into());
    let mut second = db.accounts["keeper"].clone();
    second.id = 2;
    second.username = "second".into();
    second.token = "second-token".into();
    db.accounts.insert(second.username.clone(), second);
    let error = validate_snapshot(&db).unwrap_err();
    assert!(error
        .to_string()
        .contains("Gamota user IDs must be non-empty and unique"));
}

#[test]
fn snapshot_validation_rejects_verified_gamota_account_without_identity() {
    let mut db = account_validation_fixture();
    db.accounts.get_mut("keeper").unwrap().gamota_real = true;
    let error = validate_snapshot(&db).unwrap_err();
    assert!(error
        .to_string()
        .contains("Verified Gamota accounts must have a Gamota user ID"));
}

#[test]
fn canonical_delta_preserves_gamota_link_and_unlink() {
    let mut committed = canonical_snapshot(&fixture());
    let mut linked = committed.clone();
    linked.revision += 1;
    let account = linked.accounts.get_mut("keeper").unwrap();
    account.gamota_user_id = Some("Opaque-Gamota-User".into());
    account.gamota_real = true;
    let delta = CanonicalDelta::between(&committed, &linked);
    assert_eq!(delta.accounts.updated.len(), 1);
    assert!(delta.characters.updated.is_empty());
    delta.apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&linked));
    assert_eq!(
        committed.accounts["keeper"].gamota_user_id.as_deref(),
        Some("Opaque-Gamota-User")
    );
    assert!(committed.accounts["keeper"].gamota_real);

    let mut unlinked = linked;
    unlinked.revision += 1;
    let account = unlinked.accounts.get_mut("keeper").unwrap();
    account.gamota_user_id = None;
    account.gamota_real = false;
    CanonicalDelta::between(&committed, &unlinked).apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&unlinked));
    assert_eq!(committed.accounts["keeper"].gamota_user_id, None);
    assert!(!committed.accounts["keeper"].gamota_real);
}

#[test]
fn canonical_delta_matches_full_snapshot_for_every_domain() {
    let mut committed = PersistentDb::default();
    let inserted = fixture();
    CanonicalDelta::between(&committed, &inserted).apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&inserted));

    let mut updated = inserted;
    updated.revision += 1;
    updated.next_account_id += 1;
    updated.tu_vi_rate = 1.5;
    updated.full_realm_opening = true;
    updated.accounts.get_mut("keeper").unwrap().token = "rotated-token".into();
    updated.characters.get_mut(&1).unwrap()["coins"] = json!(99);
    updated.characters.remove(&2);
    updated.characters.insert(3, json!({"name":"New"}));
    updated.orders.get_mut("order").unwrap().delivered = true;
    updated.giftcodes.get_mut("gift").unwrap().used_by.push(3);
    updated.market_listings[0]["price"] = json!(50);
    updated
        .market_sales
        .insert(0, json!({"id":"new-sale","price":50}));
    updated.shop_stock.get_mut("stock").unwrap()["sold"] = json!(2);
    updated.liveops_state.get_mut("event").unwrap()["round"] = json!(2);
    updated.guilds[0]["name"] = json!("Renamed");
    updated.admin_history.insert(0, json!({"action":"updated"}));
    updated.sepay_transactions.get_mut("receipt").unwrap()["at"] = json!(2);
    CanonicalDelta::between(&committed, &updated).apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&updated));

    let deleted = PersistentDb {
        revision: 9,
        ..PersistentDb::default()
    };
    CanonicalDelta::between(&committed, &deleted).apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&deleted));
}

#[test]
fn canonical_delta_preserves_unchanged_character_allocations() {
    let mut committed = canonical_snapshot(&fixture());
    let unchanged_name = committed.characters[&2]["name"].as_str().unwrap().as_ptr();
    let mut draft = committed.clone();
    draft.revision += 1;
    draft.characters.get_mut(&1).unwrap()["coins"] = json!(11);
    let delta = CanonicalDelta::between(&committed, &draft);
    assert_eq!(delta.characters.updated.len(), 1);
    assert!(delta.characters.removed.is_empty());
    assert!(delta.accounts.updated.is_empty());
    assert!(delta.guilds.is_none());
    assert!(delta.admin_history.is_none());
    delta.apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&draft));
    assert_eq!(
        committed.characters[&2]["name"].as_str().unwrap().as_ptr(),
        unchanged_name
    );
}

#[test]
fn discarded_canonical_delta_does_not_publish_failed_work() {
    let committed = canonical_snapshot(&fixture());
    let before = committed.clone();
    let mut draft = committed.clone();
    draft.revision += 1;
    draft.characters.get_mut(&1).unwrap()["coins"] = json!(999);
    draft.accounts.clear();
    draft
        .admin_history
        .insert(0, json!({"action":"must-rollback"}));
    let staged = CanonicalDelta::between(&committed, &draft);
    assert_eq!(committed, before);
    drop(staged);
    assert_eq!(committed, before);
}

#[test]
fn canonical_delta_preserves_sql_guild_and_history_canonicalization() {
    let mut committed = canonical_snapshot(&fixture());
    let mut draft = committed.clone();
    draft.revision += 1;
    draft.guilds.reverse();
    draft.admin_history = (0..5010)
        .map(|sequence| json!({"sequence":sequence}))
        .collect();
    CanonicalDelta::between(&committed, &draft).apply(&mut committed);
    assert_eq!(committed, canonical_snapshot(&draft));
    assert_eq!(committed.admin_history.len(), 5000);
    assert_eq!(committed.guilds[0]["id"], "guild-a");
}

#[test]
fn canonical_delta_matches_full_snapshots_across_successive_mutations() {
    let mut committed = canonical_snapshot(&fixture());
    for sequence in 0..96_u64 {
        let mut draft = committed.clone();
        draft.revision += 1;
        let key = format!("event-{}", sequence % 7);
        match sequence % 6 {
            0 => {
                draft
                    .characters
                    .insert(sequence + 3, json!({"name":key,"sequence":sequence}));
            }
            1 => {
                draft
                    .liveops_state
                    .insert(key, json!({"sequence":sequence}));
            }
            2 => {
                draft.liveops_state.remove(&key);
            }
            3 => {
                draft.admin_history.insert(0, json!({"sequence":sequence}));
            }
            4 => {
                draft.guilds.reverse();
                draft.market_sales.push(json!({"sequence":sequence}));
            }
            _ => {
                draft.characters.retain(|&id, _| id <= 2);
                draft.market_sales.clear();
            }
        }
        let expected = canonical_snapshot(&draft);
        CanonicalDelta::between(&committed, &draft).apply(&mut committed);
        assert_eq!(committed, expected, "Mutation sequence {sequence}");
    }
}

#[test]
#[ignore = "manual cache-publication microbenchmark; does not measure server capacity"]
fn canonical_delta_profile_large_world() {
    const CHARACTERS: u64 = 2000;
    const ITERATIONS: u64 = 20;
    let mut baseline = fixture();
    let bag: Vec<Value> = (0..20)
        .map(|slot| json!({"id":format!("inventory-item-{slot}"),"qty":99,"stats":{"attack":12,"defense":8}}))
        .collect();
    for id in 3..=CHARACTERS {
        baseline
            .characters
            .insert(id, json!({"name":format!("Offline-{id}"),"inventory":bag}));
    }
    baseline = canonical_snapshot(&baseline);
    let mut draft = baseline.clone();
    let started = Instant::now();
    for sequence in 0..ITERATIONS {
        draft.revision += 1;
        draft.characters.get_mut(&1).unwrap()["coins"] = json!(sequence);
        std::hint::black_box(canonical_snapshot(&draft));
    }
    let full_snapshot = started.elapsed();

    let mut canonical = baseline.clone();
    draft = baseline;
    let started = Instant::now();
    for sequence in 0..ITERATIONS {
        draft.revision += 1;
        draft.characters.get_mut(&1).unwrap()["coins"] = json!(sequence);
        CanonicalDelta::between(&canonical, &draft).apply(&mut canonical);
        std::hint::black_box(&canonical);
    }
    let delta = started.elapsed();
    assert_eq!(canonical, canonical_snapshot(&draft));
    eprintln!(
        "cache-only benchmark: characters={CHARACTERS} inventory_entries=20 iterations={ITERATIONS} full_snapshot_ms={:.3} delta_ms={:.3} ratio={:.2}",
        full_snapshot.as_secs_f64() * 1000.0,
        delta.as_secs_f64() * 1000.0,
        full_snapshot.as_secs_f64() / delta.as_secs_f64()
    );
}
