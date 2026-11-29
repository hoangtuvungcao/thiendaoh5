use super::*;
use crate::routes::auth::{api_login, api_me, api_password, api_register, api_servers};
use crate::state::{test_support, GateTicket};
use axum::{body::to_bytes, http::header};
use std::{collections::HashMap, time::Duration};
use tokio::sync::{Mutex, Notify};

async fn mock_verifier(
    gate: Option<(Arc<Notify>, Arc<Notify>)>,
) -> (
    crate::gamota::GamotaConfig,
    Arc<Mutex<HashMap<String, String>>>,
    tokio::task::JoinHandle<()>,
) {
    let seen = Arc::new(Mutex::new(HashMap::new()));
    let recorded = seen.clone();
    let router = axum::Router::new().route(
        "/user",
        axum::routing::get(
            move |axum::extract::Query(query): axum::extract::Query<HashMap<String, String>>| {
                let recorded = recorded.clone();
                let gate = gate.clone();
                async move {
                    *recorded.lock().await = query;
                    if let Some((entered, released)) = gate {
                        entered.notify_one();
                        released.notified().await;
                    }
                    Json(json!({
                        "error_code":0,
                        "data":{"user_id":"mock-123","phone":"0123456789","real":true}
                    }))
                }
            },
        ),
    );
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let config = crate::gamota::GamotaConfig::for_test_url(&format!(
        "http://{}/user",
        listener.local_addr().unwrap()
    ));
    let task = tokio::spawn(async move { axum::serve(listener, router).await.unwrap() });
    (config, seen, task)
}

async fn response_json(response: Response) -> (StatusCode, Value) {
    let status = response.status();
    let bytes = to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
    let body = if bytes.is_empty() {
        Value::Null
    } else {
        serde_json::from_slice(&bytes).unwrap()
    };
    (status, body)
}

fn identity(user_id: &str) -> VerifiedGamotaIdentity {
    VerifiedGamotaIdentity {
        user_id: user_id.into(),
        real: false,
    }
}

fn headers(token: &str) -> HeaderMap {
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        format!("Bearer {token}").parse().unwrap(),
    );
    headers
}

