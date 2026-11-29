use crate::storage::PgRepository;
use anyhow::{anyhow, bail, Context, Result};
use axum::{
    extract::Request,
    http::StatusCode,
    middleware::Next,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::json;
use sqlx::{Connection, PgConnection};
use std::{
    sync::{
        atomic::{AtomicBool, Ordering},
        Arc, Mutex,
    },
    time::Duration,
};
use tokio::{
    sync::{watch, Notify},
    task::JoinHandle,
};

// The session lock and all runtime transaction locks use different keys. The
// connection owning this lock is never returned to a pool or reconnected.
const AUTHORITY_LOCK: i64 = 81_237_105_521_002;
const HEARTBEAT_INTERVAL: Duration = Duration::from_secs(1);
const HEARTBEAT_TIMEOUT: Duration = Duration::from_secs(2);

#[derive(Clone)]
pub struct AuthorityHealth(Arc<AtomicBool>, Arc<RequestDrain>);

#[derive(Default)]
struct RequestDrain {
    active: Mutex<usize>,
    idle: Notify,
}

struct AdmittedRequest(Arc<RequestDrain>);

impl Drop for AdmittedRequest {
    fn drop(&mut self) {
        let mut active = self
            .0
            .active
            .lock()
            .unwrap_or_else(|error| error.into_inner());
        *active -= 1;
        if *active == 0 {
            self.0.idle.notify_waiters();
        }
    }
}

impl AuthorityHealth {
    fn new() -> Self {
        Self(
            Arc::new(AtomicBool::new(true)),
            Arc::new(RequestDrain::default()),
        )
    }

    fn stop_admission(&self) {
        // Serialize admission and the drain boundary so a request accepted
        // immediately before shutdown is always included in the wait.
        let _active = self
            .1
            .active
            .lock()
            .unwrap_or_else(|error| error.into_inner());
        self.0.store(false, Ordering::Release);
    }

    fn try_admit(&self) -> Option<AdmittedRequest> {
        let mut active = self
            .1
            .active
            .lock()
            .unwrap_or_else(|error| error.into_inner());
        if !self.0.load(Ordering::Acquire) {
            return None;
        }
        *active += 1;
        Some(AdmittedRequest(self.1.clone()))
    }

    async fn wait_drained(&self) {
        loop {
            let notified = self.1.idle.notified();
            tokio::pin!(notified);
            notified.as_mut().enable();
            if *self
                .1
                .active
                .lock()
                .unwrap_or_else(|error| error.into_inner())
                == 0
            {
                return;
            }
            notified.await;
        }
    }

    pub async fn admit(&self, request: Request, next: Next) -> Response {
        let Some(_request) = self.try_admit() else {
            return (
                StatusCode::SERVICE_UNAVAILABLE,
                Json(json!({"ok":false,"authority":"unavailable"})),
            )
                .into_response();
        };
        next.run(request).await
    }
}

pub struct AuthorityLease {
    repository: Arc<PgRepository>,
    health: AuthorityHealth,
    lost: watch::Receiver<Option<String>>,
    monitor: JoinHandle<()>,
    #[cfg(test)]
    backend_pid: i32,
}

impl AuthorityLease {
    /// Locks before bootstrap and advances the fence on that same session.
    /// Losing this connection rolls back pending startup writes rather than
    /// letting a stale pooled request invalidate a newer server.
    pub async fn initialize(database_url: &str) -> Result<(Self, Arc<PgRepository>)> {
        let mut connection =
            tokio::time::timeout(Duration::from_secs(10), PgConnection::connect(database_url))
                .await
                .context("Timed out connecting the PostgreSQL authority session")??;
        let (locked, backend_pid): (bool, i32) = tokio::time::timeout(
            HEARTBEAT_TIMEOUT,
            sqlx::query_as("SELECT pg_try_advisory_lock($1), pg_backend_pid()")
                .bind(AUTHORITY_LOCK)
                .fetch_one(&mut connection),
        )
        .await
        .context("Timed out acquiring the PostgreSQL authority lock")??;
        if !locked {
            bail!("Another H5 server already owns this database; only one authoritative instance may run");
        }
        PgRepository::bootstrap_on_connection(&mut connection).await?;
        let token = uuid::Uuid::new_v4().to_string();
        let fence = PgRepository::claim_authority_on_connection(&mut connection, &token).await?;
        let epoch = fence.epoch;
        let repository = PgRepository::connect_existing(database_url).await?;
        let repository = Arc::new(repository.with_authority_fence(fence));
        repository.check_ready().await?;
        let health = AuthorityHealth::new();
        let (lost_tx, lost) = watch::channel(None);
        let monitored_repository = repository.clone();
        let monitored_health = health.clone();
        let monitor = tokio::spawn(async move {
            let mut interval = tokio::time::interval(HEARTBEAT_INTERVAL);
            interval.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
            loop {
                interval.tick().await;
                let probe = tokio::time::timeout(
                    HEARTBEAT_TIMEOUT,
                    sqlx::query_as::<_, (i32, bool)>(
                        "SELECT pg_backend_pid(), EXISTS (SELECT 1 FROM pg_locks WHERE locktype='advisory' AND pid=pg_backend_pid() AND granted AND objsubid=1 AND classid::bigint*4294967296+objid::bigint=$1) AND EXISTS (SELECT 1 FROM h5.runtime_meta WHERE singleton=1 AND authority_epoch=$2 AND authority_token=$3)",
                    )
                    .bind(AUTHORITY_LOCK)
                    .bind(epoch)
                    .bind(&token)
                    .fetch_one(&mut connection),
                )
                .await;
                let reason = match probe {
                    Ok(Ok((pid, true))) if pid == backend_pid => continue,
                    Ok(Ok(_)) => {
                        "PostgreSQL authority session no longer owns its lifetime lock or current fence".into()
                    }
                    Ok(Err(error)) => format!("PostgreSQL authority session was lost: {error}"),
                    Err(_) => "PostgreSQL authority session heartbeat timed out".into(),
                };
                monitored_repository.revoke_authority();
                monitored_health.stop_admission();
                tracing::error!(%reason, "Stopping after authority loss; reconnect is forbidden");
                let _ = lost_tx.send(Some(reason));
                break;
            }
        });
        tracing::info!(
            epoch,
            backend_pid,
            "Acquired exclusive PostgreSQL game authority"
        );
        Ok((
            Self {
                repository: repository.clone(),
                health,
                lost,
                monitor,
                #[cfg(test)]
                backend_pid,
            },
            repository,
        ))
    }

    pub fn health(&self) -> AuthorityHealth {
        self.health.clone()
    }

    /// Refuse new HTTP work while allowing already staged room transactions
    /// to finish under this process's still-monitored authority fence.
    pub(crate) fn stop_admission(&self) {
        self.health.stop_admission();
    }

    pub(crate) async fn wait_requests_drained(&self) {
        self.health.wait_drained().await;
    }

    pub fn begin_shutdown(&self) {
        self.stop_admission();
        self.repository.revoke_authority();
    }

    pub async fn wait_lost(&mut self) -> anyhow::Error {
        loop {
            if let Some(reason) = self.lost.borrow().clone() {
                return anyhow!(reason);
            }
            if self.lost.changed().await.is_err() {
                self.begin_shutdown();
                return anyhow!("PostgreSQL authority monitor stopped unexpectedly");
            }
        }
    }
}

impl Drop for AuthorityLease {
    fn drop(&mut self) {
        self.begin_shutdown();
        self.monitor.abort();
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn shutdown_rejects_new_http_work_and_waits_for_admitted_handlers() {
        use axum::{body::Body, routing::get, Router};
        use tower::ServiceExt;

        let health = AuthorityHealth::new();
        let started = Arc::new(Notify::new());
        let finish = Arc::new(Notify::new());
        let app = Router::new()
            .route(
                "/mutation",
                get({
                    let started = started.clone();
                    let finish = finish.clone();
                    move || async move {
                        started.notify_one();
                        finish.notified().await;
                        "committed"
                    }
                }),
            )
            .layer(axum::middleware::from_fn({
                let health = health.clone();
                move |request, next| {
                    let health = health.clone();
                    async move { health.admit(request, next).await }
                }
            }));
        let running = tokio::spawn(
            app.clone().oneshot(
                Request::builder()
                    .uri("/mutation")
                    .body(Body::empty())
                    .unwrap(),
            ),
        );
        started.notified().await;
        health.stop_admission();
        let rejected = app
            .oneshot(
                Request::builder()
                    .uri("/mutation")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(rejected.status(), StatusCode::SERVICE_UNAVAILABLE);
        assert!(
            tokio::time::timeout(Duration::from_millis(20), health.wait_drained())
                .await
                .is_err()
        );
        finish.notify_one();
        assert_eq!(running.await.unwrap().unwrap().status(), StatusCode::OK);
        tokio::time::timeout(Duration::from_secs(1), health.wait_drained())
            .await
            .unwrap();
    }

    #[tokio::test]
    async fn request_cancellation_releases_the_shutdown_drain() {
        let health = AuthorityHealth::new();
        let admitted = health.try_admit().unwrap();
        let started = Arc::new(Notify::new());
        let running = tokio::spawn({
            let started = started.clone();
            async move {
                let _admitted = admitted;
                started.notify_one();
                std::future::pending::<()>().await;
            }
        });
        started.notified().await;
        health.stop_admission();
        running.abort();
        assert!(running.await.unwrap_err().is_cancelled());
        tokio::time::timeout(Duration::from_secs(1), health.wait_drained())
            .await
            .unwrap();
        assert!(health.try_admit().is_none());
    }

    #[tokio::test(flavor = "multi_thread", worker_threads = 2)]
    async fn postgres_authority_rejects_second_owner_and_fails_closed_after_connection_loss(
    ) -> Result<()> {
        let Ok(database_url) = std::env::var("THIENDAOH5_TEST_DATABASE_URL") else {
            return Ok(());
        };
        let (mut lease, fenced) = AuthorityLease::initialize(&database_url).await?;
        fenced.check_ready().await?;
        let mut migration_holder = PgConnection::connect(&database_url).await?;
        sqlx::query("SELECT pg_advisory_lock(81237105521000)")
            .execute(&mut migration_holder)
            .await?;
        // A second process must fail before attempting schema/bootstrap work.
        // Entering bootstrap would block behind this deliberately held lock.
        assert!(tokio::time::timeout(
            Duration::from_secs(3),
            AuthorityLease::initialize(&database_url)
        )
        .await?
        .is_err());
        sqlx::query("SELECT pg_advisory_unlock(81237105521000)")
            .execute(&mut migration_holder)
            .await?;
        drop(migration_holder);
        tokio::time::sleep(HEARTBEAT_INTERVAL + Duration::from_millis(100)).await;
        assert!(lease.health.0.load(Ordering::Acquire));
        fenced.check_ready().await?;

        // Quiescing ingress must not revoke the fence needed to finish the
        // world scheduler's in-flight durable transactions during shutdown.
        lease.stop_admission();
        assert!(!lease.health.0.load(Ordering::Acquire));
        fenced.check_ready().await?;
        fenced
            .mutate(
                |_| Ok(()),
                crate::storage::RuntimeDocuments::Configurations {
                    server: None,
                    sepay: None,
                },
            )
            .await?;

        let mut killer = PgConnection::connect(&database_url).await?;
        let terminated: bool = sqlx::query_scalar("SELECT pg_terminate_backend($1)")
            .bind(lease.backend_pid)
            .fetch_one(&mut killer)
            .await?;
        assert!(terminated);
        tokio::time::timeout(Duration::from_secs(5), lease.wait_lost()).await?;
        assert!(!lease.health.0.load(Ordering::Acquire));
        assert!(fenced.check_ready().await.is_err());
        assert!(fenced
            .mutate(
                |_| Ok(()),
                crate::storage::RuntimeDocuments::Configurations {
                    server: None,
                    sepay: None,
                },
            )
            .await
            .is_err());

        let (mut next_lease, next_repository) = AuthorityLease::initialize(&database_url).await?;
        next_repository.check_ready().await?;
        assert!(fenced
            .mutate(
                |_| Ok(()),
                crate::storage::RuntimeDocuments::Configurations {
                    server: None,
                    sepay: None,
                },
            )
            .await
            .is_err());
        let mut supersede = killer.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *supersede)
            .await?;
        sqlx::query(
            "UPDATE h5.runtime_meta SET authority_epoch=authority_epoch+1 WHERE singleton=1",
        )
        .execute(&mut *supersede)
        .await?;
        supersede.commit().await?;
        tokio::time::timeout(Duration::from_secs(5), next_lease.wait_lost()).await?;
        assert!(!next_lease.health.0.load(Ordering::Acquire));
        assert!(next_repository.check_ready().await.is_err());
        drop(next_lease);
        drop(lease);

        // Kill startup while its epoch transaction is queued. A claim on a
        // separate pool connection would survive and could fence a successor.
        let mut blocker = killer.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *blocker)
            .await?;
        let startup_url = database_url.clone();
        let mut startup = tokio::task::spawn_blocking(move || {
            tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .build()
                .expect("startup test runtime")
                .block_on(AuthorityLease::initialize(&startup_url))
        });
        let waiting_pid = tokio::time::timeout(Duration::from_secs(5), async {
            loop {
                let pid: Option<i32> = sqlx::query_scalar(
                    "SELECT owner.pid FROM pg_locks owner JOIN pg_locks waiting ON waiting.pid=owner.pid WHERE owner.locktype='advisory' AND owner.granted AND owner.objsubid=1 AND owner.classid::bigint*4294967296+owner.objid::bigint=81237105521002 AND waiting.locktype='advisory' AND NOT waiting.granted AND waiting.objsubid=1 AND waiting.classid::bigint*4294967296+waiting.objid::bigint=81237105521001 LIMIT 1",
                ).fetch_optional(&mut *blocker).await?;
                if let Some(pid) = pid { return Ok::<_, anyhow::Error>(pid); }
                tokio::time::sleep(Duration::from_millis(20)).await;
            }
        }).await.context("Startup never queued its epoch claim on its lifetime-lock session")??;
        let terminated: bool = sqlx::query_scalar("SELECT pg_terminate_backend($1)")
            .bind(waiting_pid)
            .fetch_one(&mut *blocker)
            .await?;
        assert!(terminated);
        let abandoned = match tokio::time::timeout(Duration::from_secs(3), &mut startup).await {
            Ok(result) => result?,
            Err(_) => {
                startup.abort();
                bail!("A queued startup claim survived the loss of its lifetime session");
            }
        };
        assert!(abandoned.is_err());
        blocker.rollback().await?;
        let (successor, successor_repository) = AuthorityLease::initialize(&database_url).await?;
        successor_repository.check_ready().await?;
        drop(successor);
        Ok(())
    }
}
