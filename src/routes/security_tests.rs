use super::*;
use crate::{
    config::ServerConfig,
    state::{AccountRecord, AppState, SepayOrder},
};
use axum::{
    body::{to_bytes, Body},
    extract::{Path, State},
    http::{header, HeaderMap, Request, StatusCode},
    response::IntoResponse,
    routing::{get, post},
    Json, Router,
};
use serde_json::{json, Value};
use tower::ServiceExt;

async fn seed_account(state: &AppState, username: &str, id: u64) -> String {
    let username = username.to_owned();
    let token = format!("test-token-{id}");
    state.db.write().await.accounts.insert(
        username.clone(),
        AccountRecord {
            id,
            username,
            password: "legacy-password".into(),
            token: token.clone(),
            banned: false,
            ban_reason: None,
            created_at: 0,
            gamota_user_id: None,
            gamota_real: false,
        },
    );
    state.token_to_account.insert(token.clone(), id);
    token
}

fn headers(token: &str) -> HeaderMap {
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        format!("Bearer {token}").parse().unwrap(),
    );
    headers
}

#[tokio::test]
async fn admin_grants_giftcodes_and_kicks_publish_only_after_commit() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "admin-durable", 72).await;
    let character = state
        .build_new_character(72, "Admin Durable", "thaiHu", &json!({}), "kim")
        .await;
    state.db.write().await.characters.insert(72, character);
    state
        .active_sessions
        .insert(72, "admin-durable-session".into());
    state.save_db().await.unwrap();
    let before = serde_json::to_value(&*state.db.read().await).unwrap();
    let persisted_path = state.data_dir.join("runtime_db.json");
    let saved = std::fs::read(&persisted_path).unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    assert_eq!(
        admin::api_admin_character_action(
            Path(72),
            State(state.clone()),
            Json(json!({"action":"grant","currency":"ngoc","amount":123}))
        )
        .await
        .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    assert_eq!(
        admin::api_admin_giftcodes_post(
            State(state.clone()),
            Json(json!({"code":"DURABLE","reward":{"linhThach":10,"ngoc":0}}))
        )
        .await
        .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    assert_eq!(
        admin::api_admin_giftcode_delete(Path("DURABLE".into()), State(state.clone()))
            .await
            .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    assert_eq!(
        admin::api_admin_kick(Path(72), State(state.clone()))
            .await
            .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    assert_eq!(
        serde_json::to_value(&*state.db.read().await).unwrap(),
        before
    );
    assert_eq!(std::fs::read(&persisted_path).unwrap(), saved);
    assert!(state.token_to_account.contains_key(&token));
    assert!(state.active_sessions.contains_key(&72));
    std::fs::remove_dir(&blocked).unwrap();
    assert_eq!(
        admin::api_admin_character_action(
            Path(72),
            State(state.clone()),
            Json(json!({"action":"grant","skillFree":3,"attrFree":2,"ltThuong":7}))
        )
        .await
        .status(),
        StatusCode::OK
    );
    let snapshot = state.db.read().await.characters[&72].clone();
    assert_eq!(
        snapshot["skillPoints"].as_i64().unwrap(),
        before["characters"]["72"]["skillPoints"]
            .as_i64()
            .unwrap_or(0)
            + 3
    );
    assert_eq!(
        snapshot["attrPoints"].as_i64().unwrap(),
        before["characters"]["72"]["attrPoints"]
            .as_i64()
            .unwrap_or(0)
            + 2
    );
    assert_eq!(
        snapshot["wallet"]["ltThuong"].as_i64().unwrap(),
        before["characters"]["72"]["wallet"]["ltThuong"]
            .as_i64()
            .unwrap_or(0)
            + 7
    );
    assert_eq!(
        admin::api_admin_giftcodes_post(
            State(state.clone()),
            Json(json!({"code":"DURABLE","max_uses":"invalid"}))
        )
        .await
        .status(),
        StatusCode::BAD_REQUEST
    );
    assert_eq!(
        admin::api_admin_kick(Path(72), State(state.clone()))
            .await
            .status(),
        StatusCode::OK
    );
    assert!(!state.token_to_account.contains_key(&token));
    assert!(!state.active_sessions.contains_key(&72));
    let restored: crate::state::PersistentDb =
        serde_json::from_slice(&std::fs::read(&persisted_path).unwrap()).unwrap();
    assert_ne!(restored.accounts["admin-durable"].token, token);
    assert_eq!(restored.characters[&72], snapshot);
}

#[tokio::test]
async fn admin_configuration_failure_keeps_runtime_and_configuration_unchanged() {
    let state = crate::state::test_support::state();
    state.save_db().await.unwrap();
    let before = serde_json::to_value(&*state.db.read().await).unwrap();
    let previous_configuration = serde_json::to_value(&*state.config.read().await).unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    let mut config = state.config.read().await.clone();
    config.rates.tu_vi_kill_multiplier = 3.0;
    config.world.full_realm_opening = !config.world.full_realm_opening;
    assert_eq!(
        admin::api_admin_server_config_post(State(state.clone()), Json(config))
            .await
            .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    assert_eq!(
        serde_json::to_value(&*state.db.read().await).unwrap(),
        before
    );
    assert_eq!(
        serde_json::to_value(&*state.config.read().await).unwrap(),
        previous_configuration
    );
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        serde_json::to_value(&*restored.config.read().await).unwrap(),
        previous_configuration
    );
}

#[tokio::test]
async fn moderation_failed_commit_preserves_credentials_sessions_and_retry_is_durable() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "moderation-commit", 71).await;
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, _rx) = tokio::sync::mpsc::unbounded_channel();
    room.write().await.players.insert(
        "moderation-session".into(),
        crate::state::test_support::player(71, tx),
    );
    state
        .active_sessions
        .insert(71, "moderation-session".into());
    state.tickets.insert(
        "moderation-ticket".into(),
        crate::state::GateTicket {
            account_id: 71,
            token: token.clone(),
        },
    );
    state.save_db().await.unwrap();
    let before = serde_json::to_value(&*state.db.read().await).unwrap();
    let path = state.data_dir.join("runtime_db.json");
    let saved = std::fs::read(&path).unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    let response = admin::api_admin_moderation(
        Path(71),
        State(state.clone()),
        Json(json!({"action":"ban","reason":"test"})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::INTERNAL_SERVER_ERROR);
    assert_eq!(
        serde_json::to_value(&*state.db.read().await).unwrap(),
        before
    );
    assert_eq!(std::fs::read(&path).unwrap(), saved);
    assert!(state.token_to_account.contains_key(&token));
    assert!(state.tickets.contains_key("moderation-ticket"));
    assert!(state.active_sessions.contains_key(&71));
    assert!(room.read().await.players.contains_key("moderation-session"));
    std::fs::remove_dir(&blocked).unwrap();
    assert_eq!(
        admin::api_admin_moderation(
            Path(71),
            State(state.clone()),
            Json(json!({"action":"ban","reason":"test"}))
        )
        .await
        .status(),
        StatusCode::OK
    );
    let banned = state.db.read().await.accounts["moderation-commit"].clone();
    assert!(banned.banned);
    assert_eq!(banned.ban_reason.as_deref(), Some("test"));
    assert_ne!(banned.token, token);
    assert!(!state.token_to_account.contains_key(&token));
    assert!(!state.tickets.contains_key("moderation-ticket"));
    assert!(!state.active_sessions.contains_key(&71));
    assert!(!room.read().await.players.contains_key("moderation-session"));
    let persisted: crate::state::PersistentDb =
        serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
    assert!(persisted.accounts["moderation-commit"].banned);
    assert_eq!(persisted.accounts["moderation-commit"].token, banned.token);
    assert_eq!(
        persisted
            .admin_history
            .iter()
            .filter(|event| event["action"] == "ban" && event["accountId"] == 71)
            .count(),
        1
    );
    let banned_snapshot = std::fs::read(&path).unwrap();
    std::fs::create_dir(&blocked).unwrap();
    assert_eq!(
        admin::api_admin_moderation(
            Path(71),
            State(state.clone()),
            Json(json!({"action":"unban"}))
        )
        .await
        .status(),
        StatusCode::INTERNAL_SERVER_ERROR
    );
    assert!(state.db.read().await.accounts["moderation-commit"].banned);
    assert_eq!(std::fs::read(&path).unwrap(), banned_snapshot);
    std::fs::remove_dir(&blocked).unwrap();
    assert_eq!(
        admin::api_admin_moderation(
            Path(71),
            State(state.clone()),
            Json(json!({"action":"unban"}))
        )
        .await
        .status(),
        StatusCode::OK
    );
    let persisted: crate::state::PersistentDb =
        serde_json::from_slice(&std::fs::read(path).unwrap()).unwrap();
    assert!(!persisted.accounts["moderation-commit"].banned);
    assert!(persisted.accounts["moderation-commit"].ban_reason.is_none());
}

#[tokio::test]
async fn rename_obeys_public_cost_cooldown_and_failed_save_rolls_back() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "rename", 51).await;
    state
        .db
        .write()
        .await
        .characters
        .insert(51, json!({"name":"OldName","wallet":{"ngoc":500}}));
    let first = auth::api_rename(
        headers(&token),
        State(state.clone()),
        Json(json!({"name":"FirstName"})),
    )
    .await;
    assert_eq!(first.status(), StatusCode::OK);
    assert_eq!(state.db.read().await.characters[&51]["wallet"]["ngoc"], 500);
    assert_eq!(state.db.read().await.characters[&51]["rename"]["n"], 1);
    let replay = auth::api_rename(
        headers(&token),
        State(state.clone()),
        Json(json!({"name":"TooSoon"})),
    )
    .await;
    assert_eq!(replay.status(), StatusCode::CONFLICT);
    state.db.write().await.characters.get_mut(&51).unwrap()["rename"]["at"] =
        json!(chrono::Utc::now().timestamp_millis() - 604_800_001);
    let second = auth::api_rename(
        headers(&token),
        State(state.clone()),
        Json(json!({"name":"SecondName"})),
    )
    .await;
    assert_eq!(second.status(), StatusCode::OK);
    assert_eq!(state.db.read().await.characters[&51]["wallet"]["ngoc"], 200);
    assert_eq!(state.db.read().await.characters[&51]["rename"]["n"], 2);
    let previous = state.db.read().await.characters[&51].clone();
    let persisted: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(persisted.characters[&51], previous);
    state.db.write().await.characters.get_mut(&51).unwrap()["rename"]["at"] = json!(0);
    state.db.write().await.characters.get_mut(&51).unwrap()["wallet"]["ngoc"] = json!(500);
    let before_failure = state.db.read().await.characters[&51].clone();
    tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    let failure = auth::api_rename(
        headers(&token),
        State(state.clone()),
        Json(json!({"name":"MustNotSave"})),
    )
    .await;
    assert_eq!(failure.status(), StatusCode::INTERNAL_SERVER_ERROR);
    assert_eq!(state.db.read().await.characters[&51], before_failure);
}

