//! PostgreSQL persistence adapter for mutable game state.
//!
//! Runtime mutations read the current state under a PostgreSQL transaction
//! lock, apply one game operation, and publish it only after commit. Snapshot
//! revisions also reject stale writers instead of silently losing updates.

use crate::{
    config::ServerConfig,
    routes::payment::SepayConfig,
    state::{AccountRecord, GiftcodeRecord, PersistentDb, SepayOrder},
};
use anyhow::{anyhow, bail, Context, Result};
use serde_json::Value;
use sqlx::{postgres::PgPoolOptions, types::Json, Connection, PgConnection, PgPool, Row};
use std::{
    collections::HashMap,
    sync::atomic::{AtomicU64, Ordering},
    time::{Duration, Instant},
};

const CONFIRMED_RECEIPT_QUEUE_CAPACITY: usize = 4096;
const CONFIRMED_RECEIPT_BATCH_SIZE: usize = 256;
const CONFIRMED_RECEIPT_FLUSH_INTERVAL: Duration = Duration::from_millis(250);
const CONFIRMED_RECEIPT_RETRY_INTERVAL: Duration = Duration::from_secs(1);
const SLOW_PERSISTENCE_THRESHOLD: Duration = Duration::from_millis(100);
const SLOW_PERSISTENCE_LOG_INTERVAL_SECS: u64 = 10;
static LAST_SLOW_MUTATION_LOG: AtomicU64 = AtomicU64::new(0);
static LAST_SLOW_SAVE_LOCK_LOG: AtomicU64 = AtomicU64::new(0);

fn permit_slow_log(last: &AtomicU64) -> bool {
    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs();
    let previous = last.load(Ordering::Relaxed);
    now.saturating_sub(previous) >= SLOW_PERSISTENCE_LOG_INTERVAL_SECS
        && last
            .compare_exchange(previous, now, Ordering::Relaxed, Ordering::Relaxed)
            .is_ok()
}

pub(crate) fn record_save_lock_wait(operation: &'static str, waited: Duration) {
    tracing::debug!(
        target: "h5::persistence",
        operation,
        save_lock_wait_ms = waited.as_secs_f64() * 1000.0,
        "Persistence writer acquired"
    );
    if waited >= SLOW_PERSISTENCE_THRESHOLD && permit_slow_log(&LAST_SLOW_SAVE_LOCK_LOG) {
        tracing::warn!(
            target: "h5::persistence",
            operation,
            save_lock_wait_ms = waited.as_secs_f64() * 1000.0,
            "Persistence writer queue is slow"
        );
    }
}

/// Fixed-size phase measurements; no per-player labels, allocation or worker.
/// Drop also records failed/cancelled staging without modifying game behavior.
struct MutationTimings {
    started: Instant,
    last: Instant,
    phases: [Duration; 8],
    next_phase: usize,
    completed: bool,
}

impl MutationTimings {
    fn new() -> Self {
        let now = Instant::now();
        Self {
            started: now,
            last: now,
            phases: [Duration::ZERO; 8],
            next_phase: 0,
            completed: false,
        }
    }

    fn mark(&mut self, phase: usize) {
        let now = Instant::now();
        self.phases[phase] = now.duration_since(self.last);
        self.last = now;
        self.next_phase = phase + 1;
    }
}

impl Drop for MutationTimings {
    fn drop(&mut self) {
        if self.next_phase < self.phases.len() {
            self.phases[self.next_phase] += self.last.elapsed();
        }
        let elapsed = self.started.elapsed();
        let ms = |phase: usize| self.phases[phase].as_secs_f64() * 1000.0;
        tracing::debug!(
            target: "h5::persistence",
            completed = self.completed,
            elapsed_ms = elapsed.as_secs_f64() * 1000.0,
            load_ms = ms(0),
            clone_ms = ms(1),
            rules_ms = ms(2),
            sql_ms = ms(3),
            cache_delta_ms = ms(4),
            publication_wait_ms = ms(5),
            commit_ms = ms(6),
            publish_ms = ms(7),
            "Persistence mutation finished"
        );
        if elapsed >= SLOW_PERSISTENCE_THRESHOLD && permit_slow_log(&LAST_SLOW_MUTATION_LOG) {
            tracing::warn!(
                target: "h5::persistence",
                completed = self.completed,
                elapsed_ms = elapsed.as_secs_f64() * 1000.0,
                load_ms = ms(0),
                clone_ms = ms(1),
                rules_ms = ms(2),
                sql_ms = ms(3),
                cache_delta_ms = ms(4),
                publication_wait_ms = ms(5),
                commit_ms = ms(6),
                publish_ms = ms(7),
                "Persistence mutation is slow"
            );
        }
    }
}

#[derive(Clone)]
pub struct PgRepository {
    pool: PgPool,
    confirmed_receipts: tokio::sync::mpsc::Sender<String>,
    canonical_cache: std::sync::Arc<tokio::sync::Mutex<Option<PersistentDb>>>,
    authority: Option<AuthorityFence>,
    authority_live: std::sync::Arc<std::sync::atomic::AtomicBool>,
    #[cfg(test)]
    commit_fault: std::sync::Arc<std::sync::atomic::AtomicU8>,
    #[cfg(test)]
    commit_started: std::sync::Arc<std::sync::atomic::AtomicBool>,
}

#[derive(Clone, Debug)]
pub struct AuthorityFence {
    pub epoch: i64,
    pub token: String,
}

pub(crate) enum RuntimeDocuments<'a> {
    Configurations {
        server: Option<&'a ServerConfig>,
        sepay: Option<&'a SepayConfig>,
    },
    CatalogRow {
        name: &'a str,
        key: &'a str,
        value: &'a Value,
    },
}

