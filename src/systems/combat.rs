use super::combat_effects::{self as effects, DotSource};
use crate::config::ServerConfig;
use crate::state::{AppState, MapRoom, PersistentDb};
use crate::ws::{
    add_item_to_inventory, broadcast_room_packet, check_auto_layer_up,
    record_monster_kill_for_quests, record_quest_event, reject_action, send_room_msg,
    serialize_monster, serialize_player_entity,
};
use chrono::Utc;
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

#[path = "combat_zones.rs"]
mod zones;
pub(crate) use zones::schedule_skill_zone;
#[path = "combat_payloads.rs"]
mod payloads;
pub(crate) use payloads::schedule as schedule_skill_payloads;

#[derive(Debug, Clone)]
pub struct SkillPulse {
    pub session_id: String,
    pub account_id: u64,
    pub skill_id: String,
    pub target: Option<String>,
    pub center_x: f64,
    pub center_y: f64,
    pub dir: f64,
    pub execute_at: i64,
    /// Fully transformed private skill definition from the initial cast.
    pub definition: Option<Value>,
    /// Learned level captured with definition; live combat stats remain live.
    pub learned_level: Option<i64>,
}

#[derive(Debug, Clone)]
pub struct DotKill {
    pub monster_id: String,
    pub kind: String,
    pub is_boss: bool,
    pub tu_vi: i64,
    pub linh_thach: (i64, i64),
    pub drops: Vec<Value>,
    pub gear_drop: Option<Value>,
    pub killer_account_id: u64,
    pub killer_name: String,
}

#[derive(Debug, Clone)]
pub struct DotKillReward {
    pub account_id: u64,
    pub character: Value,
    pub drops: Vec<(String, i64)>,
}

pub(crate) fn monster_respawn_at(
    monster: &crate::state::MonsterInstance,
    now: i64,
    multiplier: f64,
) -> i64 {
    if monster.respawn_ms < 0 {
        return 0;
    }
    now.saturating_add(((monster.respawn_ms as f64) * multiplier).round() as i64)
        .max(now.saturating_add(1500))
}

/// Resolve one DOT-attributed monster kill using the same configured reward,
/// quest, boss-record, and breakthrough path as direct skill kills.
pub async fn grant_dot_kill(state: &Arc<AppState>, kill: DotKill) -> Option<DotKillReward> {
    let cfg = state.config.read().await.clone();
    let account_id = kill.killer_account_id;
    let monster_id = kill.monster_id.clone();
    match state
        .mutate_persisted(|db| Ok(grant_dot_kill_in_db(state, db, kill, &cfg)))
        .await
    {
        Ok(reward) => reward,
        Err(error) => {
            tracing::error!(%error, account_id, %monster_id, "Could not commit DOT kill reward");
            None
        }
    }
}

pub(crate) fn grant_dot_kill_in_db(
    state: &AppState,
    db: &mut PersistentDb,
    kill: DotKill,
    cfg: &ServerConfig,
) -> Option<DotKillReward> {
    let sect = db
        .characters
        .get(&kill.killer_account_id)
        .and_then(|ch| ch["sect"].as_str())
        .unwrap_or("thaiHu")
        .to_owned();
    let tv = ((kill.tu_vi as f64) * cfg.rates.tu_vi_kill_multiplier)
        .round()
        .max(1.0) as i64;
    let (lt, drops) = {
        let mut rng = rand::thread_rng();
        let raw_lt = rng.gen_range(kill.linh_thach.0..=kill.linh_thach.1.max(kill.linh_thach.0));
        let lt = ((raw_lt as f64) * cfg.rates.linh_thach_drop_multiplier)
            .round()
            .max(1.0) as i64;
        let mut drops = Vec::new();
        for drop in &kill.drops {
            let chance = (drop.get("chance").and_then(Value::as_f64).unwrap_or(0.25)
                * cfg.rates.item_drop_chance_multiplier)
                .clamp(0.0, 1.0);
            if rng.gen_bool(chance) {
                if let Some(item) = drop.get("item").and_then(Value::as_str) {
                    let qty = if let Some(range) = drop.get("qty").and_then(Value::as_array) {
                        let min = range.first().and_then(Value::as_i64).unwrap_or(1);
                        let max = range.get(1).and_then(Value::as_i64).unwrap_or(min);
                        rng.gen_range(min..=max.max(min))
                    } else {
                        1
                    };
                    drops.push((item.to_owned(), qty.max(1)));
                }
            }
        }
        if let Some(gear) = &kill.gear_drop {
            let chance = (gear.get("chance").and_then(Value::as_f64).unwrap_or(0.0)
                * cfg.rates.item_drop_chance_multiplier)
                .clamp(0.0, 1.0);
            if rng.gen_bool(chance) {
                let tier = gear.get("tier").and_then(Value::as_i64).unwrap_or(1);
                let slots = ["weapon", "robe", "belt", "boots", "pendant", "ring"];
                let slot = slots[rng.gen_range(0..slots.len())];
                let item = if slot == "weapon" {
                    format!("wp_{sect}_{tier}")
                } else {
                    format!("{slot}_{tier}")
                };
                if state.items_catalog.contains_key(&item) {
                    drops.push((item, 1));
                }
            }
        }
        (lt, drops)
    };

    let extra_rate = db.tu_vi_rate.max(1.0);
    let character = {
        let ch = db.characters.get_mut(&kill.killer_account_id)?;
        ch["tuVi"] = json!(ch
            .get("tuVi")
            .and_then(Value::as_i64)
            .unwrap_or(0)
            .saturating_add((tv as f64 * extra_rate).round() as i64));
        ch["linhThach"] = json!(ch
            .get("linhThach")
            .and_then(Value::as_i64)
            .unwrap_or(0)
            .saturating_add(lt));
        for (item_id, qty) in &drops {
            add_item_to_inventory(state, ch, item_id, *qty, false);
        }
        record_monster_kill_for_quests(state, ch, &kill.kind);
        if kill.is_boss {
            if !ch.get("record").is_some_and(Value::is_object) {
                ch["record"] = json!({"bosses":0,"bossKills":{}});
            }
            ch["record"]["bosses"] = json!(ch["record"]["bosses"]
                .as_i64()
                .unwrap_or(0)
                .saturating_add(1));
            ch["record"]["bossKills"][&kill.kind] = json!(ch["record"]["bossKills"][&kill.kind]
                .as_i64()
                .unwrap_or(0)
                .saturating_add(1));
        }
        check_auto_layer_up(state, ch);
        ch.clone()
    };
    Some(DotKillReward {
        account_id: kill.killer_account_id,
        character,
        drops,
    })
}

/// World coordinates are measured in tiles. Keep damage selection identical
/// to the telegraph geometry sent to the renderer, including the ring's hole.
pub fn shape_contains(
    shape: &Value,
    x: f64,
    y: f64,
    dir: f64,
    px: f64,
    py: f64,
    padding: f64,
) -> bool {
    if ![x, y, dir, px, py, padding].iter().all(|n| n.is_finite()) {
        return false;
    }
    let dx = px - x;
    let dy = py - y;
    let dist = dx.hypot(dy);
    let pad = padding.max(0.0);
    let positive = |key: &str, fallback: f64| {
        shape[key]
            .as_f64()
            .filter(|n| n.is_finite() && *n >= 0.0)
            .unwrap_or(fallback)
    };
    match shape["kind"].as_str().unwrap_or("circle") {
        "line" => {
            let along = dx * dir.cos() + dy * dir.sin();
            let across = (-dx * dir.sin() + dy * dir.cos()).abs();
            along >= -pad
                && along <= positive("length", 4.0) + pad
                && across <= positive("width", 1.0) * 0.5 + pad
        }
        "cone" => {
            if dist > positive("length", 4.0) + pad {
                return false;
            }
            let half = positive("angle", 90.0).min(360.0).to_radians() * 0.5;
            let delta = (dy.atan2(dx) - dir)
                .sin()
                .atan2((dy.atan2(dx) - dir).cos())
                .abs();
            dist <= pad || delta <= half + (pad / dist.max(pad)).clamp(0.0, 1.0).asin()
        }
        "ring" => {
            dist + pad >= positive("inner", 0.0)
                && dist <= positive("outer", positive("radius", 2.6)) + pad
        }
        "circle" => dist <= positive("radius", 2.6) + pad,
        "self" => dist <= pad,
        _ => false,
    }
}

/// Ngũ Hành Tương Khắc:
/// Kim khắc Mộc, Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim.
/// Dị Linh Căn: Lôi (gốc Kim), Băng (gốc Thủy), Phong (gốc Mộc).
pub fn normalize_base_element(elem: &str) -> &str {
    match elem {
        "loi" => "kim",
        "bang" => "thuy",
        "phong" => "moc",
        other => other,
    }
}

pub fn element_counter_relation(attacker_elem: &str, defender_elem: &str) -> i8 {
    let a = normalize_base_element(attacker_elem);
    let d = normalize_base_element(defender_elem);
    let counters = [
        ("kim", "moc"),
        ("moc", "tho"),
        ("tho", "thuy"),
        ("thuy", "hoa"),
        ("hoa", "kim"),
    ];
    for (win, lose) in counters {
        if a == win && d == lose {
            return 1;
        }
        if d == win && a == lose {
            return -1;
        }
    }
    0
}

pub(crate) fn mp_level_multiplier(state: &AppState, level: i64) -> f64 {
    const LEVELS: [i64; 23] = [
        0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88, 92, 97,
    ];
    let capacity = |level: i64| {
        let level = level.max(0);
        let tier = LEVELS.iter().filter(|&&n| n <= level).count().max(1);
        let base = state
            .items_catalog
            .get(&format!("pendant_{tier}"))
            .and_then(|d| d["base"]["maxMp"].as_f64())
            .unwrap_or(30.0);
        200.0
            + 12.0 * level as f64
            + 60.0 * (level / 9) as f64
            + base * 1.36 * (1.0 + 0.07 * (level / 2).min(10) as f64)
    };
    (capacity(level) / capacity(18)).max(1.0)
}

