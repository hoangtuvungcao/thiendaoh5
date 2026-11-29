use crate::state::AppState;
use axum::{
    body::Body,
    extract::{Request, State},
    http::{header, HeaderMap, HeaderValue, Method, StatusCode},
    response::{IntoResponse, Response},
};
use std::{fs::Metadata, path::PathBuf, sync::Arc, time::UNIX_EPOCH};
use tower::ServiceExt;
use tower_http::services::ServeFile;

pub async fn admin_html_handler(State(state): State<Arc<AppState>>, request: Request) -> Response {
    let admin_file = state.base_dir.join("admin").join("index.html");
    let built_admin = state.web_dir.join("dist").join("admin.html");
    let target = if built_admin.is_file() {
        built_admin
    } else if admin_file.is_file() {
        admin_file
    } else {
        resolve_web_file(&state, "admin.html").unwrap_or_else(|| state.web_dir.join("admin.html"))
    };
    stream_public_file(target, "text/html; charset=utf-8", request).await
}

/// Stream bounded chunks instead of allocating an entire atlas/audio/bundle
/// for every concurrent download. Preserve Range, HEAD and conditional requests.
async fn stream_public_file(
    path: PathBuf,
    content_type: &'static str,
    mut request: Request,
) -> Response {
    if !matches!(*request.method(), Method::GET | Method::HEAD) {
        return (
            StatusCode::METHOD_NOT_ALLOWED,
            [(header::ALLOW, "GET,HEAD")],
        )
            .into_response();
    }
    // Negotiate existing, contained sidecars. ServeFile still owns streaming,
    // byte ranges and HEAD; no compression work runs on a request.
    let representation = match select_representation(path, request.headers(), content_type).await {
        Ok(representation) => representation,
        Err(status) => {
            let mut response = status.into_response();
            response
                .headers_mut()
                .insert(header::VARY, HeaderValue::from_static("Accept-Encoding"));
            return response;
        }
    };
    let cache_control = public_cache_control(request.uri().path(), content_type);
    let etag = representation.etag();
    if request.headers().contains_key(header::IF_MATCH) {
        let matches = request
            .headers()
            .get_all(header::IF_MATCH)
            .iter()
            .any(|value| {
                value.to_str().ok().is_some_and(|value| {
                    value.trim() == "*"
                        || value
                            .split(',')
                            .any(|candidate| strong_etag_matches(candidate.trim(), etag.as_ref()))
                })
            });
        if !matches {
            return StatusCode::PRECONDITION_FAILED.into_response();
        }
        // If-Match is evaluated first and supersedes If-Unmodified-Since,
        // including when the wildcard matched the existing representation.
        request.headers_mut().remove(header::IF_UNMODIFIED_SINCE);
    }
    let not_modified = request
        .headers()
        .get_all(header::IF_NONE_MATCH)
        .iter()
        .any(|value| {
            value.to_str().ok().is_some_and(|value| {
                value.split(',').any(|candidate| {
                    let candidate = candidate.trim();
                    candidate == "*"
                        || etag.as_ref().is_some_and(|etag| {
                            candidate.strip_prefix("W/").unwrap_or(candidate)
                                == etag.to_str().unwrap().trim_start_matches("W/")
                        })
                })
            })
        });
    // If-None-Match takes precedence over If-Modified-Since, including a
    // non-matching tag. A validator hit needs metadata only, never file bytes.
    if request.headers().contains_key(header::IF_NONE_MATCH) {
        request.headers_mut().remove(header::IF_MODIFIED_SINCE);
    }
    if not_modified && !request.headers().contains_key(header::IF_UNMODIFIED_SINCE) {
        return representation.decorate(
            StatusCode::NOT_MODIFIED.into_response(),
            content_type,
            cache_control,
            etag,
        );
    }
    if not_modified {
        // If-Unmodified-Since is evaluated before If-None-Match. Let ServeFile
        // check it without allowing a later Range error to override the 304.
        request.headers_mut().remove(header::RANGE);
    }
    if request.headers().contains_key(header::IF_RANGE) {
        let mut values = request.headers().get_all(header::IF_RANGE).iter();
        let matches = values.next().is_some_and(|value| {
            value
                .to_str()
                .ok()
                .is_some_and(|value| strong_etag_matches(value.trim(), etag.as_ref()))
        }) && values.next().is_none();
        // If-Range requires a strong validator. Our metadata ETag is weak,
        // and mtime cannot prove that a file was not rewritten within one
        // second, so even an equal Last-Modified date must fall back to full
        // bytes. Never splice a resumed response from different releases.
        if !matches {
            request.headers_mut().remove(header::RANGE);
        }
    }
    let response = ServeFile::new(&representation.path).oneshot(request).await;
    let response = match response {
        Ok(response) => response.map(Body::new),
        Err(error) => match error {},
    };
    let response = if not_modified && response.status().is_success() {
        StatusCode::NOT_MODIFIED.into_response()
    } else {
        response
    };
    representation.decorate(response, content_type, cache_control, etag)
}

fn strong_etag_matches(candidate: &str, etag: Option<&HeaderValue>) -> bool {
    etag.and_then(|etag| etag.to_str().ok())
        .is_some_and(|etag| !etag.starts_with("W/") && candidate == etag)
}

