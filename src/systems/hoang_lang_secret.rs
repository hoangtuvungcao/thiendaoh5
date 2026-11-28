//! Hoàng Lăng's gate and secret vault. The durable book owns HP, admission,
//! departure locks and kill receipts; room entities are disposable projections.
//! Public constants and the explicitly local private-caller choices are recorded
//! in docs/local-hoang-lang-secret.md.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use crate::systems::item_buffs::RewardBonuses;
use anyhow::{ensure, Context, Result};
use rand::{Rng, SeedableRng};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{
    collections::{BTreeMap, HashMap},
    sync::Arc,
};
use tokio::sync::{mpsc, RwLock};

// Reuse the source-tested factories, including complete rolled gear metadata.
// The adapter has the same participant shape as the existing world-boss caller.
#[path = "world_boss_gear.rs"]
mod gear;
#[allow(dead_code)]
#[path = "world_boss_loot.rs"]
mod loot;
#[allow(dead_code)]
#[derive(Clone)]
struct Contributor {
    damage: i64,
    level: i64,
    sect: String,
    first: i64,
    guild: Option<String>,
}

const KEY: &str = "hoangLangSecret:v1";
const MAP: &str = "hoangLangBiKho";
const PREFIX: &str = "hoangLangSecret:";
const GATE_MS: i64 = 60_000;
const VAULT_MS: i64 = 600_000;
const WAVE_MS: i64 = 180_000;
const SAFE_MS: i64 = 45_000;
const MIN_LEFT_MS: i64 = 180_000;
const CAP: usize = 30;
const DAY: i64 = 86_400_000;
const BOSSES: [&str; 3] = ["thuaTuongTanHon", "satThanTuongQuan", "ngheThuongVuCo"];
const FLOORS: [&str; 3] = ["hoangLang1", "hoangLang2", "hoangLang3"];

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Member {
    floor: Value,
    entered: bool,
    locked: bool,
    kills: u64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Mob {
    id: String,
    kind: String,
    x: f64,
    y: f64,
    hp: i64,
    max_hp: i64,
    summoned: bool,
    paid: bool,
    #[serde(default)]
    triggered: Vec<usize>,
    #[serde(default)]
    cooldowns: HashMap<String, i64>,
    #[serde(default)]
    enraged: bool,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Round {
    id: String,
    floor_id: String,
    reward_salt: String,
    level: i64,
    started: i64,
    ends: i64,
    next_wave: i64,
    wave: u64,
    closed: bool,
    members: BTreeMap<u64, Member>,
    mobs: BTreeMap<String, Mob>,
}

#[derive(Default, Serialize, Deserialize)]
struct Book {
    rounds: BTreeMap<String, Round>,
    #[serde(default)]
    ledgers: BTreeMap<u64, loot::Ledger>,
}

fn load(db: &PersistentDb) -> Result<Book> {
    let book: Book = db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| serde_json::from_value(v.clone()).context("Sổ Bí Khố Hoàng Lăng không hợp lệ."),
    )?;
    ensure!(
        book.rounds.iter().all(|(id, r)| id == &r.id
            && id.starts_with("wlh")
            && r.ends == r.started.saturating_add(VAULT_MS)
            && r.members.len() <= CAP
            && r.mobs.len() <= 160
            && r.mobs.iter().all(|(id, m)| id == &m.id
                && belongs(id, &r.id)
                && m.hp >= 0
                && m.hp <= m.max_hp
                && m.max_hp > 0
                && m.x.is_finite()
                && m.y.is_finite())),
        "Sổ Bí Khố Hoàng Lăng không hợp lệ."
    );
    Ok(book)
}

fn save(db: &mut PersistentDb, book: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(book)?);
    Ok(())
}

pub(crate) fn map_definition() -> Value {
    // This is the public definition, not an invented substitute combat map.
    crate::catalog::document("tkl_full_maps_monsters_quests_npcs")["maps"][MAP]
        .as_object()
        .map(|m| Value::Object(m.clone()))
        .unwrap_or_else(|| {
            json!({
                "id":MAP,"name":"Bí Khố Hoàng Lăng","w":56,"h":40,"spawn":[28,35.5],
                "hidden":true,"instanced":true,"hoangLang":0,"pkMode":"guild",
                "portals":[],"npcs":[],"spawns":[]
            })
        })
}

fn floor_index(run: &Value) -> Option<usize> {
    FLOORS.iter().position(|map| run["map"] == *map)
}

fn hash(bytes: &[u8]) -> u64 {
    bytes.iter().fold(0xcbf29ce484222325_u64, |h, byte| {
        (h ^ u64::from(*byte)).wrapping_mul(0x100000001b3)
    })
}

fn gate_roll(id: &str) -> f64 {
    (hash(format!("hoangLang-gate-v1:{id}").as_bytes()) >> 11) as f64 / 9_007_199_254_740_992.
}

pub(crate) fn floor_reward_due(run: &Value) -> bool {
    run["kind"] != "hoangLang" || run["floorRewardPaid"] != true
}

pub(crate) fn holds_main_activity(run: &Value) -> bool {
    run["kind"] == "hoangLangSecret"
        || (run["kind"] == "hoangLang"
            && matches!(
                run["hoangLangGate"]["phase"].as_str(),
                Some("waiting" | "returned")
            ))
}

