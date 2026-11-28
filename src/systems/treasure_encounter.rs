//! Advanced charts own one durable chest encounter per account. Room entities
//! are disposable projections: neither reconnects nor replayed lethal hits can
//! recreate the boss or mint the chart owner's chest a second time.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use anyhow::{anyhow, ensure, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{
    collections::{BTreeMap, HashMap},
    sync::Arc,
};

const KEY: &str = "treasureBoss:v1";
const PREFIX: &str = "treasureBoss:";
const CHEST: i64 = 2000; // Public tuTam.C.cc.
const SAFE: i64 = 9_007_199_254_740_991;

#[derive(Clone, Debug, Deserialize, Serialize)]
pub(super) struct Encounter {
    pub id: String,
    owner: u64,
    map: String,
    line: u32,
    kind: String,
    x: f64,
    y: f64,
    hp: i64,
    max_hp: i64,
    started: i64,
    settled: i64,
    notified: bool,
}

#[derive(Default, Deserialize, Serialize)]
struct Book {
    rounds: BTreeMap<u64, Encounter>,
}

fn load(db: &PersistentDb) -> Result<Book> {
    db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| {
            serde_json::from_value(v.clone())
                .map_err(|_| anyhow!("Sổ Bảo Tàng Yêu Vương không hợp lệ."))
        },
    )
}

fn save(db: &mut PersistentDb, book: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(book)?);
    Ok(())
}

pub(crate) fn is_monster(id: &str) -> bool {
    id.starts_with(PREFIX)
}

fn owner(id: &str) -> Option<u64> {
    id.strip_prefix(PREFIX)?.split_once(':')?.0.parse().ok()
}

pub(super) fn public_map(state: &AppState, map: &str) -> bool {
    state.maps.get(map).is_some_and(|m| {
        ![
            "peace",
            "safe",
            "instanced",
            "hidden",
            "sect",
            "vault",
            "war",
        ]
        .iter()
        .any(|flag| m[*flag] == true)
            && !crate::ws::guild_events::is_event_map(map)
    })
}

#[allow(clippy::too_many_arguments)]
pub(super) fn open(
    state: &AppState,
    ch: &Value,
    account: u64,
    line: u32,
    map: &str,
    x: f64,
    y: f64,
    now: i64,
) -> Result<Encounter> {
    ensure!(
        public_map(state, map),
        "Bảo Tàng Yêu Vương chỉ xuất hiện trên bãi PK."
    );
    ensure!(
        x.is_finite() && y.is_finite() && account > 0 && line > 0,
        "Vị trí bảo tàng không hợp lệ."
    );
    let level = super::level(ch);
    // Use a real open-field boss, with its existing art, telegraphs and stats.
    // Private-instance and scheduled-world-boss definitions do not participate.
    let mut candidates = Vec::new();
    for (map_id, definition) in &state.maps {
        if !public_map(state, map_id) {
            continue;
        }
        for spawn in definition["spawns"].as_array().into_iter().flatten() {
            let Some(kind) = spawn["monster"].as_str() else {
                continue;
            };
            let Some(monster) = state.monsters_catalog.get(kind) else {
                continue;
            };
            if monster["boss"].is_object() && monster["worldBoss"] != true {
                candidates.push((monster["level"].as_i64().unwrap_or(0).abs_diff(level), kind));
            }
        }
    }
    candidates.sort_unstable();
    let kind = candidates
        .first()
        .ok_or_else(|| anyhow!("Chưa có Yêu Vương phù hợp."))?
        .1;
    let hp = state.monsters_catalog[kind]["hp"]
        .as_i64()
        .filter(|hp| *hp > 0)
        .ok_or_else(|| anyhow!("Sinh lực Yêu Vương không hợp lệ."))?;
    Ok(Encounter {
        id: format!("{PREFIX}{account}:{}", uuid::Uuid::new_v4()),
        owner: account,
        map: map.into(),
        line,
        kind: kind.into(),
        x,
        y,
        hp,
        max_hp: hp,
        started: now,
        settled: 0,
        notified: false,
    })
}

pub(super) fn register(db: &mut PersistentDb, encounter: Encounter) -> Result<()> {
    let mut book = load(db)?;
    ensure!(
        !book
            .rounds
            .get(&encounter.owner)
            .is_some_and(|r| r.settled == 0),
        "Yêu Vương bảo tàng trước vẫn còn sống."
    );
    book.rounds.insert(encounter.owner, encounter);
    save(db, &book)
}

