use super::auth::{
    auth_rejection, auth_session_changed, auth_write_error, publish_auth_session, AUTH_WRITES,
};
use super::{authenticated_account, extract_bearer};
use crate::gamota::VerifiedGamotaIdentity;
use crate::password::hash_password;
use crate::state::{AccountRecord, AppState};
use axum::{
    extract::State,
    http::{HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use chrono::Utc;
use serde_json::{json, Value};
use std::sync::Arc;
use uuid::Uuid;

#[cfg(test)]
#[path = "gamota_tests.rs"]
mod tests;

pub(super) fn account_metadata(account: &AccountRecord) -> Value {
    json!({
        "username": account.username,
        "gamota": account.gamota_user_id.is_some(),
        "gamotaReal": account.gamota_real,
        "linkGift": false
    })
}

fn rejection(status: StatusCode, code: &str, message: &str) -> anyhow::Error {
    auth_rejection((status, Json(json!({"code": code, "error": message}))))
}

fn invalid_identity(identity: &VerifiedGamotaIdentity) -> bool {
    identity.user_id.trim().is_empty() || identity.user_id.len() > 256
}

pub async fn api_gamota(State(state): State<Arc<AppState>>) -> Json<Value> {
    Json(state.gamota_config.read().await.public_config())
}

pub async fn api_gamota_login(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let config = state.gamota_config.read().await.clone();
    let identity = match config.verify(&body).await {
        Ok(identity) => identity,
        Err(error) => return error.response(),
    };
    login_verified(&state, identity).await
}

async fn login_verified(state: &Arc<AppState>, identity: VerifiedGamotaIdentity) -> Response {
    if invalid_identity(&identity) {
        return auth_write_error(rejection(
            StatusCode::UNAUTHORIZED,
            "GAMOTA_INVALID_IDENTITY",
            "Thông tin tài khoản Gamota không hợp lệ.",
        ));
    }
    let exists = state
        .db
        .read()
        .await
        .accounts
        .values()
        .any(|account| account.gamota_user_id.as_deref() == Some(identity.user_id.as_str()));
    // Provider-only credentials are never returned or accepted by password
    // authentication. Hash the random secret before taking a write lock.
    let new_password = if exists {
        None
    } else {
        match hash_password(&Uuid::new_v4().to_string()).await {
            Ok(password) => Some(password),
            Err(_) => return StatusCode::INTERNAL_SERVER_ERROR.into_response(),
        }
    };
    let _auth_guard = AUTH_WRITES.lock().await;
    let committed = state
        .mutate_persisted(move |db| {
            let existing_name = db
                .accounts
                .values()
                .find(|account| {
                    account.gamota_user_id.as_deref() == Some(identity.user_id.as_str())
                })
                .map(|account| account.username.clone());
            if let Some(username) = existing_name {
                let account = db.accounts.get_mut(&username).expect("resolved account");
                if account.banned {
                    return Err(rejection(
                        StatusCode::FORBIDDEN,
                        "ACCOUNT_BANNED",
                        account
                            .ban_reason
                            .as_deref()
                            .unwrap_or("Tài khoản đã bị khóa."),
                    ));
                }
                let previous_token = account.token.clone();
                account.token = format!("tok_{}_{}", account.id, Uuid::new_v4().simple());
                account.gamota_real |= identity.real;
                return Ok((account.clone(), Some(previous_token)));
            }
            let password = new_password.ok_or_else(|| {
                rejection(
                    StatusCode::CONFLICT,
                    "ACCOUNT_CHANGED",
                    "Tài khoản đã thay đổi, vui lòng đăng nhập lại.",
                )
            })?;
            let id = db.next_account_id;
            let next_id = id
                .checked_add(1)
                .ok_or_else(|| anyhow::anyhow!("account identifier capacity exhausted"))?;
            let mut username = format!("gm_{}", Uuid::new_v4().simple());
            while db.accounts.contains_key(&username) {
                username = format!("gm_{}", Uuid::new_v4().simple());
            }
            let account = AccountRecord {
                id,
                username: username.clone(),
                password,
                token: format!("tok_{}_{}", id, Uuid::new_v4().simple()),
                banned: false,
                ban_reason: None,
                created_at: Utc::now().timestamp_millis(),
                gamota_user_id: Some(identity.user_id),
                gamota_real: identity.real,
            };
            db.accounts.insert(username, account.clone());
            db.next_account_id = next_id;
            Ok((account, None))
        })
        .await;
    match committed {
        Ok((account, previous_token)) => {
            if !publish_auth_session(
                state,
                &account.username,
                account.id,
                previous_token.as_deref(),
                &account.token,
                true,
            )
            .await
            {
                return auth_session_changed();
            }
            Json(json!({
                "token": account.token,
                "account": account_metadata(&account),
                "gamota": true,
                "gamotaReal": account.gamota_real,
                "real": account.gamota_real
            }))
            .into_response()
        }
        Err(error) => auth_write_error(error),
    }
}

pub async fn api_gamota_link(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let Some(account_id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let bearer = extract_bearer(&headers).unwrap_or_default();
    let config = state.gamota_config.read().await.clone();
    let identity = match config.verify(&body).await {
        Ok(identity) => identity,
        Err(error) => return error.response(),
    };
    link_verified(&state, account_id, bearer, identity).await
}

async fn link_verified(
    state: &Arc<AppState>,
    account_id: u64,
    bearer: String,
    identity: VerifiedGamotaIdentity,
) -> Response {
    if invalid_identity(&identity) {
        return auth_write_error(rejection(
            StatusCode::UNAUTHORIZED,
            "GAMOTA_INVALID_IDENTITY",
            "Thông tin tài khoản Gamota không hợp lệ.",
        ));
    }
    let _auth_guard = AUTH_WRITES.lock().await;
    let committed = state
        .mutate_persisted(move |db| {
            let account = db
                .accounts
                .values()
                .find(|account| account.id == account_id)
                .ok_or_else(|| {
                    rejection(
                        StatusCode::UNAUTHORIZED,
                        "ACCOUNT_CHANGED",
                        "Vui lòng đăng nhập lại.",
                    )
                })?;
            if account.banned || account.token != bearer {
                return Err(rejection(
                    StatusCode::UNAUTHORIZED,
                    "ACCOUNT_CHANGED",
                    "Phiên đăng nhập đã hết hiệu lực.",
                ));
            }
            if account
                .gamota_user_id
                .as_deref()
                .is_some_and(|subject| subject != identity.user_id)
                || db.accounts.values().any(|other| {
                    other.id != account_id
                        && other.gamota_user_id.as_deref() == Some(identity.user_id.as_str())
                })
            {
                return Err(rejection(
                    StatusCode::CONFLICT,
                    "GAMOTA_ALREADY_LINKED",
                    "Tài khoản Gamota đã được liên kết với tài khoản khác.",
                ));
            }
            let username = account.username.clone();
            let account = db.accounts.get_mut(&username).expect("resolved account");
            account.gamota_user_id = Some(identity.user_id);
            account.gamota_real |= identity.real;
            Ok(account.clone())
        })
        .await;
    match committed {
        Ok(account) => Json(json!({
            "ok": true,
            "account": account_metadata(&account),
            "gamota": true,
            "gamotaReal": account.gamota_real,
            "real": account.gamota_real
        }))
        .into_response(),
        Err(error) => auth_write_error(error),
    }
}

pub async fn api_gamota_link_gift(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
) -> Response {
    if authenticated_account(&headers, &state).await.is_none() {
        return StatusCode::UNAUTHORIZED.into_response();
    }
    (
        StatusCode::NOT_IMPLEMENTED,
        Json(json!({
            "code": "GAMOTA_LINK_GIFT_UNAVAILABLE",
            "error": "Hiện chưa mở quà liên kết Gamota."
        })),
    )
        .into_response()
}