#[tokio::test]
async fn login_requires_existing_account_and_upgrades_plaintext() {
    let state = crate::state::test_support::state();
    let body = json!({"username":"alice","password":"legacy-password"});
    assert_eq!(
        auth::api_login(State(state.clone()), Json(body.clone()))
            .await
            .status(),
        StatusCode::UNAUTHORIZED
    );
    assert!(state.db.read().await.accounts.is_empty());
    let token = seed_account(&state, "alice", 1).await;
    assert_eq!(
        auth::api_login(State(state.clone()), Json(body))
            .await
            .status(),
        StatusCode::OK
    );
    assert!(!state.token_to_account.contains_key(&token));
    assert!(state.db.read().await.accounts["alice"]
        .password
        .starts_with("$argon2id$"));
}

#[tokio::test]
async fn registration_hashes_password_and_races_cannot_duplicate() {
    let state = crate::state::test_support::state();
    let body = json!({"username":"alice","password":"test-password"});
    let (a, b) = tokio::join!(
        auth::api_register(State(state.clone()), Json(body.clone())),
        auth::api_register(State(state.clone()), Json(body))
    );
    assert_ne!(a.status() == StatusCode::OK, b.status() == StatusCode::OK);
    let db = state.db.read().await;
    assert_eq!(db.accounts.len(), 1);
    assert!(db.accounts["alice"].password.starts_with("$argon2id$"));
}