impl PgRepository {
    pub(crate) async fn bootstrap_on_connection(connection: &mut PgConnection) -> Result<()> {
        let mut transaction = connection.begin().await?;
        Self::require_lifetime_authority(&mut transaction).await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521000)")
            .execute(&mut *transaction)
            .await?;
        sqlx::query("SET LOCAL search_path TO h5, public")
            .execute(&mut *transaction)
            .await?;
        let sql = include_str!("../database.sql")
            .split_once("-- BEGIN H5")
            .context("database.sql is missing the H5 section")?
            .1
            .split_once("-- END H5")
            .context("database.sql H5 section has no end marker")?
            .0;
        sqlx::raw_sql(sql)
            .execute(&mut *transaction)
            .await
            .context("Could not apply the H5 database.sql")?;
        transaction.commit().await?;
        Ok(())
    }

    pub(crate) async fn claim_authority_on_connection(
        connection: &mut PgConnection,
        token: &str,
    ) -> Result<AuthorityFence> {
        anyhow::ensure!(
            !token.is_empty() && token.len() <= 128,
            "Invalid authority token"
        );
        let mut transaction = connection.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *transaction)
            .await?;
        Self::require_lifetime_authority(&mut transaction).await?;
        let epoch: i64 = sqlx::query_scalar(
            "UPDATE h5.runtime_meta SET authority_epoch=authority_epoch+1,authority_token=$1 WHERE singleton=1 RETURNING authority_epoch",
        )
        .bind(token)
        .fetch_one(&mut *transaction)
        .await?;
        transaction.commit().await?;
        Ok(AuthorityFence {
            epoch,
            token: token.to_owned(),
        })
    }

    async fn require_lifetime_authority(connection: &mut PgConnection) -> Result<()> {
        let owns_lock: bool = sqlx::query_scalar(
            "SELECT EXISTS (SELECT 1 FROM pg_locks WHERE locktype='advisory' AND pid=pg_backend_pid() AND granted AND objsubid=1 AND classid::bigint*4294967296+objid::bigint=81237105521002)",
        )
        .fetch_one(connection)
        .await?;
        anyhow::ensure!(
            owns_lock,
            "Bootstrap and authority claims require the session holding the H5 lifetime lock"
        );
        Ok(())
    }

    #[cfg(test)]
    pub async fn connect(database_url: &str) -> Result<Self> {
        let mut connection = PgConnection::connect(database_url).await?;
        let locked: bool = sqlx::query_scalar("SELECT pg_try_advisory_lock(81237105521002)")
            .fetch_one(&mut connection)
            .await?;
        anyhow::ensure!(locked, "An H5 authority already owns this test database");
        Self::bootstrap_on_connection(&mut connection).await?;
        connection.close().await?;
        Self::connect_existing(database_url).await
    }

    pub async fn connect_existing(database_url: &str) -> Result<Self> {
        let pool = PgPoolOptions::new()
            .max_connections(12)
            .acquire_timeout(Duration::from_secs(10))
            .after_connect(|connection, _| {
                Box::pin(async move {
                    sqlx::query("SET search_path TO h5, public")
                        .execute(connection)
                        .await?;
                    Ok(())
                })
            })
            .connect(database_url)
            .await
            .context("Could not connect to PostgreSQL")?;
        let confirmed_receipts = spawn_confirmed_receipt_cleanup(&pool);
        Ok(Self {
            pool,
            confirmed_receipts,
            canonical_cache: Default::default(),
            authority: None,
            authority_live: std::sync::Arc::new(std::sync::atomic::AtomicBool::new(true)),
            #[cfg(test)]
            commit_fault: Default::default(),
            #[cfg(test)]
            commit_started: Default::default(),
        })
    }

    pub async fn check_ready(&self) -> Result<()> {
        self.check_local_authority()?;
        tokio::time::timeout(Duration::from_secs(2), async {
            let mut connection = self.pool.acquire().await?;
            self.check_fence(&mut connection).await?;
            sqlx::query_scalar::<_, i32>("SELECT 1")
                .fetch_one(&mut *connection)
                .await?;
            Ok::<_, anyhow::Error>(())
        })
        .await
        .context("PostgreSQL readiness check timed out")??;
        Ok(())
    }

    #[cfg(test)]
    pub async fn claim_authority(&self, token: &str) -> Result<AuthorityFence> {
        anyhow::ensure!(
            !token.is_empty() && token.len() <= 128,
            "Invalid authority token"
        );
        let mut tx = self.pool.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *tx)
            .await?;
        let epoch: i64 = sqlx::query_scalar("UPDATE runtime_meta SET authority_epoch=authority_epoch+1,authority_token=$1 WHERE singleton=1 RETURNING authority_epoch")
            .bind(token).fetch_one(&mut *tx).await?;
        tx.commit().await?;
        Ok(AuthorityFence {
            epoch,
            token: token.to_owned(),
        })
    }

    pub fn with_authority_fence(&self, fence: AuthorityFence) -> Self {
        let mut repository = self.clone();
        repository.authority = Some(fence);
        repository.authority_live = std::sync::Arc::new(std::sync::atomic::AtomicBool::new(true));
        repository
    }

    pub fn revoke_authority(&self) {
        self.authority_live
            .store(false, std::sync::atomic::Ordering::SeqCst);
    }

    fn check_local_authority(&self) -> Result<()> {
        anyhow::ensure!(
            self.authority_live
                .load(std::sync::atomic::Ordering::SeqCst),
            "This server lost PostgreSQL authority"
        );
        #[cfg(not(test))]
        anyhow::ensure!(
            self.authority.is_some(),
            "This process has no PostgreSQL authority fence"
        );
        Ok(())
    }

    async fn check_fence(&self, connection: &mut PgConnection) -> Result<()> {
        self.check_local_authority()?;
        if let Some(fence) = &self.authority {
            let valid: bool = sqlx::query_scalar("SELECT EXISTS (SELECT 1 FROM runtime_meta WHERE singleton=1 AND authority_epoch=$1 AND authority_token=$2)")
                .bind(fence.epoch).bind(&fence.token).fetch_one(connection).await?;
            anyhow::ensure!(valid, "PostgreSQL authority was replaced by a newer server");
        }
        Ok(())
    }

    async fn begin_runtime(&self) -> Result<sqlx::Transaction<'static, sqlx::Postgres>> {
        self.check_local_authority()?;
        let mut tx = self.pool.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *tx)
            .await?;
        self.check_fence(&mut tx).await?;
        Ok(tx)
    }

    pub async fn load_all_catalogs(&self) -> Result<HashMap<String, Value>> {
        let mut documents = HashMap::new();
        for row in sqlx::query("SELECT catalog_name, payload FROM editable_catalogs")
            .fetch_all(&self.pool)
            .await?
        {
            let name: String = row.try_get("catalog_name")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            documents.insert(name, payload);
        }
        Ok(documents)
    }

    /// Returns `None` only for a completely empty, newly-migrated database.
    pub async fn load(&self) -> Result<Option<PersistentDb>> {
        let mut tx = self.pool.begin().await?;
        sqlx::query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY")
            .execute(&mut *tx)
            .await?;
        let snapshot = Self::load_from_connection(&mut tx).await?;
        tx.commit().await?;
        Ok(snapshot)
    }

    async fn load_from_connection(connection: &mut PgConnection) -> Result<Option<PersistentDb>> {
        let meta = sqlx::query(
            "SELECT next_account_id, tu_vi_rate, full_realm_opening, revision FROM runtime_meta WHERE singleton = 1",
        )
        .fetch_optional(&mut *connection)
        .await?;

        let Some(meta) = meta else {
            let populated: bool = sqlx::query_scalar(
                "SELECT EXISTS(SELECT 1 FROM accounts) OR EXISTS(SELECT 1 FROM characters) OR EXISTS(SELECT 1 FROM giftcodes) OR EXISTS(SELECT 1 FROM sepay_orders) OR EXISTS(SELECT 1 FROM sepay_transactions) OR EXISTS(SELECT 1 FROM market_listings) OR EXISTS(SELECT 1 FROM market_sales) OR EXISTS(SELECT 1 FROM shop_stock) OR EXISTS(SELECT 1 FROM liveops_state) OR EXISTS(SELECT 1 FROM guilds) OR EXISTS(SELECT 1 FROM admin_history)",
            )
            .fetch_one(&mut *connection)
            .await?;
            if populated {
                bail!("PostgreSQL contains runtime rows but runtime_meta is missing; refusing to guess database state");
            }
            return Ok(None);
        };

        let mut db = PersistentDb {
            revision: to_u64(meta.try_get::<i64, _>("revision")?, "revision")?,
            next_account_id: to_u64(
                meta.try_get::<i64, _>("next_account_id")?,
                "next_account_id",
            )?,
            tu_vi_rate: meta.try_get("tu_vi_rate")?,
            full_realm_opening: meta.try_get("full_realm_opening")?,
            ..PersistentDb::default()
        };

        for row in sqlx::query("SELECT id, username, password_hash, session_token, banned, ban_reason, created_at, gamota_user_id, gamota_real FROM accounts")
            .fetch_all(&mut *connection).await?
        {
            let account = AccountRecord {
                id: to_u64(row.try_get::<i64, _>("id")?, "account id")?,
                username: row.try_get("username")?,
                password: row.try_get("password_hash")?,
                token: row.try_get("session_token")?,
                banned: row.try_get("banned")?,
                ban_reason: row.try_get("ban_reason")?,
                created_at: row.try_get("created_at")?,
                gamota_user_id: row.try_get("gamota_user_id")?,
                gamota_real: row.try_get("gamota_real")?,
            };
            db.accounts.insert(account.username.clone(), account);
        }

        for row in sqlx::query("SELECT account_id, payload FROM characters")
            .fetch_all(&mut *connection)
            .await?
        {
            let id = to_u64(row.try_get::<i64, _>("account_id")?, "character account_id")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.characters.insert(id, payload);
        }

        for row in
            sqlx::query("SELECT code, linh_thach, ngoc, max_uses, items, used_by FROM giftcodes")
                .fetch_all(&mut *connection)
                .await?
        {
            let code: String = row.try_get("code")?;
            let Json(items): Json<Vec<Value>> = row.try_get("items")?;
            let Json(used_by): Json<Vec<u64>> = row.try_get("used_by")?;
            db.giftcodes.insert(
                code.clone(),
                GiftcodeRecord {
                    code,
                    items,
                    linh_thach: row.try_get("linh_thach")?,
                    ngoc: row.try_get("ngoc")?,
                    max_uses: row.try_get("max_uses")?,
                    used_by,
                },
            );
        }

        for row in sqlx::query("SELECT code, account_id, character_name, package, amount, phieu, bonus_phieu, status, delivered, bank, bank_account, sub_account, memo, expires_at, created_at, topup_multiplier, first_topup_multiplier, delivery_source, transaction_id, reference_code, delivered_at, first_bonus_applied FROM sepay_orders")
            .fetch_all(&mut *connection).await?
        {
            let code: String = row.try_get("code")?;
            let order = SepayOrder {
                code: code.clone(),
                account_id: to_u64(row.try_get::<i64, _>("account_id")?, "order account_id")?,
                character_name: row.try_get("character_name")?,
                pkg: row.try_get("package")?,
                amount: row.try_get("amount")?,
                phieu: row.try_get("phieu")?,
                bonus_phieu: row.try_get("bonus_phieu")?,
                status: row.try_get("status")?,
                delivered: row.try_get("delivered")?,
                bank: row.try_get("bank")?,
                account: row.try_get("bank_account")?,
                memo: row.try_get("memo")?,
                expires_at: row.try_get("expires_at")?,
                created_at: row.try_get("created_at")?,
                sub_account: row.try_get("sub_account")?,
                topup_multiplier: row.try_get("topup_multiplier")?,
                first_topup_multiplier: row.try_get("first_topup_multiplier")?,
                delivery_source: row.try_get("delivery_source")?,
                transaction_id: row.try_get("transaction_id")?,
                reference_code: row.try_get("reference_code")?,
                delivered_at: row.try_get("delivered_at")?,
                first_bonus_applied: row.try_get("first_bonus_applied")?,
            };
            db.orders.insert(code, order);
        }

        for row in sqlx::query("SELECT provider_id, receipt FROM sepay_transactions")
            .fetch_all(&mut *connection)
            .await?
        {
            let id: String = row.try_get("provider_id")?;
            let Json(receipt): Json<Value> = row.try_get("receipt")?;
            db.sepay_transactions.insert(id, receipt);
        }

        for row in sqlx::query("SELECT listing_id, payload FROM market_listings ORDER BY position")
            .fetch_all(&mut *connection)
            .await?
        {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.market_listings.push(payload);
        }
        for row in sqlx::query("SELECT payload FROM market_sales ORDER BY position")
            .fetch_all(&mut *connection)
            .await?
        {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.market_sales.push(payload);
        }
        for row in sqlx::query("SELECT stock_key, payload FROM shop_stock")
            .fetch_all(&mut *connection)
            .await?
        {
            let key: String = row.try_get("stock_key")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.shop_stock.insert(key, payload);
        }
        for row in sqlx::query("SELECT state_key, payload FROM liveops_state")
            .fetch_all(&mut *connection)
            .await?
        {
            let key: String = row.try_get("state_key")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.liveops_state.insert(key, payload);
        }
        for row in sqlx::query("SELECT guild_id, payload FROM guilds ORDER BY guild_id")
            .fetch_all(&mut *connection)
            .await?
        {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.guilds.push(payload);
        }
        for row in sqlx::query("SELECT event FROM admin_history ORDER BY sequence DESC LIMIT 5000")
            .fetch_all(&mut *connection)
            .await?
        {
            let Json(event): Json<Value> = row.try_get("event")?;
            db.admin_history.push(event);
        }

        if db.next_account_id == 0 {
            bail!("PostgreSQL runtime_meta has an invalid next_account_id");
        }
        validate_snapshot(&db).context("PostgreSQL runtime state failed integrity validation")?;
        Ok(Some(db))
    }

    pub async fn load_server_config(&self) -> Result<Option<ServerConfig>> {
        let row = sqlx::query("SELECT payload FROM server_configuration WHERE singleton = 1")
            .fetch_optional(&self.pool)
            .await?;
        row.map(|row| {
            let Json(config): Json<ServerConfig> = row.try_get("payload")?;
            config.validate()?;
            Ok(config)
        })
        .transpose()
    }

    pub async fn store_server_config(&self, config: &ServerConfig) -> Result<()> {
        config.validate()?;
        let mut tx = self.begin_runtime().await?;
        sqlx::query("INSERT INTO server_configuration (singleton, payload) VALUES (1,$1) ON CONFLICT (singleton) DO UPDATE SET payload=EXCLUDED.payload, updated_at=now()")
            .bind(Json(config.clone()))
            .execute(&mut *tx)
            .await?;
        self.commit_runtime(tx).await
    }

    pub async fn load_sepay_config(&self) -> Result<Option<SepayConfig>> {
        let row = sqlx::query("SELECT payload FROM sepay_configuration WHERE singleton = 1")
            .fetch_optional(&self.pool)
            .await?;
        row.map(|row| {
            let Json(config): Json<SepayConfig> = row.try_get("payload")?;
            config.validate()?;
            Ok(config)
        })
        .transpose()
    }

    pub async fn store_sepay_config(&self, config: &SepayConfig) -> Result<()> {
        config.validate()?;
        let mut tx = self.begin_runtime().await?;
        sqlx::query("INSERT INTO sepay_configuration (singleton, payload) VALUES (1,$1) ON CONFLICT (singleton) DO UPDATE SET payload=EXCLUDED.payload, updated_at=now()")
            .bind(Json(config.clone()))
            .execute(&mut *tx)
            .await?;
        self.commit_runtime(tx).await
    }

    /// Loads the editable JSON document for one admin catalog. The payload
    /// retains the original array/object shape of the legacy files.
    pub async fn load_catalog(&self, name: &str) -> Result<Option<Value>> {
        validate_catalog_name(name)?;
        let row = sqlx::query("SELECT payload FROM editable_catalogs WHERE catalog_name = $1")
            .bind(name)
            .fetch_optional(&self.pool)
            .await?;
        row.map(|row| {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            validate_catalog_payload(&payload)?;
            Ok(payload)
        })
        .transpose()
    }

    /// Loads several editable catalogs in one query for the admin table list.
    pub async fn load_catalogs(&self, names: &[&str]) -> Result<HashMap<String, Value>> {
        for name in names {
            validate_catalog_name(name)?;
        }
        let names: Vec<String> = names.iter().map(|name| (*name).to_owned()).collect();
        let rows = sqlx::query(
            "SELECT catalog_name, payload FROM editable_catalogs WHERE catalog_name = ANY($1)",
        )
        .bind(names)
        .fetch_all(&self.pool)
        .await?;
        let mut catalogs = HashMap::with_capacity(rows.len());
        for row in rows {
            let name: String = row.try_get("catalog_name")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            validate_catalog_name(&name)?;
            validate_catalog_payload(&payload)?;
            catalogs.insert(name, payload);
        }
        Ok(catalogs)
    }

    /// Applies an admin row replacement while holding a PostgreSQL row lock,
    /// preventing concurrent editors from overwriting each other's changes.
    /// Returns false when the catalog or the requested row/key is absent.
    pub async fn save_catalog_row(&self, name: &str, key: &str, value: &Value) -> Result<bool> {
        let mut tx = self.begin_runtime().await?;
        let updated = Self::replace_catalog_row_in_transaction(&mut tx, name, key, value).await?;
        self.commit_runtime(tx).await?;
        Ok(updated)
    }

    async fn replace_catalog_row_in_transaction(
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
        name: &str,
        key: &str,
        value: &Value,
    ) -> Result<bool> {
        validate_catalog_name(name)?;
        if key.is_empty() || key.len() > 128 {
            bail!("Invalid editable catalog row key");
        }

        let row =
            sqlx::query("SELECT payload FROM editable_catalogs WHERE catalog_name = $1 FOR UPDATE")
                .bind(name)
                .fetch_optional(&mut **tx)
                .await?;
        let Some(row) = row else {
            return Ok(false);
        };
        let Json(mut payload): Json<Value> = row.try_get("payload")?;
        validate_catalog_payload(&payload)?;
        if !replace_catalog_row(&mut payload, key, value.clone()) {
            return Ok(false);
        }

        sqlx::query(
            "UPDATE editable_catalogs SET payload = $2, updated_at = now() WHERE catalog_name = $1",
        )
        .bind(name)
        .bind(Json(payload))
        .execute(&mut **tx)
        .await?;
        Ok(true)
    }

    /// Replaces all mutable domains atomically. The transaction prevents readers
    /// from observing half a character/economy/payment snapshot. Callers retain
    /// the returned revision only once this method has successfully committed.
    pub async fn store(&self, db: &PersistentDb) -> Result<u64> {
        self.store_with_documents(db, None, None).await
    }

    pub async fn store_with_documents(
        &self,
        db: &PersistentDb,
        server: Option<&ServerConfig>,
        sepay: Option<&SepayConfig>,
    ) -> Result<u64> {
        let mut tx = self.begin_runtime().await?;
        let revision = self.store_in_transaction(&mut tx, db, None).await?;
        let mut cache = self.canonical_cache.lock().await;
        Self::store_documents_in_transaction(
            &mut tx,
            RuntimeDocuments::Configurations { server, sepay },
        )
        .await?;
        self.commit_runtime(tx).await?;
        let mut committed = canonical_snapshot(db);
        committed.revision = revision;
        *cache = Some(committed);
        Ok(revision)
    }

    /// Executes the game operation against the latest committed runtime state.
    /// The lock spans the read, rule checks, optional document updates and commit
    /// so separate server processes cannot lose one another's economic writes.
    pub(crate) async fn mutate<T, F>(
        &self,
        change: F,
        documents: RuntimeDocuments<'_>,
    ) -> Result<(T, PersistentDb)>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
    {
        self.mutate_with_publication(
            |_, draft| change(draft),
            documents,
            std::future::ready(()),
            |(), db| db,
        )
        .await
    }

    /// Keep the published snapshot readable during SQL staging. Acquire its
    /// write guard before COMMIT so cancellation still cannot separate the
    /// durable action from in-memory and room publication.
    pub(crate) async fn mutate_and_publish<T, F>(
        &self,
        change: F,
        documents: RuntimeDocuments<'_>,
        published: &tokio::sync::RwLock<PersistentDb>,
    ) -> Result<T>
    where
        F: FnOnce(&PersistentDb, &mut PersistentDb) -> Result<T>,
    {
        let (result, previous) = self
            .mutate_with_publication(
                change,
                documents,
                published.write(),
                |mut current, committed| std::mem::replace(&mut *current, committed),
            )
            .await?;
        // Release the publication guard before freeing the previous snapshot.
        drop(previous);
        Ok(result)
    }

    async fn mutate_with_publication<T, F, P, G, U>(
        &self,
        change: F,
        documents: RuntimeDocuments<'_>,
        prepare_publication: P,
        publish: impl FnOnce(G, PersistentDb) -> U,
    ) -> Result<(T, U)>
    where
        F: FnOnce(&PersistentDb, &mut PersistentDb) -> Result<T>,
        P: std::future::Future<Output = G>,
    {
        let mut timings = MutationTimings::new();
        let mut tx = self.begin_runtime().await?;
        let revision: i64 =
            sqlx::query_scalar("SELECT revision FROM runtime_meta WHERE singleton=1")
                .fetch_optional(&mut *tx)
                .await?
                .context("PostgreSQL runtime metadata is missing")?;
        let revision = to_u64(revision, "runtime revision")?;
        let mut cache = self.canonical_cache.lock().await;
        if !cache
            .as_ref()
            .is_some_and(|snapshot| snapshot.revision == revision)
        {
            *cache = Some(
                Self::load_from_connection(&mut tx)
                    .await?
                    .context("PostgreSQL runtime metadata is missing")?,
            );
        }
        // The immutable cache is already the rollback snapshot. Keep it in
        // place instead of cloning the entire database a second time.
        let before = cache.as_ref().expect("Canonical snapshot loaded above");
        timings.mark(0);
        let mut draft = before.clone();
        timings.mark(1);
        let result = change(before, &mut draft)?;
        let changed = draft != *before;
        timings.mark(2);
        // Room ticks also include intervals with no persistent change. Keep
        // those reads authoritative without rewriting every runtime table.
        let revision = if !changed {
            draft.revision
        } else {
            self.store_in_transaction(&mut tx, &draft, Some(before))
                .await?
        };
        let has_documents = match &documents {
            RuntimeDocuments::Configurations { server, sepay } => {
                server.is_some() || sepay.is_some()
            }
            RuntimeDocuments::CatalogRow { .. } => true,
        };
        Self::store_documents_in_transaction(&mut tx, documents).await?;
        timings.mark(3);
        draft.revision = revision;
        // Stage only changed rows for the canonical cache. A second full-world
        // clone here duplicates every offline character on every combat tick.
        // The rollback snapshot remains untouched until COMMIT is confirmed.
        let committed_cache = changed.then(|| CanonicalDelta::between(before, &draft));
        timings.mark(4);
        let publication = prepare_publication.await;
        timings.mark(5);
        if !changed && !has_documents {
            // No SQL changes exist to acknowledge. Dropping/rolling back a read
            // cannot lose a durable action, and needs no persistent receipt.
            let _ = tx.rollback().await;
        } else {
            self.commit_runtime(tx).await?;
        }
        timings.mark(6);
        if let Some(committed) = committed_cache {
            committed.apply(cache.as_mut().expect("Canonical snapshot loaded above"));
        }
        let published = publish(publication, draft);
        timings.mark(7);
        timings.completed = true;
        Ok((result, published))
    }

    /// Movement changes one existing character and the commit revision only.
    /// The caller holds its AppState save lock throughout staging/publication.
    pub(crate) async fn commit_player_position<F>(
        &self,
        account_id: u64,
        x: f64,
        y: f64,
        published: &tokio::sync::RwLock<PersistentDb>,
        after_movement: F,
    ) -> Result<Option<Value>>
    where
        F: FnOnce(&mut Value),
    {
        anyhow::ensure!(x.is_finite() && y.is_finite(), "Invalid player position");
        let mut tx = self.begin_runtime().await?;
        let revision: i64 =
            sqlx::query_scalar("SELECT revision FROM runtime_meta WHERE singleton=1 FOR UPDATE")
                .fetch_optional(&mut *tx)
                .await?
                .context("PostgreSQL runtime metadata is missing")?;
        let revision = to_u64(revision, "runtime revision")?;
        let mut cache = self.canonical_cache.lock().await;
        if !cache
            .as_ref()
            .is_some_and(|snapshot| snapshot.revision == revision)
        {
            // Reconcile an external commit once; the ordinary movement path
            // reads/clones only its character, independent of world size.
            *cache = Some(
                Self::load_from_connection(&mut tx)
                    .await?
                    .context("PostgreSQL runtime metadata is missing")?,
            );
        }
        let baseline = cache.as_ref().expect("Canonical snapshot loaded above");
        let current = baseline
            .characters
            .get(&account_id)
            .context("Player character does not exist")?;
        anyhow::ensure!(current.is_object(), "Invalid player character");
        let mut character = current.clone();
        let moved = character["x"].as_f64() != Some(x) || character["y"].as_f64() != Some(y);
        if moved {
            crate::systems::soul::cancel_character_channel(&mut character);
        }
        character["x"] = serde_json::json!(x);
        character["y"] = serde_json::json!(y);
        if moved {
            after_movement(&mut character);
        }
        let progression = (character["quests"] != current["quests"]
            || character["thuongHoi"] != current["thuongHoi"])
            .then(|| character.clone());
        let changed = character != *current;
        let next_revision = if changed {
            let next = revision
                .checked_add(1)
                .context("Runtime commit revision overflow")?;
            let changed_character =
                sqlx::query("UPDATE characters SET payload=$2 WHERE account_id=$1")
                    .bind(to_i64(account_id, "character account_id")?)
                    .bind(Json(&character))
                    .execute(&mut *tx)
                    .await?;
            anyhow::ensure!(
                changed_character.rows_affected() == 1,
                "Player character disappeared"
            );
            let changed_revision = sqlx::query(
                "UPDATE runtime_meta SET revision=$1 WHERE singleton=1 AND revision=$2",
            )
            .bind(to_i64(next, "runtime revision")?)
            .bind(to_i64(revision, "runtime revision")?)
            .execute(&mut *tx)
            .await?;
            anyhow::ensure!(
                changed_revision.rows_affected() == 1,
                "Runtime snapshot is stale"
            );
            next
        } else {
            revision
        };
        let published_character = character.clone();
        // Acquire this guard before attempting the final COMMIT. There must be
        // no cancellation point between durable success and public position.
        let mut published = published.write().await;
        let mut refreshed = if published.revision != revision {
            Some(baseline.clone())
        } else {
            None
        };
        if let Some(snapshot) = refreshed.as_mut() {
            snapshot.revision = next_revision;
            snapshot
                .characters
                .insert(account_id, published_character.clone());
        }
        if changed {
            self.commit_runtime(tx).await?;
            let canonical = cache.as_mut().expect("Canonical snapshot loaded above");
            canonical.revision = next_revision;
            canonical.characters.insert(account_id, character);
        } else {
            let _ = tx.rollback().await;
        }
        let previous = refreshed.map(|snapshot| std::mem::replace(&mut *published, snapshot));
        published.revision = next_revision;
        let previous_character = published.characters.insert(account_id, published_character);
        drop(published);
        drop(cache);
        drop(previous_character);
        drop(previous);
        Ok(progression)
    }

    async fn commit_runtime(&self, mut tx: sqlx::Transaction<'_, sqlx::Postgres>) -> Result<()> {
        self.check_fence(&mut tx).await?;
        let commit_id = uuid::Uuid::new_v4().to_string();
        sqlx::query("INSERT INTO runtime_commit_receipts (commit_id) VALUES ($1)")
            .bind(&commit_id)
            .execute(&mut *tx)
            .await?;

        let runtime = tokio::runtime::Handle::current();
        // Once COMMIT is attempted, dropping this future could discard a staged
        // room even though PostgreSQL awarded its kill. Keep this final boundary
        // synchronous: task cancellation can still roll back every earlier
        // staging await, but cannot interrupt commit confirmation and publication.
        if runtime.runtime_flavor() == tokio::runtime::RuntimeFlavor::MultiThread {
            let mut transaction = Some(tx);
            std::future::poll_fn(|cx| {
                let result = tokio::task::block_in_place(|| {
                    runtime.block_on(self.commit_and_reconcile(
                        transaction.take().expect("Commit boundary polled once"),
                        &commit_id,
                    ))
                });
                // A nested block_on can consume the parent thread's park
                // notification while a sibling join! branch becomes ready.
                // Re-notify that parent without adding a cancellation point.
                cx.waker().wake_by_ref();
                std::task::Poll::Ready(result)
            })
            .await
        } else {
            #[cfg(test)]
            {
                self.commit_and_reconcile(tx, &commit_id).await
            }
            #[cfg(not(test))]
            {
                bail!("Durable game commits require the multithreaded server runtime")
            }
        }
    }

    async fn commit_and_reconcile(
        &self,
        tx: sqlx::Transaction<'_, sqlx::Postgres>,
        commit_id: &str,
    ) -> Result<()> {
        self.check_local_authority()?;
        #[cfg(test)]
        let fault = self
            .commit_fault
            .swap(0, std::sync::atomic::Ordering::SeqCst);
        #[cfg(test)]
        if fault == 3 {
            self.commit_started
                .store(true, std::sync::atomic::Ordering::SeqCst);
        }
        #[cfg(test)]
        let outcome = if fault == 2 {
            tx.rollback().await?;
            Err(sqlx::Error::Protocol(
                "injected lost COMMIT after rollback".into(),
            ))
        } else {
            let outcome = tx.commit().await;
            if fault == 1 && outcome.is_ok() {
                Err(sqlx::Error::Protocol(
                    "injected lost COMMIT acknowledgement".into(),
                ))
            } else {
                outcome
            }
        };
        #[cfg(not(test))]
        let outcome = tx.commit().await;

        if let Err(error) = outcome {
            loop {
                match self.resolve_commit(commit_id).await {
                    Ok(true) => break,
                    Ok(false) => {
                        return Err(error).context("PostgreSQL game operation was rolled back")
                    }
                    Err(check) => {
                        // Reporting ordinary failure here could resurrect an
                        // already rewarded monster. Hold the operation until a
                        // new connection can establish its authoritative result.
                        tracing::error!(%error, %check, %commit_id, "PostgreSQL commit awaits confirmation");
                        tokio::time::sleep(Duration::from_millis(250)).await;
                    }
                }
            }
        }

        // Only positively confirmed commits enter cleanup. This must stay
        // synchronous through memory/room publication. A full/closed bounded
        // queue merely leaves the SQL receipt intact for safe reconciliation.
        let _ = self.confirmed_receipts.try_send(commit_id.to_owned());
        Ok(())
    }

    async fn resolve_commit(&self, commit_id: &str) -> Result<bool> {
        let mut tx = self.pool.begin().await?;
        // A fresh connection can only prove absence after the original SQL
        // transaction released this lock, including a delayed COMMIT/rollback.
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *tx)
            .await?;
        let applied = sqlx::query_scalar::<_, bool>(
            "SELECT EXISTS (SELECT 1 FROM runtime_commit_receipts WHERE commit_id=$1)",
        )
        .bind(commit_id)
        .fetch_one(&mut *tx)
        .await?;
        tx.rollback().await?;
        Ok(applied)
    }

    async fn store_documents_in_transaction(
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
        documents: RuntimeDocuments<'_>,
    ) -> Result<()> {
        match documents {
            RuntimeDocuments::Configurations { server, sepay } => {
                if let Some(config) = server {
                    config.validate()?;
                    sqlx::query("INSERT INTO server_configuration (singleton, payload) VALUES (1,$1) ON CONFLICT (singleton) DO UPDATE SET payload=EXCLUDED.payload, updated_at=now()")
                        .bind(Json(config.clone()))
                        .execute(&mut **tx)
                        .await?;
                }
                if let Some(config) = sepay {
                    config.validate()?;
                    sqlx::query("INSERT INTO sepay_configuration (singleton, payload) VALUES (1,$1) ON CONFLICT (singleton) DO UPDATE SET payload=EXCLUDED.payload, updated_at=now()")
                        .bind(Json(config.clone()))
                        .execute(&mut **tx)
                        .await?;
                }
            }
            RuntimeDocuments::CatalogRow { name, key, value } => {
                if !Self::replace_catalog_row_in_transaction(tx, name, key, value).await? {
                    bail!("Editable catalog or row does not exist");
                }
            }
        }
        Ok(())
    }

    async fn prepare_delta(
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
        before: &PersistentDb,
        after: &PersistentDb,
    ) -> Result<()> {
        let removed_characters: Vec<i64> = before
            .characters
            .iter()
            .filter(|(key, value)| after.characters.get(*key) != Some(*value))
            .map(|(key, _)| to_i64(*key, "character account_id"))
            .collect::<Result<_>>()?;
        delete_number_rows(tx, "characters", "account_id", removed_characters).await?;
        for (table, column, keys) in [
            (
                "sepay_orders",
                "code",
                before
                    .orders
                    .iter()
                    .filter(|(key, value)| after.orders.get(*key) != Some(*value))
                    .map(|(key, _)| key.clone())
                    .collect(),
            ),
            (
                "giftcodes",
                "code",
                before
                    .giftcodes
                    .iter()
                    .filter(|(key, value)| after.giftcodes.get(*key) != Some(*value))
                    .map(|(key, _)| key.clone())
                    .collect(),
            ),
            (
                "sepay_transactions",
                "provider_id",
                before
                    .sepay_transactions
                    .iter()
                    .filter(|(key, value)| after.sepay_transactions.get(*key) != Some(*value))
                    .map(|(key, _)| key.clone())
                    .collect(),
            ),
            (
                "shop_stock",
                "stock_key",
                before
                    .shop_stock
                    .iter()
                    .filter(|(key, value)| after.shop_stock.get(*key) != Some(*value))
                    .map(|(key, _)| key.clone())
                    .collect(),
            ),
            (
                "liveops_state",
                "state_key",
                before
                    .liveops_state
                    .iter()
                    .filter(|(key, value)| after.liveops_state.get(*key) != Some(*value))
                    .map(|(key, _)| key.clone())
                    .collect(),
            ),
        ] {
            delete_text_rows(tx, table, column, keys).await?;
        }
        let listings: Vec<String> = before
            .market_listings
            .iter()
            .enumerate()
            .filter(|(position, value)| after.market_listings.get(*position) != Some(*value))
            .map(|(_, value)| required_string(value, "id", "market listing").map(str::to_owned))
            .collect::<Result<_>>()?;
        delete_text_rows(tx, "market_listings", "listing_id", listings).await?;
        let sales: Vec<i64> = before
            .market_sales
            .iter()
            .enumerate()
            .filter(|(position, value)| after.market_sales.get(*position) != Some(*value))
            .map(|(position, _)| i64::try_from(position).context("market sale position overflow"))
            .collect::<Result<_>>()?;
        delete_number_rows(tx, "market_sales", "position", sales).await?;
        let guilds: Vec<String> = before
            .guilds
            .iter()
            .filter(|value| !after.guilds.contains(value))
            .map(|value| required_string(value, "id", "guild").map(str::to_owned))
            .collect::<Result<_>>()?;
        delete_text_rows(tx, "guilds", "guild_id", guilds).await?;

        // Child removals precede parent removals. Account updates use UPSERT so
        // rotating one session never deletes its unchanged character/orders.
        let after_accounts: HashMap<u64, _> = after
            .accounts
            .values()
            .map(|value| (value.id, value))
            .collect();
        let removed_accounts: Vec<i64> = before
            .accounts
            .values()
            .filter(|value| !after_accounts.contains_key(&value.id))
            .map(|value| to_i64(value.id, "account id"))
            .collect::<Result<_>>()?;
        delete_number_rows(tx, "accounts", "id", removed_accounts).await?;
        for account in before.accounts.values() {
            // Release changed provider identities before UPSERT, independent
            // of HashMap iteration order, while preserving account children.
            if account.gamota_user_id.is_some()
                && after_accounts
                    .get(&account.id)
                    .is_some_and(|next| next.gamota_user_id != account.gamota_user_id)
            {
                sqlx::query("UPDATE accounts SET gamota_user_id=NULL,gamota_real=FALSE WHERE id=$1")
                    .bind(to_i64(account.id, "account id")?)
                    .execute(&mut **tx)
                    .await?;
            }
            if let Some(next) = after_accounts
                .get(&account.id)
                .filter(|next| next.username != account.username || next.token != account.token)
            {
                // Vacate changed UNIQUE values first, allowing a valid final
                // username/token swap without disturbing foreign-key children.
                sqlx::query("UPDATE accounts SET username=$2,session_token=$3 WHERE id=$1")
                    .bind(to_i64(next.id, "account id")?)
                    .bind(format!("pending-{}", uuid::Uuid::new_v4()))
                    .bind(format!("pending-{}", uuid::Uuid::new_v4()))
                    .execute(&mut **tx)
                    .await?;
            }
        }
        if before.admin_history != after.admin_history {
            if let Some((_, retained)) = history_delta(&before.admin_history, &after.admin_history)
            {
                if retained < before.admin_history.len() {
                    sqlx::query("DELETE FROM admin_history WHERE sequence IN (SELECT sequence FROM admin_history ORDER BY sequence DESC OFFSET $1)")
                        .bind(i64::try_from(retained).context("admin history size overflow")?)
                        .execute(&mut **tx).await?;
                }
            } else {
                sqlx::query("DELETE FROM admin_history")
                    .execute(&mut **tx)
                    .await?;
            }
        }
        Ok(())
    }

    async fn store_in_transaction(
        &self,
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
        db: &PersistentDb,
        before: Option<&PersistentDb>,
    ) -> Result<u64> {
        validate_snapshot(db)?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut **tx)
            .await?;
        self.check_fence(tx).await?;
        let current: Option<i64> =
            sqlx::query_scalar("SELECT revision FROM runtime_meta WHERE singleton = 1 FOR UPDATE")
                .fetch_optional(&mut **tx)
                .await?;
        let current = current
            .map(|revision| to_u64(revision, "runtime revision"))
            .transpose()?
            .unwrap_or_default();
        if current != db.revision {
            bail!("Runtime snapshot is stale; reload the committed database before retrying");
        }
        let revision = db
            .revision
            .checked_add(1)
            .context("Runtime commit revision overflow")?;

        if let Some(before) = before {
            Self::prepare_delta(tx, before, db).await?;
        } else {
            // Full replacement is reserved for bootstrap/import/shutdown
            // snapshots. Game actions touch only their changed domain rows.
            for table in [
                "characters",
                "sepay_orders",
                "market_listings",
                "market_sales",
                "shop_stock",
                "liveops_state",
                "guilds",
                "admin_history",
                "sepay_transactions",
                "giftcodes",
                "accounts",
            ] {
                sqlx::query(&format!("DELETE FROM {table}"))
                    .execute(&mut **tx)
                    .await?;
            }
        }

        sqlx::query("INSERT INTO runtime_meta (singleton, next_account_id, tu_vi_rate, full_realm_opening, revision) VALUES (1, $1, $2, $3, $4) ON CONFLICT (singleton) DO UPDATE SET next_account_id=EXCLUDED.next_account_id, tu_vi_rate=EXCLUDED.tu_vi_rate, full_realm_opening=EXCLUDED.full_realm_opening, revision=EXCLUDED.revision")
            .bind(to_i64(db.next_account_id, "next_account_id")?)
            .bind(db.tu_vi_rate)
            .bind(db.full_realm_opening)
            .bind(to_i64(revision, "runtime revision")?)
            .execute(&mut **tx).await?;

        for account in db.accounts.values() {
            if before.is_some_and(|old| old.accounts.get(&account.username) == Some(account)) {
                continue;
            }
            sqlx::query("INSERT INTO accounts (id, username, password_hash, session_token, banned, ban_reason, created_at, gamota_user_id, gamota_real) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (id) DO UPDATE SET username=EXCLUDED.username,password_hash=EXCLUDED.password_hash,session_token=EXCLUDED.session_token,banned=EXCLUDED.banned,ban_reason=EXCLUDED.ban_reason,created_at=EXCLUDED.created_at,gamota_user_id=EXCLUDED.gamota_user_id,gamota_real=EXCLUDED.gamota_real")
                .bind(to_i64(account.id, "account id")?)
                .bind(&account.username).bind(&account.password).bind(&account.token)
                .bind(account.banned).bind(&account.ban_reason).bind(account.created_at)
                .bind(&account.gamota_user_id).bind(account.gamota_real)
                .execute(&mut **tx).await?;
        }

        for (&account_id, character) in &db.characters {
            if before.is_some_and(|old| old.characters.get(&account_id) == Some(character)) {
                continue;
            }
            let name = character.get("name").and_then(Value::as_str).unwrap_or("");
            if name.is_empty() {
                bail!("Character for account {account_id} has no valid name");
            }
            let map_id = character
                .get("map")
                .and_then(Value::as_str)
                .unwrap_or("vanKhe");
            sqlx::query("INSERT INTO characters (account_id, name, name_normalized, realm, layer, map_id, payload) VALUES ($1,$2,$3,$4,$5,$6,$7)")
                .bind(to_i64(account_id, "character account_id")?)
                .bind(name).bind(name.to_lowercase())
                .bind(character.get("realm").and_then(Value::as_i64).unwrap_or(0))
                .bind(character.get("layer").and_then(Value::as_i64).unwrap_or(1))
                .bind(map_id).bind(Json(character))
                .execute(&mut **tx).await?;
        }

        for gift in db.giftcodes.values() {
            if before.is_some_and(|old| old.giftcodes.get(&gift.code) == Some(gift)) {
                continue;
            }
            sqlx::query("INSERT INTO giftcodes (code, linh_thach, ngoc, max_uses, items, used_by) VALUES ($1,$2,$3,$4,$5,$6)")
                .bind(&gift.code).bind(gift.linh_thach).bind(gift.ngoc).bind(gift.max_uses)
                .bind(Json(&gift.items)).bind(Json(&gift.used_by))
                .execute(&mut **tx).await?;
        }

        for order in db.orders.values() {
            if before.is_some_and(|old| old.orders.get(&order.code) == Some(order)) {
                continue;
            }
            sqlx::query("INSERT INTO sepay_orders (code, account_id, character_name, package, amount, phieu, bonus_phieu, status, delivered, bank, bank_account, sub_account, memo, expires_at, created_at, topup_multiplier, first_topup_multiplier, delivery_source, transaction_id, reference_code, delivered_at, first_bonus_applied) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)")
                .bind(&order.code).bind(to_i64(order.account_id, "order account_id")?)
                .bind(&order.character_name).bind(&order.pkg).bind(order.amount).bind(order.phieu)
                .bind(order.bonus_phieu).bind(&order.status).bind(order.delivered).bind(&order.bank)
                .bind(&order.account).bind(&order.sub_account).bind(&order.memo).bind(order.expires_at)
                .bind(order.created_at).bind(order.topup_multiplier).bind(order.first_topup_multiplier)
                .bind(&order.delivery_source).bind(&order.transaction_id).bind(&order.reference_code)
                .bind(order.delivered_at).bind(order.first_bonus_applied)
                .execute(&mut **tx).await?;
        }

        for (provider_id, receipt) in &db.sepay_transactions {
            if before.is_some_and(|old| old.sepay_transactions.get(provider_id) == Some(receipt)) {
                continue;
            }
            sqlx::query("INSERT INTO sepay_transactions (provider_id, receipt, received_at) VALUES ($1,$2,$3)")
                .bind(provider_id).bind(Json(receipt))
                .bind(receipt.get("at").and_then(Value::as_i64).unwrap_or_default())
                .execute(&mut **tx).await?;
        }

        for (position, listing) in db.market_listings.iter().enumerate() {
            if before.is_some_and(|old| old.market_listings.get(position) == Some(listing)) {
                continue;
            }
            let id = required_string(listing, "id", "market listing")?;
            sqlx::query("INSERT INTO market_listings (listing_id, position, seller_account_id, payload) VALUES ($1,$2,$3,$4)")
                .bind(id)
                .bind(i64::try_from(position).context("market listing position overflow")?)
                .bind(listing.get("sellerId").and_then(Value::as_u64).map(|id| to_i64(id, "seller account_id")).transpose()?)
                .bind(Json(listing))
                .execute(&mut **tx).await?;
        }

        for (position, sale) in db.market_sales.iter().enumerate() {
            if before.is_some_and(|old| old.market_sales.get(position) == Some(sale)) {
                continue;
            }
            sqlx::query("INSERT INTO market_sales (position, payload) VALUES ($1,$2)")
                .bind(i64::try_from(position).context("market sale position overflow")?)
                .bind(Json(sale))
                .execute(&mut **tx)
                .await?;
        }

        for (key, stock) in &db.shop_stock {
            if before.is_some_and(|old| old.shop_stock.get(key) == Some(stock)) {
                continue;
            }
            sqlx::query("INSERT INTO shop_stock (stock_key, payload) VALUES ($1,$2)")
                .bind(key)
                .bind(Json(stock))
                .execute(&mut **tx)
                .await?;
        }

        for (key, value) in &db.liveops_state {
            if before.is_some_and(|old| old.liveops_state.get(key) == Some(value)) {
                continue;
            }
            sqlx::query("INSERT INTO liveops_state (state_key, payload) VALUES ($1,$2)")
                .bind(key)
                .bind(Json(value))
                .execute(&mut **tx)
                .await?;
        }

        for guild in &db.guilds {
            let id = required_string(guild, "id", "guild")?;
            if before.is_some_and(|old| old.guilds.iter().any(|value| value == guild)) {
                continue;
            }
            let name = required_string(guild, "name", "guild")?;
            sqlx::query("INSERT INTO guilds (guild_id, name, name_normalized, payload) VALUES ($1,$2,$3,$4)")
                .bind(id).bind(name).bind(name.to_lowercase()).bind(Json(guild))
                .execute(&mut **tx).await?;
        }

        // Admin events are stored newest-first in memory and returned that way.
        let new_events = before
            .and_then(|old| history_delta(&old.admin_history, &db.admin_history))
            .map(|(prefix, _)| prefix)
            .unwrap_or(db.admin_history.len());
        for event in db.admin_history[..new_events].iter().rev() {
            sqlx::query("INSERT INTO admin_history (event) VALUES ($1)")
                .bind(Json(event))
                .execute(&mut **tx)
                .await?;
        }

        Ok(revision)
    }
}

