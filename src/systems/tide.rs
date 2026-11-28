//! Field Tide: real combat credit, durable leaders, observed formation holds
//! and one final top-three settlement. Runtime monsters are projections of the
//! durable event book, so reconnects and restarts cannot reset boss health or
//! repeat rewards. No client-supplied score, duration or kill is accepted.
use crate::{
    state::{AppState, MapRoom, MonsterInstance, PersistentDb},
    ws::{reject_action, send_room_msg},
};
use anyhow::{anyhow, ensure, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{BTreeMap, HashMap};
use std::sync::Arc;
use tokio::sync::mpsc;

const VN_OFFSET_MS: i64 = 25_200_000;
const PERIOD_MS: i64 = 21_600_000;
const DURATION_MS: i64 = 1_200_000;
const LEVEL_MIN: i64 = 9;
const MILESTONES: [i64; 3] = [20, 60, 120];
const VARIANTS: [&str; 3] = ["flee", "tran", "vuong"];
const BOOK_KEY: &str = "tide:v1";
const DAY_MS: i64 = 86_400_000;
const LEADER_AT: i64 = 900_000;
const FLEE_AT: i64 = 480_000;
const FLEE_DURATION: i64 = 120_000;
const TRAN_EVERY: i64 = 60_000;
const TRAN_DURATION: i64 = 40_000;
const TRAN_HOLD: i64 = 10_000;
const TRAN_MIN: i64 = 3_000;
const TRAN_RADIUS: f64 = 3.;
const OBSERVATION_MAX: i64 = 1_000;
const TOP_REWARDS: [i64; 3] = [5, 3, 2];

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
struct Book {
    rounds: BTreeMap<i64, Round>,
    encounters: BTreeMap<String, Encounter>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Round {
    start: i64,
    end: i64,
    settled: bool,
    top: Vec<Standing>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Standing {
    account: u64,
    name: String,
    points: i64,
    level: i64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Encounter {
    start: i64,
    map: String,
    line: u32,
    last_tick: i64,
    last_broadcast: i64,
    leader: Option<Leader>,
    tran: Option<Formation>,
    tran_done: i64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Leader {
    id: String,
    kind: String,
    hp: i64,
    max_hp: i64,
    x: f64,
    y: f64,
    expires: i64,
    finished: bool,
    escaped: bool,
    damage: BTreeMap<u64, i64>,
    /// Immutable point receipts survive deletion/claiming of reward mail.
    credited: Vec<u64>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Formation {
    slot: i64,
    x: f64,
    y: f64,
    end: i64,
    hold: i64,
    finished: bool,
    holders: BTreeMap<u64, Holder>,
    credited: Vec<u64>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Holder {
    session: String,
    seen: i64,
    held: i64,
}

fn load(db: &PersistentDb) -> Result<Book> {
    db.liveops_state.get(BOOK_KEY).map_or_else(
        || Ok(Book::default()),
        |value| {
            serde_json::from_value(value.clone()).map_err(|_| anyhow!("Sổ Thú Triều không hợp lệ."))
        },
    )
}

fn save(db: &mut PersistentDb, book: &Book) -> Result<()> {
    db.liveops_state
        .insert(BOOK_KEY.into(), serde_json::to_value(book)?);
    Ok(())
}

fn encounter_key(start: i64, map: &str, line: u32) -> String {
    format!("{start}:{map}:{line}")
}

fn leader_id(start: i64, map: &str, line: u32) -> String {
    format!("tide:leader:{start}:{map}:{line}")
}

pub(crate) fn is_monster(id: &str) -> bool {
    id.starts_with("tide:leader:")
}

pub(crate) fn is_fleeing(id: &str, now: i64) -> bool {
    let when = window(now);
    is_monster(id)
        && when.phase_live
        && variant(when.start) == "flee"
        && id
            .strip_prefix("tide:leader:")
            .and_then(|s| s.split(':').next())
            .and_then(|s| s.parse::<i64>().ok())
            == Some(when.start)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct Window {
    start: i64,
    end: i64,
    next: i64,
    phase_live: bool,
}

fn window(now: i64) -> Window {
    let local_now = now.saturating_add(VN_OFFSET_MS);
    let local_start = local_now.div_euclid(PERIOD_MS) * PERIOD_MS;
    let start = local_start.saturating_sub(VN_OFFSET_MS);
    let end = start.saturating_add(DURATION_MS);
    let live = now >= start && now < end;
    let next = if live {
        start
    } else {
        start.saturating_add(PERIOD_MS)
    };
    Window {
        start,
        end,
        next,
        phase_live: live,
    }
}

fn variant(start: i64) -> &'static str {
    // Public activityDrops.v2.js assigns variants from the absolute period
    // number, after map scheduling has accounted for the client's local offset.
    let index = start.div_euclid(PERIOD_MS).rem_euclid(3) as usize;
    VARIANTS[index]
}

fn eligible_map(state: &AppState, map_id: &str) -> bool {
    let Some(map) = state.maps.get(map_id) else {
        return false;
    };
    if ["safe", "hidden", "sect", "vault", "war", "outland"]
        .iter()
        .any(|flag| map[*flag].as_bool() == Some(true))
    {
        return false;
    }
    let mut normal_level = None;
    for spawn in map["spawns"].as_array().into_iter().flatten() {
        let Some(kind) = spawn["monster"].as_str() else {
            continue;
        };
        let Some(def) = state.monsters_catalog.get(kind) else {
            continue;
        };
        if def["boss"].is_object()
            || def["boss"] == true
            || def["elite"].is_object()
            || def["elite"] == true
            || def["rare"].is_object()
            || def["rare"] == true
            || def["worldBoss"] == true
        {
            continue;
        }
        let level = def["level"].as_i64().unwrap_or(0);
        normal_level = Some(normal_level.unwrap_or(0_i64).max(level));
    }
    normal_level.is_some_and(|level| level >= LEVEL_MIN)
}

fn round_row(ch: &Value, start: i64) -> Value {
    ch["welfare"]["tide"]["rounds"][start.to_string()].clone()
}

fn number(value: &Value) -> i64 {
    value.as_i64().unwrap_or(0).max(0)
}

fn reward_items(tier: usize) -> Vec<Value> {
    let mut items = match tier {
        0 => vec![
            json!({"id":"cuongHoaThach","qty":10}),
            json!({"id":"thuLinhChau","qty":1}),
            json!({"id":"boiLinhDan","qty":1}),
        ],
        1 => vec![
            json!({"id":"cuongHoaThach","qty":15}),
            json!({"id":"taiTaoTinh","qty":15}),
            json!({"id":"thuLinhChau","qty":1}),
            json!({"id":"boiLinhDan","qty":1}),
        ],
        _ => vec![
            json!({"id":"cuongHoaThach","qty":20}),
            json!({"id":"taiTaoTinh","qty":20}),
            json!({"id":"hoPhuThach","qty":1}),
            json!({"id":"thuLinhChau","qty":2}),
            json!({"id":"boiLinhDan","qty":1}),
        ],
    };
    items.push(json!({"id":"thuTrieuYeuLan","qty":([3,6,10][tier])}));
    let honor = [0, 1, 2][tier];
    if honor > 0 {
        items.push(json!({"id":"honAnTieuPham","qty":honor}));
    }
    items
}

fn append_milestone_mail(ch: &mut Value, start: i64, tier: usize, now: i64) -> bool {
    if !ch["mail"].is_null() && !ch["mail"].is_array() {
        return false;
    }
    let id = format!("tide:{start}:{tier}");
    if ch["mail"]
        .as_array()
        .is_some_and(|mail| mail.iter().any(|m| m["id"] == id))
    {
        return true;
    }
    let items = reward_items(tier);
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    ch["mail"].as_array_mut().unwrap().push(json!({
        "id":id,
        "from":"Hộ Thú Sứ",
        "subject":format!("Thú Triều · mốc {} điểm", MILESTONES[tier]),
        "body":"Phần thưởng mốc Thú Triều của đạo hữu. Vật phẩm được gửi kèm theo thư.",
        "at":now,
        "items":items,
        "claimed":false,
        "read":false
    }));
    true
}

fn add_points(state: &AppState, ch: &mut Value, start: i64, delta: i64, now: i64) -> Result<()> {
    ensure!(delta > 0, "Điểm Thú Triều không hợp lệ.");
    ensure!(
        ch["welfare"].is_null() || ch["welfare"].is_object(),
        "Phúc lợi không hợp lệ."
    );
    ensure!(
        ch["welfare"]["tide"].is_null() || ch["welfare"]["tide"].is_object(),
        "Sổ điểm Thú Triều không hợp lệ."
    );
    ensure!(
        ch["welfare"]["tide"]["rounds"].is_null() || ch["welfare"]["tide"]["rounds"].is_object(),
        "Sổ điểm Thú Triều không hợp lệ."
    );
    let mut candidate = ch.clone();
    let key = start.to_string();
    let points = number(&candidate["welfare"]["tide"]["rounds"][&key]["pts"]).saturating_add(delta);
    let mut got = round_row(&candidate, start)["got"]
        .as_array()
        .cloned()
        .unwrap_or_default();
    let mut reached = false;
    for (tier, need) in MILESTONES.iter().copied().enumerate() {
        let claimed = got.iter().any(|item| item.as_u64() == Some(tier as u64));
        if points >= need && !claimed {
            ensure!(
                append_milestone_mail(&mut candidate, start, tier, now),
                "Hộp thư không hợp lệ."
            );
            got.push(json!(tier));
            reached = true;
        }
    }
    candidate["welfare"]["tide"]["rounds"][&key] = json!({"pts":points,"got":got,"at":now});
    if reached && candidate["welfare"]["tide"]["weeklyRound"].as_i64() != Some(start) {
        candidate["welfare"]["tide"]["weeklyRound"] = json!(start);
        crate::systems::quest_progress::record_activity(state, &mut candidate, "tide", 1);
    }
    *ch = candidate;
    Ok(())
}

/// Count only a real kill that has already been committed through combat's
/// authoritative reward path. The map and monster are revalidated against the
/// public spawn/catalog definitions to exclude boss/instance/peace-map spoofing.
pub(crate) fn record_kill(state: &AppState, ch: &mut Value, monster_kind: &str, now: i64) -> bool {
    let when = window(now);
    if !when.phase_live
        || ch["instance"].as_str().is_some_and(|s| !s.is_empty())
        || crate::systems::inventory_smith::character_level(ch) < LEVEL_MIN
    {
        return false;
    }
    let map_id = ch["map"].as_str().unwrap_or("");
    if !eligible_map(state, map_id) {
        return false;
    }
    let Some(map) = state.maps.get(map_id) else {
        return false;
    };
    if !map["spawns"]
        .as_array()
        .into_iter()
        .flatten()
        .any(|spawn| spawn["monster"].as_str() == Some(monster_kind))
    {
        return false;
    }
    let Some(monster) = state.monsters_catalog.get(monster_kind) else {
        return false;
    };
    let is_elite = monster["elite"].is_object() || monster["elite"] == true;
    if monster["boss"].is_object()
        || monster["boss"] == true
        || monster["rare"].is_object()
        || monster["rare"] == true
        || monster["worldBoss"] == true
        || (is_elite && variant(when.start) != "vuong")
    {
        return false;
    }
    let player_level = crate::systems::inventory_smith::character_level(ch);
    let monster_level = monster["level"].as_i64().unwrap_or(0);
    if monster_level < player_level.saturating_sub(8) {
        return false;
    }

    let delta = if is_elite { 3 } else { 1 };
    add_points(state, ch, when.start, delta, now).is_ok()
}

fn public_room(room: &MapRoom) -> bool {
    room.room_id == format!("room_{}_{}", room.map_id, room.line)
}

fn eligible_character(ch: &Value, map: &str) -> bool {
    ch["map"] == map
        && ch["instance"].as_str().is_none_or(str::is_empty)
        && crate::systems::inventory_smith::character_level(ch) >= LEVEL_MIN
}

fn live_holders(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
) -> Vec<(u64, String, f64, f64)> {
    let mut players: Vec<_> = room
        .players
        .iter()
        .filter_map(|(sid, p)| {
            (p.account_id > 0
                && p.session_id == *sid
                && p.hp > 0
                && p.dead_at == 0
                && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation")
                && p.x.is_finite()
                && p.y.is_finite()
                && !p.tx.is_closed()
                && state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|active| active.value() == sid)
                && db
                    .characters
                    .get(&p.account_id)
                    .is_some_and(|ch| eligible_character(ch, &room.map_id)))
            .then(|| (p.account_id, sid.clone(), p.x, p.y))
        })
        .collect();
    players.sort_by_key(|row| row.0);
    players.dedup_by_key(|row| row.0);
    players
}

pub(crate) fn allow_monster_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    account: u64,
    mid: &str,
    now: i64,
) -> Option<bool> {
    if !is_monster(mid) {
        return None;
    }
    let when = window(now);
    Some(
        when.phase_live
            && public_room(room)
            && eligible_map(state, &room.map_id)
            && mid == leader_id(when.start, &room.map_id, room.line)
            && live_holders(state, db, room).iter().any(|p| p.0 == account),
    )
}

fn leader_definition<'a>(
    state: &'a AppState,
    map: &str,
    start: i64,
) -> Option<(&'a str, &'a Value, &'a Value)> {
    let spawns = state.maps.get(map)?["spawns"].as_array()?;
    let mut candidates = spawns
        .iter()
        .filter_map(|spawn| {
            let kind = spawn["monster"].as_str()?;
            let definition = state.monsters_catalog.get(kind)?;
            if definition["worldBoss"] == true
                || definition["rare"].is_object()
                || definition["rare"] == true
            {
                return None;
            }
            let boss = definition["boss"].is_object() || definition["boss"] == true;
            let elite = definition["elite"].is_object() || definition["elite"] == true;
            let weight = if variant(start) == "vuong" && boss {
                2
            } else if !boss && elite {
                1
            } else if !boss {
                0
            } else {
                return None;
            };
            Some((
                weight,
                definition["level"].as_i64().unwrap_or(0),
                kind,
                definition,
                spawn,
            ))
        })
        .collect::<Vec<_>>();
    candidates.sort_by(|a, b| {
        b.0.cmp(&a.0)
            .then_with(|| b.1.cmp(&a.1))
            .then_with(|| a.2.cmp(b.2))
    });
    candidates
        .first()
        .map(|(_, _, kind, definition, spawn)| (*kind, *definition, *spawn))
}

fn spawn_position(spawn: &Value) -> (f64, f64) {
    (
        spawn["x"].as_f64().unwrap_or(2.) + spawn["w"].as_f64().unwrap_or(1.).max(1.) / 2.,
        spawn["y"].as_f64().unwrap_or(2.) + spawn["h"].as_f64().unwrap_or(1.).max(1.) / 2.,
    )
}

fn new_leader(state: &AppState, encounter: &Encounter, players: usize) -> Result<Leader> {
    let (kind, definition, spawn) = leader_definition(state, &encounter.map, encounter.start)
        .ok_or_else(|| anyhow!("Bãi săn không có Thú Vương hợp lệ."))?;
    let base = definition["hp"].as_i64().unwrap_or(1).max(1);
    // Public activityDrops.v2 no: baseHP * (2 + 2.5 * max(1, players)).
    let max_hp = (base as f64 * (2. + 2.5 * players.max(1) as f64)).round() as i64;
    let (x, y) = spawn_position(spawn);
    Ok(Leader {
        id: leader_id(encounter.start, &encounter.map, encounter.line),
        kind: kind.into(),
        hp: max_hp,
        max_hp,
        x,
        y,
        expires: encounter.start
            + if variant(encounter.start) == "flee" {
                FLEE_AT + FLEE_DURATION
            } else {
                DURATION_MS
            },
        finished: false,
        escaped: false,
        damage: BTreeMap::new(),
        credited: Vec::new(),
    })
}

fn projection(state: &AppState, leader: &Leader, now: i64) -> MonsterInstance {
    let definition = &state.monsters_catalog[&leader.kind];
    MonsterInstance {
        id: leader.id.clone(),
        kind: leader.kind.clone(),
        element: definition["element"].as_str().unwrap_or("moc").into(),
        behavior: definition["behavior"].as_str().unwrap_or("melee").into(),
        is_boss: true,
        is_world_boss: false,
        is_elite: false,
        x: leader.x,
        y: leader.y,
        spawn_x: leader.x - 1.,
        spawn_y: leader.y - 1.,
        spawn_w: 2.,
        spawn_h: 2.,
        patrol_x: leader.x,
        patrol_y: leader.y,
        next_patrol_at: now + 1_500,
        hp: leader.hp,
        max_hp: leader.max_hp,
        atk: definition["atk"].as_i64().unwrap_or(1),
        def: definition["def"].as_i64().unwrap_or(0),
        speed: definition["speed"].as_f64().unwrap_or(2.4),
        range: definition["range"].as_f64().unwrap_or(1.4),
        aggro_range: definition["aggro"].as_f64().unwrap_or(8.),
        attack_ms: definition["attackMs"].as_i64().unwrap_or(1_500),
        respawn_ms: -1,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: Vec::new(),
        gear_drop: None,
        loot_drop: None,
        abilities: definition["abilities"]
            .as_array()
            .cloned()
            .unwrap_or_default(),
        boss_phases: definition["boss"]["phases"]
            .as_array()
            .cloned()
            .unwrap_or_default(),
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
    }
}

fn formation_position(state: &AppState, map: &str, slot: i64) -> Option<(f64, f64)> {
    let spawns: Vec<_> = state.maps.get(map)?["spawns"]
        .as_array()?
        .iter()
        .filter(|spawn| {
            spawn["monster"]
                .as_str()
                .and_then(|kind| state.monsters_catalog.get(kind))
                .is_some_and(|definition| {
                    definition["worldBoss"] != true
                        && !definition["boss"].is_object()
                        && definition["boss"] != true
                })
        })
        .collect();
    (!spawns.is_empty())
        .then(|| spawn_position(spawns[slot.rem_euclid(spawns.len() as i64) as usize]))
}

fn observe_formation(
    state: &AppState,
    db: &mut PersistentDb,
    encounter: &mut Encounter,
    players: &[(u64, String, f64, f64)],
    now: i64,
) -> Result<()> {
    let slot = (now - encounter.start).div_euclid(TRAN_EVERY);
    if slot <= 0 {
        return Ok(());
    }
    let slot_start = encounter.start + slot * TRAN_EVERY;
    if encounter.tran.as_ref().is_none_or(|tran| tran.slot != slot) {
        encounter.tran = formation_position(state, &encounter.map, slot).map(|(x, y)| Formation {
            slot,
            x,
            y,
            end: slot_start + TRAN_DURATION,
            hold: 0,
            finished: false,
            holders: BTreeMap::new(),
            credited: Vec::new(),
        });
    }
    let Some(tran) = &mut encounter.tran else {
        return Ok(());
    };
    if tran.finished || now >= tran.end {
        return Ok(());
    }
    let gap = now.saturating_sub(encounter.last_tick);
    let observed = gap > 0 && gap <= OBSERVATION_MAX;
    let inside: Vec<_> = players
        .iter()
        .filter(|p| (p.2 - tran.x).hypot(p.3 - tran.y) <= TRAN_RADIUS)
        .collect();
    let mut continuing = false;
    for player in inside {
        let holder = tran.holders.entry(player.0).or_insert(Holder {
            session: player.1.clone(),
            seen: now,
            held: 0,
        });
        if observed && holder.seen == encounter.last_tick && holder.session == player.1 {
            holder.held = holder.held.saturating_add(gap);
            continuing = true;
        }
        holder.session.clone_from(&player.1);
        holder.seen = now;
    }
    tran.hold = if continuing {
        tran.hold.saturating_add(gap).min(TRAN_HOLD)
    } else {
        0
    };
    if tran.hold < TRAN_HOLD {
        return Ok(());
    }
    let mut changes = Vec::new();
    for (&account, holder) in &tran.holders {
        if holder.held < TRAN_MIN {
            continue;
        }
        let Some(mut ch) = db.characters.get(&account).cloned() else {
            continue;
        };
        add_points(state, &mut ch, encounter.start, 5, now)?;
        changes.push((account, ch));
    }
    for (account, ch) in changes {
        db.characters.insert(account, ch);
        tran.credited.push(account);
    }
    tran.finished = true;
    encounter.tran_done = encounter.tran_done.saturating_add(1);
    Ok(())
}

/// Projects one public line's leader and measures formation occupancy from
/// authenticated live entities. A long tick gap/reconnect never earns time.
pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<bool> {
    let old_ids: Vec<_> = room
        .monsters
        .keys()
        .filter(|id| is_monster(id))
        .cloned()
        .collect();
    let when = window(now);
    if !public_room(room) || !eligible_map(state, &room.map_id) || !when.phase_live {
        for id in &old_ids {
            room.monsters.remove(id);
        }
        return Ok(!old_ids.is_empty());
    }
    let mut book = load(db)?;
    book.rounds.entry(when.start).or_insert(Round {
        start: when.start,
        end: when.end,
        settled: false,
        top: Vec::new(),
    });
    let key = encounter_key(when.start, &room.map_id, room.line);
    let players = live_holders(state, db, room);
    let encounter = book.encounters.entry(key.clone()).or_insert(Encounter {
        start: when.start,
        map: room.map_id.clone(),
        line: room.line,
        last_tick: now,
        last_broadcast: 0,
        leader: None,
        tran: None,
        tran_done: 0,
    });
    if variant(when.start) == "tran" {
        observe_formation(state, db, encounter, &players, now)?;
    }
    let at = when.start
        + if variant(when.start) == "flee" {
            FLEE_AT
        } else {
            LEADER_AT
        };
    let deadline = if variant(when.start) == "flee" {
        at + FLEE_DURATION
    } else {
        when.end
    };
    if encounter.leader.is_none() && now >= at && now < deadline {
        encounter.leader = Some(new_leader(state, encounter, players.len())?);
    }
    let gap = now.saturating_sub(encounter.last_tick);
    let mut changed = false;
    let mut live_id = None;
    if let Some(leader) = &mut encounter.leader {
        if !leader.finished && now >= leader.expires {
            leader.finished = true;
            leader.escaped = variant(when.start) == "flee";
            leader.hp = 0;
        }
        if !leader.finished && leader.hp > 0 {
            let existed = room.monsters.contains_key(&leader.id);
            let monster = room
                .monsters
                .entry(leader.id.clone())
                .or_insert_with(|| projection(state, leader, now));
            changed |= !existed || monster.hp != leader.hp;
            monster.hp = leader.hp;
            monster.max_hp = leader.max_hp;
            monster.respawn_ms = -1;
            if variant(when.start) == "flee"
                && gap > 0
                && gap <= OBSERVATION_MAX
                && !crate::systems::combat_effects::flag(state, &monster.effects, "stun", now)
                && !crate::systems::combat_effects::flag(state, &monster.effects, "root", now)
            {
                if let Some(near) = players.iter().min_by(|a, b| {
                    (a.2 - monster.x)
                        .hypot(a.3 - monster.y)
                        .total_cmp(&(b.2 - monster.x).hypot(b.3 - monster.y))
                }) {
                    let dx = monster.x - near.2;
                    let dy = monster.y - near.3;
                    let distance = dx.hypot(dy);
                    let (dx, dy) = if distance > 0.001 {
                        (dx / distance, dy / distance)
                    } else {
                        (1., 0.)
                    };
                    let step = monster.speed * 0.85 * gap as f64 / 1_000.;
                    let map = &state.maps[&room.map_id];
                    let x = (monster.x + dx * step)
                        .clamp(1., map["w"].as_f64().unwrap_or(80.).max(3.) - 1.);
                    let y = (monster.y + dy * step)
                        .clamp(1., map["h"].as_f64().unwrap_or(60.).max(3.) - 1.);
                    changed |= x != monster.x || y != monster.y;
                    monster.x = x;
                    monster.y = y;
                    monster.action = "move".into();
                }
                monster.target_session = None;
                monster.pending_telegraph = None;
            }
            leader.x = monster.x;
            leader.y = monster.y;
            live_id = Some(leader.id.clone());
        }
    }
    for id in old_ids {
        if Some(&id) != live_id.as_ref() {
            room.monsters.remove(&id);
            changed = true;
        }
    }
    encounter.last_tick = now;
    let notify = now.saturating_sub(encounter.last_broadcast) >= 1_000;
    if notify {
        encounter.last_broadcast = now;
    }
    save(db, &book)?;
    if notify {
        for player in room.players.values() {
            send_room_msg(
                &player.tx,
                "tide",
                info_payload_for(
                    state,
                    db,
                    player.account_id,
                    now,
                    Some((&room.map_id, room.line)),
                ),
            );
        }
    }
    Ok(changed)
}

/// Damage is clamped against durable HP, including DOT, summons and reflect.
/// Only actual damage can qualify; a stale/dead projection cannot be replayed.
#[allow(clippy::too_many_arguments)]
pub(crate) fn monster_damage(
    state: &AppState,
    db: &mut PersistentDb,
    map: &str,
    instance: &str,
    account: u64,
    monster: &mut MonsterInstance,
    proposed: i64,
    now: i64,
) -> Result<Option<i64>> {
    if !is_monster(&monster.id) {
        return Ok(None);
    }
    let when = window(now);
    if proposed <= 0
        || !when.phase_live
        || !instance.is_empty()
        || !eligible_map(state, map)
        || !state
            .active_sessions
            .get(&account)
            .is_some_and(|sid| !sid.is_empty())
        || !db
            .characters
            .get(&account)
            .is_some_and(|ch| eligible_character(ch, map) && ch["hp"].as_i64().unwrap_or(0) > 0)
    {
        return Ok(Some(0));
    }
    let mut book = load(db)?;
    let Some(encounter) = book.encounters.values_mut().find(|encounter| {
        encounter.start == when.start
            && encounter.map == map
            && monster.id == leader_id(when.start, map, encounter.line)
    }) else {
        return Ok(Some(0));
    };
    if db.characters[&account]["line"].as_u64().unwrap_or(1) != u64::from(encounter.line) {
        return Ok(Some(0));
    }
    let Some(leader) = &mut encounter.leader else {
        return Ok(Some(0));
    };
    if leader.kind != monster.kind || leader.finished || now >= leader.expires {
        monster.hp = if leader.finished || now >= leader.expires {
            0
        } else {
            leader.hp
        };
        return Ok(Some(0));
    }
    let actual = proposed.min(leader.hp).max(0);
    leader.hp = leader.hp.saturating_sub(actual);
    let damage = leader.damage.entry(account).or_default();
    *damage = damage.saturating_add(actual);
    if leader.hp == 0 {
        let points = if variant(when.start) == "flee" {
            15
        } else {
            10
        };
        let mut changes = Vec::new();
        for (&aid, &damage) in &leader.damage {
            if damage as i128 * 100 < leader.max_hp as i128 * 2 {
                continue;
            }
            let Some(mut ch) = db.characters.get(&aid).cloned() else {
                continue;
            };
            add_points(state, &mut ch, when.start, points, now)?;
            changes.push((aid, ch));
        }
        for (aid, ch) in changes {
            db.characters.insert(aid, ch);
            leader.credited.push(aid);
        }
        leader.finished = true;
    }
    monster.hp = leader.hp;
    monster.max_hp = leader.max_hp;
    monster.respawn_ms = -1;
    monster.respawn_at = 0;
    save(db, &book)?;
    Ok(Some(actual))
}

fn append_top_mail(ch: &mut Value, start: i64, rank: usize, now: i64) -> Result<()> {
    ensure!(
        ch["mail"].is_null() || ch["mail"].is_array(),
        "Hộp thư không hợp lệ."
    );
    let id = format!("tide:{start}:top:{}", rank + 1);
    if ch["mail"]
        .as_array()
        .is_some_and(|mail| mail.iter().any(|m| m["id"] == id))
    {
        return Ok(());
    }
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    ch["mail"].as_array_mut().unwrap().push(json!({"id":id,"from":"Hộ Thú Sứ",
        "subject":format!("Thú Triều · hạng {}",rank+1),"body":"Yêu Lệnh thưởng xếp hạng Thú Triều của đạo hữu.",
        "at":now,"items":[{"id":"thuTrieuYeuLan","qty":TOP_REWARDS[rank]}],"claimed":false,"read":false}));
    Ok(())
}

fn expire_book(state: &AppState, db: &mut PersistentDb, book: &mut Book, now: i64) -> Result<bool> {
    // Recover rounds created by the earlier field-kill implementation too.
    for ch in db.characters.values() {
        for start in ch["welfare"]["tide"]["rounds"]
            .as_object()
            .into_iter()
            .flatten()
            .filter_map(|(key, row)| {
                (number(&row["pts"]) > 0)
                    .then(|| key.parse::<i64>().ok())
                    .flatten()
            })
        {
            let end = start.saturating_add(DURATION_MS);
            if now >= end {
                book.rounds.entry(start).or_insert(Round {
                    start,
                    end,
                    settled: false,
                    top: Vec::new(),
                });
            }
        }
    }
    let mut changed = false;
    let mut changes = BTreeMap::new();
    let due: Vec<_> = book
        .rounds
        .iter()
        .filter(|(_, round)| !round.settled && now >= round.end)
        .map(|(start, _)| *start)
        .collect();
    for start in due {
        let rows = ordered_rows(state, db, start);
        let top: Vec<_> = rows
            .iter()
            .take(3)
            .map(|row| Standing {
                account: row.0,
                name: row.1.clone(),
                points: row.2,
                level: row.3,
            })
            .collect();
        for (rank, row) in top.iter().enumerate() {
            let ch = changes
                .entry(row.account)
                .or_insert_with(|| db.characters[&row.account].clone());
            append_top_mail(ch, start, rank, now)?;
        }
        let round = book.rounds.get_mut(&start).unwrap();
        round.top = top;
        round.settled = true;
        changed = true;
    }
    for (account, ch) in changes {
        db.characters.insert(account, ch);
    }
    let cutoff = now.saturating_sub(7 * DAY_MS);
    let old: Vec<_> = book
        .rounds
        .iter()
        .filter(|(_, round)| round.settled && round.end < cutoff)
        .map(|(start, _)| *start)
        .collect();
    if !old.is_empty() {
        for ch in db.characters.values_mut() {
            if let Some(rounds) = ch["welfare"]["tide"]["rounds"].as_object_mut() {
                for start in &old {
                    rounds.remove(&start.to_string());
                }
            }
        }
        for start in old {
            book.rounds.remove(&start);
        }
        changed = true;
    }
    let before = book.encounters.len();
    book.encounters
        .retain(|_, encounter| encounter.start.saturating_add(DURATION_MS) > now);
    changed |= book.encounters.len() != before;
    Ok(changed)
}

fn expire(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<bool> {
    let mut book = load(db)?;
    let changed = expire_book(state, db, &mut book, now)?;
    if changed {
        save(db, &book)?;
    }
    Ok(changed)
}

/// Settlement also runs without populated map rooms; reads avoid an idle
/// PostgreSQL write on every world tick.
pub(crate) async fn tick(state: &Arc<AppState>, now: i64) {
    let due = {
        let db = state.db.read().await;
        match load(&db) {
            Ok(book) => {
                book.rounds
                    .values()
                    .any(|round| !round.settled && now >= round.end)
                    || db.characters.values().any(|ch| {
                        ch["welfare"]["tide"]["rounds"]
                            .as_object()
                            .is_some_and(|rounds| {
                                rounds.iter().any(|(key, row)| {
                                    key.parse::<i64>().ok().is_some_and(|start| {
                                        number(&row["pts"]) > 0
                                            && now >= start.saturating_add(DURATION_MS)
                                            && !book
                                                .rounds
                                                .get(&start)
                                                .is_some_and(|round| round.settled)
                                    })
                                })
                            })
                    })
            }
            Err(error) => {
                tracing::error!(%error,"Could not read Tide settlement book");
                false
            }
        }
    };
    if due {
        if let Err(error) = state.mutate_persisted(|db| expire(state, db, now)).await {
            tracing::error!(%error,"Could not settle Tide top-three rewards");
        }
    }
}

fn ordered_rows(state: &AppState, db: &PersistentDb, start: i64) -> Vec<(u64, String, i64, i64)> {
    let mut rows = db
        .characters
        .iter()
        .filter_map(|(account, ch)| {
            let pts = number(&round_row(ch, start)["pts"]);
            (pts > 0).then(|| {
                (
                    *account,
                    ch["name"].as_str().unwrap_or("Đạo hữu").to_owned(),
                    pts,
                    crate::systems::inventory_smith::character_level(ch),
                )
            })
        })
        .collect::<Vec<_>>();
    rows.sort_by(|a, b| {
        b.2.cmp(&a.2)
            .then_with(|| b.3.cmp(&a.3))
            .then_with(|| a.0.cmp(&b.0))
    });
    // `state` is accepted here so snapshots remain tied to the same configured
    // public catalog and future map eligibility rules have a single authority.
    let _ = state;
    rows
}

fn info_payload_for(
    state: &AppState,
    db: &PersistentDb,
    account_id: u64,
    now: i64,
    scope: Option<(&str, u32)>,
) -> Value {
    let when = window(now);
    let start = if when.phase_live {
        when.start
    } else {
        when.next
    };
    let map = scope
        .map(|scope| scope.0)
        .or_else(|| {
            db.characters
                .get(&account_id)
                .and_then(|ch| ch["map"].as_str())
        })
        .unwrap_or("");
    let line = scope.map(|scope| scope.1).unwrap_or(1);
    if !when.phase_live {
        let phase = if now >= start.saturating_sub(300_000) {
            "announce"
        } else {
            "idle"
        };
        return json!({
            "phase":phase,
            "startsAt": start,
            "endsAt": start.saturating_add(DURATION_MS),
            "now":now,"map":map,"line":line,
            "pts": 0,
            "rank": null,
            "top": [],"tran":null,"tranDone":0,"leader":null
        });
    }
    let rows = ordered_rows(state, db, start);
    let mine = rows.iter().find(|row| row.0 == account_id);
    let rank = rows
        .iter()
        .position(|row| row.0 == account_id)
        .map(|index| index + 1);
    let top = rows
        .iter()
        .take(5)
        .map(|row| json!({"name":row.1,"pts":row.2}))
        .collect::<Vec<_>>();
    let book = load(db).unwrap_or_default();
    let encounter = book.encounters.get(&encounter_key(start, map, line));
    let tran = encounter
        .and_then(|encounter| encounter.tran.as_ref())
        .filter(|tran| !tran.finished && now < tran.end)
        .map(|tran| {
            json!({"x":tran.x,"y":tran.y,"r":TRAN_RADIUS,"endsAt":tran.end,
            "hold":tran.hold,"holdMs":TRAN_HOLD,"left":((tran.end-now)as f64/1000.).ceil(),
            "prog":tran.hold as f64/TRAN_HOLD as f64})
        });
    let leader = encounter
        .and_then(|encounter| encounter.leader.as_ref())
        .filter(|leader| !leader.finished && leader.hp > 0 && now < leader.expires)
        .map(|leader| {
            json!({"id":leader.id,"kind":leader.kind,"hp":leader.hp,"maxHp":leader.max_hp,
            "x":leader.x,"y":leader.y,"endsAt":leader.expires,"flee":variant(start)=="flee"})
        });
    json!({
        "phase":"live",
        "startsAt":start,
        "endsAt":when.end,
        "now":now,"map":map,"line":line,
        "variant":variant(start),
        "pts":mine.map(|row|row.2).unwrap_or(0),
        "rank":rank,
        "top":top,"tran":tran,"tranDone":encounter.map(|encounter|encounter.tran_done).unwrap_or(0),"leader":leader
    })
}

pub(crate) async fn handle_info(
    state: &Arc<AppState>,
    tx: &mpsc::UnboundedSender<String>,
    account_id: u64,
) {
    let now = chrono::Utc::now().timestamp_millis();
    tick(state, now).await;
    let session = state
        .active_sessions
        .get(&account_id)
        .map(|session| session.value().clone());
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect();
    let mut scope = None;
    if let Some(session) = session {
        for room in rooms {
            let room = room.read().await;
            if public_room(&room)
                && room
                    .players
                    .get(&session)
                    .is_some_and(|player| player.account_id == account_id)
            {
                scope = Some((room.map_id.clone(), room.line));
                break;
            }
        }
    }
    let db = state.db.read().await;
    if let Err(error) = load(&db) {
        reject_action(tx, &error.to_string());
        return;
    }
    send_room_msg(
        tx,
        "tide",
        info_payload_for(
            state,
            &db,
            account_id,
            now,
            scope.as_ref().map(|(map, line)| (map.as_str(), *line)),
        ),
    );
}

#[cfg(test)]
#[path = "tide_tests.rs"]
mod tests;
