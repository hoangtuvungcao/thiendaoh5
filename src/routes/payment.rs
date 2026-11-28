use crate::{
    routes::authenticated_account,
    state::{AppState, PersistentDb, SepayOrder},
};
use anyhow::{anyhow, bail, Result};
use axum::{
    body::Bytes,
    extract::{Path, State},
    http::{header, HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use chrono::{FixedOffset, NaiveDateTime, TimeZone, Utc};
use hmac::{Hmac, Mac};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
#[cfg(test)]
use std::path::Path as FsPath;
use std::{sync::Arc, time::Duration};
use uuid::Uuid;

const WEBHOOK_PATH: &str = "/api/payments/sepay/webhook";
static SEPAY_CONFIGURATION_WRITES: tokio::sync::Mutex<()> = tokio::sync::Mutex::const_new(());
const PACKS: [(&str, i64, i64); 6] = [
    ("p60", 20000, 60),
    ("p300", 100000, 300),
    ("p680", 200000, 680),
    ("p1280", 400000, 1280),
    ("p3280", 1000000, 3280),
    ("p6480", 2000000, 6480),
];

/// This object is persisted outside the web roots. Only public() may be used in API responses.
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct SepayConfig {
    pub enabled: bool,
    pub bank: String,
    pub account: String,
    pub sub_account: String,
    pub prefix: String,
    pub memo_prefix: String,
    pub topup_multiplier: f64,
    pub first_topup_multiplier: f64,
    pub auth_mode: String,
    pub secret: String,
}
impl Default for SepayConfig {
    fn default() -> Self {
        Self {
            enabled: false,
            bank: String::new(),
            account: String::new(),
            sub_account: String::new(),
            prefix: "KP".into(),
            memo_prefix: String::new(),
            topup_multiplier: 1.0,
            first_topup_multiplier: 2.0,
            auth_mode: "hmac".into(),
            secret: String::new(),
        }
    }
}
impl SepayConfig {
    #[cfg(test)]
    pub fn load(data: &FsPath) -> Result<Self> {
        let path = data.join("sepay_config.json");
        if path.exists() {
            let cfg: Self = serde_json::from_slice(&std::fs::read(&path)?)?;
            cfg.validate()?;
            #[cfg(unix)]
            {
                use std::os::unix::fs::PermissionsExt;
                std::fs::set_permissions(path, std::fs::Permissions::from_mode(0o600))?;
            }
            return Ok(cfg);
        }
        let env = |k: &str| std::env::var(k).unwrap_or_default().trim().to_owned();
        let mut cfg = Self::default();
        cfg.bank = env("SEPAY_BANK");
        cfg.account = env("SEPAY_ACCOUNT");
        cfg.sub_account = env("SEPAY_SUB_ACCOUNT");
        cfg.secret = env("SEPAY_SECRET");
        if cfg.secret.is_empty() {
            cfg.secret = env("SEPAY_WEBHOOK_SECRET");
        }
        if !env("SEPAY_PREFIX").is_empty() {
            cfg.prefix = env("SEPAY_PREFIX").to_ascii_uppercase();
        }
        cfg.memo_prefix = env("SEPAY_MEMO_PREFIX");
        if !env("SEPAY_AUTH_MODE").is_empty() {
            cfg.auth_mode = env("SEPAY_AUTH_MODE");
        }
        if let Ok(n) = env("SEPAY_TOPUP_MULTIPLIER").parse() {
            cfg.topup_multiplier = n;
        }
        if let Ok(n) = env("SEPAY_FIRST_TOPUP_MULTIPLIER").parse() {
            cfg.first_topup_multiplier = n;
        }
        cfg.enabled = cfg.configured() && !matches!(env("SEPAY_ENABLED").as_str(), "false" | "0");
        cfg.validate()?;
        Ok(cfg)
    }

    pub fn configured(&self) -> bool {
        !self.bank.is_empty() && !self.account.is_empty() && self.secret.len() >= 8
    }
    pub fn ready(&self) -> bool {
        self.enabled && self.configured()
    }
    pub(crate) fn validate(&self) -> Result<()> {
        let identifier = |s: &str, bank: bool| {
            s.len() <= 64
                && s.chars()
                    .all(|c| c.is_ascii_alphanumeric() || "._-".contains(c) || (bank && c == ' '))
        };
        if !identifier(&self.bank, true)
            || !identifier(&self.account, false)
            || !identifier(&self.sub_account, false)
        {
            bail!("Ngân hàng / tài khoản tối đa 64 ký tự chữ, số, dấu . _ -.");
        }
        if self.prefix.is_empty()
            || self.prefix.len() > 8
            || !self.prefix.bytes().all(|c| c.is_ascii_uppercase())
        {
            bail!("Tiền tố đơn cần 1–8 chữ A–Z.");
        }
        if self.memo_prefix.chars().count() > 64 || self.memo_prefix.chars().any(char::is_control) {
            bail!("Tiền tố nội dung tối đa 64 ký tự, không chứa ký tự điều khiển.");
        }
        if ![self.topup_multiplier, self.first_topup_multiplier]
            .iter()
            .all(|n| n.is_finite() && n.fract() == 0.0 && (1.0..=1000.0).contains(n))
        {
            bail!("Hệ số nạp cần là số nguyên 1–1000.");
        }
        if !matches!(self.auth_mode.as_str(), "hmac" | "api_key") {
            bail!("Chế độ xác thực phải là hmac hoặc api_key.");
        }
        if (!self.secret.is_empty() && !(8..=512).contains(&self.secret.len()))
            || self.secret.chars().any(char::is_control)
        {
            bail!("Khóa webhook cần 8–512 ký tự, không chứa ký tự điều khiển.");
        }
        if self.enabled && !self.configured() {
            bail!("Cần ngân hàng, số tài khoản và khóa webhook trước khi bật SePay.");
        }
        Ok(())
    }
    #[cfg(test)]
    async fn save(&self, data: &FsPath) -> Result<()> {
        use tokio::io::AsyncWriteExt;
        let tmp = data.join(format!("sepay_config.{}.tmp", Uuid::new_v4().simple()));
        let mut options = tokio::fs::OpenOptions::new();
        options.write(true).create_new(true);
        #[cfg(unix)]
        options.mode(0o600);
        let mut file = options.open(&tmp).await?;
        let result = async {
            file.write_all(&serde_json::to_vec_pretty(self)?).await?;
            file.sync_all().await?;
            drop(file);
            tokio::fs::rename(&tmp, data.join("sepay_config.json")).await?;
            Ok::<_, anyhow::Error>(())
        }
        .await;
        if result.is_err() {
            let _ = tokio::fs::remove_file(tmp).await;
        }
        result
    }
    fn public(&self, db: &PersistentDb) -> Value {
        let last = db
            .admin_history
            .iter()
            .find(|e| e["action"] == "sepay_webhook");
        json!({"ok":true,"enabled":self.ready(),"configured":self.configured(),"ready":self.ready(),"bank":self.bank,"account":self.account,"subAccount":self.sub_account,"prefix":self.prefix,"memoPrefix":self.memo_prefix,"topupMultiplier":self.topup_multiplier,"firstTopupMultiplier":self.first_topup_multiplier,"authMode":self.auth_mode,"hasSecret":!self.secret.is_empty(),"webhookPath":WEBHOOK_PATH,"lastWebhookAt":last.map(|e|e["at"].clone()),"lastWebhookStatus":last.map(|e|e["status"].clone())})
    }
}
fn error(status: StatusCode, message: &str) -> Response {
    (
        status,
        Json(json!({"ok":false,"success":false,"error":message})),
    )
        .into_response()
}
pub async fn admin_config_get(State(state): State<Arc<AppState>>) -> Response {
    let cfg = state.sepay_config.read().await;
    let db = state.db.read().await;
    Json(cfg.public(&db)).into_response()
}
pub async fn admin_config_post(
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let _configuration_guard = SEPAY_CONFIGURATION_WRITES.lock().await;
    let mut config = state.sepay_config.write().await;
    let mut next = config.clone();
    macro_rules! string_field{($key:literal,$field:ident)=>{if let Some(v)=body.get($key){let Some(v)=v.as_str()else{return error(StatusCode::BAD_REQUEST,"Cấu hình không đúng kiểu dữ liệu.");};next.$field=v.trim().to_owned();}};}
    string_field!("bank", bank);
    string_field!("account", account);
    string_field!("subAccount", sub_account);
    string_field!("prefix", prefix);
    string_field!("memoPrefix", memo_prefix);
    string_field!("authMode", auth_mode);
    next.prefix = next.prefix.to_ascii_uppercase();
    if let Some(v) = body.get("enabled") {
        let Some(v) = v.as_bool() else {
            return error(StatusCode::BAD_REQUEST, "enabled cần là true/false.");
        };
        next.enabled = v;
    }
    for (k, target) in [
        ("topupMultiplier", &mut next.topup_multiplier),
        ("firstTopupMultiplier", &mut next.first_topup_multiplier),
    ] {
        if let Some(v) = body.get(k) {
            let Some(v) = v.as_f64() else {
                return error(StatusCode::BAD_REQUEST, "Hệ số không hợp lệ.");
            };
            *target = v;
        }
    }
    if let Some(v) = body.get("secret") {
        let Some(v) = v.as_str() else {
            return error(StatusCode::BAD_REQUEST, "Khóa webhook không hợp lệ.");
        };
        if !v.trim().is_empty() {
            next.secret = v.trim().to_owned();
        }
    }
    if let Err(e) = next.validate() {
        return error(StatusCode::BAD_REQUEST, &e.to_string());
    }
    let persistence = state
        .mutate_persisted_with_documents(
            |db| {
                super::admin::record_admin_history(
                    db,
                    json!({"action":"sepay_config","description":"Cập nhật cấu hình SePay"}),
                );
                Ok(())
            },
            None,
            Some(&next),
        )
        .await;
    if let Err(e) = persistence {
        tracing::error!(%e,"Could not persist SePay configuration");
        return error(
            StatusCode::INTERNAL_SERVER_ERROR,
            "Không lưu được cấu hình SePay.",
        );
    }
    let public_config = next;
    *config = public_config.clone();
    drop(config);
    let db = state.db.read().await;
    Json(public_config.public(&db)).into_response()
}
pub async fn api_sepay_method(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    let cfg = state.sepay_config.read().await;
    Json(json!({"method":"sepay","enabled":cfg.ready()}))
}
fn has_first(ch: &Value, pkg: &str) -> bool {
    ch["wallet"]["firstPkgs"]
        .as_array()
        .is_some_and(|a| a.iter().any(|v| v.as_str() == Some(pkg)))
}
fn rewards(base: i64, mult: f64, first_mult: f64, first: bool) -> Result<(i64, i64)> {
    let n = base as f64 * mult * if first { first_mult } else { 1.0 };
    if !n.is_finite() || !(0.0..=(i64::MAX as f64 / 2.0)).contains(&n) {
        bail!("Phần thưởng vượt giới hạn.");
    }
    let n = n.floor() as i64;
    Ok((n, n.saturating_sub(base)))
}
pub async fn api_sepay_offers(headers: HeaderMap, State(state): State<Arc<AppState>>) -> Response {
    let Some(id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let cfg = state.sepay_config.read().await.clone();
    let db = state.db.read().await;
    let Some(ch) = db.characters.get(&id) else {
        return error(StatusCode::CONFLICT, "Cần tạo nhân vật trước khi nạp.");
    };
    let packs:Vec<_>=PACKS.iter().map(|(pkg,vnd,base)|{let first=!has_first(ch,pkg);let(total,bonus)=rewards(*base,cfg.topup_multiplier,cfg.first_topup_multiplier,first).unwrap_or((*base,0));json!({"id":pkg,"vnd":vnd,"phieu":base,"first":first,"multiplier":cfg.topup_multiplier*if first{cfg.first_topup_multiplier}else{1.0},"bonusPhieu":bonus,"totalPhieu":total})}).collect();
    Json(json!({"method":"sepay","enabled":cfg.ready(),"packs":packs})).into_response()
}
pub fn qr_url(o: &SepayOrder) -> String {
    let mut url = reqwest::Url::parse("https://vietqr.app/img").unwrap();
    url.query_pairs_mut()
        .append_pair(
            "acc",
            if o.sub_account.is_empty() {
                &o.account
            } else {
                &o.sub_account
            },
        )
        .append_pair("bank", &o.bank)
        .append_pair("amount", &o.amount.to_string())
        .append_pair("des", &o.memo);
    url.into()
}
fn public_order(o: &SepayOrder, now: i64, first: bool) -> Value {
    let pending = !o.delivered && o.status == "pending" && o.expires_at > now;
    let bonus = if !o.delivered {
        match (o.topup_multiplier, o.first_topup_multiplier) {
            (Some(mult), Some(first_mult)) => rewards(o.phieu, mult, first_mult, first)
                .map(|(_, bonus)| bonus)
                .unwrap_or(o.bonus_phieu),
            _ => o.bonus_phieu,
        }
    } else {
        o.bonus_phieu
    };
    json!({"code":o.code,"status":if !o.delivered&&o.expires_at<=now{"expired"}else{&o.status},"delivered":o.delivered,"amount":o.amount,"phieu":o.phieu,"bonusPhieu":bonus,"bank":o.bank,"account":if o.sub_account.is_empty(){&o.account}else{&o.sub_account},"bankAccount":o.account,"subAccount":o.sub_account,"memo":o.memo,"expiresAt":o.expires_at,"createdAt":o.created_at,"qr":pending,"qrUrl":if pending{Some(qr_url(o))}else{None},"firstBonusEligible":first,"firstBonusApplied":o.first_bonus_applied,"deliverySource":o.delivery_source,"transactionId":o.transaction_id,"referenceCode":o.reference_code})
}
pub async fn api_sepay_create_order(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    Json(body): Json<Value>,
) -> Response {
    let Some(id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let cfg = state.sepay_config.read().await.clone();
    if !cfg.ready() {
        return error(
            StatusCode::SERVICE_UNAVAILABLE,
            "Thanh toán tự động chưa được cấu hình đầy đủ.",
        );
    }
    let pkg = body["pkg"].as_str().unwrap_or("p60");
    let pkg = if pkg == "p100" { "p60" } else { pkg };
    let Some((_, amount, base)) = PACKS.iter().find(|(id, _, _)| *id == pkg).copied() else {
        return error(StatusCode::BAD_REQUEST, "Gói nạp không hợp lệ.");
    };
    let now = Utc::now().timestamp_millis();
    let result = state
        .mutate_persisted(|db| {
            let ch = db
                .characters
                .get(&id)
                .ok_or_else(|| anyhow!("Cần tạo nhân vật trước khi nạp."))?;
            if let Some(o) = db.orders.values().find(|o| {
                o.account_id == id
                    && o.pkg == pkg
                    && !o.delivered
                    && o.status == "pending"
                    && o.expires_at > now
            }) {
                return Ok((o.clone(), !has_first(ch, pkg)));
            }
            if db
                .orders
                .values()
                .filter(|o| o.account_id == id && !o.delivered && o.expires_at > now)
                .count()
                >= 5
            {
                bail!("Có quá nhiều đơn nạp đang chờ.");
            }
            let first = !has_first(ch, pkg);
            let (_, bonus) = rewards(
                base,
                cfg.topup_multiplier,
                cfg.first_topup_multiplier,
                first,
            )?;
            let code = loop {
                let candidate = format!(
                    "{}{}",
                    cfg.prefix,
                    &Uuid::new_v4().simple().to_string()[..16].to_ascii_uppercase()
                );
                if !db.orders.contains_key(&candidate) {
                    break candidate;
                }
            };
            let memo = if cfg.memo_prefix.is_empty() {
                code.clone()
            } else {
                format!("{} {}", cfg.memo_prefix, code)
            };
            let o = SepayOrder {
                code: code.clone(),
                account_id: id,
                character_name: ch["name"].as_str().unwrap_or("Đạo Hữu").to_owned(),
                pkg: pkg.to_owned(),
                amount,
                phieu: base,
                bonus_phieu: bonus,
                status: "pending".into(),
                delivered: false,
                bank: cfg.bank.clone(),
                account: cfg.account.clone(),
                sub_account: cfg.sub_account.clone(),
                memo,
                expires_at: now + 900000,
                created_at: now,
                topup_multiplier: Some(cfg.topup_multiplier),
                first_topup_multiplier: Some(cfg.first_topup_multiplier),
                delivery_source: String::new(),
                transaction_id: String::new(),
                reference_code: String::new(),
                delivered_at: 0,
                first_bonus_applied: false,
            };
            db.orders.insert(code, o.clone());
            Ok((o, first))
        })
        .await;
    match result {
        Ok((o, first)) => Json(public_order(&o, now, first)).into_response(),
        Err(e) => error(StatusCode::CONFLICT, &e.to_string()),
    }
}
pub async fn api_sepay_get_order(
    headers: HeaderMap,
    Path(code): Path<String>,
    State(state): State<Arc<AppState>>,
) -> Response {
    let Some(id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let db = state.db.read().await;
    let Some(o) = db.orders.get(&code).filter(|o| o.account_id == id) else {
        return error(StatusCode::NOT_FOUND, "Không tìm thấy đơn nạp.");
    };
    let first = if o.delivered {
        o.first_bonus_applied
    } else {
        db.characters
            .get(&id)
            .is_some_and(|ch| !has_first(ch, &o.pkg))
    };
    Json(public_order(o, Utc::now().timestamp_millis(), first)).into_response()
}
pub async fn api_sepay_order_qr(
    headers: HeaderMap,
    Path(code): Path<String>,
    State(state): State<Arc<AppState>>,
) -> Response {
    let Some(id) = authenticated_account(&headers, &state).await else {
        return StatusCode::UNAUTHORIZED.into_response();
    };
    let order = state
        .db
        .read()
        .await
        .orders
        .get(&code)
        .filter(|o| o.account_id == id)
        .cloned();
    let Some(o) = order else {
        return error(StatusCode::NOT_FOUND, "Không tìm thấy đơn nạp.");
    };
    if o.delivered || o.status != "pending" || o.expires_at <= Utc::now().timestamp_millis() {
        return error(StatusCode::GONE, "Đơn đã thanh toán hoặc hết hạn.");
    }
    let result = async {
        let client = reqwest::Client::builder()
            .timeout(Duration::from_secs(12))
            .redirect(reqwest::redirect::Policy::none())
            .build()?;
        let mut response = client.get(qr_url(&o)).send().await?.error_for_status()?;
        let mime = response
            .headers()
            .get(header::CONTENT_TYPE)
            .and_then(|v| v.to_str().ok())
            .unwrap_or("")
            .split(';')
            .next()
            .unwrap_or("")
            .to_owned();
        if !matches!(mime.as_str(), "image/png" | "image/jpeg" | "image/webp")
            || response.content_length().is_some_and(|n| n > 512 * 1024)
        {
            bail!("Invalid QR response");
        }
        let mut bytes = Vec::new();
        while let Some(chunk) = response.chunk().await? {
            if bytes.len() + chunk.len() > 512 * 1024 {
                bail!("QR too large");
            }
            bytes.extend_from_slice(&chunk);
        }
        if bytes.is_empty() {
            bail!("Empty QR");
        }
        Ok::<_, anyhow::Error>((mime, bytes))
    }
    .await;
    match result {
        Ok((mime, bytes)) => (
            StatusCode::OK,
            [
                (header::CONTENT_TYPE, mime),
                (header::CACHE_CONTROL, "private, no-store".into()),
            ],
            bytes,
        )
            .into_response(),
        Err(e) => {
            tracing::warn!(%e,"Could not fetch payment QR");
            error(
                StatusCode::BAD_GATEWAY,
                "Chưa tải được QR. Vui lòng thử lại hoặc chuyển khoản theo thông tin đơn.",
            )
        }
    }
}

fn constant_eq(a: &[u8], b: &[u8]) -> bool {
    Sha256::digest(a)
        .iter()
        .zip(Sha256::digest(b).iter())
        .fold(0u8, |diff, (a, b)| diff | (a ^ b))
        == 0
}
fn authenticate(cfg: &SepayConfig, headers: &HeaderMap, raw: &[u8], now: i64) -> bool {
    // Disabling checkout stops new orders, not settlement of money already sent.
    if !cfg.configured() {
        return false;
    }
    if cfg.auth_mode == "api_key" {
        return headers
            .get(header::AUTHORIZATION)
            .and_then(|v| v.to_str().ok())
            .and_then(|v| v.strip_prefix("Apikey "))
            .is_some_and(|v| constant_eq(v.as_bytes(), cfg.secret.as_bytes()));
    }
    let Some((stamp, seconds)) = headers
        .get("x-sepay-timestamp")
        .and_then(|v| v.to_str().ok())
        .and_then(|s| s.parse::<i64>().ok().map(|n| (s, n)))
    else {
        return false;
    };
    if now.abs_diff(seconds) > 300 {
        return false;
    }
    let Some(signature) = headers
        .get("x-sepay-signature")
        .and_then(|v| v.to_str().ok())
        .and_then(|s| s.strip_prefix("sha256="))
        .and_then(|s| hex::decode(s).ok())
    else {
        return false;
    };
    let Ok(mut mac) = Hmac::<Sha256>::new_from_slice(cfg.secret.as_bytes()) else {
        return false;
    };
    mac.update(stamp.as_bytes());
    mac.update(b".");
    mac.update(raw);
    mac.verify_slice(&signature).is_ok()
}
fn normalized_bank(value: &str) -> String {
    let bank: String = value
        .chars()
        .filter(char::is_ascii_alphanumeric)
        .flat_map(char::to_lowercase)
        .collect();
    match bank.as_str() {
        "vcb" | "vietcombank" => "vietcombank",
        "mb" | "mbb" | "mbbank" => "mbbank",
        "tcb" | "techcombank" => "techcombank",
        "icb" | "ctg" | "vietinbank" => "vietinbank",
        "bidv" => "bidv",
        "vba" | "agribank" => "agribank",
        "acb" => "acb",
        "vpb" | "vpbank" => "vpbank",
        "tpb" | "tpbank" => "tpbank",
        "stb" | "sacombank" => "sacombank",
        "hdb" | "hdbank" => "hdbank",
        "vib" => "vib",
        "ocb" => "ocb",
        "msb" | "maritimebank" => "msb",
        "shb" => "shb",
        "eib" | "eximbank" => "eximbank",
        "ssb" | "seabank" => "seabank",
        "lpb" | "lpbank" | "lienvietpostbank" => "lpbank",
        "nab" | "namabank" => "namabank",
        "bab" | "bacabank" => "bacabank",
        _ => return bank,
    }
    .to_owned()
}
fn contains_full_code(text: &str, code: &str) -> bool {
    text.match_indices(code).any(|(i, _)| {
        !text[..i]
            .chars()
            .next_back()
            .is_some_and(|c| c.is_ascii_alphanumeric())
            && !text[i + code.len()..]
                .chars()
                .next()
                .is_some_and(|c| c.is_ascii_alphanumeric())
    })
}
fn transaction_time(body: &Value) -> Option<i64> {
    let local =
        NaiveDateTime::parse_from_str(body["transactionDate"].as_str()?, "%Y-%m-%d %H:%M:%S")
            .ok()?;
    Some(
        FixedOffset::east_opt(7 * 3600)?
            .from_local_datetime(&local)
            .single()?
            .timestamp_millis(),
    )
}
fn vip_level(state: &AppState, paid: i64) -> i64 {
    state.mechanics_raw["vipLevels"]
        .as_array()
        .map(|a| {
            a.iter()
                .enumerate()
                .filter(|(_, v)| v["need"].as_i64().unwrap_or(i64::MAX) <= paid)
                .map(|(i, _)| i as i64)
                .max()
                .unwrap_or(0)
        })
        .unwrap_or(0)
}

/// Shared by manual approvals and webhooks. Wallet/order/receipt commit under
/// one database write lock, with disk failure restoring the entire old snapshot.
fn deliver(
    db: &mut PersistentDb,
    state: &AppState,
    code: &str,
    source: &str,
    transaction: &str,
    reference: &str,
) -> Result<(bool, u64)> {
    let o = db
        .orders
        .get(code)
        .cloned()
        .ok_or_else(|| anyhow!("Không tìm thấy đơn nạp."))?;
    if o.delivered {
        return Ok((true, o.account_id));
    }
    if o.status != "pending" {
        bail!("Đơn không còn chờ thanh toán.");
    }
    let ch = db
        .characters
        .get_mut(&o.account_id)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật nhận thưởng."))?;
    if !ch["wallet"].is_object() {
        ch["wallet"] = json!({});
    }
    let first = !has_first(ch, &o.pkg);
    let (total, bonus) =
        if let (Some(mult), Some(first_mult)) = (o.topup_multiplier, o.first_topup_multiplier) {
            rewards(o.phieu, mult, first_mult, first)?
        } else {
            (
                o.phieu
                    .checked_add(o.bonus_phieu)
                    .ok_or_else(|| anyhow!("Phần thưởng vượt giới hạn."))?,
                o.bonus_phieu,
            )
        };
    let add = |v: &Value, n: i64| {
        v.as_i64()
            .unwrap_or(0)
            .checked_add(n)
            .ok_or_else(|| anyhow!("Số dư vượt giới hạn."))
    };
    let phieu = add(&ch["wallet"]["phieu"], total)?;
    let vnd = add(&ch["wallet"]["topupVnd"], o.amount)?;
    let count = add(&ch["wallet"]["topupN"], 1)?;
    ch["wallet"]["phieu"] = json!(phieu);
    ch["wallet"]["topupVnd"] = json!(vnd);
    ch["wallet"]["topupN"] = json!(count);
    if !ch["wallet"]["firstPkgs"].is_array() {
        ch["wallet"]["firstPkgs"] = json!([]);
    }
    if first {
        ch["wallet"]["firstPkgs"]
            .as_array_mut()
            .unwrap()
            .push(json!(o.pkg));
    }
    ch["wallet"]["vip"] = json!(vip_level(state, vnd));
    let delivered_at = Utc::now().timestamp_millis();
    crate::systems::liveops::record_payment(state, ch, o.amount, delivered_at);
    let updated = db.orders.get_mut(code).unwrap();
    updated.status = "paid".into();
    updated.delivered = true;
    updated.bonus_phieu = bonus;
    updated.delivery_source = source.into();
    updated.transaction_id = transaction.into();
    updated.reference_code = reference.into();
    updated.delivered_at = delivered_at;
    updated.first_bonus_applied = first && o.first_topup_multiplier.is_some_and(|n| n > 1.0);
    super::admin::record_admin_history(
        db,
        json!({"action":if source=="manual"{"payment_approve"}else{"payment_webhook"},"accountId":o.account_id,"code":code,"transactionId":transaction,"referenceCode":reference,"amount":o.amount,"phieu":total,"firstBonusApplied":first,"description":format!("{} VND · {} kim phiếu ({})",o.amount,total,source)}),
    );
    Ok((false, o.account_id))
}
async fn notify_payment(state: &AppState, id: u64) {
    // Only refresh wallet/VIP: stale full-character snapshots could heal a
    // player or rewind combat progress while the payment was committing.
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|entry| entry.value().clone())
        .collect();
    for room in rooms {
        let mut room = room.write().await;
        let db = state.db.read().await;
        let Some(ch) = db.characters.get(&id) else {
            continue;
        };
        for p in room.players.values_mut().filter(|p| p.account_id == id) {
            p.vip = vip_level(state, ch["wallet"]["topupVnd"].as_i64().unwrap_or(0));
            crate::ws::send_room_msg(&p.tx, "wallet", ch["wallet"].clone());
            crate::ws::send_room_msg(&p.tx, "me", json!({"wallet":ch["wallet"]}));
        }
    }
}
pub async fn approve_order(
    Path(code): Path<String>,
    State(state): State<Arc<AppState>>,
) -> Response {
    let now = Utc::now().timestamp_millis();
    let result = state
        .mutate_persisted(|db| {
            let Some(o) = db.orders.get(&code) else {
                bail!("Không tìm thấy đơn nạp.");
            };
            if !o.delivered && o.expires_at <= now {
                bail!("Đơn đã hết hạn.");
            }
            deliver(db, &state, &code, "manual", "", "")
        })
        .await;
    match result {
        Ok((already, id)) => {
            notify_payment(&state, id).await;
            Json(json!({"ok":true,"alreadyDelivered":already})).into_response()
        }
        Err(e) => error(StatusCode::CONFLICT, &e.to_string()),
    }
}
pub async fn api_sepay_webhook(
    headers: HeaderMap,
    State(state): State<Arc<AppState>>,
    raw: Bytes,
) -> Response {
    if raw.len() > 64 * 1024 {
        return error(StatusCode::PAYLOAD_TOO_LARGE, "Webhook quá lớn.");
    }
    let cfg = state.sepay_config.read().await.clone();
    let now = Utc::now();
    if !authenticate(&cfg, &headers, &raw, now.timestamp()) {
        return error(StatusCode::UNAUTHORIZED, "Xác thực webhook thất bại.");
    }
    let Ok(body) = serde_json::from_slice::<Value>(&raw) else {
        return error(StatusCode::BAD_REQUEST, "JSON webhook không hợp lệ.");
    };
    let id = body["id"]
        .as_u64()
        .filter(|n| *n > 0)
        .map(|n| n.to_string())
        .or_else(|| {
            body["id"]
                .as_str()
                .filter(|s| {
                    !s.is_empty()
                        && s.len() <= 100
                        && s.bytes()
                            .all(|c| c.is_ascii_alphanumeric() || b"_-".contains(&c))
                })
                .map(str::to_owned)
        });
    let Some(id) = id else {
        return error(
            StatusCode::BAD_REQUEST,
            "Webhook thiếu ID giao dịch hợp lệ.",
        );
    };
    let result=state.mutate_persisted(|db|{
        if let Some(receipt)=db.sepay_transactions.get(&id){return Ok((true,receipt["accountId"].as_u64()));}
        let supplied=body["code"].as_str().unwrap_or("").trim().to_ascii_uppercase();let content=body["content"].as_str().unwrap_or("").to_ascii_uppercase();
        let candidates:Vec<_>=db.orders.values().filter(|o|(!supplied.is_empty()&&supplied==o.code.to_ascii_uppercase())||contains_full_code(&content,&o.code.to_ascii_uppercase())).map(|o|o.code.clone()).collect();
        let mut matched=None;let mut account=None;let mut status="unmatched";
        if candidates.len()>1{status="ambiguous_code";}else if let Some(code)=candidates.first(){
            matched=Some(code.clone());let o=db.orders[code].clone();account=Some(o.account_id);
            let amount=body["transferAmount"].as_i64().or_else(||body["transferAmount"].as_f64().filter(|n|n.is_finite()&&n.fract()==0.0&&*n<=i64::MAX as f64).map(|n|n as i64));let paid_at=transaction_time(&body);
            status=if body["transferType"].as_str()!=Some("in"){"outbound"}
                else if normalized_bank(body["gateway"].as_str().unwrap_or(""))!=normalized_bank(&o.bank){"wrong_bank"}
                else if body["accountNumber"].as_str()!=Some(&o.account){"wrong_account"}
                else if body["subAccount"].as_str().unwrap_or("")!=o.sub_account{"wrong_sub_account"}
                else if amount!=Some(o.amount){"wrong_amount"}
                else if paid_at.is_none(){"invalid_transaction_time"}
                else if paid_at.unwrap()>now.timestamp_millis()+300000||paid_at.unwrap()<o.created_at/1000*1000||paid_at.unwrap()>o.expires_at{"expired"}
                else{let reference=body["referenceCode"].as_str().unwrap_or("");let(already,_)=deliver(db,&state,code,"webhook",&id,reference)?;if already{"already_delivered"}else{"delivered"}};
        }
        let receipt=json!({"id":id,"at":now.timestamp_millis(),"status":status,"code":matched,"accountId":account,"amount":body["transferAmount"],"gateway":body["gateway"],"referenceCode":body["referenceCode"],"transactionDate":body["transactionDate"]});db.sepay_transactions.insert(id.clone(),receipt);
        super::admin::record_admin_history(db,json!({"action":"sepay_webhook","transactionId":id,"code":matched,"accountId":account,"status":status,"description":format!("SePay webhook: {}",status)}));Ok((false,if status=="delivered"{account}else{None}))
    }).await;
    match result {
        Ok((duplicate, id)) => {
            if let Some(id) = id {
                notify_payment(&state, id).await;
            }
            Json(json!({"success":true,"duplicate":duplicate})).into_response()
        }
        Err(e) => {
            tracing::error!(%e,"SePay transaction could not commit");
            error(
                StatusCode::INTERNAL_SERVER_ERROR,
                "Chưa lưu được giao dịch; vui lòng gửi lại webhook.",
            )
        }
    }
}

#[cfg(test)]
#[path = "payment_tests.rs"]
mod tests;
