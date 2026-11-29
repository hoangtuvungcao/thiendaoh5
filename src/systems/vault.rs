//! Ordinary catalog vaults. Durable HP, stage deadlines and mail receipts own
//! the run; a room is only a projection. See docs/local-ordinary-vault.md.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use anyhow::{anyhow, ensure, Context, Result};
use rand::{Rng, SeedableRng};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{
    collections::{BTreeMap, HashMap, HashSet},
    sync::Arc,
};
use tokio::sync::{mpsc, RwLock};

#[path = "world_boss_gear.rs"]
mod gear;

const KEY: &str = "ordinaryVault:v1";
const PREFIX: &str = "vlt:";
const DAY: i64 = 86_400_000;
const PREP: i64 = 10_000;
const EXIT: i64 = 4_000;
const REST: i64 = 10_000;
const GUARD: i64 = 45_000;

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Member {
    back: Value,
    training: bool,
    dead: bool,
    left: bool,
    contribution: i64,
    last_credit: i64,
    attack: u8,
    guard: u8,
    chose: Option<String>,
    vote: Option<bool>,
    banked: usize,
    missed: Value,
    receipts: Vec<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Mob {
    id: String,
    kind: String,
    x: f64,
    y: f64,
    hp: i64,
    max_hp: i64,
    atk: i64,
    def: i64,
    #[serde(default)]
    triggered: Vec<usize>,
    #[serde(default)]
    cooldowns: HashMap<String, i64>,
    #[serde(default)]
    enraged: bool,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Run {
    id: String,
    vault: String,
    map: String,
    spec: Value,
    diff: String,
    level: i64,
    started: i64,
    ends: i64,
    phase: String,
    until: i64,
    step: usize,
    completed: usize,
    floor: i64,
    voting: bool,
    outcome: String,
    returned: bool,
    last_tick: i64,
    guard_until: i64,
    pillars: Vec<f64>,
    escort_at: f64,
    escort_hp: f64,
    escort_blocked: bool,
    next_hazard: i64,
    hazard_at: i64,
    hazard_index: usize,
    members: BTreeMap<u64, Member>,
    mobs: BTreeMap<String, Mob>,
}

#[derive(Default, Serialize, Deserialize)]
struct Book {
    runs: BTreeMap<String, Run>,
}

fn catalog() -> &'static Value {
    crate::catalog::document("tkl_full_maps_monsters_quests_npcs")
}
fn day(now: i64) -> String {
    super::social_economy::activity_day(now)
}
fn level(ch: &Value) -> i64 {
    super::inventory_smith::character_level(ch)
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn load(db: &PersistentDb) -> Result<Book> {
    let b: Book = db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| serde_json::from_value(v.clone()).context("Sổ bí cảnh không hợp lệ."),
    )?;
    ensure!(
        b.runs.iter().all(|(id, r)| id == &r.id
            && id.starts_with("wv")
            && r.members.len() <= 5
            && !r.members.is_empty()
            && r.mobs.len() <= 160
            && r.step < 10_000
            && r.floor > 0
            && r.ends >= r.started
            && r.members.values().all(|m| m.attack <= 2 && m.guard <= 2)
            && r.pillars
                .iter()
                .all(|p| p.is_finite() && (0.0..=100.0).contains(p))
            && r.escort_at.is_finite()
            && r.escort_hp.is_finite()
            && r.mobs.iter().all(|(id, m)| id == &m.id
                && belongs(id, &r.id)
                && m.hp >= 0
                && m.hp <= m.max_hp
                && m.max_hp > 0
                && m.x.is_finite()
                && m.y.is_finite())),
        "Sổ bí cảnh không hợp lệ."
    );
    Ok(b)
}
fn save(db: &mut PersistentDb, b: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(b)?);
    Ok(())
}
fn instance(room: &MapRoom) -> Option<&str> {
    room.room_id
        .strip_prefix(&format!("room_{}_", room.map_id))?
        .strip_suffix(&format!("_{}", room.line))
}
fn belongs(id: &str, run: &str) -> bool {
    id.strip_prefix(PREFIX)
        .is_some_and(|s| s.starts_with(&format!("{run}:")))
        || id.starts_with("summon_") && id.contains(&format!("{PREFIX}{run}:"))
}
pub(crate) fn is_monster(id: &str) -> bool {
    id.starts_with(PREFIX) || id.starts_with("summon_") && id.contains(PREFIX)
}
fn survival(r: &Run) -> bool {
    r.spec["survival"] == true
}
fn tower(r: &Run) -> bool {
    r.spec["tower"] == true
}
fn stages(r: &Run) -> usize {
    r.spec["waves"].as_array().map_or(1, |w| w.len() + 1)
}
fn wave_kind(r: &Run) -> &str {
    r.spec["waves"][r.step]["kind"].as_str().unwrap_or("kill")
}
fn active(ch: &Value, now: i64) -> bool {
    ch["svActivity"].is_object()
        && ch["svActivity"]["settled"] != true
        && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now
}
fn used(ch: &Value, id: &str, now: i64) -> i64 {
    let native = if ch["vaults"]["day"] == day(now) {
        ch["vaults"]["runs"][id].as_i64().unwrap_or(0).max(0)
    } else {
        0
    };
    let legacy = if ch["svActivityDay"]["day"] == day(now) {
        ch["svActivityDay"][id].as_i64().unwrap_or(0).max(0)
    } else {
        0
    };
    native.max(legacy)
}
fn cap(state: &AppState, ch: &Value, spec: &Value, now: i64) -> i64 {
    let base = spec["dailyRuns"].as_i64().unwrap_or(0).max(0);
    if base == 0 || spec["survival"] == true {
        return base;
    }
    let topup = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0);
    let vip = state.mechanics_raw["vipLevels"]
        .as_array()
        .and_then(|a| {
            a.iter()
                .rev()
                .find(|v| v["need"].as_i64().unwrap_or(i64::MAX) <= topup)
        })
        .and_then(|v| v["vaultRuns"].as_i64())
        .unwrap_or(0)
        .max(0);
    let bought = if ch["uses"]["day"] == day(now) {
        ch["uses"]["n"][format!("vault:{}", spec["id"].as_str().unwrap_or(""))]
            .as_i64()
            .unwrap_or(0)
            .max(0)
    } else {
        0
    };
    base.saturating_add(vip).saturating_add(bought)
}
fn use_run(ch: &mut Value, id: &str, now: i64) {
    if ch["vaults"]["day"] != day(now) {
        ch["vaults"] = json!({"day":day(now),"runs":{}});
    }
    object(&mut ch["vaults"]["runs"]);
    ch["vaults"]["runs"][id] = json!(used(ch, id, now).saturating_add(1));
    if ch["svActivityDay"]["day"] != day(now) {
        ch["svActivityDay"] = json!({"day":day(now)});
    }
    let n = ch["svActivityDay"][id].as_i64().unwrap_or(0);
    ch["svActivityDay"][id] = json!(n.saturating_add(1));
}

pub(crate) fn modifiers(ch: &Value, now: i64) -> HashMap<String, f64> {
    let mut out = HashMap::new();
    if ch["svActivity"]["nativeVault"] != true
        || !active(ch, now)
        || ch["map"] != ch["svActivity"]["map"]
        || ch["instance"] != ch["svActivity"]["id"]
    {
        return out;
    }
    let a = ch["svActivity"]["attack"].as_u64().unwrap_or(0).min(2) as f64 * 0.08;
    let g = ch["svActivity"]["guard"].as_u64().unwrap_or(0).min(2) as f64 * -0.08;
    out.insert("patkPct".into(), a);
    out.insert("matkPct".into(), a);
    out.insert("dmgTakenPct".into(), g);
    out
}
pub(crate) fn suppress_revive(ch: &Value, now: i64) -> bool {
    ch["svActivity"]["nativeVault"] == true
        && ch["svActivity"]["survival"] == true
        && active(ch, now)
        && ch["map"] == ch["svActivity"]["map"]
        && ch["instance"] == ch["svActivity"]["id"]
}

fn mirror(ch: &mut Value, r: &Run, m: &Member) {
    ch["svActivity"] = json!({"id":r.id,"kind":"vault","vault":r.vault,"map":r.map,
        "nativeVault":true,"survival":survival(r),"stage":r.step,"ends":r.ends.max(r.until),
        "started":r.started,"back":m.back,"settled":m.left || r.returned,
        "attack":m.attack,"guard":m.guard,"dead":m.dead,"result":r.outcome});
}

