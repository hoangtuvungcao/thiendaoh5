use super::*;
use crate::state::test_support;
use axum::body::to_bytes;

async fn response_json(response: Response) -> (StatusCode, Value) {
    let status = response.status();
    let bytes = to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
    (status, serde_json::from_slice(&bytes).unwrap())
}

async fn disk_bytes(state: &AppState) -> Vec<u8> {
    tokio::fs::read(state.data_dir.join("runtime_db.json"))
        .await
        .unwrap()
}

async fn seed_account(state: &AppState, username: &str, id: u64) -> String {
    let token = format!("persist-token-{id}");
    let mut db = state.db.write().await;
    db.next_account_id = id + 1;
    db.accounts.insert(
        username.into(),
        AccountRecord {
            id,
            username: username.into(),
            password: "legacy-password".into(),
            token: token.clone(),
            banned: false,
            ban_reason: None,
            created_at: 0,
            gamota_user_id: None,
            gamota_real: false,
        },
    );
    drop(db);
    state.token_to_account.insert(token.clone(), id);
    token
}

fn bearer_headers(token: &str) -> HeaderMap {
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        format!("Bearer {token}").parse().unwrap(),
    );
    headers
}

#[tokio::test]
async fn server_roles_report_saved_activity_without_inventing_a_login_time() {
    let state = test_support::state();
    let token = seed_account(&state, "activity_role", 72).await;
    for (saved, expected) in [
        (json!(1_795_800_000_123_i64), json!(1_795_800_000_123_i64)),
        (Value::Null, json!(0)),
        (json!(-1), json!(0)),
        (json!("recent"), json!(0)),
    ] {
        let ch = json!({"name":"Saved","lastSeen":saved});
        state.db.write().await.characters.insert(72, ch.clone());
        let response = api_servers(bearer_headers(&token), State(state.clone()))
            .await
            .into_response();
        let (status, body) = response_json(response).await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(body["roles"][0]["lastSeen"], expected);
        assert_eq!(state.db.read().await.characters[&72], ch);
    }
}

#[tokio::test]
async fn readiness_requires_initialized_reachable_postgresql() {
    let state = test_support::state();
    let (status, body) = response_json(readyz_handler(State(state)).await).await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(body, json!({"ok":false,"storage":"unavailable"}));
    assert_eq!(
        health_handler().await.into_response().status(),
        StatusCode::OK
    );
}

#[tokio::test]
async fn registration_storage_failure_rolls_back_and_retry_persists() {
    let state = test_support::state();
    state.save_db().await.unwrap();
    let before_disk = disk_bytes(&state).await;
    let before_id = state.db.read().await.next_account_id;
    let blocked_temp = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked_temp).await.unwrap();
    let request = json!({"username": "persist_register", "password": "secure-password"});
    let (status, body) =
        response_json(api_register(State(state.clone()), Json(request.clone())).await).await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(body["code"], "STORAGE_UNAVAILABLE");
    assert!(body.get("token").is_none());
    {
        let db = state.db.read().await;
        assert!(!db.accounts.contains_key("persist_register"));
        assert_eq!(db.next_account_id, before_id);
    }
    assert!(state.token_to_account.is_empty());
    assert_eq!(disk_bytes(&state).await, before_disk);
    tokio::fs::remove_dir(&blocked_temp).await.unwrap();
    let (status, body) =
        response_json(api_register(State(state.clone()), Json(request)).await).await;
    assert_eq!(status, StatusCode::OK);
    let token = body["token"].as_str().unwrap();
    assert_eq!(*state.token_to_account.get(token).unwrap(), before_id);
    let restarted = AppState::load(state.base_dir.clone()).unwrap();
    let db = restarted.db.read().await;
    let account = db.accounts.get("persist_register").unwrap();
    assert_eq!(account.id, before_id);
    assert_eq!(account.token, token);
    assert!(account.password.starts_with("$argon2id$"));
    assert_eq!(db.next_account_id, before_id + 1);
    assert_eq!(*restarted.token_to_account.get(token).unwrap(), before_id);
}