struct FileRepresentation {
    path: PathBuf,
    metadata: Metadata,
    encoding: Option<&'static str>,
}

impl FileRepresentation {
    fn etag(&self) -> Option<HeaderValue> {
        let modified = self
            .metadata
            .modified()
            .ok()?
            .duration_since(UNIX_EPOCH)
            .ok()?;
        // Avoid hashing large atlases/audio on every request. Subsecond mtime
        // and encoding distinguish rapid builds and wire representations.
        HeaderValue::from_str(&format!(
            "W/\"{:x}-{:x}-{:x}-{}\"",
            self.metadata.len(),
            modified.as_secs(),
            modified.subsec_nanos(),
            self.encoding.unwrap_or("identity"),
        ))
        .ok()
    }

    fn decorate(
        &self,
        mut response: Response,
        content_type: &'static str,
        cache_control: &'static str,
        etag: Option<HeaderValue>,
    ) -> Response {
        if response.status().is_success() || response.status() == StatusCode::NOT_MODIFIED {
            let headers = response.headers_mut();
            headers.insert(header::CONTENT_TYPE, HeaderValue::from_static(content_type));
            headers.insert(
                header::ACCESS_CONTROL_ALLOW_ORIGIN,
                HeaderValue::from_static("*"),
            );
            headers.insert(header::VARY, HeaderValue::from_static("Accept-Encoding"));
            headers.insert(
                header::CACHE_CONTROL,
                HeaderValue::from_static(cache_control),
            );
            if let Some(encoding) = self.encoding {
                headers.insert(header::CONTENT_ENCODING, HeaderValue::from_static(encoding));
            }
            if let Some(etag) = etag {
                headers.insert(header::ETAG, etag);
            }
            if let Ok(modified) = self.metadata.modified() {
                let date = chrono::DateTime::<chrono::Utc>::from(modified)
                    .format("%a, %d %b %Y %H:%M:%S GMT")
                    .to_string();
                if let Ok(value) = HeaderValue::from_str(&date) {
                    headers.entry(header::LAST_MODIFIED).or_insert(value);
                }
            }
        }
        response
    }
}

#[derive(Default)]
struct EncodingPreferences {
    br: Option<u16>,
    gzip: Option<u16>,
    identity: Option<u16>,
    wildcard: Option<u16>,
}

impl EncodingPreferences {
    fn from_headers(headers: &HeaderMap) -> Self {
        let mut preferences = Self::default();
        for value in headers
            .get_all(header::ACCEPT_ENCODING)
            .iter()
            .filter_map(|value| value.to_str().ok())
        {
            for item in value.split(',') {
                let mut parts = item.trim().split(';');
                let encoding = parts.next().unwrap_or("").trim();
                let mut quality: Option<u16> = None;
                for part in parts {
                    let (key, value) = part.trim().split_once('=').unwrap_or((part.trim(), ""));
                    if key.trim().eq_ignore_ascii_case("q") {
                        let parsed = parse_quality(value.trim()).unwrap_or(0);
                        quality = Some(quality.map_or(parsed, |previous| previous.min(parsed)));
                    }
                }
                let quality = quality.unwrap_or(1000);
                let target = if encoding.eq_ignore_ascii_case("br") {
                    &mut preferences.br
                } else if encoding.eq_ignore_ascii_case("gzip")
                    || encoding.eq_ignore_ascii_case("x-gzip")
                {
                    &mut preferences.gzip
                } else if encoding.eq_ignore_ascii_case("identity") {
                    &mut preferences.identity
                } else if encoding == "*" {
                    &mut preferences.wildcard
                } else {
                    continue;
                };
                // Conflicting duplicate entries must never override a refusal.
                *target = Some(target.map_or(quality, |previous| previous.min(quality)));
            }
        }
        preferences
    }
}

fn parse_quality(value: &str) -> Option<u16> {
    let (whole, fraction) = value.split_once('.').unwrap_or((value, ""));
    if fraction.len() > 3 || !fraction.bytes().all(|byte| byte.is_ascii_digit()) {
        return None;
    }
    match whole {
        "1" if fraction.bytes().all(|byte| byte == b'0') => Some(1000),
        "0" => Some(fraction.parse::<u16>().unwrap_or(0) * 10_u16.pow(3 - fraction.len() as u32)),
        _ => None,
    }
}

