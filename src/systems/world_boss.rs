//! Scheduled world bosses. Room monsters are projections of one durable
//! map/kind/start health pool, shared across every public line. Damage and
//! per-account reward receipts commit in the caller's combat transaction.
//!
//! Public tongVan supplies schedule, contribution threshold, rank cultivation
//! and independent roll counts. Public contentRef supplies the shared daily
//! capKey ledger. Missing private caller choices (special roll order, pity,
//! weighted stone recipient and guild attribution) use the explicitly local
//! policy documented in WORLD_BOSS_RULES_2026-11-28.md.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use crate::systems::item_buffs::RewardBonuses;
use anyhow::{anyhow, ensure, Result};
use rand::Rng;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{BTreeMap, HashMap};

#[path = "world_boss_auction.rs"]
mod auction;
#[path = "world_boss_gear.rs"]
mod gear;
#[path = "world_boss_loot.rs"]
mod loot;

const KEY: &str = "worldBoss:v1";
const DAY: i64 = 86_400_000;
const OFFSET: i64 = 25_200_000;
const DURATION: i64 = 1_800_000;
const SLOTS: [i64; 12] = [30, 150, 270, 390, 450, 510, 570, 750, 870, 990, 1050, 1290];
const STANDARD_ATK: [i64; 99] = [
    60, 135, 212, 293, 377, 465, 553, 643, 736, 1352, 1466, 1577, 1690, 1804, 1921, 2040, 2162,
    2285, 3182, 3336, 4547, 4719, 4895, 5074, 6432, 6632, 6835, 8396, 9430, 9598, 9767, 9937,
    10107, 12287, 12465, 12645, 14843, 18576, 18880, 19187, 19497, 19810, 23628, 23974, 24323,
    28011, 28840, 36287, 37307, 38351, 39418, 40510, 50690, 52033, 59911, 61324, 77435, 79178,
    80950, 82751, 84582, 96512, 98589, 112286, 114180, 139719, 141978, 144260, 146565, 148893,
    173990, 176666, 199188, 200708, 236875, 238604, 240343, 242090, 243846, 278257, 280211, 314017,
    317796, 369006, 373333, 377691, 382079, 386496, 437282, 442231, 494575, 497303, 564616, 567649,
    570693, 573749, 576818, 641766, 645127,
];

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) struct Window {
    pub phase: &'static str,
    pub start: i64,
    pub end: i64,
}

/// Public tongVan.ot/dt/_t, interpreted in Vietnam time as the native server.
pub(crate) fn window(now: i64) -> Window {
    let day = now.saturating_add(OFFSET).div_euclid(DAY);
    for d in [day, day.saturating_add(1)] {
        for minute in SLOTS {
            let start = d.saturating_mul(DAY).saturating_add(minute * 60_000) - OFFSET;
            let end = start.saturating_add(DURATION);
            if now < end {
                return Window {
                    phase: if now >= start {
                        "live"
                    } else if now >= start - 300_000 {
                        "announce"
                    } else {
                        "idle"
                    },
                    start,
                    end,
                };
            }
        }
    }
    unreachable!("the next Vietnam day contains a scheduled world boss")
}

#[derive(Clone, Serialize, Deserialize, Debug)]
struct Contributor {
    damage: i64,
    level: i64,
    sect: String,
    first: i64,
    #[serde(default)]
    guild: Option<String>,
}

#[derive(Clone, Serialize, Deserialize, Debug)]
struct Receipt {
    rank: usize,
    damage: i64,
    qualified: bool,
    #[serde(default)]
    capped: bool,
    kills: i64,
    rolls: usize,
    #[serde(default)]
    limited_rolls: usize,
    tu_vi: i64,
    items: Vec<Value>,
}

#[derive(Clone, Serialize, Deserialize, Debug)]
struct Round {
    map: String,
    kind: String,
    start: i64,
    end: i64,
    level: i64,
    hp: i64,
    max_hp: i64,
    contributors: BTreeMap<u64, Contributor>,
    settled: bool,
    finished: i64,
    outcome: String,
    receipts: BTreeMap<u64, Receipt>,
}

