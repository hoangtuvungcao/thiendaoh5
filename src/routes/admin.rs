use crate::config::ServerConfig;
use crate::routes::notify_online_account;
use crate::state::{AppState, GiftcodeRecord, PersistentDb};
use crate::ws::add_item_to_inventory;
use axum::{
    extract::{Path, Query, State},
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use chrono::Utc;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;

pub(super) fn record_admin_history(db: &mut PersistentDb, mut event: Value) {
    event["at"] = json!(Utc::now().timestamp_millis());
    db.admin_history.insert(0, event);
    db.admin_history.truncate(5000);
}

fn admin_error(message: &str) -> Response {
    (
        StatusCode::BAD_REQUEST,
        Json(json!({"ok": false, "error": message})),
    )
        .into_response()
}

pub async fn api_admin_server_config_get(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let cfg = state.config.read().await.clone();
    Json(cfg)
}

pub async fn api_admin_server_config_post(
    State(state): State<Arc<AppState>>,
    Json(new_cfg): Json<ServerConfig>,
) -> Response {
    if new_cfg.validate().is_err()
        || [
            &new_cfg.server_id,
            &new_cfg.server_name,
            &new_cfg.server_zone,
        ]
        .iter()
        .any(|value| value.trim().is_empty() || value.len() > 200)
        || new_cfg.starter.items.iter().any(|item| {
            !item["id"]
                .as_str()
                .is_some_and(|id| state.items_catalog.contains_key(id))
                || !item["qty"]
                    .as_i64()
                    .is_some_and(|qty| (1..=10_000).contains(&qty))
        })
    {
        return admin_error(
            "Cấu hình không hợp lệ. Kiểm tra giới hạn thông số, tên và vật phẩm tân thủ.",
        );
    }
    if state.persist_server_config(&new_cfg).await.is_err() {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    }
    {
        let mut db = state.db.write().await;
        db.tu_vi_rate = new_cfg.rates.tu_vi_kill_multiplier;
        db.full_realm_opening = new_cfg.world.full_realm_opening;
        record_admin_history(
            &mut db,
            json!({"action":"config", "description":"Cập nhật cấu hình máy chủ"}),
        );
    }
    {
        let mut config = state.config.write().await;
        *config = new_cfg.clone();
        state.set_quest_reward_multiplier(new_cfg.rates.tu_vi_quest_multiplier);
    }
    state.save_db().await;
    Json(json!({"ok": true, "config": new_cfg})).into_response()
}

pub async fn api_admin_overview(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    Json(json!({
        "accounts": db.accounts.len(),
        "characters": db.characters.len(),
        "online": state.active_sessions.len(),
        "banned": db.accounts.values().filter(|account| account.banned).count()
    }))
}

pub async fn api_admin_catalog(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let sects: Vec<Value> = state
        .sects_catalog
        .values()
        .map(|s| {
            json!({
                "id": s.get("id").and_then(|v| v.as_str()).unwrap_or(""),
                "name": s.get("name").and_then(|v| v.as_str()).unwrap_or("")
            })
        })
        .collect();
    let maps: Vec<Value> = state
        .maps
        .values()
        .map(|m| {
            json!({
                "id": m.get("id").and_then(|v| v.as_str()).unwrap_or(""),
                "name": m.get("name").and_then(|v| v.as_str()).unwrap_or("")
            })
        })
        .collect();
    Json(json!({
        "sects": sects,
        "maps": maps
    }))
}

pub async fn api_admin_items(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let items: Vec<Value> = state
        .items_catalog
        .values()
        .map(|it| {
            json!({
                "id": it.get("id").and_then(|v| v.as_str()).unwrap_or(""),
                "name": it.get("name").and_then(|v| v.as_str()).unwrap_or(""),
                "kind": it.get("kind").and_then(|v| v.as_str()).unwrap_or("material"),
                "slot": it.get("slot"),
                "tier": it.get("tier"),
                "sect": it.get("sect")
            })
        })
        .collect();
    Json(json!({"items": items}))
}

pub async fn api_admin_characters(
    Query(params): Query<HashMap<String, String>>,
    State(state): State<Arc<AppState>>,
) -> impl IntoResponse {
    let q = params
        .get("q")
        .map(|s| s.to_lowercase())
        .unwrap_or_default();
    let db = state.db.read().await;
    let mut list = Vec::new();
    for (acc_id, ch) in &db.characters {
        let name = ch.get("name").and_then(|v| v.as_str()).unwrap_or("");
        let username = db
            .accounts
            .values()
            .find(|a| a.id == *acc_id)
            .map(|a| a.username.as_str())
            .unwrap_or("daohuu");
        if !q.is_empty()
            && !name.to_lowercase().contains(&q)
            && !username.to_lowercase().contains(&q)
            && !acc_id.to_string().contains(&q)
        {
            continue;
        }
        list.push(json!({
            "account_id": acc_id,
            "accountId": acc_id,
            "username": username,
            "name": name,
            "sect": ch.get("sect").and_then(|v| v.as_str()).unwrap_or("thaiHu"),
            "realm": ch.get("realm").and_then(|v| v.as_i64()).unwrap_or(0),
            "layer": ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1),
            "power": ch.get("power").and_then(|v| v.as_i64()).unwrap_or(168),
            "map": ch.get("map").and_then(|v| v.as_str()).unwrap_or("vanKhe"),
            "online": state.active_sessions.contains_key(acc_id),
            "banned": db.accounts.values().find(|account| account.id == *acc_id).is_some_and(|account| account.banned)
        }));
    }
    Json(json!({"characters": list}))
}