fn valid<'a>(
    state: &AppState,
    db: &PersistentDb,
    room: &'a MapRoom,
    sid: &str,
    aid: u64,
) -> Result<&'a crate::state::PlayerRoomEntity> {
    let p = room
        .players
        .get(sid)
        .filter(|p| p.account_id == aid && !p.tx.is_closed())
        .context("Nhân vật không còn ở đây.")?;
    ensure!(
        state
            .active_sessions
            .get(&aid)
            .is_some_and(|v| v.value() == sid),
        "Phiên đăng nhập đã thay đổi."
    );
    ensure!(
        db.characters
            .get(&aid)
            .is_some_and(|ch| crate::ws::character_matches_room(ch, room)),
        "Nhân vật đã rời bản đồ."
    );
    Ok(p)
}
fn near_gate(state: &AppState, room: &MapRoom, x: f64, y: f64, npc: &str) -> Result<()> {
    let found = state
        .maps
        .get(&room.map_id)
        .and_then(|m| m["npcs"].as_array())
        .into_iter()
        .flatten()
        .any(|n| {
            (npc.is_empty() || n["id"] == npc)
                && state
                    .npcs_catalog
                    .get(n["id"].as_str().unwrap_or(""))
                    .is_some_and(|d| d["kind"] == "vault" || d["role"] == "vault")
                && n["x"]
                    .as_f64()
                    .zip(n["y"].as_f64())
                    .is_some_and(|(a, b)| (a - x).hypot(b - y) <= 5.0)
        });
    ensure!(found, "Hãy đến gần Bí Cảnh Sứ.");
    Ok(())
}
fn difficulty(diff: &str) -> Result<(f64, f64, f64, i64)> {
    match diff {
        "normal" => Ok((1., 1., 1., 0)),
        "hard" => Ok((1.8, 1.5, 1.3, 20)),
        "hell" => Ok((3., 2.2, 1.7, 27)),
        _ => Err(anyhow!("Độ khó không hợp lệ.")),
    }
}
fn dungeon(id: &str, now: i64) -> Result<Value> {
    let d = catalog()["dungeons"]
        .get(id)
        .cloned()
        .context("Bí cảnh không tồn tại.")?;
    ensure!(d["guild"] != true, "Yêu Vương tông môn dùng cửa riêng.");
    ensure!(
        d["since"]
            .as_str()
            .is_none_or(|since| day(now).as_str() >= since),
        "Bí cảnh chưa mở cửa."
    );
    ensure!(
        d["reward"].is_array(),
        "Dữ liệu thưởng bí cảnh không hợp lệ."
    );
    Ok(d)
}

fn new_mob(state: &AppState, r: &Run, kind: &str, index: usize, x: f64, y: f64) -> Result<Mob> {
    let d = state
        .monsters_catalog
        .get(kind)
        .context("Thiếu quái bí cảnh.")?;
    let (mut h, mut a, _, _) = difficulty(&r.diff)?;
    if r.spec["of"].is_string() {
        h *= 1.8;
        a *= 1.5;
    }
    h *= 1. + 0.45 * r.members.len().saturating_sub(1) as f64;
    // Public level scaling's private caller is not shipped. Exponential level
    // normalization and floor growth here are deliberately local policy.
    let delta = (r.level - d["level"].as_i64().unwrap_or(r.level)).clamp(-98, 98) as f64;
    let growth = 1.068_f64.powf(delta)
        * if tower(r) {
            1.12_f64.powf((r.floor - 1).min(200) as f64)
        } else {
            1.
        };
    let hp = (d["hp"].as_f64().unwrap_or(1.) * h * growth)
        .round()
        .clamp(1., i64::MAX as f64) as i64;
    Ok(Mob {
        id: format!(
            "{PREFIX}{}:{}:{index}",
            r.id,
            if tower(r) { r.floor as usize } else { r.step }
        ),
        kind: kind.into(),
        x,
        y,
        hp,
        max_hp: hp,
        atk: (d["atk"].as_f64().unwrap_or(1.) * a * growth.sqrt())
            .round()
            .max(1.) as i64,
        def: (d["def"].as_f64().unwrap_or(0.) * growth.sqrt())
            .round()
            .max(0.) as i64,
        triggered: vec![],
        cooldowns: HashMap::new(),
        enraged: false,
    })
}
fn project(state: &AppState, m: &Mob, now: i64) -> MonsterInstance {
    let d = state
        .monsters_catalog
        .get(&m.kind)
        .cloned()
        .unwrap_or(json!({}));
    MonsterInstance {
        id: m.id.clone(),
        kind: m.kind.clone(),
        element: d["element"].as_str().unwrap_or("tho").into(),
        behavior: d["behavior"].as_str().unwrap_or("aggressive").into(),
        is_boss: d["boss"].is_object(),
        is_world_boss: false,
        is_elite: d["elite"] == true,
        x: m.x,
        y: m.y,
        spawn_x: (m.x - 1.).max(0.5),
        spawn_y: (m.y - 1.).max(0.5),
        spawn_w: 2.,
        spawn_h: 2.,
        patrol_x: m.x,
        patrol_y: m.y,
        next_patrol_at: now + 1500,
        hp: m.hp,
        max_hp: m.max_hp,
        atk: m.atk,
        def: m.def,
        speed: d["speed"].as_f64().unwrap_or(2.4),
        range: d["range"].as_f64().unwrap_or(2.),
        aggro_range: d["aggro"].as_f64().unwrap_or(10.),
        attack_ms: d["attackMs"].as_i64().unwrap_or(1500),
        respawn_ms: -1,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: vec![],
        gear_drop: None,
        loot_drop: None,
        abilities: d["abilities"].as_array().cloned().unwrap_or_default(),
        boss_phases: d["boss"]["phases"].as_array().cloned().unwrap_or_default(),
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
    }
}
fn start_stage(state: &AppState, r: &mut Run, now: i64) -> Result<()> {
    r.phase = "battle".into();
    r.until = 0;
    r.voting = false;
    r.mobs.clear();
    r.guard_until = 0;
    r.pillars.clear();
    r.next_hazard = now + 7_000;
    r.hazard_at = 0;
    for m in r.members.values_mut() {
        m.contribution = 0;
        m.last_credit = 0;
        m.vote = None;
    }
    let map = state.maps.get(&r.map).context("Thiếu bản đồ bí cảnh.")?;
    let wave = &map["vault"]["wave"];
    let mut entries = r.spec["waves"][r.step]["mobs"]
        .as_array()
        .cloned()
        .unwrap_or_default();
    if tower(r) {
        entries = if r.floor % 5 == 0 {
            vec![json!({"monster":r.spec["boss"]["monster"],"count":1})]
        } else {
            vec![json!({"monster":"thiQuy","count":4+(r.floor%5)*2})]
        };
        r.ends = now.saturating_add(r.spec["timeMs"].as_i64().unwrap_or(180_000));
    } else if r.step + 1 == stages(r) {
        entries = vec![json!({"monster":r.spec["boss"]["monster"],"count":1})];
    }
    let mut index = 0;
    for e in entries {
        let kind = e["monster"].as_str().context("Thiếu loại quái.")?;
        let count = e["count"].as_u64().unwrap_or(1).min(100);
        for _ in 0..count {
            let boss = state
                .monsters_catalog
                .get(kind)
                .is_some_and(|d| d["boss"].is_object());
            let (x, y) = if boss {
                (
                    map["vault"]["boss"][0].as_f64().unwrap_or(24.),
                    map["vault"]["boss"][1].as_f64().unwrap_or(10.),
                )
            } else {
                (
                    wave["x"].as_f64().unwrap_or(10.)
                        + (index % 6) as f64 / 6. * wave["w"].as_f64().unwrap_or(26.),
                    wave["y"].as_f64().unwrap_or(10.)
                        + (index / 6) as f64 / 3. * wave["h"].as_f64().unwrap_or(13.),
                )
            };
            let m = new_mob(state, r, kind, index, x, y)?;
            r.mobs.insert(m.id.clone(), m);
            index += 1;
        }
    }
    match wave_kind(r) {
        "guard" => {
            r.guard_until = now + GUARD;
            r.pillars = vec![100.; map["vault"]["pillars"].as_array().map_or(0, Vec::len)];
            ensure!(!r.pillars.is_empty(), "Thiếu trận ấn.");
        }
        "escort" => {
            if r.step == 0 {
                r.escort_at = 0.;
                r.escort_hp = 100.;
            }
        }
        _ => {}
    }
    Ok(())
}

