-- Thiên Kiếp Lục (thiendaoh5) — Complete Relational & Document SQLite Schema

CREATE TABLE IF NOT EXISTS server_config (
    key TEXT PRIMARY KEY,
    value_json TEXT NOT NULL,
    updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS realms (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    base_chance REAL NOT NULL,
    tribulation INTEGER NOT NULL,
    color TEXT NOT NULL,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    faction TEXT NOT NULL,
    element TEXT NOT NULL,
    variant TEXT,
    weapon TEXT NOT NULL,
    dmg_type TEXT NOT NULL,
    role TEXT NOT NULL,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS maps (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    subtitle TEXT,
    level_range TEXT,
    biome TEXT,
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    peace INTEGER NOT NULL,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS monsters (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    level INTEGER NOT NULL,
    element TEXT,
    hp INTEGER NOT NULL,
    atk INTEGER NOT NULL,
    def INTEGER NOT NULL,
    tu_vi INTEGER NOT NULL,
    respawn_ms INTEGER NOT NULL,
    boss INTEGER NOT NULL DEFAULT 0,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS npcs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT,
    kind TEXT,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS quests (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    chapter TEXT,
    name TEXT NOT NULL,
    giver TEXT,
    turn_in TEXT,
    auto_accept INTEGER NOT NULL DEFAULT 0,
    auto_complete INTEGER NOT NULL DEFAULT 0,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS skills (
    id TEXT PRIMARY KEY,
    sect TEXT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    element TEXT,
    unlock_level INTEGER NOT NULL DEFAULT 0,
    max_level INTEGER NOT NULL DEFAULT 20,
    mp INTEGER NOT NULL DEFAULT 0,
    cooldown_ms INTEGER NOT NULL DEFAULT 0,
    power REAL NOT NULL DEFAULT 1.0,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    kind TEXT NOT NULL,
    slot TEXT,
    sect TEXT,
    tier INTEGER,
    req_level INTEGER DEFAULT 0,
    stack INTEGER NOT NULL DEFAULT 1,
    price INTEGER NOT NULL DEFAULT 0,
    desc TEXT,
    data_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    token TEXT NOT NULL,
    banned INTEGER NOT NULL DEFAULT 0,
    ban_reason TEXT,
    created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS characters (
    account_id INTEGER PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    sect TEXT NOT NULL,
    realm INTEGER NOT NULL DEFAULT 0,
    layer INTEGER NOT NULL DEFAULT 1,
    power INTEGER NOT NULL DEFAULT 168,
    linh_thach INTEGER NOT NULL DEFAULT 0,
    tu_vi INTEGER NOT NULL DEFAULT 0,
    map_id TEXT NOT NULL DEFAULT 'vanKhe',
    x REAL NOT NULL DEFAULT 11.5,
    y REAL NOT NULL DEFAULT 16.5,
    data_json TEXT NOT NULL,
    FOREIGN KEY(account_id) REFERENCES accounts(id)
);

CREATE TABLE IF NOT EXISTS giftcodes (
    code TEXT PRIMARY KEY,
    linh_thach INTEGER NOT NULL DEFAULT 0,
    ngoc INTEGER NOT NULL DEFAULT 0,
    max_uses INTEGER NOT NULL DEFAULT 99999,
    items_json TEXT NOT NULL,
    used_by_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sepay_orders (
    code TEXT PRIMARY KEY,
    account_id INTEGER NOT NULL,
    character_name TEXT NOT NULL,
    pkg TEXT NOT NULL,
    amount INTEGER NOT NULL,
    phieu INTEGER NOT NULL,
    bonus_phieu INTEGER NOT NULL,
    status TEXT NOT NULL,
    delivered INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
);
