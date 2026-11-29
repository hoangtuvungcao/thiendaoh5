use super::*;
use crate::state::{test_support, AccountRecord};
use axum::body::to_bytes;
use std::collections::HashMap;
use tokio::sync::{mpsc, RwLock};

#[tokio::test]
async fn canceled_sepay_configuration_waiter_cannot_commit_before_cache_publication() {
    let state = fixture().await;
    state.save_db().await.unwrap();
    let original = serde_json::to_value(&*state.db.read().await).unwrap();
    let saved = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
    let held_reader = state.sepay_config.read().await;
    let task_state = state.clone();
    let task = tokio::spawn(async move {
        admin_config_post(State(task_state), Json(json!({"topupMultiplier":3}))).await
    });
    tokio::time::timeout(std::time::Duration::from_secs(5), async {
        loop {
            if state.sepay_config.try_read().is_err() {
                break;
            }
            tokio::task::yield_now().await;
        }
    })
    .await
    .expect("SePay configuration writer must queue");
    assert_eq!(
        serde_json::to_value(&*state.db.read().await).unwrap(),
        original
    );
    assert_eq!(
        std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
        saved
    );
    task.abort();
    assert!(task.await.unwrap_err().is_cancelled());
    assert_eq!(held_reader.topup_multiplier, 1.0);
    assert!(!state.data_dir.join("sepay_config.json").exists());
}

fn cfg() -> SepayConfig {
    SepayConfig {
        enabled: true,
        bank: "VCB".into(),
        account: "0123456789".into(),
        sub_account: "VA001".into(),
        secret: "sepay-test-secret-at-least-32-bytes".into(),
        ..Default::default()
    }
}
fn signed(raw: &[u8], stamp: i64, secret: &str) -> HeaderMap {
    let mut mac = Hmac::<Sha256>::new_from_slice(secret.as_bytes()).unwrap();
    mac.update(stamp.to_string().as_bytes());
    mac.update(b".");
    mac.update(raw);
    let mut headers = HeaderMap::new();
    headers.insert("x-sepay-timestamp", stamp.to_string().parse().unwrap());
    headers.insert(
        "x-sepay-signature",
        format!("sha256={}", hex::encode(mac.finalize().into_bytes()))
            .parse()
            .unwrap(),
    );
    headers
}
async fn json_response(response: Response) -> Value {
    serde_json::from_slice(&to_bytes(response.into_body(), 1_000_000).await.unwrap()).unwrap()
}
async fn fixture() -> Arc<AppState> {
    let state = test_support::state();
    *state.sepay_config.write().await = cfg();
    let mut db = state.db.write().await;
    db.accounts.insert(
        "payer".into(),
        AccountRecord {
            id: 1,
            username: "payer".into(),
            password: "must-never-leak".into(),
            token: "player-token".into(),
            banned: false,
            ban_reason: None,
            created_at: 0,
            gamota_user_id: None,
            gamota_real: false,
        },
    );
    db.characters.insert(1,json!({"name":"Payer","hp":41,"mp":19,"wallet":{"phieu":7,"topupVnd":0,"topupN":0,"firstPkgs":[]}}));
    drop(db);
    state.token_to_account.insert("player-token".into(), 1);
    state
}
fn player_headers() -> HeaderMap {
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        "Bearer player-token".parse().unwrap(),
    );
    headers
}
async fn create(state: &Arc<AppState>, pkg: &str) -> Value {
    let response = api_sepay_create_order(
        player_headers(),
        State(state.clone()),
        Json(json!({"pkg":pkg})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::OK);
    json_response(response).await
}
fn payload(order: &Value, id: u64) -> Value {
    json!({"id":id,"gateway":"Vietcombank","transactionDate":Utc::now().with_timezone(&FixedOffset::east_opt(7*3600).unwrap()).format("%Y-%m-%d %H:%M:%S").to_string(),"accountNumber":"0123456789","subAccount":"VA001","code":order["code"],"content":format!("NAP {}",order["code"].as_str().unwrap()),"transferType":"in","transferAmount":order["amount"],"referenceCode":format!("BANK-{}",id)})
}
async fn webhook(state: &Arc<AppState>, body: Value) -> Response {
    let raw = serde_json::to_vec(&body).unwrap();
    let secret = state.sepay_config.read().await.secret.clone();
    api_sepay_webhook(
        signed(&raw, Utc::now().timestamp(), &secret),
        State(state.clone()),
        Bytes::from(raw),
    )
    .await
}

#[test]
fn sepay_hmac_authenticates_exact_raw_body_and_fresh_timestamp() {
    let config = cfg();
    let now = Utc::now().timestamp();
    let raw = br#"{"id":1,"transferAmount":20000}"#;
    let headers = signed(raw, now, &config.secret);
    assert!(authenticate(&config, &headers, raw, now));
    assert!(!authenticate(
        &config,
        &headers,
        br#"{"id":1,"transferAmount":20001}"#,
        now
    ));
    assert!(!authenticate(&config, &headers, raw, now + 301));
    assert!(!authenticate(
        &config,
        &signed(raw, now - 301, &config.secret),
        raw,
        now
    ));
    assert!(!authenticate(
        &config,
        &signed(raw, now, "wrong-secret"),
        raw,
        now
    ));
    let mut config = config;
    config.auth_mode = "api_key".into();
    assert!(!authenticate(&config, &headers, raw, now));
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        format!("Apikey {}", config.secret).parse().unwrap(),
    );
    assert!(authenticate(&config, &headers, raw, now));
    headers.insert(
        header::AUTHORIZATION,
        format!("Bearer {}", config.secret).parse().unwrap(),
    );
    assert!(!authenticate(&config, &headers, raw, now));
}

