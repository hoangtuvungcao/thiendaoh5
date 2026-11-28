use crate::state::AppState;
use axum::{
    extract::{Path, Query, State},
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::Mutex;

static CATALOG_WRITES: Mutex<()> = Mutex::const_new(());

const ADMIN_CATALOGS: &[(&str, &str)] = &[
    ("items", "Vật phẩm & trang bị"),
    ("monsters", "Yêu thú & Boss"),
    ("skills", "Kỹ năng môn phái"),
    ("quests", "Nhiệm vụ"),
    ("npcs", "NPC"),
    ("maps", "Bản đồ"),
    ("sects", "Tông môn"),
    ("realms", "Cảnh giới"),
    ("flying_swords", "Phi kiếm"),
    ("dungeons", "Bí cảnh & phụ bản"),
    ("effects", "Hiệu ứng"),
    ("elements", "Ngũ hành"),
    ("skill_traits", "Đặc tính kỹ năng"),
    ("cong_phap", "Công pháp"),
    ("mat_tich", "Mật tịch"),
    ("kinh_mach", "Kinh mạch"),
    ("nguyen_than", "Nguyên thần"),
    ("gia_vien", "Gia viên"),
    ("vip_topup_shop", "VIP & cửa hàng nạp"),
];

fn editable_catalog(name: &str) -> bool {
    ADMIN_CATALOGS.iter().any(|(catalog, _)| *catalog == name)
}

fn catalog_rows(value: Value) -> Vec<Value> {
    if let Some(rows) = value.as_array() {
        rows.clone()
    } else if let Some(object) = value.as_object() {
        object
            .iter()
            .map(|(key, value)| {
                if value.get("id").and_then(Value::as_str).is_some() {
                    value.clone()
                } else {
                    json!({"key":key,"data":value})
                }
            })
            .collect()
    } else {
        vec![value]
    }
}

#[cfg(test)]
fn replace_catalog_row(payload: &mut Value, key: &str, value: Value) -> bool {
    if let Some(rows) = payload.as_array_mut() {
        if let Some(existing) = rows
            .iter_mut()
            .find(|row| row.get("id").and_then(Value::as_str) == Some(key))
        {
            *existing = value;
            return true;
        }
    } else if let Some(entries) = payload.as_object_mut() {
        if entries.contains_key(key) {
            entries.insert(key.to_owned(), value);
            return true;
        }
    }
    false
}

pub async fn api_admin_db_tables(State(state): State<Arc<AppState>>) -> Response {
    let Some(repository) = state.storage.read().await.clone() else {
        return StatusCode::SERVICE_UNAVAILABLE.into_response();
    };
    let runtime_storage = "postgresql";
    let catalog_storage = runtime_storage;
    let sql_catalogs = {
        let names: Vec<&str> = ADMIN_CATALOGS.iter().map(|(name, _)| *name).collect();
        match repository.load_catalogs(&names).await {
            Ok(catalogs) => catalogs,
            Err(error) => {
                tracing::error!(%error, "Could not load editable catalogs from PostgreSQL");
                return StatusCode::INTERNAL_SERVER_ERROR.into_response();
            }
        }
    };
    let db = state.db.read().await;
    let mut tables = vec![
        json!({"id":"accounts", "label":"Tài khoản", "count":db.accounts.len(), "source":runtime_storage, "editable":false}),
        json!({"id":"characters", "label":"Nhân vật", "count":db.characters.len(), "source":runtime_storage, "editable":false}),
        json!({"id":"giftcodes", "label":"Mã quà tặng", "count":db.giftcodes.len(), "source":runtime_storage, "editable":false}),
    ];
    drop(db);
    for (id, label) in ADMIN_CATALOGS {
        let value = sql_catalogs.get(*id).cloned();
        if let Some(value) = value {
            let count = value
                .as_array()
                .map(Vec::len)
                .or_else(|| value.as_object().map(|object| object.len()))
                .unwrap_or(1);
            let source = "postgresql";
            tables
                .push(json!({"id":id,"label":label,"count":count,"source":source,"editable":true}));
        }
    }
    let response = json!({
        "runtime_storage": runtime_storage,
        "catalog_storage": catalog_storage,
        "tables": tables
    });
    Json(response).into_response()
}

pub async fn api_admin_db_table_rows(
    Path(name): Path<String>,
    Query(params): Query<HashMap<String, String>>,
    State(state): State<Arc<AppState>>,
) -> Response {
    let q = params
        .get("q")
        .map(|s| s.to_lowercase())
        .unwrap_or_default();
    let limit = params
        .get("limit")
        .and_then(|s| s.parse::<usize>().ok())
        .unwrap_or(80)
        .clamp(1, 300);
    let offset = params
        .get("offset")
        .and_then(|value| value.parse::<usize>().ok())
        .unwrap_or(0);

    let repository = state.storage.read().await.clone();
    let db = state.db.read().await;
    let mut all_rows: Vec<Value> = match name.as_str() {
        "accounts" => db
            .accounts
            .values()
            .map(|a| {
                json!({
                    "id": a.id,
                    "username": a.username,
                    "role": "player",
                    "banned": a.banned,
                    "ban_reason": a.ban_reason
                    ,"created_at": a.created_at
                })
            })
            .collect(),
        "characters" => db
            .characters
            .iter()
            .map(|(acc_id, ch)| {
                json!({
                    "account_id": acc_id,
                    "name": ch.get("name").and_then(|v| v.as_str()).unwrap_or(""),
                    "sect": ch.get("sect").and_then(|v| v.as_str()).unwrap_or(""),
                    "realm": ch.get("realm").and_then(|v| v.as_i64()).unwrap_or(0),
                    "layer": ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1),
                    "map": ch.get("map").and_then(|v| v.as_str()).unwrap_or(""),
                    "linhThach": ch.get("linhThach").and_then(|v| v.as_i64()).unwrap_or(0),
                    "tuVi": ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0),
                    "power": ch.get("power").and_then(|v| v.as_i64()).unwrap_or(168),
                    "wallet": ch.get("wallet")
                })
            })
            .collect(),
        "giftcodes" => db
            .giftcodes
            .values()
            .map(|g| {
                json!({
                    "code": g.code,
                    "linh_thach": g.linh_thach,
                    "ngoc": g.ngoc,
                    "items": g.items,
                    "max_uses": g.max_uses
                })
            })
            .collect(),
        "items" => state.items_catalog.values().cloned().collect(),
        "monsters" => state.monsters_catalog.values().cloned().collect(),
        "skills" => state.skills_catalog.values().cloned().collect(),
        "quests" => state.quests_catalog.clone(),
        "npcs" => state.npcs_catalog.values().cloned().collect(),
        "maps" => state.maps.values().cloned().collect(),
        "sects" => state.sects_catalog.values().cloned().collect(),
        "realms" => state.realms_catalog.clone(),
        other if editable_catalog(other) => vec![],
        _ => return StatusCode::NOT_FOUND.into_response(),
    };
    drop(db);

    // Show the persisted catalog, including changes pending a restart.
    if editable_catalog(&name) {
        let value = if let Some(repository) = repository.as_ref() {
            match repository.load_catalog(&name).await {
                Ok(value) => value,
                Err(error) => {
                    tracing::error!(%error, catalog = %name, "Could not load editable catalog from PostgreSQL");
                    return StatusCode::INTERNAL_SERVER_ERROR.into_response();
                }
            }
        } else {
            return StatusCode::SERVICE_UNAVAILABLE.into_response();
        };
        if let Some(value) = value {
            all_rows = catalog_rows(value);
        } else if repository.is_some() {
            // In PostgreSQL mode a missing SQL document must not be masked by
            // the stale file or in-memory catalog copy.
            all_rows.clear();
        }
    }
    all_rows.sort_by_key(|row| {
        row.get("id")
            .or_else(|| row.get("account_id"))
            .or_else(|| row.get("code"))
            .or_else(|| row.get("key"))
            .map(Value::to_string)
            .unwrap_or_default()
    });
    let total = all_rows.len();
    let filtered: Vec<Value> = all_rows
        .into_iter()
        .filter(|r: &Value| {
            if q.is_empty() {
                true
            } else {
                r.to_string().to_lowercase().contains(&q)
            }
        })
        .collect();
    let matched = filtered.len();
    let rows: Vec<Value> = filtered.into_iter().skip(offset).take(limit).collect();

    Json(json!({
        "table": name,
        "total": total,
        "returned": rows.len(),
        "matched": matched,
        "offset": offset,
        "editable": editable_catalog(&name),
        "rows": rows
    }))
    .into_response()
}