fn credit(m: &mut Member, amount: i64, now: i64) {
    if amount > 0 && !m.dead && !m.left && now / 1000 > m.last_credit / 1000 {
        m.contribution = (m.contribution + 1).min(3);
        m.last_credit = now;
    }
}
pub(crate) fn monster_damage(
    state: &AppState,
    db: &mut PersistentDb,
    map: &str,
    inst: &str,
    aid: u64,
    monster: &mut MonsterInstance,
    proposed: i64,
    now: i64,
) -> Result<Option<i64>> {
    if !is_monster(&monster.id) && !inst.starts_with("wv") {
        return Ok(None);
    }
    let mut b = load(db)?;
    let Some(r) = b.runs.get_mut(inst) else {
        return Ok(Some(0));
    };
    let allowed = r.map == map
        && r.phase == "battle"
        && now < r.ends
        && !r.returned
        && db.characters.get(&aid).is_some_and(|ch| {
            ch["map"] == map && ch["instance"] == inst && ch["svActivity"]["id"] == inst
        })
        && state.active_sessions.contains_key(&aid)
        && r.members.get(&aid).is_some_and(|m| !m.left && !m.dead);
    if !allowed {
        return Ok(Some(0));
    }
    let Some(m) = r.mobs.get_mut(&monster.id) else {
        return Ok(Some(0));
    };
    let actual = proposed.max(0).min(m.hp);
    m.hp -= actual;
    monster.hp = m.hp;
    monster.max_hp = m.max_hp;
    if let Some(member) = r.members.get_mut(&aid) {
        credit(member, actual, now);
    }
    save(db, &b)?;
    Ok(Some(actual))
}
pub(crate) fn record_heal(
    db: &mut PersistentDb,
    map: &str,
    inst: &str,
    healer: u64,
    target: u64,
    actual: i64,
    now: i64,
) -> Result<()> {
    if !inst.starts_with("wv") || healer == target || actual <= 0 {
        return Ok(());
    }
    let mut b = load(db)?;
    let Some(r) = b
        .runs
        .get_mut(inst)
        .filter(|r| r.map == map && r.phase == "battle" && now < r.ends && survival(r))
    else {
        return Ok(());
    };
    if [healer, target].iter().any(|aid| {
        !r.members.get(aid).is_some_and(|m| !m.left && !m.dead)
            || !db
                .characters
                .get(aid)
                .is_some_and(|ch| ch["map"] == map && ch["instance"] == inst)
    }) {
        return Ok(());
    }
    if let Some(m) = r.members.get_mut(&healer) {
        credit(m, actual, now);
    }
    save(db, &b)
}

fn capture(state: &AppState, r: &mut Run, room: &MapRoom) -> Result<()> {
    for (id, m) in &room.monsters {
        if let Some(saved) = r.mobs.get_mut(id) {
            // Durable HP changes only through monster_damage, never from a stale projection.
            saved.x = m.x;
            saved.y = m.y;
            saved.triggered = m.triggered_phases.clone();
            saved.cooldowns = m.ability_cooldowns.clone();
            saved.enraged = m.enraged;
        } else if id.starts_with("summon_") && belongs(id, &r.id) && r.mobs.len() < 160 && m.hp > 0
        {
            let mut mob = new_mob(state, r, &m.kind, r.mobs.len(), m.x, m.y)?;
            mob.id = id.clone();
            mob.max_hp = m.max_hp.max(1);
            mob.hp = m.hp.clamp(0, mob.max_hp);
            mob.atk = m.atk;
            mob.def = m.def;
            r.mobs.insert(id.clone(), mob);
        }
    }
    Ok(())
}
pub(crate) fn checkpoint_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    now: i64,
) -> Result<()> {
    let Some(inst) = instance(room).filter(|i| i.starts_with("wv")) else {
        return Ok(());
    };
    let mut b = load(db)?;
    if let Some(r) = b
        .runs
        .get_mut(inst)
        .filter(|r| r.map == room.map_id && r.phase == "battle" && now < r.ends)
    {
        capture(state, r, room)?;
        save(db, &b)?;
    }
    Ok(())
}