#[tokio::test]
async fn sepay_configuration_is_private_persistent_and_validated() {
    let state = fixture().await;
    let response=admin_config_post(State(state.clone()),Json(json!({"enabled":true,"bank":"VCB","account":"0123456789","subAccount":"VA001","prefix":"nap","secret":"test-private-webhook-secret-12345","topupMultiplier":2,"firstTopupMultiplier":3}))).await;
    assert_eq!(response.status(), StatusCode::OK);
    let public = json_response(response).await;
    assert_eq!(public["prefix"], "NAP");
    assert_eq!(public["hasSecret"], true);
    assert!(public.get("secret").is_none());
    assert!(!public.to_string().contains("test-private"));
    let secret = state.sepay_config.read().await.secret.clone();
    let response = admin_config_post(
        State(state.clone()),
        Json(json!({"secret":"","memoPrefix":"GAME"})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(state.sepay_config.read().await.secret, secret);
    for body in [
        json!({"account":""}),
        json!({"authMode":"none"}),
        json!({"topupMultiplier":1.5}),
        json!({"prefix":"BAD1"}),
        json!({"secret":"short"}),
    ] {
        assert_eq!(
            admin_config_post(State(state.clone()), Json(body))
                .await
                .status(),
            StatusCode::BAD_REQUEST
        );
    }
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    let config = reopened.sepay_config.read().await;
    assert_eq!(config.secret, secret);
    assert_eq!(config.memo_prefix, "GAME");
    assert_eq!(config.topup_multiplier, 2.0);
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        assert_eq!(
            std::fs::metadata(state.data_dir.join("sepay_config.json"))
                .unwrap()
                .permissions()
                .mode()
                & 0o777,
            0o600
        );
    }
    assert!(
        crate::routes::static_files::resolve_web_file(&state, "data/sepay_config.json").is_none()
    );
}

#[tokio::test]
async fn sepay_delivery_deduplicates_races_and_survives_restart() {
    let state = fixture().await;
    let order = create(&state, "p60").await;
    assert_eq!(order["phieu"], 60);
    assert_eq!(order["bonusPhieu"], 60);
    assert_eq!(order["qr"], true);
    assert_eq!(order["account"], "VA001");
    assert_eq!(create(&state, "p60").await["code"], order["code"]);
    let code = order["code"].as_str().unwrap().to_owned();
    let body = payload(&order, 101);
    let (a, b, c, d) = tokio::join!(
        webhook(&state, body.clone()),
        webhook(&state, body),
        approve_order(Path(code.clone()), State(state.clone())),
        approve_order(Path(code.clone()), State(state.clone()))
    );
    for response in [a, b, c, d] {
        assert_eq!(response.status(), StatusCode::OK);
    }
    {
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["wallet"]["phieu"], 127);
        assert_eq!(db.characters[&1]["wallet"]["topupN"], 1);
        assert_eq!(db.characters[&1]["wallet"]["topupVnd"], 20000);
        assert_eq!(db.characters[&1]["wallet"]["firstPkgs"], json!(["p60"]));
        assert_eq!(db.characters[&1]["wallet"]["vip"], 1);
        assert!(db.orders[&code].delivered);
        let day =
            chrono::DateTime::from_timestamp_millis(db.orders[&code].delivered_at + 25_200_000)
                .unwrap()
                .format("%Y-%m-%d");
        assert_eq!(
            db.characters[&1]["wallet"]["events"][format!("pay:{day}")],
            20_000
        );
        assert_eq!(db.sepay_transactions.len(), 1);
    }
    cfg().save(&state.data_dir).await.unwrap();
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        webhook(&reopened, payload(&order, 101)).await.status(),
        StatusCode::OK
    );
    assert_eq!(
        webhook(&reopened, payload(&order, 102)).await.status(),
        StatusCode::OK
    );
    assert_eq!(
        reopened.db.read().await.characters[&1]["wallet"]["topupN"],
        1
    );
    let next = create(&reopened, "p60").await;
    assert_eq!(next["bonusPhieu"], 0);
    assert_ne!(next["code"], order["code"]);
    assert_eq!(
        webhook(&reopened, payload(&next, 101)).await.status(),
        StatusCode::OK
    );
    assert!(!reopened.db.read().await.orders[next["code"].as_str().unwrap()].delivered);
}