/// Public Nguyên Thần `un(root)`: the first root element's purity strengthens
/// direct attacks. It is a named export, not an unlock flag on the character.
pub(crate) fn root_damage_bonus(root: &Value) -> f64 {
    if !root.is_object() {
        return 0.0;
    }
    let purity = root["elements"][0]
        .as_str()
        .map(|element| {
            root["pure"][element]
                .as_f64()
                .filter(|n| n.is_finite())
                .unwrap_or(20.0)
        })
        .unwrap_or(0.0);
    0.15 * (1.0 + 0.4 * purity / 100.0)
}

pub(crate) fn apply_support_skill(
    state: &AppState,
    room: &mut MapRoom,
    source: &str,
    def: &Value,
    level: i64,
    heal_out: f64,
    sinh_sinh_level: i64,
    base_healing: &std::collections::HashMap<String, f64>,
    now: i64,
) {
    let Some(caster) = room.players.get(source) else {
        return;
    };
    let zone_tick = def["_zonePulse"].is_string();
    let (x, y, max_hp, pk, guild) = (
        def["_zoneX"].as_f64().unwrap_or(caster.x),
        def["_zoneY"].as_f64().unwrap_or(caster.y),
        caster.max_hp,
        caster.pk,
        caster.guild.clone(),
    );
    let duel = room.map_id == super::arena::MAP;
    let allied = |id: &str, p: &crate::state::PlayerRoomEntity| {
        id == source
            || (!duel
                && base_healing.contains_key(id)
                && ((p.pk == 0 && pk == 0) || (!guild.is_empty() && p.guild == guild)))
    };
    let radius = def["shape"]["radius"]
        .as_f64()
        .unwrap_or_else(|| def["range"].as_f64().unwrap_or(0.0));
    let mut allies: Vec<String> = room
        .players
        .iter()
        .filter(|(id, p)| {
            p.hp > 0
                && p.dead_at == 0
                && allied(id, p)
                && ((!zone_tick && id.as_str() == source) || (p.x - x).hypot(p.y - y) <= radius)
        })
        .map(|(id, _)| id.clone())
        .collect();
    allies.sort();
    let lowest = allies
        .iter()
        .min_by(|a, b| {
            let a = &room.players[*a];
            let b = &room.players[*b];
            (a.hp as f64 / a.max_hp.max(1) as f64)
                .total_cmp(&(b.hp as f64 / b.max_hp.max(1) as f64))
        })
        .cloned()
        .unwrap_or_else(|| source.into());
    let specs = def["effects"].as_array().cloned().unwrap_or_default();
    let heal = def["heal"].as_f64().unwrap_or(0.0) * effects::level_factor(def, level, 0.08, 3.0);
    let mut patches = serde_json::Map::new();
    let mut fx = Vec::new();
    for id in allies {
        let Some(p) = room.players.get_mut(&id) else {
            continue;
        };
        let mut changed = false;
        let stacks = def["bloom"]
            .as_str()
            .map(|mark| {
                p.effects
                    .get(mark)
                    .filter(|e| e.until > now)
                    .map(|e| e.stacks)
                    .unwrap_or(0)
            })
            .unwrap_or(1);
        let should_heal = def["ally"].as_str() != Some("lowest") || id == lowest;
        if heal > 0.0 && should_heal && stacks > 0 {
            let before = p.hp;
            let low_health = effects::direct_heal_passive_multiplier(
                if zone_tick { 0 } else { sinh_sinh_level },
                before,
                p.max_hp,
            );
            let received = (1.0
                + base_healing.get(&id).copied().unwrap_or(0.0)
                + effects::modifier(state, &p.effects, "healPct", now))
            .max(0.0);
            p.hp = (p.hp
                + (p.max_hp.max(1) as f64
                    * heal
                    * stacks as f64
                    * (1.0 + heal_out).max(0.0)
                    * low_health
                    * received)
                    .round() as i64)
                .min(p.max_hp);
            let amount = p.hp - before;
            changed |= amount > 0;
            if amount > 0 {
                fx.push(json!({"k":"heal","to":id,"amount":amount}));
            }
            if let Some(mark) = def["bloom"].as_str() {
                changed |= p.effects.remove(mark).is_some();
            }
        }
        if def["cleanse"].as_bool().unwrap_or(false) {
            effects::cleanse(state, &mut p.effects);
            changed = true;
        }
        for spec in &specs {
            let applies = match spec["to"].as_str().unwrap_or("target") {
                "self" => id == source,
                "allies" => true,
                "ally" => id == lowest,
                _ => false,
            };
            if applies {
                let mut spec = spec.clone();
                if let Some(pct) = spec["shieldPct"].as_f64() {
                    spec["shieldPct"] = json!(pct * (1.0 + heal_out).max(0.0));
                }
                changed |= effects::apply(state, &mut p.effects, &spec, level, max_hp, now);
            }
        }
        if changed {
            let packet = effects::serialize(&p.effects, now);
            send_room_msg(
                &p.tx,
                "me",
                json!({"hp":p.hp,"mp":p.mp,"effects":packet.as_object().map(|o|o.values().cloned().collect::<Vec<_>>()).unwrap_or_default(),"now":now}),
            );
            patches.insert(id, serialize_player_entity(p));
        }
    }
    if !patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    }
    if !fx.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"msg","type":"fx","data":fx}));
    }
}

#[cfg(test)]
mod geometry_tests {
    use super::*;
    #[test]
    fn line_respects_width_length_and_direction() {
        let line = json!({"kind":"line","length":8,"width":1.2});
        assert!(shape_contains(&line, 0.0, 0.0, 0.0, 6.0, 0.4, 0.0));
        assert!(!shape_contains(&line, 0.0, 0.0, 0.0, -2.0, 0.0, 0.0));
        assert!(!shape_contains(&line, 0.0, 0.0, 0.0, 3.0, 2.0, 0.0));
        assert!(shape_contains(
            &line,
            0.0,
            0.0,
            std::f64::consts::FRAC_PI_2,
            0.2,
            6.0,
            0.0
        ));
    }
    #[test]
    fn cone_and_ring_leave_their_visible_safe_regions_safe() {
        let cone = json!({"kind":"cone","length":5,"angle":90});
        assert!(shape_contains(&cone, 0.0, 0.0, 0.0, 3.0, 1.0, 0.0));
        assert!(!shape_contains(&cone, 0.0, 0.0, 0.0, -3.0, 0.0, 0.0));
        assert!(!shape_contains(&cone, 0.0, 0.0, 0.0, 0.0, 3.0, 0.0));
        let ring = json!({"kind":"ring","inner":2,"outer":6});
        assert!(!shape_contains(&ring, 10.0, 10.0, 0.0, 10.0, 10.0, 0.35));
        assert!(shape_contains(&ring, 10.0, 10.0, 0.0, 14.0, 10.0, 0.35));
        assert!(!shape_contains(&ring, 10.0, 10.0, 0.0, 17.0, 10.0, 0.35));
        assert!(!shape_contains(
            &ring,
            10.0,
            10.0,
            0.0,
            f64::NAN,
            10.0,
            0.35
        ));
    }
}

#[cfg(test)]
mod skill_tests {
    use super::*;