#[derive(Default, Serialize, Deserialize)]
struct Book {
    rounds: BTreeMap<String, Round>,
    #[serde(default)]
    loot: BTreeMap<u64, loot::Ledger>,
}

fn load(db: &PersistentDb) -> Result<Book> {
    db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| {
            serde_json::from_value(v.clone())
                .map_err(|_| anyhow!("Sổ Yêu Vương thế giới không hợp lệ."))
        },
    )
}
fn save(db: &mut PersistentDb, book: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(book)?);
    Ok(())
}
fn key(map: &str, kind: &str, start: i64) -> String {
    format!("{map}:{kind}:{start}")
}
fn monster_id(kind: &str, start: i64) -> String {
    format!("worldBoss:{kind}:{start}")
}
pub(crate) fn is_kind(state: &AppState, kind: &str) -> bool {
    state
        .monsters_catalog
        .get(kind)
        .is_some_and(|v| v["worldBoss"] == true)
}
fn spawn_definition<'a>(state: &'a AppState, map: &str, kind: &str) -> Option<&'a Value> {
    if !is_kind(state, kind) {
        return None;
    }
    state.maps.get(map)?["spawns"]
        .as_array()?
        .iter()
        .find(|s| s["monster"] == kind)
}
fn new_round(state: &AppState, map: &str, kind: &str, w: Window) -> Result<Round> {
    let def = state
        .monsters_catalog
        .get(kind)
        .ok_or_else(|| anyhow!("Thiếu Yêu Vương."))?;
    let max_hp = def["hp"]
        .as_i64()
        .filter(|hp| *hp > 0)
        .ok_or_else(|| anyhow!("Sinh lực Yêu Vương không hợp lệ."))?;
    Ok(Round {
        map: map.into(),
        kind: kind.into(),
        start: w.start,
        end: w.end,
        level: def["level"].as_i64().unwrap_or(0).clamp(0, 98),
        hp: max_hp,
        max_hp,
        contributors: BTreeMap::new(),
        settled: false,
        finished: 0,
        outcome: String::new(),
        receipts: BTreeMap::new(),
    })
}
fn next_start(w: Window) -> i64 {
    window(w.end).start
}

/// Read-only: usable before acquiring room locks. An unopened scheduled round
/// is derived from the catalog; a killed round never appears alive on restart.
pub(crate) fn view_in_db(
    state: &AppState,
    db: &PersistentDb,
    map: &str,
    kind: &str,
    now: i64,
) -> Option<Value> {
    spawn_definition(state, map, kind)?;
    let w = window(now);
    let fallback = new_round(state, map, kind, w).ok()?;
    let Ok(book) = load(db) else {
        return Some(json!({"alive":false,"hp":0,"maxHp":fallback.max_hp,
            "event":true,"phase":w.phase,"startsAt":w.start,"endsAt":w.end,
            "respawnAt":if w.phase=="live" {next_start(w)}else{w.start},
            "level":fallback.level,"worldBoss":true}));
    };
    let round = book
        .rounds
        .get(&key(map, kind, w.start))
        .unwrap_or(&fallback);
    let live = w.phase == "live" && !round.settled && round.hp > 0;
    Some(
        json!({"alive":live,"hp":if live {round.hp}else{0},"maxHp":round.max_hp,
        "event":true,"phase":w.phase,"startsAt":w.start,"endsAt":w.end,
        "respawnAt":if live {0}else if w.phase=="live" {next_start(w)}else{w.start},
        "level":round.level,"worldBoss":true}),
    )
}

