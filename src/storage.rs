//! PostgreSQL persistence adapter for mutable game state.
//!
//! The current game rules still mutate an in-memory `PersistentDb`. This
//! adapter commits a consistent snapshot in one SQL transaction and reloads
//! it at startup. It is an intermediate bridge: it does not yet provide
//! row-level, multi-instance transactions for every game operation.

use crate::{
    config::ServerConfig,
    state::{AccountRecord, GiftcodeRecord, PersistentDb, SepayOrder},
};
use anyhow::{anyhow, bail, Context, Result};
use serde_json::Value;
use sha2::{Digest, Sha256};
use sqlx::{postgres::PgPoolOptions, types::Json, PgPool, Row};
use std::{
    fs::OpenOptions,
    io::Write,
    path::{Path, PathBuf},
    time::Duration,
};

#[derive(Clone)]
pub struct PgRepository {
    pool: PgPool,
}

impl PgRepository {
    pub async fn connect(database_url: &str) -> Result<Self> {
        let repository = Self::connect_existing(database_url).await?;
        sqlx::migrate!("./migrations")
            .run(&repository.pool)
            .await
            .context("Could not apply PostgreSQL migrations")?;
        Ok(repository)
    }

    pub async fn connect_existing(database_url: &str) -> Result<Self> {
        let pool = PgPoolOptions::new()
            .max_connections(12)
            .acquire_timeout(Duration::from_secs(10))
            .connect(database_url)
            .await
            .context("Could not connect to PostgreSQL")?;
        Ok(Self { pool })
    }

