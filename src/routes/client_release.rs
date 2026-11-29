use crate::state::{AppState, CLIENT_REVISION, CLIENT_VERSION};
use axum::{
    extract::State,
    response::{
        sse::{Event, KeepAlive, Sse},
        IntoResponse,
    },
    Json,
};
use futures::{stream, Stream};
use serde_json::json;
use std::{
    convert::Infallible,
    path::{Path, PathBuf},
    sync::Arc,
    time::{Duration, Instant},
};
use tokio::{io::AsyncReadExt, sync::Mutex};

const REVISION_CACHE_TTL: Duration = Duration::from_secs(1);
const UPDATE_POLL_INTERVAL: Duration = Duration::from_secs(30);
const MAX_REVISION_BYTES: u64 = 4096;

// All clients share the disk check. In particular, many open SSE connections
// must not read release metadata separately on every polling interval.
static REVISION_CACHE: Mutex<RevisionCache> = Mutex::const_new(RevisionCache { current: None });

struct RevisionSnapshot {
    web_dir: PathBuf,
    checked_at: Instant,
    revision: String,
}

struct RevisionCache {
    current: Option<RevisionSnapshot>,
}

impl RevisionCache {
    async fn read(&mut self, web_dir: &Path, now: Instant) -> String {
        if let Some(snapshot) = &self.current {
            if snapshot.web_dir == web_dir
                && now.saturating_duration_since(snapshot.checked_at) < REVISION_CACHE_TTL
            {
                return snapshot.revision.clone();
            }
        }
        let revision = read_revision(web_dir)
            .await
            .unwrap_or_else(|| CLIENT_REVISION.to_owned());
        self.current = Some(RevisionSnapshot {
            web_dir: web_dir.to_owned(),
            checked_at: now,
            revision: revision.clone(),
        });
        revision
    }
}

async fn read_revision(web_dir: &Path) -> Option<String> {
    let file = tokio::fs::File::open(web_dir.join("dist/client-revision.json"))
        .await
        .ok()?;
    let mut content = Vec::new();
    file.take(MAX_REVISION_BYTES + 1)
        .read_to_end(&mut content)
        .await
        .ok()?;
    if content.len() > MAX_REVISION_BYTES as usize {
        return None;
    }
    let metadata: serde_json::Value = serde_json::from_slice(&content).ok()?;
    let revision = metadata.get("revision")?.as_str()?;
    (revision.len() == 64
        && revision
            .bytes()
            .all(|byte| byte.is_ascii_digit() || (b'a'..=b'f').contains(&byte)))
    .then(|| revision.to_owned())
}

async fn current_revision(web_dir: &Path) -> String {
    REVISION_CACHE
        .lock()
        .await
        .read(web_dir, Instant::now())
        .await
}

pub async fn api_client_version(State(state): State<Arc<AppState>>) -> impl IntoResponse {
    Json(json!({
        "revision": current_revision(&state.web_dir).await,
        "client": CLIENT_VERSION
    }))
}

fn revision_events(
    web_dir: PathBuf,
    interval: Duration,
) -> impl Stream<Item = Result<Event, Infallible>> {
    stream::unfold(
        (web_dir, None::<String>),
        move |(web_dir, previous)| async move {
            loop {
                if previous.is_some() {
                    tokio::time::sleep(interval).await;
                }
                let revision = current_revision(&web_dir).await;
                if previous.as_deref() != Some(revision.as_str()) {
                    let event = Event::default()
                        .data(json!({"revision": revision, "client": CLIENT_VERSION}).to_string());
                    return Some((Ok(event), (web_dir, Some(revision))));
                }
            }
        },
    )
}

pub async fn api_client_updates(
    State(state): State<Arc<AppState>>,
) -> Sse<impl Stream<Item = Result<Event, Infallible>>> {
    Sse::new(revision_events(state.web_dir.clone(), UPDATE_POLL_INTERVAL)).keep_alive(
        KeepAlive::new()
            .interval(Duration::from_secs(25))
            .text("keep-alive"),
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::to_bytes;
    use futures::StreamExt;

    fn write_revision(web_dir: &Path, revision: &str) {
        std::fs::create_dir_all(web_dir.join("dist")).unwrap();
        std::fs::write(
            web_dir.join("dist/client-revision.json"),
            json!({"revision": revision}).to_string(),
        )
        .unwrap();
    }

    #[tokio::test]
    async fn generated_revision_reaches_version_endpoint_and_live_update_stream() {
        let state = crate::state::test_support::state();
        let first = "a".repeat(64);
        let second = "b".repeat(64);
        write_revision(&state.web_dir, &first);
        let response = api_client_version(State(state.clone()))
            .await
            .into_response();
        let body = to_bytes(response.into_body(), 4096).await.unwrap();
        assert_eq!(
            serde_json::from_slice::<serde_json::Value>(&body).unwrap()["revision"],
            first
        );

        let response = Sse::new(revision_events(
            state.web_dir.clone(),
            Duration::from_millis(10),
        ))
        .into_response();
        let stream = response.into_body().into_data_stream();
        tokio::pin!(stream);
        let initial = stream.next().await.unwrap().unwrap();
        assert!(std::str::from_utf8(&initial).unwrap().contains(&first));
        write_revision(&state.web_dir, &second);
        let changed = tokio::time::timeout(Duration::from_secs(4), stream.next())
            .await
            .expect("A static-only release switch must notify an already-open stream")
            .unwrap()
            .unwrap();
        assert!(std::str::from_utf8(&changed).unwrap().contains(&second));
    }

    #[tokio::test]
    async fn shared_revision_cache_avoids_repeated_reads_and_refreshes() {
        let state = crate::state::test_support::state();
        let first = "c".repeat(64);
        let second = "d".repeat(64);
        let mut cache = RevisionCache { current: None };
        let now = Instant::now();
        write_revision(&state.web_dir, &first);
        assert_eq!(cache.read(&state.web_dir, now).await, first);
        write_revision(&state.web_dir, &second);
        assert_eq!(cache.read(&state.web_dir, now).await, first);
        assert_eq!(
            cache.read(&state.web_dir, now + REVISION_CACHE_TTL).await,
            second
        );
    }

    #[tokio::test]
    async fn missing_invalid_and_oversized_release_metadata_falls_back_to_legacy() {
        let state = crate::state::test_support::state();
        let path = state.web_dir.join("dist/client-revision.json");
        assert_eq!(read_revision(&state.web_dir).await, None);
        let mut cache = RevisionCache { current: None };
        assert_eq!(
            cache.read(&state.web_dir, Instant::now()).await,
            CLIENT_REVISION
        );
        std::fs::create_dir_all(state.web_dir.join("dist")).unwrap();
        for invalid in [
            "not json".to_owned(),
            json!({"revision": "A".repeat(64)}).to_string(),
            json!({"revision": "short"}).to_string(),
            json!({"revision": "e".repeat(64), "extra": "x".repeat(4096)}).to_string(),
        ] {
            std::fs::write(&path, invalid).unwrap();
            assert_eq!(read_revision(&state.web_dir).await, None);
        }
    }
}