/// Called after the normal floor reward in that same transaction. An unlucky
/// roll still records the payout marker, so retries cannot pay the floor twice.
pub(crate) fn on_floor_clear(
    state: &AppState,
    ch: &mut Value,
    run: &Value,
    now: i64,
) -> Result<bool> {
    if run["kind"] != "hoangLang" {
        return Ok(false);
    }
    if run["floorRewardPaid"] == true {
        return Ok(holds_main_activity(run));
    }
    ch["svActivity"]["floorRewardPaid"] = json!(true);
    let Some(floor) = floor_index(run) else {
        return Ok(false);
    };
    let id = run["id"].as_str().context("Thiếu phiên Hoàng Lăng.")?;
    ensure!(id.starts_with('w'), "Phiên Hoàng Lăng không hợp lệ.");
    let ends = run["sessionEnds"]
        .as_i64()
        .or_else(|| run["ends"].as_i64())
        .unwrap_or(0);
    // minLeftMs is interpreted as the remaining normal-floor session budget.
    if ends.saturating_sub(now) < MIN_LEFT_MS || gate_roll(id) >= [0.25, 0.35, 0.5][floor] {
        return Ok(false);
    }
    let map = state
        .maps
        .get(FLOORS[floor])
        .context("Thiếu bản đồ Hoàng Lăng.")?;
    let x = map["w"]
        .as_f64()
        .context("Bản đồ Hoàng Lăng không hợp lệ.")?
        / 2.;
    let y = map["h"]
        .as_f64()
        .context("Bản đồ Hoàng Lăng không hợp lệ.")?
        / 2.;
    ch["svActivity"]["hoangLangGate"] =
        json!({"x":x,"y":y,"endsAt":now.saturating_add(GATE_MS),"phase":"waiting"});
    ch["svActivity"]["ends"] = json!(run["ends"]
        .as_i64()
        .unwrap_or(0)
        .max(now.saturating_add(GATE_MS).min(ends)));
    Ok(true)
}

pub(crate) fn protected(ch: &Value, now: i64) -> bool {
    ch["map"] == MAP
        && ch["svActivity"]["kind"] == "hoangLangSecret"
        && ch["svActivity"]["settled"] != true
        && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now
        && ch["svActivity"]["safeUntil"].as_i64().unwrap_or(0) > now
}

pub(crate) fn end_protection(ch: &mut Value, now: i64) -> bool {
    if !protected(ch, now) {
        return false;
    }
    ch["svActivity"]["safeUntil"] = json!(now);
    true
}

pub(crate) fn is_monster(id: &str) -> bool {
    id.starts_with(PREFIX) || (id.starts_with("summon_") && id.contains(PREFIX))
}

fn belongs(id: &str, instance: &str) -> bool {
    id.starts_with(&format!("{PREFIX}{instance}:"))
        || (id.starts_with("summon_") && id.contains(&format!("{PREFIX}{instance}:")))
}

fn instance_for(run: &Value) -> Result<String> {
    let id = run["id"].as_str().context("Thiếu phiên Hoàng Lăng.")?;
    ensure!(
        id.starts_with('w') && id.len() <= 100,
        "Phiên Hoàng Lăng không hợp lệ."
    );
    Ok(format!("wlh{}", &id[1..]))
}

fn new_mob(
    state: &AppState,
    instance: &str,
    suffix: &str,
    kind: &str,
    x: f64,
    y: f64,
    summoned: bool,
) -> Result<Mob> {
    let def = state
        .monsters_catalog
        .get(kind)
        .context("Thiếu quái vật Bí Khố.")?;
    let hp = def["hp"]
        .as_i64()
        .filter(|hp| *hp > 0)
        .context("Sinh lực quái vật không hợp lệ.")?;
    Ok(Mob {
        id: format!("{PREFIX}{instance}:{suffix}"),
        kind: kind.into(),
        x,
        y,
        hp,
        max_hp: hp,
        summoned,
        paid: false,
        triggered: Vec::new(),
        cooldowns: HashMap::new(),
        enraged: false,
    })
}

fn refill(state: &AppState, r: &mut Round, wave: u64) -> Result<()> {
    let mut live = r.mobs.values().filter(|m| m.hp > 0).count();
    for (kind, target, row, prefix) in [("tromMo", 8, 15., "thief"), ("baoHap", 4, 25., "chest")] {
        let current = r
            .mobs
            .values()
            .filter(|m| m.hp > 0 && !m.summoned && m.kind == kind)
            .count();
        for index in current..target {
            if live >= CAP {
                break;
            }
            let x = 10. + (index % 4) as f64 * 10.;
            let y = row + (index / 4) as f64 * 4.;
            let mob = new_mob(
                state,
                &r.id,
                &format!("w{wave}:{prefix}{index}"),
                kind,
                x,
                y,
                false,
            )?;
            // Existing IDs never respawn or pay twice after a transaction retry.
            if !r.mobs.contains_key(&mob.id) {
                r.mobs.insert(mob.id.clone(), mob);
                live += 1;
            }
        }
    }
    if live < CAP
        && !r
            .mobs
            .values()
            .any(|m| m.hp > 0 && BOSSES.contains(&m.kind.as_str()))
    {
        let mob = new_mob(
            state,
            &r.id,
            &format!("w{wave}:boss"),
            BOSSES[wave as usize % 3],
            28.,
            10.,
            false,
        )?;
        r.mobs.entry(mob.id.clone()).or_insert(mob);
    }
    r.wave = wave;
    r.next_wave = r
        .started
        .saturating_add((wave as i64 + 1).saturating_mul(WAVE_MS));
    Ok(())
}