#[tokio::test]
async fn character_creation_is_once_and_validates_catalog() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "alice", 1).await;
    let body = json!({"name":"Alice","sect":"thaiHu","root":"kim"});
    assert_eq!(
        auth::api_create_character(headers(&token), State(state.clone()), Json(body.clone()))
            .await
            .status(),
        StatusCode::OK
    );
    state.db.write().await.characters.get_mut(&1).unwrap()["linhThach"] = json!(1234);
    assert_eq!(
        auth::api_create_character(headers(&token), State(state.clone()), Json(body))
            .await
            .status(),
        StatusCode::CONFLICT
    );
    assert_eq!(state.db.read().await.characters[&1]["linhThach"], 1234);
    let token2 = seed_account(&state, "bob", 2).await;
    assert_eq!(
        auth::api_create_character(
            headers(&token2),
            State(state.clone()),
            Json(json!({"name":"Bob","sect":"forged-sect"}))
        )
        .await
        .status(),
        StatusCode::BAD_REQUEST
    );
}

#[tokio::test]
async fn gate_tickets_are_single_use_and_not_account_tokens() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "alice", 1).await;
    let response = auth::api_ticket(
        headers(&token),
        State(state.clone()),
        Json(json!({"sid":"s1"})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::OK);
    let value: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), 1024 * 1024).await.unwrap())
            .unwrap();
    let body = json!({"ticket":value["ticket"]});
    assert_eq!(
        auth::api_gate_login(State(state.clone()), Json(body.clone()))
            .await
            .status(),
        StatusCode::OK
    );
    assert_eq!(
        auth::api_gate_login(State(state.clone()), Json(body))
            .await
            .status(),
        StatusCode::UNAUTHORIZED
    );
    assert_eq!(
        auth::api_gate_login(State(state.clone()), Json(json!({"ticket":token})))
            .await
            .status(),
        StatusCode::UNAUTHORIZED
    );
}

