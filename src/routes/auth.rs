pub use super::client_release::{api_client_updates, api_client_version};
use crate::password::{hash_password, valid_password, verify_password};
use crate::routes::{authenticated_account, extract_bearer, resolve_origin_url};
use crate::state::{AccountRecord, AppState, GateTicket, CLIENT_VERSION};
use axum::{
    body::Bytes,
    extract::{Path, State},
    http::{header, HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use chrono::Utc;
use serde_json::{json, Value};
use std::sync::Arc;
#[cfg(test)]
use std::time::Duration;
use uuid::Uuid;

pub(super) static AUTH_WRITES: tokio::sync::Mutex<()> = tokio::sync::Mutex::const_new(());

#[derive(Debug)]
enum AuthMutationError {
    UsernameTaken,
    CredentialsChanged,
    AccountBanned(String),
    Rejected(StatusCode, Value),
}

impl std::fmt::Display for AuthMutationError {
    fn fmt(&self, formatter: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        formatter.write_str(match self {
            Self::UsernameTaken => "username already exists",
            Self::CredentialsChanged => "credentials changed",
            Self::AccountBanned(_) => "account banned",
            Self::Rejected(_, _) => "account request rejected",
        })
    }
}

impl std::error::Error for AuthMutationError {}

pub(super) fn auth_rejection((status, Json(body)): (StatusCode, Json<Value>)) -> anyhow::Error {
    anyhow::anyhow!(AuthMutationError::Rejected(status, body))
}

pub(super) fn auth_write_error(error: anyhow::Error) -> Response {
    match error.downcast_ref::<AuthMutationError>() {
        Some(AuthMutationError::UsernameTaken) => (
            StatusCode::CONFLICT,
            Json(json!({"error": "Tên đăng nhập đã tồn tại."})),
        )
            .into_response(),
        Some(AuthMutationError::CredentialsChanged) => (
            StatusCode::UNAUTHORIZED,
            Json(json!({"error": "Sai tên đăng nhập hoặc mật khẩu."})),
        )
            .into_response(),
        Some(AuthMutationError::AccountBanned(reason)) => (
            StatusCode::FORBIDDEN,
            Json(json!({"code": "ACCOUNT_BANNED", "error": reason})),
        )
            .into_response(),
        Some(AuthMutationError::Rejected(status, body)) => {
            (*status, Json(body.clone())).into_response()
        }
        None => {
            tracing::error!(%error, "Could not persist account operation");
            (
                StatusCode::SERVICE_UNAVAILABLE,
                Json(json!({
                    "code": "STORAGE_UNAVAILABLE",
                    "error": "Không thể lưu dữ liệu tài khoản, vui lòng thử lại."
                })),
            )
                .into_response()
        }
    }
}

pub(super) fn auth_session_changed() -> Response {
    (
        StatusCode::CONFLICT,
        Json(json!({
            "code": "ACCOUNT_CHANGED",
            "error": "Tài khoản đã thay đổi, vui lòng đăng nhập lại."
        })),
    )
        .into_response()
}

pub(super) async fn publish_auth_session(
    state: &AppState,
    username: &str,
    account_id: u64,
    previous_token: Option<&str>,
    token: &str,
    invalidate_tickets: bool,
) -> bool {
    // The canonical read guard prevents a credential writer from interleaving
    // with index publication. No session side effects happen before commit.
    let db = state.db.read().await;
    let current_matches = db.accounts.get(username).is_some_and(|account| {
        account.id == account_id && account.token == token && !account.banned
    });
    if let Some(previous_token) = previous_token {
        state.token_to_account.remove(previous_token);
    }
    if !current_matches {
        return false;
    }
    if invalidate_tickets {
        state
            .tickets
            .retain(|_, ticket| ticket.account_id != account_id);
    }
    state.token_to_account.insert(token.to_owned(), account_id);
    true
}

#[cfg(test)]
#[path = "auth_persistence_tests.rs"]
mod persistence_tests;
#[cfg(test)]
#[path = "voice_cache_tests.rs"]
mod voice_cache_tests;

fn valid_username(username: &str) -> bool {
    (3..=24).contains(&username.len())
        && username
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '_' | '-' | '.'))
}