fn enter_gate(state: &AppState, db: &mut PersistentDb, who: u64, now: i64) -> Result<Value> {
    let actor = db
        .characters
        .get(&who)
        .context("Không tìm thấy nhân vật.")?
        .clone();
    let floor = actor["svActivity"].clone();
    ensure!(
        floor["kind"] == "hoangLang"
            && floor["settled"] != true
            && floor_index(&floor).is_some()
            && floor["floorRewardPaid"] == true,
        "Không có cổng Bí Khố Hoàng Lăng."
    );
    let gate = &floor["hoangLangGate"];
    ensure!(
        gate["phase"] == "waiting"
            && gate["endsAt"].as_i64().unwrap_or(0) > now
            && floor["sessionEnds"]
                .as_i64()
                .or_else(|| floor["ends"].as_i64())
                .unwrap_or(0)
                .saturating_sub(now)
                >= MIN_LEFT_MS,
        "Cổng Bí Khố đã đóng hoặc không đủ thời gian."
    );
    ensure!(
        actor["map"] == floor["map"]
            && actor["instance"] == floor["id"]
            && actor["line"].as_u64().unwrap_or(1) == 1
            && actor["hp"].as_i64().unwrap_or(0) > 0,
        "Không thể vào Bí Khố lúc này."
    );
    let position = |key: &str| actor[key].as_f64().filter(|v| v.is_finite());
    let x = position("x").context("Vị trí không hợp lệ.")?;
    let y = position("y").context("Vị trí không hợp lệ.")?;
    let gx = gate["x"].as_f64().context("Cổng không hợp lệ.")?;
    let gy = gate["y"].as_f64().context("Cổng không hợp lệ.")?;
    ensure!(
        gx.is_finite() && gy.is_finite() && (x - gx).hypot(y - gy) <= 3.,
        "Hãy đứng gần cổng Bí Khố (3 ô)."
    );
    ensure!(
        crate::systems::inventory_smith::character_level(&actor) >= 9,
        "Hoàng Lăng mở từ cấp 9."
    );
    let id = instance_for(&floor)?;
    let mut book = load(db)?;
    if !book.rounds.contains_key(&id) {
        let ids: Vec<_> = floor["members"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(Value::as_u64)
            .collect();
        ensure!(
            !ids.is_empty() && ids.len() <= CAP && ids.contains(&who),
            "Thành viên Bí Khố không hợp lệ."
        );
        let mut members = BTreeMap::new();
        for aid in ids {
            if let Some(ch) = db.characters.get(&aid).filter(|ch| {
                ch["svActivity"]["id"] == floor["id"]
                    && ch["svActivity"]["hoangLangGate"]["phase"] == "waiting"
                    && ch["svActivity"]["floorRewardPaid"] == true
            }) {
                members.insert(
                    aid,
                    Member {
                        floor: ch["svActivity"].clone(),
                        entered: false,
                        locked: false,
                        kills: 0,
                    },
                );
            }
        }
        ensure!(members.contains_key(&who), "Không thuộc phiên Bí Khố này.");
        let index = floor_index(&floor).unwrap();
        let level = crate::systems::inventory_smith::character_level(&actor);
        let level = (level / 9).max(1) * 9 + [2, 5, 8][index] - 1;
        let mut round = Round {
            id: id.clone(),
            floor_id: floor["id"].as_str().unwrap().into(),
            reward_salt: uuid::Uuid::new_v4().to_string(),
            level,
            started: now,
            ends: now.saturating_add(VAULT_MS),
            next_wave: now.saturating_add(WAVE_MS),
            wave: 0,
            closed: false,
            members,
            mobs: BTreeMap::new(),
        };
        refill(state, &mut round, 0)?;
        book.rounds.insert(id.clone(), round);
    }
    let r = book.rounds.get_mut(&id).unwrap();
    ensure!(
        !r.closed
            && r.ends.saturating_sub(now) >= MIN_LEFT_MS
            && floor["id"].as_str() == Some(r.floor_id.as_str()),
        "Bí Khố đã đóng."
    );
    let member = r
        .members
        .get_mut(&who)
        .context("Không thuộc phiên Bí Khố này.")?;
    ensure!(
        !member.entered && !member.locked,
        "Đã rời hoặc tử trận: không thể trở lại Bí Khố này."
    );
    member.entered = true;
    let spawn = &state.maps.get(MAP).context("Thiếu bản đồ Bí Khố.")?["spawn"];
    let ch = db.characters.get_mut(&who).unwrap();
    ch["svActivity"] = json!({"id":id,"kind":"hoangLangSecret","vault":"hoangLang", "map":MAP,
        "started":r.started,"ends":r.ends,"settled":false,"safeUntil":now.saturating_add(SAFE_MS),
        "members":r.members.keys().copied().collect::<Vec<_>>(),"back":floor["back"],"secretFloor":floor,
        "level":r.level,"kills":0});
    ch["map"] = json!(MAP);
    ch["instance"] = json!(id);
    ch["line"] = json!(1);
    ch["x"] = spawn[0].clone();
    ch["y"] = spawn[1].clone();
    let output = ch.clone();
    save(db, &book)?;
    Ok(output)
}

fn return_town(state: &AppState, ch: &mut Value, now: i64, reason: &str) {
    let back = ch["svActivity"]["back"].clone();
    let map = back["map"]
        .as_str()
        .filter(|map| state.maps.contains_key(*map) && !FLOORS.contains(map) && *map != MAP)
        .unwrap_or("vanKhe");
    let spawn = &state.maps[map]["spawn"];
    ch["map"] = json!(map);
    ch["instance"] = json!("");
    ch["line"] = json!(1);
    ch["x"] = back["x"]
        .as_f64()
        .filter(|x| x.is_finite())
        .map_or_else(|| spawn[0].clone(), |x| json!(x));
    ch["y"] = back["y"]
        .as_f64()
        .filter(|y| y.is_finite())
        .map_or_else(|| spawn[1].clone(), |y| json!(y));
    ch["svActivity"]["settled"] = json!(true);
    ch["svActivity"]["finished"] = json!(now);
    ch["svActivity"]["result"] = json!(reason);
    ch["svActivity"]["safeUntil"] = json!(0);
}

fn return_floor(state: &AppState, ch: &mut Value, mut floor: Value, now: i64) {
    if floor_index(&floor).is_none() || floor["id"].as_str().is_none_or(|s| !s.starts_with('w')) {
        return_town(state, ch, now, "invalidSecretReturn");
        return;
    }
    floor["hoangLangGate"]["phase"] = json!("returned");
    floor["floorRewardPaid"] = json!(true);
    floor["settled"] = json!(false);
    floor["ends"] = json!(floor["sessionEnds"]
        .as_i64()
        .or_else(|| floor["ends"].as_i64())
        .unwrap_or(0)
        .max(now.saturating_add(GATE_MS)));
    let map = floor["map"].as_str().unwrap();
    let spawn = &state.maps[map]["spawn"];
    ch["map"] = floor["map"].clone();
    ch["instance"] = floor["id"].clone();
    ch["line"] = json!(1);
    ch["x"] = floor["hoangLangGate"]["x"]
        .as_f64()
        .filter(|x| x.is_finite())
        .map_or_else(|| spawn[0].clone(), |x| json!(x));
    ch["y"] = floor["hoangLangGate"]["y"]
        .as_f64()
        .filter(|y| y.is_finite())
        .map_or_else(|| spawn[1].clone(), |y| json!(y));
    // A death is still a permanent vault lock. One HP at its exit avoids a
    // dead private-instance reconnect loop; this is not a combat resurrection.
    if ch["hp"].as_i64().unwrap_or(0) <= 0 {
        ch["hp"] = json!(1);
    }
    ch["svActivity"] = floor;
}

/// Reconnect and room ticks share this exact expiry/death/departure transition.
pub(crate) fn resume(state: &AppState, db: &mut PersistentDb, who: u64, now: i64) -> Result<bool> {
    let Some(mut ch) = db.characters.get(&who).cloned() else {
        return Ok(false);
    };
    let run = ch["svActivity"].clone();
    if run["settled"] == true {
        return Ok(false);
    }
    if run["kind"] == "hoangLangSecret" {
        let mut book = load(db)?;
        let id = run["id"].as_str().unwrap_or("");
        let mut floor = run["secretFloor"].clone();
        let mut valid = false;
        if let Some(r) = book.rounds.get_mut(id) {
            if now >= r.ends {
                r.closed = true;
            }
            if let Some(member) = r.members.get_mut(&who) {
                floor = member.floor.clone();
                valid = member.entered
                    && !member.locked
                    && !r.closed
                    && now < r.ends
                    && ch["map"] == MAP
                    && ch["instance"] == id
                    && ch["hp"].as_i64().unwrap_or(0) > 0;
                if !valid {
                    member.locked = true;
                }
            }
        }
        if valid {
            return Ok(false);
        }
        return_floor(state, &mut ch, floor, now);
        db.characters.insert(who, ch);
        save(db, &book)?;
        return Ok(true);
    }
    if run["kind"] == "hoangLang" && holds_main_activity(&run) {
        let gate = &run["hoangLangGate"];
        let expired = run["ends"].as_i64().unwrap_or(0) <= now
            || (gate["phase"] == "waiting" && gate["endsAt"].as_i64().unwrap_or(0) <= now)
            || ch["hp"].as_i64().unwrap_or(0) <= 0;
        if expired {
            return_town(state, &mut ch, now, "gateClosed");
            db.characters.insert(who, ch);
            return Ok(true);
        }
    }
    Ok(false)
}

fn leave(state: &AppState, db: &mut PersistentDb, who: u64, now: i64) -> Result<Value> {
    let mut ch = db
        .characters
        .get(&who)
        .context("Không tìm thấy nhân vật.")?
        .clone();
    let run = ch["svActivity"].clone();
    ensure!(
        run["settled"] != true
            && matches!(run["kind"].as_str(), Some("hoangLang" | "hoangLangSecret")),
        "Không ở Hoàng Lăng."
    );
    if run["kind"] == "hoangLangSecret" {
        let mut book = load(db)?;
        let mut floor = run["secretFloor"].clone();
        if let Some(r) = run["id"].as_str().and_then(|id| book.rounds.get_mut(id)) {
            if let Some(member) = r.members.get_mut(&who) {
                member.locked = true;
                floor = member.floor.clone();
            }
        }
        return_floor(state, &mut ch, floor, now);
        save(db, &book)?;
    } else {
        return_town(state, &mut ch, now, "leave");
    }
    db.characters.insert(who, ch.clone());
    Ok(ch)
}

fn status(ch: &Value, book: &Book, now: i64) -> Value {
    let run = &ch["svActivity"];
    if run["kind"] == "hoangLangSecret" && run["settled"] != true {
        if let Some(r) = run["id"].as_str().and_then(|id| book.rounds.get(id)) {
            return json!({"level":r.level,"me":{"kills":r.members.get(&ch["accountId"].as_u64().unwrap_or(0)).map(|m|m.kills).unwrap_or_else(||run["kills"].as_u64().unwrap_or(0))},
                "gate":null,"vault":{"endsAt":r.ends,"safeUntil":run["safeUntil"].as_i64().unwrap_or(0),"nextWaveAt":r.next_wave}});
        }
    }
    let gate = &run["hoangLangGate"];
    let gate = if run["settled"] != true
        && gate["phase"] == "waiting"
        && gate["endsAt"].as_i64().unwrap_or(0) > now
    {
        json!({"x":gate["x"],"y":gate["y"],"endsAt":gate["endsAt"]})
    } else {
        Value::Null
    };
    let ends = run["sessionEnds"]
        .as_i64()
        .or_else(|| run["ends"].as_i64())
        .unwrap_or(now);
    json!({"level":crate::systems::inventory_smith::character_level(ch),
        "open":run["settled"]!=true && ends>now,"phase":if run["settled"]!=true && ends>now {"live"} else {"idle"},
        "endsAt":ends,"floor":floor_index(run).map(|i|i+1),
        "left":run["ends"].as_i64().unwrap_or(now).saturating_sub(now).max(0),
        "me":{"kills":run["score"].as_i64().unwrap_or(0)},"gate":gate,"vault":null})
}

fn travel(ch: &Value) -> Value {
    json!({"map":ch["map"],"instance":ch["instance"].as_str().unwrap_or(""),"line":ch["line"].as_u64().unwrap_or(1),"x":ch["x"],"y":ch["y"]})
}

pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    _data: &Value,
) -> bool {
    if !matches!(
        cmd,
        "hoangLangGate" | "eventLeave" | "hoangLangLeave" | "hoangLangInfo"
    ) {
        return false;
    }
    if cmd != "hoangLangGate" {
        let db = state.db.read().await;
        if !db.characters.get(&who).is_some_and(|ch| {
            ch["svActivity"]["settled"] != true
                && matches!(
                    ch["svActivity"]["kind"].as_str(),
                    Some("hoangLang" | "hoangLangSecret")
                )
        }) {
            return false;
        }
    }
    let now = chrono::Utc::now().timestamp_millis();
    let mut room = room_arc.write().await;
    let output = state
        .mutate_persisted(|db| {
            let actor = room
                .players
                .get(session)
                .context("Phiên nhân vật không còn trong phòng.")?;
            ensure!(
                actor.account_id == who
                    && actor.tx.same_channel(tx)
                    && !actor.tx.is_closed()
                    && state
                        .active_sessions
                        .get(&who)
                        .is_some_and(|active| active.value() == session),
                "Phiên nhân vật đã thay đổi."
            );
            let ch = db
                .characters
                .get(&who)
                .context("Không tìm thấy nhân vật.")?;
            ensure!(
                crate::ws::character_matches_room(ch, &room)
                    && ch["line"].as_u64().unwrap_or(1) == u64::from(room.line),
                "Nhân vật không còn ở phòng này."
            );
            if cmd == "hoangLangGate" {
                ensure!(
                    actor.hp > 0
                        && actor.dead_at == 0
                        && actor.action != "dead"
                        && actor.x.is_finite()
                        && actor.y.is_finite(),
                    "Không thể vào Bí Khố lúc này."
                );
                // Range checks use the authenticated, live physical actor. Never
                // admit from an older persisted coordinate or a client payload.
                let ch = db.characters.get_mut(&who).unwrap();
                ch["x"] = json!(actor.x);
                ch["y"] = json!(actor.y);
            }
            let mut moved = cmd != "hoangLangInfo";
            let ch = if cmd == "hoangLangGate" {
                enter_gate(state, db, who, now)?
            } else if cmd == "hoangLangInfo" {
                moved = resume(state, db, who, now)?;
                db.characters
                    .get(&who)
                    .context("Không tìm thấy nhân vật.")?
                    .clone()
            } else {
                leave(state, db, who, now)?
            };
            Ok((ch.clone(), status(&ch, &load(db)?, now), moved))
        })
        .await;
    match output {
        Ok((ch, info, moved)) => {
            if moved {
                room.players.remove(session);
                crate::ws::broadcast_room_packet(
                    &room,
                    &json!({"_op":"patch","removedPlayers":[session]}),
                );
            }
            crate::ws::send_room_msg(tx, "me", ch.clone());
            crate::ws::send_room_msg(tx, "hoangLang", info);
            if moved {
                crate::ws::send_room_msg(tx, "travel", travel(&ch));
            }
        }
        Err(error) => crate::ws::reject_action(tx, &error.to_string()),
    }
    true
}