async fn seed_account(state: &Arc<AppState>, username: &str, id: u64) -> String {
    let token = format!("local-token-{id}");
    let mut db = state.db.write().await;
    db.next_account_id = db.next_account_id.max(id + 1);
    db.accounts.insert(
        username.into(),
        AccountRecord {
            id,
            username: username.into(),
            password: "existing-local-password".into(),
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

#[tokio::test]
async fn first_gamota_login_is_durable_and_rotates_only_local_sessions() {
    let state = test_support::state();
    let (status, first) = response_json(login_verified(&state, identity("123456")).await).await;
    assert_eq!(status, StatusCode::OK);
    let first_token = first["token"].as_str().unwrap().to_owned();
    let username = first["account"]["username"].as_str().unwrap();
    assert!(username.starts_with("gm_"));
    assert_eq!(username.len(), 35);
    assert_eq!(first["account"]["gamota"], true);
    assert_eq!(first["account"]["gamotaReal"], false);
    assert_eq!(first["account"]["linkGift"], false);
    let account = state.db.read().await.accounts[username].clone();
    assert!(account.is_gamota_only());
    assert!(account.password.starts_with("$argon2id$"));
    assert_eq!(account.gamota_user_id.as_deref(), Some("123456"));
    assert_eq!(
        *state.token_to_account.get(&first_token).unwrap(),
        account.id
    );
    state.tickets.insert(
        "old-owned-ticket".into(),
        GateTicket {
            account_id: account.id,
            token: first_token.clone(),
        },
    );
    let character = json!({"name":"Existing Hero","wallet":{"ngoc":21,"phieu":83}});
    state
        .db
        .write()
        .await
        .characters
        .insert(account.id, character.clone());
    let (status, second) = response_json(login_verified(&state, identity("123456")).await).await;
    assert_eq!(status, StatusCode::OK);
    let second_token = second["token"].as_str().unwrap();
    assert_ne!(second_token, first_token);
    assert!(!state.token_to_account.contains_key(&first_token));
    assert!(!state.tickets.contains_key("old-owned-ticket"));
    {
        let db = state.db.read().await;
        assert_eq!(db.accounts.len(), 1);
        assert_eq!(db.accounts[username].id, account.id);
        assert_eq!(db.characters[&account.id], character);
    }
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    let db = reopened.db.read().await;
    assert_eq!(
        db.accounts[username].gamota_user_id.as_deref(),
        Some("123456")
    );
    assert_eq!(db.accounts[username].token, second_token);
    assert_eq!(db.characters[&account.id], character);
    drop(db);
    let (_, servers) = response_json(
        api_servers(headers(second_token), State(reopened.clone()))
            .await
            .into_response(),
    )
    .await;
    assert_eq!(servers["account"]["gamota"], true);
    assert_eq!(servers["account"]["gamotaReal"], false);
    let (_, me) = response_json(api_me(headers(second_token), State(reopened)).await).await;
    assert_eq!(me["account"], second["account"]);
}

#[tokio::test]
async fn concurrent_first_gamota_logins_create_one_account() {
    let state = test_support::state();
    let before_id = state.db.read().await.next_account_id;
    let (first, second) = tokio::join!(
        login_verified(&state, identity("same-subject")),
        login_verified(&state, identity("same-subject")),
    );
    assert_eq!(first.status(), StatusCode::OK);
    assert_eq!(second.status(), StatusCode::OK);
    let db = state.db.read().await;
    assert_eq!(db.accounts.len(), 1);
    assert_eq!(db.next_account_id, before_id + 1);
    let account = db.accounts.values().next().unwrap();
    assert_eq!(account.gamota_user_id.as_deref(), Some("same-subject"));
    assert_eq!(state.token_to_account.len(), 1);
    assert!(state.token_to_account.contains_key(&account.token));
}

#[tokio::test]
async fn first_login_racing_local_link_converges_without_orphans_or_wallet_reassignment() {
    let state = test_support::state();
    let local_token = seed_account(&state, "racing_local", 71).await;
    let character = json!({"name":"Race Owner","wallet":{"phieu":987,"ngoc":123}});
    state
        .db
        .write()
        .await
        .characters
        .insert(71, character.clone());
    let (login, link) = tokio::join!(
        login_verified(&state, identity("racing-subject")),
        link_verified(&state, 71, local_token.clone(), identity("racing-subject")),
    );
    let (status, login) = response_json(login).await;
    assert_eq!(status, StatusCode::OK);
    let token = login["token"].as_str().unwrap();
    let db = state.db.read().await;
    let owners: Vec<_> = db
        .accounts
        .values()
        .filter(|account| account.gamota_user_id.as_deref() == Some("racing-subject"))
        .collect();
    assert_eq!(owners.len(), 1);
    let owner = owners[0];
    assert_eq!(*state.token_to_account.get(token).unwrap(), owner.id);
    assert_eq!(owner.token, token);
    if link.status() == StatusCode::OK {
        assert_eq!(owner.id, 71);
        assert_eq!(db.accounts.len(), 1);
        assert_eq!(db.next_account_id, 72);
    } else {
        assert_eq!(link.status(), StatusCode::CONFLICT);
        assert_ne!(owner.id, 71);
        assert_eq!(db.accounts.len(), 2);
        assert_eq!(db.next_account_id, 73);
        assert_eq!(db.accounts["racing_local"].token, local_token);
    }
    assert_eq!(db.accounts["racing_local"].id, 71);
    assert_eq!(
        db.accounts["racing_local"].password,
        "existing-local-password"
    );
    assert_eq!(db.characters.len(), 1);
    assert_eq!(db.characters[&71], character);
}

#[tokio::test]
async fn linking_preserves_existing_account_character_password_and_bearer() {
    let state = test_support::state();
    let token = seed_account(&state, "existing_local", 71).await;
    let character = json!({"name":"Local Hero","wallet":{"phieu":991,"khoa":74}});
    state
        .db
        .write()
        .await
        .characters
        .insert(71, character.clone());
    let before = state.db.read().await.accounts["existing_local"].clone();
    for _ in 0..2 {
        let (status, body) = response_json(
            link_verified(&state, 71, token.clone(), identity("owned-subject")).await,
        )
        .await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(body["account"]["username"], "existing_local");
        assert_eq!(body["gamota"], true);
        assert_eq!(body["real"], false);
        assert!(body.get("token").is_none());
    }
    {
        let db = state.db.read().await;
        let account = &db.accounts["existing_local"];
        assert_eq!(account.id, before.id);
        assert_eq!(account.password, before.password);
        assert_eq!(account.token, before.token);
        assert_eq!(account.created_at, before.created_at);
        assert!(!account.is_gamota_only());
        assert_eq!(db.characters[&71], character);
    }
    let (status, _) = response_json(
        api_login(
            State(state.clone()),
            Json(json!({"username":"existing_local","password":"existing-local-password"})),
        )
        .await,
    )
    .await;
    assert_eq!(
        status,
        StatusCode::OK,
        "linked local credentials still work"
    );
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        reopened.db.read().await.accounts["existing_local"]
            .gamota_user_id
            .as_deref(),
        Some("owned-subject")
    );
    assert_eq!(reopened.db.read().await.characters[&71], character);
}

#[tokio::test]
async fn same_gamota_identity_cannot_link_to_two_owners_or_replace_a_link() {
    let state = test_support::state();
    let first = seed_account(&state, "first_local", 71).await;
    let second = seed_account(&state, "second_local", 72).await;
    let (a, b) = tokio::join!(
        link_verified(&state, 71, first.clone(), identity("unique-subject")),
        link_verified(&state, 72, second.clone(), identity("unique-subject")),
    );
    assert_eq!(
        [a.status(), b.status()]
            .iter()
            .filter(|status| **status == StatusCode::OK)
            .count(),
        1
    );
    assert!([a.status(), b.status()].contains(&StatusCode::CONFLICT));
    let owner = state
        .db
        .read()
        .await
        .accounts
        .values()
        .find(|account| account.gamota_user_id.is_some())
        .unwrap()
        .clone();
    let (status, body) = response_json(
        link_verified(
            &state,
            owner.id,
            owner.token.clone(),
            identity("replacement-subject"),
        )
        .await,
    )
    .await;
    assert_eq!(status, StatusCode::CONFLICT);
    assert_eq!(body["code"], "GAMOTA_ALREADY_LINKED");
    let db = state.db.read().await;
    assert_eq!(
        db.accounts
            .values()
            .filter(|account| account.gamota_user_id.is_some())
            .count(),
        1
    );
    assert_eq!(
        db.accounts[&owner.username].gamota_user_id.as_deref(),
        Some("unique-subject")
    );
}

#[tokio::test]
async fn revoked_bearer_and_banned_accounts_cannot_link_or_login() {
    let state = test_support::state();
    let old = seed_account(&state, "revoked_local", 71).await;
    state
        .db
        .write()
        .await
        .accounts
        .get_mut("revoked_local")
        .unwrap()
        .token = "new-session".into();
    let (status, _) =
        response_json(link_verified(&state, 71, old, identity("never-linked")).await).await;
    assert_eq!(status, StatusCode::UNAUTHORIZED);
    {
        let mut db = state.db.write().await;
        let account = db.accounts.get_mut("revoked_local").unwrap();
        assert!(account.gamota_user_id.is_none());
        account.banned = true;
        account.gamota_user_id = Some("banned-subject".into());
    }
    let before = state.db.read().await.clone();
    let (status, body) =
        response_json(login_verified(&state, identity("banned-subject")).await).await;
    assert_eq!(status, StatusCode::FORBIDDEN);
    assert_eq!(body["code"], "ACCOUNT_BANNED");
    let response =
        link_verified(&state, 71, "new-session".into(), identity("banned-subject")).await;
    assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    assert_eq!(*state.db.read().await, before);
}

#[tokio::test]
async fn failed_first_login_or_link_publishes_nothing_and_retry_succeeds() {
    let state = test_support::state();
    let before_id = state.db.read().await.next_account_id;
    state.set_test_persist_failure(true);
    let (status, body) =
        response_json(login_verified(&state, identity("rollback-new")).await).await;
    assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(body["code"], "STORAGE_UNAVAILABLE");
    assert!(body.get("token").is_none());
    assert!(state.db.read().await.accounts.is_empty());
    assert_eq!(state.db.read().await.next_account_id, before_id);
    assert!(state.token_to_account.is_empty());
    state.set_test_persist_failure(false);
    assert_eq!(
        login_verified(&state, identity("rollback-new"))
            .await
            .status(),
        StatusCode::OK
    );

    let token = seed_account(&state, "rollback_local", 71).await;
    state.set_test_persist_failure(true);
    let response = link_verified(&state, 71, token.clone(), identity("rollback-link")).await;
    assert_eq!(response.status(), StatusCode::SERVICE_UNAVAILABLE);
    assert!(state.db.read().await.accounts["rollback_local"]
        .gamota_user_id
        .is_none());
    assert!(state.token_to_account.contains_key(&token));
    state.set_test_persist_failure(false);
    assert_eq!(
        link_verified(&state, 71, token, identity("rollback-link"))
            .await
            .status(),
        StatusCode::OK
    );
}

#[tokio::test]
async fn failed_repeat_login_retains_previous_token_and_tickets() {
    let state = test_support::state();
    let (_, first) =
        response_json(login_verified(&state, identity("existing-subject")).await).await;
    let token = first["token"].as_str().unwrap().to_owned();
    let account_id = *state.token_to_account.get(&token).unwrap();
    state.tickets.insert(
        "retained-ticket".into(),
        GateTicket {
            account_id,
            token: token.clone(),
        },
    );
    state.set_test_persist_failure(true);
    assert_eq!(
        login_verified(&state, identity("existing-subject"))
            .await
            .status(),
        StatusCode::SERVICE_UNAVAILABLE
    );
    assert!(state.token_to_account.contains_key(&token));
    assert!(state.tickets.contains_key("retained-ticket"));
    assert_eq!(
        state
            .db
            .read()
            .await
            .accounts
            .values()
            .next()
            .unwrap()
            .token,
        token
    );
}

#[tokio::test]
async fn provider_only_accounts_cannot_use_or_create_password_credentials() {
    let state = test_support::state();
    let (_, body) = response_json(login_verified(&state, identity("provider-only")).await).await;
    let username = body["account"]["username"].as_str().unwrap().to_owned();
    let token = body["token"].as_str().unwrap();
    // Even possession of a stored test password cannot enable local auth.
    state
        .db
        .write()
        .await
        .accounts
        .get_mut(&username)
        .unwrap()
        .password = "known-test-password".into();
    let response = api_login(
        State(state.clone()),
        Json(json!({"username":username,"password":"known-test-password"})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    let response = api_password(
        headers(token),
        State(state.clone()),
        Json(json!({"oldPassword":"known-test-password","newPassword":"new-test-password"})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    assert_eq!(
        state.db.read().await.accounts[&username].password,
        "known-test-password"
    );
    let response = api_register(
        State(state),
        Json(json!({"username":"gm_reserved","password":"valid-test-password"})),
    )
    .await;
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
}

#[tokio::test]
async fn disabled_gamota_and_link_gifts_never_create_accounts_or_rewards() {
    let state = test_support::state();
    *state.gamota_config.write().await = crate::gamota::GamotaConfig::default();
    let config = api_gamota(State(state.clone())).await.0;
    assert_eq!(config["enabled"], false);
    assert_eq!(config["pay"], false);
    assert_eq!(config["linkGift"], false);
    let response = api_gamota_login(
        State(state.clone()),
        Json(json!({"userId":"forged","verifyToken":"unverified","real":true})),
    )
    .await;
    assert!(!response.status().is_success());
    assert!(state.db.read().await.accounts.is_empty());
    let token = seed_account(&state, "no_gift", 71).await;
    let before = state.db.read().await.clone();
    assert_eq!(
        api_gamota_link_gift(headers(&token), State(state.clone()))
            .await
            .status(),
        StatusCode::NOT_IMPLEMENTED
    );
    assert_eq!(*state.db.read().await, before);
}

#[tokio::test]
async fn verified_http_proof_links_then_logs_into_the_original_owner_without_trusting_real_claims()
{
    let state = test_support::state();
    let token = seed_account(&state, "http_local", 71).await;
    let character = json!({"name":"HTTP Hero","wallet":{"ngoc":71,"phieu":91}});
    state
        .db
        .write()
        .await
        .characters
        .insert(71, character.clone());
    let (config, seen, task) = mock_verifier(None).await;
    *state.gamota_config.write().await = config;
    let forged = json!({"userId":"mock-123","verifyToken":"not-proof","real":true});
    let response = api_gamota_login(State(state.clone()), Json(forged)).await;
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
    assert!(seen.lock().await.is_empty());
    let proof = json!({
        "userId":"mock-123",
        "accessToken":"upstream-secret-proof",
        "verifyToken":"browser-verify-token",
        "real":true,
        "loginType":"login_gig"
    });
    let (status, linked) = response_json(
        api_gamota_link(headers(&token), State(state.clone()), Json(proof.clone())).await,
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(linked["account"]["username"], "http_local");
    assert_eq!(linked["real"], false);
    let (status, logged_in) =
        response_json(api_gamota_login(State(state.clone()), Json(proof)).await).await;
    assert_eq!(status, StatusCode::OK);
    let local_session = logged_in["token"].as_str().unwrap();
    assert_ne!(local_session, token);
    assert_eq!(*state.token_to_account.get(local_session).unwrap(), 71);
    assert_eq!(logged_in["account"], linked["account"]);
    assert_eq!(logged_in["gamotaReal"], false);
    assert_eq!(
        seen.lock().await.get("access_token").map(String::as_str),
        Some("upstream-secret-proof")
    );
    let db = state.db.read().await;
    assert_eq!(db.accounts.len(), 1);
    assert_eq!(db.characters[&71], character);
    assert!(!serde_json::to_string(&*db)
        .unwrap()
        .contains("upstream-secret-proof"));
    drop(db);
    let disk = std::fs::read_to_string(state.data_dir.join("runtime_db.json")).unwrap();
    assert!(!disk.contains("upstream-secret-proof"));
    assert!(!disk.contains("browser-verify-token"));
    task.abort();
}

#[tokio::test]
async fn session_rotation_during_upstream_verification_rejects_link_without_holding_auth_locks() {
    let state = test_support::state();
    let token = seed_account(&state, "inflight_local", 71).await;
    let entered = Arc::new(Notify::new());
    let released = Arc::new(Notify::new());
    let (config, _, server) = mock_verifier(Some((entered.clone(), released.clone()))).await;
    *state.gamota_config.write().await = config;
    let request_state = state.clone();
    let request_token = token.clone();
    let request = tokio::spawn(async move {
        api_gamota_link(
            headers(&request_token),
            State(request_state),
            Json(json!({"userId":"mock-123","accessToken":"inflight-proof"})),
        )
        .await
    });
    tokio::time::timeout(Duration::from_secs(2), entered.notified())
        .await
        .unwrap();
    let guard = tokio::time::timeout(Duration::from_millis(200), AUTH_WRITES.lock())
        .await
        .expect("upstream verification must not hold the auth write lock");
    state
        .mutate_persisted(|db| {
            db.accounts.get_mut("inflight_local").unwrap().token = "rotated-during-proof".into();
            Ok(())
        })
        .await
        .unwrap();
    state.token_to_account.remove(&token);
    state
        .token_to_account
        .insert("rotated-during-proof".into(), 71);
    drop(guard);
    released.notify_one();
    let response = request.await.unwrap();
    assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    assert!(state.db.read().await.accounts["inflight_local"]
        .gamota_user_id
        .is_none());
    assert!(!state.token_to_account.contains_key(&token));
    assert!(state.token_to_account.contains_key("rotated-during-proof"));
    server.abort();
}
