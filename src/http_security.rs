use axum::{
    extract::Request,
    http::{header, HeaderMap, StatusCode},
    middleware::Next,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::json;
use sha2::{Digest, Sha256};
use tokio::sync::Semaphore;

static AUTH_REQUESTS: Semaphore = Semaphore::const_new(4);

pub fn admin_authorized(headers: &HeaderMap, expected: Option<&str>) -> bool {
    let Some(expected) = expected.filter(|s| s.len() >= 32) else {
        return false;
    };
    let bearer = headers
        .get(header::AUTHORIZATION)
        .and_then(|s| s.to_str().ok())
        .and_then(|s| s.strip_prefix("Bearer "));
    let provided = headers
        .get("x-admin-auth")
        .and_then(|s| s.to_str().ok())
        .or(bearer);
    provided
        .map(|provided| {
            let a = Sha256::digest(expected.as_bytes());
            let b = Sha256::digest(provided.as_bytes());
            a.iter()
                .zip(b.iter())
                .fold(0u8, |diff, (a, b)| diff | (a ^ b))
                == 0
        })
        .unwrap_or(false)
}

/// Only generated content-addressed URLs may be kept across deployments.
/// Stable entrypoints must revalidate so a release never pins an old module graph.
fn static_cache_control(path: &str) -> Option<&'static str> {
    let generated = ["/app/chunks/", "/app/media/", "/app/workers/", "/js/"]
        .iter()
        .any(|prefix| path.starts_with(prefix));
    let hashed = path
        .rsplit('/')
        .next()
        .and_then(|name| name.rsplit_once('.'))
        .and_then(|(stem, _)| stem.rsplit_once('-'))
        .is_some_and(|(_, hash)| {
            (8..=32).contains(&hash.len()) && hash.bytes().all(|byte| byte.is_ascii_hexdigit())
        });
    if generated && hashed {
        Some("public, max-age=31536000, immutable")
    } else if matches!(path, "/" | "/admin" | "/admin/")
        || [".html", ".js", ".mjs", ".css", ".webmanifest"]
            .iter()
            .any(|extension| path.ends_with(extension))
    {
        Some("no-cache")
    } else if path == "/frontend-release.json" {
        Some("no-store")
    } else {
        None
    }
}

pub async fn protect_api(request: Request, next: Next) -> Response {
    let path = request.uri().path();
    if path == "/api/admin" || path.starts_with("/api/admin/") {
        let expected = std::env::var("ADMIN_TOKEN").ok();
        if !admin_authorized(request.headers(), expected.as_deref()) {
            return (StatusCode::UNAUTHORIZED, Json(json!({"error": "Yêu cầu khóa quản trị ADMIN_TOKEN hợp lệ (ít nhất 32 ký tự)."}))).into_response();
        }
    }
    let is_auth = request.method() == axum::http::Method::POST && matches!(
        path,
        "/api/login"
            | "/api/register"
            | "/api/password"
            | "/api/gamota"
            | "/api/gamota/link"
            | "/api/gamota/linkGift"
    );
    let _permit = if is_auth {
        match AUTH_REQUESTS.try_acquire() {
            Ok(permit) => Some(permit),
            Err(_) => {
                return (
                    StatusCode::TOO_MANY_REQUESTS,
                    Json(json!({"error": "Vui lòng thử lại sau."})),
                )
                    .into_response()
            }
        }
    } else {
        None
    };
    let private = path.starts_with("/api/");
    let static_cache = static_cache_control(path);
    let mut response = next.run(request).await;
    if private {
        response
            .headers_mut()
            .insert(header::CACHE_CONTROL, "no-store".parse().unwrap());
    } else if (response.status().is_success() || response.status() == StatusCode::NOT_MODIFIED)
        && !response.headers().contains_key(header::CACHE_CONTROL)
    {
        if let Some(policy) = static_cache {
            response
                .headers_mut()
                .insert(header::CACHE_CONTROL, policy.parse().unwrap());
        }
    }
    response
        .headers_mut()
        .insert(header::X_CONTENT_TYPE_OPTIONS, "nosniff".parse().unwrap());
    response
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn immutable_caching_requires_a_generated_hashed_url() {
        for path in [
            "/app/chunks/game-ab12cd34.js",
            "/app/workers/parser-a1234567.js",
            "/app/media/ui-a1234567.css",
            "/js/engine-network-ui-a1234567.js",
        ] {
            assert_eq!(
                static_cache_control(path),
                Some("public, max-age=31536000, immutable"),
                "{path}"
            );
        }
        for path in [
            "/",
            "/admin",
            "/index.html",
            "/app/main.js",
            "/js/app.js",
            "/sw.js",
            "/app/chunks/game-short.js",
            "/app/chunks/game-Ab-cd123.js",
            "/app/chunks/game-Ab12_c34.js",
        ] {
            assert_eq!(static_cache_control(path), Some("no-cache"), "{path}");
        }
        assert_eq!(
            static_cache_control("/frontend-release.json"),
            Some("no-store")
        );
        assert_eq!(static_cache_control("/assets/avatar-a1234567.webp"), None);
        assert_eq!(static_cache_control("/api/notices"), None);
    }

    #[tokio::test]
    async fn cache_headers_preserve_private_routes_and_do_not_cache_missing_chunks() {
        use axum::{body::Body, Router};
        use tower::ServiceExt;
        let app = Router::new()
            .fallback(|| async { "fixture" })
            .layer(axum::middleware::from_fn(protect_api));
        for (path, expected) in [
            ("/api/notices", "no-store"),
            ("/app/main.js", "no-cache"),
            (
                "/js/engine-a1234567.js",
                "public, max-age=31536000, immutable",
            ),
        ] {
            let response = app
                .clone()
                .oneshot(Request::builder().uri(path).body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(response.headers()[header::CACHE_CONTROL], expected);
        }
        let missing = Router::new()
            .fallback(|| async { StatusCode::NOT_FOUND })
            .layer(axum::middleware::from_fn(protect_api));
        let response = missing
            .oneshot(
                Request::builder()
                    .uri("/js/missing-a1234567.js")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::NOT_FOUND);
        assert!(!response.headers().contains_key(header::CACHE_CONTROL));
    }

    #[tokio::test]
    async fn cache_middleware_preserves_static_representation_policy_but_overrides_api_policy() {
        use axum::{body::Body, Router};
        use tower::ServiceExt;
        let app = Router::new()
            .fallback(|| async { ([(header::CACHE_CONTROL, "no-cache")], "fixture") })
            .layer(axum::middleware::from_fn(protect_api));
        for (path, expected) in [
            ("/app/chunks/game-ab12cd34.js", "no-cache"),
            ("/api/notices", "no-store"),
        ] {
            let response = app
                .clone()
                .oneshot(Request::builder().uri(path).body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(
                response.headers()[header::CACHE_CONTROL],
                expected,
                "{path}"
            );
            assert_eq!(
                response.headers()[header::X_CONTENT_TYPE_OPTIONS],
                "nosniff"
            );
        }
    }

    #[test]
    fn admin_is_opt_in_and_never_a_player_session() {
        let key = "test-admin-key-with-at-least-32-bytes";
        let mut headers = HeaderMap::new();
        assert!(!admin_authorized(&headers, None));
        assert!(!admin_authorized(&headers, Some(key)));
        headers.insert(header::AUTHORIZATION, "Bearer tok_player".parse().unwrap());
        assert!(!admin_authorized(&headers, Some(key)));
        headers.insert("x-admin-auth", key.parse().unwrap());
        assert!(admin_authorized(&headers, Some(key)));
        assert!(!admin_authorized(&headers, Some("short")));
    }
}