fn projection(state: &AppState, m: &Mob, now: i64) -> Result<MonsterInstance> {
    let def = state
        .monsters_catalog
        .get(&m.kind)
        .context("Thiếu quái vật Bí Khố.")?;
    Ok(MonsterInstance {
        id: m.id.clone(),
        kind: m.kind.clone(),
        element: def["element"].as_str().unwrap_or("tho").into(),
        behavior: def["behavior"].as_str().unwrap_or("melee").into(),
        is_boss: def["boss"].is_object(),
        is_world_boss: false,
        is_elite: false,
        x: m.x,
        y: m.y,
        spawn_x: (m.x - 1.).max(0.5),
        spawn_y: (m.y - 1.).max(0.5),
        spawn_w: 2.,
        spawn_h: 2.,
        patrol_x: m.x,
        patrol_y: m.y,
        next_patrol_at: now.saturating_add(1500),
        hp: m.hp,
        max_hp: m.max_hp,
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
        triggered_phases: m.triggered.clone(),
        ability_cooldowns: m.cooldowns.clone(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: m.enraged,
        action: "idle".into(),
        target_session: None,
        last_attack_at: 0,
        respawn_at: 0,
        last_killer: String::new(),
        effects: HashMap::new(),
    })
}

fn room_instance(room: &MapRoom) -> Option<&str> {
    room.room_id
        .strip_prefix(&format!("room_{}_", room.map_id))?
        .strip_suffix(&format!("_{}", room.line))
}

fn capture_native(state: &AppState, r: &mut Round, room: &MapRoom) -> Result<bool> {
    let mut changed = false;
    let mut live = r.mobs.values().filter(|m| m.hp > 0).count();
    for (mid, mon) in &room.monsters {
        if let Some(m) = r.mobs.get_mut(mid) {
            if m.triggered != mon.triggered_phases
                || m.cooldowns != mon.ability_cooldowns
                || m.enraged != mon.enraged
            {
                m.triggered = mon.triggered_phases.clone();
                m.cooldowns = mon.ability_cooldowns.clone();
                m.enraged = mon.enraged;
                changed = true;
            }
        } else if mid.starts_with("summon_") && belongs(mid, &r.id) && mon.hp > 0 && live < CAP {
            let mut m = new_mob(state, &r.id, "summon", &mon.kind, mon.x, mon.y, true)?;
            m.id = mid.clone();
            m.hp = mon.hp.clamp(0, m.max_hp);
            r.mobs.insert(mid.clone(), m);
            live += 1;
            changed = true;
        }
    }
    Ok(changed)
}

/// Capture the native AI's phase consumption and the adds it created as one
/// durable operation. The room tick calls this after inserting native summons,
/// within its existing buffered combat transaction, without a second projection.
pub(crate) fn checkpoint_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    now: i64,
) -> Result<()> {
    if room.map_id != MAP {
        return Ok(());
    }
    let mut book = load(db)?;
    let Some(r) = room_instance(room)
        .and_then(|id| book.rounds.get_mut(id))
        .filter(|r| !r.closed && now < r.ends)
    else {
        return Ok(());
    };
    if capture_native(state, r, room)? {
        save(db, &book)?;
    }
    Ok(())
}