fn valid_character_name(name: &str) -> bool {
    (2..=24).contains(&name.chars().count())
        && name
            .chars()
            .all(|c| c.is_alphanumeric() || matches!(c, ' ' | '_' | '-' | '.'))
}

fn valid_appearance(appearance: &Value) -> bool {
    appearance.is_object()
        && matches!(
            appearance
                .get("gender")
                .and_then(Value::as_str)
                .unwrap_or("nam"),
            "nam" | "nu"
        )
        && ["hair", "hairColor", "skin"].iter().all(|key| {
            appearance
                .get(*key)
                .map(|value| value.as_i64().is_some_and(|n| (0..=15).contains(&n)))
                .unwrap_or(true)
        })
}

fn ticket_is_fresh(ticket: &str) -> bool {
    ticket
        .strip_prefix("tkt_")
        .and_then(|s| s.split_once('_'))
        .and_then(|(at, _)| at.parse::<i64>().ok())
        .is_some_and(|at| (0..60_000).contains(&Utc::now().timestamp_millis().saturating_sub(at)))
}

pub async fn readyz_handler(State(state): State<Arc<AppState>>) -> Response {
    let Some(repository) = state.storage.read().await.clone() else {
        return (
            StatusCode::SERVICE_UNAVAILABLE,
            Json(json!({"ok":false,"storage":"unavailable"})),
        )
            .into_response();
    };
    match repository.check_ready().await {
        Ok(()) => (
            StatusCode::OK,
            Json(json!({"ok":true,"storage":"postgresql"})),
        )
            .into_response(),
        Err(error) => {
            tracing::warn!(%error, "Readiness check could not reach PostgreSQL");
            (
                StatusCode::SERVICE_UNAVAILABLE,
                Json(json!({"ok":false,"storage":"unavailable"})),
            )
                .into_response()
        }
    }
}

pub async fn health_handler() -> impl IntoResponse {
    Json(json!({
        "ok": true,
        "service": "thiendaoh5-rust-standalone",
        "version": CLIENT_VERSION
    }))
}

pub async fn api_geo() -> impl IntoResponse {
    Json(json!({"country": "VN"}))
}

pub async fn api_test_calendar(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    Json(json!({
        "realmOpening": { "full": db.full_realm_opening },
        "windows": {},
        "professionCalendar": [
            {"id": "tranhBaLuyenDan", "from": "2026-11-13 00:00", "to": "2026-11-15 23:59"},
            {"id": "tranhBaLuyenKhi", "from": "2026-11-27 00:00", "to": "2026-11-29 23:59"}
        ],
        "rewards": {}
    }))
}

pub async fn api_status(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let cfg = state.config.read().await.clone();
    let mut online = 0_usize;
    for r in state.rooms.iter() {
        if let Ok(room) = r.value().try_read() {
            online += room.players.len();
        }
    }
    Json(json!({
        "online": online,
        "ready": true,
        "draining": false,
        "cap": cfg.max_players_per_line.saturating_mul(cfg.lines_per_map as usize)
    }))
}

/// Public projection for the optional community buttons. Keep this separate
/// from the admin server-config response so operational settings never leak.
pub async fn api_community_config(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let config = state.config.read().await;
    (
        [(header::CACHE_CONTROL, "no-store")],
        Json(json!({
            "zalo_url": config.community.zalo_url,
            "discord_url": config.community.discord_url,
        })),
    )
}

pub async fn api_notices() -> impl IntoResponse {
    Json(json!({
        "list": [
            {
                "id": "welcome-rust-standalone",
                "title": "Thiên Kiếp Lục — Máy Chủ Rust Độc Lập",
                "body": "Chào mừng đạo hữu bước vào Thiên Kiếp Lục! Nhập giftcode TANTHU và THIENKIEPLUC trong mục Phúc Lợi để nhận Linh Thạch, Tiên Ngọc và Đan Dược tân thủ. Bấm nút 👑 GM / Admin bên trái hoặc truy cập /admin để mở Bảng Quản Trị Tiên Giới.",
                "from": "2026-11-20",
                "to": "2027-12-31",
                "popup": false
            }
        ]
    }))
}