fn spawn_confirmed_receipt_cleanup(pool: &PgPool) -> tokio::sync::mpsc::Sender<String> {
    let (confirmed, receiver) = tokio::sync::mpsc::channel(CONFIRMED_RECEIPT_QUEUE_CAPACITY);
    let deletion_pool = pool.clone();
    let stop = pool.close_event();
    // One worker per newly constructed pool; repository/fence clones share its
    // sender. The worker owns no sender or repository, so there is no cycle.
    tokio::spawn(run_confirmed_receipt_cleanup(
        receiver,
        move |ids| {
            let pool = deletion_pool.clone();
            async move {
                sqlx::query("DELETE FROM runtime_commit_receipts WHERE commit_id=ANY($1)")
                    .bind(ids)
                    .execute(&pool)
                    .await
                    .map(|_| ())
            }
        },
        stop,
    ));
    confirmed
}

async fn run_confirmed_receipt_cleanup<F, D, E, S>(
    mut confirmed: tokio::sync::mpsc::Receiver<String>,
    mut delete: F,
    stop: S,
) where
    F: FnMut(Vec<String>) -> D,
    D: std::future::Future<Output = std::result::Result<(), E>>,
    E: std::fmt::Display,
    S: std::future::Future<Output = ()>,
{
    tokio::pin!(stop);
    let mut interval = tokio::time::interval_at(
        tokio::time::Instant::now() + CONFIRMED_RECEIPT_FLUSH_INTERVAL,
        CONFIRMED_RECEIPT_FLUSH_INTERVAL,
    );
    interval.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
    let mut retry_at = tokio::time::Instant::now();
    let mut batch = Vec::with_capacity(CONFIRMED_RECEIPT_BATCH_SIZE);
    loop {
        tokio::select! {
            biased;
            _ = &mut stop => return,
            _ = interval.tick() => {}
        }
        // Shutdown is allowed to retain confirmed receipts in PostgreSQL.
        if confirmed.is_closed() {
            return;
        }
        if tokio::time::Instant::now() < retry_at {
            continue;
        }
        if batch.is_empty() {
            while batch.len() < CONFIRMED_RECEIPT_BATCH_SIZE {
                match confirmed.try_recv() {
                    Ok(id) => batch.push(id),
                    Err(tokio::sync::mpsc::error::TryRecvError::Empty) => break,
                    Err(tokio::sync::mpsc::error::TryRecvError::Disconnected) => return,
                }
            }
        }
        if batch.is_empty() {
            continue;
        }
        let result = tokio::select! {
            biased;
            _ = &mut stop => return,
            // Dropping all repositories also cancels an in-flight cleanup;
            // exact-ID deletion is idempotent even if its outcome is unknown.
            _ = async {
                loop {
                    tokio::time::sleep(CONFIRMED_RECEIPT_FLUSH_INTERVAL).await;
                    if confirmed.is_closed() {
                        return;
                    }
                }
            } => return,
            result = delete(batch.clone()) => result,
        };
        match result {
            Ok(()) => batch.clear(),
            Err(error) => {
                tracing::warn!(%error, count = batch.len(), "Could not remove confirmed PostgreSQL commit receipts");
                // Retain precisely this bounded batch, without consuming more
                // queue entries or creating per-commit/per-retry tasks.
                retry_at = tokio::time::Instant::now() + CONFIRMED_RECEIPT_RETRY_INTERVAL;
            }
        }
    }
}

