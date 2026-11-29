mod actor_movement;
mod authority;
mod catalog;
mod config;
mod deployment;
mod gamota;
mod http_security;
mod map_terrain;
mod password;
mod routes;
mod state;
mod storage;
mod systems;
mod voice_cache;
mod ws;

use crate::routes::{
    admin::{
        api_admin_activities, api_admin_activity_action, api_admin_activity_rewards,
        api_admin_bots, api_admin_catalog, api_admin_character_action, api_admin_character_detail,
        api_admin_characters, api_admin_giftcode_delete, api_admin_giftcodes_get,
        api_admin_giftcodes_post, api_admin_history, api_admin_items, api_admin_kick,
        api_admin_moderation, api_admin_overview, api_admin_rates_get, api_admin_rates_post,
        api_admin_realm_opening_get, api_admin_realm_opening_post, api_admin_sepay_approve,
        api_admin_sepay_config_get, api_admin_sepay_config_post, api_admin_sepay_order_detail,
        api_admin_sepay_orders, api_admin_server_config_get, api_admin_server_config_post,
    },
    auth::{
        api_client_updates, api_client_version, api_clienterr, api_community_config,
        api_create_character, api_gate_login, api_geo, api_google, api_login, api_me,
        api_notices, api_password, api_push_get, api_push_post, api_register, api_rename,
        api_servers, api_session, api_status, api_test_calendar, api_ticket, api_turnstile,
        api_voice_get, api_voice_post, health_handler, readyz_handler,
    },
    database::{api_admin_db_table_rows, api_admin_db_table_save, api_admin_db_tables},
    gamota::{api_gamota, api_gamota_link, api_gamota_link_gift, api_gamota_login},
    payment::{
        api_sepay_create_order, api_sepay_get_order, api_sepay_method, api_sepay_offers,
        api_sepay_order_qr, api_sepay_webhook,
    },
    static_files::{admin_html_handler, standalone_static_handler},
};
use crate::state::AppState;
use anyhow::Context;
use axum::{
    http::HeaderValue,
    routing::{get, post},
    Router,
};
use std::net::SocketAddr;
use std::path::PathBuf;
use std::{future::IntoFuture, time::Duration};
use tower_http::cors::{Any, CorsLayer};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    ws::validate_connection_limit()?;
    deployment::validate(std::env::var("APP_ENV").ok().as_deref())?;

    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "thiendaoh5_server=info".into()),
        )
        .init();

    let base_dir = std::env::var_os("GAME_BASE_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from(env!("CARGO_MANIFEST_DIR")));

    // Catalogs must be selected before AppState builds indexes. PostgreSQL is
    // required so runtime storage cannot silently switch to local JSON.
    let database_url = std::env::var("DATABASE_URL")
        .context("DATABASE_URL is required; file-backed runtime storage is disabled")?;
    anyhow::ensure!(
        !database_url.trim().is_empty(),
        "DATABASE_URL is set but empty"
    );
    let (mut authority, repository) = authority::AuthorityLease::initialize(&database_url).await?;
    let catalogs = repository.load_all_catalogs().await?;
    catalog::initialize(catalogs.clone())?;
    let state = AppState::load_with_catalog_overrides(base_dir, catalogs)?;
    *state.storage.write().await = Some(repository);
    state.initialize_storage().await?;
    tracing::info!(
        "Loaded Thiên Kiếp Lục Standalone Server: {} maps, {} monsters, {} quests, {} items, {} skills, {} sects",
        state.maps.len(),
        state.monsters_catalog.len(),
        state.quests_catalog.len(),
        state.items_catalog.len(),
        state.skills_catalog.len(),
        state.sects_catalog.len()
    );

    let (world_stop_tx, world_stop_rx) = tokio::sync::watch::channel(false);
    let mut world = tokio::spawn(ws::run_world_loop_until_shutdown(
        state.clone(),
        world_stop_rx,
    ));

    let cors = if let Ok(configured_origins) = std::env::var("CORS_ALLOWED_ORIGINS") {
        let origins = configured_origins
            .split(',')
            .map(str::trim)
            .filter(|origin| !origin.is_empty())
            .map(HeaderValue::try_from)
            .collect::<std::result::Result<Vec<_>, _>>()?;
        if origins.is_empty() {
            anyhow::bail!("CORS_ALLOWED_ORIGINS must contain at least one origin");
        }
        CorsLayer::new()
            .allow_origin(origins)
            .allow_methods(Any)
            .allow_headers(Any)
    } else {
        CorsLayer::new()
            .allow_origin(Any)
            .allow_methods(Any)
            .allow_headers(Any)
    };

    let admission = authority.health();
    let app = Router::new()
        // Health & Readiness
        .route("/readyz", get(readyz_handler))
        .route("/health", get(health_handler))
        // Web Admin & Database Explorer Suite
        .route("/admin", get(admin_html_handler))
        .route("/admin/", get(admin_html_handler))
        // Auth, Account & Server Selection APIs (routes/auth.rs)
        .route("/api/geo", get(api_geo))
        .route("/api/client-version", get(api_client_version))
        .route("/api/client-updates", get(api_client_updates))
        .route("/api/test-calendar", get(api_test_calendar))
        .route("/api/status", get(api_status))
        .route("/api/community-config", get(api_community_config))
        .route("/api/notices", get(api_notices))
        .route("/api/turnstile", get(api_turnstile))
        .route("/api/google", get(api_google))
        .route("/api/gamota", get(api_gamota).post(api_gamota_login))
        .route("/api/gamota/link", post(api_gamota_link))
        .route("/api/gamota/linkGift", post(api_gamota_link_gift))
        .route("/api/servers", get(api_servers))
        .route("/api/register", post(api_register))
        .route("/api/login", post(api_login))
        .route("/api/ticket", post(api_ticket))
        .route("/api/session", post(api_session))
        .route("/api/gate-login", post(api_gate_login))
        .route("/api/me", get(api_me))
        .route("/api/character", post(api_create_character))
        .route("/api/password", post(api_password))
        .route("/api/rename", post(api_rename))
        .route("/api/push", get(api_push_get).post(api_push_post))
        .route("/api/push/off", post(api_push_post))
        .route("/api/voice", post(api_voice_post))
        .route("/api/voice/:id", get(api_voice_get))
        .route("/api/clienterr", post(api_clienterr))
        // SePay Payment APIs (routes/payment.rs)
        .route("/api/payments/sepay/method", get(api_sepay_method))
        .route("/api/payments/sepay/offers", get(api_sepay_offers))
        .route("/api/payments/sepay/webhook", post(api_sepay_webhook))
        .route("/api/payments/sepay/orders", post(api_sepay_create_order))
        .route("/api/payments/sepay/orders/:code", get(api_sepay_get_order))
        .route(
            "/api/payments/sepay/orders/:code/qr",
            get(api_sepay_order_qr),
        )
        // Admin & GM APIs (routes/admin.rs)
        .route(
            "/api/admin/server-config",
            get(api_admin_server_config_get).post(api_admin_server_config_post),
        )
        .route("/api/admin/overview", get(api_admin_overview))
        .route("/api/admin/catalog", get(api_admin_catalog))
        .route("/api/admin/items", get(api_admin_items))
        .route("/api/admin/characters", get(api_admin_characters))
        .route(
            "/api/admin/characters/:id",
            get(api_admin_character_detail).post(api_admin_character_action),
        )
        .route(
            "/api/admin/characters/:id/moderation",
            post(api_admin_moderation),
        )
        .route("/api/admin/characters/:id/kick", post(api_admin_kick))
        .route(
            "/api/admin/rates",
            get(api_admin_rates_get).post(api_admin_rates_post),
        )
        .route(
            "/api/admin/realm-opening",
            get(api_admin_realm_opening_get).post(api_admin_realm_opening_post),
        )
        .route(
            "/api/admin/sepay",
            get(api_admin_sepay_config_get).post(api_admin_sepay_config_post),
        )
        .route("/api/admin/sepay/orders", get(api_admin_sepay_orders))
        .route(
            "/api/admin/sepay/orders/:code",
            get(api_admin_sepay_order_detail),
        )
        .route(
            "/api/admin/sepay/orders/:code/approve",
            post(api_admin_sepay_approve),
        )
        .route(
            "/api/admin/giftcodes",
            get(api_admin_giftcodes_get).post(api_admin_giftcodes_post),
        )
        .route("/api/admin/giftcodes/:code", post(api_admin_giftcodes_post))
        .route(
            "/api/admin/giftcodes/:code/delete",
            post(api_admin_giftcode_delete),
        )
        .route("/api/admin/activities", get(api_admin_activities))
        .route("/api/admin/activities/:id", post(api_admin_activity_action))
        .route(
            "/api/admin/activity-rewards/:id",
            get(api_admin_activity_rewards).post(api_admin_activity_action),
        )
        .route("/api/admin/activity-enter", post(api_admin_activity_action))
        .route("/api/admin/activity-exit", post(api_admin_activity_action))
        .route("/api/admin/test-stop-all", post(api_admin_activity_action))
        .route(
            "/api/admin/bots",
            get(api_admin_bots).post(api_admin_activity_action),
        )
        .route("/api/admin/history", get(api_admin_history))
        // Database Explorer & Live Row Editor APIs (routes/database.rs)
        .route("/api/admin/db/tables", get(api_admin_db_tables))
        .route(
            "/api/admin/db/table/:name",
            get(api_admin_db_table_rows).post(api_admin_db_table_save),
        )
        // Colyseus Authoritative WebSocket Endpoint (ws.rs)
        .route("/ws/:room", get(ws::ws_handler))
        // Standalone Local Disk Static File Server (routes/static_files.rs)
        .fallback(standalone_static_handler)
        .layer(axum::middleware::from_fn(http_security::protect_api))
        .layer(cors)
        .layer(axum::middleware::from_fn(move |request, next| {
            let admission = admission.clone();
            async move { admission.admit(request, next).await }
        }))
        .with_state(state.clone());

    let port: u16 = std::env::var("PORT")
        .ok()
        .and_then(|s| s.parse().ok())
        .unwrap_or(3000);
    let bind_ip = std::env::var("BIND_ADDR")
        .unwrap_or_else(|_| "127.0.0.1".into())
        .parse::<std::net::IpAddr>()?;
    let addr = SocketAddr::from((bind_ip, port));
    tracing::info!(
        "Thiên Kiếp Lục Standalone Rust Server listening on http://127.0.0.1:{}",
        port
    );

    let listener = tokio::net::TcpListener::bind(addr).await?;
    let (stop_tx, stop_rx) = tokio::sync::oneshot::channel();
    let server = axum::serve(listener, app)
        .with_graceful_shutdown(async {
            let _ = stop_rx.await;
        })
        .into_future();
    tokio::pin!(server);
    let mut server_finished = false;
    let mut world_finished = false;
    let mut outcome = tokio::select! {
        _ = shutdown_signal() => Ok(()),
        error = authority.wait_lost() => Err(error),
        result = &mut world => {
            world_finished = true;
            Err(anyhow::anyhow!("World simulation stopped unexpectedly: {result:?}"))
        },
        result = &mut server => {
            server_finished = true;
            result.context("HTTP server stopped")
        }
    };
    // Quiesce ingress first. A room may already be waiting for its durable
    // commit; cancelling it here would leave the commit acknowledgement and
    // in-memory publication unfinished. Its fence stays live until it drains.
    authority.stop_admission();
    state.begin_socket_shutdown();
    let _ = stop_tx.send(());
    world_stop_tx.send_replace(true);
    let drain_result = {
        let drain = async {
            let world_drain = async {
                if !world_finished {
                    (&mut world).await.context("World shutdown failed")?;
                }
                Ok::<_, anyhow::Error>(())
            };
            let (world_result, (), socket_result) = tokio::join!(
                world_drain,
                authority.wait_requests_drained(),
                state.wait_for_sockets(),
            );
            world_result.and(socket_result)
        };
        tokio::pin!(drain);
        if server_finished {
            drain.await
        } else {
            // Continue polling HTTP while existing handlers and socket cleanup
            // finish. The authority fence remains live throughout this drain.
            tokio::select! {
                result = &mut drain => result,
                result = &mut server => {
                    server_finished = true;
                    if let Err(error) = result {
                        tracing::warn!(%error, "HTTP server stopped during shutdown drain");
                    }
                    drain.await
                }
            }
        }
    };
    if let Err(error) = drain_result {
        tracing::error!(%error, "Shutdown could not finish every admitted operation");
        if outcome.is_ok() {
            outcome = Err(error);
        }
    }
    authority.begin_shutdown();
    if !server_finished {
        match tokio::time::timeout(Duration::from_secs(5), &mut server).await {
            Ok(result) => result.context("HTTP server shutdown failed")?,
            Err(_) => tracing::warn!("Closing remaining connections after shutdown drain deadline"),
        }
    }
    // Every accepted mutation was committed before publication. Shutdown never
    // writes an old process snapshot after the authority fence has been revoked.
    outcome
}

async fn shutdown_signal() {
    #[cfg(unix)]
    {
        let mut terminate =
            tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate())
                .expect("SIGTERM handler");
        tokio::select! { _ = tokio::signal::ctrl_c() => {}, _ = terminate.recv() => {} }
    }
    #[cfg(not(unix))]
    {
        let _ = tokio::signal::ctrl_c().await;
    }
}
