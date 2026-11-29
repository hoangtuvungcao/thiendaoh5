use super::*;
use axum::body::to_bytes;

async fn fixture() -> (Arc<AppState>, HeaderMap) {
    let state = crate::state::test_support::state();
    let account = AccountRecord {
        id: 77,
        username: "voice-owner".into(),
        password: "unused-test-password".into(),
        token: "test-voice-token".into(),
        banned: false,
        ban_reason: None,
        created_at: 0,
        gamota_user_id: None,
        gamota_real: false,
    };
    state
        .token_to_account
        .insert(account.token.clone(), account.id);
    state
        .db
        .write()
        .await
        .accounts
        .insert(account.username.clone(), account);
    let mut headers = HeaderMap::new();
    headers.insert(
        header::AUTHORIZATION,
        "Bearer test-voice-token".parse().unwrap(),
    );
    (state, headers)
}

async fn recording_id(response: Response) -> String {
    assert_eq!(response.status(), StatusCode::OK);
    let body = to_bytes(response.into_body(), 1024).await.unwrap();
    let value: Value = serde_json::from_slice(&body).unwrap();
    value["id"].as_str().unwrap().to_owned()
}

#[tokio::test]
async fn voice_upload_authentication_limits_and_latest_clip_match_the_real_http_handlers() {
    let (state, headers) = fixture().await;
    assert_eq!(
        api_voice_post(
            HeaderMap::new(),
            State(state.clone()),
            Bytes::from_static(b"unauthenticated")
        )
        .await
        .status(),
        StatusCode::UNAUTHORIZED
    );
    let first = recording_id(
        api_voice_post(
            headers.clone(),
            State(state.clone()),
            Bytes::from_static(b"first recording"),
        )
        .await,
    )
    .await;
    assert!(first.starts_with("voice_77_"));
    for body in [
        Bytes::new(),
        Bytes::from(vec![0; crate::voice_cache::MAX_RECORDING_BYTES + 1]),
    ] {
        assert_eq!(
            api_voice_post(headers.clone(), State(state.clone()), body)
                .await
                .status(),
            StatusCode::PAYLOAD_TOO_LARGE
        );
    }
    let response = api_voice_get(Path(first.clone()), State(state.clone())).await;
    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(response.headers()[header::CONTENT_TYPE], "audio/webm");
    assert_eq!(
        to_bytes(response.into_body(), 1024).await.unwrap(),
        b"first recording"[..]
    );
    let second = recording_id(
        api_voice_post(
            headers,
            State(state.clone()),
            Bytes::from_static(b"second recording"),
        )
        .await,
    )
    .await;
    assert_ne!(first, second);
    assert_eq!(
        api_voice_get(Path(first), State(state.clone()))
            .await
            .status(),
        StatusCode::NOT_FOUND
    );
    let response = api_voice_get(Path(second), State(state)).await;
    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(
        to_bytes(response.into_body(), 1024).await.unwrap(),
        b"second recording"[..]
    );
}

#[tokio::test]
async fn expired_voice_returns_not_found_while_another_account_can_upload_normally() {
    let (state, headers) = fixture().await;
    assert!(state.voice_blobs.lock().await.insert(
        88,
        "expired".into(),
        b"old voice",
        std::time::Instant::now() - Duration::from_secs(3600),
    ));
    assert_eq!(
        api_voice_get(Path("expired".into()), State(state.clone()))
            .await
            .status(),
        StatusCode::NOT_FOUND
    );
    let id = recording_id(
        api_voice_post(
            headers,
            State(state.clone()),
            Bytes::from_static(b"new voice"),
        )
        .await,
    )
    .await;
    assert_eq!(
        api_voice_get(Path(id), State(state)).await.status(),
        StatusCode::OK
    );
}
