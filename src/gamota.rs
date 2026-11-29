//! Gamota identity verification. The browser's verifyToken/loginType is never
//! trusted as proof: obtain the subject from the user API used by the pinned
//! official SDK v6.2.17 (getUserInfo), including the returned data.user_id.
//! https://github.com/gamota-tech/sdk-webjs-release/tree/v6.2.17/dist
use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::{json, Value};
use std::time::Duration;

const USER_INFO_URL: &str = "https://api-v2.gamota.com/game/get_info";
const MAX_REPLY_BYTES: usize = 65_536;
const SDK_SETTINGS: [(&str, &str); 5] = [
    ("GAMOTA_API_KEY", "gmoApiKey"),
    ("GAMOTA_REF_CODE", "gmoRefCode"),
    ("GAMOTA_GAME_ID", "gameId"),
    ("GAMOTA_GOOGLE_CLIENT_ID", "googleClientId"),
    ("GAMOTA_GTM_ID", "gtmId"),
];

#[derive(Clone)]
pub struct GamotaConfig {
    enabled: bool,
    sdk: Value,
    client: reqwest::Client,
    user_info_url: reqwest::Url,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct VerifiedGamotaIdentity {
    pub user_id: String,
    // The documented user API proves identity, not phone verification or
    // conversion of an SDK guest to a real account. Never infer those claims.
    pub real: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum GamotaVerifyError {
    Disabled,
    InvalidProof,
    InvalidIdentity,
    Unavailable,
}

impl GamotaVerifyError {
    pub fn response(self) -> Response {
        let (status, code, error) = match self {
            Self::Disabled => (
                StatusCode::SERVICE_UNAVAILABLE,
                "GAMOTA_DISABLED",
                "Đăng nhập Gamota chưa được cấu hình.",
            ),
            Self::InvalidProof => (
                StatusCode::BAD_REQUEST,
                "GAMOTA_INVALID_PROOF",
                "Thiếu hoặc sai thông tin xác thực Gamota. Vui lòng đăng nhập lại Gamota.",
            ),
            Self::InvalidIdentity => (
                StatusCode::UNAUTHORIZED,
                "GAMOTA_INVALID_IDENTITY",
                "Phiên Gamota không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại Gamota.",
            ),
            Self::Unavailable => (
                StatusCode::SERVICE_UNAVAILABLE,
                "GAMOTA_UNAVAILABLE",
                "Chưa thể xác minh tài khoản với Gamota. Vui lòng thử lại sau.",
            ),
        };
        (status, Json(json!({"code":code,"error":error}))).into_response()
    }
}

impl Default for GamotaConfig {
    fn default() -> Self {
        Self::build(false, json!({}), USER_INFO_URL, Duration::from_secs(8))
    }
}

impl GamotaConfig {
    pub fn from_env() -> Self {
        Self::from_lookup(|key| std::env::var(key).ok())
    }

    fn from_lookup(mut get: impl FnMut(&str) -> Option<String>) -> Self {
        let requested = get("GAMOTA_ENABLED").is_some_and(|value| {
            matches!(
                value.trim().to_ascii_lowercase().as_str(),
                "true" | "1" | "yes"
            )
        });
        let mut sdk = serde_json::Map::new();
        let mut missing = Vec::new();
        for (env_key, sdk_key) in SDK_SETTINGS {
            match get(env_key)
                .map(|value| value.trim().to_owned())
                .filter(|value| {
                    !value.is_empty() && value.len() <= 2048 && !value.chars().any(char::is_control)
                }) {
                Some(value) => {
                    sdk.insert(sdk_key.to_owned(), Value::String(value));
                }
                None => missing.push(env_key),
            }
        }
        if requested && !missing.is_empty() {
            tracing::warn!(settings = ?missing, "Gamota remains disabled: SDK configuration is incomplete");
        }
        Self::build(
            requested && missing.is_empty(),
            Value::Object(sdk),
            USER_INFO_URL,
            Duration::from_secs(8),
        )
    }

    fn build(enabled: bool, sdk: Value, url: &str, timeout: Duration) -> Self {
        let client = reqwest::Client::builder()
            .connect_timeout(Duration::from_secs(3).min(timeout))
            .timeout(timeout)
            // A redirect must not forward an access token to another origin.
            .redirect(reqwest::redirect::Policy::none())
            .build()
            .expect("valid Gamota HTTP client configuration");
        Self {
            enabled,
            sdk,
            client,
            user_info_url: url.parse().expect("valid Gamota verification URL"),
        }
    }

    pub fn public_config(&self) -> Value {
        json!({
            "enabled": self.enabled,
            "pay": false,
            "linkGift": false,
            "servers": [],
            "only": [],
            "sdk": if self.enabled { self.sdk.clone() } else { json!({}) }
        })
    }

    pub async fn verify(&self, body: &Value) -> Result<VerifiedGamotaIdentity, GamotaVerifyError> {
        if !self.enabled {
            return Err(GamotaVerifyError::Disabled);
        }
        let claimed = body
            .get("userId")
            .and_then(subject)
            .ok_or(GamotaVerifyError::InvalidProof)?;
        let token = body
            .get("accessToken")
            .and_then(Value::as_str)
            .filter(|token| {
                !token.is_empty()
                    && token.len() <= 4096
                    && !token
                        .chars()
                        .any(|ch| ch.is_control() || ch.is_whitespace())
            })
            .ok_or(GamotaVerifyError::InvalidProof)?;
        let mut reply = self
            .client
            .get(self.user_info_url.clone())
            .query(&[("access_token", token), ("lang", "vi")])
            .header(reqwest::header::ACCEPT, "application/json")
            .send()
            .await
            .map_err(|_| GamotaVerifyError::Unavailable)?;
        // Discard transport error details: their URLs can contain the token.
        if matches!(reply.status().as_u16(), 401 | 403) {
            return Err(GamotaVerifyError::InvalidIdentity);
        }
        if !reply.status().is_success()
            || reply
                .content_length()
                .is_some_and(|len| len > MAX_REPLY_BYTES as u64)
        {
            return Err(GamotaVerifyError::Unavailable);
        }
        let mut bytes = Vec::new();
        while let Some(chunk) = reply
            .chunk()
            .await
            .map_err(|_| GamotaVerifyError::Unavailable)?
        {
            if bytes.len().saturating_add(chunk.len()) > MAX_REPLY_BYTES {
                return Err(GamotaVerifyError::Unavailable);
            }
            bytes.extend_from_slice(&chunk);
        }
        let data: Value =
            serde_json::from_slice(&bytes).map_err(|_| GamotaVerifyError::Unavailable)?;
        if data.get("error_code").and_then(Value::as_i64) != Some(0)
            || data.get("status") == Some(&Value::Bool(false))
        {
            return Err(GamotaVerifyError::InvalidIdentity);
        }
        let returned = data
            .get("data")
            .and_then(|data| data.get("user_id"))
            .and_then(subject)
            .ok_or(GamotaVerifyError::Unavailable)?;
        if claimed != returned {
            return Err(GamotaVerifyError::InvalidIdentity);
        }
        Ok(VerifiedGamotaIdentity {
            user_id: returned,
            real: false,
        })
    }

    #[cfg(test)]
    pub(crate) fn for_test_url(url: &str) -> Self {
        let parsed: reqwest::Url = url.parse().expect("mock verifier URL");
        assert!(
            matches!(parsed.host_str(), Some("127.0.0.1" | "localhost" | "[::1]")),
            "test verifier must use loopback"
        );
        Self::build(
            true,
            json!({"gmoApiKey":"test","gmoRefCode":"test","gameId":"test","googleClientId":"test","gtmId":"test"}),
            url,
            Duration::from_millis(500),
        )
    }
}

fn subject(value: &Value) -> Option<String> {
    let value = match value {
        Value::String(value) => value.clone(),
        Value::Number(value) => value.as_u64()?.to_string(),
        _ => return None,
    };
    (!value.is_empty()
        && value.len() <= 128
        && value
            .bytes()
            .all(|ch| ch.is_ascii_alphanumeric() || matches!(ch, b'_' | b'-' | b'.')))
    .then_some(value)
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{extract::Query, routing::get, Router};
    use std::{collections::HashMap, sync::Arc};
    use tokio::{net::TcpListener, sync::Mutex};

    async fn mock(
        status: StatusCode,
        body: String,
        delay: Duration,
    ) -> (
        GamotaConfig,
        Arc<Mutex<HashMap<String, String>>>,
        tokio::task::JoinHandle<()>,
    ) {
        let seen = Arc::new(Mutex::new(HashMap::new()));
        let recorded = seen.clone();
        let app = Router::new().route(
            "/user",
            get(move |Query(query): Query<HashMap<String, String>>| {
                let recorded = recorded.clone();
                let body = body.clone();
                async move {
                    *recorded.lock().await = query;
                    tokio::time::sleep(delay).await;
                    (status, [("content-type", "application/json")], body)
                }
            }),
        );
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let config =
            GamotaConfig::for_test_url(&format!("http://{}/user", listener.local_addr().unwrap()));
        let task = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        (config, seen, task)
    }

    #[test]
    fn configuration_is_opt_in_complete_and_public_only() {
        let mut values = HashMap::from([("GAMOTA_ENABLED", "true".to_owned())]);
        let config = GamotaConfig::from_lookup(|key| values.get(key).cloned());
        assert_eq!(config.public_config()["enabled"], false);
        for (key, _) in SDK_SETTINGS {
            values.insert(key, format!("test-{key}"));
        }
        let config = GamotaConfig::from_lookup(|key| values.get(key).cloned());
        let public = config.public_config();
        assert_eq!(public["enabled"], true);
        assert_eq!(public["pay"], false);
        assert_eq!(public["linkGift"], false);
        assert_eq!(public["only"], json!([]));
        assert_eq!(public["sdk"].as_object().unwrap().len(), 5);
        values.insert("GAMOTA_ENABLED", "false".into());
        assert_eq!(
            GamotaConfig::from_lookup(|key| values.get(key).cloned()).public_config()["sdk"],
            json!({})
        );
    }

    #[tokio::test]
    async fn disabled_and_verify_token_only_cannot_authenticate() {
        let proof = json!({"userId":"123","verifyToken":"not-an-identity-proof"});
        assert_eq!(
            GamotaConfig::default().verify(&proof).await,
            Err(GamotaVerifyError::Disabled)
        );
        assert_eq!(
            GamotaConfig::for_test_url("http://127.0.0.1:1/user")
                .verify(&proof)
                .await,
            Err(GamotaVerifyError::InvalidProof)
        );
    }

    #[tokio::test]
    async fn official_success_matches_subject_without_claiming_real_or_storing_token() {
        let (config, seen, task) = mock(StatusCode::OK, json!({"error_code":0,"data":{"user_id":123,"email":"a@example.com","phone":"123456789"}}).to_string(), Duration::ZERO).await;
        let result = config.verify(&json!({"userId":"123","accessToken":"a+token/with=special&bytes","loginType":"login_gig","real":true})).await.unwrap();
        assert_eq!(
            result,
            VerifiedGamotaIdentity {
                user_id: "123".into(),
                real: false
            }
        );
        assert_eq!(
            seen.lock().await.get("access_token").map(String::as_str),
            Some("a+token/with=special&bytes")
        );
        assert!(!config.public_config().to_string().contains("a+token"));
        task.abort();
    }

    #[tokio::test]
    async fn upstream_rejections_and_mismatched_id_cannot_authenticate() {
        for response in [
            json!({"error_code":99}),
            json!({"error_code":0,"data":{"user_id":"456"}}),
            json!({"error_code":"0","data":{"user_id":"123"}}),
            json!({"status":false,"error_code":0,"data":{"user_id":"123"}}),
        ] {
            let (config, _, task) =
                mock(StatusCode::OK, response.to_string(), Duration::ZERO).await;
            assert_eq!(
                config
                    .verify(&json!({"userId":"123","accessToken":"proof"}))
                    .await,
                Err(GamotaVerifyError::InvalidIdentity)
            );
            task.abort();
        }
    }

    #[tokio::test]
    async fn bad_transport_malformed_large_and_slow_replies_fail_closed() {
        for (status, body, delay) in [
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                "{}".into(),
                Duration::ZERO,
            ),
            (StatusCode::FOUND, "{}".into(), Duration::ZERO),
            (StatusCode::OK, "not JSON".into(), Duration::ZERO),
            (
                StatusCode::OK,
                "x".repeat(MAX_REPLY_BYTES + 1),
                Duration::ZERO,
            ),
            (StatusCode::OK, "{}".into(), Duration::from_millis(900)),
        ] {
            let (config, _, task) = mock(status, body, delay).await;
            assert_eq!(
                config
                    .verify(&json!({"userId":"123","accessToken":"proof"}))
                    .await,
                Err(GamotaVerifyError::Unavailable)
            );
            task.abort();
        }
    }
}