    /// Returns `None` only for a completely empty, newly-migrated database.
    pub async fn load(&self) -> Result<Option<PersistentDb>> {
        let meta = sqlx::query(
            "SELECT next_account_id, tu_vi_rate, full_realm_opening FROM runtime_meta WHERE singleton = 1",
        )
        .fetch_optional(&self.pool)
        .await?;

        let Some(meta) = meta else {
            let populated: bool = sqlx::query_scalar(
                "SELECT EXISTS(SELECT 1 FROM accounts) OR EXISTS(SELECT 1 FROM characters) OR EXISTS(SELECT 1 FROM giftcodes) OR EXISTS(SELECT 1 FROM sepay_orders) OR EXISTS(SELECT 1 FROM sepay_transactions) OR EXISTS(SELECT 1 FROM market_listings) OR EXISTS(SELECT 1 FROM market_sales) OR EXISTS(SELECT 1 FROM shop_stock) OR EXISTS(SELECT 1 FROM guilds) OR EXISTS(SELECT 1 FROM admin_history)",
            )
            .fetch_one(&self.pool)
            .await?;
            if populated {
                bail!("PostgreSQL contains runtime rows but runtime_meta is missing; refusing to guess database state");
            }
            return Ok(None);
        };

        let mut db = PersistentDb {
            next_account_id: to_u64(
                meta.try_get::<i64, _>("next_account_id")?,
                "next_account_id",
            )?,
            tu_vi_rate: meta.try_get("tu_vi_rate")?,
            full_realm_opening: meta.try_get("full_realm_opening")?,
            ..PersistentDb::default()
        };

        for row in sqlx::query("SELECT id, username, password_hash, session_token, banned, ban_reason, created_at FROM accounts")
            .fetch_all(&self.pool).await?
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
            .fetch_all(&self.pool)
            .await?
        {
            let id = to_u64(row.try_get::<i64, _>("account_id")?, "character account_id")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.characters.insert(id, payload);
        }

        for row in
            sqlx::query("SELECT code, linh_thach, ngoc, max_uses, items, used_by FROM giftcodes")
                .fetch_all(&self.pool)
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
            .fetch_all(&self.pool).await?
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
            .fetch_all(&self.pool)
            .await?
        {
            let id: String = row.try_get("provider_id")?;
            let Json(receipt): Json<Value> = row.try_get("receipt")?;
            db.sepay_transactions.insert(id, receipt);
        }

        for row in sqlx::query("SELECT listing_id, payload FROM market_listings ORDER BY position")
            .fetch_all(&self.pool)
            .await?
        {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.market_listings.push(payload);
        }
        for row in sqlx::query("SELECT payload FROM market_sales ORDER BY position")
            .fetch_all(&self.pool)
            .await?
        {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.market_sales.push(payload);
        }
        for row in sqlx::query("SELECT stock_key, payload FROM shop_stock")
            .fetch_all(&self.pool)
            .await?
        {
            let key: String = row.try_get("stock_key")?;
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.shop_stock.insert(key, payload);
        }
        for row in sqlx::query("SELECT guild_id, payload FROM guilds ORDER BY guild_id")
            .fetch_all(&self.pool)
            .await?
        {
            let Json(payload): Json<Value> = row.try_get("payload")?;
            db.guilds.push(payload);
        }
        for row in sqlx::query("SELECT event FROM admin_history ORDER BY sequence DESC LIMIT 5000")
            .fetch_all(&self.pool)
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

    /// Imports a reviewed legacy snapshot only into an empty destination. The
    /// data and its source-hash receipt commit in one transaction.
    pub async fn import_empty_snapshot(
        &self,
        db: &PersistentDb,
        source_sha256: &str,
    ) -> Result<bool> {
        validate_snapshot(db)?;
        if source_sha256.len() != 64 || !source_sha256.bytes().all(|c| c.is_ascii_hexdigit()) {
            bail!("Invalid legacy source SHA-256");
        }

        let mut tx = self.pool.begin().await?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut *tx)
            .await?;
        let already_imported: bool = sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM runtime_imports WHERE source_sha256 = $1)",
        )
        .bind(source_sha256)
        .fetch_one(&mut *tx)
        .await?;
        if already_imported {
            tx.commit().await?;
            return Ok(false);
        }

        let populated: bool = sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM runtime_meta) OR EXISTS(SELECT 1 FROM accounts) OR EXISTS(SELECT 1 FROM characters) OR EXISTS(SELECT 1 FROM giftcodes) OR EXISTS(SELECT 1 FROM sepay_orders) OR EXISTS(SELECT 1 FROM sepay_transactions) OR EXISTS(SELECT 1 FROM market_listings) OR EXISTS(SELECT 1 FROM market_sales) OR EXISTS(SELECT 1 FROM shop_stock) OR EXISTS(SELECT 1 FROM guilds) OR EXISTS(SELECT 1 FROM admin_history)",
        )
        .fetch_one(&mut *tx)
        .await?;
        if populated {
            bail!("Refusing legacy import: destination PostgreSQL already contains runtime data and has no matching import receipt");
        }

        self.store_in_transaction(&mut tx, db).await?;
        sqlx::query("INSERT INTO runtime_imports (source_sha256, account_count, character_count) VALUES ($1,$2,$3)")
            .bind(source_sha256)
            .bind(i64::try_from(db.accounts.len()).context("account count overflow")?)
            .bind(i64::try_from(db.characters.len()).context("character count overflow")?)
            .execute(&mut *tx)
            .await?;
        tx.commit()
            .await
            .context("Could not atomically commit legacy import")?;
        Ok(true)
    }

    pub async fn runtime_schema_present(&self) -> Result<bool> {
        sqlx::query_scalar("SELECT to_regclass('public.runtime_meta') IS NOT NULL")
            .fetch_one(&self.pool)
            .await
            .map_err(Into::into)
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

    /// Replaces all mutable domains atomically. The transaction prevents readers
    /// from observing half a character/economy/payment snapshot.
    pub async fn store(&self, db: &PersistentDb) -> Result<()> {
        let mut tx = self.pool.begin().await?;
        self.store_in_transaction(&mut tx, db).await?;
        tx.commit()
            .await
            .context("Could not commit PostgreSQL runtime snapshot")
    }

    async fn store_in_transaction(
        &self,
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
        db: &PersistentDb,
    ) -> Result<()> {
        validate_snapshot(db)?;
        sqlx::query("SELECT pg_advisory_xact_lock(81237105521001)")
            .execute(&mut **tx)
            .await?;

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

        sqlx::query("INSERT INTO runtime_meta (singleton, next_account_id, tu_vi_rate, full_realm_opening) VALUES (1, $1, $2, $3) ON CONFLICT (singleton) DO UPDATE SET next_account_id=EXCLUDED.next_account_id, tu_vi_rate=EXCLUDED.tu_vi_rate, full_realm_opening=EXCLUDED.full_realm_opening")
            .bind(to_i64(db.next_account_id, "next_account_id")?)
            .bind(db.tu_vi_rate)
            .bind(db.full_realm_opening)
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

        Ok(())
    }
}