    async fn fixture(
        sect: &str,
        skill: &str,
    ) -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
    ) {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Test", sect, &json!({}), "kim")
            .await;
        ch["skills"][skill] = json!(1);
        ch["lastCombatAt"] = json!(0);
        ch["cooldowns"] = json!({});
        state.db.write().await.characters.insert(1, ch);
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx.clone());
        player.sect = sect.into();
        player.hp = 100;
        player.max_hp = 500;
        room.write().await.players.insert("test".into(), player);
        (state, room, tx, rx)
    }

    #[tokio::test]
    async fn dot_kill_credit_updates_owner_rewards_and_boss_records() {
        let (state, _room, _tx, _rx) = fixture("viemHoang", "vh_hoaLong").await;
        let before = state.db.read().await.characters[&1].clone();
        let kill = DotKill {
            monster_id: "dot-test-monster".into(),
            kind: "dotTestBoss".into(),
            is_boss: true,
            tu_vi: 50,
            linh_thach: (2, 2),
            drops: Vec::new(),
            gear_drop: None,
            killer_account_id: 1,
            killer_name: "Test".into(),
        };
        let reward = grant_dot_kill(&state, kill).await.unwrap();
        assert_eq!(reward.account_id, 1);
        assert!(reward.character["tuVi"].as_i64().unwrap() > before["tuVi"].as_i64().unwrap());
        assert!(
            reward.character["linhThach"].as_i64().unwrap() > before["linhThach"].as_i64().unwrap()
        );
        assert_eq!(reward.character["record"]["bossKills"]["dotTestBoss"], 1);
        assert_eq!(state.db.read().await.characters[&1]["record"]["bosses"], 1);
    }

    #[tokio::test]
    async fn dot_kill_failed_commit_withholds_reward_and_retry_grants_once() {
        let (state, _room, _tx, mut rx) = fixture("viemHoang", "vh_hoaLong").await;
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let expected_linh_thach = (2.0 * state.config.read().await.rates.linh_thach_drop_multiplier)
            .round()
            .max(1.0) as i64;
        let saved = std::fs::read(&path).unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        let kill = DotKill {
            monster_id: "failed-dot-reward".into(),
            kind: "commitTestBoss".into(),
            is_boss: true,
            tu_vi: 50,
            linh_thach: (2, 2),
            drops: Vec::new(),
            gear_drop: None,
            killer_account_id: 1,
            killer_name: "Test".into(),
        };
        assert!(grant_dot_kill(&state, kill.clone()).await.is_none());
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(std::fs::read(&path).unwrap(), saved);
        assert!(
            rx.try_recv().is_err(),
            "Failed reward must not emit a player update"
        );
        std::fs::remove_dir(&blocked).unwrap();
        let reward = grant_dot_kill(&state, kill).await.unwrap();
        assert_eq!(reward.character["record"]["bossKills"]["commitTestBoss"], 1);
        assert_eq!(
            reward.character["linhThach"],
            before["linhThach"].as_i64().unwrap() + expected_linh_thach
        );
        let persisted: crate::state::PersistentDb =
            serde_json::from_slice(&std::fs::read(path).unwrap()).unwrap();
        assert_eq!(persisted.characters[&1], reward.character);
    }

    #[tokio::test]
    async fn failed_cast_commit_preserves_monster_and_player_until_successful_retry() {
        let (state, room, tx, mut rx) = fixture("viemHoang", "vh_hoaLong").await;
        let mid = {
            let mut current = room.write().await;
            let (mid, monster) = current.monsters.iter_mut().next().unwrap();
            monster.x = 12.0;
            monster.y = 16.5;
            monster.hp = 1;
            monster.drops.clear();
            monster.gear_drop = None;
            mid.clone()
        };
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let before_player = room.read().await.players["test"].clone();
        let runtime = state.data_dir.join("runtime_db.json");
        let saved = std::fs::read(&runtime).unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();

        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "vh_hoaLong",
            Some(mid.clone()),
        )
        .await;

        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(std::fs::read(&runtime).unwrap(), saved);
        {
            let current = room.read().await;
            assert_eq!(current.monsters[&mid].hp, 1);
            assert_eq!(current.players["test"].mp, before_player.mp);
            assert_eq!(
                current.players["test"].last_attack_at,
                before_player.last_attack_at
            );
            assert_eq!(
                current.players["test"].skill_cooldowns,
                before_player.skill_cooldowns
            );
            assert!(current.skill_pulses.is_empty());
        }
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["_op"], "patch");
            assert_ne!(packet["type"], "me");
            assert_ne!(packet["type"], "fx");
        }

        std::fs::remove_dir(&blocked).unwrap();
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "vh_hoaLong",
            Some(mid.clone()),
        )
        .await;
        assert_eq!(room.read().await.monsters[&mid].hp, 0);
        let committed = state.db.read().await.characters[&1].clone();
        assert!(committed["tuVi"].as_i64().unwrap() > before["tuVi"].as_i64().unwrap());
        assert!(committed["mp"].as_i64().unwrap() < before_player.mp);
        let restarted = AppState::load_with_catalog_overrides(
            state.base_dir.clone(),
            crate::catalog::test_documents(),
        )
        .unwrap();
        assert_eq!(restarted.db.read().await.characters[&1], committed);
    }

    #[tokio::test]
    async fn self_shield_casts_without_enemies_and_charges_once() {
        let (state, room, tx, _rx) = fixture("tinhLien", "tl_batNha").await;
        room.write().await.monsters.clear();
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_batNha", None).await;
        {
            let r = room.read().await;
            let p = &r.players["test"];
            assert_eq!(p.mp, 80);
            assert_eq!(p.hp, 100);
            assert!((p.effects["shield"].shield - 110.0).abs() < 1e-8);
        }
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_batNha", None).await;
        let now = Utc::now().timestamp_millis();
        let mut r = room.write().await;
        let p = r.players.get_mut("test").unwrap();
        assert_eq!(p.mp, 80);
        assert_eq!(effects::absorb(&state, &mut p.effects, 150, now), 40);
        assert!(!p.effects.contains_key("shield"));
        assert_eq!(
            state.db.read().await.characters[&1]["effects"][0]["id"],
            "shield"
        );
    }

    #[tokio::test]
    async fn arena_skill_checkpoint_rolls_back_with_cost_and_survives_restart() {
        let (state, room, tx, mut rx) = fixture("tinhLien", "tl_phatQuang").await;
        let now = Utc::now().timestamp_millis();
        let original = state.db.read().await.characters[&1].clone();
        {
            let mut current = room.write().await;
            current.map_id = super::super::arena::MAP.into();
            current.room_id = "room_luanKiemDai_a-skill_1".into();
            current.monsters.clear();
            let mut foe = current.players["test"].clone();
            foe.account_id = 0;
            foe.session_id = "arena-skill-foe".into();
            foe.x += 1.0;
            current.players.insert(foe.session_id.clone(), foe);
            current.arena = Some(super::super::arena::ArenaBattle {
                owner: 1,
                owner_sid: "test".into(),
                foe_sid: "arena-skill-foe".into(),
                instance: "a-skill".into(),
                attacker: original.clone(),
                foe: original.clone(),
                starts_at: now - 1000,
                ends_at: now + 100_000,
                settled: false,
                return_at: 0,
                announced: true,
                last_ai_at: now,
                ai_step: 0,
            });
        }
        state.db.write().await.characters.get_mut(&1).unwrap()["arena"]["_battle"] =
            json!({"id":"a-skill","done":false});
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();

        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;

        assert_eq!(state.db.read().await.characters[&1], before);
        {
            let current = room.read().await;
            assert_eq!(current.players["test"].hp, 100);
            assert_eq!(current.players["test"].mp, 100);
            assert!(current.players["test"].skill_cooldowns.is_empty());
            assert!(current.players["test"].effects.is_empty());
        }
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "fx");
            assert_ne!(packet["_op"], "patch");
        }
        std::fs::remove_dir(&blocked).unwrap();

        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;

        let committed = state.db.read().await.characters[&1].clone();
        let current = room.read().await;
        let live = &committed["arena"]["_battle"]["live"][0];
        assert_eq!(live["hp"], current.players["test"].hp);
        assert_eq!(live["mp"], current.players["test"].mp);
        assert_eq!(
            live["cooldowns"]["tl_phatQuang"],
            current.players["test"].skill_cooldowns["tl_phatQuang"]
        );
        assert!(live["hp"].as_i64().unwrap() > 100);
        assert!(live["mp"].as_i64().unwrap() < 100);
        assert_eq!(committed["hp"], original["hp"]);
        assert_eq!(committed["mp"], original["mp"]);
        assert!(!state.db.read().await.characters.contains_key(&0));
        drop(current);
        let reopened = AppState::load_with_catalog_overrides(
            state.base_dir.clone(),
            crate::catalog::test_documents(),
        )
        .unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], committed);
    }

    #[tokio::test]
    async fn arena_support_uses_snapshots_and_heals_only_the_caster() {
        let (state, room, tx, _rx) = fixture("tinhLien", "tl_phatQuang").await;
        let now = Utc::now().timestamp_millis();
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["map"] = json!(super::super::arena::MAP);
            db.characters.get_mut(&1).unwrap()["instance"] = json!("a1-support");
        }
        let owner = state.db.read().await.characters[&1].clone();
        {
            let mut room = room.write().await;
            room.map_id = super::super::arena::MAP.into();
            room.room_id = "room_luanKiemDai_a1-support_1".into();
            room.monsters.clear();
            let mut foe = room.players["test"].clone();
            foe.account_id = 0;
            foe.session_id = "arena_bot_support".into();
            foe.name = "Support Foe".into();
            foe.x += 1.;
            room.players.insert(foe.session_id.clone(), foe);
            room.arena = Some(super::super::arena::ArenaBattle {
                owner: 1,
                owner_sid: "test".into(),
                foe_sid: "arena_bot_support".into(),
                instance: "a1-support".into(),
                attacker: owner.clone(),
                foe: owner,
                starts_at: now + 10_000,
                ends_at: now + 100_000,
                settled: false,
                return_at: 0,
                announced: false,
                last_ai_at: 0,
                ai_step: 0,
            });
        }
        let before = state.db.read().await.characters.clone();
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;
        assert_eq!(room.read().await.players["test"].hp, 100);
        assert_eq!(room.read().await.players["test"].mp, 100);
        room.write().await.arena.as_mut().unwrap().starts_at = now - 1000;
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;
        {
            let room = room.read().await;
            assert!(room.players["test"].hp > 100);
            assert!(room.players["test"].mp < 100);
            assert!(room.players["test"].effects.contains_key("regen"));
            assert_eq!(room.players["arena_bot_support"].hp, 100);
            assert!(room.players["arena_bot_support"].effects.is_empty());
        }
        execute_skill_cast(
            &state,
            &room,
            "arena_bot_support",
            0,
            &tx,
            "tl_phatQuang",
            None,
        )
        .await;
        assert!(room.read().await.players["arena_bot_support"].hp > 100);
        assert!(room.read().await.players["arena_bot_support"].mp < 100);
        assert_eq!(state.db.read().await.characters, before);
        let hp = room.read().await.players["test"].hp;
        {
            let mut room = room.write().await;
            room.arena.as_mut().unwrap().settled = true;
            room.players
                .get_mut("test")
                .unwrap()
                .skill_cooldowns
                .clear();
            room.players.get_mut("test").unwrap().last_attack_at = 0;
        }
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;
        assert_eq!(room.read().await.players["test"].hp, hp);
        assert!(!state.db.read().await.characters.contains_key(&0));
    }

    #[tokio::test]
    async fn support_heal_respects_radius_and_never_attacks_monsters() {
        let (state, room, tx, _rx) = fixture("tinhLien", "tl_phatQuang").await;
        let stale = json!({"map":"other-map","hp":444,"mp":333,"effects":[]});
        state.db.write().await.characters.insert(2, stale.clone());
        let before = {
            let mut r = room.write().await;
            for (id, x, alive) in [
                ("near", 13.0, true),
                ("far", 30.0, true),
                ("dead", 12.0, false),
            ] {
                let mut p = crate::state::test_support::player(2, tx.clone());
                p.session_id = id.into();
                p.x = x;
                p.hp = if alive { 100 } else { 0 };
                p.max_hp = 500;
                r.players.insert(id.into(), p);
            }
            for m in r.monsters.values_mut() {
                m.x = 12.0;
                m.y = 16.5;
            }
            r.monsters
                .iter()
                .map(|(id, m)| (id.clone(), m.hp))
                .collect::<std::collections::HashMap<_, _>>()
        };
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;
        let r = room.read().await;
        assert_eq!(r.players["test"].hp, 210);
        assert_eq!(r.players["near"].hp, 210);
        assert_eq!(r.players["far"].hp, 100);
        assert_eq!(r.players["dead"].hp, 0);
        assert!(r.players["near"].effects.contains_key("regen"));
        assert!(!r.players["far"].effects.contains_key("bless"));
        assert_eq!(r.players["test"].mp, 70);
        for (id, hp) in before {
            assert_eq!(r.monsters[&id].hp, hp);
        }
        assert_eq!(
            state.db.read().await.characters[&2],
            stale,
            "old-room effects must not overwrite a character after travel"
        );
    }

    #[tokio::test]
    async fn support_never_heals_a_hostile_player_with_a_neutral_room_snapshot() {
        let (state, room, tx, _rx) = fixture("tinhLien", "tl_phatQuang").await;
        let mut enemy = state
            .build_new_character(2, "Hostile", "thaiHu", &json!({}), "kim")
            .await;
        enemy["realm"] = json!(1);
        enemy["pk"]["mode"] = json!("party");
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["realm"] = json!(1);
            db.characters.insert(2, enemy);
        }
        let mut p = crate::state::test_support::player(2, tx.clone());
        p.session_id = "hostile".into();
        p.name = "Hostile".into();
        p.hp = 1;
        p.max_hp = 500;
        p.pk = 0;
        room.write().await.players.insert("hostile".into(), p);
        execute_skill_cast(&state, &room, "test", 1, &tx, "tl_phatQuang", None).await;
        let r = room.read().await;
        assert_eq!(r.players["test"].hp, 210);
        assert_eq!(r.players["hostile"].hp, 1);
        assert!(r.players["hostile"].effects.is_empty());
    }

    #[tokio::test]
    async fn multihit_uses_three_pulses_but_only_one_mp_payment() {
        let (state, room, tx, mut rx) = fixture("thaiHu", "th_phiKiem").await;
        let mid = {
            let mut r = room.write().await;
            let (id, m) = r.monsters.iter_mut().next().unwrap();
            m.x = 12.0;
            m.y = 16.5;
            m.hp = 100_000;
            m.max_hp = m.hp;
            id.clone()
        };
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "th_phiKiem",
            Some(mid.clone()),
        )
        .await;
        let first_hp = room.read().await.monsters[&mid].hp;
        assert!(first_hp < 100_000);
        assert_eq!(room.read().await.skill_pulses.len(), 2);
        execute_pending_pulses(&state, &room, Utc::now().timestamp_millis() + 1000).await;
        let after = room.read().await.monsters[&mid].hp;
        assert!(after < first_hp);
        assert_eq!(room.read().await.players["test"].mp, 86);
        assert_eq!(
            room.read().await.monsters[&mid].effects["swordMark"].stacks,
            3
        );
        let hits = std::iter::from_fn(|| rx.try_recv().ok())
            .filter_map(|s| serde_json::from_str::<Value>(&s).ok())
            .filter(|v| v["type"] == "fx")
            .flat_map(|v| v["data"].as_array().cloned().unwrap_or_default())
            .filter(|v| v["k"] == "hit" && v["to"] == mid)
            .count();
        assert_eq!(hits, 3);
        execute_pending_pulses(&state, &room, Utc::now().timestamp_millis() + 2000).await;
        assert_eq!(room.read().await.monsters[&mid].hp, after);
    }

    #[tokio::test]
    async fn self_area_hits_nearby_without_a_target_and_pending_hits_stop_on_death() {
        let (state, room, tx, _rx) = fixture("thaiHu", "th_kiemTran").await;
        let mid = {
            let mut r = room.write().await;
            let mut sample = r.monsters.values().next().unwrap().clone();
            r.monsters.clear();
            sample.x = 12.0;
            sample.y = 16.5;
            sample.hp = 100_000;
            sample.max_hp = sample.hp;
            r.monsters.insert("near".into(), sample.clone());
            sample.x = 30.0;
            r.monsters.insert("far".into(), sample);
            "near".to_string()
        };
        execute_skill_cast(&state, &room, "test", 1, &tx, "th_kiemTran", None).await;
        let near_hp = room.read().await.monsters[&mid].hp;
        assert!(near_hp < 100_000);
        assert_eq!(room.read().await.monsters["far"].hp, 100_000);
        room.write().await.players.get_mut("test").unwrap().hp = 0;
        execute_pending_pulses(&state, &room, Utc::now().timestamp_millis() + 2000).await;
        assert_eq!(room.read().await.monsters[&mid].hp, near_hp);
        assert_eq!(room.read().await.players["test"].mp, 76);
    }

    #[tokio::test]
    async fn lowest_ally_skill_switches_between_healing_and_target_damage() {
        let (state, room, tx, _rx) = fixture("biNgan", "bn_tucMenh").await;
        let mid = {
            let mut r = room.write().await;
            let (id, m) = r.monsters.iter_mut().next().unwrap();
            m.x = 12.0;
            m.y = 16.5;
            m.hp = 100_000;
            m.max_hp = m.hp;
            id.clone()
        };
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "bn_tucMenh",
            Some(mid.clone()),
        )
        .await;
        assert_eq!(room.read().await.players["test"].hp, 135);
        assert_eq!(room.read().await.monsters[&mid].hp, 100_000);
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("test").unwrap();
            p.hp = p.max_hp;
            p.last_attack_at = 0;
            p.skill_cooldowns.clear();
        }
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["cooldowns"] = json!({});
            ch["lastCombatAt"] = json!(0);
        }
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "bn_tucMenh",
            Some(mid.clone()),
        )
        .await;
        assert!(room.read().await.monsters[&mid].hp < 100_000);
        assert_eq!(
            room.read().await.players["test"].effects["tucMenh"].stacks,
            2
        );
    }

    #[tokio::test]
    async fn khai_hoa_consumes_only_live_allied_marks_in_radius_and_persists_the_burst() {
        let (state, room, tx, _rx) = fixture("biNgan", "bn_khaiHoa").await;
        let now = Utc::now().timestamp_millis();
        let mark = |stacks| json!({"id":"tucMenh","to":"ally","durationMs":8000,"stacks":stacks});
        {
            let mut r = room.write().await;
            r.monsters.clear();
            let p = r.players.get_mut("test").unwrap();
            effects::apply(&state, &mut p.effects, &mark(3), 1, 500, now);
            for (id, account, x, hp, pk, stacks) in [
                ("near", 2, 13.0, 100, 0, 2),
                ("full", 3, 13.5, 500, 0, 1),
                ("far", 4, 20.0, 100, 0, 1),
                ("dead", 5, 12.0, 0, 0, 1),
                ("enemy", 6, 12.5, 100, 1, 1),
                ("unmarked", 7, 12.5, 100, 0, 0),
            ] {
                let mut p = crate::state::test_support::player(account, tx.clone());
                p.session_id = id.into();
                p.x = x;
                p.hp = hp;
                p.pk = pk;
                if stacks > 0 {
                    effects::apply(&state, &mut p.effects, &mark(stacks), 1, 500, now);
                }
                r.players.insert(id.into(), p);
            }
        }
        state
            .db
            .write()
            .await
            .characters
            .insert(2, json!({"map":"vanKhe","hp":100,"mp":100,"effects":[]}));
        execute_skill_cast(&state, &room, "test", 1, &tx, "bn_khaiHoa", None).await;
        let r = room.read().await;
        assert_eq!(
            r.players["test"].hp, 160,
            "4% max HP per each of three marks"
        );
        assert_eq!(r.players["near"].hp, 140);
        assert_eq!(r.players["full"].hp, 500);
        for id in ["test", "near", "full"] {
            assert!(!r.players[id].effects.contains_key("tucMenh"));
        }
        for id in ["far", "dead", "enemy"] {
            assert!(r.players[id].effects.contains_key("tucMenh"));
        }
        assert_eq!(r.players["far"].hp, 100);
        assert_eq!(r.players["dead"].hp, 0);
        assert_eq!(r.players["enemy"].hp, 100);
        assert_eq!(r.players["unmarked"].hp, 100);
        assert_eq!(r.players["test"].mp, 74);
        drop(r);
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["hp"], 160);
        assert_eq!(db.characters[&2]["hp"], 140);
        assert!(db.characters[&2]["effects"].as_array().unwrap().is_empty());
    }

    #[tokio::test]
    async fn sinh_sinh_bloom_uses_preheal_recipient_boundary_without_amplifying_periodic_ticks() {
        let (state, room, tx, _rx) = fixture("biNgan", "bn_khaiHoa").await;
        let now = Utc::now().timestamp_millis();
        state.db.write().await.characters.get_mut(&1).unwrap()["skills"]["bn_sinhSinh"] = json!(1);
        {
            let mut r = room.write().await;
            r.monsters.clear();
            r.players.get_mut("test").unwrap().hp = 500;
            for (id, account, hp) in [("below", 2, 349), ("boundary", 3, 350), ("above", 4, 351)] {
                let mut p = crate::state::test_support::player(account, tx.clone());
                p.session_id = id.into();
                p.x = 13.0;
                p.hp = hp;
                p.max_hp = 1000;
                effects::apply(
                    &state,
                    &mut p.effects,
                    &json!({"id":"tucMenh","to":"ally","durationMs":8000,"stacks":2}),
                    1,
                    500,
                    now,
                );
                r.players.insert(id.into(), p);
            }
        }
        execute_skill_cast(&state, &room, "test", 1, &tx, "bn_khaiHoa", None).await;
        let mut r = room.write().await;
        assert_eq!(
            r.players["below"].hp, 450,
            "two 4% marks receive the public 1% level bonus and one 25% low-HP bonus"
        );
        assert_eq!(
            r.players["boundary"].hp, 431,
            "exactly 35% is not below 35%"
        );
        assert_eq!(r.players["above"].hp, 432);
        for id in ["below", "boundary", "above"] {
            assert!(!r.players[id].effects.contains_key("tucMenh"));
        }

        let p = r.players.get_mut("below").unwrap();
        p.hp = 100;
        effects::apply(
            &state,
            &mut p.effects,
            &json!({"id":"tucMenh","to":"ally","durationMs":8000}),
            1,
            500,
            now,
        );
        effects::apply_from(
            &state,
            &mut p.effects,
            &json!({"id":"poison","to":"target","durationMs":4000,"power":0.1}),
            1,
            500,
            now,
            Some(DotSource {
                account_id: 1,
                name: "Test".into(),
                attack: 100.0,
                dot_pct: 0.0,
                power: 0.0,
                stacks: 0,
            }),
        );
        let outcome = effects::tick(&state, &mut p.effects, &mut p.hp, p.max_hp, now + 1000);
        assert_eq!(
            p.hp, 96,
            "Tục Mệnh still heals six HP and poison still deals ten"
        );
        assert_eq!(outcome.dots[0].damage, 10);
    }

    #[tokio::test]
    async fn sinh_sinh_belongs_to_healer_and_combines_with_existing_heal_modifiers_once() {
        for (healer_learned, recipient_learned, expected_hp) in
            [(false, true, 160), (true, false, 176)]
        {
            let (state, room, tx, _rx) = fixture("biNgan", "bn_khaiHoa").await;
            let now = Utc::now().timestamp_millis();
            {
                let mut db = state.db.write().await;
                let healer = db.characters.get_mut(&1).unwrap();
                healer["skills"]["bn_sinhSinh"] = json!(if healer_learned { 1 } else { 0 });
                healer["stats"]["healOut"] = json!(0.2);
                db.characters.insert(
                    2,
                    json!({
                        "map":"vanKhe","sect":"biNgan","hp":100,"mp":100,"effects":[],
                        "skills":{"bn_sinhSinh":if recipient_learned {20} else {0}},
                        "stats":{"healPct":0.25}
                    }),
                );
            }
            {
                let mut r = room.write().await;
                r.monsters.clear();
                r.players.get_mut("test").unwrap().hp = 500;
                let mut p = crate::state::test_support::player(2, tx.clone());
                p.session_id = "recipient".into();
                p.x = 13.0;
                p.hp = 100;
                p.max_hp = 1000;
                effects::apply(
                    &state,
                    &mut p.effects,
                    &json!({"id":"tucMenh","to":"ally","durationMs":8000}),
                    1,
                    500,
                    now,
                );
                r.players.insert("recipient".into(), p);
            }
            execute_skill_cast(&state, &room, "test", 1, &tx, "bn_khaiHoa", None).await;
            assert_eq!(room.read().await.players["recipient"].hp, expected_hp);
            assert_eq!(state.db.read().await.characters[&2]["hp"], expected_hp);
        }
    }

    #[tokio::test]
    async fn target_effect_probability_is_respected_without_suppressing_direct_damage() {
        let (mut state, room, tx, _rx) = fixture("viemHoang", "vh_hoaLong").await;
        let def = Arc::get_mut(&mut state)
            .unwrap()
            .skills_catalog
            .get_mut("vh_hoaLong")
            .unwrap();
        for spec in def["effects"].as_array_mut().unwrap() {
            spec["chance"] = json!(0.0);
        }
        let mid = {
            let mut r = room.write().await;
            let (id, m) = r.monsters.iter_mut().next().unwrap();
            m.x = 12.0;
            m.y = 16.5;
            m.hp = 100_000;
            m.max_hp = m.hp;
            id.clone()
        };
        execute_skill_cast(
            &state,
            &room,
            "test",
            1,
            &tx,
            "vh_hoaLong",
            Some(mid.clone()),
        )
        .await;
        let r = room.read().await;
        assert!(r.monsters[&mid].hp < 100_000);
        assert!(
            !r.monsters[&mid].effects.contains_key("burn"),
            "a catalogued 0% effect must not apply"
        );
    }

    #[test]
    fn public_mp_curve_and_effect_expiry_match_reference_values() {
        let state = crate::state::test_support::state();
        assert_eq!(mp_level_multiplier(&state, 18), 1.0);
        assert!((mp_level_multiplier(&state, 36) - 2.6317857856524345).abs() < 1e-10);
        assert!((mp_level_multiplier(&state, 90) - 36.21528009058816).abs() < 1e-10);
        let mut status = effects::Effects::new();
        effects::apply(
            &state,
            &mut status,
            &json!({"id":"stun","to":"target","durationMs":1000}),
            20,
            500,
            1000,
        );
        assert!(effects::flag(&state, &status, "stun", 1999));
        assert!(!effects::flag(&state, &status, "stun", 2000));
        let mut hp = 100;
        effects::tick(&state, &mut status, &mut hp, 500, 2000);
        assert!(status.is_empty());
        effects::apply(
            &state,
            &mut status,
            &json!({"id":"tucMenh","to":"ally","durationMs":8000,"stacks":3}),
            1,
            500,
            2000,
        );
        effects::tick(&state, &mut status, &mut hp, 500, 3000);
        assert_eq!(hp, 109, "Tục Mệnh heals once per stack");
    }
}