fn canonical_snapshot(db: &PersistentDb) -> PersistentDb {
    let mut snapshot = db.clone();
    snapshot
        .guilds
        .sort_by(|left, right| left["id"].as_str().cmp(&right["id"].as_str()));
    snapshot.admin_history.truncate(5000);
    snapshot
}

/// A prepared cache update owns only changed rows. Building and dropping this
/// value is side-effect free, including when SQL staging or COMMIT fails.
struct MapDelta<K, V> {
    removed: Vec<K>,
    updated: Vec<(K, V)>,
}

impl<K, V> MapDelta<K, V>
where
    K: Clone + Eq + std::hash::Hash,
    V: Clone + PartialEq,
{
    fn between(before: &HashMap<K, V>, after: &HashMap<K, V>) -> Self {
        Self {
            removed: before
                .keys()
                .filter(|key| !after.contains_key(*key))
                .cloned()
                .collect(),
            updated: after
                .iter()
                .filter(|(key, value)| before.get(*key) != Some(*value))
                .map(|(key, value)| (key.clone(), value.clone()))
                .collect(),
        }
    }

    fn apply(self, target: &mut HashMap<K, V>) {
        for key in self.removed {
            target.remove(&key);
        }
        target.extend(self.updated);
    }
}

struct CanonicalDelta {
    revision: u64,
    next_account_id: u64,
    accounts: MapDelta<String, AccountRecord>,
    characters: MapDelta<u64, Value>,
    orders: MapDelta<String, SepayOrder>,
    giftcodes: MapDelta<String, GiftcodeRecord>,
    market_listings: Option<Vec<Value>>,
    market_sales: Option<Vec<Value>>,
    shop_stock: MapDelta<String, Value>,
    liveops_state: MapDelta<String, Value>,
    guilds: Option<Vec<Value>>,
    admin_history: Option<Vec<Value>>,
    tu_vi_rate: f64,
    full_realm_opening: bool,
    sepay_transactions: MapDelta<String, Value>,
}

