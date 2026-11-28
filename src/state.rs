use crate::config::ServerConfig;
use anyhow::{Context, Result};
use chrono::Utc;
use dashmap::DashMap;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Arc;
use tokio::sync::{mpsc, Mutex, RwLock};
#[cfg(test)]
use uuid::Uuid;

pub const CLIENT_REVISION: &str =
    "f7d2b062b106308ab2021e06ed2b8fa6ab349f067388da76b4c59d0f9791d6fc";
pub const CLIENT_VERSION: u32 = 155;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AccountRecord {
    pub id: u64,
    pub username: String,
    pub password: String,
    pub token: String,
    pub banned: bool,
    pub ban_reason: Option<String>,
    pub created_at: i64,
}

#[derive(Debug, Clone)]
pub struct GateTicket {
    pub account_id: u64,
    pub token: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SepayOrder {
    pub code: String,
    pub account_id: u64,
    pub character_name: String,
    pub pkg: String,
    pub amount: i64,
    pub phieu: i64,
    pub bonus_phieu: i64,
    pub status: String,
    pub delivered: bool,
    pub bank: String,
    pub account: String,
    pub memo: String,
    pub expires_at: i64,
    pub created_at: i64,
    #[serde(default)]
    pub sub_account: String,
    #[serde(default)]
    pub topup_multiplier: Option<f64>,
    #[serde(default)]
    pub first_topup_multiplier: Option<f64>,
    #[serde(default)]
    pub delivery_source: String,
    #[serde(default)]
    pub transaction_id: String,
    #[serde(default)]
    pub reference_code: String,
    #[serde(default)]
    pub delivered_at: i64,
    #[serde(default)]
    pub first_bonus_applied: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GiftcodeRecord {
    pub code: String,
    pub items: Vec<Value>,
    pub linh_thach: i64,
    pub ngoc: i64,
    pub max_uses: i64,
    pub used_by: Vec<u64>,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct PersistentDb {
    pub next_account_id: u64,
    pub accounts: HashMap<String, AccountRecord>,
    pub characters: HashMap<u64, Value>,
    pub orders: HashMap<String, SepayOrder>,
    pub giftcodes: HashMap<String, GiftcodeRecord>,
    pub market_listings: Vec<Value>,
    /// Completed sales only; committed with both wallets and escrow removal.
    #[serde(default)]
    pub market_sales: Vec<Value>,
    /// Shared shop stock, keyed by entry and its calendar period.
    #[serde(default)]
    pub shop_stock: HashMap<String, Value>,
    pub guilds: Vec<Value>,
    pub admin_history: Vec<Value>,
    pub tu_vi_rate: f64,
    pub full_realm_opening: bool,
    /// Provider IDs are retained permanently, including rejected transfers.
    #[serde(default)]
    pub sepay_transactions: HashMap<String, Value>,
}

#[derive(Debug, Clone)]
pub struct PendingMonsterTelegraph {
    pub ability_id: String,
    pub ability_name: String,
    pub target_session: Option<String>,
    pub x: f64,
    pub y: f64,
    pub dir: f64,
    pub shape: Value,
    pub power: f64,
    pub charge: bool,
    pub split: bool,
    pub execute_at: i64,
}

#[derive(Debug, Clone)]
pub struct MonsterInstance {
    pub id: String,
    pub kind: String,
    pub element: String,
    pub behavior: String,
    pub is_boss: bool,
    pub is_world_boss: bool,
    pub is_elite: bool,
    pub x: f64,
    pub y: f64,
    pub spawn_x: f64,
    pub spawn_y: f64,
    pub spawn_w: f64,
    pub spawn_h: f64,
    pub patrol_x: f64,
    pub patrol_y: f64,
    pub next_patrol_at: i64,
    pub hp: i64,
    pub max_hp: i64,
    pub atk: i64,
    pub def: i64,
    pub speed: f64,
    pub range: f64,
    pub aggro_range: f64,
    pub attack_ms: i64,
    pub respawn_ms: i64,
    pub tu_vi: i64,
    pub linh_thach: (i64, i64),
    pub drops: Vec<Value>,
    pub gear_drop: Option<Value>,
    pub loot_drop: Option<Value>,
    pub abilities: Vec<Value>,
    pub boss_phases: Vec<Value>,
    pub triggered_phases: Vec<usize>,
    pub ability_cooldowns: HashMap<String, i64>,
    pub pending_telegraph: Option<PendingMonsterTelegraph>,
    pub enraged: bool,
    pub action: String,
    pub target_session: Option<String>,
    pub last_attack_at: i64,
    pub respawn_at: i64,
    pub last_killer: String,
    pub effects: crate::systems::combat_effects::Effects,
}

#[derive(Debug, Clone)]
pub struct PlayerRoomEntity {
    pub session_id: String,
    pub account_id: u64,
    pub auth_token: String,
    pub short_n: u32,
    pub name: String,
    pub x: f64,
    pub y: f64,
    pub sect: String,
    pub realm: i64,
    pub layer: i64,
    pub hp: i64,
    pub max_hp: i64,
    pub mp: i64,
    pub max_mp: i64,
    pub action: String,
    pub gender: String,
    pub guild: String,
    pub look: String,
    pub avatar: String,
    pub frame: String,
    pub outfit: String,
    pub bg: String,
    pub back: String,
    pub spirit: String,
    pub fxs: String,
    pub ride: String,
    pub pet: String,
    pub ally: String,
    pub title: String,
    pub puppets: String,
    pub color: i64,
    pub pk: i64,
    pub vip: i64,
    pub target_id: Option<String>,
    pub auto_combat: bool,
    pub meditate: bool,
    pub last_attack_at: i64,
    pub combo_step: u32,
    pub auto_skill_idx: usize,
    pub skill_cooldowns: HashMap<String, i64>,
    pub effects: crate::systems::combat_effects::Effects,
    pub last_move_at: i64,
    pub movement_credit: f64,
    /// Thời điểm tử trận (ms). 0 = còn sống. Client tự đếm 5s (RESPAWN_MS) rồi máy chủ hồi sinh ở đầu bản đồ.
    pub dead_at: i64,
    pub tx: mpsc::UnboundedSender<String>,
}

#[cfg(test)]
pub(crate) mod test_support {
    use super::*;

    pub(crate) fn state() -> Arc<AppState> {
        // Build a fresh database from immutable catalogs. Never load or modify
        // real accounts, configuration, or runtime_db.json during tests.
        let directory = std::env::temp_dir().join(format!("thiendao-test-{}", Uuid::new_v4()));
        std::fs::create_dir_all(directory.join("data")).unwrap();
        let source = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("data");
        for name in [
            "tkl_full_maps_monsters_quests_npcs.json",
            "tkl_full_mechanics.json",
            "tkl_full_items.json",
            "initial_character_template.json",
        ] {
            std::fs::copy(source.join(name), directory.join("data").join(name)).unwrap();
        }
        AppState::load(directory).unwrap()
    }

    pub(crate) fn player(account_id: u64, tx: mpsc::UnboundedSender<String>) -> PlayerRoomEntity {
        PlayerRoomEntity {
            session_id: "test".into(),
            account_id,
            auth_token: "test-token".into(),
            short_n: 1,
            name: "Test".into(),
            x: 11.5,
            y: 16.5,
            sect: "thaiHu".into(),
            realm: 0,
            layer: 1,
            hp: 500,
            max_hp: 500,
            mp: 100,
            max_mp: 100,
            action: String::new(),
            gender: "nam".into(),
            guild: String::new(),
            look: String::new(),
            avatar: String::new(),
            frame: String::new(),
            outfit: String::new(),
            bg: String::new(),
            back: String::new(),
            spirit: String::new(),
            fxs: String::new(),
            ride: String::new(),
            pet: String::new(),
            ally: String::new(),
            title: String::new(),
            puppets: String::new(),
            color: 0,
            pk: 0,
            vip: 0,
            target_id: None,
            auto_combat: false,
            meditate: false,
            last_attack_at: 0,
            combo_step: 0,
            auto_skill_idx: 0,
            skill_cooldowns: HashMap::new(),
            effects: HashMap::new(),
            last_move_at: Utc::now().timestamp_millis(),
            movement_credit: 1.5,
            dead_at: 0,
            tx,
        }
    }

    #[tokio::test]
    async fn concurrent_room_creation_returns_same_authoritative_monsters() {
        let state = state();
        let (a, b) = tokio::join!(
            state.get_or_create_room("vanKhe", 1),
            state.get_or_create_room("vanKhe", 1)
        );
        assert!(Arc::ptr_eq(&a, &b));
        assert_eq!(state.rooms.len(), 1);
    }

    #[tokio::test]
    async fn concurrent_saves_remain_valid_and_never_lose_latest_snapshot() {
        let state = state();
        state
            .db
            .write()
            .await
            .characters
            .insert(1, json!({"linhThach":0}));
        for n in 1..=10 {
            state.db.write().await.characters.get_mut(&1).unwrap()["linhThach"] = json!(n);
            tokio::join!(state.save_db(), state.save_db(), state.save_db());
            let persisted: PersistentDb = serde_json::from_slice(
                &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                    .await
                    .unwrap(),
            )
            .unwrap();
            assert_eq!(persisted.characters[&1]["linhThach"], n);
        }
    }

    #[tokio::test]
    async fn persisted_mutation_rolls_back_memory_when_atomic_write_fails() {
        let state = state();
        state
            .db
            .write()
            .await
            .characters
            .insert(1, json!({"linhThach":10}));
        state.save_db().await;
        let path = state.data_dir.join("runtime_db.json");
        let before = tokio::fs::read(&path).await.unwrap();
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();

        let result = state
            .mutate_persisted(|db| {
                db.characters.get_mut(&1).unwrap()["linhThach"] = json!(99);
                Ok(())
            })
            .await;

        assert!(result.is_err());
        assert_eq!(state.db.read().await.characters[&1]["linhThach"], 10);
        assert_eq!(tokio::fs::read(path).await.unwrap(), before);
    }

    #[test]
    fn damaged_runtime_database_fails_without_overwriting_the_source() {
        let state = state();
        let path = state.data_dir.join("runtime_db.json");
        std::fs::write(&path, b"{broken-json").unwrap();
        assert!(AppState::load(state.base_dir.clone()).is_err());
        assert_eq!(std::fs::read(path).unwrap(), b"{broken-json");
    }

    #[test]
    fn postgres_authority_does_not_read_local_runtime_json() {
        let state = state();
        std::fs::write(state.data_dir.join("runtime_db.json"), b"{broken-json").unwrap();
        assert!(load_runtime_db(&state.data_dir, false).is_err());
        assert_eq!(
            serde_json::to_value(load_runtime_db(&state.data_dir, true).unwrap()).unwrap(),
            serde_json::to_value(PersistentDb::default()).unwrap()
        );
    }

    #[test]
    fn admin_catalog_table_override_is_used_after_restart() {
        let state = state();
        let tables = state.base_dir.join("database/tables");
        std::fs::create_dir_all(&tables).unwrap();
        let mut maps = serde_json::to_value(&state.maps).unwrap();
        maps["vanKhe"]["w"] = json!(123);
        std::fs::write(tables.join("maps.json"), serde_json::to_vec(&maps).unwrap()).unwrap();
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.maps["vanKhe"]["w"], 123);
    }
}

#[derive(Debug)]
pub struct MapRoom {
    pub room_id: String,
    pub map_id: String,
    pub line: u32,
    pub players: HashMap<String, PlayerRoomEntity>,
    pub monsters: HashMap<String, MonsterInstance>,
    pub zones: HashMap<String, Value>,
    pub next_short_n: u32,
    pub skill_pulses: Vec<crate::systems::combat::SkillPulse>,
    pub arena: Option<crate::systems::arena::ArenaBattle>,
}

pub struct AppState {
    pub base_dir: PathBuf,
    pub web_dir: PathBuf,
    pub data_dir: PathBuf,
    pub config: RwLock<ServerConfig>,
    // Quest completion is also called from synchronous combat progression.
    // A scalar snapshot avoids blocking an async runtime on its config lock.
    quest_reward_rate_bits: AtomicU64,
    pub maps: HashMap<String, Value>,
    pub monsters_catalog: HashMap<String, Value>,
    pub quests_catalog: Vec<Value>,
    pub quests_by_id: HashMap<String, Value>,
    pub npcs_catalog: HashMap<String, Value>,
    pub sects_catalog: HashMap<String, Value>,
    pub realms_catalog: Vec<Value>,
    pub skills_catalog: HashMap<String, Value>,
    pub items_catalog: HashMap<String, Value>,
    pub mechanics_raw: Value,
    pub initial_char_template: Value,
    pub db: RwLock<PersistentDb>,
    pub save_lock: Mutex<()>,
    pub storage: RwLock<Option<std::sync::Arc<crate::storage::PgRepository>>>,
    pub sepay_config: RwLock<crate::routes::payment::SepayConfig>,
    pub token_to_account: DashMap<String, u64>,
    pub active_sessions: DashMap<u64, String>,
    pub tickets: DashMap<String, GateTicket>,
    pub rooms: DashMap<String, Arc<RwLock<MapRoom>>>,
    pub voice_blobs: DashMap<String, Vec<u8>>,
    pub session_counter: AtomicU64,
}

impl AppState {
    pub fn load(base_dir: PathBuf) -> Result<Arc<Self>> {
        let web_dir = base_dir.join("web");
        let data_dir = base_dir.join("data");
        let tables_dir = base_dir.join("database").join("tables");
        let postgres_configured = std::env::var_os("DATABASE_URL").is_some();
        // PostgreSQL is authoritative when configured. Do not make a valid SQL
        // deployment depend on stale or malformed local runtime/config JSON.
        let server_cfg = if postgres_configured {
            ServerConfig::default()
        } else {
            ServerConfig::load_or_default(&data_dir.join("server_config.json"))?
        };
        let sepay_config = crate::routes::payment::SepayConfig::load(&data_dir)?;

        let mut mm_raw: Value = serde_json::from_str(&std::fs::read_to_string(
            data_dir.join("tkl_full_maps_monsters_quests_npcs.json"),
        )?)?;
        let mut mech_raw: Value = serde_json::from_str(&std::fs::read_to_string(
            data_dir.join("tkl_full_mechanics.json"),
        )?)?;
        // Admin catalog edits become authoritative on restart, consistently
        // across every table actually loaded by the game server.
        for table in ["maps", "monsters", "quests", "npcs"] {
            let path = tables_dir.join(format!("{}.json", table));
            if path.exists() {
                let data: Value = serde_json::from_str(&std::fs::read_to_string(path)?)?;
                mm_raw[table] = data.get(table).cloned().unwrap_or(data);
            }
        }
        for (table, key) in [
            ("sects", "sects"),
            ("realms", "realms"),
            ("skills", "skills"),
        ] {
            let path = tables_dir.join(format!("{}.json", table));
            if path.exists() {
                let data: Value = serde_json::from_str(&std::fs::read_to_string(path)?)?;
                mech_raw[key] = data.get(table).cloned().unwrap_or(data);
            }
        }
        let items_raw: Value = if tables_dir.join("items.json").exists() {
            let v: Value =
                serde_json::from_str(&std::fs::read_to_string(tables_dir.join("items.json"))?)?;
            if v.get("items").is_some() {
                v
            } else {
                json!({"items": v})
            }
        } else {
            serde_json::from_str(&std::fs::read_to_string(
                data_dir.join("tkl_full_items.json"),
            )?)?
        };
        let initial_char_template: Value = serde_json::from_str(&std::fs::read_to_string(
            data_dir.join("initial_character_template.json"),
        )?)?;

        let mut maps = HashMap::new();
        if let Some(obj) = mm_raw.get("maps").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                maps.insert(k.clone(), v.clone());
            }
        }

        let mut monsters_catalog = HashMap::new();
        if let Some(obj) = mm_raw.get("monsters").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                monsters_catalog.insert(k.clone(), v.clone());
            }
        }

        let quests_catalog = mm_raw
            .get("quests")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        let mut quests_by_id = HashMap::new();
        for q in &quests_catalog {
            if let Some(id) = q.get("id").and_then(|v| v.as_str()) {
                quests_by_id.insert(id.to_string(), q.clone());
            }
        }

        let mut npcs_catalog = HashMap::new();
        if let Some(obj) = mm_raw.get("npcs").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                npcs_catalog.insert(k.clone(), v.clone());
            }
        } else if let Some(arr) = mm_raw.get("npcs").and_then(|v| v.as_array()) {
            for n in arr {
                if let Some(id) = n.get("id").and_then(|v| v.as_str()) {
                    npcs_catalog.insert(id.to_string(), n.clone());
                }
            }
        }

        let mut sects_catalog = HashMap::new();
        if let Some(obj) = mech_raw.get("sects").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                sects_catalog.insert(k.clone(), v.clone());
            }
        }

        let realms_catalog = mech_raw
            .get("realms")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();

        let mut skills_catalog = HashMap::new();
        if let Some(arr) = mech_raw.get("skills").and_then(|v| v.as_array()) {
            for s in arr {
                if let Some(id) = s.get("id").and_then(|v| v.as_str()) {
                    skills_catalog.insert(id.to_string(), s.clone());
                }
            }
        }

        let mut items_catalog = HashMap::new();
        if let Some(arr) = items_raw.get("items").and_then(|v| v.as_array()) {
            for it in arr {
                if let Some(id) = it.get("id").and_then(|v| v.as_str()) {
                    items_catalog.insert(id.to_string(), it.clone());
                }
            }
        } else if let Some(obj) = items_raw.get("items").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                items_catalog.insert(k.clone(), v.clone());
            }
        }

        let shop_public: Value =
            serde_json::from_str(include_str!("systems/shop_public_data.json"))?;
        if let Some(overrides) = shop_public["itemOverrides"].as_object() {
            for (id, item) in overrides {
                items_catalog.insert(id.clone(), item.clone());
            }
        }

        let mut db = load_runtime_db(&data_dir, postgres_configured)?;
        if db.next_account_id == 0 {
            db.next_account_id = 1;
        }
        if db.tu_vi_rate <= 0.0 {
            db.tu_vi_rate = server_cfg.rates.tu_vi_kill_multiplier;
        }
        db.full_realm_opening = server_cfg.world.full_realm_opening;

        if db.giftcodes.is_empty() {
            db.giftcodes.insert(
                "TANTHU".to_string(),
                GiftcodeRecord {
                    code: "TANTHU".to_string(),
                    items: vec![
                        json!({"id": "hoiKhiDan", "qty": 20}),
                        json!({"id": "ngungThanDan", "qty": 20}),
                        json!({"id": "tuLinhDan", "qty": 5}),
                    ],
                    linh_thach: 5000,
                    ngoc: 200,
                    max_uses: 99999,
                    used_by: vec![],
                },
            );
            db.giftcodes.insert(
                "THIENKIEPLUC".to_string(),
                GiftcodeRecord {
                    code: "THIENKIEPLUC".to_string(),
                    items: vec![
                        json!({"id": "trucCoDan", "qty": 2}),
                        json!({"id": "kyDuyenThiem", "qty": 10}),
                    ],
                    linh_thach: 10000,
                    ngoc: 500,
                    max_uses: 99999,
                    used_by: vec![],
                },
            );
        }

        let token_to_account = DashMap::new();
        for acc in db.accounts.values() {
            token_to_account.insert(acc.token.clone(), acc.id);
        }

        Ok(Arc::new(Self {
            base_dir,
            web_dir,
            data_dir,
            quest_reward_rate_bits: AtomicU64::new(
                server_cfg.rates.tu_vi_quest_multiplier.to_bits(),
            ),
            config: RwLock::new(server_cfg),
            maps,
            monsters_catalog,
            quests_catalog,
            quests_by_id,
            npcs_catalog,
            sects_catalog,
            realms_catalog,
            skills_catalog,
            items_catalog,
            mechanics_raw: mech_raw,
            initial_char_template,
            db: RwLock::new(db),
            save_lock: Mutex::new(()),
            storage: RwLock::new(None),
            sepay_config: RwLock::new(sepay_config),
            token_to_account,
            active_sessions: DashMap::new(),
            tickets: DashMap::new(),
            rooms: DashMap::new(),
            voice_blobs: DashMap::new(),
            session_counter: AtomicU64::new(1),
        }))
    }

    pub(crate) fn quest_reward_multiplier(&self) -> f64 {
        f64::from_bits(self.quest_reward_rate_bits.load(Ordering::Relaxed))
    }

    pub(crate) fn set_quest_reward_multiplier(&self, multiplier: f64) {
        debug_assert!(multiplier.is_finite() && (0.0..=1000.0).contains(&multiplier));
        self.quest_reward_rate_bits
            .store(multiplier.to_bits(), Ordering::Relaxed);
    }

    /// Connect PostgreSQL when DATABASE_URL is configured. Existing JSON
    /// runtime data is never imported implicitly: an empty SQL database plus
    /// a populated JSON database is an error that requires an explicit import.
    pub async fn initialize_storage(&self) -> Result<()> {
        let Ok(database_url) = std::env::var("DATABASE_URL") else {
            return Ok(());
        };
        if database_url.trim().is_empty() {
            anyhow::bail!("DATABASE_URL is set but empty");
        }

        let repository =
            std::sync::Arc::new(crate::storage::PgRepository::connect(&database_url).await?);
        match repository.load().await? {
            Some(persisted) => *self.db.write().await = persisted,
            None => {
                // A blank destination must never silently start a fresh world
                // while an old local save exists. Existing SQL state, however,
                // is deliberately independent of stale local JSON files.
                let legacy = load_runtime_db(&self.data_dir, false).context(
                    "PostgreSQL is empty and the local runtime save cannot be safely inspected",
                )?;
                if has_player_data(&legacy) {
                    anyhow::bail!("PostgreSQL is empty while data/runtime_db.json has player data; export and explicitly import/verify it before switching storage");
                }
                let snapshot = self.db.read().await.clone();
                repository.store(&snapshot).await?;
            }
        }
        let cfg = match repository.load_server_config().await? {
            Some(database_config) => database_config,
            None => {
                let config_path = self.data_dir.join("server_config.json");
                let local_config = if config_path.exists() {
                    serde_json::from_slice::<ServerConfig>(&std::fs::read(&config_path)?)?
                } else {
                    ServerConfig::default()
                };
                local_config.validate()?;
                repository.store_server_config(&local_config).await?;
                local_config
            }
        };
        cfg.validate()?;
        self.set_quest_reward_multiplier(cfg.rates.tu_vi_quest_multiplier);
        *self.config.write().await = cfg;
        self.token_to_account.clear();
        for account in self.db.read().await.accounts.values() {
            self.token_to_account
                .insert(account.token.clone(), account.id);
        }
        *self.storage.write().await = Some(repository);
        Ok(())
    }

    pub async fn persist_server_config(&self, config: &ServerConfig) -> Result<()> {
        if let Some(repository) = self.storage.read().await.clone() {
            repository.store_server_config(config).await
        } else {
            config.save(&self.data_dir.join("server_config.json"))
        }
    }

    pub async fn save_db(&self) {
        // Serialize writers before taking the snapshot, so an older snapshot cannot
        // overwrite a newer one and concurrent saves cannot share a temporary file.
        let _save_guard = self.save_lock.lock().await;
        let snapshot = self.db.read().await.clone();
        let result = self.persist_db_snapshot(&snapshot).await;
        if let Err(error) = result {
            tracing::error!(%error, "Could not persist game database");
        }
    }

    /// Persist a state change before reporting it as successful. The save lock
    /// serializes transactions with legacy saves; the database write lock stays
    /// held until the durable backend commit succeeds or the old value is restored.
    pub async fn mutate_persisted<T, F>(&self, change: F) -> Result<T>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
    {
        let _save_guard = self.save_lock.lock().await;
        let mut db = self.db.write().await;
        let previous = db.clone();
        let result = match change(&mut db) {
            Ok(value) => value,
            Err(error) => {
                *db = previous;
                return Err(error);
            }
        };

        if let Err(error) = self.persist_db_snapshot(&db).await {
            *db = previous;
            return Err(error);
        }
        Ok(result)
    }

    async fn persist_db_snapshot(&self, snapshot: &PersistentDb) -> Result<()> {
        if let Some(repository) = self.storage.read().await.clone() {
            return repository.store(snapshot).await;
        }
        use tokio::io::AsyncWriteExt;
        let json_bytes = serde_json::to_vec_pretty(snapshot)?;
        let tmp_path = self.data_dir.join("runtime_db.json.tmp");
        let final_path = self.data_dir.join("runtime_db.json");
        let mut file = tokio::fs::File::create(&tmp_path).await?;
        file.write_all(&json_bytes).await?;
        file.sync_all().await?;
        drop(file);
        tokio::fs::rename(&tmp_path, &final_path).await?;
        Ok(())
    }

    pub fn next_session_id(&self) -> String {
        let n = self.session_counter.fetch_add(1, Ordering::Relaxed);
        format!("s_{:x}_{}", Utc::now().timestamp_millis() & 0xfffff, n)
    }

    pub fn find_basic_skill_for_sect(&self, sect_id: &str) -> String {
        for s in self.skills_catalog.values() {
            let s_sect = s.get("sect").and_then(|v| v.as_str()).unwrap_or("");
            let s_unlock = s.get("unlock").and_then(|v| v.as_i64()).unwrap_or(99);
            if s_sect == sect_id && s_unlock == 0 && s.get("basic").is_some() {
                if let Some(id) = s.get("id").and_then(|v| v.as_str()) {
                    return id.to_string();
                }
            }
        }
        "th_kiemPhap".to_string()
    }

    pub async fn choose_auto_skill_for_player(
        &self,
        account_id: u64,
        sect_id: &str,
        step: usize,
    ) -> String {
        let basic = self.find_basic_skill_for_sect(sect_id);
        if step % 2 == 0 {
            return basic;
        }
        let db = self.db.read().await;
        if let Some(ch) = db.characters.get(&account_id) {
            let mut active_skills = Vec::new();
            if let Some(hb) = ch.get("hotbar").and_then(|v| v.as_array()) {
                for slot in hb.iter().take(10) {
                    if slot.get("t").and_then(|v| v.as_str()) == Some("skill") {
                        if let Some(id) = slot.get("id").and_then(|v| v.as_str()) {
                            if id != basic && self.skills_catalog.contains_key(id) {
                                active_skills.push(id.to_string());
                            }
                        }
                    }
                }
            }
            if active_skills.is_empty() {
                if let Some(sk_map) = ch.get("skills").and_then(|v| v.as_object()) {
                    for (sk_id, lv_val) in sk_map {
                        if lv_val.as_i64().unwrap_or(0) > 0 && sk_id != &basic {
                            if let Some(s_def) = self.skills_catalog.get(sk_id) {
                                let st = s_def.get("type").and_then(|v| v.as_str()).unwrap_or("");
                                if st == "active" || st == "ultimate" {
                                    active_skills.push(sk_id.clone());
                                }
                            }
                        }
                    }
                }
            }
            if !active_skills.is_empty() {
                return active_skills[(step / 2) % active_skills.len()].clone();
            }
        }
        basic
    }

    pub async fn build_boss_list(&self) -> Vec<Value> {
        let now_ms = Utc::now().timestamp_millis();
        let mut bosses = Vec::new();
        let mut seen = std::collections::HashSet::new();

        for (map_id, map_def) in &self.maps {
            let hidden = map_def
                .get("hidden")
                .and_then(|v| v.as_bool())
                .unwrap_or(false);
            let instanced = map_def
                .get("instanced")
                .and_then(|v| v.as_bool())
                .unwrap_or(false);
            if hidden || instanced {
                continue;
            }
            let spawns = match map_def.get("spawns").and_then(|v| v.as_array()) {
                Some(s) => s,
                None => continue,
            };

            let room_key = format!("{}:1", map_id);
            let live_room = self.rooms.get(&room_key).map(|r| r.value().clone());

            for sp in spawns {
                let kind = sp.get("monster").and_then(|v| v.as_str()).unwrap_or("");
                if kind.is_empty() {
                    continue;
                }
                let mon_def = match self.monsters_catalog.get(kind) {
                    Some(m) => m,
                    None => continue,
                };
                let is_boss = mon_def.get("boss").is_some();
                let is_world_boss = mon_def
                    .get("worldBoss")
                    .and_then(|v| v.as_bool())
                    .unwrap_or(false);
                if !is_boss && !is_world_boss {
                    continue;
                }
                let uniq_key = format!("{}:{}", map_id, kind);
                if !seen.insert(uniq_key) {
                    continue;
                }

                let sx = sp.get("x").and_then(|v| v.as_f64()).unwrap_or(20.0)
                    + sp.get("w").and_then(|v| v.as_f64()).unwrap_or(4.0) * 0.5;
                let sy = sp.get("y").and_then(|v| v.as_f64()).unwrap_or(20.0)
                    + sp.get("h").and_then(|v| v.as_f64()).unwrap_or(4.0) * 0.5;
                let def_hp = mon_def.get("hp").and_then(|v| v.as_i64()).unwrap_or(5000);
                let level = mon_def.get("level").and_then(|v| v.as_i64()).unwrap_or(1);

                let (hp, max_hp, alive, respawn_at, killer, x, y) =
                    if let Some(ref r_arc) = live_room {
                        let room = r_arc.read().await;
                        if let Some(m) = room.monsters.values().find(|m| m.kind == kind) {
                            let is_up = m.hp > 0 || (m.respawn_at > 0 && m.respawn_at <= now_ms);
                            (
                                if is_up { m.hp.max(1) } else { 0 },
                                m.max_hp,
                                is_up,
                                if is_up { 0 } else { m.respawn_at },
                                m.last_killer.clone(),
                                m.x,
                                m.y,
                            )
                        } else {
                            (def_hp, def_hp, true, 0, String::new(), sx, sy)
                        }
                    } else {
                        (def_hp, def_hp, true, 0, String::new(), sx, sy)
                    };

                bosses.push((
                    level,
                    json!({
                        "id": kind,
                        "map": map_id,
                        "x": (x * 10.0).round() / 10.0,
                        "y": (y * 10.0).round() / 10.0,
                        "hp": hp,
                        "maxHp": max_hp,
                        "alive": alive,
                        "up": alive,
                        "respawnAt": respawn_at,
                        "event": is_world_boss,
                        "endsAt": if is_world_boss { now_ms + 3600_000 } else { 0 },
                        "killer": killer,
                        "line": 1
                    }),
                ));
            }
        }

        bosses.sort_by_key(|(lv, _)| *lv);
        bosses.into_iter().map(|(_, v)| v).collect()
    }

    pub async fn build_new_character(
        &self,
        account_id: u64,
        name: &str,
        sect: &str,
        appearance: &Value,
        root_elem: &str,
    ) -> Value {
        let cfg = self.config.read().await.clone();
        let mut ch = self.initial_char_template.clone();
        let now_ms = Utc::now().timestamp_millis();
        let today = Utc::now().format("%Y-%m-%d").to_string();
        let sect_def = self
            .sects_catalog
            .get(sect)
            .or_else(|| self.sects_catalog.get("thaiHu"));

        let basic_skill = self.find_basic_skill_for_sect(sect);
        let gender = appearance
            .get("gender")
            .and_then(|v| v.as_str())
            .unwrap_or("nam");
        let hair = appearance.get("hair").and_then(|v| v.as_i64()).unwrap_or(0);
        let hair_color = appearance
            .get("hairColor")
            .and_then(|v| v.as_i64())
            .unwrap_or(0);
        let skin = appearance.get("skin").and_then(|v| v.as_i64()).unwrap_or(0);

        let root_el = if root_elem.is_empty() {
            sect_def
                .and_then(|s| s.get("element"))
                .and_then(|v| v.as_str())
                .unwrap_or("kim")
        } else {
            root_elem
        };

        let mut starter_items = json!({"inventory": []});
        for it in &cfg.starter.items {
            if let Some(id) = it.get("id").and_then(|v| v.as_str()) {
                let qty = it.get("qty").and_then(|v| v.as_i64()).unwrap_or(1);
                crate::ws::add_item_to_inventory(self, &mut starter_items, id, qty, false);
            }
        }

        if let Some(obj) = ch.as_object_mut() {
            obj.insert("id".to_string(), json!(format!("r-{}", account_id)));
            obj.insert("name".to_string(), json!(name));
            obj.insert("sect".to_string(), json!(sect));
            obj.insert("realm".to_string(), json!(cfg.starter.realm));
            obj.insert("layer".to_string(), json!(cfg.starter.layer));
            obj.insert("tuVi".to_string(), json!(0));
            obj.insert("linhThach".to_string(), json!(cfg.starter.linh_thach));
            obj.insert("skillPoints".to_string(), json!(cfg.starter.skill_points));
            obj.insert("skillFree".to_string(), json!(1));
            obj.insert("attrPoints".to_string(), json!(cfg.starter.attr_points));
            obj.insert(
                "wallet".to_string(),
                json!({
                    "xu": cfg.starter.xu,
                    "ngoc": cfg.starter.ngoc,
                    "khoa": cfg.starter.khoa,
                    "ltThuong": 0,
                    "phieu": cfg.starter.phieu,
                    "topupVnd": 0,
                    "topupN": 0,
                    "firstPkgs": [],
                    "cardUntil": 0,
                    "events": {}
                }),
            );
            obj.insert(
                "attrs".to_string(),
                json!({"canCot": 0, "lucDao": 0, "thanPhap": 0, "linhThuc": 0}),
            );
            obj.insert(
                "root".to_string(),
                json!({"pure": { root_el: 25 }, "elements": [root_el]}),
            );
            obj.insert("origin".to_string(), json!("coNhi"));
            obj.insert("originPending".to_string(), json!(true));
            obj.insert("skills".to_string(), json!({ &basic_skill: 1 }));
            obj.insert(
                "hotbar".to_string(),
                json!([
                    {"t": "skill", "id": basic_skill},
                    null, null, null, null, null, null, null, null, null,
                    {"t": "item", "id": "hoiKhiDan"},
                    {"t": "item", "id": "ngungThanDan"}
                ]),
            );
            obj.insert("inventory".to_string(), starter_items["inventory"].take());
            obj.insert(
                "appearance".to_string(),
                json!({
                    "gender": gender,
                    "hair": hair,
                    "hairColor": hair_color,
                    "skin": skin
                }),
            );
            obj.insert("map".to_string(), json!("vanKhe"));
            obj.insert("x".to_string(), json!(11.5));
            obj.insert("y".to_string(), json!(16.5));
            obj.insert(
                "welfare".to_string(),
                json!({
                    "rc": {"day": today, "got": 0},
                    "login": {"n": 1, "last": today, "got": 0},
                    "ev": {"khaiMo": {"got": 0, "n": 1, "last": today}},
                    "online": {"day": today, "min": 0, "got": 0},
                    "act": {"day": today, "n": {}, "got": 0}
                }),
            );
            obj.insert(
                "mail".to_string(),
                json!([
                    {
                        "id": "tuTamAn:first",
                        "from": "Hệ thống",
                        "subject": "Ấn Tu Tâm & Quà Nhập Thế",
                        "body": "Chào mừng đạo hữu bước vào Thiên Kiếp Lục! Dùng Ấn Tu Tâm để tu hành và nhận quà tân thủ.",
                        "at": now_ms,
                        "expires": now_ms + 2592000000_i64,
                        "items": [
                            {"id": "tuTamAn", "qty": 1},
                            {"id": "hoiKhiDan", "qty": 10}
                        ],
                        "claimed": false
                    }
                ]),
            );
        }
        self.recalculate_character_stats(&mut ch);
        let max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(249);
        let max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(90);
        ch["hp"] = json!(max_hp);
        ch["mp"] = json!(max_mp);
        ch
    }

    pub fn recalculate_character_stats(&self, ch: &mut Value) {
        let sect = ch
            .get("sect")
            .and_then(|v| v.as_str())
            .unwrap_or("thaiHu")
            .to_string();
        let realm = ch.get("realm").and_then(|v| v.as_i64()).unwrap_or(0);
        let layer = ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1);
        let level = realm * 9 + layer;

        let sect_def = self
            .sects_catalog
            .get(&sect)
            .or_else(|| self.sects_catalog.get("thaiHu"));
        let base_attrs = sect_def
            .and_then(|s| s.get("baseAttrs"))
            .cloned()
            .unwrap_or_else(|| json!({"canCot": 8, "lucDao": 10, "thanPhap": 9, "linhThuc": 5}));

        let alloc = ch.get("attrs").cloned().unwrap_or_else(|| json!({}));
        let mut modifiers = crate::systems::inventory_smith::equipment_modifiers(self, ch);
        for (key, value) in crate::systems::cultivation::cultivation_modifiers(self, ch) {
            *modifiers.entry(key).or_default() += value;
        }
        let modifier = |key: &str| modifiers.get(key).copied().unwrap_or(0.0);
        let cc = base_attrs
            .get("canCot")
            .and_then(|v| v.as_f64())
            .unwrap_or(8.0)
            + alloc.get("canCot").and_then(|v| v.as_f64()).unwrap_or(0.0)
            + (level as f64) * 2.0
            + modifier("canCot");
        let ld = base_attrs
            .get("lucDao")
            .and_then(|v| v.as_f64())
            .unwrap_or(10.0)
            + alloc.get("lucDao").and_then(|v| v.as_f64()).unwrap_or(0.0)
            + (level as f64) * 2.0
            + modifier("lucDao");
        let tp = base_attrs
            .get("thanPhap")
            .and_then(|v| v.as_f64())
            .unwrap_or(9.0)
            + alloc
                .get("thanPhap")
                .and_then(|v| v.as_f64())
                .unwrap_or(0.0)
            + (level as f64) * 1.5
            + modifier("thanPhap");
        let lt = base_attrs
            .get("linhThuc")
            .and_then(|v| v.as_f64())
            .unwrap_or(5.0)
            + alloc
                .get("linhThuc")
                .and_then(|v| v.as_f64())
                .unwrap_or(0.0)
            + (level as f64) * 2.0
            + modifier("linhThuc");

        let mut gear_hp = modifier("maxHp");
        let gear_mp = modifier("maxMp");
        let mut gear_patk = modifier("patk");
        let mut gear_matk = modifier("matk");
        let mut gear_def = modifier("def");
        let gear_res = modifier("res");

        // Keep legacy growth contributions separate from the public cp/km/mt
        // modifiers; manuals in a bag do not multiply every character stat.
        let mut cult_mult = 1.0_f64;
        if let Some(tl) = ch.get("tuLuyen").and_then(|v| v.as_object()) {
            if let Some(lt_lv) = tl
                .get("lt")
                .and_then(|l| l.get("lv"))
                .and_then(|v| v.as_i64())
            {
                gear_hp += (lt_lv as f64) * 35.0;
                gear_def += (lt_lv as f64) * 4.0;
            }
            if let Some(nt_lv) = tl
                .get("nt")
                .and_then(|n| n.get("lv"))
                .and_then(|v| v.as_i64())
            {
                cult_mult += (nt_lv as f64) * 0.012;
            }
        }
        if let Some(sw_lv) = ch
            .get("sword")
            .and_then(|s| s.get("lv"))
            .and_then(|v| v.as_i64())
        {
            gear_patk += (sw_lv as f64) * 6.0;
            gear_matk += (sw_lv as f64) * 6.0;
        }

        let range = sect_def
            .and_then(|s| s.get("attack"))
            .and_then(|a| a.get("range"))
            .and_then(|v| v.as_f64())
            .unwrap_or(1.9);

        let realm_mult = (1.0 + (realm as f64) * 0.45 + ((layer - 1) as f64) * 0.05) * cult_mult;
        let max_hp = (((145.0 + cc * 14.0) * realm_mult + gear_hp) * (1.0 + modifier("maxHpPct")))
            .round()
            .max(1.0) as i64;
        let max_mp = (((50.0 + lt * 8.5) * realm_mult + gear_mp) * (1.0 + modifier("maxMpPct")))
            .round()
            .max(0.0) as i64;
        let patk = (((16.0 + ld * 2.2) * realm_mult + gear_patk) * (1.0 + modifier("patkPct")))
            .round() as i64;
        let matk = (((14.0 + lt * 2.8) * realm_mult + gear_matk) * (1.0 + modifier("matkPct")))
            .round() as i64;
        let def = (((7.0 + cc * 0.85 + ld * 0.36) * realm_mult + gear_def)
            * (1.0 + modifier("defPct")))
        .round() as i64;
        let res = (((6.0 + lt * 1.05 + cc * 0.25) * realm_mult + gear_res)
            * (1.0 + modifier("resPct")))
        .round() as i64;

        let power = (max_hp / 5) + (max_mp / 6) + patk * 2 + matk * 2 + def * 2 + res * 2;
        let tu_vi_req = (18600.0 * (1.38_f64).powi((level - 1) as i32)).round() as i64;
        let cur_tu_vi = ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
        let can_break = layer >= 9 && cur_tu_vi >= tu_vi_req;

        let stats_obj = json!({
            "attrs": {
                "canCot": cc.round() as i64,
                "lucDao": ld.round() as i64,
                "thanPhap": tp.round() as i64,
                "linhThuc": lt.round() as i64
            },
            "maxHp": max_hp,
            "maxMp": max_mp,
            "patk": patk,
            "matk": matk,
            "def": def,
            "res": res,
            "crit": 0.05 + tp * 0.0025 + modifier("crit"),
            "critDmg": 1.5 + modifier("critDmg"),
            "dodge": tp * 0.0005 + modifier("dodge"),
            "aspd": (1.0 + tp * 0.002) * (1.0 + modifier("aspdPct")),
            "speed": 4.6 * (1.0 + modifier("speedPct")),
            "dmgPct": modifier("dmgPct"),
            "dmgTakenPct": modifier("dmgTakenPct"),
            "lifesteal": modifier("lifesteal"),
            "reflect": modifier("reflect"),
            "healPct": modifier("healPct"),
            "hpRegen": 4 + realm * 3,
            "mpRegen": 2 + realm * 2,
            "cdr": modifier("cdr"),
            "pvpDmgPct": modifier("pvpDmgPct"),
            "pvpTakenPct": modifier("pvpTakenPct"),
            "hit": modifier("hit"),
            "critRes": modifier("critRes"),
            "critDmgRes": modifier("critDmgRes"),
            "pen": modifier("pen"),
            "elemAtk": modifier("elemAtk"),
            "elemRes": modifier("elemRes"),
            "effHit": modifier("effHit"),
            "effRes": modifier("effRes"),
            "dotPct": modifier("dotPct"),
            "healOut": modifier("healOut"),
            "attackSpeed": (1.0 + tp * 0.002) * (1.0 + modifier("aspdPct")),
            "range": range
        });

        if let Some(obj) = ch.as_object_mut() {
            obj.insert("stats".to_string(), stats_obj.clone());
            obj.insert("baseStats".to_string(), stats_obj);
            obj.insert("power".to_string(), json!(power));
            obj.insert("tuViReq".to_string(), json!(tu_vi_req));
            obj.insert("tuViNext".to_string(), json!(tu_vi_req));
            obj.insert("canBreakthrough".to_string(), json!(can_break));
            let cur_hp = obj.get("hp").and_then(|v| v.as_i64()).unwrap_or(max_hp);
            let cur_mp = obj.get("mp").and_then(|v| v.as_i64()).unwrap_or(max_mp);
            obj.insert("hp".to_string(), json!(cur_hp.clamp(0, max_hp.max(1))));
            obj.insert("mp".to_string(), json!(cur_mp.clamp(0, max_mp)));
        }
    }

    pub async fn get_or_create_room(&self, map_id: &str, line: u32) -> Arc<RwLock<MapRoom>> {
        let key = format!("{}:{}", map_id, line);
        if let Some(r) = self.rooms.get(&key) {
            return r.clone();
        }

        let mut monsters = HashMap::new();
        if let Some(map_def) = self.maps.get(map_id) {
            if let Some(spawns) = map_def.get("spawns").and_then(|v| v.as_array()) {
                let mut m_idx = 1_usize;
                for sp in spawns {
                    let kind = sp
                        .get("monster")
                        .and_then(|v| v.as_str())
                        .unwrap_or("huyetLang");
                    let sx = sp.get("x").and_then(|v| v.as_f64()).unwrap_or(20.0);
                    let sy = sp.get("y").and_then(|v| v.as_f64()).unwrap_or(15.0);
                    let sw = sp.get("w").and_then(|v| v.as_f64()).unwrap_or(6.0);
                    let sh = sp.get("h").and_then(|v| v.as_f64()).unwrap_or(6.0);
                    let count = sp.get("count").and_then(|v| v.as_u64()).unwrap_or(3) as usize;

                    let mon_def = self.monsters_catalog.get(kind);
                    let element = mon_def
                        .and_then(|m| m.get("element"))
                        .and_then(|v| v.as_str())
                        .unwrap_or("thuy")
                        .to_string();
                    let behavior = mon_def
                        .and_then(|m| m.get("behavior"))
                        .and_then(|v| v.as_str())
                        .unwrap_or("melee")
                        .to_string();
                    let is_boss = mon_def.and_then(|m| m.get("boss")).is_some();
                    let is_world_boss = mon_def
                        .and_then(|m| m.get("worldBoss"))
                        .and_then(|v| v.as_bool())
                        .unwrap_or(false);
                    let is_elite = mon_def
                        .and_then(|m| m.get("elite"))
                        .and_then(|v| v.as_bool())
                        .unwrap_or(false);
                    let max_hp = mon_def
                        .and_then(|m| m.get("hp"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(99);
                    let atk = mon_def
                        .and_then(|m| m.get("atk"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(5);
                    let def = mon_def
                        .and_then(|m| m.get("def"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(3);
                    let speed = mon_def
                        .and_then(|m| m.get("speed"))
                        .and_then(|v| v.as_f64())
                        .unwrap_or(2.4);
                    let range = mon_def
                        .and_then(|m| m.get("range"))
                        .and_then(|v| v.as_f64())
                        .unwrap_or(1.4);
                    let aggro_range = mon_def
                        .and_then(|m| m.get("aggro"))
                        .and_then(|v| v.as_f64())
                        .unwrap_or(4.5);
                    let attack_ms = mon_def
                        .and_then(|m| m.get("attackMs"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(1500);
                    let respawn_ms = mon_def
                        .and_then(|m| m.get("respawnMs"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(6000);
                    let tu_vi = mon_def
                        .and_then(|m| m.get("tuVi"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(313);
                    let lt_arr = mon_def
                        .and_then(|m| m.get("linhThach"))
                        .and_then(|v| v.as_array());
                    let lt_min = lt_arr
                        .and_then(|a| a.first())
                        .and_then(|v| v.as_i64())
                        .unwrap_or(1);
                    let lt_max = lt_arr
                        .and_then(|a| a.get(1))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(3);
                    let drops = mon_def
                        .and_then(|m| m.get("drops"))
                        .and_then(|v| v.as_array())
                        .cloned()
                        .unwrap_or_default();
                    let gear_drop = mon_def.and_then(|m| m.get("gear")).cloned();
                    let loot_drop = mon_def.and_then(|m| m.get("loot")).cloned();
                    let abilities = mon_def
                        .and_then(|m| m.get("abilities"))
                        .and_then(|v| v.as_array())
                        .cloned()
                        .unwrap_or_default();
                    let boss_phases = mon_def
                        .and_then(|m| m.get("boss"))
                        .and_then(|b| b.get("phases"))
                        .and_then(|v| v.as_array())
                        .cloned()
                        .unwrap_or_default();
                    let now_ms = Utc::now().timestamp_millis();

                    for i in 0..count {
                        let mid = format!("m{}", m_idx);
                        m_idx += 1;
                        let cols = ((count as f64).sqrt().ceil() as usize).max(1);
                        let row = i / cols;
                        let col = i % cols;
                        let ox = ((col as f64) + 0.5) / (cols as f64) * sw.max(1.0);
                        let oy = ((row as f64) + 0.5) / (cols as f64) * sh.max(1.0);
                        let mx = sx + ox.clamp(0.5, sw.max(1.0));
                        let my = sy + oy.clamp(0.5, sh.max(1.0));

                        monsters.insert(
                            mid.clone(),
                            MonsterInstance {
                                id: mid,
                                kind: kind.to_string(),
                                element: element.clone(),
                                behavior: behavior.clone(),
                                is_boss,
                                is_world_boss,
                                is_elite,
                                x: mx,
                                y: my,
                                spawn_x: sx,
                                spawn_y: sy,
                                spawn_w: sw,
                                spawn_h: sh,
                                patrol_x: mx,
                                patrol_y: my,
                                next_patrol_at: now_ms + ((m_idx as i64 % 9) * 550 + 1400),
                                hp: max_hp,
                                max_hp,
                                atk,
                                def,
                                speed,
                                range,
                                aggro_range,
                                attack_ms,
                                respawn_ms,
                                tu_vi,
                                linh_thach: (lt_min, lt_max),
                                drops: drops.clone(),
                                gear_drop: gear_drop.clone(),
                                loot_drop: loot_drop.clone(),
                                abilities: abilities.clone(),
                                boss_phases: boss_phases.clone(),
                                triggered_phases: Vec::new(),
                                ability_cooldowns: HashMap::new(),
                                pending_telegraph: None,
                                enraged: false,
                                action: String::new(),
                                target_session: None,
                                last_attack_at: 0,
                                respawn_at: 0,
                                last_killer: String::new(),
                                effects: HashMap::new(),
                            },
                        );
                    }
                }
            }
        }

        let room = Arc::new(RwLock::new(MapRoom {
            room_id: format!("room_{}_{}", map_id, line),
            map_id: map_id.to_string(),
            line,
            players: HashMap::new(),
            monsters,
            zones: HashMap::new(),
            next_short_n: 1,
            skill_pulses: Vec::new(),
            arena: None,
        }));
        // Two concurrent first joins must share the same room/monster instances.
        self.rooms.entry(key).or_insert(room).clone()
    }
}

fn has_player_data(db: &PersistentDb) -> bool {
    !db.accounts.is_empty()
        || !db.characters.is_empty()
        || !db.orders.is_empty()
        || !db.market_listings.is_empty()
        || !db.market_sales.is_empty()
        || !db.shop_stock.is_empty()
        || !db.guilds.is_empty()
        || !db.admin_history.is_empty()
        || !db.sepay_transactions.is_empty()
}

fn load_runtime_db(data_dir: &Path, ignore_local: bool) -> Result<PersistentDb> {
    if ignore_local {
        return Ok(PersistentDb::default());
    }
    let path = data_dir.join("runtime_db.json");
    if !path.exists() {
        return Ok(PersistentDb::default());
    }
    let bytes =
        std::fs::read(&path).with_context(|| format!("Could not read {}", path.display()))?;
    serde_json::from_slice(&bytes)
        .with_context(|| format!("Invalid runtime database {}", path.display()))
}