/// Must run inside the buffered room transaction, before monster/player damage.
pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<bool> {
    if room.map_id != MAP && !FLOORS.contains(&room.map_id.as_str()) {
        return Ok(false);
    }
    let accounts: Vec<_> = room
        .players
        .iter()
        .map(|(sid, p)| (sid.clone(), p.account_id))
        .collect();
    let mut changed = false;
    let mut removed = Vec::new();
    for (sid, aid) in accounts {
        let moved = resume(state, db, aid, now)?;
        let physical = db.characters.get(&aid).is_some_and(|ch| {
            ch["map"] == room.map_id
                && ch["instance"].as_str().unwrap_or("") == room_instance(room).unwrap_or("")
        });
        if moved {
            if let (Some(p), Some(ch)) = (room.players.get(&sid), db.characters.get(&aid)) {
                crate::ws::send_room_msg(&p.tx, "me", ch.clone());
                crate::ws::send_room_msg(&p.tx, "hoangLang", status(ch, &load(db)?, now));
                crate::ws::send_room_msg(&p.tx, "travel", travel(ch));
            }
        }
        if moved || !physical {
            room.players.remove(&sid);
            removed.push(sid);
            changed = true;
        }
    }
    if !removed.is_empty() {
        crate::ws::broadcast_room_packet(room, &json!({"_op":"patch","removedPlayers":removed}));
    }
    let mut book = load(db)?;
    let before = book.rounds.len();
    book.rounds
        .retain(|_, r| r.ends > now.saturating_sub(7 * DAY));
    let mut durable = before != book.rounds.len();
    if room.map_id == MAP {
        let id = room_instance(room).unwrap_or("").to_owned();
        if let Some(r) = book
            .rounds
            .get_mut(&id)
            .filter(|r| !r.closed && r.ends > now)
        {
            // The native boss AI owns summon telegraphs/phases. Import those
            // server-created adds into the same ledger, with no loot entitlement.
            durable |= capture_native(state, r, room)?;
            if !room.players.is_empty() && now >= r.next_wave {
                // Missed/offline wave boundaries do not create catch-up armies.
                let wave = ((now - r.started) / WAVE_MS).clamp(0, 3) as u64;
                refill(state, r, wave)?;
                durable = true;
            }
            let before = room.monsters.len();
            room.monsters
                .retain(|mid, _| r.mobs.get(mid).is_some_and(|m| m.hp > 0));
            changed |= before != room.monsters.len();
            for (mid, m) in &r.mobs {
                if m.hp <= 0 {
                    continue;
                }
                if let Some(mon) = room.monsters.get_mut(mid) {
                    changed |= mon.hp != m.hp;
                    mon.hp = m.hp;
                    mon.respawn_ms = -1;
                    mon.respawn_at = 0;
                } else {
                    room.monsters
                        .insert(mid.clone(), projection(state, m, now)?);
                    changed = true;
                }
            }
        } else {
            changed |= !room.monsters.is_empty();
            room.monsters.clear();
        }
    }
    if durable {
        save(db, &book)?;
    }
    if room
        .zones
        .get("hoangLang:status")
        .and_then(|z| z["at"].as_i64())
        .unwrap_or(0)
        <= now.saturating_sub(1000)
    {
        for p in room.players.values() {
            if let Some(ch) = db.characters.get(&p.account_id) {
                crate::ws::send_room_msg(&p.tx, "hoangLang", status(ch, &book, now));
                // Reward mail, quota and pity projections are committed first.
                if ch["svActivity"]["kind"] == "hoangLangSecret" {
                    crate::ws::send_room_msg(&p.tx, "me", ch.clone());
                }
            }
        }
        room.zones.insert(
            "hoangLang:status".into(),
            json!({"at":now,"x":0,"y":0,"r":0,"ends":now+2000}),
        );
    }
    Ok(changed)
}