fn projection(state: &AppState, r: &Encounter, now: i64) -> Result<MonsterInstance> {
    let def = state
        .monsters_catalog
        .get(&r.kind)
        .ok_or_else(|| anyhow!("Thiếu Yêu Vương bảo tàng."))?;
    // Chart encounters have no item drops, including from summoned adds.
    let without_summons = |values: &Value| -> Vec<Value> {
        values
            .as_array()
            .into_iter()
            .flatten()
            .cloned()
            .map(|mut v| {
                if let Some(v) = v.as_object_mut() {
                    v.remove("summon");
                }
                v
            })
            .collect()
    };
    Ok(MonsterInstance {
        id: r.id.clone(),
        kind: r.kind.clone(),
        element: def["element"].as_str().unwrap_or("tho").into(),
        behavior: def["behavior"].as_str().unwrap_or("melee").into(),
        is_boss: true,
        is_world_boss: false,
        is_elite: false,
        x: r.x,
        y: r.y,
        spawn_x: r.x - 1.,
        spawn_y: r.y - 1.,
        spawn_w: 2.,
        spawn_h: 2.,
        patrol_x: r.x,
        patrol_y: r.y,
        next_patrol_at: now.saturating_add(1500),
        hp: r.hp,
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
        abilities: without_summons(&def["abilities"]),
        boss_phases: without_summons(&def["boss"]["phases"]),
        triggered_phases: Vec::new(),
        ability_cooldowns: HashMap::new(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: false,
        action: "idle".into(),
        target_session: None,
        last_attack_at: 0,
        respawn_at: 0,
        last_killer: String::new(),
        effects: HashMap::new(),
    })
}

pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<bool> {
    if !db.liveops_state.contains_key(KEY) {
        return Ok(false);
    }
    let mut book = load(db)?;
    let public = room.room_id == format!("room_{}_{}", room.map_id, room.line);
    let mut changed = false;
    let before = book.rounds.len();
    book.rounds.retain(|aid, r| {
        db.characters.contains_key(aid)
            && (r.settled == 0 || r.settled >= now.saturating_sub(7 * 86_400_000))
    });
    let mut durable = book.rounds.len() != before;
    let live: HashMap<_, _> = book
        .rounds
        .values()
        .filter(|r| public && r.settled == 0 && r.map == room.map_id && r.line == room.line)
        .map(|r| (r.id.clone(), r))
        .collect();
    room.monsters.retain(|id, _| {
        let keep = !is_monster(id) || live.contains_key(id);
        changed |= !keep;
        keep
    });
    for (id, r) in live {
        if let Some(monster) = room.monsters.get_mut(&id) {
            changed |= monster.hp != r.hp;
            monster.hp = r.hp;
            monster.respawn_ms = -1;
            monster.respawn_at = 0;
        } else {
            room.monsters.insert(id, projection(state, r, now)?);
            changed = true;
        }
    }
    // A finisher can be another player. Send the chest owner's committed
    // wallet from whichever room they now occupy; offline owners see it on login.
    for r in book
        .rounds
        .values_mut()
        .filter(|r| r.settled > 0 && !r.notified)
    {
        if let Some(player) = room.players.iter().find_map(|(sid, p)| {
            (p.account_id == r.owner
                && state
                    .active_sessions
                    .get(&r.owner)
                    .is_some_and(|active| active.value() == sid))
            .then_some(p)
        }) {
            if let Some(ch) = db.characters.get(&r.owner) {
                crate::ws::send_room_msg(&player.tx, "me", ch.clone());
                crate::ws::send_room_msg(
                    &player.tx,
                    "toast",
                    json!({"kind":"success",
                    "text":format!("Hạ Yêu Vương bảo tàng thành công: +{CHEST} linh thạch.")}),
                );
                r.notified = true;
                durable = true;
            }
        }
    }
    if durable {
        save(db, &book)?;
    }
    Ok(changed)
}

pub(crate) fn allow_monster_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    account: u64,
    id: &str,
    _now: i64,
) -> Option<bool> {
    if !is_monster(id) {
        return None;
    }
    let valid = (|| {
        let book = load(db).ok()?;
        let r = book.rounds.get(&owner(id)?)?;
        let ch = db.characters.get(&account)?;
        Some(
            r.id == id
                && r.settled == 0
                && r.map == room.map_id
                && r.line == room.line
                && room.room_id == format!("room_{}_{}", room.map_id, room.line)
                && ch["map"] == room.map_id
                && ch["instance"].as_str().unwrap_or("").is_empty()
                && room.players.iter().any(|(sid, p)| {
                    p.account_id == account
                        && p.hp > 0
                        && p.dead_at == 0
                        && p.action != "dead"
                        && !p.tx.is_closed()
                        && state
                            .active_sessions
                            .get(&account)
                            .is_some_and(|active| active.value() == sid)
                }),
        )
    })()
    .unwrap_or(false);
    Some(valid)
}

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
    let mut book = load(db)?;
    let Some(r) = owner(&monster.id).and_then(|aid| book.rounds.get_mut(&aid)) else {
        return Ok(Some(0));
    };
    let allowed = instance.is_empty()
        && proposed > 0
        && r.id == monster.id
        && r.kind == monster.kind
        && r.map == map
        && r.settled == 0
        && db.characters.get(&account).is_some_and(|ch| {
            ch["map"] == map
                && ch["instance"].as_str().unwrap_or("").is_empty()
                && ch["line"].as_u64().unwrap_or(1) == u64::from(r.line)
                && ch["hp"].as_i64().unwrap_or(0) > 0
        })
        && state
            .active_sessions
            .get(&account)
            .is_some_and(|sid| !sid.is_empty());
    if !allowed {
        monster.hp = r.hp;
        return Ok(Some(0));
    }
    let actual = proposed.min(r.hp).max(0);
    r.hp -= actual;
    if r.hp == 0 {
        let ch = db
            .characters
            .get_mut(&r.owner)
            .ok_or_else(|| anyhow!("Không tìm thấy chủ bảo tàng."))?;
        ensure!(ch["treasure"]["boss"] == r.id, "Chủ bảo tàng đã thay đổi.");
        let wallet = ch["linhThach"].as_i64().unwrap_or(0);
        let next = wallet
            .checked_add(CHEST)
            .filter(|v| (0..=SAFE).contains(v))
            .ok_or_else(|| anyhow!("Linh thạch đã đầy."))?;
        ch["linhThach"] = json!(next);
        ch["treasure"]["boss"] = Value::Null;
        r.settled = now.max(1);
    }
    monster.hp = r.hp;
    monster.respawn_ms = -1;
    monster.respawn_at = 0;
    save(db, &book)?;
    Ok(Some(actual))
}