/// `thiendaoh5-server --import-runtime-json --source PATH [--dry-run]` is
/// read-only. Applying requires both `--apply` and a new `--backup PATH`.
pub async fn run_legacy_import_cli(args: &[String]) -> Result<()> {
    let mut source = None::<PathBuf>;
    let mut backup = None::<PathBuf>;
    let mut apply = false;
    let mut dry_run = false;
    let mut i = 0;
    while i < args.len() {
        match args[i].as_str() {
            "--source" => {
                i += 1;
                source = Some(PathBuf::from(
                    args.get(i).context("--source requires a path")?,
                ));
            }
            "--backup" => {
                i += 1;
                backup = Some(PathBuf::from(
                    args.get(i).context("--backup requires a path")?,
                ));
            }
            "--apply" => apply = true,
            "--dry-run" => dry_run = true,
            other => bail!("Unknown legacy import option {other:?}"),
        }
        i += 1;
    }
    if apply && dry_run {
        bail!("Choose either --dry-run or --apply, not both");
    }
    let source = source.context("Usage: thiendaoh5-server --import-runtime-json --source PATH [--dry-run | --apply --backup PATH]")?;
    if apply && backup.is_none() {
        bail!("--apply requires a new --backup PATH; the source file is never removed");
    }
    let database_url = std::env::var("DATABASE_URL")
        .context("DATABASE_URL is required for legacy import inspection")?;
    if database_url.trim().is_empty() {
        bail!("DATABASE_URL is empty");
    }

    let source_bytes = tokio::fs::read(&source)
        .await
        .with_context(|| format!("Could not read legacy source {}", source.display()))?;
    let mut snapshot: PersistentDb = serde_json::from_slice(&source_bytes)
        .context("Legacy JSON is invalid or incompatible with PersistentDb")?;
    validate_snapshot_with_legacy_passwords(&snapshot)
        .context("Legacy JSON failed integrity validation")?;
    let legacy_passwords = snapshot
        .accounts
        .values()
        .filter(|account| !account.password.starts_with("$argon2id$"))
        .count();
    let digest = hex::encode(Sha256::digest(&source_bytes));
    let report = serde_json::json!({
        "source_sha256": digest,
        "accounts": snapshot.accounts.len(),
        "legacy_passwords_to_hash": legacy_passwords,
        "characters": snapshot.characters.len(),
        "orders": snapshot.orders.len(),
        "giftcodes": snapshot.giftcodes.len(),
        "market_listings": snapshot.market_listings.len(),
        "market_sales": snapshot.market_sales.len(),
        "guilds": snapshot.guilds.len(),
        "sepay_transactions": snapshot.sepay_transactions.len(),
    });

    if !apply {
        let repository = PgRepository::connect_existing(&database_url).await?;
        let target = if repository.runtime_schema_present().await? {
            if repository.load().await?.is_some() {
                "occupied"
            } else {
                "empty"
            }
        } else {
            "schema-not-installed"
        };
        println!("{{\"mode\":\"dry-run\",\"target\":{target:?},\"snapshot\":{report}}}");
        return Ok(());
    }

    let backup_path = backup.expect("apply mode required a backup path");
    create_source_backup(&source, &backup_path, &source_bytes)?;
    for account in snapshot.accounts.values_mut() {
        if !account.password.starts_with("$argon2id$") {
            account.password = crate::password::hash_password(&account.password).await?;
        }
    }
    let repository = PgRepository::connect(&database_url).await?;
    let imported = repository.import_empty_snapshot(&snapshot, &digest).await?;
    println!(
        "{{\"mode\":\"apply\",\"imported\":{imported},\"backup_created\":true,\"snapshot\":{report}}}"
    );
    // Avoid accidentally keeping credential-bearing data around in a second
    // mutable value any longer than needed. The caller's source file is retained.
    snapshot.accounts.clear();
    Ok(())
}

fn create_source_backup(source: &Path, backup: &Path, bytes: &[u8]) -> Result<()> {
    let source_path = source.canonicalize()?;
    let parent = backup.parent().unwrap_or_else(|| Path::new("."));
    let parent = parent
        .canonicalize()
        .with_context(|| format!("Backup directory {} does not exist", parent.display()))?;
    let file_name = backup.file_name().context("Backup path must name a file")?;
    let backup_absolute = parent.join(file_name);
    if source_path == backup_absolute {
        bail!("Backup path must differ from the source file");
    }

    let mut options = OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600);
    }
    let mut output = options.open(&backup_absolute).with_context(|| {
        format!(
            "Could not create backup {} without overwriting",
            backup_absolute.display()
        )
    })?;
    output.write_all(bytes)?;
    output.sync_all()?;
    Ok(())
}

fn required_string<'a>(value: &'a Value, key: &str, domain: &str) -> Result<&'a str> {
    value
        .get(key)
        .and_then(Value::as_str)
        .filter(|v| !v.is_empty())
        .ok_or_else(|| anyhow!("{domain} row has no valid {key}"))
}

fn validate_snapshot(db: &PersistentDb) -> Result<()> {
    validate_snapshot_inner(db, false)
}

fn validate_snapshot_with_legacy_passwords(db: &PersistentDb) -> Result<()> {
    validate_snapshot_inner(db, true)
}