pub async fn api_turnstile() -> impl IntoResponse {
    Json(json!({"siteKey": null}))
}

pub async fn api_google() -> impl IntoResponse {
    Json(json!({"clientId": null}))
}

pub async fn api_servers(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
) -> impl IntoResponse {
    let base_url = resolve_origin_url(&headers);
    let token = extract_bearer(&headers);
    let cfg = state.config.read().await.clone();
    let db = state.db.read().await;

    let mut account_val = Value::Null;
    let mut roles = Vec::new();

    if let Some(tok) = token {
        if let Some(acc_id) = state.token_to_account.get(&tok).map(|r| *r) {
            if let Some(acc) = db
                .accounts
                .values()
                .find(|a| a.id == acc_id && !a.banned && a.token == tok)
            {
                account_val = json!({
                    "username": acc.username,
                    "gamota": acc.gamota_user_id.is_some(),
                    "gamotaReal": acc.gamota_real,
                    "linkGift": false,
                    "last": cfg.server_id
                });
                if let Some(ch) = db.characters.get(&acc_id) {
                    roles.push(json!({
                        "sid": cfg.server_id,
                        "aid": acc_id,
                        "name": ch.get("name").and_then(|v| v.as_str()).unwrap_or(""),
                        "sect": ch.get("sect").and_then(|v| v.as_str()).unwrap_or("thaiHu"),
                        "gender": ch.get("appearance").and_then(|a| a.get("gender")).and_then(|v| v.as_str()).unwrap_or("nam"),
                        "realm": ch.get("realm").and_then(|v| v.as_i64()).unwrap_or(0),
                        "layer": ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1),
                        "power": ch.get("power").and_then(|v| v.as_i64()).unwrap_or(168),
                        "lastSeen": ch["lastSeen"].as_i64().unwrap_or(0).max(0)
                    }));
                }
            }
        }
    }

    Json(json!({
        "earlyAccess": false,
        "gate": true,
        "legacy": cfg.server_id,
        "self": {
            "id": cfg.server_id,
            "name": cfg.server_name
        },
        "list": [
            {
                "id": cfg.server_id,
                "name": cfg.server_name,
                "url": base_url,
                "visible": true,
                "state": "open",
                "open": 1700000000000_i64,
                "zone": cfg.server_zone,
                "tz": 7,
                "tag": "rec"
            }
        ],
        "account": account_val,
        "roles": roles
    }))
}

pub async fn api_register(State(state): State<Arc<AppState>>, Json(body): Json<Value>) -> Response {
    let username = body
        .get("username")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_lowercase();
    let password = body
        .get("password")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();

    if !valid_username(&username) {
        return (
            StatusCode::BAD_REQUEST,
            Json(json!({"error": "Tên đăng nhập phải từ 3–24 ký tự."})),
        )
            .into_response();
    }
    if username.starts_with("gm_") {
        return (
            StatusCode::BAD_REQUEST,
            Json(json!({"error": "Tên đăng nhập này được dành cho tài khoản Gamota."})),
        )
            .into_response();
    }
    if !valid_password(&password) {
        return (
            StatusCode::BAD_REQUEST,
            Json(json!({"error": "Mật khẩu phải từ 6–256 byte."})),
        )
            .into_response();
    }

    let password = match hash_password(&password).await {
        Ok(hash) => hash,
        Err(_) => return StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    };
    let _auth_guard = AUTH_WRITES.lock().await;
    let username_for_write = username.clone();
    let committed = state
        .mutate_persisted(move |db| {
            if db.accounts.contains_key(&username_for_write) {
                return Err(anyhow::anyhow!(AuthMutationError::UsernameTaken));
            }
            let id = db.next_account_id;
            let next_id = id
                .checked_add(1)
                .ok_or_else(|| anyhow::anyhow!("account identifier capacity exhausted"))?;
            let token = format!("tok_{}_{}", id, Uuid::new_v4().simple());
            let record = AccountRecord {
                id,
                username: username_for_write.clone(),
                password,
                token: token.clone(),
                banned: false,
                ban_reason: None,
                created_at: Utc::now().timestamp_millis(),
                gamota_user_id: None,
                gamota_real: false,
            };
            db.accounts.insert(username_for_write, record);
            db.next_account_id = next_id;
            Ok((id, token))
        })
        .await;
    match committed {
        Ok((id, token)) => {
            if !publish_auth_session(&state, &username, id, None, &token, false).await {
                return auth_session_changed();
            }
            (StatusCode::OK, Json(json!({"token": token}))).into_response()
        }
        Err(error) => auth_write_error(error),
    }
}