fn seed(key: &str) -> u64 {
    key.bytes().fold(0xcbf29ce484222325, |n, v| {
        (n ^ u64::from(v)).wrapping_mul(0x100000001b3)
    })
}
fn mail(ch: &mut Value, receipt: &str, items: Vec<Value>, now: i64, subject: &str) -> Result<()> {
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    let mails = ch["mail"].as_array_mut().context("Hộp thư không hợp lệ.")?;
    if !mails.iter().any(|m| m["id"] == receipt) {
        mails.push(json!({"id":receipt,"from":"Bí Cảnh Sứ","subject":subject,"body":"Chiến lợi phẩm do máy chủ xác nhận.",
            "at":now,"expires":now.saturating_add(30*DAY),"items":items,"claimed":false,"read":false}));
    }
    Ok(())
}
fn checkpoint_items(
    state: &AppState,
    ch: &Value,
    r: &Run,
    stage: usize,
    receipt: &str,
) -> Result<Vec<Value>> {
    let (chance, lo, hi, ember) = match stage {
        2 => (0., 2, 2, 0),
        4 => (0.3, 2, 3, 1),
        5 => (0.15, 3, 4, 2),
        _ => return Ok(vec![]),
    };
    let mut rng = rand::rngs::StdRng::seed_from_u64(seed(receipt));
    let q = if rng.gen::<f64>() < chance { hi } else { lo };
    let sect = ch["sect"].as_str().unwrap_or("thaiHu");
    let mut candidates: Vec<_> = state
        .items_catalog
        .iter()
        .filter(|(id, d)| {
            d["kind"] == "gear"
                && d["unique"] != true
                && d.get("fixedRarity").is_none()
                && d["reqLevel"].as_i64().unwrap_or(0) <= r.level
                && d["tier"].as_u64().is_some_and(|n| (1..=23).contains(&n))
                && ["weapon", "robe", "belt", "boots", "pendant"]
                    .contains(&d["slot"].as_str().unwrap_or(""))
                && (d["slot"] != "weapon" || d["sect"] == sect)
                && **id
                    == if d["slot"] == "weapon" {
                        format!("wp_{sect}_{}", d["tier"].as_u64().unwrap_or(0))
                    } else {
                        format!(
                            "{}_{}",
                            d["slot"].as_str().unwrap_or(""),
                            d["tier"].as_u64().unwrap_or(0)
                        )
                    }
        })
        .collect();
    let tier = candidates
        .iter()
        .filter_map(|(_, d)| d["tier"].as_u64())
        .max()
        .context("Thiếu trang bị thưởng Phong Lô.")?;
    candidates.retain(|(_, d)| d["tier"].as_u64() == Some(tier));
    candidates.sort_by(|a, b| a.0.cmp(b.0));
    let id = candidates[rng.gen_range(0..candidates.len())].0;
    let weights = [62., 25., 9., 3.2, 0.7, 0.1];
    let first = (weights[..q].iter().sum::<f64>() + weights[q] / 2.) / 100.;
    let mut initial = true;
    let mut draw = || {
        if initial {
            initial = false;
            first
        } else {
            rng.gen::<f64>()
        }
    };
    let mut item = gear::generate(state, id, 0., &mut draw)?;
    item["bound"] = json!(true);
    let mut items = vec![item];
    if ember > 0 {
        ensure!(state.items_catalog.contains_key("hoaTuy"), "Thiếu Hỏa Tủy.");
        items.push(json!({"id":"hoaTuy","qty":ember,"bound":true}));
    }
    Ok(items)
}
fn bank(
    state: &AppState,
    db: &mut PersistentDb,
    r: &mut Run,
    stage: usize,
    now: i64,
) -> Result<()> {
    let context = r.clone();
    for (aid, m) in &mut r.members {
        if m.left
            || m.receipts
                .iter()
                .any(|s| s == &format!("vault:{}:{aid}:bank:{stage}", r.id))
        {
            continue;
        }
        let reason = if m.training {
            "training"
        } else if m.dead {
            "dead"
        } else if m.contribution < 3 {
            "score"
        } else {
            ""
        };
        if !reason.is_empty() {
            m.missed = json!({"stage":stage,"reason":reason});
            continue;
        }
        let receipt = format!("vault:{}:{aid}:bank:{stage}", r.id);
        let ch = db
            .characters
            .get_mut(aid)
            .context("Thành viên không tồn tại.")?;
        if ch["map"] != r.map || ch["instance"] != r.id || ch["svActivity"]["id"] != r.id {
            continue;
        }
        let items = checkpoint_items(state, ch, &context, stage, &receipt)?;
        mail(
            ch,
            &receipt,
            items,
            now,
            &format!("Phong Lô · chặng {stage}"),
        )?;
        m.receipts.push(receipt);
        m.banked = stage;
        m.missed = Value::Null;
    }
    Ok(())
}
fn clear_items(r: &Run, now: i64) -> Result<Vec<Value>> {
    let (_, _, mut mult, _) = difficulty(&r.diff)?;
    if r.spec["of"].is_string() {
        mult *= 1.3;
    }
    if r.ends - now >= r.spec["timeMs"].as_i64().unwrap_or(0) / 2 {
        mult *= 1.5;
    }
    let rewards = r.spec["reward"].as_array().context("Thiếu bảng thưởng.")?;
    let mut items = Vec::new();
    for item in rewards {
        let id = item["id"]
            .as_str()
            .context("Vật phẩm thưởng không hợp lệ.")?;
        let qty = item["qty"]
            .as_i64()
            .filter(|n| *n > 0)
            .context("Số lượng thưởng không hợp lệ.")?;
        items.push(json!({"id":id,"qty":(qty as f64*mult).ceil() as i64,"bound":true}));
    }
    if !rewards.is_empty() {
        items.push(json!({"id":"onKiemThach","qty":1,"bound":true}));
    }
    Ok(items)
}
fn reward_clear(state: &AppState, db: &mut PersistentDb, r: &mut Run, now: i64) -> Result<()> {
    let items = clear_items(r, now)?;
    for (aid, m) in &mut r.members {
        if m.left || m.training {
            continue;
        }
        let ch = db
            .characters
            .get_mut(aid)
            .context("Không tìm thấy thành viên.")?;
        if ch["map"] != r.map || ch["instance"] != r.id || ch["svActivity"]["id"] != r.id {
            continue;
        }
        let receipt = format!("vault:{}:{aid}:clear", r.id);
        if !m.receipts.contains(&receipt) {
            if !items.is_empty() {
                mail(ch, &receipt, items.clone(), now, "Hoàn thành bí cảnh")?;
            }
            m.receipts.push(receipt);
            object(&mut ch["svActivityDone"]);
            ch["svActivityDone"][&r.vault] = json!(true);
            object(&mut ch["vaults"]);
            object(&mut ch["vaults"]["done"]);
            ch["vaults"]["done"][&r.vault] = json!(true);
            crate::ws::record_quest_event(state, ch, "vault");
            crate::systems::liveops::record_progress(state, ch, "vault", 1, now);
        }
    }
    Ok(())
}
fn tower_reward(state: &AppState, db: &mut PersistentDb, r: &mut Run, now: i64) -> Result<()> {
    let week = (now + 7 * 3_600_000).div_euclid(7 * DAY);
    for (aid, m) in &mut r.members {
        if m.left {
            continue;
        }
        let ch = db
            .characters
            .get_mut(aid)
            .context("Không tìm thấy thành viên.")?;
        if ch["map"] != r.map || ch["instance"] != r.id || ch["svActivity"]["id"] != r.id {
            continue;
        }
        object(&mut ch["tower"]);
        let best = ch["tower"]["best"].as_i64().unwrap_or(0).max(r.floor);
        ch["tower"]["best"] = json!(best);
        if ch["tower"]["week"] != week {
            ch["tower"]["week"] = json!(week);
            ch["tower"]["weekBest"] = json!(0);
            ch["tower"]["weekHon"] = json!(0);
        }
        let previous = ch["tower"]["weekBest"].as_i64().unwrap_or(0);
        if r.floor > previous {
            let receipt = format!("vault:tower:{aid}:{week}:{}", r.floor);
            let mut items = vec![json!({"id":"tranYeuPhuAn","qty":1,"bound":true})];
            let hon = ch["tower"]["weekHon"].as_i64().unwrap_or(0);
            if hon < 35 {
                items.push(json!({"id":"honAnVuongLam","qty":1,"bound":true}));
                ch["tower"]["weekHon"] = json!(hon + 1);
            }
            for item in &items {
                ensure!(
                    state
                        .items_catalog
                        .contains_key(item["id"].as_str().unwrap()),
                    "Thiếu vật phẩm thưởng tháp."
                );
            }
            mail(ch, &receipt, items, now, "Kỷ lục tuần Trấn Yêu Tháp")?;
            ch["tower"]["weekBest"] = json!(r.floor);
            m.receipts.push(receipt);
        }
        crate::systems::liveops::record_progress(state, ch, "tower", 1, now);
    }
    Ok(())
}
fn terminal(r: &mut Run, outcome: &str, now: i64) {
    if r.phase == "done" {
        return;
    }
    r.outcome = outcome.into();
    r.phase = "done".into();
    r.until = now.saturating_add(EXIT);
    r.voting = false;
    r.mobs.clear();
}
fn return_member(state: &AppState, ch: &mut Value, r: &Run, m: &Member) {
    let map = m.back["map"]
        .as_str()
        .filter(|id| state.maps.get(*id).is_some_and(|d| !d["vault"].is_object()))
        .unwrap_or("lacPhong");
    let spawn = state
        .maps
        .get(map)
        .map(|d| d["spawn"].clone())
        .unwrap_or(json!([26.5, 27.5]));
    ch["map"] = json!(map);
    ch["instance"] = json!("");
    ch["line"] = json!(1);
    ch["x"] = json!(m.back["x"]
        .as_f64()
        .filter(|x| x.is_finite())
        .unwrap_or(spawn[0].as_f64().unwrap_or(26.5)));
    ch["y"] = json!(m.back["y"]
        .as_f64()
        .filter(|y| y.is_finite())
        .unwrap_or(spawn[1].as_f64().unwrap_or(27.5)));
    mirror(ch, r, m);
    ch["svActivity"]["settled"] = json!(true);
    state.recalculate_character_stats(ch);
    ch["hp"] = ch["stats"]["maxHp"].clone();
    ch["mp"] = ch["stats"]["maxMp"].clone();
}
fn return_all(state: &AppState, db: &mut PersistentDb, r: &mut Run) {
    if r.returned {
        return;
    }
    r.returned = true;
    for (aid, m) in &r.members {
        if let Some(ch) = db
            .characters
            .get_mut(aid)
            .filter(|ch| ch["svActivity"]["id"] == r.id)
        {
            return_member(state, ch, r, m);
        }
    }
}
pub(crate) fn restore_character(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    now: i64,
) -> Result<bool> {
    let Some(ch) = db.characters.get(&aid).filter(|ch| {
        ch["svActivity"]["nativeVault"] == true && ch["svActivity"]["settled"] != true
    }) else {
        return Ok(false);
    };
    let inst = ch["svActivity"]["id"].as_str().unwrap_or("").to_owned();
    let mut b = load(db)?;
    if let Some(r) = b.runs.get_mut(&inst) {
        let Some(m) = r.members.get(&aid).cloned() else {
            return Err(anyhow!("Không thuộc lượt bí cảnh."));
        };
        if !r.returned && now >= r.ends && r.phase != "done" {
            terminal(r, "timeout", now - EXIT);
        }
        if r.returned || m.left || r.phase == "done" && now >= r.until {
            if m.left || r.returned {
                if let Some(ch) = db.characters.get_mut(&aid) {
                    return_member(state, ch, r, &m);
                }
            } else {
                return_all(state, db, r);
            }
        } else if let Some(ch) = db.characters.get_mut(&aid) {
            mirror(ch, r, &m);
            if m.dead && survival(r) {
                ch["hp"] = json!(0);
            }
        }
        save(db, &b)?;
        return Ok(true);
    }
    // An orphan must never enter legacy waves or remain trapped in a closed map.
    let ch = db.characters.get_mut(&aid).unwrap();
    let old = ch["svActivity"].clone();
    let back = old["back"].clone();
    ch["svActivity"]["settled"] = json!(true);
    let map = back["map"]
        .as_str()
        .filter(|id| state.maps.get(*id).is_some_and(|m| !m["vault"].is_object()))
        .unwrap_or("lacPhong");
    ch["map"] = json!(map);
    ch["instance"] = json!("");
    ch["line"] = json!(1);
    ch["x"] = back["x"].clone();
    ch["y"] = back["y"].clone();
    state.recalculate_character_stats(ch);
    ch["hp"] = ch["stats"]["maxHp"].clone();
    ch["mp"] = ch["stats"]["maxMp"].clone();
    Ok(true)
}