#[tokio::test]
async fn login_storage_failure_retains_token_tickets_and_legacy_password() {
    let state = test_support::state();
    let account_id = 71;
    let old_token = seed_account(&state, "persist_login", account_id).await;
    state.tickets.insert(
        "owned-ticket".into(),
        GateTicket {
            account_id,
            token: old_token.clone(),
        },
    );
    state.tickets.insert(
        "unrelated-ticket".into(),
        GateTicket {
            account_id: 72,
            token: "other-token".into(),
        },
    );
    state.save_db().await.unwrap();
    let before_disk = disk_bytes(&state).await;
    let blocked_temp = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked_temp).await.unwrap();
    let request = json!({"username": "persist_login", "password": "legacy-password"});
    let (status, body) =
        response_json(api_login(State(state.clone()), Json(request.clone())).await).await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(body["code"], "STORAGE_UNAVAILABLE");
    assert!(body.get("token").is_none());
    {
        let db = state.db.read().await;
        let account = db.accounts.get("persist_login").unwrap();
        assert_eq!(account.token, old_token);
        assert_eq!(account.password, "legacy-password");
    }
    assert_eq!(*state.token_to_account.get(&old_token).unwrap(), account_id);
    assert_eq!(state.token_to_account.len(), 1);
    assert!(state.tickets.contains_key("owned-ticket"));
    assert!(state.tickets.contains_key("unrelated-ticket"));
    assert_eq!(disk_bytes(&state).await, before_disk);
    tokio::fs::remove_dir(&blocked_temp).await.unwrap();
    let (status, body) = response_json(api_login(State(state.clone()), Json(request)).await).await;
    assert_eq!(status, StatusCode::OK);
    let token = body["token"].as_str().unwrap();
    assert_ne!(token, old_token);
    assert!(!state.token_to_account.contains_key(&old_token));
    assert_eq!(*state.token_to_account.get(token).unwrap(), account_id);
    assert!(!state.tickets.contains_key("owned-ticket"));
    assert!(state.tickets.contains_key("unrelated-ticket"));
    let restarted = AppState::load(state.base_dir.clone()).unwrap();
    let db = restarted.db.read().await;
    assert_eq!(db.accounts["persist_login"].token, token);
    assert!(db.accounts["persist_login"]
        .password
        .starts_with("$argon2id$"));
    assert!(!restarted.token_to_account.contains_key(&old_token));
    assert_eq!(*restarted.token_to_account.get(token).unwrap(), account_id);
}

#[tokio::test]
async fn password_storage_failure_retains_credentials_and_retry_rotates() {
    let state = test_support::state();
    let id = 81;
    let old_token = seed_account(&state, "persist_password", id).await;
    state.tickets.insert(
        "password-ticket".into(),
        GateTicket {
            account_id: id,
            token: old_token.clone(),
        },
    );
    state.save_db().await.unwrap();
    let before_disk = disk_bytes(&state).await;
    let blocked_temp = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked_temp).await.unwrap();
    let request = json!({"oldPassword": "legacy-password", "newPassword": "replacement-password"});
    let (status, body) = response_json(
        api_password(
            bearer_headers(&old_token),
            State(state.clone()),
            Json(request.clone()),
        )
        .await,
    )
    .await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(body["code"], "STORAGE_UNAVAILABLE");
    assert!(body.get("token").is_none());
    {
        let db = state.db.read().await;
        assert_eq!(db.accounts["persist_password"].password, "legacy-password");
        assert_eq!(db.accounts["persist_password"].token, old_token);
    }
    assert!(state.token_to_account.contains_key(&old_token));
    assert!(state.tickets.contains_key("password-ticket"));
    assert_eq!(disk_bytes(&state).await, before_disk);
    tokio::fs::remove_dir(&blocked_temp).await.unwrap();
    let (status, body) = response_json(
        api_password(
            bearer_headers(&old_token),
            State(state.clone()),
            Json(request),
        )
        .await,
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    let token = body["token"].as_str().unwrap();
    assert_ne!(token, old_token);
    assert!(!state.token_to_account.contains_key(&old_token));
    assert!(!state.tickets.contains_key("password-ticket"));
    assert_eq!(*state.token_to_account.get(token).unwrap(), id);
    let restarted = AppState::load(state.base_dir.clone()).unwrap();
    let password = restarted.db.read().await.accounts["persist_password"]
        .password
        .clone();
    assert!(verify_password("replacement-password", &password).await);
    assert!(!verify_password("legacy-password", &password).await);
    assert_eq!(*restarted.token_to_account.get(token).unwrap(), id);
}

#[tokio::test]
async fn character_creation_failure_does_not_publish_character_and_retry_persists() {
    let state = test_support::state();
    let id = 82;
    let token = seed_account(&state, "persist_character", id).await;
    state.save_db().await.unwrap();
    let before_disk = disk_bytes(&state).await;
    let blocked_temp = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked_temp).await.unwrap();
    let request = json!({"name": "DurableHero", "sect": "thaiHu", "root": "kim"});
    let (status, body) = response_json(
        api_create_character(
            bearer_headers(&token),
            State(state.clone()),
            Json(request.clone()),
        )
        .await,
    )
    .await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(body["code"], "STORAGE_UNAVAILABLE");
    assert!(!state.db.read().await.characters.contains_key(&id));
    assert_eq!(disk_bytes(&state).await, before_disk);
    tokio::fs::remove_dir(&blocked_temp).await.unwrap();
    let (status, _) = response_json(
        api_create_character(bearer_headers(&token), State(state.clone()), Json(request)).await,
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    let restarted = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        restarted.db.read().await.characters[&id]["name"],
        "DurableHero"
    );
}

#[tokio::test]
async fn registration_identifier_overflow_does_not_publish_account() {
    let state = test_support::state();
    state.db.write().await.next_account_id = u64::MAX;
    state.save_db().await.unwrap();
    let before_disk = disk_bytes(&state).await;
    let (status, body) = response_json(
        api_register(
            State(state.clone()),
            Json(json!({"username": "overflow_register", "password": "secure-password"})),
        )
        .await,
    )
    .await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert!(body.get("token").is_none());
    let db = state.db.read().await;
    assert_eq!(db.next_account_id, u64::MAX);
    assert!(!db.accounts.contains_key("overflow_register"));
    assert!(state.token_to_account.is_empty());
    assert_eq!(disk_bytes(&state).await, before_disk);
}