fn project(state: &AppState, spawn: &Value, r: &Round, now: i64) -> Result<MonsterInstance> {
    let def = &state.monsters_catalog[&r.kind];
    let x = spawn["x"].as_f64().unwrap_or(0.);
    let y = spawn["y"].as_f64().unwrap_or(0.);
    let sw = spawn["w"].as_f64().unwrap_or(1.).max(1.);
    let sh = spawn["h"].as_f64().unwrap_or(1.).max(1.);
    let live = !r.settled && now >= r.start && now < r.end && r.hp > 0;
    Ok(MonsterInstance {
        id: monster_id(&r.kind, r.start),
        kind: r.kind.clone(),
        element: def["element"].as_str().unwrap_or("thuy").into(),
        behavior: def["behavior"].as_str().unwrap_or("melee").into(),
        is_boss: true,
        is_world_boss: true,
        is_elite: false,
        x: x + sw / 2.,
        y: y + sh / 2.,
        spawn_x: x,
        spawn_y: y,
        spawn_w: sw,
        spawn_h: sh,
        patrol_x: x + sw / 2.,
        patrol_y: y + sh / 2.,
        next_patrol_at: now + 1500,
        hp: if live { r.hp } else { 0 },
        max_hp: r.max_hp,
        atk: def["atk"].as_i64().unwrap_or(1),
        def: def["def"].as_i64().unwrap_or(0),
        speed: def["speed"].as_f64().unwrap_or(2.4),
        range: def["range"].as_f64().unwrap_or(2.),
        aggro_range: def["aggro"].as_f64().unwrap_or(8.),
        attack_ms: def["attackMs"].as_i64().unwrap_or(1500),
        respawn_ms: -1,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: Vec::new(),
        gear_drop: None,
        loot_drop: None,
        abilities: def["abilities"].as_array().cloned().unwrap_or_default(),
        boss_phases: def["boss"]["phases"]
            .as_array()
            .cloned()
            .unwrap_or_default(),
        triggered_phases: Vec::new(),
        ability_cooldowns: HashMap::new(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: false,
        action: if live { String::new() } else { "dead".into() },
        target_session: None,
        last_attack_at: 0,
        respawn_at: if live {
            0
        } else {
            next_start(Window {
                start: r.start,
                end: r.end,
                phase: "live",
            })
        },
        last_killer: String::new(),
        effects: HashMap::new(),
    })
}

/// Materialize missing projections, including after generic dead-monster
/// cleanup, and overwrite stale line-local HP from the authoritative pool.
pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<bool> {
    // World bosses exist only in canonical public map rooms, on every line.
    let spawns: Vec<_> = state
        .maps
        .get(&room.map_id)
        .and_then(|m| m["spawns"].as_array())
        .into_iter()
        .flatten()
        .filter(|s| s["monster"].as_str().is_some_and(|k| is_kind(state, k)))
        .cloned()
        .collect();
    if spawns.is_empty() {
        return Ok(false);
    }
    let public = room.room_id == format!("room_{}_{}", room.map_id, room.line);
    let mut book = load(db)?;
    let mut durable = false;
    // Only the current schedule ID is accepted for damage. Older rounds cannot
    // be replayed, so retain a bounded seven-day ranking history; durable mail
    // still owns every already-issued reward and its unique receipt.
    let before = book.rounds.len();
    book.rounds
        .retain(|_, r| r.end >= now.saturating_sub(7 * DAY));
    durable |= book.rounds.len() != before;
    for round in book.rounds.values_mut() {
        if !round.settled && now >= round.end {
            round.settled = true;
            round.finished = round.end;
            round.outcome = "withdraw".into();
            round.hp = 0;
            durable = true;
        }
    }
    let w = window(now);
    let mut changed = false;
    for spawn in spawns {
        let kind = spawn["monster"].as_str().unwrap();
        let round_key = key(&room.map_id, kind, w.start);
        if public && w.phase == "live" && !book.rounds.contains_key(&round_key) {
            book.rounds
                .insert(round_key.clone(), new_round(state, &room.map_id, kind, w)?);
            durable = true;
        }
        let id = monster_id(kind, w.start);
        let old: Vec<_> = room
            .monsters
            .iter()
            .filter(|(_, m)| m.kind == kind && (!public || w.phase != "live" || m.id != id))
            .map(|(id, _)| id.clone())
            .collect();
        for old in old {
            room.monsters.remove(&old);
            changed = true;
        }
        if !public || w.phase != "live" {
            continue;
        }
        let round = &book.rounds[&round_key];
        if let Some(monster) = room.monsters.get_mut(&id) {
            let hp = if round.settled { 0 } else { round.hp };
            changed |= monster.hp != hp || monster.max_hp != round.max_hp;
            monster.hp = hp;
            monster.max_hp = round.max_hp;
            monster.respawn_ms = -1;
            monster.respawn_at = if hp > 0 { 0 } else { next_start(w) };
            if hp <= 0 {
                monster.action = "dead".into();
                monster.target_session = None;
                monster.pending_telegraph = None;
                monster.effects.clear();
            }
        } else if !round.settled {
            room.monsters
                .insert(id, project(state, &spawn, round, now)?);
            changed = true;
        }
    }
    if durable {
        save(db, &book)?;
    }
    Ok(changed || durable)
}

pub(crate) fn allow_monster_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    mid: &str,
    now: i64,
) -> Option<bool> {
    let monster = room.monsters.get(mid)?;
    if !is_kind(state, &monster.kind) {
        return None;
    }
    let w = window(now);
    Some(
        room.room_id == format!("room_{}_{}", room.map_id, room.line)
            && w.phase == "live"
            && mid == monster_id(&monster.kind, w.start)
            && spawn_definition(state, &room.map_id, &monster.kind).is_some()
            && db.characters.get(&aid).is_some_and(|ch| {
                ch["map"] == room.map_id && ch["instance"].as_str().unwrap_or("").is_empty()
            })
            && room.players.iter().any(|(sid, p)| {
                p.account_id == aid
                    && p.session_id == *sid
                    && p.hp > 0
                    && p.dead_at == 0
                    && p.action != "dead"
                    && !p.tx.is_closed()
                    && state
                        .active_sessions
                        .get(&aid)
                        .is_some_and(|s| s.value() == sid)
            }),
    )
}