pub(crate) fn allow_monster_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    id: &str,
    now: i64,
) -> Option<bool> {
    if !is_monster(id) {
        return None;
    }
    let allowed = (|| {
        let book = load(db).ok()?;
        let instance = room_instance(room)?;
        let r = book.rounds.get(instance)?;
        let m = r.members.get(&aid)?;
        let ch = db.characters.get(&aid)?;
        Some(
            room.map_id == MAP
                && room.line == 1
                && !r.closed
                && now < r.ends
                && belongs(id, instance)
                && m.entered
                && !m.locked
                && ch["map"] == MAP
                && ch["instance"] == instance
                && ch["svActivity"]["id"] == instance
                && ch["hp"].as_i64().unwrap_or(0) > 0
                && room.players.iter().any(|(sid, p)| {
                    p.account_id == aid
                        && p.hp > 0
                        && p.dead_at == 0
                        && p.action != "dead"
                        && !p.tx.is_closed()
                        && state
                            .active_sessions
                            .get(&aid)
                            .is_some_and(|active| active.value() == sid)
                }),
        )
    })()
    .unwrap_or(false);
    Some(allowed)
}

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
                .find(|v| v["need"].as_i64().is_some_and(|need| need <= paid))
        })
        .and_then(|v| v["bossExtra"].as_i64())
        .unwrap_or(0)
        .max(0);
    (3_i64 + if card { 2 } else { 0 }).saturating_add(extra)
}

fn used(ch: &Value, key: &str, now: i64) -> Result<i64> {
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
    saved["n"].as_object().unwrap().get(key).map_or(Ok(0), |n| {
        n.as_i64()
            .filter(|n| *n >= 0)
            .context("Lượt Yêu Vương không hợp lệ.")
    })
}