/// Called only after chart/dig persistence succeeds and without room/db locks.
pub(super) async fn announce(state: &Arc<AppState>, ch: &Value, dug: bool, now: i64) {
    let mut target = ch["treasure"].clone();
    let mut kind = None;
    if dug {
        let db = state.db.read().await;
        if let Ok(book) = load(&db) {
            if let Some(r) = ch["treasure"]["boss"]
                .as_str()
                .and_then(owner)
                .and_then(|aid| book.rounds.get(&aid))
            {
                target = json!({"map":r.map,"x":r.x,"y":r.y,"line":r.line});
                kind = state
                    .monsters_catalog
                    .get(&r.kind)
                    .and_then(|m| m["name"].as_str())
                    .map(str::to_owned);
            }
        }
    }
    let map = target["map"].as_str().unwrap_or("");
    let map_name = state
        .maps
        .get(map)
        .and_then(|m| m["name"].as_str())
        .unwrap_or(map);
    let name = ch["name"].as_str().unwrap_or("Đạo hữu");
    let coordinates = format!(
        "{map_name} ({:.0}, {:.0}) · Tuyến {}",
        target["x"].as_f64().unwrap_or(0.),
        target["y"].as_f64().unwrap_or(0.),
        target["line"].as_u64().unwrap_or(1)
    );
    let text = if dug {
        format!("【Bảo Tàng】 {name} đào lên {} tại {coordinates} — hạ được thì {name} nhận rương {CHEST} linh thạch!", kind.as_deref().unwrap_or("Yêu Vương"))
    } else {
        format!("【Bảo Tàng】 {name} lần theo Tàng Bảo Đồ Cao Cấp tới {coordinates} — ai muốn cản thì tới ngay!")
    };
    let rooms: Vec<_> = state.rooms.iter().map(|r| r.value().clone()).collect();
    for room in rooms {
        let room = room.read().await;
        for (sid, p) in &room.players {
            if state
                .active_sessions
                .get(&p.account_id)
                .is_some_and(|active| active.value() == sid)
            {
                crate::ws::send_room_msg(
                    &p.tx,
                    "chat",
                    json!({"id":uuid::Uuid::new_v4().to_string(),
                    "ch":"world","from":"Hệ thống","text":text,"time":now,"horn":true}),
                );
            }
        }
    }
}

#[cfg(test)]
#[path = "treasure_encounter_tests.rs"]
mod tests;