fn threshold(max_hp: i64, player_level: i64, boss_level: i64) -> i64 {
    let p = STANDARD_ATK[player_level.clamp(0, 98) as usize] as f64;
    let b = STANDARD_ATK[boss_level.clamp(0, 98) as usize] as f64;
    (max_hp as f64 * 0.004 * (p / b).min(1.)).ceil().max(1.) as i64
}
fn rank_kills(rank: usize) -> i64 {
    match rank {
        1 => 200,
        2..=3 => 150,
        4..=10 => 120,
        _ => 90,
    }
}
fn own_rolls(rank: usize) -> usize {
    match rank {
        1 => 3,
        2..=3 => 2,
        _ => 1,
    }
}
fn cultivation(level: i64, kills: i64) -> i64 {
    let level = level.max(0) as f64;
    let table = [(0., 30.), (18., 43.), (27., 48.), (36., 62.), (45., 60.)];
    let mut rate = 60.;
    for p in table.windows(2) {
        if level <= p[1].0 {
            rate = p[0].1 + (p[1].1 - p[0].1) * (level - p[0].0) / (p[1].0 - p[0].0);
            break;
        }
    }
    (kills as f64 * (rate / 15.) * (300. + 9. * level)).round() as i64
}

/// Public contentRef.Gt and itemsAndEquipmentCatalog.Bu: 3 base claims,
/// +2 while the hunt card is active, plus the paid tier's actual bossExtra.
/// Restore effects through the combat contract so expired cards cannot extend
/// the reward cap merely because an offline character still stores them.
fn reward_cap(state: &AppState, ch: &Value, now: i64) -> i64 {
    let card =
        super::combat_effects::restore(state, &ch["effects"], now).contains_key("theSanBoss");
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0).max(0);
    let extra = state.mechanics_raw["vipLevels"]
        .as_array()
        .and_then(|levels| {
            levels
                .iter()
                .rev()
                .find(|level| level["need"].as_i64().is_some_and(|need| need <= paid))
        })
        .and_then(|level| level["bossExtra"].as_i64())
        .unwrap_or(0)
        .max(0);
    (3_i64 + if card { 2 } else { 0 }).saturating_add(extra)
}

