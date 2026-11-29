use crate::config::ServerConfig;
use anyhow::{Context, Result};
use chrono::Utc;
use dashmap::DashMap;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::HashMap;
#[cfg(test)]
use std::path::Path;
use std::path::PathBuf;
use std::sync::atomic::{AtomicU64, Ordering};
#[cfg(test)]
use std::sync::atomic::AtomicBool;
use std::sync::Arc;
use tokio::sync::{mpsc, Mutex, RwLock};
#[cfg(test)]
use uuid::Uuid;

#[path = "socket_lifecycle.rs"]
pub(crate) mod socket_lifecycle;

pub const CLIENT_REVISION: &str =
    "f7d2b062b106308ab2021e06ed2b8fa6ab349f067388da76b4c59d0f9791d6fc";
pub const CLIENT_VERSION: u32 = 155;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct AccountRecord {
    pub id: u64,
    pub username: String,
    pub password: String,
    pub token: String,
    pub banned: bool,
    pub ban_reason: Option<String>,
    pub created_at: i64,
    #[serde(default)]
    pub gamota_user_id: Option<String>,
    #[serde(default)]
    pub gamota_real: bool,
}

impl AccountRecord {
    pub(crate) fn is_gamota_only(&self) -> bool {
        // Generated provider names exceed the public registration limit. A
        // linked preexisting local account keeps its original password login.
        self.gamota_user_id.is_some()
            && self.username.strip_prefix("gm_").is_some_and(|suffix| {
                suffix.len() == 32 && suffix.bytes().all(|byte| byte.is_ascii_hexdigit())
            })
    }
}

#[derive(Debug, Clone)]
pub struct GateTicket {
    pub account_id: u64,
    pub token: String,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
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

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct GiftcodeRecord {
    pub code: String,
    pub items: Vec<Value>,
    pub linh_thach: i64,
    pub ngoc: i64,
    pub max_uses: i64,
    pub used_by: Vec<u64>,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default, PartialEq)]
pub struct PersistentDb {
    /// PostgreSQL commit revision; stale snapshot writers cannot replace newer state.
    #[serde(default)]
    pub revision: u64,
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
    /// Server-owned event rounds, immutable final boards and milestone receipts.
    #[serde(default)]
    pub liveops_state: HashMap<String, Value>,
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
    /// Last real HP damage from each account during this monster life.
    pub damage_contributors: HashMap<u64, i64>,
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
    /// Authoritative Chiến Trường side; never read from a client packet.
    pub war_side: Option<u8>,
    pub war_rank: Option<u8>,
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

    #[test]
    fn generated_stat_and_item_floats_round_trip_exactly_through_storage_and_packets() {
        // Real derived Jade values previously changed by one ULP on JSON reload.
        let ch = json!({"stats":{"aspd":1.3274896000000003,"dmgPct":0.047439999999999996},
            "inventory":[{"id":"wp_thaiHu_1","aff":[["crit",0.1_f64 + 0.2_f64]]}]});
        let mut db = PersistentDb::default();
        db.characters.insert(1, ch.clone());
        let disk: PersistentDb = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
        assert_eq!(disk.characters[&1], ch);
        let packet = json!({"type":"me","data":ch});
        let wire: Value = serde_json::from_str(&packet.to_string()).unwrap();
        assert_eq!(wire, packet);
    }

    pub(crate) fn state() -> Arc<AppState> {
        // Build isolated state from fixtures in the consolidated SQL seed.
        let directory = std::env::temp_dir().join(format!("thiendao-test-{}", Uuid::new_v4()));
        std::fs::create_dir_all(directory.join("data")).unwrap();
        AppState::load_with_catalog_overrides(directory, crate::catalog::test_documents()).unwrap()
    }