pub async fn api_login(State(state): State<Arc<AppState>>, Json(body): Json<Value>) -> Response {
    let username = body
        .get("username")
        .and_then(Value::as_str)
        .unwrap_or("")
        .trim()
        .to_lowercase();
    let password = body.get("password").and_then(Value::as_str).unwrap_or("");
    let snapshot = state.db.read().await.accounts.get(&username).cloned();
    let Some(acc) = snapshot else {
        return (
            StatusCode::UNAUTHORIZED,
            Json(json!({"error": "Sai tên đăng nhập hoặc mật khẩu."})),
        )
            .into_response();
    };
    if acc.banned {
        return (
            StatusCode::FORBIDDEN,
            Json(json!({
                "code": "ACCOUNT_BANNED",
                "error": acc.ban_reason.clone().unwrap_or_else(|| "Tài khoản đã bị khóa.".to_string())
            })),
        ).into_response();
    }
    if acc.is_gamota_only() || !verify_password(password, &acc.password).await {
        return (
            StatusCode::UNAUTHORIZED,
            Json(json!({"error": "Sai tên đăng nhập hoặc mật khẩu."})),
        )
            .into_response();
    }
    let upgraded = if acc.password.starts_with("$argon2id$") {
        None
    } else {
        hash_password(password).await.ok()
    };
    let token = format!("tok_{}_{}", acc.id, Uuid::new_v4().simple());
    let _auth_guard = AUTH_WRITES.lock().await;
    let username_for_write = username.clone();
    let token_for_write = token.clone();
    let committed = state
        .mutate_persisted(move |db| {
            let current = db
                .accounts
                .get_mut(&username_for_write)
                .ok_or_else(|| anyhow::anyhow!(AuthMutationError::CredentialsChanged))?;
            if current.banned {
                return Err(anyhow::anyhow!(AuthMutationError::AccountBanned(
                    current
                        .ban_reason
                        .clone()
                        .unwrap_or_else(|| "Tài khoản đã bị khóa.".to_string())
                )));
            }
            if current.id != acc.id || current.password != acc.password {
                return Err(anyhow::anyhow!(AuthMutationError::CredentialsChanged));
            }
            let old_token = current.token.clone();
            current.token = token_for_write;
            if let Some(hash) = upgraded {
                current.password = hash;
            }
            Ok((current.id, old_token, super::gamota::account_metadata(current)))
        })
        .await;
    match committed {
        Ok((id, old_token, account)) => {
            if !publish_auth_session(&state, &username, id, Some(&old_token), &token, true).await {
                return auth_session_changed();
            }
            (StatusCode::OK, Json(json!({"token": token, "account": account}))).into_response()
        }
        Err(error) => auth_write_error(error),
    }
}

pub async fn api_ticket(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let base_url = resolve_origin_url(&headers);
    let sid = body.get("sid").and_then(|v| v.as_str()).unwrap_or("s1");
    let acc_id = match authenticated_account(&headers, &state).await {
        Some(id) => id,
        None => {
            return (
                StatusCode::UNAUTHORIZED,
                Json(json!({"error": "Phiên đăng nhập hết hạn."})),
            )
                .into_response()
        }
    };
    if sid != state.config.read().await.server_id {
        return StatusCode::BAD_REQUEST.into_response();
    }
    state.tickets.retain(|key, _| ticket_is_fresh(key));
    let ticket = format!(
        "tkt_{}_{}",
        Utc::now().timestamp_millis(),
        Uuid::new_v4().simple()
    );
    state.tickets.insert(
        ticket.clone(),
        GateTicket {
            account_id: acc_id,
            // Bind the one-time ticket to the session that requested it. An
            // in-flight exchange must never return a later session's token.
            token: extract_bearer(&headers).unwrap_or_default(),
        },
    );
    (
        StatusCode::OK,
        Json(json!({
            "sid": sid,
            "url": base_url,
            "ticket": ticket
        })),
    )
        .into_response()
}