#[tokio::test]
async fn gate_tickets_cannot_cross_a_session_rotation() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "alice", 1).await;
    let response = auth::api_ticket(
        headers(&token),
        State(state.clone()),
        Json(json!({"sid":"s1"})),
    )
    .await;
    let value: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), 1024 * 1024).await.unwrap())
            .unwrap();
    // Model an exchange already in flight when another login/password change
    // rotates the account token. Clearing the ticket map alone cannot prevent
    // this race after an exchange has taken ownership of its ticket.
    state
        .db
        .write()
        .await
        .accounts
        .get_mut("alice")
        .unwrap()
        .token = "later-session".into();
    let response = auth::api_gate_login(
        State(state.clone()),
        Json(json!({"ticket":value["ticket"]})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    assert!(state.tickets.is_empty());
}

#[tokio::test]
async fn server_selection_does_not_expose_roles_for_stale_or_banned_sessions() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "alice", 1).await;
    state
        .db
        .write()
        .await
        .characters
        .insert(1, json!({"name":"Alice"}));
    for banned in [false, true] {
        {
            let mut db = state.db.write().await;
            let account = db.accounts.get_mut("alice").unwrap();
            account.banned = banned;
            account.token = if banned {
                token.clone()
            } else {
                "later-session".into()
            };
        }
        let response = auth::api_servers(headers(&token), State(state.clone()))
            .await
            .into_response();
        let value: Value =
            serde_json::from_slice(&to_bytes(response.into_body(), 1024 * 1024).await.unwrap())
                .unwrap();
        assert!(value["account"].is_null());
        assert_eq!(value["roles"], json!([]));
    }
}