/// Public contentRef.Kt/qt/Yt stores one count per capKey in bossDay.n and
/// resets at Vietnam midnight. Current world bosses all share "worldBoss";
/// the catalog key is used instead of an account's map, room line or round.
fn reward_used(ch: &Value, cap_key: &str, now: i64) -> Result<i64> {
    let saved = &ch["bossDay"];
    if saved.is_null() {
        return Ok(0);
    }
    ensure!(
        saved.is_object() && saved["day"].is_string(),
        "Lượt Yêu Vương không hợp lệ."
    );
    if saved["day"] != super::social_economy::activity_day(now) {
        return Ok(0);
    }
    ensure!(saved["n"].is_object(), "Lượt Yêu Vương không hợp lệ.");
    let Some(used) = saved["n"].get(cap_key) else {
        return Ok(0);
    };
    used.as_i64()
        .filter(|used| *used >= 0)
        .ok_or_else(|| anyhow!("Lượt Yêu Vương không hợp lệ."))
}

fn record_reward(ch: &mut Value, cap_key: &str, used: i64, now: i64) {
    let day = super::social_economy::activity_day(now);
    if ch["bossDay"]["day"] != day {
        ch["bossDay"] = json!({"day":day,"n":{}});
    }
    ch["bossDay"]["n"][cap_key] = json!(used.saturating_add(1));
}

/// Normal material drops are owned by activityDrops, not by the raw monster
/// catalog. This is the public worldBoss filter for the five current bosses;
/// all their permitted raw entries are limited (`rare`) and stay excluded
/// until the separate limited-drop settlement contract is available.
fn catalog_drop_allowed(id: &str) -> bool {
    id.starts_with("cos_") || id.starts_with("huyenHinh_") || id == "thanThuAn"
}

fn reward_items(
    state: &AppState,
    ch: &Value,
    r: &Round,
    member: &Contributor,
    rank: usize,
    now: i64,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    let bonuses = RewardBonuses::from_character(ch, now);
    let element = ch["root"]["elements"]
        .as_array()
        .and_then(|a| a.first())
        .and_then(Value::as_str);
    let mut items = super::social_economy::activity_rewards::items_at(
        state,
        "worldBoss",
        member.level,
        rank_kills(rank) as f64,
        element,
        now,
        &mut *random,
    )?;
    // Public worldBoss base rows have no bound split. Mail's legacy default
    // is bound, so encode the source's unbound state explicitly at delivery.
    for item in &mut items {
        if item.get("bound").is_none() {
            item["bound"] = json!(false);
        }
    }
    let def = &state.monsters_catalog[&r.kind];
    for _ in 0..own_rolls(rank) {
        // Keep catalog-vetted ordinary rows; never mint the catalog's denied
        // material rows or silently fold rare/quota drops into this path.
        for drop in def["drops"].as_array().into_iter().flatten() {
            let Some(id) = drop["item"].as_str() else {
                continue;
            };
            if drop["quest"] == true
                || drop["rare"] == true
                || !catalog_drop_allowed(id)
                || !state.items_catalog.contains_key(id)
            {
                continue;
            }
            if random() < bonuses.nongear_drop_chance(drop["chance"].as_f64().unwrap_or(0.), false)
            {
                let lo = drop["qty"][0].as_i64().unwrap_or(1).max(1);
                let hi = drop["qty"][1].as_i64().unwrap_or(lo).max(lo);
                let qty = lo + (random() * (hi - lo + 1) as f64).floor() as i64;
                items.push(json!({"id":id,"qty":qty.min(hi),"bound":false}));
            }
        }
        // Use the public generic gear generator and the catalog's 1.5 rarity
        // bonus. Connecting that catalog field to the generic generator is a
        // local server interpretation: the archived private drop caller is
        // absent. Do not invent additional quality or pity multipliers.
        if let Some(gear) = def.get("gear").filter(|v| v.is_object()) {
            if random() < bonuses.gear_drop_chance(gear["chance"].as_f64().unwrap_or(0.)) {
                let tier = gear["tier"].as_i64().unwrap_or(1);
                let slots = ["weapon", "robe", "belt", "boots", "pendant"];
                let slot = slots[(random() * slots.len() as f64).floor() as usize % slots.len()];
                let id = if slot == "weapon" {
                    format!("wp_{}_{tier}", member.sect)
                } else {
                    format!("{slot}_{tier}")
                };
                ensure!(
                    state.items_catalog.contains_key(&id),
                    "Thiếu trang bị Yêu Vương."
                );
                let mut item = gear::generate(
                    state,
                    &id,
                    gear["rarityBonus"].as_f64().unwrap_or(0.),
                    random,
                )?;
                item["bound"] = json!(false);
                items.push(item);
            }
        }
    }
    Ok(items)
}