pub async fn api_session(State(state): State<Arc<AppState>>, Json(body): Json<Value>) -> Response {
    let tok = body
        .get("token")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();
    let mut headers = HeaderMap::new();
    let Ok(value) = format!("Bearer {tok}").parse() else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    headers.insert(header::AUTHORIZATION, value);
    if authenticated_account(&headers, &state).await.is_none() {
        return StatusCode::UNAUTHORIZED.into_response();
    }
    Json(json!({"token": tok})).into_response()
}

pub async fn api_gate_login(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let ticket = body.get("ticket").and_then(|v| v.as_str()).unwrap_or("");
    if !ticket_is_fresh(ticket) {
        return StatusCode::UNAUTHORIZED.into_response();
    }
    let ticket = match state.tickets.remove(ticket).map(|(_, ticket)| ticket) {
        Some(ticket) => ticket,
        None => {
            return (
                StatusCode::UNAUTHORIZED,
                Json(json!({"error": "Vé đăng nhập không hợp lệ."})),
            )
                .into_response()
        }
    };
    let db = state.db.read().await;
    if let Some(acc) = db
        .accounts
        .values()
        .find(|a| a.id == ticket.account_id && !a.banned && a.token == ticket.token)
    {
        return (StatusCode::OK, Json(json!({"token": acc.token}))).into_response();
    }
    (
        StatusCode::UNAUTHORIZED,
        Json(json!({"error": "Tài khoản không tồn tại."})),
    )
        .into_response()
}

pub async fn api_me(headers: HeaderMap, State(state): State<Arc<AppState>>) -> Response {
    let acc_id = match authenticated_account(&headers, &state).await {
        Some(id) => id,
        None => {
            return (
                StatusCode::UNAUTHORIZED,
                Json(json!({"error": "Chưa đăng nhập."})),
            )
                .into_response()
        }
    };

    let db = state.db.read().await;
    let account = db
        .accounts
        .values()
        .find(|account| account.id == acc_id)
        .map(super::gamota::account_metadata);
    let char_summary = db.characters.get(&acc_id).map(|ch| {
        json!({
            "name": ch.get("name").and_then(|v| v.as_str()).unwrap_or("Đạo Hữu"),
            "map": ch.get("map").and_then(|v| v.as_str()).unwrap_or("vanKhe"),
            "instance": ""
        })
    });

    (
        StatusCode::OK,
        Json(json!({
            "open": 1700000000000_i64,
            "sectsOff": [],
            "account": account,
            "character": char_summary
        })),
    )
        .into_response()
}