#[tokio::test]
async fn realm_opening_toggle_survives_restart_and_rejects_invalid_requests() {
    let state = crate::state::test_support::state();
    for full in [false, true] {
        let response =
            admin::api_admin_realm_opening_post(State(state.clone()), Json(json!({"full":full})))
                .await;
        assert_eq!(response.status(), StatusCode::OK);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.config.read().await.world.full_realm_opening, full);
        assert_eq!(reopened.db.read().await.full_realm_opening, full);
    }
    let response =
        admin::api_admin_realm_opening_post(State(state.clone()), Json(json!({"full":"false"})))
            .await;
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
    assert!(state.db.read().await.full_realm_opening);
    let config_path = state.data_dir.join("server_config.json");
    std::fs::remove_file(&config_path).unwrap();
    std::fs::create_dir(&config_path).unwrap();
    let response =
        admin::api_admin_realm_opening_post(State(state.clone()), Json(json!({"full":false})))
            .await;
    assert_eq!(response.status(), StatusCode::SERVICE_UNAVAILABLE);
    assert!(state.config.read().await.world.full_realm_opening);
    assert!(state.db.read().await.full_realm_opening);
}

#[tokio::test]
async fn payment_ownership_and_delivery_are_enforced() {
    let state = crate::state::test_support::state();
    let token = seed_account(&state, "alice", 1).await;
    let other = seed_account(&state, "bob", 2).await;
    state
        .db
        .write()
        .await
        .characters
        .insert(1, json!({"wallet":{"phieu":0,"topupVnd":0,"topupN":0}}));
    state.db.write().await.orders.insert(
        "test-order".into(),
        SepayOrder {
            code: "test-order".into(),
            account_id: 1,
            character_name: "Alice".into(),
            pkg: "p60".into(),
            amount: 20000,
            phieu: 60,
            bonus_phieu: 60,
            status: "pending".into(),
            delivered: false,
            bank: "TEST".into(),
            account: "TEST".into(),
            memo: "TEST".into(),
            expires_at: chrono::Utc::now().timestamp_millis() + 900000,
            created_at: 0,
            sub_account: String::new(),
            topup_multiplier: None,
            first_topup_multiplier: None,
            delivery_source: String::new(),
            transaction_id: String::new(),
            reference_code: String::new(),
            delivered_at: 0,
            first_bonus_applied: false,
        },
    );
    assert_eq!(
        payment::api_sepay_create_order(
            HeaderMap::new(),
            State(state.clone()),
            Json(json!({"pkg":"p60"}))
        )
        .await
        .status(),
        StatusCode::UNAUTHORIZED
    );
    assert_eq!(
        payment::api_sepay_get_order(
            headers(&other),
            Path("test-order".into()),
            State(state.clone())
        )
        .await
        .status(),
        StatusCode::NOT_FOUND
    );
    assert_eq!(
        payment::api_sepay_get_order(
            headers(&token),
            Path("test-order".into()),
            State(state.clone())
        )
        .await
        .status(),
        StatusCode::OK
    );
    let (a, b) = tokio::join!(
        admin::api_admin_sepay_approve(Path("test-order".into()), State(state.clone())),
        admin::api_admin_sepay_approve(Path("test-order".into()), State(state.clone()))
    );
    assert_eq!(a.status(), StatusCode::OK);
    assert_eq!(b.status(), StatusCode::OK);
    let db = state.db.read().await;
    assert_eq!(db.characters[&1]["wallet"]["phieu"], 120);
    assert_eq!(db.characters[&1]["wallet"]["topupN"], 1);
}