fn raw_allowed(id: &str) -> bool {
    matches!(id, "longVanNgocBich" | "ngocTuy")
}

/// activityDrops.gl/xl has no base rows for `boss` or `hoangLang`.
/// A single native kill can still roll the currently active exchange tokens.
/// Keep their insertion order and merge duplicate tokens before the one
/// stochastic-rounding draw, exactly as the public Map-based resolver does.
fn exchange_items<F: FnMut() -> f64>(
    state: &AppState,
    now: i64,
    mut random: F,
) -> Result<Vec<Value>> {
    let mut expected = Vec::<(&str, f64)>::new();
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
    {
        if event["kind"] != "exchange"
            || super::shop::event_window(event, now).is_none()
            || !(event["regions"].is_null()
                || event["regions"]
                    .as_array()
                    .is_some_and(|regions| regions.iter().any(|region| region == "global")))
        {
            continue;
        }
        let Some(token) = event["exchange"]["token"]
            .as_str()
            .filter(|token| state.items_catalog.contains_key(*token))
        else {
            continue;
        };
        let Some(chance) = event["exchange"]["chance"]
            .as_f64()
            .filter(|chance| chance.is_finite() && (0.0..=1.0).contains(chance))
        else {
            continue;
        };
        if let Some((_, amount)) = expected.iter_mut().find(|(id, _)| *id == token) {
            *amount += chance;
        } else {
            expected.push((token, chance));
        }
    }
    let mut items = Vec::new();
    for (id, amount) in expected {
        let qty = amount.floor() as i64 + i64::from(loot::roll(&mut random)? < amount.fract());
        if qty > 0 {
            items.push(json!({"id":id,"qty":qty}));
        }
    }
    Ok(items)
}

fn rewards(
    state: &AppState,
    ch: &mut Value,
    r: &Round,
    mob: &Mob,
    ledger: &mut loot::Ledger,
    now: i64,
) -> Result<()> {
    rewards_with_wine(state, ch, r, mob, ledger, now, 0)
}

