use super::*;
use axum::body::to_bytes;

#[tokio::test]
async fn canceled_configuration_waiter_cannot_commit_a_document_before_cache_publication() {
    for action in ["config", "rates", "realm"] {
        let state = crate::state::test_support::state();
        state.save_db().await.unwrap();
        let original = serde_json::to_value(&*state.db.read().await).unwrap();
        let saved = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
        let mut next = state.config.read().await.clone();
        next.rates.tu_vi_kill_multiplier = 7.0;
        next.rates.tu_vi_quest_multiplier = 3.0;
        let held_reader = state.config.read().await;
        let task_state = state.clone();
        let task = tokio::spawn(async move {
            match action {
                "config" => api_admin_server_config_post(State(task_state), Json(next)).await,
                "rates" => api_admin_rates_post(State(task_state), Json(json!({"tuVi":7})))
                    .await
                    .into_response(),
                _ => {
                    api_admin_realm_opening_post(State(task_state), Json(json!({"full":false})))
                        .await
                }
            }
        });
        // Tokio's fair lock blocks new readers once the route's writer queues.
        // This proves the handler reached the contested publication boundary.
        tokio::time::timeout(std::time::Duration::from_secs(5), async {
            loop {
                if state.config.try_read().is_err() {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .expect("Configuration writer must queue");
        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            original,
            "{action}"
        );
        assert_eq!(
            std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            saved,
            "{action}"
        );
        task.abort();
        assert!(task.await.unwrap_err().is_cancelled());
        drop(held_reader);
        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            original
        );
    }
}

#[tokio::test]
async fn configured_quest_rate_updates_rewards_immediately_and_survives_restart() {
    let state = crate::state::test_support::state();
    let mut cfg = state.config.read().await.clone();
    cfg.rates.tu_vi_quest_multiplier = 2.25;
    cfg.community.zalo_url = "https://zalo.me/g/admin-updated".to_owned();
    cfg.community.discord_url = "https://discord.gg/admin-updated".to_owned();
    let response = api_admin_server_config_post(State(state.clone()), Json(cfg.clone())).await;
    assert_eq!(response.status(), StatusCode::OK);
    let quest = json!({"rewards":{"tuVi":100,"tuViPct":0.01}});
    let character = || json!({"sect":"thaiHu","realm":0,"layer":9,"tuVi":0,"tuViReq":100000,"skills":{},"inventory":[]});
    let mut ch = character();
    crate::ws::grant_quest_rewards(&state, &mut ch, &quest).unwrap();
    assert_eq!(ch["tuVi"], 1350); // (100 + max(100, 500)) × 2.25
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    let restored_config = restored.config.read().await.clone();
    assert_eq!(restored_config.community.zalo_url, cfg.community.zalo_url);
    assert_eq!(
        restored_config.community.discord_url,
        cfg.community.discord_url
    );
    let mut ch = character();
    crate::ws::grant_quest_rewards(&restored, &mut ch, &quest).unwrap();
    assert_eq!(ch["tuVi"], 1350);

    cfg.rates.tu_vi_quest_multiplier = -1.0;
    assert_eq!(
        api_admin_server_config_post(State(state.clone()), Json(cfg.clone()))
            .await
            .status(),
        StatusCode::BAD_REQUEST
    );
    assert_eq!(state.quest_reward_multiplier(), 2.25);
    cfg.rates.tu_vi_quest_multiplier = 0.0;
    assert_eq!(
        api_admin_server_config_post(State(state.clone()), Json(cfg))
            .await
            .status(),
        StatusCode::OK
    );
    let mut ch = character();
    crate::ws::grant_quest_rewards(&state, &mut ch, &quest).unwrap();
    assert_eq!(ch["tuVi"], 0);
}

#[tokio::test]
async fn public_community_config_exposes_only_the_two_safe_destinations() {
    let state = crate::state::test_support::state();
    {
        let mut config = state.config.write().await;
        config.rates.tu_vi_kill_multiplier = 42.0;
        config.community.zalo_url = "https://zalo.me/g/public".to_owned();
        config.community.discord_url = "https://discord.gg/public".to_owned();
    }
    let response = crate::routes::auth::api_community_config(State(state))
        .await
        .into_response();
    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(
        response.headers()[axum::http::header::CACHE_CONTROL],
        "no-store"
    );
    let bytes = to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
    let body: Value = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(
        body,
        json!({
            "zalo_url":"https://zalo.me/g/public",
            "discord_url":"https://discord.gg/public",
        })
    );
}

#[tokio::test]
async fn status_capacity_uses_configured_lines_instead_of_five() {
    let state = crate::state::test_support::state();
    {
        let mut config = state.config.write().await;
        config.max_players_per_line = 77;
        config.lines_per_map = 3;
    }
    let response = crate::routes::auth::api_status(State(state))
        .await
        .into_response();
    let bytes = to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
    let status: Value = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(status["cap"], 231);
}