impl CanonicalDelta {
    fn between(before: &PersistentDb, after: &PersistentDb) -> Self {
        // Keep this exhaustive: a newly persisted domain must also be included
        // in cache publication, rather than silently remaining at an old value.
        let PersistentDb {
            revision,
            next_account_id,
            accounts,
            characters,
            orders,
            giftcodes,
            market_listings,
            market_sales,
            shop_stock,
            liveops_state,
            guilds,
            admin_history,
            tu_vi_rate,
            full_realm_opening,
            sepay_transactions,
        } = after;
        Self {
            revision: *revision,
            next_account_id: *next_account_id,
            accounts: MapDelta::between(&before.accounts, accounts),
            characters: MapDelta::between(&before.characters, characters),
            orders: MapDelta::between(&before.orders, orders),
            giftcodes: MapDelta::between(&before.giftcodes, giftcodes),
            market_listings: (before.market_listings != *market_listings)
                .then(|| market_listings.clone()),
            market_sales: (before.market_sales != *market_sales).then(|| market_sales.clone()),
            shop_stock: MapDelta::between(&before.shop_stock, shop_stock),
            liveops_state: MapDelta::between(&before.liveops_state, liveops_state),
            guilds: (before.guilds != *guilds).then(|| {
                let mut canonical = guilds.clone();
                canonical.sort_by(|left, right| {
                    left["id"].as_str().cmp(&right["id"].as_str())
                });
                canonical
            }),
            admin_history: (before.admin_history != *admin_history)
                .then(|| admin_history.iter().take(5000).cloned().collect()),
            tu_vi_rate: *tu_vi_rate,
            full_realm_opening: *full_realm_opening,
            sepay_transactions: MapDelta::between(&before.sepay_transactions, sepay_transactions),
        }
    }

    /// Called synchronously between confirmed COMMIT and public publication.
    fn apply(self, target: &mut PersistentDb) {
        target.revision = self.revision;
        target.next_account_id = self.next_account_id;
        self.accounts.apply(&mut target.accounts);
        self.characters.apply(&mut target.characters);
        self.orders.apply(&mut target.orders);
        self.giftcodes.apply(&mut target.giftcodes);
        if let Some(rows) = self.market_listings {
            target.market_listings = rows;
        }
        if let Some(rows) = self.market_sales {
            target.market_sales = rows;
        }
        self.shop_stock.apply(&mut target.shop_stock);
        self.liveops_state.apply(&mut target.liveops_state);
        if let Some(rows) = self.guilds {
            target.guilds = rows;
        }
        if let Some(rows) = self.admin_history {
            target.admin_history = rows;
        }
        target.tu_vi_rate = self.tu_vi_rate;
        target.full_realm_opening = self.full_realm_opening;
        self.sepay_transactions.apply(&mut target.sepay_transactions);
    }
}

#[cfg(test)]
#[path = "storage_delta_tests.rs"]
mod canonical_delta_tests;

async fn delete_text_rows(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    table: &str,
    column: &str,
    keys: Vec<String>,
) -> Result<()> {
    if !keys.is_empty() {
        sqlx::query(&format!("DELETE FROM {table} WHERE {column}=ANY($1)"))
            .bind(keys)
            .execute(&mut **tx)
            .await?;
    }
    Ok(())
}

async fn delete_number_rows(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    table: &str,
    column: &str,
    keys: Vec<i64>,
) -> Result<()> {
    if !keys.is_empty() {
        sqlx::query(&format!("DELETE FROM {table} WHERE {column}=ANY($1)"))
            .bind(keys)
            .execute(&mut **tx)
            .await?;
    }
    Ok(())
}

// Newest-first audit events normally prepend and trim only the oldest tail.
fn history_delta(before: &[Value], after: &[Value]) -> Option<(usize, usize)> {
    (0..=after.len()).find_map(|prefix| {
        let retained = after.len() - prefix;
        (retained <= before.len() && after[prefix..] == before[..retained])
            .then_some((prefix, retained))
    })
}

fn required_string<'a>(value: &'a Value, key: &str, domain: &str) -> Result<&'a str> {
    value
        .get(key)
        .and_then(Value::as_str)
        .filter(|v| !v.is_empty())
        .ok_or_else(|| anyhow!("{domain} row has no valid {key}"))
}

pub(crate) fn validate_catalog_name(name: &str) -> Result<()> {
    let mut bytes = name.bytes();
    let valid_first = bytes.next().is_some_and(|byte| byte.is_ascii_lowercase());
    if !valid_first
        || name.len() > 64
        || !bytes.all(|byte| byte.is_ascii_lowercase() || byte.is_ascii_digit() || byte == b'_')
    {
        bail!("Invalid editable catalog name");
    }
    Ok(())
}

pub(crate) fn validate_catalog_payload(payload: &Value) -> Result<()> {
    if !payload.is_array() && !payload.is_object() {
        bail!("Editable catalog payload must be a JSON array or object");
    }
    Ok(())
}

pub(crate) fn replace_catalog_row(payload: &mut Value, key: &str, value: Value) -> bool {
    if let Some(rows) = payload.as_array_mut() {
        if let Some(existing) = rows
            .iter_mut()
            .find(|row| row.get("id").and_then(Value::as_str) == Some(key))
        {
            *existing = value;
            return true;
        }
    } else if let Some(entries) = payload.as_object_mut() {
        if entries.contains_key(key) {
            entries.insert(key.to_owned(), value);
            return true;
        }
    }
    false
}

fn validate_snapshot(db: &PersistentDb) -> Result<()> {
    if db.next_account_id == 0 || !db.tu_vi_rate.is_finite() || db.tu_vi_rate < 0.0 {
        bail!("Runtime metadata contains an invalid account sequence or cultivation rate");
    }

    let mut account_ids = std::collections::HashSet::new();
    let mut tokens = std::collections::HashSet::new();
    let mut gamota_user_ids = std::collections::HashSet::new();
    let mut max_id = 0_u64;
    for (key, account) in &db.accounts {
        if key != &account.username || account.username.trim().is_empty() {
            bail!("Account key and username are inconsistent");
        }
        if account.id == 0 || !account_ids.insert(account.id) {
            bail!("Account IDs must be positive and unique");
        }
        if !account.password.starts_with("$argon2id$") {
            bail!("Account {} needs a password reset/rehash before SQL import; plaintext legacy credentials are not imported", account.username);
        }
        if account.token.is_empty() || !tokens.insert(&account.token) {
            bail!("Account session tokens must be non-empty and unique");
        }
        if let Some(user_id) = &account.gamota_user_id {
            if user_id.trim().is_empty() || !gamota_user_ids.insert(user_id) {
                bail!("Gamota user IDs must be non-empty and unique");
            }
        } else if account.gamota_real {
            bail!("Verified Gamota accounts must have a Gamota user ID");
        }
        max_id = max_id.max(account.id);
    }
    if db.next_account_id <= max_id {
        bail!("next_account_id must be greater than every existing account ID");
    }

    let mut character_names = std::collections::HashSet::new();
    for (&account_id, character) in &db.characters {
        if !account_ids.contains(&account_id) || !character.is_object() {
            bail!("Every character must be an object owned by an existing account");
        }
        let name = required_string(character, "name", "character")?;
        if !character_names.insert(name.to_lowercase()) {
            bail!("Character names must be unique, case-insensitively");
        }
    }

    for (key, gift) in &db.giftcodes {
        if key != &gift.code || gift.max_uses < 0 {
            bail!("Giftcode keys or usage limits are inconsistent");
        }
    }
    let mut payment_ids = std::collections::HashSet::new();
    for (key, order) in &db.orders {
        if key != &order.code || !account_ids.contains(&order.account_id) || order.amount <= 0 {
            bail!("A payment order has an invalid key, account, or amount");
        }
        if !order.transaction_id.is_empty() && !payment_ids.insert(&order.transaction_id) {
            bail!("Payment provider transaction IDs must be unique");
        }
    }
    for (id, receipt) in &db.sepay_transactions {
        if id.is_empty() || !receipt.is_object() {
            bail!("Payment receipts must have a provider ID and object payload");
        }
    }

    let mut listing_ids = std::collections::HashSet::new();
    for listing in &db.market_listings {
        let id = required_string(listing, "id", "market listing")?;
        if !listing_ids.insert(id) {
            bail!("Market listing IDs must be unique");
        }
        if let Some(seller) = listing.get("sellerId").and_then(Value::as_u64) {
            if !account_ids.contains(&seller) {
                bail!("A market listing references an unknown seller account");
            }
        }
    }
    for sale in &db.market_sales {
        if !sale.is_object() {
            bail!("Market sale records must be JSON objects");
        }
    }
    for stock in db.shop_stock.values() {
        if !stock.is_object() {
            bail!("Shop stock metadata must be JSON objects");
        }
    }
    for (key, value) in &db.liveops_state {
        if key.is_empty() || !value.is_object() {
            bail!("Liveops state requires nonempty keys and JSON object payloads");
        }
    }

    let mut guild_ids = std::collections::HashSet::new();
    let mut guild_names = std::collections::HashSet::new();
    for guild in &db.guilds {
        let id = required_string(guild, "id", "guild")?;
        let name = required_string(guild, "name", "guild")?;
        if !guild_ids.insert(id) || !guild_names.insert(name.to_lowercase()) {
            bail!("Guild IDs and names must be unique");
        }
    }
    if db.admin_history.iter().any(|event| !event.is_object()) {
        bail!("Admin history entries must be JSON objects");
    }
    Ok(())
}

fn to_u64(value: i64, name: &str) -> Result<u64> {
    u64::try_from(value).with_context(|| format!("PostgreSQL {name} is negative"))
}

fn to_i64(value: u64, name: &str) -> Result<i64> {
    i64::try_from(value).with_context(|| format!("{name} exceeds PostgreSQL BIGINT"))
}

#[cfg(test)]
mod receipt_cleanup_tests {
    use super::*;
    use std::sync::{
        atomic::{AtomicUsize, Ordering},
        Arc,
    };

    struct ActiveQuery(Arc<AtomicUsize>);

    impl Drop for ActiveQuery {
        fn drop(&mut self) {
            self.0.fetch_sub(1, Ordering::SeqCst);
        }
    }

    #[tokio::test]
    async fn confirmed_receipt_cleanup_bounds_bursts_to_one_query_and_a_fixed_batch() {
        let (sender, receiver) = tokio::sync::mpsc::channel(CONFIRMED_RECEIPT_QUEUE_CAPACITY);
        for index in 0..CONFIRMED_RECEIPT_QUEUE_CAPACITY {
            sender.try_send(format!("confirmed-{index}")).unwrap();
        }
        assert!(matches!(
            sender.try_send("overflow-must-remain-in-sql".into()),
            Err(tokio::sync::mpsc::error::TrySendError::Full(_))
        ));
        let active = Arc::new(AtomicUsize::new(0));
        let calls = Arc::new(AtomicUsize::new(0));
        let (started, mut batches) = tokio::sync::mpsc::unbounded_channel();
        let (stop, stopped) = tokio::sync::oneshot::channel();
        let query_active = active.clone();
        let query_calls = calls.clone();
        let worker = tokio::spawn(run_confirmed_receipt_cleanup(
            receiver,
            move |batch| {
                let active = query_active.clone();
                let calls = query_calls.clone();
                let started = started.clone();
                async move {
                    assert_eq!(active.fetch_add(1, Ordering::SeqCst), 0);
                    let _query = ActiveQuery(active);
                    calls.fetch_add(1, Ordering::SeqCst);
                    started.send(batch).unwrap();
                    std::future::pending::<std::result::Result<(), &'static str>>().await
                }
            },
            async move {
                let _ = stopped.await;
            },
        ));
        let batch = tokio::time::timeout(Duration::from_secs(3), batches.recv())
            .await
            .unwrap()
            .unwrap();
        assert_eq!(batch.len(), CONFIRMED_RECEIPT_BATCH_SIZE);
        assert!(batch.iter().all(|id| id.starts_with("confirmed-")));
        assert_eq!(sender.capacity(), CONFIRMED_RECEIPT_BATCH_SIZE);
        for index in 0..CONFIRMED_RECEIPT_BATCH_SIZE {
            sender.try_send(format!("queued-{index}")).unwrap();
        }
        assert_eq!(sender.capacity(), 0);
        assert_eq!(calls.load(Ordering::SeqCst), 1);
        stop.send(()).unwrap();
        tokio::time::timeout(Duration::from_secs(3), worker)
            .await
            .unwrap()
            .unwrap();
        assert_eq!(active.load(Ordering::SeqCst), 0);
        assert_eq!(calls.load(Ordering::SeqCst), 1);
        assert!(sender.is_closed());
    }

