-- Mutable game state only. Immutable game catalogs remain versioned source data.
CREATE TABLE runtime_meta (
    singleton SMALLINT PRIMARY KEY CHECK (singleton = 1),
    next_account_id BIGINT NOT NULL CHECK (next_account_id > 0),
    tu_vi_rate DOUBLE PRECISION NOT NULL,
    full_realm_opening BOOLEAN NOT NULL
);

CREATE TABLE server_configuration (
    singleton SMALLINT PRIMARY KEY CHECK (singleton = 1),
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object'),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE accounts (
    id BIGINT PRIMARY KEY CHECK (id > 0),
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    session_token TEXT NOT NULL UNIQUE,
    banned BOOLEAN NOT NULL DEFAULT FALSE,
    ban_reason TEXT,
    created_at BIGINT NOT NULL
);

CREATE TABLE characters (
    account_id BIGINT PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
    name TEXT NOT NULL UNIQUE,
    name_normalized TEXT NOT NULL UNIQUE,
    realm BIGINT NOT NULL DEFAULT 0,
    layer BIGINT NOT NULL DEFAULT 1,
    map_id TEXT NOT NULL DEFAULT 'vanKhe',
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object'),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE giftcodes (
    code TEXT PRIMARY KEY,
    linh_thach BIGINT NOT NULL DEFAULT 0,
    ngoc BIGINT NOT NULL DEFAULT 0,
    max_uses BIGINT NOT NULL DEFAULT 99999,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    used_by JSONB NOT NULL DEFAULT '[]'::jsonb,
    CHECK (jsonb_typeof(items) = 'array'),
    CHECK (jsonb_typeof(used_by) = 'array')
);

CREATE TABLE sepay_orders (
    code TEXT PRIMARY KEY,
    account_id BIGINT NOT NULL REFERENCES accounts(id),
    character_name TEXT NOT NULL,
    package TEXT NOT NULL,
    amount BIGINT NOT NULL CHECK (amount > 0),
    phieu BIGINT NOT NULL,
    bonus_phieu BIGINT NOT NULL,
    status TEXT NOT NULL,
    delivered BOOLEAN NOT NULL DEFAULT FALSE,
    bank TEXT NOT NULL,
    bank_account TEXT NOT NULL,
    sub_account TEXT NOT NULL DEFAULT '',
    memo TEXT NOT NULL,
    expires_at BIGINT NOT NULL,
    created_at BIGINT NOT NULL,
    topup_multiplier DOUBLE PRECISION,
    first_topup_multiplier DOUBLE PRECISION,
    delivery_source TEXT NOT NULL DEFAULT '',
    transaction_id TEXT NOT NULL DEFAULT '',
    reference_code TEXT NOT NULL DEFAULT '',
    delivered_at BIGINT NOT NULL DEFAULT 0,
    first_bonus_applied BOOLEAN NOT NULL DEFAULT FALSE
);
CREATE UNIQUE INDEX sepay_orders_transaction_id_unique
    ON sepay_orders(transaction_id) WHERE transaction_id <> '';
CREATE INDEX sepay_orders_account_created ON sepay_orders(account_id, created_at DESC);

-- The provider transaction id is an idempotency key, including rejected transfers.
CREATE TABLE sepay_transactions (
    provider_id TEXT PRIMARY KEY,
    receipt JSONB NOT NULL CHECK (jsonb_typeof(receipt) = 'object'),
    received_at BIGINT NOT NULL
);

CREATE TABLE market_listings (
    listing_id TEXT PRIMARY KEY,
    position BIGINT NOT NULL UNIQUE,
    seller_account_id BIGINT REFERENCES accounts(id),
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object')
);
CREATE TABLE market_sales (
    position BIGINT PRIMARY KEY,
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object')
);

CREATE TABLE shop_stock (
    stock_key TEXT PRIMARY KEY,
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object')
);

CREATE TABLE guilds (
    guild_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_normalized TEXT NOT NULL UNIQUE,
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object')
);

CREATE TABLE admin_history (
    sequence BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    event JSONB NOT NULL CHECK (jsonb_typeof(event) = 'object')
);