fn packet(r: &Run, aid: u64) -> Value {
    let m = r.members.get(&aid);
    let votes = r
        .members
        .values()
        .filter(|m| !m.left && !m.dead && m.vote == Some(true))
        .count();
    let voters = r.members.values().filter(|m| !m.left && !m.dead).count();
    let phase = match r.phase.as_str() {
        "battle" => {
            if tower(r) && r.floor % 5 == 0 || !tower(r) && r.step + 1 == stages(r) {
                "boss"
            } else {
                "wave"
            }
        }
        "done" => {
            if r.outcome == "cleared" {
                "won"
            } else {
                "lost"
            }
        }
        "rest" => "prep",
        _ => "prep",
    };
    let mut p = json!({"id":r.id,"vault":r.vault,"phase":phase,"step":if tower(r){r.floor}else{r.step as i64+1},
        "steps":if tower(r){0}else{stages(r)},"left":r.mobs.values().filter(|m|m.hp>0).count(),"startsAt":if r.phase=="rest"{r.until}else{r.started+PREP},"endsAt":if r.phase=="done"{r.until}else{r.ends},"members":r.members.values().filter(|m|!m.left).count(),
        "level":r.level,"diff":r.diff,"pillars":r.pillars,"toa":{"hp":r.escort_hp,"at":r.escort_at,"blocked":r.escort_blocked},"outcome":r.outcome});
    if survival(r) {
        p["survival"] = json!({"until":if matches!(r.phase.as_str(),"prep"|"rest"){r.until}else{0},"guardUntil":r.guard_until,"stage":choice_stage(r),
        "dead":m.is_some_and(|m|m.dead),"chose":m.and_then(|m|m.chose.clone()),"attack":m.map_or(0,|m|m.attack),"guard":m.map_or(0,|m|m.guard),
        "voting":r.voting,"votes":votes,"needed":voters/2+1,"vote":m.and_then(|m|m.vote),"outcome":r.outcome,
        "banked":m.map_or(0,|m|m.banked),"training":m.is_some_and(|m|m.training),"saving":false,
        "contribution":m.map_or(0,|m|m.contribution),"missed":m.map(|m|m.missed.clone()).unwrap_or(Value::Null)});
    }
    p
}
fn choice_stage(r: &Run) -> usize {
    if r.phase == "prep" {
        0
    } else if r.phase == "rest" {
        r.completed
    } else {
        r.step + 1
    }
}
fn free_sweep_used(ch: &Value, id: &str, now: i64) -> bool {
    ch["vaultSweep"]["day"] == day(now)
        && (ch["vaultSweep"]["free"] == true || ch["vaultSweep"]["free"][id] == true)
}
fn sweep_tuvi(level: i64, kills: i64) -> i64 {
    // maps.Ut: kills * (interpolated minutes/15) * (300 + 9*level).
    let points = [(0, 30.), (18, 43.), (27, 48.), (36, 62.), (45, 60.)];
    let mut minutes = points[0].1;
    for p in points.windows(2) {
        if level >= p[1].0 {
            minutes = p[1].1;
            continue;
        }
        if level > p[0].0 {
            minutes =
                p[0].1 + (p[1].1 - p[0].1) * (level - p[0].0) as f64 / (p[1].0 - p[0].0) as f64;
        }
        break;
    }
    (kills.max(0) as f64 * (minutes / 15.) * (300 + 9 * level.max(0)) as f64).round() as i64
}
fn info(state: &AppState, ch: &Value, now: i64) -> Value {
    let list:Vec<_>=catalog()["dungeons"].as_object().into_iter().flat_map(|m|m.iter())
        .filter(|(_,d)|d["guild"]!=true).map(|(id,d)| {
            let max=cap(state,ch,d,now);let free=if free_sweep_used(ch,id,now){0}else{1};
            json!({"id":id,"left":(max-used(ch,id,now)).max(0),"total":max,"done":ch["svActivityDone"][id]==true,
                "free":free,"sweep":if level(ch)>=d["minLevel"].as_i64().unwrap_or(0)+15 && d["survival"]!=true && d["tower"]!=true {1}else{0},
                "resume":active(ch,now)&&ch["svActivity"]["nativeVault"]==true&&ch["svActivity"]["vault"]==id.as_str(),"minLevel":d["minLevel"]})
        }).collect();
    json!({"list":list})
}