/// Local caller for tongVan.$/ht/gt: one 25% kill-level lottery, weighted by
/// authoritative rank, among qualified uncapped level-63 participants with an
/// unspent wbChau claim. All qualifying level-63 normal recipients receive
/// the public fallback when they are not the selected winner.
fn stone_rewards(
    state: &AppState,
    db: &PersistentDb,
    round: &Round,
    ranked: &[(u64, Contributor)],
    now: i64,
    random: &mut impl FnMut() -> f64,
) -> Result<BTreeMap<u64, bool>> {
    let mut result = BTreeMap::new();
    if !["huyetThanhHoang", "phanHaHanBat"].contains(&round.kind.as_str()) {
        return Ok(result);
    }
    let mut candidates = Vec::new();
    let cap_key = state.monsters_catalog[&round.kind]["capKey"]
        .as_str()
        .unwrap_or(&round.kind);
    for (index, (aid, member)) in ranked.iter().enumerate() {
        let Some(ch) = db.characters.get(aid) else {
            continue;
        };
        if member.level < 63
            || member.damage < threshold(round.max_hp, member.level, round.level)
            || reward_used(ch, cap_key, now)? >= reward_cap(state, ch, now)
        {
            continue;
        }
        result.insert(*aid, false);
        if reward_used(ch, "wbChau", now)? < 1 {
            let weight = match index + 1 {
                1 => 1.,
                2..=3 => 0.5,
                4..=10 => 0.25,
                _ => 0.06,
            };
            candidates.push((*aid, weight));
        }
    }
    if !candidates.is_empty() && loot::roll(random)? < 0.25 {
        let total: f64 = candidates.iter().map(|(_, weight)| weight).sum();
        let mut target = loot::roll(random)? * total;
        let mut winner = candidates.last().unwrap().0;
        for (aid, weight) in candidates {
            if target < weight {
                winner = aid;
                break;
            }
            target -= weight;
        }
        result.insert(winner, true);
    }
    Ok(result)
}

fn settle(
    state: &AppState,
    db: &mut PersistentDb,
    round: &mut Round,
    ledgers: &mut BTreeMap<u64, loot::Ledger>,
    now: i64,
    random: &mut impl FnMut() -> f64,
) -> Result<()> {
    settle_with_presence(state, db, round, ledgers, now, &[], random)
}