#[tokio::test]
async fn sepay_rejects_wrong_transfers_full_code_and_persists_audit() {
    let state = fixture().await;
    let order = create(&state, "p60").await;
    let changes = [
        ("transferType", json!("out")),
        ("accountNumber", json!("wrong")),
        ("subAccount", json!("wrong")),
        ("gateway", json!("ACB")),
        ("transferAmount", json!(19999)),
        ("transferAmount", json!(20001)),
        ("transactionDate", json!("bad")),
    ];
    for (index, (key, value)) in changes.into_iter().enumerate() {
        let mut body = payload(&order, 200 + index as u64);
        body[key] = value;
        assert_eq!(webhook(&state, body).await.status(), StatusCode::OK);
    }
    let mut partial = payload(&order, 220);
    partial["code"] = Value::Null;
    partial["content"] = json!(format!("X{}Y", order["code"].as_str().unwrap()));
    assert_eq!(webhook(&state, partial).await.status(), StatusCode::OK);
    let second = create(&state, "p300").await;
    let mut ambiguous = payload(&order, 221);
    ambiguous["content"] = json!(format!(
        "{} {}",
        order["code"].as_str().unwrap(),
        second["code"].as_str().unwrap()
    ));
    assert_eq!(webhook(&state, ambiguous).await.status(), StatusCode::OK);
    {
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["wallet"]["phieu"], 7);
        assert_eq!(db.sepay_transactions.len(), 9);
        assert_eq!(db.sepay_transactions["221"]["status"], "ambiguous_code");
        assert_eq!(db.sepay_transactions["220"]["status"], "unmatched");
    }
    let mut good = payload(&order, 222);
    good["code"] = Value::Null;
    assert_eq!(webhook(&state, good).await.status(), StatusCode::OK);
    assert_eq!(state.db.read().await.characters[&1]["wallet"]["phieu"], 127);
}

#[tokio::test]
async fn sepay_delayed_notification_uses_payment_time_and_expired_payment_never_credits() {
    let state = fixture().await;
    let order = create(&state, "p60").await;
    let code = order["code"].as_str().unwrap();
    let paid = Utc::now() - chrono::Duration::hours(2);
    {
        let mut db = state.db.write().await;
        let o = db.orders.get_mut(code).unwrap();
        o.created_at = (paid - chrono::Duration::minutes(5)).timestamp_millis();
        o.expires_at = (paid + chrono::Duration::minutes(5)).timestamp_millis();
    }
    let mut body = payload(&order, 301);
    body["transactionDate"] = json!(paid
        .with_timezone(&FixedOffset::east_opt(7 * 3600).unwrap())
        .format("%Y-%m-%d %H:%M:%S")
        .to_string());
    assert_eq!(webhook(&state, body).await.status(), StatusCode::OK);
    assert!(state.db.read().await.orders[code].delivered);
    let second = create(&state, "p300").await;
    {
        let mut db = state.db.write().await;
        let o = db.orders.get_mut(second["code"].as_str().unwrap()).unwrap();
        o.created_at = (paid - chrono::Duration::minutes(5)).timestamp_millis();
        o.expires_at = (paid + chrono::Duration::minutes(5)).timestamp_millis();
    }
    assert_eq!(
        webhook(&state, payload(&second, 302)).await.status(),
        StatusCode::OK
    );
    assert!(!state.db.read().await.orders[second["code"].as_str().unwrap()].delivered);
    assert_eq!(
        state.db.read().await.sepay_transactions["302"]["status"],
        "expired"
    );
}