pub async fn api_admin_db_table_save(
    Path(name): Path<String>,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    if !editable_catalog(&name) {
        return (StatusCode::METHOD_NOT_ALLOWED, Json(json!({"ok": false, "error": "Bảng này không hỗ trợ ghi tại đây; dùng API quản trị tài khoản, nhân vật hoặc giftcode tương ứng."}))).into_response();
    }
    let _lock = CATALOG_WRITES.lock().await;
    let row = body.get("row").cloned().unwrap_or(body);
    if !row.is_object() {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let safe_name = name;
    let key = row
        .get("id")
        .or_else(|| row.get("key"))
        .or_else(|| row.get("code"))
        .and_then(|v| v.as_str())
        .map(|s| s.to_string());
    let Some(key) = key.filter(|s| !s.is_empty() && s.len() <= 128) else {
        return StatusCode::BAD_REQUEST.into_response();
    };
    let value = row.get("data").cloned().unwrap_or_else(|| row.clone());
    if state.storage.read().await.is_none() {
        return StatusCode::SERVICE_UNAVAILABLE.into_response();
    }
    let committed = state
        .mutate_persisted_with_catalog_row(
            |db| {
                super::admin::record_admin_history(
                    db,
                    json!({"action":"catalog_save", "table":safe_name, "key":key}),
                );
                Ok(())
            },
            &safe_name,
            &key,
            &value,
        )
        .await;
    if let Err(error) = committed {
        tracing::error!(%error, catalog = %safe_name, "Could not commit editable catalog row and audit");
        return StatusCode::SERVICE_UNAVAILABLE.into_response();
    }
    Json(json!({"ok": true, "saved_to": "postgresql", "restart_required": true})).into_response()
}

#[cfg(test)]
mod tests {
    use super::{api_admin_db_tables, catalog_rows, replace_catalog_row};
    use axum::{extract::State, response::IntoResponse};

    #[tokio::test]
    async fn database_catalog_requires_initialized_sql_storage() {
        let state = crate::state::test_support::state();
        let response = api_admin_db_tables(State(state)).await.into_response();
        assert_eq!(
            response.status(),
            axum::http::StatusCode::SERVICE_UNAVAILABLE
        );
    }

    #[test]
    fn catalog_row_replacement_preserves_array_and_object_shapes() {
        let mut array = serde_json::json!([
            {"id":"sword","name":"Old"},
            {"id":"potion","name":"Potion"}
        ]);
        assert!(replace_catalog_row(
            &mut array,
            "sword",
            serde_json::json!({"id":"sword","name":"New"})
        ));
        assert_eq!(array[0]["name"], "New");
        assert!(!replace_catalog_row(
            &mut array,
            "missing",
            serde_json::json!({"id":"missing"})
        ));

        let mut object = serde_json::json!({"sword":{"name":"Old"}});
        assert!(replace_catalog_row(
            &mut object,
            "sword",
            serde_json::json!({"name":"New"})
        ));
        assert_eq!(catalog_rows(object.clone())[0]["data"]["name"], "New");
        assert_eq!(object["sword"]["name"], "New");
    }
}