async fn select_representation(
    path: PathBuf,
    headers: &HeaderMap,
    content_type: &str,
) -> Result<FileRepresentation, StatusCode> {
    let metadata = tokio::fs::metadata(&path)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?;
    if !metadata.is_file() {
        return Err(StatusCode::NOT_FOUND);
    }
    let preferences = EncodingPreferences::from_headers(headers);
    let compressible = content_type.starts_with("text/")
        || matches!(
            content_type,
            "application/javascript; charset=utf-8"
                | "application/json; charset=utf-8"
                | "application/manifest+json; charset=utf-8"
                | "image/svg+xml"
        );
    let mut candidates = Vec::with_capacity(3);
    if compressible {
        for (encoding, quality, preference) in [
            (
                "br",
                preferences.br.or(preferences.wildcard).unwrap_or(0),
                2,
            ),
            (
                "gzip",
                preferences.gzip.or(preferences.wildcard).unwrap_or(0),
                1,
            ),
        ] {
            if quality > 0 {
                candidates.push((quality, preference, Some(encoding)));
            }
        }
    }
    if preferences.identity != Some(0)
        && (preferences.identity.is_some() || preferences.wildcard != Some(0))
    {
        // Implicit identity is an acceptable fallback; an explicit identity
        // weight can also outrank a compressed representation.
        candidates.push((preferences.identity.unwrap_or(0), 0, None));
    }
    candidates.sort_unstable_by(|left, right| right.cmp(left));
    for (_, _, encoding) in candidates {
        let Some(encoding) = encoding else {
            return Ok(FileRepresentation {
                path,
                metadata,
                encoding: None,
            });
        };
        let mut sidecar_name = path.as_os_str().to_os_string();
        sidecar_name.push(if encoding == "gzip" { ".gz" } else { ".br" });
        let Ok(sidecar) = tokio::fs::canonicalize(PathBuf::from(sidecar_name)).await else {
            continue;
        };
        let Ok(original) = tokio::fs::canonicalize(&path).await else {
            continue;
        };
        // Sidecars cannot be symlinks to private files outside the original
        // file's directory, even though the original is public.
        if sidecar.parent() != original.parent()
            || !sidecar
                .file_name()
                .and_then(|name| name.to_str())
                .is_some_and(safe_public_path)
        {
            continue;
        }
        let Ok(sidecar_metadata) = tokio::fs::metadata(&sidecar).await else {
            continue;
        };
        if !sidecar_metadata.is_file()
            || matches!((sidecar_metadata.modified(), metadata.modified()), (Ok(sidecar), Ok(original)) if sidecar < original)
        {
            continue;
        }
        return Ok(FileRepresentation {
            path: sidecar,
            metadata: sidecar_metadata,
            encoding: Some(encoding),
        });
    }
    Err(StatusCode::NOT_ACCEPTABLE)
}

fn public_cache_control(path: &str, content_type: &str) -> &'static str {
    let filename = path.rsplit('/').next().unwrap_or("");
    if matches!(path, "/frontend-release.json" | "/client-revision.json") {
        return "no-store";
    }
    if content_type.starts_with("text/html")
        || path.ends_with(".webmanifest")
        || matches!(filename, "sw.js" | "service-worker.js")
    {
        return "no-cache";
    }
    // Vite emits eight-character hexadecimal hashes. Stable entry names, runtime
    // configuration, and original game assets must revalidate on updates.
    let fingerprinted = path.starts_with("/app/")
        && filename.rsplit_once('.').is_some_and(|(stem, _)| {
            let suffix = stem.as_bytes();
            suffix.len() >= 10
                && suffix[suffix.len() - 9] == b'-'
                && suffix[suffix.len() - 8..]
                    .iter()
                    .all(|byte| byte.is_ascii_hexdigit())
        });
    if fingerprinted {
        "public, max-age=31536000, immutable"
    } else if [".js", ".mjs", ".css"]
        .iter()
        .any(|extension| path.ends_with(extension))
    {
        "no-cache"
    } else {
        "public, max-age=0, must-revalidate"
    }
}

/// Tìm file tĩnh theo thứ tự web/dist → web/public → web.
pub fn resolve_web_file(state: &AppState, rel_path: &str) -> Option<std::path::PathBuf> {
    if !safe_public_path(rel_path) {
        return None;
    }
    [
        state.web_dir.join("dist"),
        state.web_dir.join("public"),
        state.web_dir.clone(),
    ]
    .into_iter()
    .filter_map(|dir| {
        let root = dir.canonicalize().ok()?;
        let path = root.join(rel_path).canonicalize().ok()?;
        (path.starts_with(&root) && path.is_file()).then_some(path)
    })
    .next()
}

fn safe_public_path(path: &str) -> bool {
    !path.is_empty()
        && !path.contains(['\\', '\0', '%'])
        && std::path::Path::new(path)
            .components()
            .all(|part| matches!(part, std::path::Component::Normal(_)))
        && path.split('/').all(|part| {
            !part.starts_with('.')
                && !part.starts_with("native-validation-")
                && !matches!(
                    part,
                    "node_modules"
                        | "android"
                        | "ios"
                        | "release"
                        | "package.json"
                        | "package-lock.json"
                        | "electron-main.cjs"
                )
        })
}

pub fn guess_content_type(path: &str) -> &'static str {
    if path.ends_with(".js") || path.ends_with(".mjs") {
        "application/javascript; charset=utf-8"
    } else if path.ends_with(".css") {
        "text/css; charset=utf-8"
    } else if path.ends_with(".html") {
        "text/html; charset=utf-8"
    } else if path.ends_with(".json") {
        "application/json; charset=utf-8"
    } else if path.ends_with(".webmanifest") {
        "application/manifest+json; charset=utf-8"
    } else if path.ends_with(".webp") {
        "image/webp"
    } else if path.ends_with(".png") {
        "image/png"
    } else if path.ends_with(".jpg") || path.ends_with(".jpeg") {
        "image/jpeg"
    } else if path.ends_with(".svg") {
        "image/svg+xml"
    } else if path.ends_with(".woff2") {
        "font/woff2"
    } else if path.ends_with(".woff") {
        "font/woff"
    } else if path.ends_with(".mp3") {
        "audio/mpeg"
    } else if path.ends_with(".ogg") {
        "audio/ogg"
    } else {
        "application/octet-stream"
    }
}