pub async fn api_admin_character_detail(
    Path(acc_id): Path<u64>,
    State(state): State<Arc<AppState>>,
) -> Response {
    let db = state.db.read().await;
    if let Some(ch) = db.characters.get(&acc_id) {
        let username = db
            .accounts
            .values()
            .find(|a| a.id == acc_id)
            .map(|a| a.username.clone())
            .unwrap_or_else(|| "daohuu".to_string());
        let ban_reason = db.accounts.values().find(|a| a.id == acc_id).and_then(|a| {
            if a.banned {
                a.ban_reason.clone()
            } else {
                None
            }
        });
        (
            StatusCode::OK,
            Json(json!({
                "character": {
                    "account_id": acc_id,
                    "accountId": acc_id,
                    "username": username,
                    "name": ch.get("name").and_then(|v| v.as_str()).unwrap_or(""),
                    "sect": ch.get("sect").and_then(|v| v.as_str()).unwrap_or("thaiHu"),
                    "realm": ch.get("realm").and_then(|v| v.as_i64()).unwrap_or(0),
                    "layer": ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1),
                    "map": ch.get("map").and_then(|v| v.as_str()).unwrap_or("vanKhe"),
                    "data": ch
                },
                "online": state.active_sessions.contains_key(&acc_id),
                "banned": db.accounts.values().find(|account| account.id == acc_id).is_some_and(|account| account.banned),
                "banReason": ban_reason
            })),
        )
            .into_response()
    } else {
        (
            StatusCode::NOT_FOUND,
            Json(json!({"error": "Không tìm thấy nhân vật."})),
        )
            .into_response()
    }
}