fn settle_with_presence(
    state: &AppState,
    db: &mut PersistentDb,
    round: &mut Round,
    ledgers: &mut BTreeMap<u64, loot::Ledger>,
    now: i64,
    live: &[u64],
    random: &mut impl FnMut() -> f64,
) -> Result<()> {
    if round.settled {
        return Ok(());
    }
    ensure!(
        round.hp == 0 && now >= round.start && now < round.end,
        "Đợt Yêu Vương chưa kết thúc hợp lệ."
    );
    let mut ranked: Vec<_> = round
        .contributors
        .iter()
        .map(|(aid, c)| (*aid, c.clone()))
        .collect();
    ranked.sort_by(|a, b| {
        b.1.damage
            .cmp(&a.1.damage)
            .then(a.1.first.cmp(&b.1.first))
            .then(a.0.cmp(&b.0))
    });
    let stones = stone_rewards(state, db, round, &ranked, now, random)?;
    for (i, (aid, member)) in ranked.into_iter().enumerate() {
        let rank = i + 1;
        let qualified = member.damage >= threshold(round.max_hp, member.level, round.level);
        let wine = if live.contains(&aid) {
            super::consumables::party_wine_pct(db, aid, live, now)
        } else {
            0
        };
        let Some(ch) = db.characters.get_mut(&aid) else {
            continue;
        };
        let bonuses = RewardBonuses::from_character(ch, now).with_party_wine(wine);
        let receipt_id = format!(
            "worldBoss:{}:{}:{}:{aid}",
            round.map, round.kind, round.start
        );
        ensure!(
            ch["mail"].is_null() || ch["mail"].is_array(),
            "Hộp thư không hợp lệ."
        );
        if ch["mail"]
            .as_array()
            .is_some_and(|m| m.iter().any(|m| m["id"] == receipt_id))
        {
            continue;
        }
        let cap_key = state.monsters_catalog[&round.kind]["capKey"]
            .as_str()
            .unwrap_or(&round.kind);
        let used = if qualified {
            reward_used(ch, cap_key, now)?
        } else {
            0
        };
        let capped = qualified && used >= reward_cap(state, ch, now);
        let rewarded = qualified && !capped;
        let (kills, rolls, tu_vi, mut items) = if rewarded {
            let mut items = reward_items(state, ch, round, &member, rank, now, random)?;
            let ledger = ledgers.entry(aid).or_default();
            items.extend(loot::gear_rolls_with_bonuses(
                state,
                &state.monsters_catalog[&round.kind],
                &member,
                ledger,
                own_rolls(rank),
                bonuses,
                random,
            )?);
            loot::project_pity(ch, &state.monsters_catalog[&round.kind], ledger)?;
            (
                rank_kills(rank),
                own_rolls(rank),
                bonuses.tu_vi_gain(cultivation(member.level, rank_kills(rank))),
                items,
            )
        } else {
            (0, 0, 0, Vec::new())
        };
        // Limited rows are the explicit exception to normal daily quota:
        // qualifying capped players keep rank-owned rolls at half chance.
        if qualified {
            for _ in 0..own_rolls(rank) {
                items.extend(loot::limited_roll_with_bonuses(
                    state,
                    &state.monsters_catalog[&round.kind],
                    capped,
                    bonuses,
                    false,
                    random,
                )?);
            }
        }
        if let Some(won) = stones.get(&aid) {
            let id = if *won { "daoVucChau" } else { "vucThach" };
            ensure!(
                state.items_catalog.contains_key(id),
                "Thiếu phần thưởng Vực Châu."
            );
            items.push(json!({"id":id,"qty":if *won {1}else{20},"bound":false}));
            if *won {
                let used = reward_used(ch, "wbChau", now)?;
                record_reward(ch, "wbChau", used, now);
            }
        }
        if rewarded || !items.is_empty() {
            if ch["mail"].is_null() {
                ch["mail"] = json!([]);
            }
            ch["mail"].as_array_mut().unwrap().push(json!({"id":receipt_id,
                "from":"Yêu Vương thế giới","subject":"Phần thưởng Yêu Vương thế giới",
                "body":format!("Hạng sát thương {rank}. Phần thưởng cá nhân theo đóng góp thực tế."),
                "at":now,"expires":now+30*DAY,"items":items,"tuVi":tu_vi,
                "claimed":false,"read":false}));
            if rewarded {
                record_reward(ch, cap_key, used, now);
            }
        }
        if qualified {
            super::liveops::record_progress(state, ch, "worldBoss", 1, now);
            super::liveops::record_progress(state, ch, "boss", 1, now);
            crate::systems::quest_progress::record_kill(state, ch, &round.kind);
            if !ch["record"].is_object() {
                ch["record"] = json!({});
            }
            if !ch["record"]["bossKills"].is_object() {
                ch["record"]["bossKills"] = json!({});
            }
            ch["record"]["bosses"] = json!(ch["record"]["bosses"]
                .as_i64()
                .unwrap_or(0)
                .saturating_add(1));
            ch["record"]["bossKills"][&round.kind] = json!(ch["record"]["bossKills"][&round.kind]
                .as_i64()
                .unwrap_or(0)
                .saturating_add(1));
        }
        round.receipts.insert(
            aid,
            Receipt {
                rank,
                damage: member.damage,
                qualified,
                capped,
                kills,
                rolls,
                limited_rolls: if qualified { own_rolls(rank) } else { 0 },
                tu_vi,
                items,
            },
        );
    }
    auction::settle(state, db, round, now)?;
    round.settled = true;
    round.finished = now;
    round.outcome = "kill".into();
    Ok(())
}