pub async fn api_create_character(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let acc_id = match authenticated_account(&headers, &state).await {
        Some(id) => id,
        None => {
            return (
                StatusCode::UNAUTHORIZED,
                Json(json!({"error": "Chưa đăng nhập."})),
            )
                .into_response()
        }
    };

    let name = body
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_string();
    let sect = body
        .get("sect")
        .and_then(|v| v.as_str())
        .unwrap_or("thaiHu")
        .to_string();
    let appearance = body
        .get("appearance")
        .cloned()
        .unwrap_or_else(|| json!({"gender": "nam", "hair": 0, "hairColor": 0, "skin": 0}));
    let root_elem = body.get("root").and_then(|v| v.as_str()).unwrap_or("");

    if !valid_character_name(&name)
        || !state.sects_catalog.contains_key(&sect)
        || (!root_elem.is_empty() && !["kim", "moc", "thuy", "hoa", "tho"].contains(&root_elem))
        || !valid_appearance(&appearance)
    {
        return (
            StatusCode::BAD_REQUEST,
            Json(json!({"code": "NAME_INVALID", "error": "Đạo hiệu phải từ 2–24 ký tự."})),
        )
            .into_response();
    }

    {
        let db = state.db.read().await;
        let name_taken = db.characters.iter().any(|(other_id, ch)| {
            *other_id != acc_id
                && ch
                    .get("name")
                    .and_then(|v| v.as_str())
                    .map(|s| s.eq_ignore_ascii_case(&name))
                    .unwrap_or(false)
        });
        if name_taken {
            return (
                StatusCode::CONFLICT,
                Json(json!({"code": "NAME_TAKEN", "error": "Đạo hiệu này đã có người sử dụng."})),
            )
                .into_response();
        }
    }

    let new_ch = state
        .build_new_character(acc_id, &name, &sect, &appearance, root_elem)
        .await;
    let _auth_guard = AUTH_WRITES.lock().await;
    let result = state
        .mutate_persisted(|db| {
            // Recheck all uniqueness constraints while holding the same write lock as insert.
            if db.characters.contains_key(&acc_id) {
                return Err(auth_rejection((
                    StatusCode::CONFLICT,
                    Json(json!({"error": "Tài khoản đã có nhân vật."})),
                )));
            }
            if db.characters.values().any(|ch| {
                ch.get("name")
                    .and_then(Value::as_str)
                    .is_some_and(|existing| existing.to_lowercase() == name.to_lowercase())
            }) {
                return Err(auth_rejection((
                    StatusCode::CONFLICT,
                    Json(json!({"code": "NAME_TAKEN"})),
                )));
            }
            db.characters.insert(acc_id, new_ch);

            Ok(())
        })
        .await;
    if let Err(error) = result {
        return auth_write_error(error);
    }

    (
        StatusCode::OK,
        Json(json!({
            "character": {
                "name": name,
                "map": "vanKhe",
                "instance": ""
            }
        })),
    )
        .into_response()
}