#[tokio::test]
async fn all_admin_namespaces_reject_player_tokens() {
    let state = crate::state::test_support::state();
    let app = Router::new()
        .route("/api/admin/overview", get(admin::api_admin_overview))
        .route(
            "/api/admin/sepay/orders/:code/approve",
            post(admin::api_admin_sepay_approve),
        )
        .route("/api/admin/db/tables", get(database::api_admin_db_tables))
        .layer(axum::middleware::from_fn(crate::http_security::protect_api))
        .with_state(state);
    for path in [
        "/api/admin/overview",
        "/api/admin/db/tables",
        "/api/admin/sepay/orders/test/approve",
    ] {
        let method = if path.ends_with("approve") {
            "POST"
        } else {
            "GET"
        };
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .method(method)
                    .uri(path)
                    .header("Authorization", "Bearer tok_player")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    }
}

#[test]
fn malformed_config_is_preserved() {
    let dir = std::env::temp_dir().join(format!("thiendao-config-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let path = dir.join("server_config.json");
    std::fs::write(&path, "{broken").unwrap();
    assert!(ServerConfig::load_or_default(&path).is_err());
    assert_eq!(std::fs::read_to_string(&path).unwrap(), "{broken");
}

#[tokio::test]
async fn admin_item_limits_reject_undeliverable_grants_and_giftcodes() {
    let state = crate::state::test_support::state();
    let ch = state
        .build_new_character(1, "AdminItems", "thaiHu", &json!({}), "kim")
        .await;
    state.db.write().await.characters.insert(1, ch.clone());
    for amount in [json!(10001), json!(10000.5), json!("10001"), Value::Null] {
        let response = admin::api_admin_character_action(
            Path(1),
            State(state.clone()),
            Json(json!({"action":"item","itemId":"hoiKhiDan","amount":amount})),
        )
        .await;
        assert_eq!(response.status(), StatusCode::BAD_REQUEST);
        assert_eq!(state.db.read().await.characters[&1], ch);
    }
    let response = admin::api_admin_giftcodes_post(
        State(state.clone()),
        Json(json!({"code":"LIMITTEST","reward":{"items":[{"id":"hoiKhiDan","qty":10001}]}})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
    assert!(!state.db.read().await.giftcodes.contains_key("LIMITTEST"));
    let mut config = state.config.read().await.clone();
    config.starter.items = vec![json!({"id":"hoiKhiDan","qty":10001})];
    let response = admin::api_admin_server_config_post(State(state.clone()), Json(config)).await;
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
    let before = ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == "hoiKhiDan")
        .map(|item| item["qty"].as_i64().unwrap())
        .sum::<i64>();
    let response = admin::api_admin_character_action(
        Path(1),
        State(state.clone()),
        Json(json!({"action":"item","itemId":"hoiKhiDan","amount":10000})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::OK);
    let db = state.db.read().await;
    let received = db.characters[&1]["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == "hoiKhiDan")
        .map(|item| item["qty"].as_i64().unwrap())
        .sum::<i64>();
    assert_eq!(received, before + 10000);
    drop(db);

    let inventory: Vec<Value> = (0..64)
        .map(|index| json!({"uid":format!("admin-gear-{index}"),"id":"wp_thaiHu_1","qty":1}))
        .collect();
    state.db.write().await.characters.get_mut(&1).unwrap()["inventory"] = json!(inventory);
    let full_bag = state.db.read().await.characters[&1].clone();
    let response = admin::api_admin_character_action(
        Path(1),
        State(state.clone()),
        Json(json!({"action":"item","itemId":"hoiKhiDan","amount":1})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
    assert_eq!(state.db.read().await.characters[&1], full_bag);
}