pub async fn standalone_static_handler(
    State(state): State<Arc<AppState>>,
    request: Request,
) -> Response {
    let raw_path = request.uri().path();
    let rel_path = if raw_path == "/" || raw_path.is_empty() {
        "index.html"
    } else {
        raw_path.trim_start_matches('/')
    };

    if !safe_public_path(rel_path) {
        return StatusCode::FORBIDDEN.into_response();
    }

    // Thứ tự tìm file:
    //   1. web/dist/   — bản build Vite + React (index.html, app/*.js, styles, icons, sw.js)
    //   2. web/public/ — file tĩnh gốc (khi chưa build)
    //   3. web/        — ảnh/âm thanh trong web/assets/ (không copy vào dist)
    let local_file = resolve_web_file(&state, rel_path);
    let ct = guess_content_type(rel_path);

    if let Some(local_file) = local_file {
        return stream_public_file(local_file, ct, request).await;
    }

    for variant_suffix in [".a.webp", ".s.webp", ".as.webp", ".big.webp", ".thumb.webp"] {
        if let Some(stem) = rel_path.strip_suffix(variant_suffix) {
            if let Some(base_webp) = resolve_web_file(&state, &format!("{}.webp", stem)) {
                return stream_public_file(base_webp, "image/webp", request).await;
            }
        }
    }

    if !rel_path.contains('.') {
        let index_file = resolve_web_file(&state, "index.html")
            .unwrap_or_else(|| state.web_dir.join("index.html"));
        return stream_public_file(index_file, "text/html; charset=utf-8", request).await;
    }

    StatusCode::NOT_FOUND.into_response()
}

#[cfg(test)]
mod tests {
    use super::*;

    struct StaticFixture(Arc<AppState>);

    impl StaticFixture {
        fn new() -> Self {
            Self(crate::state::test_support::state())
        }

        fn write(&self, path: &str, bytes: &[u8]) -> PathBuf {
            let path = self.0.web_dir.join(path);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(&path, bytes).unwrap();
            path
        }

        async fn get(&self, path: &str, headers: &[(&str, &str)]) -> Response {
            let mut request = Request::builder().uri(path);
            for (key, value) in headers {
                request = request.header(*key, *value);
            }
            standalone_static_handler(State(self.0.clone()), request.body(Body::empty()).unwrap())
                .await
        }
    }

    impl Drop for StaticFixture {
        fn drop(&mut self) {
            let _ = std::fs::remove_dir_all(&self.0.base_dir);
        }
    }

    #[tokio::test]
    async fn static_handler_negotiates_actual_sidecar_bytes_and_respects_encoding_refusals() {
        let fixture = StaticFixture::new();
        let uri = "/app/chunks/ui-A1b2C3d4.js";
        fixture.write("dist/app/chunks/ui-A1b2C3d4.js", b"original JavaScript");
        fixture.write("dist/app/chunks/ui-A1b2C3d4.js.br", b"brotli wire bytes");
        fixture.write("dist/app/chunks/ui-A1b2C3d4.js.gz", b"gzip wire bytes");
        for (accept, encoding, bytes) in [
            ("", None, b"original JavaScript".as_slice()),
            ("br, gzip", Some("br"), b"brotli wire bytes".as_slice()),
            (
                "gzip;q=1, br;q=0.3",
                Some("gzip"),
                b"gzip wire bytes".as_slice(),
            ),
            (
                "br;q=0, gzip;q=0.2",
                Some("gzip"),
                b"gzip wire bytes".as_slice(),
            ),
            (
                "BR;Q=0.8, gzip;q=0.1",
                Some("br"),
                b"brotli wire bytes".as_slice(),
            ),
            (
                "br;q=0.3, identity;q=0.9",
                None,
                b"original JavaScript".as_slice(),
            ),
            ("br;q=0, gzip;q=0", None, b"original JavaScript".as_slice()),
            ("*;q=0.4", Some("br"), b"brotli wire bytes".as_slice()),
            (
                "br;q=0, *;q=0.4",
                Some("gzip"),
                b"gzip wire bytes".as_slice(),
            ),
            (
                "br;q=invalid, gzip",
                Some("gzip"),
                b"gzip wire bytes".as_slice(),
            ),
            (
                "br, br;q=0, gzip;q=0.2",
                Some("gzip"),
                b"gzip wire bytes".as_slice(),
            ),
        ] {
            let response = fixture.get(uri, &[("accept-encoding", accept)]).await;
            assert_eq!(response.status(), StatusCode::OK, "{accept}");
            assert_eq!(
                response
                    .headers()
                    .get(header::CONTENT_ENCODING)
                    .map(|value| value.to_str().unwrap()),
                encoding,
                "{accept}"
            );
            assert_eq!(
                response.headers()[header::CONTENT_TYPE],
                "application/javascript; charset=utf-8"
            );
            assert_eq!(response.headers()[header::VARY], "Accept-Encoding");
            assert_eq!(
                response.headers()[header::CONTENT_LENGTH],
                bytes.len().to_string()
            );
            assert_eq!(
                axum::body::to_bytes(response.into_body(), 100)
                    .await
                    .unwrap()
                    .as_ref(),
                bytes,
                "{accept}"
            );
        }
        for accept in [
            "*;q=0",
            "br;q=0, gzip;q=0, identity;q=0",
            "deflate, identity;q=0",
        ] {
            let response = fixture.get(uri, &[("accept-encoding", accept)]).await;
            assert_eq!(response.status(), StatusCode::NOT_ACCEPTABLE, "{accept}");
            assert_eq!(response.headers()[header::VARY], "Accept-Encoding");
        }

        let response = standalone_static_handler(
            State(fixture.0.clone()),
            Request::builder()
                .method("HEAD")
                .uri(uri)
                .header(header::ACCEPT_ENCODING, "br")
                .body(Body::empty())
                .unwrap(),
        )
        .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(response.headers()[header::CONTENT_ENCODING], "br");
        assert_eq!(response.headers()[header::CONTENT_LENGTH], "17");
        assert!(axum::body::to_bytes(response.into_body(), 100)
            .await
            .unwrap()
            .is_empty());
        let response = fixture
            .get(uri, &[("accept-encoding", "br"), ("range", "bytes=0-5")])
            .await;
        assert_eq!(response.status(), StatusCode::PARTIAL_CONTENT);
        assert_eq!(response.headers()[header::CONTENT_ENCODING], "br");
        assert_eq!(response.headers()[header::CONTENT_RANGE], "bytes 0-5/17");
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"brotli"
        );

