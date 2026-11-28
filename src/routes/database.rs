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
use tokio::io::AsyncWriteExt;
use tokio::sync::Mutex;
use uuid::Uuid;

static CATALOG_WRITES: Mutex<()> = Mutex::const_new(());

fn editable_catalog(name: &str) -> bool {
    matches!(
        name,
        "items"
            | "monsters"
            | "skills"
            | "quests"
            | "npcs"
            | "maps"
            | "sects"
            | "realms"
            | "flying_swords"
            | "dungeons"
            | "effects"
            | "elements"
            | "skill_traits"
            | "cong_phap"
            | "mat_tich"
            | "kinh_mach"
            | "nguyen_than"
            | "gia_vien"
            | "vip_topup_shop"
    )
}

pub async fn api_admin_db_tables(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let runtime_storage = if state.storage.read().await.is_some() {
        "postgresql"
    } else {
        "json"
    };
    let db = state.db.read().await;
    let mut tables = vec![
        json!({"id":"accounts", "label":"Tài khoản", "count":db.accounts.len(), "source":runtime_storage, "editable":false}),
        json!({"id":"characters", "label":"Nhân vật", "count":db.characters.len(), "source":runtime_storage, "editable":false}),
        json!({"id":"giftcodes", "label":"Mã quà tặng", "count":db.giftcodes.len(), "source":runtime_storage, "editable":false}),
    ];
    drop(db);
    for (id, label) in [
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
    ] {
        let path = state
            .base_dir
            .join("database/tables")
            .join(format!("{id}.json"));
        if let Some(value) = tokio::fs::read_to_string(path)
            .await
            .ok()
            .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
        {
            let count = value
                .as_array()
                .map(Vec::len)
                .or_else(|| value.as_object().map(|object| object.len()))
                .unwrap_or(1);
            tables.push(json!({"id":id,"label":label,"count":count,"source":format!("database/tables/{id}.json"),"editable":true}));
        }
    }
    Json(json!({
        "runtime_storage": runtime_storage,
        "tables_dir": "database/tables/",
        "tables": tables
    }))
}

pub async fn api_admin_db_table_rows(
    Path(name): Path<String>,
    Query(params): Query<HashMap<String, String>>,
    State(state): State<Arc<AppState>>,
) -> impl IntoResponse {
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
        other => {
            let safe_name: String = other
                .chars()
                .filter(|c| c.is_ascii_alphanumeric() || *c == '_')
                .collect();
            let table_path = state
                .base_dir
                .join("database")
                .join("tables")
                .join(format!("{}.json", safe_name));
            if let Ok(raw) = tokio::fs::read_to_string(&table_path).await {
                if let Ok(val) = serde_json::from_str::<Value>(&raw) {
                    if let Some(arr) = val.as_array() {
                        arr.clone()
                    } else if let Some(obj) = val.as_object() {
                        obj.iter()
                            .map(|(k, v)| json!({"key": k, "data": v}))
                            .collect()
                    } else {
                        vec![val]
                    }
                } else {
                    vec![]
                }
            } else {
                vec![]
            }
        }
    };

    // Show the persisted catalog, including changes pending a restart.
    if editable_catalog(&name) {
        let path = state
            .base_dir
            .join("database/tables")
            .join(format!("{name}.json"));
        if let Some(value) = tokio::fs::read_to_string(path)
            .await
            .ok()
            .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
        {
            all_rows = if let Some(rows) = value.as_array() {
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
            };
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
    let table_path = state
        .base_dir
        .join("database")
        .join("tables")
        .join(format!("{}.json", safe_name));

    let Ok(raw) = tokio::fs::read_to_string(&table_path).await else {
        return StatusCode::NOT_FOUND.into_response();
    };
    let Ok(mut table_val) = serde_json::from_str::<Value>(&raw) else {
        return StatusCode::CONFLICT.into_response();
    };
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
    if let Some(arr) = table_val.as_array_mut() {
        if let Some(existing) = arr
            .iter_mut()
            .find(|x| x.get("id").and_then(|v| v.as_str()) == Some(key.as_str()))
        {
            *existing = value;
        } else {
            return (
                StatusCode::NOT_FOUND,
                Json(json!({"error": "Không tìm thấy ID của bản ghi."})),
            )
                .into_response();
        }
    } else if let Some(obj) = table_val.as_object_mut() {
        if !obj.contains_key(&key) {
            return StatusCode::NOT_FOUND.into_response();
        }
        obj.insert(key, value);
    } else {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let tmp_path = table_path.with_extension(format!("{}.tmp", Uuid::new_v4().simple()));
    let result: anyhow::Result<()> = async {
        let mut file = tokio::fs::File::create(&tmp_path).await?;
        file.write_all(&serde_json::to_vec_pretty(&table_val)?)
            .await?;
        file.sync_all().await?;
        drop(file);
        tokio::fs::rename(&tmp_path, &table_path).await?;
        Ok(())
    }
    .await;
    if result.is_err() {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    }
    super::admin::record_admin_history(
        &mut *state.db.write().await,
        json!({"action":"catalog_save", "table":safe_name, "key":row.get("id").or_else(||row.get("key")).or_else(||row.get("code"))}),
    );
    state.save_db().await;
    Json(json!({"ok": true, "saved_to": format!("database/tables/{}.json", safe_name), "restart_required": true})).into_response()
}

#[cfg(test)]
mod tests {
    use super::api_admin_db_tables;
    use axum::{body::to_bytes, extract::State, response::IntoResponse};
    use serde_json::Value;

    #[tokio::test]
    async fn database_catalog_reports_runtime_backend_without_legacy_sqlite_paths() {
        let state = crate::state::test_support::state();
        let response = api_admin_db_tables(State(state)).await.into_response();
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let payload: Value = serde_json::from_slice(&body).unwrap();

        assert_eq!(payload["runtime_storage"], "json");
        assert_eq!(payload["tables_dir"], "database/tables/");
        assert!(payload.get("sqlite_path").is_none());
        assert!(payload.get("schema_path").is_none());
        assert!(payload.get("seed_path").is_none());
        assert_eq!(payload["tables"][0]["source"], "json");
    }
}