fn enter(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    data: &Value,
    now: i64,
) -> Result<()> {
    valid(state, db, room, sid, aid)?;
    let actor = db.characters.get(&aid).unwrap().clone();
    let requested = data["vault"].as_str().context("Chưa chọn bí cảnh.")?;
    let mut b = load(db)?;
    if let Some(r) = b
        .runs
        .get(&actor["svActivity"]["id"].as_str().unwrap_or("").to_string())
        .filter(|r| r.vault == requested && !r.returned && now < r.ends)
    {
        ensure!(
            r.members.get(&aid).is_some_and(|m| !m.left),
            "Đã rời lượt bí cảnh."
        );
        send_room_msg_to(room, aid, "vault", packet(r, aid));
        send_room_msg_to(
            room,
            aid,
            "travel",
            json!({"map":r.map,"instance":r.id,"line":1}),
        );
        return Ok(());
    }
    ensure!(!active(&actor, now), "Đang trong hoạt động khác.");
    let actor_p = valid(state, db, room, sid, aid)?;
    ensure!(
        actor_p.hp > 0 && actor_p.dead_at == 0,
        "Không thể mở bí cảnh khi tử trận."
    );
    ensure!(data["npc"].is_string(), "Hãy chọn Bí Cảnh Sứ.");
    near_gate(
        state,
        room,
        actor_p.x,
        actor_p.y,
        data["npc"].as_str().unwrap_or(""),
    )?;
    let spec = dungeon(requested, now)?;
    let diff = data["diff"].as_str().unwrap_or("normal");
    let (_, _, _, diff_min) = difficulty(diff)?;
    ensure!(
        actor["svParty"]["leader"]
            .as_u64()
            .is_none_or(|id| id == aid),
        "Chỉ đội trưởng được mở bí cảnh."
    );
    let mut group: Vec<u64> = actor["svParty"]["members"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_u64)
        .collect();
    if group.is_empty() {
        group.push(aid);
    }
    ensure!(group.contains(&aid), "Không thuộc tổ đội.");
    let mut unique = HashSet::new();
    ensure!(
        group.iter().all(|a| unique.insert(*a)),
        "Tổ đội có thành viên trùng."
    );
    // Only authenticated, alive nearby party members enter. Distant/offline
    // party members remain outside and do not lose an entry.
    group.retain(|member| {
        room.players.values().any(|p| {
            p.account_id == *member
                && p.hp > 0
                && p.dead_at == 0
                && !p.tx.is_closed()
                && state
                    .active_sessions
                    .get(member)
                    .is_some_and(|s| s.value() == &p.session_id)
                && (p.x - actor_p.x).hypot(p.y - actor_p.y) <= 12.
        })
    });
    ensure!(
        !group.is_empty() && group.len() <= spec["maxPlayers"].as_u64().unwrap_or(5) as usize,
        "Tổ đội quá đông."
    );
    ensure!(
        spec["survival"] != true || group.len() >= 2,
        "Phong Lô cần 2–5 đạo hữu đứng gần."
    );
    let map = spec["map"].as_str().context("Thiếu bản đồ bí cảnh.")?;
    let target = state.maps.get(map).context("Thiếu bản đồ bí cảnh.")?;
    let id = format!("wv{}", uuid::Uuid::new_v4().simple());
    let mut members = BTreeMap::new();
    let mut highest = 0;
    for member in &group {
        let ch = db
            .characters
            .get(member)
            .context("Không tìm thấy thành viên.")?;
        ensure!(
            crate::ws::character_matches_room(ch, room) && !active(ch, now),
            "Có thành viên đang bận hoặc khác bản đồ."
        );
        let lv = level(ch);
        highest = highest.max(lv);
        ensure!(
            lv >= spec["minLevel"].as_i64().unwrap_or(0).max(diff_min),
            "Có thành viên chưa đủ cấp."
        );
        let max = cap(state, ch, &spec, now);
        let training = max > 0 && used(ch, requested, now) >= max;
        ensure!(
            !training || spec["survival"] == true,
            "Có thành viên hết lượt hôm nay."
        );
        members.insert(
            *member,
            Member {
                back: json!({"map":ch["map"],"x":ch["x"],"y":ch["y"]}),
                training,
                dead: false,
                left: false,
                contribution: 0,
                last_credit: 0,
                attack: 0,
                guard: 0,
                chose: None,
                vote: None,
                banked: 0,
                missed: Value::Null,
                receipts: vec![],
            },
        );
    }
    let run_level = if spec["scale"].is_array() {
        highest.clamp(
            spec["scale"][0].as_i64().unwrap_or(0),
            spec["scale"][1].as_i64().unwrap_or(98),
        )
    } else {
        highest
    };
    let floor = if spec["tower"] == true {
        actor["tower"]["best"].as_i64().unwrap_or(0) + 1
    } else {
        1
    };
    let r = Run {
        id: id.clone(),
        vault: requested.into(),
        map: map.into(),
        spec: spec.clone(),
        diff: diff.into(),
        level: run_level,
        started: now,
        ends: now + spec["timeMs"].as_i64().unwrap_or(900_000),
        phase: "prep".into(),
        until: now + PREP,
        step: 0,
        completed: 0,
        floor,
        voting: false,
        outcome: String::new(),
        returned: false,
        last_tick: now,
        guard_until: 0,
        pillars: vec![],
        escort_at: 0.,
        escort_hp: 100.,
        escort_blocked: false,
        next_hazard: 0,
        hazard_at: 0,
        hazard_index: 0,
        members,
        mobs: BTreeMap::new(),
    };
    for (member, m) in &r.members {
        let ch = db.characters.get_mut(member).unwrap();
        if !m.training && spec["dailyRuns"].as_i64().unwrap_or(0) > 0 {
            use_run(ch, requested, now);
        }
        mirror(ch, &r, m);
        ch["map"] = json!(map);
        ch["instance"] = json!(id);
        ch["line"] = json!(1);
        ch["x"] = target["spawn"][0].clone();
        ch["y"] = target["spawn"][1].clone();
        state.recalculate_character_stats(ch);
        send_room_msg_to(room, *member, "me", ch.clone());
        send_room_msg_to(room, *member, "vault", packet(&r, *member));
        send_room_msg_to(
            room,
            *member,
            "travel",
            json!({"map":map,"instance":id,"line":1}),
        );
    }
    b.runs
        .retain(|_, old| !old.returned || old.until > now - 7 * DAY);
    b.runs.insert(id, r);
    save(db, &b)
}
fn send_room_msg_to(room: &MapRoom, aid: u64, kind: &str, value: Value) {
    for p in room.players.values().filter(|p| p.account_id == aid) {
        crate::ws::send_room_msg(&p.tx, kind, value.clone());
    }
}
fn choice(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    data: &Value,
    now: i64,
) -> Result<()> {
    let p = valid(state, db, room, sid, aid)?;
    ensure!(p.hp > 0 && p.dead_at == 0, "Đang quan chiến.");
    let mut b = load(db)?;
    let id = instance(room).context("Không ở trong bí cảnh.")?;
    let r = b
        .runs
        .get_mut(id)
        .context("Lượt bí cảnh không còn tồn tại.")?;
    ensure!(
        data["id"] == r.id && data["stage"].as_u64() == Some(choice_stage(r) as u64),
        "Lựa chọn của chặng cũ."
    );
    ensure!(
        survival(r) && matches!(r.phase.as_str(), "prep" | "rest") && now < r.until && now < r.ends,
        "Đã hết thời gian chọn."
    );
    let voting = r.voting;
    let m = r
        .members
        .get_mut(&aid)
        .filter(|m| !m.left && !m.dead)
        .context("Không thể lựa chọn.")?;
    if let Some(vote) = data["vote"].as_bool() {
        ensure!(voting, "Chặng này không bỏ phiếu.");
        ensure!(m.vote.is_none(), "Đã bỏ phiếu.");
        m.vote = Some(vote);
    } else {
        ensure!(m.chose.is_none(), "Đã chọn bùa chặng này.");
        match data["boon"].as_str().unwrap_or("") {
            "attack" => {
                ensure!(m.attack < 2, "Bùa Công đã đạt giới hạn.");
                m.attack += 1;
            }
            "guard" => {
                ensure!(m.guard < 2, "Bùa Hộ đã đạt giới hạn.");
                m.guard += 1;
            }
            "heal" => {
                let p = room.players.get_mut(sid).unwrap();
                p.hp = (p.hp + (p.max_hp as f64 * 0.2).round() as i64).min(p.max_hp);
            }
            _ => return Err(anyhow!("Bùa không hợp lệ.")),
        }
        m.chose = Some(data["boon"].as_str().unwrap().into());
        let ch = db.characters.get_mut(&aid).unwrap();
        mirror(ch, r, &r.members[&aid]);
        state.recalculate_character_stats(ch);
        let p = room.players.get_mut(sid).unwrap();
        ch["hp"] = json!(p.hp);
        ch["mp"] = json!(p.mp);
        crate::ws::send_room_msg(&p.tx, "me", ch.clone());
    }
    for aid in r.members.keys() {
        send_room_msg_to(room, *aid, "vault", packet(r, *aid));
    }
    save(db, &b)
}
fn leave(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    now: i64,
) -> Result<()> {
    valid(state, db, room, sid, aid)?;
    let mut b = load(db)?;
    let inst = db.characters[&aid]["svActivity"]["id"]
        .as_str()
        .unwrap_or("")
        .to_owned();
    let r = b
        .runs
        .get_mut(&inst)
        .context("Lượt bí cảnh không còn tồn tại.")?;
    ensure!(
        !r.returned && instance(room) == Some(r.id.as_str()) && room.map_id == r.map,
        "Không còn ở trong lượt bí cảnh."
    );
    let m = r
        .members
        .get_mut(&aid)
        .context("Không thuộc lượt bí cảnh.")?;
    ensure!(!m.left, "Đã rời bí cảnh.");
    m.left = true;
    let member = m.clone();
    let ch = db.characters.get_mut(&aid).unwrap();
    return_member(state, ch, r, &member);
    send_room_msg_to(room, aid, "me", ch.clone());
    send_room_msg_to(room, aid, "vault", packet(r, aid));
    send_room_msg_to(
        room,
        aid,
        "travel",
        json!({"map":ch["map"],"instance":"","line":1}),
    );
    if r.members.values().all(|m| m.left || m.dead) {
        terminal(r, "withdraw", now);
    }
    save(db, &b)
}
fn sweep(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    data: &Value,
    now: i64,
) -> Result<()> {
    let p = valid(state, db, room, sid, aid)?;
    ensure!(
        p.hp > 0 && p.dead_at == 0,
        "Không thể càn quét khi tử trận."
    );
    near_gate(state, room, p.x, p.y, data["npc"].as_str().unwrap_or(""))?;
    let id = data["vault"].as_str().context("Chưa chọn bí cảnh.")?;
    let spec = dungeon(id, now)?;
    ensure!(
        spec["survival"] != true && spec["tower"] != true,
        "Bí cảnh này không càn quét."
    );
    let ch = db.characters.get_mut(&aid).unwrap();
    ensure!(!active(ch, now), "Đang trong hoạt động khác.");
    ensure!(
        level(ch) >= spec["minLevel"].as_i64().unwrap_or(0) + 15
            && ch["svActivityDone"][id] == true,
        "Cần từng vượt và cao hơn 15 cấp."
    );
    let max = cap(state, ch, &spec, now);
    let n = data["n"].as_i64().unwrap_or(1);
    ensure!(
        (1..=100).contains(&n) && used(ch, id, now).saturating_add(n) <= max,
        "Không đủ lượt càn quét."
    );
    let pay = data["pay"].as_str().unwrap_or("free");
    ensure!(
        ["free", "khoa", "ngoc"].contains(&pay),
        "Phương thức thanh toán không hợp lệ."
    );
    let half = pay == "free";
    let kills = spec["kills"].as_i64().unwrap_or(150);
    if half {
        ensure!(
            !free_sweep_used(ch, id, now),
            "Đã dùng lượt càn quét miễn phí hôm nay."
        );
    } else {
        let price = n * ((15. * kills as f64 / 150.).round() as i64);
        let balance = ch["wallet"][pay].as_i64().unwrap_or(0);
        ensure!(price >= 0 && balance >= price, "Không đủ tiên ngọc.");
        ch["wallet"][pay] = json!(balance - price);
    }
    let mut base = spec["reward"].as_array().unwrap().clone();
    if !base.is_empty() {
        base.push(json!({"id":"onKiemThach","qty":1}));
    }
    let items: Vec<_> = base
        .iter()
        .filter_map(|i| {
            let qty =
                (i["qty"].as_i64().unwrap_or(0) as f64 * n as f64 * if half { 0.5 } else { 1. })
                    .floor() as i64;
            (qty > 0).then(|| json!({"id":i["id"],"qty":qty,"bound":true}))
        })
        .collect();
    let receipt = format!("vault:sweep:{aid}:{}:{}", day(now), used(ch, id, now));
    for _ in 0..n {
        use_run(ch, id, now);
    }
    if half {
        if ch["vaultSweep"]["day"] != day(now) {
            ch["vaultSweep"] = json!({"day":day(now),"free":{}});
        }
        object(&mut ch["vaultSweep"]["free"]);
        ch["vaultSweep"]["free"][id] = json!(true);
    }
    mail(ch, &receipt, items, now, "Càn quét bí cảnh")?;
    let run_level = spec["scale"][1]
        .as_i64()
        .unwrap_or(level(ch))
        .min(level(ch));
    let tuvi = (n as f64 * sweep_tuvi(run_level, kills) as f64 * if half { 0.5 } else { 1. })
        .floor() as i64;
    if let Some(m) = ch["mail"]
        .as_array_mut()
        .and_then(|ms| ms.iter_mut().find(|m| m["id"] == receipt))
    {
        m["tuVi"] = json!(tuvi);
    }
    send_room_msg_to(room, aid, "me", ch.clone());
    send_room_msg_to(room, aid, "wallet", ch["wallet"].clone());
    send_room_msg_to(room, aid, "vaults", info(state, ch, now));
    Ok(())
}
pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    let supported = matches!(
        cmd,
        "vaultInfo" | "vaultEnter" | "vaultLeave" | "vaultSweep" | "vaultChoice"
    );
    if !supported && cmd != "activityLeave" {
        return false;
    }
    if cmd == "vaultLeave"
        && state
            .db
            .read()
            .await
            .characters
            .get(&aid)
            .is_some_and(|ch| {
                ch["svActivity"]["kind"] == "gboss" && ch["svActivity"]["nativeVault"] != true
            })
    {
        return false;
    }
    if cmd == "activityLeave"
        && !state
            .db
            .read()
            .await
            .characters
            .get(&aid)
            .is_some_and(|ch| {
                ch["svActivity"]["nativeVault"] == true && ch["svActivity"]["settled"] != true
            })
    {
        return false;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let mut room = room_arc.write().await;
    let result = crate::ws::commit_room_change(state, &mut room, |db, room| {
        valid(state, db, room, sid, aid)?;
        match cmd {
            "vaultInfo" => {
                send_room_msg_to(room, aid, "vaults", info(state, &db.characters[&aid], now));
                Ok(())
            }
            "vaultEnter" => enter(state, db, room, sid, aid, data, now),
            "vaultChoice" => choice(state, db, room, sid, aid, data, now),
            "vaultSweep" => sweep(state, db, room, sid, aid, data, now),
            _ => leave(state, db, room, sid, aid, now),
        }
    })
    .await;
    if let Err(e) = result {
        crate::ws::reject_action(tx, &e.to_string());
    }
    true
}