pub async fn execute_skill_cast(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    skill_id: &str,
    target_arg: Option<String>,
) {
    if super::pvp::execute_pvp_skill(
        state,
        room_arc,
        session_id,
        account_id,
        tx,
        skill_id,
        target_arg.clone(),
    )
    .await
    {
        return;
    }
    resolve_skill_cast(
        state, room_arc, session_id, account_id, tx, skill_id, target_arg, None,
    )
    .await;
}

pub async fn execute_pending_pulses(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    now: i64,
) {
    let cfg = state.config.read().await.clone();
    let mut room = room_arc.write().await;
    if !room
        .skill_pulses
        .iter()
        .any(|pulse| pulse.execute_at <= now)
        && room.zones.is_empty()
    {
        return;
    }
    if let Err(error) = crate::ws::commit_room_change(state, &mut room, |db, pending| {
        execute_pending_pulses_in_db(state, pending, db, &cfg, now);
        super::arena::checkpoint_in_db(db, pending, now);
        Ok(())
    })
    .await
    {
        tracing::error!(%error, "Could not commit queued skill impacts");
    }
}

fn execute_pending_pulses_in_db(
    state: &AppState,
    room: &mut MapRoom,
    db: &mut PersistentDb,
    cfg: &ServerConfig,
    now: i64,
) {
    let ready = zones::take_ready_in_db(state, db, room, now);
    for pulse in ready {
        if super::pvp::execute_pvp_pulse_in_db(state, room, db, &pulse, cfg.combat.pvp_enabled) {
            continue;
        }
        let Some(tx) = room.players.get(&pulse.session_id).map(|p| p.tx.clone()) else {
            continue;
        };
        let sid = pulse.session_id.clone();
        let skill = pulse.skill_id.clone();
        resolve_skill_cast_in_db(
            state,
            room,
            db,
            cfg,
            &sid,
            pulse.account_id,
            &tx,
            &skill,
            pulse.target.clone(),
            Some(pulse),
        );
    }
}