    #[tokio::test]
    async fn confirmed_receipt_cleanup_retries_the_same_batch_with_backoff() {
        let (sender, receiver) = tokio::sync::mpsc::channel(CONFIRMED_RECEIPT_QUEUE_CAPACITY);
        sender.try_send("confirmed-a".into()).unwrap();
        sender.try_send("confirmed-b".into()).unwrap();
        let calls = Arc::new(AtomicUsize::new(0));
        let query_calls = calls.clone();
        let (attempted, mut attempts) = tokio::sync::mpsc::unbounded_channel();
        let (stop, stopped) = tokio::sync::oneshot::channel();
        let worker = tokio::spawn(run_confirmed_receipt_cleanup(
            receiver,
            move |batch| {
                let attempt = query_calls.fetch_add(1, Ordering::SeqCst);
                attempted
                    .send((batch, tokio::time::Instant::now()))
                    .unwrap();
                std::future::ready(if attempt == 0 {
                    Err("injected cleanup failure")
                } else {
                    Ok(())
                })
            },
            async move {
                let _ = stopped.await;
            },
        ));
        let first = tokio::time::timeout(Duration::from_secs(3), attempts.recv())
            .await
            .unwrap()
            .unwrap();
        sender.try_send("confirmed-later".into()).unwrap();
        let retry = tokio::time::timeout(Duration::from_secs(4), attempts.recv())
            .await
            .unwrap()
            .unwrap();
        assert_eq!(first.0, vec!["confirmed-a", "confirmed-b"]);
        assert_eq!(retry.0, first.0);
        assert!(retry.1.duration_since(first.1) >= CONFIRMED_RECEIPT_RETRY_INTERVAL);
        let next = tokio::time::timeout(Duration::from_secs(3), attempts.recv())
            .await
            .unwrap()
            .unwrap();
        assert_eq!(next.0, vec!["confirmed-later"]);
        assert_eq!(calls.load(Ordering::SeqCst), 3);
        stop.send(()).unwrap();
        worker.await.unwrap();
    }

    #[tokio::test]
    async fn confirmed_receipt_cleanup_exits_when_all_repository_senders_drop() {
        let (sender, receiver) = tokio::sync::mpsc::channel(CONFIRMED_RECEIPT_QUEUE_CAPACITY);
        let clone = sender.clone();
        sender
            .try_send("confirmed-but-safe-to-retain".into())
            .unwrap();
        let active = Arc::new(AtomicUsize::new(0));
        let query_active = active.clone();
        let (started, mut query_started) = tokio::sync::mpsc::unbounded_channel();
        let worker = tokio::spawn(run_confirmed_receipt_cleanup(
            receiver,
            move |_batch| {
                let active = query_active.clone();
                let started = started.clone();
                async move {
                    active.fetch_add(1, Ordering::SeqCst);
                    let _query = ActiveQuery(active);
                    started.send(()).unwrap();
                    std::future::pending::<std::result::Result<(), &'static str>>().await
                }
            },
            std::future::pending(),
        ));
        tokio::time::timeout(Duration::from_secs(3), query_started.recv())
            .await
            .unwrap()
            .unwrap();
        drop(sender);
        assert!(!worker.is_finished());
        drop(clone);
        tokio::time::timeout(Duration::from_secs(3), worker)
            .await
            .unwrap()
            .unwrap();
        assert_eq!(active.load(Ordering::SeqCst), 0);
    }
}

#[cfg(test)]
mod postgres_import_integration_tests {
    use super::*;
    use serde_json::json;