fn path_points(state: &AppState, r: &Run) -> Vec<(f64, f64)> {
    state
        .maps
        .get(&r.map)
        .and_then(|m| m["vault"]["path"].as_array())
        .into_iter()
        .flatten()
        .filter_map(|p| p[0].as_f64().zip(p[1].as_f64()))
        .collect()
}
fn path_length(path: &[(f64, f64)]) -> f64 {
    path.windows(2)
        .map(|p| (p[1].0 - p[0].0).hypot(p[1].1 - p[0].1))
        .sum()
}
fn path_at(path: &[(f64, f64)], mut dist: f64) -> (f64, f64) {
    for p in path.windows(2) {
        let len = (p[1].0 - p[0].0).hypot(p[1].1 - p[0].1);
        if dist <= len {
            let t = if len > 0. { dist / len } else { 0. };
            return (
                p[0].0 + (p[1].0 - p[0].0) * t,
                p[0].1 + (p[1].1 - p[0].1) * t,
            );
        }
        dist -= len;
    }
    path.last().copied().unwrap_or((0., 0.))
}
fn stage_hazards(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    r: &mut Run,
    now: i64,
) -> Result<bool> {
    let dt = (now - r.last_tick).clamp(0, 2_000) as f64 / 1000.;
    let map = state.maps.get(&r.map).context("Thiếu bản đồ bí cảnh.")?;
    match wave_kind(r) {
        "guard" => {
            let positions = map["vault"]["pillars"]
                .as_array()
                .context("Thiếu vị trí trận ấn.")?;
            for (i, hp) in r.pillars.iter_mut().enumerate() {
                if *hp <= 0. {
                    continue;
                }
                let x = positions[i][0].as_f64().unwrap_or(0.);
                let y = positions[i][1].as_f64().unwrap_or(0.);
                let count = room
                    .monsters
                    .values()
                    .filter(|m| {
                        r.mobs.get(&m.id).is_some_and(|s| s.hp > 0)
                            && (m.x - x).hypot(m.y - y) <= 3.5
                    })
                    .count();
                *hp = (*hp - count as f64 * 0.4 * dt).max(0.);
            }
            if r.pillars.iter().all(|hp| *hp <= 0.) {
                terminal(r, "wipe", now);
                return Ok(false);
            }
            return Ok(now >= r.guard_until);
        }
        "escort" => {
            let path = path_points(state, r);
            let length = path_length(&path);
            ensure!(length > 0., "Thiếu đường hộ tống.");
            let (x, y) = path_at(&path, length * r.escort_at / 100.);
            let attackers = room
                .monsters
                .values()
                .filter(|m| {
                    r.mobs.get(&m.id).is_some_and(|s| s.hp > 0) && (m.x - x).hypot(m.y - y) <= 3.5
                })
                .count();
            let ally = room.players.values().any(|p| {
                r.members
                    .get(&p.account_id)
                    .is_some_and(|m| !m.left && !m.dead)
                    && p.hp > 0
                    && (p.x - x).hypot(p.y - y) <= 5.
            });
            r.escort_blocked = attackers > 0 || !ally;
            r.escort_hp = (r.escort_hp - attackers as f64 * 0.4 * dt).max(0.);
            if r.escort_hp <= 0. {
                terminal(r, "wipe", now);
                return Ok(false);
            }
            let target = if r.step == 0 {
                let stop = map["vault"]["stop"].as_u64().unwrap_or(5) as usize;
                let len = path_length(&path[..path.len().min(stop + 1)]);
                (100. * len / length).min(100.)
            } else {
                100.
            };
            if !r.escort_blocked {
                r.escort_at = (r.escort_at + 1.2 * dt / length * 100.).min(target);
            }
            return Ok(r.escort_at >= target && r.mobs.values().all(|m| m.hp == 0));
        }
        "collapse" => {
            let floors = map["vault"]["floor"].as_array().context("Thiếu sàn nứt.")?;
            if r.hazard_at == 0 && now >= r.next_hazard && !floors.is_empty() {
                r.hazard_index = (r.hazard_index + 1) % floors.len();
                r.hazard_at = now + 2_500;
                let p = &floors[r.hazard_index];
                crate::ws::broadcast_room_packet(
                    room,
                    &json!({"_op":"msg","type":"fx","data":[{"k":"tele","from":format!("vaultFloor:{}",r.id),"x":p[0],"y":p[1],"dir":0,"ms":2500,"shape":{"kind":"circle","radius":3.5},"el":"tho"}]}),
                );
            }
            if r.hazard_at > 0 && now >= r.hazard_at {
                let p = &floors[r.hazard_index];
                let x = p[0].as_f64().unwrap_or(0.);
                let y = p[1].as_f64().unwrap_or(0.);
                for player in room.players.values_mut().filter(|p| {
                    p.hp > 0
                        && r.members
                            .get(&p.account_id)
                            .is_some_and(|m| !m.left && !m.dead)
                }) {
                    if (player.x - x).hypot(player.y - y) <= 3.5 {
                        player.hp = (player.hp - (player.max_hp as f64 * 0.5).ceil() as i64).max(0);
                        if player.hp == 0 {
                            player.action = "dead".into();
                            player.dead_at = now;
                            player.auto_combat = false;
                        }
                        if let Some(ch) = db.characters.get_mut(&player.account_id) {
                            ch["hp"] = json!(player.hp);
                        }
                        crate::ws::send_room_msg(
                            &player.tx,
                            "me",
                            db.characters[&player.account_id].clone(),
                        );
                    }
                }
                r.hazard_at = 0;
                r.next_hazard = now + 4_000;
            }
        }
        _ => {}
    }
    Ok(r.mobs.values().all(|m| m.hp == 0))
}
fn update_run(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    r: &mut Run,
    now: i64,
) -> Result<()> {
    if r.returned {
        return Ok(());
    }
    let mut any_present = false;
    let mut alive = false;
    let is_survival = survival(r);
    for p in room.players.values_mut() {
        let Some(m) = r.members.get_mut(&p.account_id).filter(|m| !m.left) else {
            continue;
        };
        if !db
            .characters
            .get(&p.account_id)
            .is_some_and(|ch| ch["map"] == r.map && ch["instance"] == r.id)
        {
            continue;
        }
        if !state
            .active_sessions
            .get(&p.account_id)
            .is_some_and(|s| s.value() == &p.session_id)
        {
            continue;
        }
        any_present = true;
        if is_survival && (p.hp <= 0 || p.dead_at != 0) {
            m.dead = true;
        }
        if is_survival && m.dead {
            p.hp = 0;
            p.action = "dead".into();
            p.auto_combat = false;
            p.target_id = None;
            if p.dead_at == 0 {
                p.dead_at = now;
            }
        }
        if p.hp > 0 && p.dead_at == 0 && !m.dead && !p.tx.is_closed() {
            alive = true;
        }
    }
    if r.phase != "done" {
        if now >= r.ends {
            terminal(r, "timeout", now);
        } else if any_present && !alive {
            terminal(r, "wipe", now);
        }
    }
    if r.phase == "battle" {
        capture(state, r, room)?;
        let cleared = stage_hazards(state, db, room, r, now)?;
        if is_survival {
            for p in room
                .players
                .values()
                .filter(|p| p.hp <= 0 || p.dead_at != 0)
            {
                if let Some(m) = r.members.get_mut(&p.account_id) {
                    m.dead = true;
                }
            }
            if any_present
                && !room.players.values().any(|p| {
                    p.hp > 0
                        && p.dead_at == 0
                        && r.members
                            .get(&p.account_id)
                            .is_some_and(|m| !m.dead && !m.left)
                })
            {
                terminal(r, "wipe", now);
            }
        }
        if r.phase == "battle" && cleared {
            if tower(r) {
                tower_reward(state, db, r, now)?;
                r.completed = r.floor as usize;
                r.floor += 1;
                r.phase = "rest".into();
                r.until = now + EXIT;
                r.mobs.clear();
            } else {
                r.completed = r.step + 1;
                if survival(r) && [2, 4, 5].contains(&r.completed) {
                    bank(state, db, r, r.completed, now)?;
                }
                if r.completed >= stages(r) {
                    reward_clear(state, db, r, now)?;
                    terminal(r, "cleared", now);
                } else {
                    r.phase = "rest".into();
                    r.until = now + if survival(r) { REST } else { EXIT };
                    r.voting = survival(r) && [2, 4].contains(&r.completed);
                    r.mobs.clear();
                    for m in r.members.values_mut() {
                        m.chose = None;
                        m.vote = None;
                    }
                }
            }
        }
    }
    if matches!(r.phase.as_str(), "prep" | "rest") && now >= r.until {
        let voters: Vec<_> = r.members.values().filter(|m| !m.left && !m.dead).collect();
        if r.voting && voters.iter().filter(|m| m.vote == Some(true)).count() < voters.len() / 2 + 1
        {
            terminal(r, "withdraw", now);
        } else {
            if r.phase == "rest" && !tower(r) {
                r.step += 1;
            }
            start_stage(state, r, now)?;
        }
    }
    if r.phase == "done" && now >= r.until {
        return_all(state, db, r);
    }
    for (aid, m) in &r.members {
        if let Some(ch) = db
            .characters
            .get_mut(aid)
            .filter(|ch| ch["svActivity"]["id"] == r.id)
        {
            if !m.left && !r.returned {
                mirror(ch, r, m);
                if m.dead && is_survival {
                    ch["hp"] = json!(0);
                }
            }
        }
    }
    r.last_tick = now;
    Ok(())
}
fn project_room(state: &AppState, db: &PersistentDb, room: &mut MapRoom, r: &Run, now: i64) {
    let old: HashSet<_> = room.monsters.keys().cloned().collect();
    room.monsters
        .retain(|id, _| r.phase == "battle" && r.mobs.get(id).is_some_and(|m| m.hp > 0));
    let mut added = serde_json::Map::new();
    for m in r.mobs.values().filter(|m| m.hp > 0 && r.phase == "battle") {
        if let Some(p) = room.monsters.get_mut(&m.id) {
            p.hp = m.hp;
            p.max_hp = m.max_hp;
        } else {
            let monster = project(state, m, now);
            added.insert(m.id.clone(), crate::ws::serialize_monster(&monster));
            room.monsters.insert(m.id.clone(), monster);
        }
    }
    let removed: Vec<_> = old
        .into_iter()
        .filter(|id| !room.monsters.contains_key(id))
        .collect();
    let players: serde_json::Map<String, Value> = room
        .players
        .iter()
        .filter(|(_, p)| r.members.contains_key(&p.account_id))
        .map(|(sid, p)| (sid.clone(), crate::ws::serialize_player_entity(p)))
        .collect();
    if !added.is_empty() || !removed.is_empty() || !players.is_empty() {
        crate::ws::broadcast_room_packet(
            room,
            &json!({"_op":"patch","monsters":added,"removedMonsters":removed,"players":players}),
        );
    }
    if r.phase != "battle" {
        room.skill_pulses.clear();
    }
    for aid in r.members.keys() {
        send_room_msg_to(room, *aid, "vault", packet(r, *aid));
        if r.returned {
            if let Some(ch) = db.characters.get(aid) {
                send_room_msg_to(room, *aid, "me", ch.clone());
                send_room_msg_to(
                    room,
                    *aid,
                    "vaultResult",
                    json!({"id":r.vault,"win":r.outcome=="cleared","outcome":r.outcome,"reason":r.outcome,"banked":r.members[aid].banked}),
                );
                send_room_msg_to(
                    room,
                    *aid,
                    "travel",
                    json!({"map":ch["map"],"instance":ch["instance"],"line":1}),
                );
            }
        }
    }
    room.zones.insert(
        "vault:stage".into(),
        json!({"id":r.id,"step":r.step,"phase":r.phase,"saved":now}),
    );
}
pub(crate) async fn tick(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) -> bool {
    let mut room = room_arc.write().await;
    let Some(inst) = instance(&room)
        .filter(|i| i.starts_with("wv"))
        .map(str::to_owned)
    else {
        return false;
    };
    if room
        .zones
        .get("vault:stage")
        .and_then(|v| v["saved"].as_i64())
        .is_some_and(|last| now - last < 1000)
    {
        return true;
    }
    let outcome = crate::ws::commit_room_change(state, &mut room, |db, room| {
        let mut b = load(db)?;
        if let Some(r) = b.runs.get_mut(&inst) {
            ensure!(r.map == room.map_id, "Bản đồ bí cảnh không khớp.");
            update_run(state, db, room, r, now)?;
            project_room(state, db, room, r, now);
            save(db, &b)?;
        } else {
            room.monsters.clear();
            room.skill_pulses.clear();
            let aids: Vec<_> = room.players.values().map(|p| p.account_id).collect();
            for aid in aids {
                restore_character(state, db, aid, now)?;
                if let Some(ch) = db.characters.get(&aid) {
                    send_room_msg_to(
                        room,
                        aid,
                        "travel",
                        json!({"map":ch["map"],"instance":ch["instance"],"line":1}),
                    );
                }
            }
        }
        Ok(())
    })
    .await;
    if let Err(e) = outcome {
        tracing::warn!("ordinary vault tick {inst}: {e}");
    }
    true
}

#[cfg(test)]
#[path = "vault_tests.rs"]
mod tests;