pub async fn api_admin_character_action(
    Path(acc_id): Path<u64>,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let action = body
        .get("action")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();
    if ![
        "grant",
        "setCurrency",
        "item",
        "level",
        "heal",
        "skills",
        "cooldowns",
        "teleport",
    ]
    .contains(&action.as_str())
    {
        return admin_error("Thao tác quản trị không được hỗ trợ.");
    }
    if ["grant", "setCurrency"].contains(&action.as_str()) {
        let supported = [
            "linhThach",
            "tuVi",
            "skillFree",
            "attrFree",
            "xu",
            "phieu",
            "ngoc",
            "khoa",
            "ltThuong",
        ];
        if let Some(currency) = body.get("currency") {
            if !currency
                .as_str()
                .is_some_and(|key| supported.contains(&key))
                || !body["amount"]
                    .as_i64()
                    .is_some_and(|amount| (0..=1_000_000_000_000).contains(&amount))
            {
                return admin_error("Loại tiền hoặc số lượng không hợp lệ (0–1.000.000.000.000).");
            }
        } else if !supported.iter().any(|key| body.get(*key).is_some()) {
            return admin_error("Thiếu tài nguyên cần cập nhật.");
        }
        if supported.iter().any(|key| {
            body.get(*key).is_some_and(|value| {
                !value
                    .as_i64()
                    .is_some_and(|amount| (0..=1_000_000_000_000).contains(&amount))
            })
        }) {
            return admin_error("Số lượng tài nguyên phải là số nguyên không âm trong giới hạn.");
        }
    }
    if action == "item" {
        let id = body
            .get("itemId")
            .or_else(|| body.get("id"))
            .and_then(Value::as_str);
        let qty = match body.get("amount").or_else(|| body.get("qty")) {
            Some(value) => match value.as_i64() {
                Some(qty) => qty,
                None => return admin_error("Số lượng vật phẩm phải là số nguyên từ 1–10.000."),
            },
            None => 1,
        };
        if !id.is_some_and(|id| state.items_catalog.contains_key(id))
            || !(1..=10_000).contains(&qty)
        {
            return admin_error("Vật phẩm không tồn tại hoặc số lượng không hợp lệ (1–10.000).");
        }
    }
    if action == "level"
        && (!body["realm"]
            .as_i64()
            .is_some_and(|realm| (0..=10).contains(&realm))
            || !body["layer"]
                .as_i64()
                .is_some_and(|layer| (1..=9).contains(&layer)))
    {
        return admin_error("Cảnh giới phải từ 0–10 và tầng từ 1–9.");
    }
    if action == "teleport"
        && !body
            .get("mapId")
            .or_else(|| body.get("map"))
            .and_then(Value::as_str)
            .is_some_and(|id| state.maps.contains_key(id))
    {
        return admin_error("Bản đồ đích không tồn tại.");
    }
    let mut db = state.db.write().await;
    let mut character = match db.characters.get(&acc_id) {
        Some(c) => c.clone(),
        None => {
            return (
                StatusCode::NOT_FOUND,
                Json(json!({"error": "Không tìm thấy nhân vật."})),
            )
                .into_response()
        }
    };
    let ch = &mut character;

    let mut travel_map: Option<String> = None;

    match action.as_str() {
        "grant" | "setCurrency" => {
            let is_set = action == "setCurrency";
            if let (Some(cur_key), Some(amt)) = (
                body.get("currency").and_then(|v| v.as_str()),
                body.get("amount").and_then(|v| v.as_i64()),
            ) {
                match cur_key {
                    "linhThach" | "tuVi" | "skillFree" | "attrFree" => {
                        let cur = ch.get(cur_key).and_then(|v| v.as_i64()).unwrap_or(0);
                        let Some(value) = (if is_set {
                            Some(amt)
                        } else {
                            cur.checked_add(amt)
                        }) else {
                            return admin_error("Số dư tài nguyên vượt giới hạn.");
                        };
                        ch[cur_key] = json!(value);
                        if cur_key == "skillFree" {
                            let sp = ch.get("skillPoints").and_then(|v| v.as_i64()).unwrap_or(0);
                            let Some(value) = (if is_set {
                                Some(amt)
                            } else {
                                sp.checked_add(amt)
                            }) else {
                                return admin_error("Điểm kỹ năng vượt giới hạn.");
                            };
                            ch["skillPoints"] = json!(value);
                        } else if cur_key == "attrFree" {
                            let ap = ch.get("attrPoints").and_then(|v| v.as_i64()).unwrap_or(0);
                            let Some(value) = (if is_set {
                                Some(amt)
                            } else {
                                ap.checked_add(amt)
                            }) else {
                                return admin_error("Điểm tiềm năng vượt giới hạn.");
                            };
                            ch["attrPoints"] = json!(value);
                        }
                    }
                    "xu" | "phieu" | "ngoc" | "khoa" | "ltThuong" => {
                        let cur = ch["wallet"]
                            .get(cur_key)
                            .and_then(|v| v.as_i64())
                            .unwrap_or(0);
                        let Some(value) = (if is_set {
                            Some(amt)
                        } else {
                            cur.checked_add(amt)
                        }) else {
                            return admin_error("Số dư ví vượt giới hạn.");
                        };
                        ch["wallet"][cur_key] = json!(value);
                    }
                    _ => {}
                }
            }
            for k in ["linhThach", "tuVi"] {
                if let Some(v) = body.get(k).and_then(|x| x.as_i64()) {
                    let cur = ch.get(k).and_then(|x| x.as_i64()).unwrap_or(0);
                    let Some(value) = (if is_set { Some(v) } else { cur.checked_add(v) }) else {
                        return admin_error("Số dư tài nguyên vượt giới hạn.");
                    };
                    ch[k] = json!(value);
                }
            }
            for k in ["ngoc", "khoa", "phieu", "xu"] {
                if let Some(v) = body.get(k).and_then(|x| x.as_i64()) {
                    let cur = ch["wallet"].get(k).and_then(|x| x.as_i64()).unwrap_or(0);
                    let Some(value) = (if is_set { Some(v) } else { cur.checked_add(v) }) else {
                        return admin_error("Số dư ví vượt giới hạn.");
                    };
                    ch["wallet"][k] = json!(value);
                }
            }
        }
        "item" => {
            if let Some(item_id) = body
                .get("itemId")
                .or_else(|| body.get("id"))
                .and_then(|v| v.as_str())
            {
                let qty = body
                    .get("amount")
                    .or_else(|| body.get("qty"))
                    .and_then(|v| v.as_i64())
                    .unwrap_or(1);
                add_item_to_inventory(&state, ch, item_id, qty, false);
            }
        }
        "level" => {
            if let Some(r) = body.get("realm").and_then(|v| v.as_i64()) {
                ch["realm"] = json!(r.clamp(0, 10));
            }
            if let Some(l) = body.get("layer").and_then(|v| v.as_i64()) {
                ch["layer"] = json!(l.clamp(1, 9));
            }
        }
        "heal" => {
            let max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(500);
            let max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(200);
            ch["hp"] = json!(max_hp);
            ch["mp"] = json!(max_mp);
        }
        "skills" => {
            let sect = ch
                .get("sect")
                .and_then(|v| v.as_str())
                .unwrap_or("thaiHu")
                .to_string();
            for sk in state.skills_catalog.values() {
                if sk.get("sect").and_then(|v| v.as_str()) == Some(&sect) {
                    if let Some(sk_id) = sk.get("id").and_then(|v| v.as_str()) {
                        let max_lv = sk.get("maxLevel").and_then(|v| v.as_i64()).unwrap_or(20);
                        ch["skills"][sk_id] = json!(max_lv);
                    }
                }
            }
        }
        "cooldowns" => {
            ch["cooldowns"] = json!({});
        }
        "teleport" => {
            if let Some(map_id) = body
                .get("mapId")
                .or_else(|| body.get("map"))
                .and_then(|v| v.as_str())
            {
                if let Some(map_def) = state.maps.get(map_id) {
                    let spawn = map_def
                        .get("spawn")
                        .and_then(|v| v.as_array())
                        .cloned()
                        .unwrap_or_else(|| vec![json!(15.0), json!(15.0)]);
                    let sx = spawn.first().and_then(|v| v.as_f64()).unwrap_or(15.0);
                    let sy = spawn.get(1).and_then(|v| v.as_f64()).unwrap_or(15.0);
                    ch["map"] = json!(map_id);
                    ch["x"] = json!(sx);
                    ch["y"] = json!(sy);
                    travel_map = Some(map_id.to_string());
                }
            }
        }
        _ => {}
    }

    state.recalculate_character_stats(ch);
    let updated = ch.clone();
    db.characters.insert(acc_id, updated.clone());
    record_admin_history(
        &mut db,
        json!({
            "action": action,
            "accountId": acc_id,
            "currency": body.get("currency"),
            "amount": body.get("amount").or_else(|| body.get("qty")),
            "itemId": body.get("itemId").or_else(|| body.get("id")),
            "map": body.get("mapId").or_else(|| body.get("map"))
        }),
    );
    drop(db);

    if action == "cooldowns" {
        let rooms: Vec<_> = state
            .rooms
            .iter()
            .map(|entry| entry.value().clone())
            .collect();
        for room in rooms {
            let mut room = room.write().await;
            for player in room
                .players
                .values_mut()
                .filter(|player| player.account_id == acc_id)
            {
                player.skill_cooldowns.clear();
                player.last_attack_at = 0;
            }
        }
    }
    notify_online_account(&state, acc_id, &updated, travel_map.as_deref()).await;
    state.save_db().await;

    (
        StatusCode::OK,
        Json(json!({"ok": true, "online": state.active_sessions.contains_key(&acc_id), "character": updated})),
    )
        .into_response()
}