    fn base_catalogs_from_files(_data_dir: &Path) -> HashMap<String, Value> {
        crate::catalog::test_documents()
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
            war_side: None,
            war_rank: None,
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
            let (first, second, third) =
                tokio::join!(state.save_db(), state.save_db(), state.save_db());
            first.unwrap();
            second.unwrap();
            third.unwrap();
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
        state.save_db().await.unwrap();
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

    #[tokio::test]
    async fn quest_rewards_and_power_race_share_the_finalized_character_commit() {
        let mut state = state();
        let quest = json!({"id":"auto_attr_reward","autoAccept":true,"autoComplete":true,
            "objectives":[{"kind":"attr","count":1}],
            "rewards":{"linhThach":777,"tuVi":50000}});
        let inner = Arc::get_mut(&mut state).unwrap();
        inner.quests_catalog = vec![quest.clone()];
        inner.quests_by_id = HashMap::from([("auto_attr_reward".into(), quest)]);
        inner.mechanics_raw["liveopsEvents"] = json!([{
            "id":"power_race","kind":"rank","count":"powerUp",
            "from":"2020-01-01 00:00","to":"2035-01-01 23:59",
            "rank":{"min":1,"top":[{"upTo":1,"reward":{"khoa":1}}]}
        }]);
        let mut ch = state.initial_char_template.clone();
        ch["realm"] = json!(0);
        ch["layer"] = json!(1);
        ch["tuVi"] = json!(0);
        ch["attrs"] = json!({"canCot":0,"lucDao":0,"thanPhap":0,"linhThuc":0});
        ch["quests"] = json!({"done":[],"active":{},"daily":{},"lv":{}});
        ch["welfare"] = json!({"ev":{}});
        state.recalculate_character_stats(&mut ch);
        let old_power = ch["power"].as_i64().unwrap();
        let old_money = ch["linhThach"].as_i64().unwrap_or(0);
        state.db.write().await.characters.insert(1, ch);
        let response = state
            .mutate_persisted_finalized(
                |db| {
                    let ch = db.characters.get_mut(&1).unwrap();
                    ch["attrs"]["canCot"] = json!(1);
                    state.recalculate_character_stats(ch);
                    Ok(Value::Null)
                },
                |db, response| *response = db.characters[&1].clone(),
            )
            .await
            .unwrap();
        let db = state.db.read().await;
        let committed = &db.characters[&1];
        assert_eq!(&response, committed);
        assert_eq!(committed["linhThach"], old_money + 777);
        assert!(committed["layer"].as_i64().unwrap() > 1);
        assert!(committed["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("auto_attr_reward")));
        let gained = committed["power"].as_i64().unwrap() - old_power;
        assert!(gained > 0);
        assert_eq!(committed["welfare"]["ev"]["power_race"]["n"], gained);
        let board = db
            .liveops_state
            .values()
            .find(|board| board["ev"] == "power_race")
            .unwrap();
        assert_eq!(board["rows"][0]["value"], gained);
        assert_eq!(board["rows"][0]["power"], committed["power"]);
    }

    #[tokio::test]
    async fn derived_story_progress_is_durable_and_rolls_back_with_the_action() {
        let state = state();
        let mut ch = state
            .build_new_character(1, "Quest Durable", "thaiHu", &json!({}), "kim")
            .await;
        ch["quests"] = json!({"done":["c1_nhapMon"],"active":{"c1_hocVo":[0,0,0,0]}});
        ch["tamPhap"] = json!({"cur":0,"pages":[{}]});
        state.db.write().await.characters.insert(1, ch);
        state.save_db().await.unwrap();
        state
            .mutate_persisted(|db| {
                db.characters.get_mut(&1).unwrap()["tamPhap"]["pages"][0]["patk"] = json!(1);
                Ok(())
            })
            .await
            .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["quests"]["active"]["c1_hocVo"][2],
            1
        );
        let persisted: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(
            persisted.characters[&1]["quests"]["active"]["c1_hocVo"][2],
            1
        );
        let before = state.db.read().await.clone();
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&1).unwrap();
                ch["attrs"]["str"] = json!(1);
                Ok(())
            })
            .await
            .is_err());
        assert_eq!(*state.db.read().await, before);
    }

    #[tokio::test]
    async fn movement_reach_rewards_and_soul_interruption_share_the_coordinate_commit() {
        let state = state();
        let mut ch = state
            .build_new_character(1, "Quest Walker", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["map"] = json!("lacPhong");
        ch["instance"] = json!("");
        ch["x"] = json!(32.5);
        ch["y"] = json!(40.);
        ch["quests"] = json!({"done":["c1_coMo"],"active":{"c2_nhanLenh":[0]}});
        ch["soulChannel"] = json!({"kind":"capture","id":"2:marker","until":i64::MAX});
        let initial_stones = ch["linhThach"].as_i64().unwrap_or(0);
        state.db.write().await.characters.insert(1, ch);
        state.save_db().await.unwrap();
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        assert!(state.commit_player_position(1, 32.5, 44.5).await.is_err());
        assert_eq!(*state.db.read().await, before);
        tokio::fs::remove_dir(&blocked).await.unwrap();
        state.commit_player_position(1, 32.5, 44.5).await.unwrap();
        let after = state.db.read().await.characters[&1].clone();
        assert!(after["soulChannel"].is_null());
        assert!(after["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("c2_nhanLenh")));
        assert_eq!(after["linhThach"], initial_stones + 300);
        state.commit_player_position(1, 32.5, 44.5).await.unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["linhThach"],
            initial_stones + 300
        );
        let persisted: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&1], after);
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
    fn sql_catalog_table_override_is_used_after_restart() {
        let state = state();
        let tables = state.base_dir.join("database/tables");
        std::fs::create_dir_all(&tables).unwrap();
        let mut maps = serde_json::to_value(&state.maps).unwrap();
        maps["vanKhe"]["w"] = json!(123);
        std::fs::write(tables.join("maps.json"), serde_json::to_vec(&maps).unwrap()).unwrap();
        let mut documents = crate::catalog::test_documents();
        documents.insert("maps".into(), maps);
        let reopened =
            AppState::load_with_catalog_overrides(state.base_dir.clone(), documents).unwrap();
        assert_eq!(reopened.maps["vanKhe"]["w"], 123);
    }

    #[test]
    fn postgres_catalog_overrides_are_authoritative_and_missing_rows_use_static_data() {
        let state = state();
        let tables = state.base_dir.join("database/tables");
        std::fs::create_dir_all(&tables).unwrap();
        std::fs::write(
            tables.join("maps.json"),
            serde_json::to_vec(&json!({
                "vanKhe": {"id":"vanKhe","name":"Stale local map","w":777}
            }))
            .unwrap(),
        )
        .unwrap();

        let base_catalogs = base_catalogs_from_files(&state.data_dir);
        let from_static =
            AppState::load_with_catalog_overrides(state.base_dir.clone(), base_catalogs.clone())
                .unwrap();
        assert_ne!(from_static.maps["vanKhe"]["w"], 777);

        let sql_maps = json!({
            "vanKhe": {"id":"vanKhe","name":"SQL map","w":456}
        });
        let from_sql = AppState::load_with_catalog_overrides(
            state.base_dir.clone(),
            base_catalogs
                .into_iter()
                .chain([("maps".to_owned(), sql_maps)])
                .collect(),
        )
        .unwrap();
        assert_eq!(from_sql.maps["vanKhe"]["w"], 456);
        assert_eq!(from_sql.maps["vanKhe"]["name"], "SQL map");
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
    #[cfg(test)]
    fail_persist_for_tests: AtomicBool,
    pub maps: HashMap<String, Value>,
    pub map_terrain: HashMap<String, crate::map_terrain::MapTerrain>,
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
    pub gamota_config: RwLock<crate::gamota::GamotaConfig>,
    pub token_to_account: DashMap<String, u64>,
    pub active_sessions: DashMap<u64, String>,
    /// Optional device hint for public social anti-clone rules, never auth.
    pub session_devices: DashMap<String, String>,
    pub(crate) mentor_notifications: DashMap<u64, ()>,
    pub tickets: DashMap<String, GateTicket>,
    pub rooms: DashMap<String, Arc<RwLock<MapRoom>>>,
    /// Latest movement patch per room/session waiting for the next authoritative
    /// tick. Movement is still committed before it enters this queue; the queue
    /// only coalesces the room-wide notification to avoid one broadcast per
    /// client input.
    pub pending_motion: std::sync::Mutex<HashMap<String, serde_json::Map<String, Value>>>,
    pub voice_blobs: Mutex<crate::voice_cache::VoiceCache>,
    pub session_counter: AtomicU64,
    pub(crate) socket_lifecycle: socket_lifecycle::SocketLifecycle,
}

impl AppState {
    pub fn load(base_dir: PathBuf) -> Result<Arc<Self>> {
        #[cfg(test)]
        return Self::load_internal(base_dir, Some(crate::catalog::test_documents()));
        #[cfg(not(test))]
        anyhow::bail!(
            "Catalogs must be loaded from PostgreSQL before constructing state at {}",
            base_dir.display()
        )
    }

    /// Builds state using catalog documents already selected by PostgreSQL.
    /// Required SQL documents are validated before building gameplay indexes.
    pub fn load_with_catalog_overrides(
        base_dir: PathBuf,
        catalog_overrides: HashMap<String, Value>,
    ) -> Result<Arc<Self>> {
        Self::load_internal(base_dir, Some(catalog_overrides))
    }

    fn load_internal(
        base_dir: PathBuf,
        catalog_overrides: Option<HashMap<String, Value>>,
    ) -> Result<Arc<Self>> {
        let web_dir = base_dir.join("web");
        let data_dir = base_dir.join("data");
        let catalog_overrides = catalog_overrides.context("PostgreSQL catalogs are required")?;
        crate::catalog::validate(&catalog_overrides)?;
        #[cfg(not(test))]
        let server_cfg = ServerConfig::default();
        #[cfg(test)]
        let server_cfg = ServerConfig::load_or_default(&data_dir.join("server_config.json"))?;
        #[cfg(not(test))]
        let sepay_config = crate::routes::payment::SepayConfig::default();
        #[cfg(test)]
        let sepay_config = crate::routes::payment::SepayConfig::load(&data_dir)?;

        let mut mm_raw = catalog_overrides["tkl_full_maps_monsters_quests_npcs"].clone();
        let mut mech_raw = catalog_overrides["tkl_full_mechanics"].clone();
        // Admin catalog edits become authoritative on restart, consistently
        // across every table actually loaded by the game server.
        for table in ["maps", "monsters", "quests", "npcs"] {
            let data = catalog_overrides.get(table).cloned();
            if let Some(data) = data {
                mm_raw[table] = data.get(table).cloned().unwrap_or(data);
            }
        }
        for (table, key) in [
            ("sects", "sects"),
            ("realms", "realms"),
            ("skills", "skills"),
        ] {
            let data = catalog_overrides.get(table).cloned();
            if let Some(data) = data {
                mech_raw[key] = data.get(table).cloned().unwrap_or(data);
            }
        }
        let items_override = catalog_overrides.get("items").cloned();
        let items_raw: Value = if let Some(v) = items_override {
            if v.get("items").is_some() {
                v
            } else {
                json!({"items": v})
            }
        } else {
            catalog_overrides["tkl_full_items"].clone()
        };
        let initial_char_template = catalog_overrides["initial_character_template"].clone();

        let mut maps = HashMap::new();
        if let Some(obj) = mm_raw.get("maps").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                maps.insert(k.clone(), v.clone());
            }
        }
        maps.entry("hoangLangBiKho".into())
            .or_insert_with(crate::systems::hoang_lang_secret::map_definition);
        let map_terrain = crate::map_terrain::load_terrain(&maps);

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

        let shop_public = &catalog_overrides["shop_public_data"];
        if let Some(overrides) = shop_public["itemOverrides"].as_object() {
            for (id, item) in overrides {
                items_catalog.insert(id.clone(), item.clone());
            }
        }

        #[cfg(not(test))]
        let mut db = PersistentDb::default();
        #[cfg(test)]
        let mut db = load_runtime_db(&data_dir, std::env::var_os("DATABASE_URL").is_some())?;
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
            #[cfg(test)]
            fail_persist_for_tests: AtomicBool::new(false),
            config: RwLock::new(server_cfg),
            maps,
            map_terrain,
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
            gamota_config: RwLock::new(crate::gamota::GamotaConfig::from_env()),
            token_to_account,
            active_sessions: DashMap::new(),
            session_devices: DashMap::new(),
            mentor_notifications: DashMap::new(),
            tickets: DashMap::new(),
            rooms: DashMap::new(),
            pending_motion: std::sync::Mutex::new(HashMap::new()),
            voice_blobs: Mutex::new(crate::voice_cache::VoiceCache::default()),
            session_counter: AtomicU64::new(1),
            socket_lifecycle: socket_lifecycle::SocketLifecycle::new(),
        }))
    }

    /// Stop socket upgrades and command admission while current handlers finish.
    pub(crate) fn begin_socket_shutdown(&self) {
        self.socket_lifecycle.begin_shutdown();
    }

    pub(crate) fn socket_shutdown_receiver(&self) -> tokio::sync::watch::Receiver<bool> {
        self.socket_lifecycle.shutdown_receiver()
    }

    /// Includes pre-join upgrades, in-flight commands and disconnect checkpoints.
    pub(crate) async fn wait_for_sockets(&self) -> anyhow::Result<()> {
        self.socket_lifecycle.wait_drained().await
    }

    pub(crate) fn quest_reward_multiplier(&self) -> f64 {
        f64::from_bits(self.quest_reward_rate_bits.load(Ordering::Relaxed))
    }

    pub(crate) fn set_quest_reward_multiplier(&self, multiplier: f64) {
        debug_assert!(multiplier.is_finite() && (0.0..=1000.0).contains(&multiplier));
        self.quest_reward_rate_bits
            .store(multiplier.to_bits(), Ordering::Relaxed);
    }

    #[cfg(test)]
    pub(crate) fn set_test_persist_failure(&self, fail: bool) {
        self.fail_persist_for_tests.store(fail, Ordering::SeqCst);
    }

    /// Connect the authoritative SQL store and reload runtime/configuration.
    pub async fn initialize_storage(&self) -> Result<()> {
        let Ok(database_url) = std::env::var("DATABASE_URL") else {
            anyhow::bail!("DATABASE_URL is required; local file persistence is disabled");
        };
        if database_url.trim().is_empty() {
            anyhow::bail!("DATABASE_URL is set but empty");
        }

        let repository = if let Some(repository) = self.storage.read().await.clone() {
            repository
        } else {
            #[cfg(test)]
            {
                std::sync::Arc::new(crate::storage::PgRepository::connect(&database_url).await?)
            }
            #[cfg(not(test))]
            {
                anyhow::bail!("PostgreSQL authority must be acquired before loading mutable state");
            }
        };
        match repository.load().await? {
            Some(persisted) => *self.db.write().await = persisted,
            None => {
                let mut db = self.db.write().await;
                db.revision = repository.store(&db).await?;
            }
        }
        let cfg = repository
            .load_server_config()
            .await?
            .context("PostgreSQL server configuration is missing; apply database.sql")?;
        cfg.validate()?;
        self.set_quest_reward_multiplier(cfg.rates.tu_vi_quest_multiplier);
        *self.config.write().await = cfg;

        let sepay_config = repository
            .load_sepay_config()
            .await?
            .context("PostgreSQL SePay configuration is missing; apply database.sql")?;
        *self.sepay_config.write().await = sepay_config;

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
            #[cfg(test)]
            return config.save(&self.data_dir.join("server_config.json"));
            #[cfg(not(test))]
            anyhow::bail!("PostgreSQL storage has not been initialized")
        }
    }

    pub async fn save_db(&self) -> Result<()> {
        // This explicit flush is for bootstrap/shutdown and test fixtures. Game
        // operations must use mutate_persisted so failure also rejects the action.
        let _save_guard = self.save_lock.lock().await;
        let mut db = self.db.write().await;
        db.revision = self.persist_db_snapshot(&db).await?;
        Ok(())
    }

    /// Persist a state change before reporting it as successful. The save lock
    /// serializes local writers; PostgreSQL serializes the same operation across
    /// processes. Only committed drafts become visible through the memory cache.
    pub async fn mutate_persisted<T, F>(&self, change: F) -> Result<T>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
    {
        self.mutate_persisted_with_documents(change, None, None)
            .await
    }

    /// Persist one moving character without cloning the world. Movement may
    /// cancel a Soul channel or satisfy a reach objective; those changes share
    /// the same character commit as its coordinates.
    pub async fn commit_player_position(&self, account_id: u64, x: f64, y: f64) -> Result<()> {
        self.commit_player_position_with_progress(account_id, x, y)
            .await
            .map(|_| ())
    }

    pub(crate) async fn commit_player_position_with_progress(
        &self,
        account_id: u64,
        x: f64,
        y: f64,
    ) -> Result<Option<Value>> {
        anyhow::ensure!(x.is_finite() && y.is_finite(), "Invalid player position");
        let waiting_since = std::time::Instant::now();
        let _save_guard = self.save_lock.lock().await;
        crate::storage::record_save_lock_wait("movement", waiting_since.elapsed());
        if let Some(repository) = self.storage.read().await.clone() {
            return repository
                .commit_player_position(account_id, x, y, &self.db, |character| {
                    crate::systems::quest_progress::refresh_after_movement(self, character);
                    if let Err(error) = crate::systems::thuong_hoi::refresh_after_movement(
                        self,
                        character,
                        Utc::now().timestamp_millis(),
                    ) {
                        tracing::warn!(%error, account_id, "Could not advance trade-order reach objective");
                    }
                })
                .await;
        }

        #[cfg(test)]
        {
            // The file adapter exists only for isolated legacy test fixtures.
            let mut db = self.db.write().await;
            let mut draft = db.clone();
            let character = draft
                .characters
                .get_mut(&account_id)
                .context("Player character does not exist")?;
            anyhow::ensure!(character.is_object(), "Invalid player character");
            let moved = character["x"].as_f64() != Some(x) || character["y"].as_f64() != Some(y);
            if moved {
                crate::systems::soul::cancel_character_channel(character);
            }
            character["x"] = json!(x);
            character["y"] = json!(y);
            if moved {
                crate::systems::quest_progress::refresh_after_movement(self, character);
                if let Err(error) = crate::systems::thuong_hoi::refresh_after_movement(
                    self,
                    character,
                    Utc::now().timestamp_millis(),
                ) {
                    tracing::warn!(%error, account_id, "Could not advance trade-order reach objective");
                }
            }
            let progression = db
                .characters
                .get(&account_id)
                .is_some_and(|before| {
                    before["quests"] != character["quests"]
                        || before["thuongHoi"] != character["thuongHoi"]
                })
                .then(|| character.clone());
            self.persist_test_snapshot_and_documents(
                &mut draft,
                crate::storage::RuntimeDocuments::Configurations {
                    server: None,
                    sepay: None,
                },
            )
            .await?;
            *db = draft;
            Ok(progression)
        }
        #[cfg(not(test))]
        anyhow::bail!("PostgreSQL storage has not been initialized")
    }

    /// Prepare packets/room state from the final canonical draft before SQL
    /// staging. Publication after COMMIT must contain no extra await point.
    pub(crate) async fn mutate_persisted_finalized<T, F, P>(
        &self,
        change: F,
        finalize: P,
    ) -> Result<T>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
        P: FnOnce(&PersistentDb, &mut T),
    {
        self.mutate_persisted_documents(
            change,
            crate::storage::RuntimeDocuments::Configurations {
                server: None,
                sepay: None,
            },
            finalize,
        )
        .await
    }

    pub async fn mutate_persisted_with_documents<T, F>(
        &self,
        change: F,
        server: Option<&ServerConfig>,
        sepay: Option<&crate::routes::payment::SepayConfig>,
    ) -> Result<T>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
    {
        self.mutate_persisted_documents(
            change,
            crate::storage::RuntimeDocuments::Configurations { server, sepay },
            |_, _| {},
        )
        .await
    }

    pub async fn mutate_persisted_with_catalog_row<T, F>(
        &self,
        change: F,
        name: &str,
        key: &str,
        value: &Value,
    ) -> Result<T>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
    {
        self.mutate_persisted_documents(
            change,
            crate::storage::RuntimeDocuments::CatalogRow { name, key, value },
            |_, _| {},
        )
        .await
    }

    async fn mutate_persisted_documents<T, F, P>(
        &self,
        change: F,
        documents: crate::storage::RuntimeDocuments<'_>,
        finalize: P,
    ) -> Result<T>
    where
        F: FnOnce(&mut PersistentDb) -> Result<T>,
        P: FnOnce(&PersistentDb, &mut T),
    {
        let waiting_since = std::time::Instant::now();
        let _save_guard = self.save_lock.lock().await;
        crate::storage::record_save_lock_wait("mutation", waiting_since.elapsed());
        #[cfg(test)]
        anyhow::ensure!(
            !self.fail_persist_for_tests.load(Ordering::SeqCst),
            "Injected persistence failure"
        );
        let change = |committed: &PersistentDb, db: &mut PersistentDb| {
            let now = Utc::now().timestamp_millis();
            let before = crate::systems::liveops::before_mutation(self, committed, db, now)?;
            let mut result = change(db)?;
            let mentor_updates = crate::systems::mentor_progression::settle(self, db, now)?;
            let (quest_day, quest_week) = crate::systems::quest_progress::periods(now);
            for (account_id, ch) in &mut db.characters {
                // Reuse the repository's immutable rollback snapshot. Compare
                // only inputs to derived quest objectives; HP/effects, chat,
                // and idle room ticks must not rescan every quest or item bag.
                let previous = committed.characters.get(account_id);
                let changed = previous.is_none_or(|previous| {
                    [
                        "quests",
                        "realm",
                        "layer",
                        "inventory",
                        "overflow",
                        "equipment",
                        "skills",
                        "tamPhap",
                        "attrs",
                        "map",
                        "instance",
                        "x",
                        "y",
                        "tower",
                        "dv",
                        "lk",
                        "tt",
                        "svActivityDone",
                        "gv",
                        "root",
                        "thuongHoi",
                    ]
                    .iter()
                    .any(|key| previous.get(*key) != ch.get(*key))
                });
                let period_due = self.active_sessions.contains_key(account_id)
                    && ch["quests"].is_object()
                    && (ch["quests"]["_periods"]["day"] != quest_day
                        || ch["quests"]["_periods"]["week"] != quest_week);
                if changed || period_due {
                    crate::systems::quest_progress::refresh(self, ch);
                }
            }
            crate::systems::liveops::after_mutation(self, &before, db, now)?;
            finalize(db, &mut result);
            Ok((result, mentor_updates))
        };
        if let Some(repository) = self.storage.read().await.clone() {
            return repository
                .mutate_and_publish(change, documents, &self.db)
                .await
                .map(|(result, affected)| {
                    crate::systems::mentor_progression::queue(self, affected);
                    result
                });
        }

        #[cfg(test)]
        {
            let mut db = self.db.write().await;
            let mut draft = db.clone();
            let (result, affected) = change(&db, &mut draft)?;
            self.persist_test_snapshot_and_documents(&mut draft, documents)
                .await?;
            *db = draft;
            crate::systems::mentor_progression::queue(self, affected);
            Ok(result)
        }
        #[cfg(not(test))]
        anyhow::bail!("PostgreSQL storage has not been initialized")
    }

    async fn persist_db_snapshot(&self, snapshot: &PersistentDb) -> Result<u64> {
        if let Some(repository) = self.storage.read().await.clone() {
            return repository.store(snapshot).await;
        }
        #[cfg(test)]
        {
            // Legacy fault-injection fixtures stay isolated from production storage.
            use tokio::io::AsyncWriteExt;
            let bytes = serde_json::to_vec_pretty(snapshot)?;
            let temporary = self.data_dir.join("runtime_db.json.tmp");
            let mut file = tokio::fs::File::create(&temporary).await?;
            file.write_all(&bytes).await?;
            file.sync_all().await?;
            drop(file);
            tokio::fs::rename(temporary, self.data_dir.join("runtime_db.json")).await?;
            Ok(snapshot.revision)
        }
        #[cfg(not(test))]
        anyhow::bail!("PostgreSQL storage has not been initialized")
    }

    #[cfg(test)]
    async fn persist_test_snapshot_and_documents(
        &self,
        snapshot: &mut PersistentDb,
        documents: crate::storage::RuntimeDocuments<'_>,
    ) -> Result<()> {
        use tokio::io::AsyncWriteExt;

        let mut changes = vec![(
            self.data_dir.join("runtime_db.json"),
            self.data_dir.join("runtime_db.json.tmp"),
            serde_json::to_vec_pretty(snapshot)?,
        )];
        let mut document = |path: PathBuf, bytes: Vec<u8>| {
            let temporary = path.with_extension(format!("{}.tmp", Uuid::new_v4().simple()));
            changes.push((path, temporary, bytes));
        };
        match documents {
            crate::storage::RuntimeDocuments::Configurations { server, sepay } => {
                if let Some(config) = server {
                    config.validate()?;
                    document(
                        self.data_dir.join("server_config.json"),
                        serde_json::to_vec_pretty(config)?,
                    );
                }
                if let Some(config) = sepay {
                    config.validate()?;
                    document(
                        self.data_dir.join("sepay_config.json"),
                        serde_json::to_vec_pretty(config)?,
                    );
                }
            }
            crate::storage::RuntimeDocuments::CatalogRow { name, key, value } => {
                crate::storage::validate_catalog_name(name)?;
                let path = self
                    .base_dir
                    .join("database/tables")
                    .join(format!("{name}.json"));
                let mut payload: Value = serde_json::from_slice(&tokio::fs::read(&path).await?)?;
                crate::storage::validate_catalog_payload(&payload)?;
                anyhow::ensure!(
                    !key.is_empty() && key.len() <= 128,
                    "Invalid editable catalog row key"
                );
                anyhow::ensure!(
                    crate::storage::replace_catalog_row(&mut payload, key, value.clone()),
                    "Editable catalog row does not exist"
                );
                document(path, serde_json::to_vec_pretty(&payload)?);
            }
        }

        // Stage every file first. Failure fixtures for any document must leave
        // the runtime file and all other documents exactly as they were.
        let mut staged = Vec::new();
        for (path, temporary, bytes) in changes {
            let previous = match tokio::fs::read(&path).await {
                Ok(bytes) => Some(bytes),
                Err(error) if error.kind() == std::io::ErrorKind::NotFound => None,
                Err(error) => {
                    for (_, temporary, _) in &staged {
                        let _ = tokio::fs::remove_file(temporary).await;
                    }
                    return Err(error.into());
                }
            };
            let mut options = tokio::fs::OpenOptions::new();
            options.write(true).create(true).truncate(true);
            #[cfg(unix)]
            options.mode(0o600);
            let staged_file = async {
                let mut file = options.open(&temporary).await?;
                file.write_all(&bytes).await?;
                file.sync_all().await?;
                Ok::<_, anyhow::Error>(())
            }
            .await;
            if let Err(error) = staged_file {
                for (_, temporary, _) in &staged {
                    let _ = tokio::fs::remove_file(temporary).await;
                }
                return Err(error);
            }
            staged.push((path, temporary, previous));
        }

        for (index, (path, temporary, _)) in staged.iter().enumerate() {
            if let Err(error) = tokio::fs::rename(temporary, path).await {
                for (path, _, previous) in &staged[..index] {
                    if let Some(bytes) = previous {
                        tokio::fs::write(path, bytes).await?;
                    } else {
                        tokio::fs::remove_file(path).await?;
                    }
                }
                for (_, temporary, _) in &staged[index..] {
                    let _ = tokio::fs::remove_file(temporary).await;
                }
                return Err(error.into());
            }
        }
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
        // Release the database before reading rooms: combat commits acquire
        // the room first, then the database, in the opposite order.
        let scheduled_bosses = {
            let db = self.db.read().await;
            let mut views = HashMap::new();
            for (map_id, map) in &self.maps {
                for spawn in map["spawns"].as_array().into_iter().flatten() {
                    let Some(kind) = spawn["monster"].as_str() else {
                        continue;
                    };
                    if let Some(view) =
                        crate::systems::world_boss::view_in_db(self, &db, map_id, kind, now_ms)
                    {
                        views.insert((map_id.clone(), kind.to_owned()), view);
                    }
                }
            }
            views
        };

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

                let mut entry = json!({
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
                    "endsAt": 0,
                    "killer": killer,
                    "line": 1
                });
                if let Some(view) = scheduled_bosses
                    .get(&(map_id.clone(), kind.to_owned()))
                    .and_then(Value::as_object)
                {
                    for (key, value) in view {
                        entry[key] = value.clone();
                    }
                }
                entry["up"] = entry["alive"].clone();
                bosses.push((level, entry));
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
                crate::ws::add_item_to_inventory_or_mail(
                    self,
                    &mut starter_items,
                    id,
                    qty,
                    false,
                    chrono::Utc::now().timestamp_millis(),
                )
                .unwrap_or_else(
                    |error| tracing::warn!(%error, item_id = id, "Could not grant starter item"),
                );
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
            if let Some(overflow_mail) = starter_items.get("mail").and_then(Value::as_array) {
                if let Some(mail) = obj.get_mut("mail").and_then(Value::as_array_mut) {
                    mail.extend(overflow_mail.iter().cloned());
                }
            }
        }
        self.recalculate_character_stats(&mut ch);
        let max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(249);
        let max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(90);
        ch["hp"] = json!(max_hp);
        ch["mp"] = json!(max_mp);
        ch
    }

    pub fn recalculate_character_stats(&self, ch: &mut Value) {
        crate::systems::cultivation::ensure_sword_unlock(ch);
        crate::systems::inventory_smith::initialize_jade_glyphs(self, ch);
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
        let war_title = crate::systems::war::title_bonus(ch, Utc::now().timestamp_millis());
        *modifiers.entry("maxHpPct".into()).or_default() += war_title;
        *modifiers.entry("dmgPct".into()).or_default() += war_title;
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
        let gear_patk = modifier("patk");
        let gear_matk = modifier("matk");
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
            "speed": 4.6 * (1.0 + modifier("speedPct"))
                * crate::systems::companion_home::sword_runtime::speed_multiplier(
                    ch, Utc::now().timestamp_millis(),
                ),
            "dmgPct": modifier("dmgPct"),
            "dmgTakenPct": modifier("dmgTakenPct"),
            "lifesteal": modifier("lifesteal"),
            "reflect": modifier("reflect"),
            "healPct": modifier("healPct"),
            "hpRegen": ((4 + realm * 3) as f64 + modifier("hpRegen")).round().max(0.0) as i64,
            "mpRegen": ((2 + realm * 2) as f64 + modifier("mpRegen")).round().max(0.0) as i64,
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
                    // A scheduled boss becomes live only when the world
                    // transaction projects its durable event ledger.
                    let initial_hp = if is_world_boss { 0 } else { max_hp };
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
                                hp: initial_hp,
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
                                damage_contributors: HashMap::new(),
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

#[cfg(test)]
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