fn validate_snapshot_inner(db: &PersistentDb, allow_legacy_passwords: bool) -> Result<()> {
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
        if !allow_legacy_passwords && !account.password.starts_with("$argon2id$") {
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

    /// Set only by scripts/test-postgres-import.sh, which starts a new
    /// ephemeral PostgreSQL container. Ordinary `cargo test` remains usable
    /// without a local PostgreSQL server.
    #[tokio::test]
    async fn postgres_import_is_atomic_and_idempotent() -> Result<()> {
        let Ok(database_url) = std::env::var("THIENDAOH5_TEST_DATABASE_URL") else {
            eprintln!("skipping PostgreSQL integration test; use make test-postgres-import");
            return Ok(());
        };

        let repository = PgRepository::connect_existing(&database_url).await?;
        let database_name: String = sqlx::query_scalar("SELECT current_database()")
            .fetch_one(&repository.pool)
            .await?;
        if database_name != "thiendaoh5_test" {
            bail!("Refusing PostgreSQL integration test against database {database_name:?}; database name must be exactly 'thiendaoh5_test'");
        }
        sqlx::migrate!("./migrations").run(&repository.pool).await?;
        if repository.load().await?.is_some() {
            bail!("PostgreSQL integration test requires a fresh, empty database");
        }
        let receipts: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM runtime_imports")
            .fetch_one(&repository.pool)
            .await?;
        if receipts != 0 {
            bail!("PostgreSQL integration test requires an empty import receipt table");
        }

        let mut snapshot = PersistentDb {
            next_account_id: 2,
            tu_vi_rate: 1.25,
            ..PersistentDb::default()
        };
        snapshot.accounts.insert(
            "integration-user".to_owned(),
            AccountRecord {
                id: 1,
                username: "integration-user".to_owned(),
                password: "$argon2id$v=19$integration-placeholder".to_owned(),
                token: "integration-session-token".to_owned(),
                banned: false,
                ban_reason: None,
                created_at: 1_700_000_000,
            },
        );
        snapshot
            .characters
            .insert(1, json!({"name":"Integration Character","map":"vanKhe"}));
        let source_hash = "a".repeat(64);

        // Force an error after runtime_meta and accounts have been inserted.
        // A correct transaction must roll all of those rows back and leave no
        // import receipt behind.
        sqlx::query(
            "CREATE FUNCTION test_fail_character_insert() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'intentional integration test failure'; END $$",
        )
        .execute(&repository.pool)
        .await?;
        sqlx::query(
            "CREATE TRIGGER test_fail_character_insert BEFORE INSERT ON characters FOR EACH ROW EXECUTE FUNCTION test_fail_character_insert()",
        )
        .execute(&repository.pool)
        .await?;
        let failed_import = repository
            .import_empty_snapshot(&snapshot, &source_hash)
            .await;
        sqlx::query("DROP TRIGGER test_fail_character_insert ON characters")
            .execute(&repository.pool)
            .await?;
        sqlx::query("DROP FUNCTION test_fail_character_insert()")
            .execute(&repository.pool)
            .await?;
        if failed_import.is_ok() {
            bail!("Injected PostgreSQL failure unexpectedly allowed import to commit");
        }
        let leftovers: (i64, i64, i64, i64) = sqlx::query_as(
            "SELECT (SELECT COUNT(*) FROM runtime_meta), (SELECT COUNT(*) FROM accounts), (SELECT COUNT(*) FROM characters), (SELECT COUNT(*) FROM runtime_imports)",
        )
        .fetch_one(&repository.pool)
        .await?;
        if leftovers != (0, 0, 0, 0) {
            bail!("Failed import left rows behind: {leftovers:?}");
        }

        if !repository
            .import_empty_snapshot(&snapshot, &source_hash)
            .await?
        {
            bail!("First import attempt after rollback was not applied");
        }
        let mut changed_retry = snapshot.clone();
        changed_retry.characters.insert(
            1,
            json!({"name":"Should Not Replace Imported Character","map":"vanKhe"}),
        );
        if repository
            .import_empty_snapshot(&changed_retry, &source_hash)
            .await?
        {
            bail!("Repeated source hash was not recognized as idempotent");
        }
        let loaded = repository
            .load()
            .await?
            .context("Successful import did not produce loadable runtime data")?;
        if loaded.characters.get(&1) != snapshot.characters.get(&1)
            || loaded.accounts.len() != 1
            || loaded.tu_vi_rate != snapshot.tu_vi_rate
        {
            bail!("Idempotent retry changed or corrupted the committed snapshot");
        }
        let receipt_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM runtime_imports")
            .fetch_one(&repository.pool)
            .await?;
        if receipt_count != 1 {
            bail!("Expected exactly one legacy import receipt, got {receipt_count}");
        }

        let unrelated_hash_snapshot = changed_retry;
        if repository
            .import_empty_snapshot(&unrelated_hash_snapshot, &"b".repeat(64))
            .await
            .is_ok()
        {
            bail!("Import into a populated database with a different source hash was accepted");
        }
        let loaded_after_rejected_import = repository
            .load()
            .await?
            .context("Rejected import unexpectedly removed committed runtime data")?;
        if loaded_after_rejected_import.characters.get(&1) != snapshot.characters.get(&1) {
            bail!("Rejected import altered the committed snapshot");
        }
        Ok(())
    }
}