/// Return Some for every catalog world boss, including invalid locations and
/// expired/stale projections, so no caller can fall back to ordinary rewards.
#[allow(clippy::too_many_arguments)]
pub(crate) fn monster_damage(
    state: &AppState,
    db: &mut PersistentDb,
    map: &str,
    instance: &str,
    aid: u64,
    monster: &mut MonsterInstance,
    proposed: i64,
    now: i64,
) -> Result<Option<i64>> {
    monster_damage_with_presence(state, db, map, instance, aid, monster, proposed, now, &[])
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn monster_damage_with_presence(
    state: &AppState,
    db: &mut PersistentDb,
    map: &str,
    instance: &str,
    aid: u64,
    monster: &mut MonsterInstance,
    proposed: i64,
    now: i64,
    live: &[u64],
) -> Result<Option<i64>> {
    if !is_kind(state, &monster.kind) {
        return Ok(None);
    }
    // Catalog ownership remains authoritative even for a stale or malformed
    // projection whose legacy runtime flag was false.
    monster.is_world_boss = true;
    let w = window(now);
    let valid = proposed > 0
        && instance.is_empty()
        && w.phase == "live"
        && monster.id == monster_id(&monster.kind, w.start)
        && spawn_definition(state, map, &monster.kind).is_some()
        && state
            .active_sessions
            .get(&aid)
            .is_some_and(|sid| !sid.is_empty())
        && db.characters.get(&aid).is_some_and(|ch| {
            ch["map"] == map
                && ch["instance"].as_str().unwrap_or("").is_empty()
                && ch["hp"].as_i64().unwrap_or(0) > 0
        });
    if !valid {
        return Ok(Some(0));
    }
    let ch = &db.characters[&aid];
    let level = super::inventory_smith::character_level(ch).clamp(0, 98);
    let sect = ch["sect"].as_str().unwrap_or("thaiHu").to_owned();
    let guild = auction::snapshot_guild(db, aid);
    let mut book = load(db)?;
    let k = key(map, &monster.kind, w.start);
    if !book.rounds.contains_key(&k) {
        book.rounds
            .insert(k.clone(), new_round(state, map, &monster.kind, w)?);
    }
    let round = book.rounds.get_mut(&k).unwrap();
    let actual = if round.settled {
        0
    } else {
        proposed.min(round.hp).max(0)
    };
    if actual <= 0 {
        monster.hp = round.hp;
        return Ok(Some(0));
    }
    round.hp = round.hp.saturating_sub(actual);
    let contribution = round.contributors.entry(aid).or_insert(Contributor {
        damage: 0,
        level,
        sect,
        first: now,
        guild,
    });
    contribution.damage = contribution.damage.saturating_add(actual);
    contribution.level = contribution.level.max(level);
    if round.hp == 0 {
        let mut random = rand::thread_rng();
        settle_with_presence(state, db, round, &mut book.loot, now, live, &mut || {
            random.gen::<f64>()
        })?;
    }
    monster.hp = round.hp;
    monster.max_hp = round.max_hp;
    monster.respawn_ms = -1;
    monster.respawn_at = if round.hp == 0 { next_start(w) } else { 0 };
    save(db, &book)?;
    Ok(Some(actual))
}

#[cfg(test)]
#[path = "world_boss_tests.rs"]
mod tests;