    #[tokio::test(flavor = "multi_thread", worker_threads = 2)]
    async fn postgres_import_is_atomic_and_idempotent() -> Result<()> {
        let Ok(database_url) = std::env::var("THIENDAOH5_TEST_DATABASE_URL") else {
            eprintln!("skipping PostgreSQL integration test; use make test-postgres-import");
            return Ok(());
        };
        let pool = PgPoolOptions::new()
            .max_connections(1)
            .connect(&database_url)
            .await?;
        let database_name: String = sqlx::query_scalar("SELECT current_database()")
            .fetch_one(&pool)
            .await?;
        anyhow::ensure!(
            database_name == "thiendaoh5_test",
            "Integration tests require database thiendaoh5_test"
        );
        pool.close().await;

        let repository = PgRepository::connect(&database_url).await?;
        let bootstrapped_sepay = repository
            .load_sepay_config()
            .await?
            .context("SQL bootstrap must seed disabled SePay configuration")?;
        anyhow::ensure!(
            !bootstrapped_sepay.enabled && !bootstrapped_sepay.configured(),
            "Fresh SQL bootstrap must keep SePay disabled and unconfigured"
        );
        repository.check_ready().await?;
        let state = crate::state::test_support::state();
        *state.storage.write().await = Some(std::sync::Arc::new(repository.clone()));
        let response =
            crate::routes::auth::readyz_handler(axum::extract::State(state.clone())).await;
        anyhow::ensure!(response.status() == axum::http::StatusCode::OK);
        let cleanup_clone = repository.clone();
        anyhow::ensure!(repository
            .confirmed_receipts
            .same_channel(&cleanup_clone.confirmed_receipts));
        let unresolved_receipt = format!("unresolved-{}", uuid::Uuid::new_v4());
        let confirmed_receipts = vec![
            format!("confirmed-{}", uuid::Uuid::new_v4()),
            format!("confirmed-{}", uuid::Uuid::new_v4()),
        ];
        let mut cleanup_receipts = confirmed_receipts.clone();
        cleanup_receipts.push(unresolved_receipt.clone());
        sqlx::query("INSERT INTO runtime_commit_receipts (commit_id,created_at) SELECT id,now()-interval '20 years' FROM UNNEST($1::text[]) AS id")
            .bind(&cleanup_receipts)
            .execute(&repository.pool).await?;
        repository
            .confirmed_receipts
            .try_send(confirmed_receipts[0].clone())?;
        cleanup_clone
            .confirmed_receipts
            .try_send(confirmed_receipts[1].clone())?;
        tokio::time::timeout(Duration::from_secs(5), async {
            loop {
                let remaining: i64 = sqlx::query_scalar(
                    "SELECT count(*) FROM runtime_commit_receipts WHERE commit_id=ANY($1)",
                )
                .bind(&confirmed_receipts)
                .fetch_one(&repository.pool)
                .await?;
                if remaining == 0 {
                    break Ok::<_, anyhow::Error>(());
                }
                tokio::time::sleep(Duration::from_millis(25)).await;
            }
        })
        .await??;
        anyhow::ensure!(
            repository.resolve_commit(&unresolved_receipt).await?,
            "Confirmed-receipt cleanup removed an unresolved receipt by age or broad deletion"
        );
        let catalogs = repository.load_all_catalogs().await?;
        for name in crate::catalog::REQUIRED_DOCUMENTS {
            anyhow::ensure!(
                catalogs.contains_key(*name),
                "Required SQL catalog {name} was not seeded"
            );
        }
        let mut snapshot = repository
            .load()
            .await?
            .context("SQL bootstrap must seed runtime metadata")?;
        snapshot.tu_vi_rate = 3.25;
        let id = snapshot.next_account_id;
        snapshot.next_account_id += 1;
        let username = format!("sql-test-{id}");
        snapshot.accounts.insert(
            username.clone(),
            AccountRecord {
                id,
                username,
                password: crate::password::hash_password("sql-test-password").await?,
                token: format!("sql-test-token-{id}"),
                banned: false,
                ban_reason: None,
                created_at: 1,
                gamota_user_id: Some(format!("gamota-test-{id}")),
                gamota_real: true,
            },
        );
        snapshot
            .characters
            .insert(id, json!({"name":format!("SQL Test {id}"),"map":"vanKhe"}));
        snapshot.revision = repository.store(&snapshot).await?;
        // Production hooks lazily initialize/settle server-owned event rounds.
        // Prime that expected first mutation before testing true no-op ticks.
        state.mutate_persisted(|_| Ok(())).await?;
        snapshot = state.db.read().await.clone();
        let mut config = ServerConfig::default();
        config.rates.tu_vi_kill_multiplier = 2.25;
        repository.store_server_config(&config).await?;
        let sepay = SepayConfig {
            enabled: true,
            bank: "VCB".into(),
            account: "0123456789".into(),
            secret: "sql-test-only-secret".into(),
            ..SepayConfig::default()
        };
        repository.store_sepay_config(&sepay).await?;

        let restarted = PgRepository::connect(&database_url).await?;
        anyhow::ensure!(
            serde_json::to_value(restarted.load().await?)?
                == serde_json::to_value(Some(&snapshot))?,
            "Restart/bootstrap overwrote committed runtime state"
        );
        state
            .mutate_persisted(|db| {
                let account = db
                    .accounts
                    .values_mut()
                    .find(|account| account.id == id)
                    .unwrap();
                let original_user_id = format!("gamota-test-{id}");
                anyhow::ensure!(
                    account.gamota_user_id.as_deref() == Some(original_user_id.as_str())
                        && account.gamota_real,
                    "Linked Gamota identity did not survive SQL bootstrap/load"
                );
                account.gamota_user_id = Some(format!("gamota-test-updated-{id}"));
                account.gamota_real = false;
                Ok(())
            })
            .await?;
        snapshot = state.db.read().await.clone();
        anyhow::ensure!(
            restarted.load().await? == Some(canonical_snapshot(&snapshot)),
            "Gamota identity update did not round-trip SQL and canonical cache"
        );
        let mut duplicate_link = restarted.pool.begin().await?;
        let duplicate_result = sqlx::query("INSERT INTO accounts (id,username,password_hash,session_token,banned,ban_reason,created_at,gamota_user_id,gamota_real) SELECT $1,$2,password_hash,$3,banned,ban_reason,created_at,gamota_user_id,gamota_real FROM accounts WHERE id=$4")
            .bind(to_i64(snapshot.next_account_id, "duplicate account id")?)
            .bind(format!("gamota-duplicate-{id}"))
            .bind(format!("gamota-duplicate-token-{id}"))
            .bind(to_i64(id, "account id")?)
            .execute(&mut *duplicate_link)
            .await;
        duplicate_link.rollback().await?;
        let duplicate_error =
            duplicate_result.expect_err("SQL accepted the same Gamota identity for two accounts");
        anyhow::ensure!(
            duplicate_error.as_database_error().is_some_and(|error| {
                error.code().as_deref() == Some("23505")
                    && error.constraint() == Some("accounts_gamota_user_id_unique")
            }),
            "Duplicate Gamota identity did not fail its unique index: {duplicate_error}"
        );
        anyhow::ensure!(
            restarted
                .load_server_config()
                .await?
                .unwrap()
                .rates
                .tu_vi_kill_multiplier
                == 2.25,
            "Restart/bootstrap overwrote server configuration"
        );
        anyhow::ensure!(
            serde_json::to_value(restarted.load_sepay_config().await?.unwrap())?
                == serde_json::to_value(&sepay)?,
            "Restart/bootstrap overwrote SePay configuration"
        );
        let path: String = sqlx::query_scalar("SHOW search_path")
            .fetch_one(&restarted.pool)
            .await?;
        anyhow::ensure!(
            path == "h5, public",
            "Connections must remain in the H5 schema"
        );

        sqlx::raw_sql("CREATE FUNCTION h5.test_sql_write_failure() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'injected SQL write failure'; END $$; CREATE TRIGGER test_sql_write_failure BEFORE INSERT ON h5.characters FOR EACH ROW EXECUTE FUNCTION h5.test_sql_write_failure();")
            .execute(&restarted.pool).await?;
        *state.db.write().await = snapshot.clone();
        state.mutate_persisted(|_| Ok(())).await?;
        anyhow::ensure!(
            *state.db.read().await == snapshot && restarted.load().await? == Some(snapshot.clone()),
            "A no-op game tick rewrote runtime rows or advanced its revision"
        );
        let mut rejected = snapshot.clone();
        rejected.tu_vi_rate = 99.0;
        let failure = restarted.store(&rejected).await;
        sqlx::raw_sql("DROP TRIGGER test_sql_write_failure ON h5.characters; DROP FUNCTION h5.test_sql_write_failure();")
            .execute(&restarted.pool).await?;
        anyhow::ensure!(
            failure.is_err(),
            "Injected SQL error must reject the snapshot"
        );
        anyhow::ensure!(
            serde_json::to_value(restarted.load().await?)?
                == serde_json::to_value(Some(&snapshot))?,
            "Rejected SQL snapshot left partial runtime writes"
        );

        // SQL staging must not take the public memory write lock. Readers can
        // keep using the last committed snapshot while an action is prepared;
        // cancelling before publication must still roll the action back.
        let memory_reader = state.db.read().await;
        let (staged, staging) = tokio::sync::oneshot::channel();
        let staging_state = state.clone();
        let pending = tokio::spawn(async move {
            staging_state
                .mutate_persisted(|db| {
                    db.characters.get_mut(&id).unwrap()["linhThach"] = json!(987654);
                    let _ = staged.send(());
                    Ok(())
                })
                .await
        });
        tokio::time::timeout(Duration::from_secs(5), staging)
            .await
            .context("A memory reader blocked authoritative SQL staging")??;
        anyhow::ensure!(
            *memory_reader == snapshot,
            "An uncommitted action changed the published memory snapshot"
        );
        pending.abort();
        anyhow::ensure!(pending.await.unwrap_err().is_cancelled());
        drop(memory_reader);
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone())
                && *state.db.read().await == snapshot
                && repository.canonical_cache.lock().await.as_ref()
                    == Some(&canonical_snapshot(&snapshot)),
            "Cancellation before publication committed a staged action"
        );

        state
            .mutate_persisted(|db| {
                db.characters.get_mut(&id).unwrap()["soulChannel"] =
                    json!({"kind":"capture","id":"2:test-marker","until":i64::MAX});
                Ok(())
            })
            .await?;
        snapshot = state.db.read().await.clone();
        state.commit_player_position(id, 12.25, 14.75).await?;
        snapshot.characters.get_mut(&id).unwrap()["x"] = json!(12.25);
        snapshot.characters.get_mut(&id).unwrap()["y"] = json!(14.75);
        snapshot.characters.get_mut(&id).unwrap()["soulChannel"] = Value::Null;
        snapshot.revision += 1;
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone())
                && *state.db.read().await == snapshot
                && repository.canonical_cache.lock().await.as_ref() == Some(&snapshot),
            "A targeted position commit did not atomically cancel the Soul channel or left a stale cache"
        );
        // The public cache cannot supply the durable baseline, even for a
        // no-op position packet. Restore the committed character, not a ghost.
        {
            let mut memory = state.db.write().await;
            let character = memory.characters.get_mut(&id).unwrap();
            character["x"] = json!(999);
            character["uncommittedPositionGhost"] = json!(true);
        }
        state.commit_player_position(id, 12.25, 14.75).await?;
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone()) && *state.db.read().await == snapshot,
            "A no-op position packet advanced its revision or trusted a public-cache ghost"
        );
        sqlx::raw_sql("CREATE FUNCTION h5.test_position_write_failure() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'injected position write failure'; END $$; CREATE TRIGGER test_position_write_failure BEFORE UPDATE ON h5.characters FOR EACH ROW EXECUTE FUNCTION h5.test_position_write_failure();")
            .execute(&restarted.pool).await?;
        let rejected_position = state.commit_player_position(id, 13.25, 15.75).await;
        sqlx::raw_sql("DROP TRIGGER test_position_write_failure ON h5.characters; DROP FUNCTION h5.test_position_write_failure();")
            .execute(&restarted.pool).await?;
        anyhow::ensure!(rejected_position.is_err());
        repository
            .commit_fault
            .store(2, std::sync::atomic::Ordering::SeqCst);
        anyhow::ensure!(state
            .commit_player_position(id, 13.25, 15.75)
            .await
            .is_err());
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone())
                && *state.db.read().await == snapshot
                && repository.canonical_cache.lock().await.as_ref() == Some(&snapshot),
            "A rejected position update changed durable state or either cache"
        );
        let memory_reader = state.db.read().await;
        let moving_state = state.clone();
        let cancelled_movement =
            tokio::spawn(
                async move { moving_state.commit_player_position(id, 99.25, 99.75).await },
            );
        tokio::time::timeout(Duration::from_secs(5), async {
            loop {
                let staged: bool = sqlx::query_scalar("SELECT EXISTS (SELECT 1 FROM pg_locks WHERE relation='h5.characters'::regclass AND mode='RowExclusiveLock' AND granted AND pid<>pg_backend_pid())")
                    .fetch_one(&restarted.pool).await?;
                if staged {
                    break Ok::<_, anyhow::Error>(());
                }
                tokio::task::yield_now().await;
            }
        })
        .await??;
        anyhow::ensure!(*memory_reader == snapshot);
        cancelled_movement.abort();
        anyhow::ensure!(cancelled_movement.await.unwrap_err().is_cancelled());
        drop(memory_reader);
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone())
                && *state.db.read().await == snapshot
                && repository.canonical_cache.lock().await.as_ref() == Some(&snapshot),
            "Cancelling a staged position update changed durable state or either cache"
        );
        repository
            .commit_fault
            .store(1, std::sync::atomic::Ordering::SeqCst);
        state.commit_player_position(id, 13.25, 15.75).await?;
        snapshot.characters.get_mut(&id).unwrap()["x"] = json!(13.25);
        snapshot.characters.get_mut(&id).unwrap()["y"] = json!(15.75);
        snapshot.revision += 1;
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone()) && *state.db.read().await == snapshot,
            "A reconciled position COMMIT was not published"
        );
        // An independent writer invalidates the repository baseline. The next
        // targeted update must reconcile all its fields before patching x/y.
        let (_, peer_snapshot) = restarted
            .mutate(
                |db| {
                    db.characters.get_mut(&id).unwrap()["externalPositionMarker"] = json!(true);
                    Ok(())
                },
                RuntimeDocuments::Configurations {
                    server: None,
                    sepay: None,
                },
            )
            .await?;
        snapshot = peer_snapshot;
        state.commit_player_position(id, 14.25, 16.75).await?;
        snapshot.characters.get_mut(&id).unwrap()["x"] = json!(14.25);
        snapshot.characters.get_mut(&id).unwrap()["y"] = json!(16.75);
        snapshot.revision += 1;
        anyhow::ensure!(
            restarted.load().await? == Some(snapshot.clone())
                && *state.db.read().await == snapshot
                && repository.canonical_cache.lock().await.as_ref() == Some(&snapshot),
            "A targeted position update lost an external revision or published stale unrelated state"
        );

        *state.db.write().await = snapshot.clone();
        let peer_state = crate::state::test_support::state();
        *peer_state.storage.write().await = Some(std::sync::Arc::new(restarted.clone()));
        *peer_state.db.write().await = snapshot.clone();
        let reader_repository = restarted.clone();
        let initial_revision = snapshot.revision;
        let consistent_reader = tokio::spawn(async move {
            for _ in 0..24 {
                let current = reader_repository.load().await?.unwrap();
                let wallet = current.characters[&id]["linhThach"]
                    .as_u64()
                    .unwrap_or_default();
                anyhow::ensure!(
                    wallet + initial_revision == current.revision,
                    "A reader mixed runtime metadata and character rows from different commits"
                );
                tokio::task::yield_now().await;
            }
            Ok::<_, anyhow::Error>(())
        });
        for _ in 0..6 {
            let (first, second) = tokio::join!(
                state.mutate_persisted(|db| {
                    let character = db.characters.get_mut(&id).unwrap();
                    character["linhThach"] =
                        json!(character["linhThach"].as_i64().unwrap_or(0) + 1);
                    Ok(())
                }),
                peer_state.mutate_persisted(|db| {
                    let character = db.characters.get_mut(&id).unwrap();
                    character["linhThach"] =
                        json!(character["linhThach"].as_i64().unwrap_or(0) + 1);
                    Ok(())
                })
            );
            first?;
            second?;
        }
        consistent_reader.await??;
        let concurrent = restarted.load().await?.unwrap();
        anyhow::ensure!(
            concurrent.characters[&id]["linhThach"] == 12,
            "Two independent application states lost committed wallet updates"
        );
        anyhow::ensure!(
            repository.store(&snapshot).await.is_err(),
            "A stale snapshot must fail instead of overwriting newer commits"
        );
        anyhow::ensure!(
            serde_json::to_value(restarted.load().await?)?
                == serde_json::to_value(Some(&concurrent))?,
            "A rejected stale writer changed PostgreSQL state"
        );

        // Block only the final metadata write, after the closure ran. Cancelling
        // the request must discard its draft and PostgreSQL must roll back too.
        *state.db.write().await = concurrent.clone();
        let mut blocker = restarted.pool.begin().await?;
        sqlx::query("SELECT singleton FROM runtime_meta WHERE singleton = 1 FOR UPDATE")
            .fetch_one(&mut *blocker)
            .await?;
        let cancelled_state = state.clone();
        let (changed, draft_changed) = tokio::sync::oneshot::channel();
        let cancelled = tokio::spawn(async move {
            cancelled_state
                .mutate_persisted(|db| {
                    db.characters.get_mut(&id).unwrap()["linhThach"] = json!(987654321);
                    let _ = changed.send(());
                    Ok(())
                })
                .await
        });
        tokio::time::timeout(Duration::from_secs(5), draft_changed).await??;
        cancelled.abort();
        anyhow::ensure!(cancelled.await.unwrap_err().is_cancelled());
        blocker.rollback().await?;
        anyhow::ensure!(
            serde_json::to_value(&*state.db.read().await)? == serde_json::to_value(&concurrent)?,
            "Cancelling a request published an uncommitted draft"
        );
        anyhow::ensure!(
            serde_json::to_value(restarted.load().await?)?
                == serde_json::to_value(Some(&concurrent))?,
            "Cancelling a request left partial PostgreSQL writes"
        );

        sqlx::raw_sql("CREATE FUNCTION h5.test_config_write_failure() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'injected config write failure'; END $$; CREATE TRIGGER test_config_write_failure BEFORE UPDATE ON h5.sepay_configuration FOR EACH ROW EXECUTE FUNCTION h5.test_config_write_failure();")
            .execute(&restarted.pool).await?;
        let mut changed_server = config.clone();
        changed_server.rates.tu_vi_kill_multiplier = 7.0;
        let mut changed_sepay = sepay.clone();
        changed_sepay.memo_prefix = "failed-transaction".into();
        let rejected_documents = state
            .mutate_persisted_with_documents(
                |db| {
                    db.tu_vi_rate = 7.0;
                    db.admin_history
                        .insert(0, json!({"action":"must-rollback"}));
                    Ok(())
                },
                Some(&changed_server),
                Some(&changed_sepay),
            )
            .await;
        sqlx::raw_sql("DROP TRIGGER test_config_write_failure ON h5.sepay_configuration; DROP FUNCTION h5.test_config_write_failure();")
            .execute(&restarted.pool).await?;
        anyhow::ensure!(rejected_documents.is_err());
        anyhow::ensure!(
            serde_json::to_value(restarted.load().await?)?
                == serde_json::to_value(Some(&concurrent))?
                && serde_json::to_value(&*state.db.read().await)?
                    == serde_json::to_value(&concurrent)?,
            "Failed document transaction changed runtime/audit state"
        );
        anyhow::ensure!(
            serde_json::to_value(restarted.load_server_config().await?.unwrap())?
                == serde_json::to_value(&config)?
                && serde_json::to_value(restarted.load_sepay_config().await?.unwrap())?
                    == serde_json::to_value(&sepay)?,
            "Failed document transaction left a partially updated configuration"
        );

        let initial_catalog = json!([{"id":"atomic-row","value":1}]);
        sqlx::query("INSERT INTO editable_catalogs (catalog_name, payload) VALUES ('atomic_test',$1) ON CONFLICT (catalog_name) DO UPDATE SET payload=EXCLUDED.payload")
            .bind(Json(&initial_catalog))
            .execute(&restarted.pool).await?;
        sqlx::raw_sql("CREATE FUNCTION h5.test_catalog_write_failure() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'injected catalog write failure'; END $$; CREATE TRIGGER test_catalog_write_failure BEFORE UPDATE ON h5.editable_catalogs FOR EACH ROW EXECUTE FUNCTION h5.test_catalog_write_failure();")
            .execute(&restarted.pool).await?;
        let changed_row = json!({"id":"atomic-row","value":2});
        let rejected_catalog = state
            .mutate_persisted_with_catalog_row(
                |db| {
                    db.admin_history
                        .insert(0, json!({"action":"catalog-must-rollback"}));
                    Ok(())
                },
                "atomic_test",
                "atomic-row",
                &changed_row,
            )
            .await;
        sqlx::raw_sql("DROP TRIGGER test_catalog_write_failure ON h5.editable_catalogs; DROP FUNCTION h5.test_catalog_write_failure();")
            .execute(&restarted.pool).await?;
        anyhow::ensure!(rejected_catalog.is_err());
        anyhow::ensure!(
            serde_json::to_value(restarted.load().await?)?
                == serde_json::to_value(Some(&concurrent))?
                && serde_json::to_value(&*state.db.read().await)?
                    == serde_json::to_value(&concurrent)?
                && restarted.load_catalog("atomic_test").await? == Some(initial_catalog),
            "Failed catalog transaction changed catalog or runtime/audit state"
        );

        state
            .mutate_persisted_with_catalog_row(
                |db| {
                    db.admin_history
                        .insert(0, json!({"action":"catalog-committed"}));
                    Ok(())
                },
                "atomic_test",
                "atomic-row",
                &changed_row,
            )
            .await?;
        let after_catalog = restarted.load().await?.unwrap();
        anyhow::ensure!(
            after_catalog.admin_history.first().unwrap()["action"] == "catalog-committed"
                && restarted.load_catalog("atomic_test").await? == Some(json!([changed_row]))
                && serde_json::to_value(&*state.db.read().await)?
                    == serde_json::to_value(&after_catalog)?,
            "Catalog and audit were not committed together"
        );

        state
            .mutate_persisted_with_documents(
                |db| {
                    db.tu_vi_rate = 7.0;
                    db.admin_history
                        .insert(0, json!({"action":"config-committed"}));
                    Ok(())
                },
                Some(&changed_server),
                Some(&changed_sepay),
            )
            .await?;
        let committed = restarted.load().await?.unwrap();
        anyhow::ensure!(
            committed.tu_vi_rate == 7.0
                && committed.admin_history.first().unwrap()["action"] == "config-committed"
                && serde_json::to_value(&*state.db.read().await)?
                    == serde_json::to_value(&committed)?
                && serde_json::to_value(restarted.load_server_config().await?.unwrap())?
                    == serde_json::to_value(&changed_server)?
                && serde_json::to_value(restarted.load_sepay_config().await?.unwrap())?
                    == serde_json::to_value(&changed_sepay)?,
            "Successful document transaction did not publish runtime and both configurations"
        );

        repository
            .commit_fault
            .store(1, std::sync::atomic::Ordering::SeqCst);
        state
            .mutate_persisted(|db| {
                db.characters.get_mut(&id).unwrap()["linhThach"] = json!(13);
                Ok(())
            })
            .await?;
        let confirmed_after_lost_reply = restarted.load().await?.unwrap();
        anyhow::ensure!(
            confirmed_after_lost_reply.characters[&id]["linhThach"] == 13
                && *state.db.read().await == confirmed_after_lost_reply
                && repository.canonical_cache.lock().await.as_ref()
                    == Some(&canonical_snapshot(&confirmed_after_lost_reply)),
            "A committed transaction with a lost acknowledgement was not published"
        );
        repository
            .commit_fault
            .store(2, std::sync::atomic::Ordering::SeqCst);
        anyhow::ensure!(state
            .mutate_persisted(|db| {
                db.characters.get_mut(&id).unwrap()["linhThach"] = json!(14);
                Ok(())
            })
            .await
            .is_err());
        anyhow::ensure!(
            restarted.load().await? == Some(confirmed_after_lost_reply.clone())
                && *state.db.read().await == confirmed_after_lost_reply
                && repository.canonical_cache.lock().await.as_ref()
                    == Some(&canonical_snapshot(&confirmed_after_lost_reply)),
            "A reconciled SQL rollback published an uncommitted candidate"
        );

        sqlx::raw_sql("CREATE FUNCTION h5.test_commit_delay() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN PERFORM pg_sleep(0.4); RETURN NEW; END $$; CREATE CONSTRAINT TRIGGER test_commit_delay AFTER INSERT ON h5.runtime_commit_receipts DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION h5.test_commit_delay();")
            .execute(&restarted.pool).await?;
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut packets) = tokio::sync::mpsc::unbounded_channel();
        let player = crate::state::test_support::player(id, tx);
        let hp = player.hp;
        room.write().await.players.insert("test".into(), player);
        repository
            .commit_started
            .store(false, std::sync::atomic::Ordering::SeqCst);
        repository
            .commit_fault
            .store(3, std::sync::atomic::Ordering::SeqCst);
        let committing_state = state.clone();
        let committing_room = room.clone();
        let committing = tokio::spawn(async move {
            let mut room = committing_room.write().await;
            crate::ws::commit_room_change(&committing_state, &mut room, |db, next| {
                db.characters.get_mut(&id).unwrap()["linhThach"] = json!(14);
                let player = next.players.get_mut("test").unwrap();
                player.hp -= 1;
                crate::ws::send_room_msg(&player.tx, "committed-cancellation", json!({}));
                Ok(())
            })
            .await
        });
        tokio::time::timeout(Duration::from_secs(5), async {
            while !repository
                .commit_started
                .load(std::sync::atomic::Ordering::SeqCst)
            {
                tokio::task::yield_now().await;
            }
        })
        .await?;
        anyhow::ensure!(
            !committing.is_finished(),
            "Delayed COMMIT did not remain in flight"
        );
        committing.abort();
        committing
            .await
            .context("The final commit/publication boundary was cancelled")??;
        repository
            .commit_started
            .store(false, std::sync::atomic::Ordering::SeqCst);
        repository
            .commit_fault
            .store(3, std::sync::atomic::Ordering::SeqCst);
        let moving_state = state.clone();
        let moving_room = room.clone();
        let committing_position = tokio::spawn(async move {
            let mut room = moving_room.write().await;
            moving_state.commit_player_position(id, 21.5, 22.5).await?;
            let player = room.players.get_mut("test").unwrap();
            player.x = 21.5;
            player.y = 22.5;
            Ok::<_, anyhow::Error>(())
        });
        tokio::time::timeout(Duration::from_secs(5), async {
            while !repository
                .commit_started
                .load(std::sync::atomic::Ordering::SeqCst)
            {
                tokio::task::yield_now().await;
            }
        })
        .await?;
        anyhow::ensure!(!committing_position.is_finished());
        committing_position.abort();
        committing_position
            .await
            .context("The position commit/publication boundary was cancelled")??;
        sqlx::raw_sql("DROP TRIGGER test_commit_delay ON h5.runtime_commit_receipts; DROP FUNCTION h5.test_commit_delay();")
            .execute(&restarted.pool).await?;
        let committed = restarted.load().await?.unwrap();
        anyhow::ensure!(
            committed.characters[&id]["linhThach"] == 14
                && *state.db.read().await == committed
                && room.read().await.players["test"].hp == hp - 1
                && committed.characters[&id]["x"] == 21.5
                && committed.characters[&id]["y"] == 22.5
                && room.read().await.players["test"].x == 21.5
                && room.read().await.players["test"].y == 22.5,
            "Cancellation during COMMIT separated durable reward and room publication"
        );
        let published: Value = serde_json::from_str(&packets.try_recv()?)?;
        anyhow::ensure!(published["type"] == "committed-cancellation");

        let secondary_id = state.db.read().await.next_account_id;
        state
            .mutate_persisted(|db| {
                let mut account = db.accounts.values().next().unwrap().clone();
                account.id = secondary_id;
                account.username = format!("delta-account-{secondary_id}");
                account.token = format!("delta-token-{secondary_id}");
                account.gamota_user_id = None;
                account.gamota_real = false;
                db.accounts.insert(account.username.clone(), account);
                db.next_account_id += 1;
                db.characters.insert(
                    secondary_id,
                    json!({"name":"Delta Secondary","map":"vanKhe","linhThach":0}),
                );
                db.giftcodes.insert(
                    "DELTA_TEST".into(),
                    GiftcodeRecord {
                        code: "DELTA_TEST".into(),
                        linh_thach: 1,
                        ngoc: 0,
                        max_uses: 1,
                        items: vec![],
                        used_by: vec![],
                    },
                );
                db.orders.insert(
                    "delta-order".into(),
                    SepayOrder {
                        code: "delta-order".into(),
                        account_id: secondary_id,
                        character_name: "Delta Secondary".into(),
                        pkg: "test".into(),
                        amount: 1,
                        phieu: 1,
                        bonus_phieu: 0,
                        status: "pending".into(),
                        delivered: false,
                        bank: "TEST".into(),
                        account: "0".into(),
                        memo: "delta".into(),
                        expires_at: 2,
                        created_at: 1,
                        sub_account: String::new(),
                        topup_multiplier: None,
                        first_topup_multiplier: None,
                        delivery_source: String::new(),
                        transaction_id: String::new(),
                        reference_code: String::new(),
                        delivered_at: 0,
                        first_bonus_applied: false,
                    },
                );
                db.market_listings
                    .push(json!({"id":"delta-listing","sellerId":secondary_id}));
                db.market_sales.push(json!({"id":"delta-sale"}));
                db.shop_stock
                    .insert("delta-stock".into(), json!({"sold":1}));
                db.liveops_state.insert(
                    "test:delta-liveops".into(),
                    json!({"settled":true,"rows":[]}),
                );
                db.guilds
                    .push(json!({"id":"delta-guild","name":"Delta Guild"}));
                db.sepay_transactions
                    .insert("delta-receipt".into(), json!({"at":1}));
                db.admin_history.insert(0, json!({"action":"delta-added"}));
                db.admin_history.truncate(2);
                Ok(())
            })
            .await?;
        anyhow::ensure!(
            restarted.load().await? == Some(canonical_snapshot(&*state.db.read().await)),
            "Targeted inserts did not round-trip every runtime domain"
        );
        let account_xmin: String =
            sqlx::query_scalar("SELECT xmin::text FROM accounts WHERE id=$1")
                .bind(to_i64(id, "account id")?)
                .fetch_one(&restarted.pool)
                .await?;
        let secondary_xmin: String =
            sqlx::query_scalar("SELECT xmin::text FROM characters WHERE account_id=$1")
                .bind(to_i64(secondary_id, "account id")?)
                .fetch_one(&restarted.pool)
                .await?;
        sqlx::raw_sql("CREATE FUNCTION h5.test_unchanged_account_write() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'unchanged account was rewritten'; END $$; CREATE TRIGGER test_unchanged_account_write BEFORE INSERT OR UPDATE OR DELETE ON h5.accounts FOR EACH ROW EXECUTE FUNCTION h5.test_unchanged_account_write();")
            .execute(&restarted.pool).await?;
        // Deliberately corrupt only the public memory cache: it is not a
        // substitute for the repository's revision-validated canonical state.
        state.db.write().await.characters.get_mut(&id).unwrap()["uncommittedGhost"] = json!(true);
        state
            .mutate_persisted(|db| {
                let character = db.characters.get_mut(&id).unwrap();
                anyhow::ensure!(character.get("uncommittedGhost").is_none());
                character["linhThach"] = json!(15);
                Ok(())
            })
            .await?;
        sqlx::raw_sql("DROP TRIGGER test_unchanged_account_write ON h5.accounts; DROP FUNCTION h5.test_unchanged_account_write();")
            .execute(&restarted.pool).await?;
        anyhow::ensure!(
            account_xmin
                == sqlx::query_scalar::<_, String>("SELECT xmin::text FROM accounts WHERE id=$1")
                    .bind(to_i64(id, "account id")?)
                    .fetch_one(&restarted.pool)
                    .await?
                && secondary_xmin
                    == sqlx::query_scalar::<_, String>(
                        "SELECT xmin::text FROM characters WHERE account_id=$1"
                    )
                    .bind(to_i64(secondary_id, "account id")?)
                    .fetch_one(&restarted.pool)
                    .await?,
            "A wallet mutation rewrote an unrelated account or character row"
        );
        state
            .mutate_persisted(|db| {
                db.characters.remove(&secondary_id);
                db.accounts.retain(|_, account| account.id != secondary_id);
                db.orders.remove("delta-order");
                db.giftcodes.remove("DELTA_TEST");
                db.market_listings
                    .retain(|listing| listing["id"] != "delta-listing");
                db.market_sales.retain(|sale| sale["id"] != "delta-sale");
                db.shop_stock.remove("delta-stock");
                db.liveops_state.remove("test:delta-liveops");
                db.guilds.retain(|guild| guild["id"] != "delta-guild");
                db.sepay_transactions.remove("delta-receipt");
                db.admin_history.remove(0);
                Ok(())
            })
            .await?;
        let committed = restarted.load().await?.unwrap();
        anyhow::ensure!(
            committed == canonical_snapshot(&*state.db.read().await),
            "Targeted deletions did not round-trip runtime domains or audit order"
        );

        let first_fence = repository
            .claim_authority("integration-first-authority")
            .await?;
        let first_epoch = first_fence.epoch;
        let old_authority = repository.with_authority_fence(first_fence);
        old_authority.check_ready().await?;
        let next_fence = repository
            .claim_authority("integration-next-authority")
            .await?;
        anyhow::ensure!(next_fence.epoch > first_epoch);
        anyhow::ensure!(old_authority.check_ready().await.is_err());
        anyhow::ensure!(old_authority.store(&committed).await.is_err());
        anyhow::ensure!(old_authority
            .store_server_config(&changed_server)
            .await
            .is_err());
        anyhow::ensure!(old_authority
            .store_sepay_config(&changed_sepay)
            .await
            .is_err());
        anyhow::ensure!(old_authority
            .save_catalog_row(
                "atomic_test",
                "atomic-row",
                &json!({"id":"atomic-row","value":99})
            )
            .await
            .is_err());
        let fenced_state = crate::state::test_support::state();
        *fenced_state.storage.write().await = Some(std::sync::Arc::new(old_authority));
        *fenced_state.db.write().await = committed.clone();
        anyhow::ensure!(fenced_state
            .mutate_persisted(|db| {
                db.characters.get_mut(&id).unwrap()["linhThach"] = json!(999);
                Ok(())
            })
            .await
            .is_err());
        let current_authority = repository.with_authority_fence(next_fence);
        current_authority.check_ready().await?;
        let revoked_clone = current_authority.clone();
        current_authority.revoke_authority();
        anyhow::ensure!(revoked_clone.check_ready().await.is_err());
        anyhow::ensure!(revoked_clone
            .store_server_config(&changed_server)
            .await
            .is_err());
        anyhow::ensure!(
            restarted.load().await? == Some(committed.clone()),
            "A stale or revoked authority changed runtime state"
        );

        let final_repository = PgRepository::connect(&database_url).await?;
        anyhow::ensure!(
            serde_json::to_value(final_repository.load().await?)?
                == serde_json::to_value(Some(&committed))?,
            "Restart lost committed concurrent mutations"
        );

        let mut bootstrap_connection = PgConnection::connect(&database_url).await?;
        anyhow::ensure!(
            PgRepository::bootstrap_on_connection(&mut bootstrap_connection)
                .await
                .is_err(),
            "A session without the lifetime lock performed database bootstrap"
        );
        anyhow::ensure!(
            PgRepository::claim_authority_on_connection(
                &mut bootstrap_connection,
                "integration-unauthorized-claim"
            )
            .await
            .is_err(),
            "A session without the lifetime lock advanced the authority epoch"
        );
        let locked: bool = sqlx::query_scalar("SELECT pg_try_advisory_lock(81237105521002)")
            .fetch_one(&mut bootstrap_connection)
            .await?;
        anyhow::ensure!(locked);
        for missing_table in [false, true] {
            let mut transaction = bootstrap_connection.begin().await?;
            if missing_table {
                sqlx::query("ALTER TABLE h5.runtime_meta RENAME TO test_missing_runtime_meta")
                    .execute(&mut *transaction)
                    .await?;
            } else {
                sqlx::query("DELETE FROM h5.runtime_meta WHERE singleton=1")
                    .execute(&mut *transaction)
                    .await?;
            }
            let failure = PgRepository::bootstrap_on_connection(&mut transaction).await;
            transaction.rollback().await?;
            let error = failure.expect_err("Bootstrap recreated lost populated runtime metadata");
            anyhow::ensure!(
                format!("{error:#}").contains("refusing to reset database state"),
                "Bootstrap rejected missing metadata for an unrelated reason: {error:#}"
            );
            anyhow::ensure!(
                final_repository.load().await? == Some(committed.clone()),
                "The metadata-loss regression changed committed runtime state"
            );
        }
        let mut transaction = bootstrap_connection.begin().await?;
        sqlx::query("ALTER SCHEMA h5 RENAME TO test_h5_metadata_guard_saved")
            .execute(&mut *transaction)
            .await?;
        let public_accounts: Option<String> =
            sqlx::query_scalar("SELECT to_regclass('public.accounts')::text")
                .fetch_one(&mut *transaction)
                .await?;
        if public_accounts.is_some() {
            sqlx::query("ALTER TABLE public.accounts RENAME TO test_public_accounts_saved")
                .execute(&mut *transaction)
                .await?;
        }
        sqlx::raw_sql("CREATE TABLE public.accounts (id BIGINT PRIMARY KEY); INSERT INTO public.accounts VALUES (1);")
            .execute(&mut *transaction).await?;
        let failure = PgRepository::bootstrap_on_connection(&mut transaction).await;
        transaction.rollback().await?;
        let error = failure
            .expect_err("Bootstrap ignored populated legacy H5 public data without metadata");
        anyhow::ensure!(
            format!("{error:#}").contains("H5 public.runtime_meta is missing"),
            "Bootstrap rejected legacy metadata loss for an unrelated reason: {error:#}"
        );
        bootstrap_connection.close().await?;
        anyhow::ensure!(
            final_repository.load().await? == Some(committed.clone()),
            "Metadata-loss regression did not restore the database"
        );
        anyhow::ensure!(
            final_repository.resolve_commit(&unresolved_receipt).await?,
            "Background cleanup removed an unresolved receipt during later commits or cancellations"
        );
        repository.pool.close().await;
        let response = crate::routes::auth::readyz_handler(axum::extract::State(state)).await;
        anyhow::ensure!(
            response.status() == axum::http::StatusCode::SERVICE_UNAVAILABLE,
            "Readiness must fail when the PostgreSQL pool is closed"
        );
        Ok(())
    }
}