pub async fn api_password(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let Some(id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let old = body
        .get("oldPassword")
        .or_else(|| body.get("old"))
        .and_then(Value::as_str)
        .unwrap_or("");
    let new = body
        .get("newPassword")
        .or_else(|| body.get("next"))
        .and_then(Value::as_str)
        .unwrap_or("");
    if !valid_password(new) {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let snapshot = state
        .db
        .read()
        .await
        .accounts
        .values()
        .find(|account| account.id == id)
        .cloned();
    let Some(snapshot) = snapshot else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let bearer = extract_bearer(&headers).unwrap_or_default();
    if snapshot.banned
        || snapshot.is_gamota_only()
        || snapshot.token != bearer
        || !verify_password(old, &snapshot.password).await
    {
        return StatusCode::UNAUTHORIZED.into_response();
    }
    let Ok(hash) = hash_password(new).await else {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    };
    let token = format!("tok_{}_{}", id, Uuid::new_v4().simple());
    let _auth_guard = AUTH_WRITES.lock().await;
    let username = snapshot.username.clone();
    let token_for_write = token.clone();
    let committed = state
        .mutate_persisted(move |db| {
            let current = db
                .accounts
                .get_mut(&snapshot.username)
                .ok_or_else(|| anyhow::anyhow!(AuthMutationError::CredentialsChanged))?;
            if current.banned
                || current.id != id
                || current.password != snapshot.password
                || current.token != bearer
            {
                return Err(anyhow::anyhow!(AuthMutationError::CredentialsChanged));
            }
            let previous_token = current.token.clone();
            current.password = hash;
            current.token = token_for_write;
            Ok(previous_token)
        })
        .await;
    match committed {
        Ok(previous_token) => {
            if !publish_auth_session(&state, &username, id, Some(&previous_token), &token, true)
                .await
            {
                return auth_session_changed();
            }
            Json(json!({"ok": true, "token": token})).into_response()
        }
        Err(error) => auth_write_error(error),
    }
}

pub async fn api_rename(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let Some(acc_id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let name = body
        .get("name")
        .and_then(Value::as_str)
        .unwrap_or("")
        .trim();
    if !valid_character_name(name) {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let now = Utc::now().timestamp_millis();
    let result = state
        .mutate_persisted(|db| {
            if db.characters.iter().any(|(id, ch)| {
                *id != acc_id
                    && ch["name"]
                        .as_str()
                        .is_some_and(|other| other.to_lowercase() == name.to_lowercase())
            }) {
                anyhow::bail!("NAME_TAKEN");
            }
            let ch = db
                .characters
                .get_mut(&acc_id)
                .ok_or_else(|| anyhow::anyhow!("NO_CHARACTER"))?;
            let count = ch["rename"]["n"].as_i64().unwrap_or(0).max(0);
            let at = ch["rename"]["at"].as_i64().unwrap_or(0);
            if ch["rename"].is_object() && now < at.saturating_add(604_800_000) {
                anyhow::bail!("RENAME_COOLDOWN");
            }
            let cost = if count > 0 { 300 } else { 0 };
            let balance = ch["wallet"]["ngoc"].as_i64().unwrap_or(0);
            if balance < cost {
                anyhow::bail!("NOT_ENOUGH_NGOC");
            }
            if !ch["wallet"].is_object() {
                ch["wallet"] = json!({});
            }
            ch["wallet"]["ngoc"] = json!(balance - cost);
            ch["name"] = json!(name);
            ch["rename"] = json!({"n":count.saturating_add(1),"at":now});
            Ok(count.saturating_add(1))
        })
        .await;
    let rename_count = match result {
        Ok(count) => count,
        Err(error) => {
            let code = error.to_string();
            let status = match code.as_str() {
                "NAME_TAKEN" | "RENAME_COOLDOWN" => StatusCode::CONFLICT,
                "NO_CHARACTER" => StatusCode::NOT_FOUND,
                "NOT_ENOUGH_NGOC" => StatusCode::BAD_REQUEST,
                _ => StatusCode::INTERNAL_SERVER_ERROR,
            };
            return (status, Json(json!({"ok":false,"code":code}))).into_response();
        }
    };
    let rooms: Vec<_> = state.rooms.iter().map(|v| v.value().clone()).collect();
    for room in rooms {
        let mut room = room.write().await;
        let mut players = serde_json::Map::new();
        for (sid, p) in &mut room.players {
            if p.account_id == acc_id {
                p.name = name.to_string();
                players.insert(sid.clone(), crate::ws::serialize_player_entity(p));
                crate::ws::send_room_msg(
                    &p.tx,
                    "me",
                    json!({"name":name,"rename":{"n":rename_count,"at":now}}),
                );
            }
        }
        if !players.is_empty() {
            crate::ws::broadcast_room_packet(&room, &json!({"_op":"patch","players":players}));
        }
    }
    Json(json!({"ok": true})).into_response()
}

pub async fn api_push_get() -> impl IntoResponse {
    Json(
        json!({"key": "BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U"}),
    )
}

pub async fn api_push_post() -> impl IntoResponse {
    Json(json!({"ok": true}))
}

pub async fn api_voice_post(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    body: Bytes,
) -> Response {
    let Some(id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    if body.is_empty() || body.len() > crate::voice_cache::MAX_RECORDING_BYTES {
        return StatusCode::PAYLOAD_TOO_LARGE.into_response();
    }
    let recording_id = format!("voice_{id}_{}", Uuid::new_v4().simple());
    let accepted = state.voice_blobs.lock().await.insert(
        id,
        recording_id.clone(),
        &body,
        std::time::Instant::now(),
    );
    if !accepted {
        return StatusCode::PAYLOAD_TOO_LARGE.into_response();
    }
    Json(json!({"id": recording_id})).into_response()
}

pub async fn api_voice_get(Path(id): Path<String>, State(state): State<Arc<AppState>>) -> Response {
    let bytes = state
        .voice_blobs
        .lock()
        .await
        .get(&id, std::time::Instant::now());
    if let Some(bytes) = bytes {
        (
            StatusCode::OK,
            [(header::CONTENT_TYPE, "audio/webm")],
            bytes,
        )
            .into_response()
    } else {
        StatusCode::NOT_FOUND.into_response()
    }
}

pub async fn api_clienterr() -> impl IntoResponse {
    StatusCode::OK
}