async fn resolve_skill_cast(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    skill_id: &str,
    target_arg: Option<String>,
    pulse: Option<SkillPulse>,
) {
    let cfg = state.config.read().await.clone();
    let mut room = room_arc.write().await;
    let committed = crate::ws::commit_room_change(state, &mut room, |db, pending| {
        let Some(pending_tx) = pending.players.get(session_id).map(|p| p.tx.clone()) else {
            return Ok(());
        };
        resolve_skill_cast_in_db(
            state,
            pending,
            db,
            &cfg,
            session_id,
            account_id,
            &pending_tx,
            skill_id,
            target_arg,
            pulse,
        );
        super::arena::checkpoint_in_db(db, pending, Utc::now().timestamp_millis());
        Ok(())
    })
    .await;
    if let Err(error) = committed {
        tracing::error!(%error, account_id, skill_id, "Could not commit skill cast");
        reject_action(tx, "Không thể lưu chiến đấu. Vui lòng thử lại.");
    }
}

#[allow(clippy::too_many_arguments)]
fn resolve_skill_cast_in_db(
    state: &AppState,
    mut room: &mut MapRoom,
    db: &mut PersistentDb,
    cfg: &ServerConfig,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    skill_id: &str,
    target_arg: Option<String>,
    pulse: Option<SkillPulse>,
) {
    let now_ms = Utc::now().timestamp_millis();
    let is_zone_pulse = pulse.as_ref().is_some_and(|pulse| {
        zones::pulse_id(pulse).is_some()
            || pulse
                .definition
                .as_ref()
                .is_some_and(|d| d["_fixedImpact"] == true || d["_summonPulse"].is_string())
    });
    let in_arena = room.map_id == super::arena::MAP;
    if in_arena
        && room.arena.as_ref().is_none_or(|battle| {
            battle.settled
                || now_ms < battle.starts_at
                || now_ms >= battle.ends_at
                || (session_id != battle.owner_sid && session_id != battle.foe_sid)
        })
    {
        return;
    }
    let (px, py, p_sect, cur_target) = match room.players.get(session_id) {
        Some(p) if p.account_id == account_id && p.hp > 0 && p.dead_at == 0 => (
            p.x,
            p.y,
            p.sect.clone(),
            target_arg.or_else(|| p.target_id.clone()),
        ),
        _ => return,
    };
    if let Some(p) = room.players.get(session_id) {
        if !is_zone_pulse && effects::flag(state, &p.effects, "stun", now_ms) {
            return;
        }
    }

    // Determine skill properties from catalog
    let basic_id = state.find_basic_skill_for_sect(&p_sect);
    let skill_id = if skill_id.is_empty() {
        basic_id.as_str()
    } else {
        skill_id
    };
    let Some(base_def) = state.skills_catalog.get(skill_id) else {
        reject_action(tx, "Võ công không tồn tại.");
        return;
    };
    let source_character = match super::arena::fighter_character(&room, session_id) {
        Some(character) => character,
        None => {
            let Some(character) = db.characters.get(&account_id) else {
                return;
            };
            character.clone()
        }
    };
    if !super::pvp::valid_player(state, &room, &room.players[session_id], &source_character) {
        return;
    }
    let resolved_definition = pulse
        .as_ref()
        .and_then(|pulse| pulse.definition.clone())
        .unwrap_or_else(|| {
            super::skill_pipeline::resolve_for_character(
                base_def,
                &source_character,
                room.players
                    .get(session_id)
                    .and_then(|player| player.effects.get("maThan"))
                    .is_some_and(|effect| effect.until > now_ms),
            )
        });
    let def = &resolved_definition;
    let skill_def = Some(def);
    let power_base = skill_def
        .and_then(|s| s.get("power"))
        .and_then(|v| v.as_f64())
        .unwrap_or(0.0);
    let base_mp_cost = skill_def
        .and_then(|s| s.get("mp"))
        .and_then(|v| v.as_i64())
        .unwrap_or(0);
    let is_basic = def["basic"].is_object();
    if (!is_basic && def["type"].as_str() == Some("passive"))
        || (!is_basic
            && !is_zone_pulse
            && room
                .players
                .get(session_id)
                .is_some_and(|p| effects::flag(state, &p.effects, "silence", now_ms)))
    {
        return;
    }
    let needs_target = def["needTarget"].as_bool().unwrap_or(true);
    let shape_kind = skill_def
        .and_then(|s| s.get("shape"))
        .and_then(|sh| sh.get("kind"))
        .and_then(|v| v.as_str())
        .unwrap_or("single");
    // Find primary target monster
    let mut primary_mid: Option<String> = None;
    if let Some(ref tid) = cur_target {
        if let Some(m) = room.monsters.get(tid) {
            if m.hp > 0 {
                primary_mid = Some(tid.clone());
            }
        }
    }
    if primary_mid.is_none() && needs_target && pulse.is_none() {
        let mut best_dist = 14.0_f64;
        for (mid, m) in &room.monsters {
            if m.hp > 0 {
                let d = ((m.x - px).powi(2) + (m.y - py).powi(2)).sqrt();
                if d < best_dist {
                    best_dist = d;
                    primary_mid = Some(mid.clone());
                }
            }
        }
    }

    let mid = primary_mid.unwrap_or_default();
    if needs_target && mid.is_empty() && (pulse.is_none() || shape_kind == "single") {
        return;
    }

    let (primary_x, primary_y) = if is_zone_pulse {
        let pulse = pulse.as_ref().unwrap();
        (pulse.center_x, pulse.center_y)
    } else {
        match room.monsters.get(&mid) {
            Some(m) => (m.x, m.y),
            None => pulse
                .as_ref()
                .map(|p| (p.center_x, p.center_y))
                .unwrap_or((px, py)),
        }
    };
    let range = def["range"].as_f64().unwrap_or(1.9).clamp(0.0, 20.0);
    if pulse.is_none() && needs_target && (primary_x - px).hypot(primary_y - py) > range + 0.35 {
        return;
    }
    let mut arena_character = super::arena::fighter_character(&room, session_id);
    let Some(ch) = arena_character
        .as_mut()
        .or_else(|| db.characters.get_mut(&account_id))
    else {
        return;
    };
    if ch["map"].as_str() != Some(room.map_id.as_str())
        || base_def["sect"].as_str() != Some(p_sect.as_str())
        || (!is_basic && ch["skills"][skill_id].as_i64().unwrap_or(0) <= 0)
    {
        reject_action(tx, "Chưa học võ công này.");
        return;
    }
    let Some(p) = room.players.get_mut(session_id) else {
        return;
    };
    let skill_level = pulse
        .as_ref()
        .and_then(|pulse| pulse.learned_level)
        .unwrap_or_else(|| ch["skills"][skill_id].as_i64().unwrap_or(1))
        .max(1);
    let player_level =
        ch["realm"].as_i64().unwrap_or(0) * 9 + ch["layer"].as_i64().unwrap_or(1) - 1;
    let soft = if def["type"].as_str() == Some("ultimate") {
        5
    } else {
        10
    };
    let mp_cost = (base_mp_cost.max(0) as f64
        * effects::level_factor(def, skill_level.min(soft), 0.06, 12.0)
        * mp_level_multiplier(state, player_level))
    .round() as i64;
    let next = p
        .skill_cooldowns
        .get(skill_id)
        .copied()
        .unwrap_or(0)
        .max(ch["cooldowns"][skill_id].as_i64().unwrap_or(0));
    let aspd = ch["stats"]["aspd"].as_f64().unwrap_or(1.0)
        * (1.0 + effects::modifier(state, &p.effects, "aspdPct", now_ms)).max(0.1);
    let global = if is_basic {
        (650.0 / aspd.max(0.1)).round() as i64
    } else {
        250
    };
    if pulse.is_none()
        && (now_ms < next
            || now_ms - p.last_attack_at < global
            || now_ms - ch["lastCombatAt"].as_i64().unwrap_or(0) < global)
    {
        return;
    }
    if pulse.is_none() && p.mp < mp_cost {
        reject_action(tx, "Không đủ linh lực.");
        return;
    }
    let cooldown = def["cooldownMs"].as_i64().unwrap_or(0);
    let cdr = (ch["stats"]["cdr"].as_f64().unwrap_or(0.0)
        + effects::modifier(state, &p.effects, "cdr", now_ms))
    .clamp(0.0, 0.9);
    let cooldown = ((cooldown as f64 * (1.0 - cdr)).round() as i64).max(global);
    if pulse.is_none() {
        p.skill_cooldowns
            .insert(skill_id.to_string(), now_ms.saturating_add(cooldown));
        ch["cooldowns"][skill_id] = json!(now_ms.saturating_add(cooldown));
        ch["lastCombatAt"] = json!(now_ms);
        p.mp -= mp_cost.max(0);
        ch["mp"] = json!(p.mp);
        record_quest_event(state, ch, "cast");
    }
    let mp = p.mp;
    let heal_out = ch["stats"]["healOut"].as_f64().unwrap_or(0.0)
        + effects::modifier(state, &p.effects, "healOut", now_ms);
    let sinh_sinh_level = effects::sinh_sinh_level(ch);
    let cooldowns = ch["cooldowns"].clone();
    let self_healing = ch["stats"]["healPct"].as_f64().unwrap_or(0.0);
    let base_healing = room
        .players
        .iter()
        .filter(|(id, p)| {
            if in_arena {
                id.as_str() == session_id
            } else {
                db.characters.get(&p.account_id).is_none_or(|target| {
                    super::pvp::can_support(&db.characters[&account_id], target)
                        && (!is_zone_pulse || super::pvp::valid_player(state, &room, p, target))
                })
            }
        })
        .map(|(id, p)| {
            (
                id.clone(),
                if in_arena {
                    self_healing
                } else {
                    db.characters
                        .get(&p.account_id)
                        .and_then(|ch| ch["stats"]["healPct"].as_f64())
                        .unwrap_or(0.0)
                },
            )
        })
        .collect::<std::collections::HashMap<_, _>>();
    if pulse.is_none() {
        send_room_msg(
            tx,
            "me",
            json!({"mp":mp,"cooldowns":cooldowns,"now":now_ms}),
        );
    }

    // Collect affected monsters using the same public shape definition as FX.
    let mut hit_mids = Vec::new();
    let fallback_attack = def["ally"].as_str() == Some("lowest")
        && power_base > 0.0
        && !room.players.iter().any(|(id, p)| {
            p.hp > 0
                && p.hp < p.max_hp
                && p.dead_at == 0
                && base_healing.contains_key(id)
                && (id == session_id || (p.pk == 0 && room.players[session_id].pk == 0))
                && (p.x - px).hypot(p.y - py) <= range
        });
    let affects_enemies = power_base > 0.0
        || def["effects"]
            .as_array()
            .is_some_and(|a| a.iter().any(|e| e["to"].as_str() == Some("target")));
    if affects_enemies && shape_kind == "single" && !mid.is_empty() {
        hit_mids.push(mid.clone());
    }
    if fallback_attack && !mid.is_empty() && (primary_x - px).hypot(primary_y - py) <= range + 0.35
    {
        hit_mids.push(mid.clone());
    }
    let dir = pulse
        .as_ref()
        .map(|p| p.dir)
        .unwrap_or((primary_y - py).atan2(primary_x - px));
    if affects_enemies && matches!(shape_kind, "circle" | "line" | "cone" | "ring") && !is_basic {
        for (other_id, m) in &room.monsters {
            if m.hp > 0 {
                let (cx, cy) =
                    if shape_kind == "circle" && def["shape"]["at"].as_str() != Some("self") {
                        (primary_x, primary_y)
                    } else {
                        (px, py)
                    };
                let inside = shape_contains(&def["shape"], cx, cy, dir, m.x, m.y, 0.35);
                if inside {
                    hit_mids.push(other_id.clone());
                }
            }
        }
    }

    if pulse.is_none() {
        let hits = def["hits"].as_u64().unwrap_or(1).clamp(1, 20);
        let delay = def["hitDelayMs"].as_i64().unwrap_or(160).max(80);
        for n in 1..hits {
            room.skill_pulses.push(SkillPulse {
                definition: Some((*def).clone()),
                learned_level: Some(skill_level),
                session_id: session_id.into(),
                account_id,
                skill_id: skill_id.into(),
                target: if mid.is_empty() {
                    None
                } else {
                    Some(mid.clone())
                },
                center_x: primary_x,
                center_y: primary_y,
                dir,
                execute_at: now_ms.saturating_add(delay.saturating_mul(n as i64)),
            });
        }
        schedule_skill_zone(
            &mut room,
            session_id,
            account_id,
            skill_id,
            def,
            skill_level,
            primary_x,
            primary_y,
            now_ms,
        );
        let mut payload_def = def.clone();
        payload_def["_learnedSummons"] = source_character["skills"].clone();
        schedule_skill_payloads(
            &mut room,
            session_id,
            account_id,
            skill_id,
            &payload_def,
            skill_level,
            primary_x,
            primary_y,
            now_ms,
        );
    }
    if pulse.is_none() || is_zone_pulse {
        apply_support_skill(
            state,
            &mut room,
            session_id,
            def,
            skill_level,
            heal_out,
            sinh_sinh_level,
            &base_healing,
            now_ms,
        );
    }

    let mut combo_step = 0_u32;
    let mut player_name = "Đạo Hữu".to_string();
    if let Some(p) = room.players.get_mut(session_id) {
        if !mid.is_empty() {
            p.target_id = Some(mid.clone());
        }
        if pulse.is_none() {
            p.last_attack_at = now_ms;
            if is_basic {
                p.combo_step = p.combo_step.wrapping_add(1);
            }
        }
        combo_step = p.combo_step;
        player_name = p.name.clone();
    }

    // Read attacker combat stats
    let (
        patk,
        matk,
        dmg_type,
        crit_chance,
        crit_dmg,
        pen,
        dmg_pct,
        lifesteal,
        dot_pct,
        eff_hit,
        elem_atk,
        hit,
        attacker_elem,
        skill_lv,
        root_bonus,
    ) = {
        let arena_character = super::arena::fighter_character(&room, session_id);
        if let Some(ch) = arena_character
            .as_ref()
            .or_else(|| db.characters.get(&account_id))
        {
            let s = ch.get("stats").cloned().unwrap_or_else(|| json!({}));
            let pa = s.get("patk").and_then(|v| v.as_f64()).unwrap_or(36.0);
            let ma = s.get("matk").and_then(|v| v.as_f64()).unwrap_or(29.0);
            let cr = s.get("crit").and_then(|v| v.as_f64()).unwrap_or(0.08);
            let cd = s
                .get("critDmg")
                .and_then(|v| v.as_f64())
                .unwrap_or(cfg.combat.base_crit_damage);
            let pn = s.get("pen").and_then(|v| v.as_f64()).unwrap_or(0.0);
            let dp = s.get("dmgPct").and_then(|v| v.as_f64()).unwrap_or(0.0);
            let ls = s.get("lifesteal").and_then(|v| v.as_f64()).unwrap_or(0.0);
            let dot = s.get("dotPct").and_then(|v| v.as_f64()).unwrap_or(0.0);
            let eh = s.get("effHit").and_then(Value::as_f64).unwrap_or(0.0);
            let ea = s.get("elemAtk").and_then(Value::as_f64).unwrap_or(0.0);
            let hit = s.get("hit").and_then(Value::as_f64).unwrap_or(0.0);
            let sect_def = state.sects_catalog.get(&p_sect);
            let dt = sect_def
                .and_then(|sc| sc.get("dmgType"))
                .and_then(|v| v.as_str())
                .unwrap_or("phys")
                .to_string();
            let el = skill_def
                .and_then(|sk| sk.get("variant").or_else(|| sk.get("element")))
                .and_then(|v| v.as_str())
                .or_else(|| {
                    sect_def
                        .and_then(|sc| sc.get("element"))
                        .and_then(|v| v.as_str())
                })
                .unwrap_or("kim")
                .to_string();
            let slv = pulse
                .as_ref()
                .and_then(|pulse| pulse.learned_level)
                .unwrap_or_else(|| {
                    ch.get("skills")
                        .and_then(|sks| sks.get(skill_id))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(1)
                });
            (
                pa,
                ma,
                dt,
                cr,
                cd,
                pn,
                dp,
                ls,
                dot,
                eh,
                ea,
                hit,
                el,
                slv,
                root_damage_bonus(&ch["root"]),
            )
        } else {
            (
                36.0,
                29.0,
                "phys".to_string(),
                0.08,
                1.5,
                0.0,
                0.0,
                0.0,
                0.0,
                0.0,
                0.0,
                0.0,
                "kim".to_string(),
                1,
                0.0,
            )
        }
    };

    let skill_level_mult = effects::level_factor(
        def,
        skill_lv,
        if def["type"].as_str() == Some("ultimate") {
            0.2
        } else if is_basic {
            0.06
        } else {
            0.12
        },
        12.0,
    );
    let source_effects = room
        .players
        .get(session_id)
        .map(|p| p.effects.clone())
        .unwrap_or_default();
    let patk = patk * (1.0 + effects::modifier(state, &source_effects, "patkPct", now_ms)).max(0.0);
    let matk = matk * (1.0 + effects::modifier(state, &source_effects, "matkPct", now_ms)).max(0.0);
    let crit_chance = crit_chance + effects::modifier(state, &source_effects, "crit", now_ms);
    let crit_dmg = crit_dmg + effects::modifier(state, &source_effects, "critDmg", now_ms);
    let dmg_pct = dmg_pct + effects::modifier(state, &source_effects, "dmgPct", now_ms);
    let lifesteal = lifesteal + effects::modifier(state, &source_effects, "lifesteal", now_ms);
    let dot_pct = dot_pct + effects::modifier(state, &source_effects, "dotPct", now_ms);
    let eff_hit = eff_hit + effects::modifier(state, &source_effects, "effHit", now_ms);
    let elem_atk = elem_atk + effects::modifier(state, &source_effects, "elemAtk", now_ms);
    let hit = hit + effects::modifier(state, &source_effects, "hit", now_ms);
    let pen = pen + effects::modifier(state, &source_effects, "pen", now_ms);
    let skill_pen = if is_basic {
        def["basic"]["pen"].as_f64().unwrap_or(0.0)
            * effects::level_factor(def, skill_lv, 0.2, 12.0)
    } else {
        0.0
    };
    let effective_atk = if dmg_type == "mag" {
        matk.max(patk * 0.85)
    } else {
        patk.max(matk * 0.85)
    };

    if affects_enemies && (in_arena || cfg.combat.pvp_enabled) {
        super::pvp::apply_pvp_hits_in_transaction(
            state, &mut room, db, session_id, account_id, skill_id, def, skill_lv, primary_x,
            primary_y, dir, combo_step, None, now_ms,
        );
    }

    let is_finisher = combo_step % def["basic"]["combo"].as_u64().unwrap_or(3).max(1) as u32 == 0;
    let mut fx_events = Vec::new();
    if is_basic && pulse.is_none() {
        fx_events.push(json!({
            "k": "atk",
            "from": session_id,
            "to": mid,
            "sect": p_sect,
            "fin": is_finisher
        }));
    } else if pulse.is_none() {
        fx_events.push(json!({
            "k": "cast",
            "from": session_id,
            "skill": skill_id,
            "to": if mid.is_empty(){session_id}else{mid.as_str()},
            "x": primary_x,
            "y": primary_y,
            "dir": dir
        }));
    }

    let mut patched_monsters = serde_json::Map::new();
    let mut removed_monsters = Vec::new();
    let mut kills_info = Vec::new();
    let mut total_dealt = 0_i64;

    for target_mid in hit_mids {
        let m_opt = room.monsters.get_mut(&target_mid);
        let m = match m_opt {
            Some(mon) if mon.hp > 0 => mon,
            _ => continue,
        };

        let rel = element_counter_relation(&attacker_elem, &m.element);
        let target_def = state.monsters_catalog.get(&m.kind);
        let target_stat = |key: &str| {
            target_def.and_then(|def| def[key].as_f64()).unwrap_or(0.0)
                + effects::modifier(state, &m.effects, key, now_ms)
        };
        let dodged = rand::thread_rng().gen_bool(effects::dodge_chance(target_stat("dodge"), hit));
        if dodged {
            fx_events.push(json!({"k":"hit","from":session_id,"to":target_mid,"dmg":0,"dodged":true,"crit":false}));
            continue;
        }
        let target_crit_res = target_stat("critRes");
        let target_crit_dmg_res = target_stat("critDmgRes");
        let target_eff_res = target_stat("effRes");
        let elem_mult = if rel > 0 {
            (1.0 + cfg.combat.element_counter_bonus + elem_atk - target_stat("elemRes")).max(1.0)
        } else if rel < 0 {
            (1.0 - cfg.combat.element_resist_penalty).max(0.5)
        } else {
            1.0
        };

        let def_mod = effects::modifier(
            state,
            &m.effects,
            if dmg_type == "mag" {
                "resPct"
            } else {
                "defPct"
            },
            now_ms,
        );
        let defense = if dmg_type == "mag" {
            target_def
                .and_then(|def| def["res"].as_f64())
                .unwrap_or(m.def as f64)
        } else {
            m.def as f64
        };
        // Public activityDrops `_r`: skill penetration and stat penetration
        // multiply independently before the attacker's level sets mitigation.
        let eff_def = defense * (1.0 + def_mod).max(0.0) * (1.0 - skill_pen.clamp(0.0, 1.0));
        let def_mitigation = effects::defense_multiplier(eff_def, player_level, pen);
        let finisher_mult = if is_basic && is_finisher {
            def["basic"]["finisher"].as_f64().unwrap_or(1.0)
        } else {
            1.0
        };

        let (is_crit, dmg) = {
            let mut rng = rand::thread_rng();
            let is_crit = rng.gen_bool(effects::critical_chance(crit_chance, target_crit_res));
            let base = effective_atk
                * power_base
                * finisher_mult
                * skill_level_mult
                * (1.0 + root_bonus)
                * (1.0 + dmg_pct).max(0.1)
                * elem_mult
                * def_mitigation
                * rng.gen_range(0.92..1.08);
            let final_d = if power_base > 0.0 {
                ((if is_crit {
                    base * effects::critical_multiplier(crit_dmg, target_crit_dmg_res)
                } else {
                    base
                })
                .round() as i64)
                    .max(1)
            } else {
                0
            };
            (is_crit, final_d)
        };

        let residual = effects::absorb(state, &mut m.effects, dmg, now_ms);
        let absorbed = dmg.saturating_sub(residual).max(0);
        total_dealt = total_dealt.saturating_add(residual.min(m.hp));
        m.hp = (m.hp - residual).max(0);
        m.target_session = Some(session_id.to_string());
        if !is_basic || is_finisher {
            for spec in def["effects"].as_array().into_iter().flatten() {
                if spec["to"].as_str() == Some("target") {
                    let spec = effects::scale_debuff_spec(state, spec, eff_hit, target_eff_res);
                    if !rand::thread_rng()
                        .gen_bool(spec["chance"].as_f64().unwrap_or(1.0).clamp(0.0, 1.0))
                    {
                        continue;
                    }
                    effects::apply_from(
                        state,
                        &mut m.effects,
                        &spec,
                        skill_lv,
                        0,
                        now_ms,
                        Some(DotSource {
                            account_id,
                            name: player_name.clone(),
                            attack: effective_atk.max(0.0),
                            dot_pct,
                            power: 0.0,
                            stacks: 0,
                        }),
                    );
                }
            }
        }

        if dmg > 0 {
            fx_events.push(json!({
                "k": "hit",
                "from": session_id,
                "to": target_mid,
                "dmg": residual,
                "absorbed": absorbed,
                "crit": is_crit,
                // client: `el` chỉ nhận 5 hệ gốc (kim/moc/thuy/hoa/tho); dị linh căn đi ở `elem`
                "el": normalize_base_element(&attacker_elem),
                "elem": attacker_elem
            }));
        }

        // Check Boss phase transitions while alive
        if m.hp > 0 && !m.boss_phases.is_empty() {
            let hp_ratio = (m.hp as f64) / (m.max_hp.max(1) as f64);
            for (p_idx, phase) in m.boss_phases.iter().enumerate() {
                if m.triggered_phases.contains(&p_idx) {
                    continue;
                }
                let at_ratio = phase.get("at").and_then(|v| v.as_f64()).unwrap_or(0.5);
                if hp_ratio <= at_ratio {
                    m.triggered_phases.push(p_idx);
                    if phase
                        .get("enrage")
                        .and_then(|v| v.as_bool())
                        .unwrap_or(false)
                    {
                        m.enraged = true;
                    }
                    if let Some(say) = phase.get("say").and_then(|v| v.as_str()) {
                        fx_events.push(json!({
                            "k": "say",
                            "from": target_mid,
                            "text": say
                        }));
                    }
                }
            }
        }

        if m.hp == 0 {
            m.action = "dead".to_string();
            m.respawn_at = monster_respawn_at(m, now_ms, cfg.combat.monster_respawn_multiplier);
            m.target_session = None;
            m.pending_telegraph = None;
            m.triggered_phases.clear();
            m.enraged = false;
            m.effects.clear();
            m.last_killer = player_name.clone();
            fx_events.push(json!({
                "k": "death",
                "id": target_mid,
                "to": session_id
            }));
            removed_monsters.push(target_mid.clone());
            kills_info.push((
                m.kind.clone(),
                m.is_boss,
                m.is_world_boss,
                m.tu_vi,
                m.linh_thach,
                m.drops.clone(),
                m.gear_drop.clone(),
            ));
        } else {
            patched_monsters.insert(target_mid.clone(), serialize_monster(m));
        }
    }

    // Apply lifesteal if any
    let drain = def["drain"].as_f64().unwrap_or(0.0);
    if lifesteal + drain > 0.0 && total_dealt > 0 {
        let heal_mod = 1.0
            + base_healing.get(session_id).copied().unwrap_or(0.0)
            + effects::modifier(state, &source_effects, "healPct", now_ms);
        let heal = ((total_dealt as f64) * (lifesteal + drain) * heal_mod.max(0.0)).round() as i64;
        if heal > 0 {
            if let Some(p) = room.players.get_mut(session_id) {
                p.hp = p.hp.saturating_add(heal).min(p.max_hp);
            }
        }
    }
    if total_dealt > 0 {
        if let Some(p) = room.players.get_mut(session_id) {
            p.effects.retain(|id, _| {
                !state.mechanics_raw["effects"][id]["consumeOnHit"]
                    .as_bool()
                    .unwrap_or(false)
            });
        }
    }
    if !in_arena {
        if total_dealt > 0 {
            if let Some(ch) = db.characters.get_mut(&account_id) {
                super::cultivation::gain_combat_energy(ch, now_ms);
            }
        }
        for p in room.players.values() {
            if let Some(ch) = db.characters.get_mut(&p.account_id) {
                if ch["map"].as_str() != Some(room.map_id.as_str())
                    || state
                        .active_sessions
                        .get(&p.account_id)
                        .is_some_and(|active| active.value() != &p.session_id)
                {
                    continue;
                }
                ch["hp"] = json!(p.hp);
                ch["mp"] = json!(p.mp);
                let e = effects::serialize(&p.effects, now_ms);
                ch["effects"] = json!(e
                    .as_object()
                    .map(|o| o.values().cloned().collect::<Vec<_>>())
                    .unwrap_or_default());
            }
        }
    }
    if let Some(p) = room.players.get(session_id) {
        let e = effects::serialize(&p.effects, now_ms);
        send_room_msg(
            tx,
            "me",
            json!({"hp":p.hp,"mp":p.mp,"effects":e.as_object().map(|o|o.values().cloned().collect::<Vec<_>>()).unwrap_or_default(),"now":now_ms}),
        );
        broadcast_room_packet(
            &room,
            &json!({"_op":"patch","players":{session_id:serialize_player_entity(p)}}),
        );
    }

    broadcast_room_packet(
        &room,
        &json!({
            "_op": "msg",
            "type": "fx",
            "data": fx_events
        }),
    );

    if !patched_monsters.is_empty() || !removed_monsters.is_empty() {
        broadcast_room_packet(
            &room,
            &json!({
                "_op": "patch",
                "monsters": patched_monsters,
                "removedMonsters": removed_monsters
            }),
        );
    }

    // Process monster kill rewards, drops, and quest progress
    if !kills_info.is_empty() {
        let mut total_tv_gain = 0_i64;
        let mut total_lt_gain = 0_i64;
        let mut all_dropped_items: Vec<(String, i64)> = Vec::new();
        let mut killed_kinds: Vec<(String, bool, bool)> = Vec::new();

        {
            let mut rng = rand::thread_rng();
            for (kind, is_boss, is_world_boss, mon_tv, mon_lt, drops, gear_drop) in kills_info {
                killed_kinds.push((kind, is_boss, is_world_boss));
                let tv = ((mon_tv as f64) * cfg.rates.tu_vi_kill_multiplier).round() as i64;
                total_tv_gain = total_tv_gain.saturating_add(tv.max(1));

                let raw_lt = rng.gen_range(mon_lt.0..=mon_lt.1.max(mon_lt.0));
                let lt = ((raw_lt as f64) * cfg.rates.linh_thach_drop_multiplier).round() as i64;
                total_lt_gain = total_lt_gain.saturating_add(lt.max(1));

                for d in &drops {
                    let base_chance = d.get("chance").and_then(|v| v.as_f64()).unwrap_or(0.25);
                    let adj_chance =
                        (base_chance * cfg.rates.item_drop_chance_multiplier).clamp(0.0, 1.0);
                    if rng.gen_bool(adj_chance) {
                        if let Some(item_id) = d.get("item").and_then(|v| v.as_str()) {
                            let qty = if let Some(q_arr) = d.get("qty").and_then(|v| v.as_array()) {
                                let q_min = q_arr.first().and_then(|v| v.as_i64()).unwrap_or(1);
                                let q_max = q_arr.get(1).and_then(|v| v.as_i64()).unwrap_or(q_min);
                                rng.gen_range(q_min..=q_max.max(q_min))
                            } else {
                                1
                            };
                            all_dropped_items.push((item_id.to_string(), qty.max(1)));
                        }
                    }
                }

                if let Some(gd) = gear_drop {
                    let g_chance = gd.get("chance").and_then(|v| v.as_f64()).unwrap_or(0.0);
                    let adj_g = (g_chance * cfg.rates.item_drop_chance_multiplier).clamp(0.0, 1.0);
                    if rng.gen_bool(adj_g) {
                        let tier = gd.get("tier").and_then(|v| v.as_i64()).unwrap_or(1);
                        let slots = ["weapon", "robe", "belt", "boots", "pendant", "ring"];
                        let pick_slot = slots[rng.gen_range(0..slots.len())];
                        let gear_id = if pick_slot == "weapon" {
                            format!("wp_{}_{}", p_sect, tier)
                        } else {
                            format!("{}_{}", pick_slot, tier)
                        };
                        if state.items_catalog.contains_key(&gear_id) {
                            all_dropped_items.push((gear_id, 1));
                        }
                    }
                }
            }
        }

        let extra_rate = db.tu_vi_rate.max(1.0);
        if let Some(ch) = db.characters.get_mut(&account_id) {
            let cur_tv = ch.get("tuVi").and_then(|v| v.as_i64()).unwrap_or(0);
            let cur_lt = ch.get("linhThach").and_then(|v| v.as_i64()).unwrap_or(0);
            let final_tv = ((total_tv_gain as f64) * extra_rate).round() as i64;
            ch["tuVi"] = json!(cur_tv.saturating_add(final_tv));
            ch["linhThach"] = json!(cur_lt.saturating_add(total_lt_gain));

            for (item_id, qty) in &all_dropped_items {
                add_item_to_inventory(state, ch, item_id, *qty, false);
            }
            for (kind, is_boss, _is_world_boss) in &killed_kinds {
                record_monster_kill_for_quests(state, ch, kind);
                if *is_boss {
                    if !ch.get("record").map(|v| v.is_object()).unwrap_or(false) {
                        ch["record"] = json!({"bosses": 0, "bossKills": {}});
                    }
                    let cur_b = ch["record"]
                        .get("bosses")
                        .and_then(|v| v.as_i64())
                        .unwrap_or(0);
                    ch["record"]["bosses"] = json!(cur_b.saturating_add(1));
                    let cur_k = ch["record"]["bossKills"]
                        .get(kind)
                        .and_then(|v| v.as_i64())
                        .unwrap_or(0);
                    ch["record"]["bossKills"][kind] = json!(cur_k.saturating_add(1));
                }
            }
            check_auto_layer_up(state, ch);

            let me_val = ch.clone();
            let new_layer = ch.get("layer").and_then(|v| v.as_i64()).unwrap_or(1);
            let new_realm = ch.get("realm").and_then(|v| v.as_i64()).unwrap_or(0);
            let new_max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(249);
            let new_max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(90);
            if let Some(p) = room.players.get_mut(session_id) {
                p.realm = new_realm;
                p.layer = new_layer;
                p.max_hp = new_max_hp;
                p.max_mp = new_max_mp;
                let pv = serialize_player_entity(p);
                broadcast_room_packet(
                    &room,
                    &json!({"_op": "patch", "players": { session_id: pv }}),
                );
            }
            send_room_msg(tx, "me", me_val);
            for (item_id, qty) in all_dropped_items {
                send_room_msg(
                    tx,
                    "toast",
                    json!({"kind": "loot", "item": item_id, "qty": qty}),
                );
            }
        }
    }
}