        // A missing preferred representation still serves the next allowed
        // encoding, rather than unnecessarily returning the original bytes.
        std::fs::remove_file(fixture.0.web_dir.join("dist/app/chunks/ui-A1b2C3d4.js.br")).unwrap();
        let response = fixture.get(uri, &[("accept-encoding", "br, gzip")]).await;
        assert_eq!(response.headers()[header::CONTENT_ENCODING], "gzip");
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"gzip wire bytes"
        );
        let response = fixture
            .get(uri, &[("accept-encoding", "br, identity;q=0")])
            .await;
        assert_eq!(response.status(), StatusCode::NOT_ACCEPTABLE);
    }

    #[tokio::test]
    async fn static_handler_does_not_serve_stale_compressed_bytes_after_source_updates() {
        let fixture = StaticFixture::new();
        fixture.write("dist/app/main.js", b"current JavaScript");
        let stale = fixture.write("dist/app/main.js.br", b"previous release bytes");
        std::fs::File::options()
            .write(true)
            .open(stale)
            .unwrap()
            .set_times(
                std::fs::FileTimes::new()
                    .set_modified(UNIX_EPOCH + std::time::Duration::from_secs(1)),
            )
            .unwrap();
        let response = fixture
            .get("/app/main.js", &[("accept-encoding", "br")])
            .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert!(!response.headers().contains_key(header::CONTENT_ENCODING));
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"current JavaScript"
        );
        assert_eq!(
            fixture
                .get("/app/main.js", &[("accept-encoding", "br, identity;q=0")])
                .await
                .status(),
            StatusCode::NOT_ACCEPTABLE
        );
    }

    #[tokio::test]
    async fn static_handler_validators_are_representation_specific_and_preserve_304_headers() {
        let fixture = StaticFixture::new();
        let uri = "/app/chunks/ui-A1b2C3d4.js";
        fixture.write("dist/app/chunks/ui-A1b2C3d4.js", b"original");
        fixture.write("dist/app/chunks/ui-A1b2C3d4.js.br", b"brotli bytes");
        let original = fixture.get(uri, &[]).await;
        let original_etag = original.headers()[header::ETAG]
            .to_str()
            .unwrap()
            .to_owned();
        let encoded = fixture.get(uri, &[("accept-encoding", "br")]).await;
        let encoded_etag = encoded.headers()[header::ETAG].to_str().unwrap().to_owned();
        let last_modified = encoded.headers()[header::LAST_MODIFIED]
            .to_str()
            .unwrap()
            .to_owned();
        assert_ne!(original_etag, encoded_etag);

        for candidate in [
            encoded_etag.clone(),
            encoded_etag.trim_start_matches("W/").to_owned(),
            format!("\"another-build\", {encoded_etag}"),
            "*".to_owned(),
        ] {
            let response = fixture
                .get(
                    uri,
                    &[("accept-encoding", "br"), ("if-none-match", &candidate)],
                )
                .await;
            assert_eq!(response.status(), StatusCode::NOT_MODIFIED, "{candidate}");
            assert_eq!(response.headers()[header::ETAG], encoded_etag);
            assert_eq!(response.headers()[header::LAST_MODIFIED], last_modified);
            assert_eq!(response.headers()[header::VARY], "Accept-Encoding");
            assert_eq!(response.headers()[header::CONTENT_ENCODING], "br");
            assert_eq!(
                response.headers()[header::CACHE_CONTROL],
                "public, max-age=31536000, immutable"
            );
            assert!(axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .is_empty());
        }
        let response = fixture
            .get(
                uri,
                &[
                    ("accept-encoding", "br"),
                    ("if-modified-since", &last_modified),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::NOT_MODIFIED);
        assert_eq!(response.headers()[header::ETAG], encoded_etag);
        assert_eq!(response.headers()[header::CONTENT_ENCODING], "br");
        assert!(axum::body::to_bytes(response.into_body(), 100)
            .await
            .unwrap()
            .is_empty());

        // The original's tag does not validate Brotli bytes, and a mismatching
        // If-None-Match must override a matching Last-Modified timestamp.
        let response = fixture
            .get(
                uri,
                &[
                    ("accept-encoding", "br"),
                    ("if-none-match", &original_etag),
                    ("if-modified-since", &last_modified),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"brotli bytes"
        );

        let response = fixture
            .get(
                uri,
                &[
                    ("if-none-match", "*"),
                    ("if-unmodified-since", "Thu, 01 Jan 1970 00:00:00 GMT"),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::PRECONDITION_FAILED);
        let response = fixture
            .get(
                uri,
                &[
                    ("accept-encoding", "br"),
                    ("if-none-match", &encoded_etag),
                    ("if-unmodified-since", &last_modified),
                    ("range", "bytes=9999-10000"),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::NOT_MODIFIED);
        assert_eq!(response.headers()[header::ETAG], encoded_etag);
        assert!(axum::body::to_bytes(response.into_body(), 100)
            .await
            .unwrap()
            .is_empty());
    }

    #[tokio::test]
    async fn static_handler_evaluates_strong_if_match_before_other_preconditions() {
        let fixture = StaticFixture::new();
        let uri = "/app/main.js";
        fixture.write("dist/app/main.js", b"current release");
        let original = fixture.get(uri, &[]).await;
        let etag = original.headers()[header::ETAG]
            .to_str()
            .unwrap()
            .to_owned();
        let last_modified = original.headers()[header::LAST_MODIFIED]
            .to_str()
            .unwrap()
            .to_owned();
        for candidate in [
            "\"different-release\"".to_owned(),
            etag.clone(),
            etag.trim_start_matches("W/").to_owned(),
            format!("\"different-release\", {etag}"),
        ] {
            let response = fixture
                .get(
                    uri,
                    &[
                        ("if-match", &candidate),
                        ("if-none-match", "*"),
                        ("if-modified-since", &last_modified),
                        ("range", "bytes=0-3"),
                    ],
                )
                .await;
            assert_eq!(
                response.status(),
                StatusCode::PRECONDITION_FAILED,
                "{candidate}"
            );
        }

        // A wildcard only requires an existing representation. Its success
        // also makes the older If-Unmodified-Since condition inapplicable.
        let response = fixture
            .get(
                uri,
                &[
                    ("if-match", "*"),
                    ("if-unmodified-since", "Thu, 01 Jan 1970 00:00:00 GMT"),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"current release"
        );
        for condition in ["if-none-match", "if-modified-since"] {
            let value = if condition == "if-none-match" {
                &etag
            } else {
                &last_modified
            };
            let response = fixture
                .get(
                    uri,
                    &[
                        ("if-match", "*"),
                        ("if-unmodified-since", "Thu, 01 Jan 1970 00:00:00 GMT"),
                        (condition, value),
                    ],
                )
                .await;
            assert_eq!(response.status(), StatusCode::NOT_MODIFIED, "{condition}");
            assert_eq!(response.headers()[header::ETAG], etag);
        }
    }

    #[tokio::test]
    async fn static_handler_if_range_requires_a_strong_validator_before_serving_partial_bytes() {
        let fixture = StaticFixture::new();
        let uri = "/app/main.js";
        fixture.write("dist/app/main.js", b"0123456789");
        let original = fixture.get(uri, &[]).await;
        let etag = original.headers()[header::ETAG]
            .to_str()
            .unwrap()
            .to_owned();
        let last_modified = original.headers()[header::LAST_MODIFIED]
            .to_str()
            .unwrap()
            .to_owned();
        for validator in [
            etag.clone(),
            etag.trim_start_matches("W/").to_owned(),
            "\"previous-release\"".to_owned(),
            "*".to_owned(),
            last_modified,
            "Thu, 01 Jan 1970 00:00:00 GMT".to_owned(),
            "Sun, 01 Jan 2090 00:00:00 GMT".to_owned(),
            "invalid-validator".to_owned(),
        ] {
            for range in ["bytes=2-5", "bytes=9999-10000"] {
                let response = fixture
                    .get(uri, &[("if-range", &validator), ("range", range)])
                    .await;
                assert_eq!(response.status(), StatusCode::OK, "{validator}: {range}");
                assert!(!response.headers().contains_key(header::CONTENT_RANGE));
                assert_eq!(response.headers()[header::CONTENT_LENGTH], "10");
                assert_eq!(
                    axum::body::to_bytes(response.into_body(), 100)
                        .await
                        .unwrap()
                        .as_ref(),
                    b"0123456789"
                );
            }
        }
        // Conditional evaluation still precedes the decision to honor Range.
        let response = fixture
            .get(
                uri,
                &[
                    ("if-none-match", &etag),
                    ("if-range", &etag),
                    ("range", "bytes=2-5"),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::NOT_MODIFIED);
        let response = fixture
            .get(
                uri,
                &[
                    ("if-unmodified-since", "Thu, 01 Jan 1970 00:00:00 GMT"),
                    ("if-range", &etag),
                    ("range", "bytes=2-5"),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::PRECONDITION_FAILED);

        fixture.write("dist/app/main.js.br", b"brotli bytes");
        let response = fixture
            .get(
                uri,
                &[
                    ("accept-encoding", "br"),
                    ("if-range", &etag),
                    ("range", "bytes=2-5"),
                ],
            )
            .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(response.headers()[header::CONTENT_ENCODING], "br");
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"brotli bytes"
        );
        let response = fixture.get(uri, &[("range", "bytes=2-5")]).await;
        assert_eq!(response.status(), StatusCode::PARTIAL_CONTENT);
        assert_eq!(response.headers()[header::CONTENT_RANGE], "bytes 2-5/10");
    }

    #[test]
    fn strong_etag_comparison_never_promotes_weak_or_missing_validators() {
        let strong = HeaderValue::from_static("\"release\"");
        let weak = HeaderValue::from_static("W/\"release\"");
        assert!(strong_etag_matches("\"release\"", Some(&strong)));
        assert!(!strong_etag_matches("W/\"release\"", Some(&strong)));
        assert!(!strong_etag_matches("\"release\"", Some(&weak)));
        assert!(!strong_etag_matches("W/\"release\"", Some(&weak)));
        assert!(!strong_etag_matches("\"other-release\"", Some(&strong)));
        assert!(!strong_etag_matches("*", Some(&strong)));
        assert!(!strong_etag_matches("\"release\"", None));
    }

    #[tokio::test]
    async fn static_handler_caches_only_fingerprinted_app_artifacts_immutably() {
        let fixture = StaticFixture::new();
        for (uri, bytes, cache_control) in [
            ("/", b"<html>game</html>".as_slice(), "no-cache"),
            ("/admin.html", b"<html>admin</html>".as_slice(), "no-cache"),
            ("/sw.js", b"service worker".as_slice(), "no-cache"),
            ("/manifest.webmanifest", b"{}".as_slice(), "no-cache"),
            ("/app/main.js", b"stable entry".as_slice(), "no-cache"),
            (
                "/app/chunks/ui-A1b2C3d4.js",
                b"pinned chunk".as_slice(),
                "public, max-age=31536000, immutable",
            ),
            (
                "/app/chunks/game-Ab12_c34.js",
                b"stable name".as_slice(),
                "no-cache",
            ),
            (
                "/app/chunks/game-Ab12-c34.js",
                b"stable name".as_slice(),
                "no-cache",
            ),
            (
                "/assets/ui-A1b2C3d4.webp",
                b"mutable game image".as_slice(),
                "public, max-age=0, must-revalidate",
            ),
            (
                "/version.json",
                b"{}".as_slice(),
                "public, max-age=0, must-revalidate",
            ),
            ("/frontend-release.json", b"{}".as_slice(), "no-store"),
            ("/client-revision.json", b"{}".as_slice(), "no-store"),
        ] {
            fixture.write(
                &format!("dist/{}", if uri == "/" { "index.html" } else { &uri[1..] }),
                bytes,
            );
            let response = fixture.get(uri, &[]).await;
            assert_eq!(response.status(), StatusCode::OK, "{uri}");
            assert_eq!(
                response.headers()[header::CACHE_CONTROL],
                cache_control,
                "{uri}"
            );
            let etag = response.headers()[header::ETAG]
                .to_str()
                .unwrap()
                .to_owned();
            assert_eq!(
                axum::body::to_bytes(response.into_body(), 100)
                    .await
                    .unwrap()
                    .as_ref(),
                bytes
            );
            let revalidated = fixture.get(uri, &[("if-none-match", &etag)]).await;
            assert_eq!(revalidated.status(), StatusCode::NOT_MODIFIED, "{uri}");
            assert_eq!(
                revalidated.headers()[header::CACHE_CONTROL],
                cache_control,
                "{uri}"
            );
        }
        let response = fixture.get("/play/character", &[]).await;
        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(response.headers()[header::CACHE_CONTROL], "no-cache");
    }

    #[tokio::test]
    async fn static_handler_preserves_original_asset_fallbacks_and_rejects_private_paths() {
        let fixture = StaticFixture::new();
        fixture.write("assets/sprite.webp", b"original sharp sprite");
        fixture.write("public/version.json", b"public version");
        for uri in [
            "/assets/sprite.webp",
            "/assets/sprite.a.webp",
            "/assets/sprite.big.webp",
        ] {
            let response = fixture.get(uri, &[("accept-encoding", "br, gzip")]).await;
            assert_eq!(response.status(), StatusCode::OK, "{uri}");
            assert!(!response.headers().contains_key(header::CONTENT_ENCODING));
            assert_eq!(response.headers()[header::CONTENT_TYPE], "image/webp");
            assert_eq!(
                axum::body::to_bytes(response.into_body(), 100)
                    .await
                    .unwrap()
                    .as_ref(),
                b"original sharp sprite"
            );
        }
        let response = fixture.get("/version.json", &[]).await;
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"public version"
        );
        for uri in [
            "/.env",
            "/assets/%2e%2e/private",
            "/assets/../private",
            "/package.json",
            "/native-validation-20261128/test.apk",
        ] {
            assert_eq!(
                fixture.get(uri, &[]).await.status(),
                StatusCode::FORBIDDEN,
                "{uri}"
            );
        }
        assert_eq!(
            fixture.get("/assets/missing.webp", &[]).await.status(),
            StatusCode::NOT_FOUND
        );
    }

    #[cfg(unix)]
    #[tokio::test]
    async fn static_handler_refuses_sidecars_that_escape_the_public_directory_or_target_private_files(
    ) {
        let fixture = StaticFixture::new();
        fixture.write("dist/app/main.js", b"safe original");
        let private = fixture.0.base_dir.join("private.txt");
        std::fs::write(&private, b"private server bytes").unwrap();
        std::os::unix::fs::symlink(&private, fixture.0.web_dir.join("dist/app/main.js.br"))
            .unwrap();
        let hidden = fixture.write("dist/app/.env", b"private sibling bytes");
        std::os::unix::fs::symlink(&hidden, fixture.0.web_dir.join("dist/app/main.js.gz")).unwrap();
        std::os::unix::fs::symlink(&private, fixture.0.web_dir.join("dist/app/escape.js")).unwrap();
        let response = fixture
            .get("/app/main.js", &[("accept-encoding", "br, gzip")])
            .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert!(!response.headers().contains_key(header::CONTENT_ENCODING));
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"safe original"
        );
        assert_eq!(
            fixture
                .get(
                    "/app/main.js",
                    &[("accept-encoding", "br, gzip, identity;q=0")]
                )
                .await
                .status(),
            StatusCode::NOT_ACCEPTABLE
        );
        assert_eq!(
            fixture.get("/app/escape.js", &[]).await.status(),
            StatusCode::NOT_FOUND
        );
    }

    #[tokio::test]
    async fn static_files_support_byte_ranges_head_and_conditional_revalidation() {
        let path = std::env::temp_dir().join(format!("h5-static-{}.js", uuid::Uuid::new_v4()));
        tokio::fs::write(&path, b"0123456789").await.unwrap();
        let request = |method: &str| Request::builder().method(method).uri("/app/test.js");
        let response = stream_public_file(
            path.clone(),
            "application/javascript; charset=utf-8",
            request("GET")
                .header(header::RANGE, "bytes=2-5")
                .body(Body::empty())
                .unwrap(),
        )
        .await;
        assert_eq!(response.status(), StatusCode::PARTIAL_CONTENT);
        assert_eq!(response.headers()[header::CONTENT_RANGE], "bytes 2-5/10");
        assert_eq!(response.headers()[header::CONTENT_LENGTH], "4");
        assert_eq!(
            axum::body::to_bytes(response.into_body(), 100)
                .await
                .unwrap()
                .as_ref(),
            b"2345"
        );

        let response = stream_public_file(
            path.clone(),
            "application/javascript; charset=utf-8",
            request("HEAD").body(Body::empty()).unwrap(),
        )
        .await;
        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(response.headers()[header::CONTENT_LENGTH], "10");
        let last_modified = response.headers()[header::LAST_MODIFIED].clone();
        assert!(axum::body::to_bytes(response.into_body(), 100)
            .await
            .unwrap()
            .is_empty());

        let response = stream_public_file(
            path.clone(),
            "application/javascript; charset=utf-8",
            request("GET")
                .header(header::IF_MODIFIED_SINCE, last_modified)
                .body(Body::empty())
                .unwrap(),
        )
        .await;
        assert_eq!(response.status(), StatusCode::NOT_MODIFIED);
        assert!(axum::body::to_bytes(response.into_body(), 100)
            .await
            .unwrap()
            .is_empty());
        tokio::fs::remove_file(path).await.unwrap();
    }

    #[tokio::test]
    async fn static_files_reject_invalid_ranges_and_missing_files_without_reading_payloads() {
        let path = std::env::temp_dir().join(format!("h5-static-{}.webp", uuid::Uuid::new_v4()));
        tokio::fs::write(&path, b"image").await.unwrap();
        let response = stream_public_file(
            path.clone(),
            "image/webp",
            Request::builder()
                .uri("/assets/test.webp")
                .header(header::RANGE, "bytes=100-200")
                .body(Body::empty())
                .unwrap(),
        )
        .await;
        assert_eq!(response.status(), StatusCode::RANGE_NOT_SATISFIABLE);
        tokio::fs::remove_file(&path).await.unwrap();
        let response = stream_public_file(path, "image/webp", Request::new(Body::empty())).await;
        assert_eq!(response.status(), StatusCode::NOT_FOUND);
    }

    #[test]
    fn only_normal_public_asset_paths_are_served() {
        for path in [
            "../data/runtime_db.json",
            "/etc/passwd",
            ".env",
            "node_modules/a/index.js",
            "android/gradle.properties",
            "assets/%2e%2e/private",
            "assets/../private",
            "release/game.AppImage",
            "native-validation-20261128/app-debug.apk",
            "assets/native-validation-20261128/original-app-debug.apk",
        ] {
            assert!(!safe_public_path(path), "{path}");
        }
        assert!(safe_public_path("assets/sprites/kiem.png"));
        assert!(safe_public_path("app/index-abcd.js"));
    }
}