pub async fn api_admin_moderation(
    Path(acc_id): Path<u64>,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let action = body
        .get("action")
        .and_then(|v| v.as_str())
        .unwrap_or("unban");
    if !["ban", "unban"].contains(&action) {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let reason = body
        .get("reason")
        .and_then(|v| v.as_str())
        .map(|s| s.to_string());
    if reason.as_ref().is_some_and(|reason| reason.len() > 2000) {
        return admin_error("Lý do xử lý quá dài.");
    }
    let mut db = state.db.write().await;
    if let Some(acc) = db.accounts.values_mut().find(|a| a.id == acc_id) {
        acc.banned = action == "ban";
        acc.ban_reason = if acc.banned { reason.clone() } else { None };
    } else {
        return StatusCode::NOT_FOUND.into_response();
    }
    record_admin_history(
        &mut db,
        json!({"action": action, "accountId": acc_id, "reason": reason}),
    );
    drop(db);
    if action == "ban" {
        revoke_online_account(&state, acc_id).await;
    }
    state.save_db().await;
    Json(json!({"ok": true})).into_response()
}

async fn revoke_online_account(state: &AppState, account_id: u64) -> bool {
    {
        let mut db = state.db.write().await;
        let Some(account) = db.accounts.values_mut().find(|a| a.id == account_id) else {
            return false;
        };
        state.token_to_account.remove(&account.token);
        // This unissued token is replaced on the next password-authenticated login.
        account.token = format!("revoked_{}", uuid::Uuid::new_v4().simple());
    }
    state
        .tickets
        .retain(|_, ticket| ticket.account_id != account_id);
    state.active_sessions.remove(&account_id);
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect();
    for room in rooms {
        let mut room = room.write().await;
        room.players
            .retain(|_, player| player.account_id != account_id);
    }
    true
}

pub async fn api_admin_kick(
    Path(acc_id): Path<u64>,
    State(state): State<Arc<AppState>>,
) -> Response {
    if !revoke_online_account(&state, acc_id).await {
        return StatusCode::NOT_FOUND.into_response();
    }
    record_admin_history(
        &mut *state.db.write().await,
        json!({"action":"kick", "accountId":acc_id}),
    );
    state.save_db().await;
    Json(json!({"ok": true})).into_response()
}

pub async fn api_admin_rates_get(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    Json(json!({"tuVi": db.tu_vi_rate}))
}

pub async fn api_admin_rates_post(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> impl IntoResponse {
    let mut db = state.db.write().await;
    let rate = body
        .get("tuVi")
        .and_then(|v| v.as_f64())
        .unwrap_or(db.tu_vi_rate)
        .clamp(0.1, 1000.0);
    let mut cfg = state.config.write().await;
    let mut updated = cfg.clone();
    updated.rates.tu_vi_kill_multiplier = rate;
    if state.persist_server_config(&updated).await.is_err() {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    }
    *cfg = updated;
    db.tu_vi_rate = rate;
    drop(cfg);
    drop(db);
    state.save_db().await;
    Json(json!({"tuVi": rate})).into_response()
}

pub async fn api_admin_realm_opening_get(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    Json(json!({"full": db.full_realm_opening}))
}

pub async fn api_admin_realm_opening_post(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let Some(full) = body.get("full").and_then(Value::as_bool) else {
        return StatusCode::BAD_REQUEST.into_response();
    };
    {
        // Startup takes this setting from server_config.json, so changing only
        // runtime_db.json silently reverted the toggle after every restart.
        let mut config = state.config.write().await;
        let mut updated = config.clone();
        updated.world.full_realm_opening = full;
        if let Err(error) = state.persist_server_config(&updated).await {
            tracing::error!(%error, "Could not persist realm opening configuration");
            return StatusCode::INTERNAL_SERVER_ERROR.into_response();
        }
        *config = updated;
        state.db.write().await.full_realm_opening = full;
    }
    state.save_db().await;
    Json(json!({"full": full})).into_response()
}

pub async fn api_admin_sepay_config_get(State(state): State<Arc<AppState>>) -> Response {
    super::payment::admin_config_get(State(state)).await
}

pub async fn api_admin_sepay_config_post(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    super::payment::admin_config_post(State(state), Json(body)).await
}

pub async fn api_admin_giftcodes_get(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    let list: Vec<Value> = db
        .giftcodes
        .values()
        .map(|g| {
            json!({
                "code": g.code,
                "maxUses": g.max_uses,
                "usedCount": g.used_by.len(),
                "reward": {
                    "linhThach": g.linh_thach,
                    "ngoc": g.ngoc,
                    "items": g.items
                }
            })
        })
        .collect();
    Json(json!({"giftcodes": list}))
}

pub async fn api_admin_giftcodes_post(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let code = body
        .get("code")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_uppercase();
    if !(3..=64).contains(&code.len())
        || !code
            .bytes()
            .all(|ch| ch.is_ascii_uppercase() || ch.is_ascii_digit() || ch == b'_' || ch == b'-')
    {
        return admin_error("Giftcode cần 3–64 ký tự chữ, số, _ hoặc -.");
    }
    let reward = body.get("reward").cloned().unwrap_or_else(|| body.clone());
    let lt = reward
        .get("linhThach")
        .and_then(|v| v.as_i64())
        .unwrap_or(1000);
    let ngoc = reward.get("ngoc").and_then(|v| v.as_i64()).unwrap_or(100);
    let items = reward
        .get("items")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    if !(0..=1_000_000_000_000).contains(&lt)
        || !(0..=1_000_000_000_000).contains(&ngoc)
        || reward
            .get("linhThach")
            .is_some_and(|value| value.as_i64().is_none())
        || reward
            .get("ngoc")
            .is_some_and(|value| value.as_i64().is_none())
        || reward.get("items").is_some_and(|value| !value.is_array())
        || items.len() > 100
        || items.iter().any(|item| {
            !item["id"]
                .as_str()
                .is_some_and(|id| state.items_catalog.contains_key(id))
                || !item["qty"]
                    .as_i64()
                    .is_some_and(|qty| (1..=10_000).contains(&qty))
        })
    {
        return admin_error("Phần thưởng giftcode hoặc vật phẩm không hợp lệ.");
    }

    let mut db = state.db.write().await;
    let used_by = db
        .giftcodes
        .get(&code)
        .map(|existing| existing.used_by.clone())
        .unwrap_or_default();
    let max_uses = body
        .get("maxUses")
        .or_else(|| body.get("max_uses"))
        .and_then(Value::as_i64)
        .unwrap_or_else(|| {
            db.giftcodes
                .get(&code)
                .map(|gift| gift.max_uses)
                .unwrap_or(99999)
        });
    if !(-1..=1_000_000_000).contains(&max_uses)
        || body
            .get("maxUses")
            .is_some_and(|value| value.as_i64().is_none())
    {
        return admin_error("Giới hạn lượt dùng giftcode không hợp lệ.");
    }
    db.giftcodes.insert(
        code.clone(),
        GiftcodeRecord {
            code: code.clone(),
            items,
            linh_thach: lt,
            ngoc,
            max_uses,
            used_by,
        },
    );
    record_admin_history(&mut db, json!({"action":"giftcode_save", "code":code}));
    drop(db);
    state.save_db().await;
    Json(json!({"ok": true})).into_response()
}

pub async fn api_admin_giftcode_delete(
    Path(code): Path<String>,
    State(state): State<Arc<AppState>>,
) -> impl IntoResponse {
    let mut db = state.db.write().await;
    let code = code.to_uppercase();
    db.giftcodes.remove(&code);
    record_admin_history(&mut db, json!({"action":"giftcode_delete", "code":code}));
    drop(db);
    state.save_db().await;
    Json(json!({"ok": true}))
}

pub async fn api_admin_sepay_orders(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    let mut orders = Vec::new();
    let mut paid_amount = 0_i64;
    let mut paid_orders = 0_i64;
    let mut pending_count = 0_i64;
    let mut pending_amount = 0_i64;
    let mut delivered_count = 0_i64;
    let mut expired_count = 0_i64;
    let mut base_delivered = 0_i64;
    let mut bonus_sent = 0_i64;

    for o in db.orders.values() {
        if o.delivered {
            delivered_count += 1;
            paid_orders += 1;
            paid_amount += o.amount;
            base_delivered += o.phieu;
            bonus_sent += o.bonus_phieu;
        } else if o.status == "pending" && o.expires_at > Utc::now().timestamp_millis() {
            pending_count += 1;
            pending_amount += o.amount;
        } else if o.expires_at <= Utc::now().timestamp_millis() || o.status == "expired" {
            expired_count += 1;
        }
        orders.push(json!({
            "code": o.code,
            "account_id": o.account_id,
            "username": db.accounts.values().find(|account| account.id == o.account_id).map(|account| account.username.as_str()).unwrap_or(""),
            "character_name": o.character_name,
            "amount": o.amount,
            "phieu": o.phieu,
            "bonus_phieu": o.bonus_phieu,
            "status": o.status,
            "delivered": o.delivered,
            "created_at": o.created_at,
            "expires_at": o.expires_at,
            "deliverySource": o.delivery_source,
            "transactionId": o.transaction_id,
            "referenceCode": o.reference_code,
            "deliveredAt": o.delivered_at,
            "firstBonusApplied": o.first_bonus_applied
        }));
    }

    let total = orders.len();
    Json(json!({
        "orders": orders,
        "total": total,
        "page": 1,
        "pageSize": 10,
        "stats": {
            "total": total,
            "paidAmount": paid_amount,
            "paidOrders": paid_orders,
            "delivered": delivered_count,
            "paid": 0,
            "pending": pending_count,
            "pendingAmount": pending_amount,
            "expired": expired_count,
            "bonusSent": bonus_sent,
            "baseDelivered": base_delivered
        },
        "chart": []
    }))
}

pub async fn api_admin_sepay_order_detail(
    Path(code): Path<String>,
    State(state): State<Arc<AppState>>,
) -> Response {
    let db = state.db.read().await;
    if let Some(o) = db.orders.get(&code) {
        (
            StatusCode::OK,
            Json(json!({
                "order": {
                    "code": o.code,
                    "account_id": o.account_id,
                    "username": db.accounts.values().find(|account| account.id == o.account_id).map(|account| account.username.as_str()).unwrap_or(""),
                    "character_name": o.character_name,
                    "amount": o.amount,
                    "phieu": o.phieu,
                    "bonus_phieu": o.bonus_phieu,
                    "status": o.status,
                    "delivered": o.delivered,
                    "created_at": o.created_at,
                    "expires_at": o.expires_at,
                    "bank": o.bank,
                    "account": o.account,
                    "subAccount": o.sub_account,
                    "memo": o.memo,
                    "deliverySource": o.delivery_source,
                    "transactionId": o.transaction_id,
                    "referenceCode": o.reference_code,
                    "deliveredAt": o.delivered_at,
                    "firstBonusApplied": o.first_bonus_applied
                },
                "events": db.admin_history.iter().filter(|event| event["code"].as_str()==Some(&code)).take(100).cloned().collect::<Vec<_>>()
            })),
        )
            .into_response()
    } else {
        (
            StatusCode::NOT_FOUND,
            Json(json!({"error": "Không tìm thấy đơn nạp."})),
        )
            .into_response()
    }
}

pub async fn api_admin_sepay_approve(
    Path(code): Path<String>,
    State(state): State<Arc<AppState>>,
) -> Response {
    super::payment::approve_order(Path(code), State(state)).await
}

pub async fn api_admin_activities(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let dungeons = tokio::fs::read_to_string(state.base_dir.join("database/tables/dungeons.json")).await.ok()
        .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
        .map(|data| if let Some(entries) = data.as_object() { entries.values().map(|entry| json!({"id":entry["id"],"name":entry["name"],"minLevel":entry["minLevel"]})).collect::<Vec<_>>() } else { data.as_array().cloned().unwrap_or_default() })
        .unwrap_or_default();
    Json(json!({
        "readOnly": true,
        "activities": [
            {"id": "war", "name": "Chính Tà Chi Chiến", "group": "combat", "window": "activity", "timed": true},
            {"id": "tinhVuc", "name": "Tinh Vực Chiến", "group": "combat", "window": "tinhVuc", "timed": true},
            {"id": "thiDau", "name": "Thi Đấu Môn Phái", "group": "combat", "window": "thiDau", "timed": true},
            {"id": "arena", "name": "Luận Kiếm Đài", "group": "combat", "window": "arena", "timed": false},
            {"id": "daoHoa", "name": "Đạo Hỏa Tông Môn", "group": "guild", "window": "guildEvents", "timed": true},
            {"id": "siege", "name": "Linh Mạch Chiến", "group": "guild", "window": "guildEvents", "timed": true},
            {"id": "tongVan", "name": "Tông Vận", "group": "guild", "window": "guildEvents", "timed": false}
        ],
        "dungeons": dungeons
    }))
}

pub async fn api_admin_activity_action() -> impl IntoResponse {
    (
        StatusCode::NOT_IMPLEMENTED,
        Json(json!({"ok": false, "error": "Hoạt động này chưa được máy chủ hỗ trợ."})),
    )
}

pub async fn api_admin_activity_rewards() -> impl IntoResponse {
    Json(json!({"rewards": []}))
}

pub async fn api_admin_bots() -> impl IntoResponse {
    Json(json!({"bots": []}))
}

pub async fn api_admin_history(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let db = state.db.read().await;
    Json(json!({"history": db.admin_history}))
}

#[cfg(test)]
#[path = "runtime_configuration_tests.rs"]
mod runtime_configuration_tests;
