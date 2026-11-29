pub mod admin;
pub mod auth;
mod client_release;
pub mod database;
pub mod gamota;
pub mod payment;
#[cfg(test)]
mod security_tests;
pub mod static_files;

use crate::state::AppState;
use crate::ws::send_room_msg;
use axum::http::{header, HeaderMap};
use serde_json::{json, Value};

pub fn extract_bearer(headers: &HeaderMap) -> Option<String> {
    headers
        .get(header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok())
        .and_then(|s| s.strip_prefix("Bearer "))
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty())
}

pub fn resolve_origin_url(headers: &HeaderMap) -> String {
    if let Ok(origin) = std::env::var("PUBLIC_ORIGIN") {
        if (origin.starts_with("https://") || origin.starts_with("http://"))
            && !origin.contains(['\r', '\n'])
        {
            return origin.trim_end_matches('/').to_owned();
        }
    }
    if let Some(host) = headers.get(header::HOST).and_then(|v| v.to_str().ok()) {
        format!("http://{}", host)
    } else {
        "http://127.0.0.1:3000".to_string()
    }
}

pub async fn authenticated_account(headers: &HeaderMap, state: &AppState) -> Option<u64> {
    let token = extract_bearer(headers)?;
    let id = state.token_to_account.get(&token).map(|r| *r)?;
    let db = state.db.read().await;
    db.accounts
        .values()
        .find(|a| a.id == id && !a.banned && a.token == token)
        .map(|a| a.id)
}

pub async fn notify_online_account(
    state: &AppState,
    account_id: u64,
    me_val: &Value,
    travel_map: Option<&str>,
) {
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|entry| entry.value().clone())
        .collect();
    for room in rooms {
        let mut room = room.write().await;
        for p in room.players.values_mut() {
            if p.account_id == account_id {
                // Combat and periodic checkpoints use the in-room entity. Keep
                // it consistent so a heal/level change is not overwritten on
                // the next tick, even when the player remains connected.
                p.name = me_val["name"].as_str().unwrap_or(&p.name).to_owned();
                p.realm = me_val["realm"].as_i64().unwrap_or(p.realm);
                p.layer = me_val["layer"].as_i64().unwrap_or(p.layer);
                p.max_hp = me_val["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp);
                p.max_mp = me_val["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp);
                p.hp = me_val["hp"].as_i64().unwrap_or(p.hp);
                p.mp = me_val["mp"].as_i64().unwrap_or(p.mp);
                if p.hp > 0 {
                    p.dead_at = 0;
                }
                send_room_msg(&p.tx, "me", me_val.clone());
                if let Some(w) = me_val.get("wallet") {
                    send_room_msg(&p.tx, "wallet", w.clone());
                }
                if let Some(dest) = travel_map {
                    send_room_msg(
                        &p.tx,
                        "travel",
                        json!({"map": dest, "instance": "", "line": 1}),
                    );
                }
            }
        }
    }
}