#[tokio::test]
async fn sepay_snapshot_online_notification_and_disk_rollback() {
    let state = fixture().await;
    let order = create(&state, "p60").await;
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut player = test_support::player(1, tx);
    player.hp = 17;
    player.mp = 9;
    let room = crate::state::MapRoom {
        room_id: "test".into(),
        map_id: "vanKhe".into(),
        line: 1,
        players: HashMap::from([("test".into(), player)]),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 2,
        skill_pulses: Vec::new(),
        arena: None,
    };
    let room = Arc::new(RwLock::new(room));
    state.rooms.insert("test".into(), room.clone());
    state.active_sessions.insert(1, "test".into());
    {
        let mut cfg = state.sepay_config.write().await;
        cfg.account = "NEW-ACCOUNT".into();
        cfg.topup_multiplier = 10.0;
        cfg.first_topup_multiplier = 10.0;
    }
    state.save_db().await.unwrap();
    tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    let response = webhook(&state, payload(&order, 401)).await;
    assert_eq!(response.status(), StatusCode::INTERNAL_SERVER_ERROR);
    {
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["wallet"]["phieu"], 7);
        assert!(!db.orders[order["code"].as_str().unwrap()].delivered);
        assert!(db.sepay_transactions.is_empty());
    }
    assert!(rx.try_recv().is_err());
    tokio::fs::remove_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    assert_eq!(
        webhook(&state, payload(&order, 401)).await.status(),
        StatusCode::OK
    );
    let packet = rx.recv().await.unwrap();
    assert!(packet.contains("wallet"));
    assert!(packet.contains("127"));
    let room = room.read().await;
    assert_eq!(room.players["test"].hp, 17);
    assert_eq!(room.players["test"].mp, 9);
    assert_eq!(room.players["test"].vip, 1);
    assert_eq!(state.db.read().await.characters[&1]["wallet"]["phieu"], 127);
}

#[tokio::test]
async fn sepay_disabled_checkout_still_settles_existing_orders_with_api_key() {
    let state = fixture().await;
    let order = create(&state, "p100").await;
    assert_eq!(order["phieu"], 60);
    assert_eq!(
        state.db.read().await.orders[order["code"].as_str().unwrap()].pkg,
        "p60"
    );
    let offers =
        json_response(api_sepay_offers(player_headers(), State(state.clone())).await).await;
    assert_eq!(offers["packs"].as_array().unwrap().len(), 6);
    {
        let mut cfg = state.sepay_config.write().await;
        cfg.enabled = false;
        cfg.auth_mode = "api_key".into();
    }
    assert_eq!(
        api_sepay_create_order(
            player_headers(),
            State(state.clone()),
            Json(json!({"pkg":"p300"}))
        )
        .await
        .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        format!("Apikey {}", cfg().secret).parse().unwrap(),
    );
    let raw = serde_json::to_vec(&payload(&order, 501)).unwrap();
    assert_eq!(
        api_sepay_webhook(headers, State(state.clone()), Bytes::from(raw))
            .await
            .status(),
        StatusCode::OK
    );
    assert_eq!(state.db.read().await.characters[&1]["wallet"]["phieu"], 127);
    assert_eq!(
        api_sepay_order_qr(
            HeaderMap::new(),
            Path(order["code"].as_str().unwrap().into()),
            State(state.clone())
        )
        .await
        .status(),
        StatusCode::UNAUTHORIZED
    );
    assert_eq!(
        api_sepay_order_qr(
            player_headers(),
            Path(order["code"].as_str().unwrap().into()),
            State(state.clone())
        )
        .await
        .status(),
        StatusCode::GONE
    );
}

#[tokio::test]
async fn sepay_delayed_first_package_bonus_is_never_applied_twice() {
    let state = fixture().await;
    let old = create(&state, "p60").await;
    let paid = Utc::now() - chrono::Duration::hours(1);
    {
        let mut db = state.db.write().await;
        let o = db.orders.get_mut(old["code"].as_str().unwrap()).unwrap();
        o.created_at = (paid - chrono::Duration::minutes(5)).timestamp_millis();
        o.expires_at = (paid + chrono::Duration::minutes(5)).timestamp_millis();
    }
    let new = create(&state, "p60").await;
    assert_ne!(old["code"], new["code"]);
    let mut delayed = payload(&old, 601);
    delayed["transactionDate"] = json!(paid
        .with_timezone(&FixedOffset::east_opt(7 * 3600).unwrap())
        .format("%Y-%m-%d %H:%M:%S")
        .to_string());
    assert_eq!(webhook(&state, delayed).await.status(), StatusCode::OK);
    let current = json_response(
        api_sepay_get_order(
            player_headers(),
            Path(new["code"].as_str().unwrap().into()),
            State(state.clone()),
        )
        .await,
    )
    .await;
    assert_eq!(current["bonusPhieu"], 0);
    assert_eq!(current["firstBonusEligible"], false);
    assert_eq!(
        webhook(&state, payload(&new, 602)).await.status(),
        StatusCode::OK
    );
    let db = state.db.read().await;
    assert_eq!(db.characters[&1]["wallet"]["phieu"], 187);
    assert_eq!(db.characters[&1]["wallet"]["topupN"], 2);
    assert_eq!(db.characters[&1]["wallet"]["firstPkgs"], json!(["p60"]));
    assert!(!db.orders[new["code"].as_str().unwrap()].first_bonus_applied);
}
