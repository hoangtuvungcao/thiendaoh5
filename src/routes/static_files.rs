use crate::state::AppState;
use axum::{
    extract::State,
    http::{header, StatusCode, Uri},
    response::{IntoResponse, Response},
};
use std::sync::Arc;

pub async fn admin_html_handler(State(state): State<Arc<AppState>>) -> Response {
    let admin_file = state.base_dir.join("admin").join("index.html");
    let built_admin = state.web_dir.join("dist").join("admin.html");
    let target = if built_admin.is_file() {
        built_admin
    } else if admin_file.is_file() {
        admin_file
    } else {
        resolve_web_file(&state, "admin.html").unwrap_or_else(|| state.web_dir.join("admin.html"))
    };
    if let Ok(bytes) = tokio::fs::read(&target).await {
        (
            StatusCode::OK,
            [(header::CONTENT_TYPE, "text/html; charset=utf-8")],
            bytes,
        )
            .into_response()
    } else {
        StatusCode::NOT_FOUND.into_response()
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

pub async fn standalone_static_handler(uri: Uri, State(state): State<Arc<AppState>>) -> Response {
    let raw_path = uri.path();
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
        if let Ok(bytes) = tokio::fs::read(&local_file).await {
            return (
                StatusCode::OK,
                [
                    (header::CONTENT_TYPE, ct),
                    (header::ACCESS_CONTROL_ALLOW_ORIGIN, "*"),
                ],
                bytes,
            )
                .into_response();
        }
    }

    for variant_suffix in [".a.webp", ".s.webp", ".as.webp", ".big.webp", ".thumb.webp"] {
        if let Some(stem) = rel_path.strip_suffix(variant_suffix) {
            if let Some(base_webp) = resolve_web_file(&state, &format!("{}.webp", stem)) {
                if let Ok(bytes) = tokio::fs::read(&base_webp).await {
                    return (
                        StatusCode::OK,
                        [
                            (header::CONTENT_TYPE, "image/webp"),
                            (header::ACCESS_CONTROL_ALLOW_ORIGIN, "*"),
                        ],
                        bytes,
                    )
                        .into_response();
                }
            }
        }
    }

    if !rel_path.contains('.') {
        let index_file = resolve_web_file(&state, "index.html")
            .unwrap_or_else(|| state.web_dir.join("index.html"));
        if let Ok(bytes) = tokio::fs::read(&index_file).await {
            return (
                StatusCode::OK,
                [(header::CONTENT_TYPE, "text/html; charset=utf-8")],
                bytes,
            )
                .into_response();
        }
    }

    StatusCode::NOT_FOUND.into_response()
}

#[cfg(test)]
mod tests {
    use super::*;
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
