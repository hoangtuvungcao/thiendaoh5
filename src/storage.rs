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
use sqlx::{postgres::PgPoolOptions, types::Json, PgConnection, PgPool, Row};
use std::{collections::HashMap, time::Duration};

#[derive(Clone)]
pub struct PgRepository {
    pool: PgPool,
    #[cfg(test)]
    commit_fault: std::sync::Arc<std::sync::atomic::AtomicU8>,
    #[cfg(test)]
    commit_started: std::sync::Arc<std::sync::atomic::AtomicBool>,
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
    pub async fn connect(database_url: &str) -> Result<Self> {
        let repository = Self::connect_existing(database_url).await?;
        let mut transaction = repository.pool.begin().await?;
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
        Ok(repository)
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
        Ok(Self {
            pool,
            #[cfg(test)]
            commit_fault: Default::default(),
            #[cfg(test)]
            commit_started: Default::default(),
        })
    }

    pub async fn check_ready(&self) -> Result<()> {
        tokio::time::timeout(Duration::from_secs(2), async {
            sqlx::query_scalar::<_, i32>("SELECT 1")
                .fetch_one(&self.pool)
                .await
        })
        .await
        .context("PostgreSQL readiness check timed out")??;
        Ok(())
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
                "SELECT EXISTS(SELECT 1 FROM accounts) OR EXISTS(SELECT 1 FROM characters) OR EXISTS(SELECT 1 FROM giftcodes) OR EXISTS(SELECT 1 FROM sepay_orders) OR EXISTS(SELECT 1 FROM sepay_transactions) OR EXISTS(SELECT 1 FROM market_listings) OR EXISTS(SELECT 1 FROM market_sales) OR EXISTS(SELECT 1 FROM shop_stock) OR EXISTS(SELECT 1 FROM guilds) OR EXISTS(SELECT 1 FROM admin_history)",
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

        for row in sqlx::query("SELECT id, username, password_hash, session_token, banned, ban_reason, created_at FROM accounts")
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
        sqlx::query("INSERT INTO server_configuration (singleton, payload) VALUES (1,$1) ON CONFLICT (singleton) DO UPDATE SET payload=EXCLUDED.payload, updated_at=now()")
            .bind(Json(config.clone()))
            .execute(&self.pool)
            .await?;
        Ok(())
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
        sqlx::query("INSERT INTO sepay_configuration (singleton, payload) VALUES (1,$1) ON CONFLICT (singleton) DO UPDATE SET payload=EXCLUDED.payload, updated_at=now()")
            .bind(Json(config.clone()))
            .execute(&self.pool)
            .await?;
        Ok(())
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
        let mut tx = self.pool.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *tx)
            .await?;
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
        let mut tx = self.pool.begin().await?;
        let revision = self.store_in_transaction(&mut tx, db).await?;
        Self::store_documents_in_transaction(
            &mut tx,
            RuntimeDocuments::Configurations { server, sepay },
        )
        .await?;
        self.commit_runtime(tx).await?;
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
        let mut tx = self.pool.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *tx)
            .await?;
        let mut draft = Self::load_from_connection(&mut tx)
            .await?
            .context("PostgreSQL runtime metadata is missing")?;
        let before = draft.clone();
        let result = change(&mut draft)?;
        // Room ticks also include intervals with no persistent change. Keep
        // those reads authoritative without rewriting every runtime table.
        let revision = if draft == before {
            draft.revision
        } else {
            self.store_in_transaction(&mut tx, &draft).await?
        };
        let has_documents = match &documents {
            RuntimeDocuments::Configurations { server, sepay } => {
                server.is_some() || sepay.is_some()
            }
            RuntimeDocuments::CatalogRow { .. } => true,
        };
        Self::store_documents_in_transaction(&mut tx, documents).await?;
        if draft == before && !has_documents {
            // No SQL changes exist to acknowledge. Dropping/rolling back a read
            // cannot lose a durable action, and needs no persistent receipt.
            let _ = tx.rollback().await;
        } else {
            self.commit_runtime(tx).await?;
        }
        draft.revision = revision;
        Ok((result, draft))
    }

    async fn commit_runtime(&self, mut tx: sqlx::Transaction<'_, sqlx::Postgres>) -> Result<()> {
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

        // The caller resumes synchronously through its memory/room publication.
        // Cleanup is independent: a failed cleanup only leaves a tiny receipt.
        let pool = self.pool.clone();
        let commit_id = commit_id.to_owned();
        tokio::spawn(async move {
            if let Err(error) =
                sqlx::query("DELETE FROM runtime_commit_receipts WHERE commit_id=$1")
                    .bind(commit_id)
                    .execute(&pool)
                    .await
            {
                tracing::warn!(%error, "Could not remove confirmed PostgreSQL commit receipt");
            }
        });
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

    async fn store_in_transaction(
        &self,
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
        db: &PersistentDb,
    ) -> Result<u64> {
        validate_snapshot(db)?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut **tx)
            .await?;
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

        // Foreign keys require children to be removed before accounts.
        for table in [
            "characters",
            "sepay_orders",
            "market_listings",
            "market_sales",
            "shop_stock",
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

        sqlx::query("INSERT INTO runtime_meta (singleton, next_account_id, tu_vi_rate, full_realm_opening, revision) VALUES (1, $1, $2, $3, $4) ON CONFLICT (singleton) DO UPDATE SET next_account_id=EXCLUDED.next_account_id, tu_vi_rate=EXCLUDED.tu_vi_rate, full_realm_opening=EXCLUDED.full_realm_opening, revision=EXCLUDED.revision")
            .bind(to_i64(db.next_account_id, "next_account_id")?)
            .bind(db.tu_vi_rate)
            .bind(db.full_realm_opening)
            .bind(to_i64(revision, "runtime revision")?)
            .execute(&mut **tx).await?;

        for account in db.accounts.values() {
            sqlx::query("INSERT INTO accounts (id, username, password_hash, session_token, banned, ban_reason, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7)")
                .bind(to_i64(account.id, "account id")?)
                .bind(&account.username).bind(&account.password).bind(&account.token)
                .bind(account.banned).bind(&account.ban_reason).bind(account.created_at)
                .execute(&mut **tx).await?;
        }

        for (&account_id, character) in &db.characters {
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
                .bind(map_id).bind(Json(character.clone()))
                .execute(&mut **tx).await?;
        }

        for gift in db.giftcodes.values() {
            sqlx::query("INSERT INTO giftcodes (code, linh_thach, ngoc, max_uses, items, used_by) VALUES ($1,$2,$3,$4,$5,$6)")
                .bind(&gift.code).bind(gift.linh_thach).bind(gift.ngoc).bind(gift.max_uses)
                .bind(Json(gift.items.clone())).bind(Json(gift.used_by.clone()))
                .execute(&mut **tx).await?;
        }

        for order in db.orders.values() {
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
            sqlx::query("INSERT INTO sepay_transactions (provider_id, receipt, received_at) VALUES ($1,$2,$3)")
                .bind(provider_id).bind(Json(receipt.clone()))
                .bind(receipt.get("at").and_then(Value::as_i64).unwrap_or_default())
                .execute(&mut **tx).await?;
        }

        for (position, listing) in db.market_listings.iter().enumerate() {
            let id = required_string(listing, "id", "market listing")?;
            sqlx::query("INSERT INTO market_listings (listing_id, position, seller_account_id, payload) VALUES ($1,$2,$3,$4)")
                .bind(id)
                .bind(i64::try_from(position).context("market listing position overflow")?)
                .bind(listing.get("sellerId").and_then(Value::as_u64).map(|id| to_i64(id, "seller account_id")).transpose()?)
                .bind(Json(listing.clone()))
                .execute(&mut **tx).await?;
        }

        for (position, sale) in db.market_sales.iter().enumerate() {
            sqlx::query("INSERT INTO market_sales (position, payload) VALUES ($1,$2)")
                .bind(i64::try_from(position).context("market sale position overflow")?)
                .bind(Json(sale.clone()))
                .execute(&mut **tx)
                .await?;
        }

        for (key, stock) in &db.shop_stock {
            sqlx::query("INSERT INTO shop_stock (stock_key, payload) VALUES ($1,$2)")
                .bind(key)
                .bind(Json(stock.clone()))
                .execute(&mut **tx)
                .await?;
        }

        for guild in &db.guilds {
            let id = required_string(guild, "id", "guild")?;
            let name = required_string(guild, "name", "guild")?;
            sqlx::query("INSERT INTO guilds (guild_id, name, name_normalized, payload) VALUES ($1,$2,$3,$4)")
                .bind(id).bind(name).bind(name.to_lowercase()).bind(Json(guild.clone()))
                .execute(&mut **tx).await?;
        }

        // Admin events are stored newest-first in memory and returned that way.
        for event in db.admin_history.iter().rev() {
            sqlx::query("INSERT INTO admin_history (event) VALUES ($1)")
                .bind(Json(event.clone()))
                .execute(&mut **tx)
                .await?;
        }

        Ok(revision)
    }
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
            },
        );
        snapshot
            .characters
            .insert(id, json!({"name":format!("SQL Test {id}"),"map":"vanKhe"}));
        snapshot.revision = repository.store(&snapshot).await?;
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
                && *state.db.read().await == confirmed_after_lost_reply,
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
                && *state.db.read().await == confirmed_after_lost_reply,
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
        sqlx::raw_sql("DROP TRIGGER test_commit_delay ON h5.runtime_commit_receipts; DROP FUNCTION h5.test_commit_delay();")
            .execute(&restarted.pool).await?;
        let committed = restarted.load().await?.unwrap();
        anyhow::ensure!(
            committed.characters[&id]["linhThach"] == 14
                && *state.db.read().await == committed
                && room.read().await.players["test"].hp == hp - 1,
            "Cancellation during COMMIT separated durable reward and room publication"
        );
        let published: Value = serde_json::from_str(&packets.try_recv()?)?;
        anyhow::ensure!(published["type"] == "committed-cancellation");

        let final_repository = PgRepository::connect(&database_url).await?;
        anyhow::ensure!(
            serde_json::to_value(final_repository.load().await?)?
                == serde_json::to_value(Some(&committed))?,
            "Restart lost committed concurrent mutations"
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
