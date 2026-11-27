use super::*;
use axum::body::to_bytes;

#[tokio::test]
async fn configured_quest_rate_updates_rewards_immediately_and_survives_restart() {
    let state = crate::state::test_support::state();
    let mut cfg = state.config.read().await.clone();
    cfg.rates.tu_vi_quest_multiplier = 2.25;
    let response = api_admin_server_config_post(State(state.clone()), Json(cfg.clone())).await;
    assert_eq!(response.status(), StatusCode::OK);
    let quest = json!({"rewards":{"tuVi":100,"tuViPct":0.01}});
    let character = || json!({"sect":"thaiHu","realm":0,"layer":9,"tuVi":0,"tuViReq":100000,"skills":{},"inventory":[]});
    let mut ch = character();
    crate::ws::grant_quest_rewards(&state, &mut ch, &quest);
    assert_eq!(ch["tuVi"], 1350); // (100 + max(100, 500)) × 2.25
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    let mut ch = character();
    crate::ws::grant_quest_rewards(&restored, &mut ch, &quest);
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
    crate::ws::grant_quest_rewards(&state, &mut ch, &quest);
    assert_eq!(ch["tuVi"], 0);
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