fn rewards_with_wine(
    state: &AppState,
    ch: &mut Value,
    r: &Round,
    mob: &Mob,
    ledger: &mut loot::Ledger,
    now: i64,
    wine: i64,
) -> Result<()> {
    let def = state
        .monsters_catalog
        .get(&mob.kind)
        .context("Thiếu quái vật Bí Khố.")?;
    let boss = BOSSES.contains(&mob.kind.as_str());
    let key = def["capKey"].as_str().unwrap_or(&mob.kind);
    let count = if boss { used(ch, key, now)? } else { 0 };
    let capped = boss && count >= reward_cap(state, ch, now);
    let bonuses = RewardBonuses::from_character(ch, now).with_party_wine(wine);
    let seed = hash(format!("{}:{}:{}", r.reward_salt, mob.id, ch["accountId"]).as_bytes());
    let mut rng = rand::rngs::StdRng::seed_from_u64(seed);
    let mut random = || rng.gen::<f64>();
    let member = Contributor {
        damage: mob.max_hp,
        level: crate::systems::inventory_smith::character_level(ch),
        sect: ch["sect"].as_str().unwrap_or("thaiHu").into(),
        first: now,
        guild: None,
    };
    let mut items = Vec::new();
    let mut tu_vi = 0;
    let mut stones = 0;
    if !capped {
        items.extend(exchange_items(state, now, &mut random)?);
        for drop in def["drops"].as_array().into_iter().flatten() {
            let Some(id) = drop["item"].as_str() else {
                continue;
            };
            if !raw_allowed(id) || drop["quest"] == true || drop["rare"] == true {
                continue;
            }
            ensure!(
                state.items_catalog.contains_key(id),
                "Thiếu vật phẩm Bí Khố."
            );
            if loot::roll(&mut random)?
                < bonuses.nongear_drop_chance(
                    drop["chance"]
                        .as_f64()
                        .filter(|n| n.is_finite() && (0.0..=1.0).contains(n))
                        .context("Tỉ lệ rơi đồ không hợp lệ.")?,
                    true,
                )
            {
                let low = drop["qty"][0].as_i64().unwrap_or(1);
                let high = drop["qty"][1].as_i64().unwrap_or(low);
                ensure!(
                    low > 0 && high >= low && high <= 1_000_000,
                    "Số lượng rơi đồ không hợp lệ."
                );
                let qty = low + (loot::roll(&mut random)? * (high - low + 1) as f64).floor() as i64;
                items.push(
                    json!({"id":id,"qty":qty,"bound":drop["bound"].as_bool().unwrap_or(false)}),
                );
            }
        }
        if let Some(g) = def.get("gear").filter(|g| g.is_object()) {
            if loot::roll(&mut random)?
                < bonuses.gear_drop_chance(g["chance"].as_f64().unwrap_or(0.))
            {
                let tier = g["tier"].as_i64().context("Bậc trang bị không hợp lệ.")?;
                let slots = ["weapon", "robe", "belt", "boots", "pendant"];
                let slot = slots[(loot::roll(&mut random)? * slots.len() as f64).floor() as usize];
                let id = if slot == "weapon" {
                    format!("wp_{}_{tier}", member.sect)
                } else {
                    format!("{slot}_{tier}")
                };
                items.push(gear::generate(
                    state,
                    &id,
                    g["rarityBonus"].as_f64().unwrap_or(0.),
                    &mut random,
                )?);
            }
        }
        if boss {
            items.extend(loot::gear_rolls_with_bonuses(
                state,
                def,
                &member,
                ledger,
                1,
                bonuses,
                &mut random,
            )?);
            loot::project_pity(ch, def, ledger)?;
        }
        tu_vi = bonuses.tu_vi_gain(def["tuVi"].as_i64().unwrap_or(0));
        let low = def["linhThach"][0].as_i64().unwrap_or(0).max(0);
        let high = def["linhThach"][1].as_i64().unwrap_or(low).max(low);
        stones = bonuses.linh_thach_gain(
            low + (loot::roll(&mut random)? * (high - low + 1) as f64).floor() as i64,
            false,
        );
    }
    if boss {
        items.extend(loot::limited_roll_with_bonuses(
            state,
            def,
            capped,
            bonuses,
            true,
            &mut random,
        )?);
    }
    if !capped || !items.is_empty() {
        if ch["mail"].is_null() {
            ch["mail"] = json!([]);
        }
        let mail = ch["mail"].as_array_mut().context("Hộp thư không hợp lệ.")?;
        let receipt = format!("{PREFIX}reward:{}", mob.id);
        ensure!(
            !mail.iter().any(|m| m["id"] == receipt),
            "Phần thưởng Bí Khố đã được ghi nhận."
        );
        for item in &mut items {
            if item.get("bound").is_none() {
                item["bound"] = json!(false);
            }
        }
        mail.push(json!({"id":receipt,"from":"Bí Khố Hoàng Lăng","subject":"Chiến lợi phẩm Bí Khố",
            "body":"Phần thưởng hạ quái do máy chủ xác nhận.","at":now,"expires":now.saturating_add(30*DAY),
            "items":items,"tuVi":tu_vi,"linhThach":stones,"claimed":false,"read":false}));
    }
    if boss && !capped {
        let day = super::social_economy::activity_day(now);
        if ch["bossDay"]["day"] != day {
            ch["bossDay"] = json!({"day":day,"n":{}});
        }
        ch["bossDay"]["n"][key] = json!(count.saturating_add(1));
    }
    crate::systems::quest_progress::record_kill(state, ch, &mob.kind);
    super::liveops::record_progress(state, ch, "hoangLang", 1, now);
    if boss {
        super::liveops::record_progress(state, ch, "boss", 1, now);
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
        ch["record"]["bossKills"][&mob.kind] = json!(ch["record"]["bossKills"][&mob.kind]
            .as_i64()
            .unwrap_or(0)
            .saturating_add(1));
    }
    ch["svActivity"]["kills"] = json!(ch["svActivity"]["kills"]
        .as_u64()
        .unwrap_or(0)
        .saturating_add(1));
    Ok(())
}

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
    if !is_monster(&monster.id) {
        return Ok(None);
    }
    let mut book = load(db)?;
    let Book { rounds, ledgers } = &mut book;
    let Some(r) = rounds.get_mut(instance) else {
        return Ok(Some(0));
    };
    let valid = map == MAP
        && !r.closed
        && now < r.ends
        && proposed > 0
        && belongs(&monster.id, instance)
        && r.members.get(&aid).is_some_and(|m| m.entered && !m.locked)
        && db.characters.get(&aid).is_some_and(|ch| {
            ch["map"] == MAP
                && ch["instance"] == instance
                && ch["svActivity"]["id"] == instance
                && ch["svActivity"]["settled"] != true
                && ch["hp"].as_i64().unwrap_or(0) > 0
        })
        && state
            .active_sessions
            .get(&aid)
            .is_some_and(|sid| !sid.is_empty());
    if !valid {
        if let Some(m) = r.mobs.get(&monster.id) {
            monster.hp = m.hp;
        }
        return Ok(Some(0));
    }
    if !r.mobs.contains_key(&monster.id) && monster.id.starts_with("summon_") {
        if r.mobs.values().filter(|m| m.hp > 0).count() >= CAP {
            monster.hp = 0;
            return Ok(Some(0));
        }
        let mut m = new_mob(
            state,
            instance,
            "summon",
            &monster.kind,
            monster.x,
            monster.y,
            true,
        )?;
        m.id = monster.id.clone();
        m.hp = monster.hp.clamp(0, m.max_hp);
        r.mobs.insert(m.id.clone(), m);
    }
    let Some(m) = r.mobs.get_mut(&monster.id) else {
        return Ok(Some(0));
    };
    if m.kind != monster.kind || m.hp <= 0 {
        monster.hp = m.hp;
        return Ok(Some(0));
    }
    let actual = proposed.min(m.hp).max(0);
    m.hp -= actual;
    // Phase consumption is captured only together with all native adds by
    // capture_native/checkpoint_room. A hit has no view of the other entities
    // and must not durably consume a summon phase on its own.
    let killed = m.hp == 0 && !m.paid;
    let snapshot = m.clone();
    if actual > 0 {
        end_protection(db.characters.get_mut(&aid).unwrap(), now);
    }
    if killed {
        if !snapshot.summoned {
            let admitted: Vec<_> = live
                .iter()
                .copied()
                .filter(|id| {
                    r.members.get(id).is_some_and(|m| m.entered && !m.locked)
                        && db.characters.get(id).is_some_and(|ch| {
                            ch["map"] == MAP
                                && ch["instance"] == instance
                                && ch["svActivity"]["id"] == instance
                                && ch["svActivity"]["settled"] != true
                        })
                })
                .collect();
            let wine = if admitted.contains(&aid) {
                super::consumables::party_wine_pct(db, aid, &admitted, now)
            } else {
                0
            };
            let ch = db.characters.get_mut(&aid).unwrap();
            rewards_with_wine(
                state,
                ch,
                r,
                &snapshot,
                ledgers.entry(aid).or_default(),
                now,
                wine,
            )?;
            if let Some(member) = r.members.get_mut(&aid) {
                member.kills = member.kills.saturating_add(1);
            }
        }
        r.mobs.get_mut(&monster.id).unwrap().paid = true;
    }
    monster.hp = snapshot.hp;
    monster.respawn_ms = -1;
    monster.respawn_at = 0;
    save(db, &book)?;
    Ok(Some(actual))
}

#[cfg(test)]
#[path = "hoang_lang_secret_tests.rs"]
mod tests;
