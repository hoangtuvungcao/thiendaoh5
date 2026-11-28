//! Public-map Tông Vận carts. All event state is committed with the character
//! transaction; native monsters are projections of this durable ledger.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use anyhow::{anyhow, ensure, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::sync::{Arc, OnceLock};
use tokio::sync::{mpsc, RwLock};

const KEY: &str = "guild:tong-van:v1";
const DAY: i64 = 86_400_000;
const OFFSET: i64 = 25_200_000;
const RALLY: i64 = 300_000;
const LATE: i64 = 1_200_000;
const RUN: i64 = 1_500_000;
const OBSERVE: i64 = 5_000;
const PREFIX: &str = "tongVan:";
const CARTS: [&str; 3] = ["tieuXaThanhMoc", "tieuXaBichNgoc", "tieuXaKimLan"];

#[derive(Clone, Serialize, Deserialize, Debug)]
struct Route {
    pts: Vec<[f64; 2]>,
    cum: Vec<f64>,
    stations: Vec<f64>,
    len: f64,
}
#[derive(Clone, Default, Serialize, Deserialize)]
struct Member {
    distance: f64,
    sid: String,
    seen: i64,
    eligible: bool,
    result: Value,
}
#[derive(Clone, Serialize, Deserialize)]
struct Bag {
    id: String,
    x: f64,
    y: f64,
    expires: i64,
    claimed: Option<u64>,
}
#[derive(Clone, Default, Serialize, Deserialize)]
struct DamageWindow {
    second: i64,
    actors: HashMap<u64, i64>,
}
#[derive(Clone, Serialize, Deserialize)]
struct Run {
    id: String,
    #[serde(default)]
    reward_salt: String,
    guild: String,
    name: String,
    opener: u64,
    map: String,
    tier: usize,
    day: i64,
    opened: i64,
    departed: i64,
    last_tick: i64,
    phase: String,
    distance: f64,
    station: usize,
    stop_until: i64,
    hp: i64,
    max_hp: i64,
    fee: i64,
    refunded: bool,
    route: Route,
    members: BTreeMap<u64, Member>,
    marks: Vec<u8>,
    bags: Vec<Bag>,
    damage: DamageWindow,
    outcome: String,
    finished: i64,
    lots: Vec<i64>,
    #[serde(default)]
    have: usize,
}
#[derive(Clone, Default, Serialize, Deserialize)]
struct Book {
    runs: BTreeMap<String, Run>,
    departed: HashSet<String>,
    chests: HashSet<String>,
    bag_counts: HashMap<String, u8>,
    network_counts: HashMap<String, u8>,
    #[serde(default)]
    kills: HashMap<String, i64>,
}

fn load(db: &PersistentDb) -> Result<Book> {
    let book: Book = db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| serde_json::from_value(v.clone()).map_err(|_| anyhow!("Sổ Tông Vận không hợp lệ.")),
    )?;
    ensure!(
        book.runs.values().all(|r| (1..=3).contains(&r.tier)
            && r.id.starts_with(PREFIX)
            && r.max_hp > 0
            && (0..=r.max_hp).contains(&r.hp)
            && r.route.len.is_finite()
            && r.route.len > 0.
            && r.route.pts.len() >= 2
            && r.route.pts.len() == r.route.cum.len()
            && r.route.pts.iter().flatten().all(|v| v.is_finite())
            && r.route.cum.iter().all(|v| v.is_finite())
            && r.route.cum.windows(2).all(|w| w[0] <= w[1])
            && r.route.stations.len() == 3
            && r.route
                .stations
                .iter()
                .all(|d| d.is_finite() && *d >= 0. && *d <= r.route.len)
            && r.distance.is_finite()
            && (0. ..=r.route.len).contains(&r.distance)
            && r.members.values().all(|m| m.distance.is_finite()
                && m.distance >= 0.
                && m.distance <= r.route.len + 1e-5)),
        "Sổ Tông Vận không hợp lệ."
    );
    Ok(book)
}
fn save(db: &mut PersistentDb, book: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(book)?);
    Ok(())
}
fn day(now: i64) -> i64 {
    (now + OFFSET).div_euclid(DAY)
}
fn active(run: &Run, now: i64) -> bool {
    run.finished == 0 && now >= run.opened && now < run.opened.saturating_add(RUN)
}
fn position(route: &Route, distance: f64) -> (f64, f64) {
    let d = distance.clamp(0., route.len);
    let i = route
        .cum
        .iter()
        .position(|v| *v >= d)
        .unwrap_or(route.cum.len() - 1)
        .max(1);
    let start = route.pts[i - 1];
    let end = route.pts[i];
    let ratio = (d - route.cum[i - 1]) / (route.cum[i] - route.cum[i - 1]).max(f64::EPSILON);
    (
        start[0] + (end[0] - start[0]) * ratio,
        start[1] + (end[1] - start[1]) * ratio,
    )
}
fn ratio(run: &Run) -> f64 {
    run.hp.max(0) as f64 / run.max_hp.max(1) as f64
}
fn route(map: &str) -> Option<Route> {
    static ROUTES: OnceLock<Value> = OnceLock::new();
    let data = ROUTES.get_or_init(|| {
        serde_json::from_str(include_str!("tong_van_routes.json")).expect("verified TongVan routes")
    });
    serde_json::from_value(data["routes"][map].clone()).ok()
}
fn public_room(room: &MapRoom) -> bool {
    room.line == 1 && room.room_id == format!("room_{}_1", room.map_id)
}
fn canonical(state: &AppState, room: &MapRoom, aid: u64) -> bool {
    room.players.iter().any(|(sid, p)| {
        p.account_id == aid
            && p.session_id == *sid
            && !p.tx.is_closed()
            && p.hp > 0
            && p.dead_at == 0
            && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation")
            && state
                .active_sessions
                .get(&aid)
                .is_some_and(|s| s.value() == sid)
    })
}
pub(crate) fn is_cart(kind: &str) -> bool {
    CARTS.contains(&kind)
}

/// `None` delegates ordinary monsters. A cart without a valid durable run is
/// always protected, including fabricated IDs and carts left after expiry.
pub(crate) fn allow_monster_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    mid: &str,
    now: i64,
) -> Option<bool> {
    let monster = room.monsters.get(mid)?;
    if !is_cart(&monster.kind) {
        return None;
    }
    let allowed = public_room(room)
        && canonical(state, room, aid)
        && load(db).ok().is_some_and(|book| {
            book.runs.values().any(|r| {
                r.id == mid
                    && r.map == room.map_id
                    && active(r, now)
                    && r.phase == "go"
                    && r.hp > 0
                    && db.characters.get(&aid).is_some_and(|ch| {
                        ch["guild"].as_str() != Some(&r.guild)
                            && ch["map"] == r.map
                            && ch["instance"].as_str().unwrap_or("").is_empty()
                            && crate::ws::character_matches_room(ch, room)
                            && super::inventory_smith::character_level(ch) >= 12
                    })
            })
        });
    Some(allowed)
}

/// The native resolver calls this inside its existing committed damage
/// transaction. Local normalization is an explicit four HP/account/second cap;
/// public assets expose maxDps=4 but do not expose a server conversion formula.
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
    if !is_cart(&monster.kind) {
        return Ok(None);
    }
    let mut book = load(db)?;
    let Some(run) = book.runs.get_mut(&monster.id) else {
        return Ok(Some(0));
    };
    let allowed = instance.is_empty()
        && run.map == map
        && active(run, now)
        && run.phase == "go"
        && run.hp > 0
        && proposed > 0
        && state.active_sessions.contains_key(&aid)
        && db.characters.get(&aid).is_some_and(|ch| {
            ch["guild"].as_str() != Some(&run.guild)
                && ch["map"] == map
                && ch["instance"].as_str().unwrap_or("").is_empty()
                && ch["hp"].as_i64().unwrap_or(0) > 0
                && ch["line"].as_u64().unwrap_or(1) == 1
                && free(ch)
                && super::inventory_smith::character_level(ch) >= 12
        });
    if !allowed {
        return Ok(Some(0));
    }
    let second = now.div_euclid(1000);
    if run.damage.second != second {
        run.damage = DamageWindow {
            second,
            actors: HashMap::new(),
        };
    }
    if !run.damage.actors.contains_key(&aid) && run.damage.actors.len() >= 50 {
        return Ok(Some(0));
    }
    let used = run.damage.actors.entry(aid).or_default();
    let actual = proposed.min((4 - *used).max(0)).min(run.hp.max(0));
    *used += actual;
    let previous = ratio(run);
    run.hp -= actual;
    let current = ratio(run);
    for mark in [80_u8, 60, 40] {
        if previous > mark as f64 / 100.
            && current <= mark as f64 / 100.
            && !run.marks.contains(&mark)
        {
            run.marks.push(mark);
            let (x, y) = position(&run.route, run.distance);
            for n in 0..3 {
                run.bags.push(Bag {
                    id: format!("{}:bao:{mark}:{n}", run.id),
                    x: x + (n as f64 - 1.) * 0.7,
                    y: y + 0.5,
                    expires: now + 60_000,
                    claimed: None,
                });
            }
        }
    }
    monster.hp = run.hp;
    monster.max_hp = run.max_hp;
    if monster.hp == 0 {
        monster.respawn_at = i64::MAX;
        monster.respawn_ms = -1;
    }
    save(db, &book)?;
    Ok(Some(actual))
}

#[derive(Clone)]
struct Presence {
    aid: u64,
    sid: String,
    x: f64,
    y: f64,
    alive: bool,
}
fn presence(state: &AppState, room: &MapRoom) -> Vec<Presence> {
    room.players
        .iter()
        .filter(|(sid, p)| {
            !p.tx.is_closed()
                && p.session_id == **sid
                && state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|s| s.value() == *sid)
        })
        .map(|(sid, p)| Presence {
            aid: p.account_id,
            sid: sid.clone(),
            x: p.x,
            y: p.y,
            alive: p.hp > 0
                && p.dead_at == 0
                && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation"),
        })
        .collect()
}
fn boss_level(map: &str) -> i64 {
    match map {
        "huyetTrach" => 17,
        "coMo" => 18,
        "cuuU" => 26,
        "bangCung" => 35,
        "loiKiep" => 44,
        "phiThang" => 53,
        "honDon" => 62,
        "coThanh" => 71,
        "kiepHoa" => 80,
        "thienHa" => 89,
        "nguyetTam" => 98,
        _ => -99,
    }
}
fn minimum_level(map: &str) -> i64 {
    match map {
        "huyetTrach" => 12,
        "coMo" => 12,
        "cuuU" => 18,
        "bangCung" => 27,
        "loiKiep" => 36,
        "phiThang" => 45,
        "honDon" => 54,
        "coThanh" => 63,
        "kiepHoa" => 72,
        "thienHa" => 81,
        "nguyetTam" => 90,
        _ => i64::MAX,
    }
}
fn reward_level_eligible(db: &PersistentDb, run: &Run, aid: u64) -> bool {
    db.characters.get(&aid).is_some_and(|ch| {
        let lv = super::inventory_smith::character_level(ch);
        lv >= minimum_level(&run.map) && lv <= boss_level(&run.map) + 8
    })
}
fn member<'a>(db: &'a PersistentDb, guild: &str, aid: u64) -> Option<&'a Value> {
    if db.characters.get(&aid)?["guild"] != guild {
        return None;
    }
    db.guilds.iter().find(|g| g["id"] == guild)?["members"]
        .as_array()?
        .iter()
        .find(|m| m["aid"].as_u64() == Some(aid))
}
fn eligible(db: &PersistentDb, run: &Run, p: &Presence) -> bool {
    let Some(ch) = db.characters.get(&p.aid) else {
        return false;
    };
    let lv = super::inventory_smith::character_level(ch);
    p.alive
        && ch["map"] == run.map
        && ch["instance"].as_str().unwrap_or("").is_empty()
        && ch["line"].as_u64().unwrap_or(1) == 1
        && lv >= minimum_level(&run.map)
        && lv <= boss_level(&run.map) + 8
        && member(db, &run.guild, p.aid).is_some()
}
fn aged(db: &PersistentDb, run: &Run, aid: u64) -> bool {
    member(db, &run.guild, aid).is_some_and(|m| {
        m["since"]
            .as_i64()
            .is_some_and(|since| since >= 0 && since <= run.opened.saturating_sub(DAY))
    })
}
fn near(db: &PersistentDb, run: &Run, people: &[Presence]) -> Vec<Presence> {
    in_radius(db, run, people, 8.)
}
fn in_radius(db: &PersistentDb, run: &Run, people: &[Presence], radius: f64) -> Vec<Presence> {
    let (x, y) = position(&run.route, run.distance);
    let mut selected: Vec<_> = people
        .iter()
        .filter(|p| eligible(db, run, p) && (p.x - x).hypot(p.y - y) <= radius)
        .cloned()
        .collect();
    selected.sort_by_key(|p| p.aid);
    selected.truncate(50);
    selected
}
fn add(value: &mut Value, key: &str, n: i64) -> Result<()> {
    let old = value[key].as_i64().unwrap_or(0);
    value[key] = json!(old
        .checked_add(n)
        .filter(|n| (0..=9_007_199_254_740_991).contains(n))
        .ok_or_else(|| anyhow!("Số dư Tông Vận đã đầy."))?);
    Ok(())
}
fn tier(t: usize) -> (i64, usize, i64, i64, i64, i64, i64) {
    match t {
        1 => (2, 3, 1200, 120, 220, 6, 40),
        2 => (4, 6, 1800, 180, 300, 9, 60),
        _ => (6, 10, 2400, 240, 380, 12, 80),
    }
}
fn guild_level(exp: i64) -> i64 {
    [
        0, 2000, 6000, 14000, 30000, 60000, 110000, 190000, 320000, 520000,
    ]
    .iter()
    .rposition(|n| exp >= *n)
    .unwrap_or(0) as i64
        + 1
}
fn free(ch: &Value) -> bool {
    let no_trial = match &ch["trial"] {
        Value::Null | Value::Bool(false) => true,
        Value::Number(n) => n.as_f64() == Some(0.),
        Value::String(s) => s.is_empty(),
        _ => false,
    };
    no_trial
        && ch["_sectTrial"].is_null()
        && ch["hp"].as_f64().is_none_or(|n| n > 0.)
        && !matches!(
            ch["action"].as_str(),
            Some("dead" | "breakthrough" | "tribulation")
        )
}
fn open(state: &AppState, db: &mut PersistentDb, aid: u64, data: &Value, now: i64) -> Result<Run> {
    let mut book = load(db)?;
    let ch = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    ensure!(free(ch), "Đang bận hoặc tử trận, chưa thể mở tiêu xa.");
    ensure!(
        !db.accounts.values().any(|a| a.id == aid && a.banned),
        "Tài khoản đang bị khóa."
    );
    let guild = ch["guild"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Cần gia nhập tông môn."))?
        .to_owned();
    let row =
        member(db, &guild, aid).ok_or_else(|| anyhow!("Không còn trong danh sách tông môn."))?;
    ensure!(
        row["rank"].as_i64().unwrap_or(9) <= 1,
        "Chỉ tông chủ hoặc phó tông chủ được mở tiêu xa."
    );
    let t = data["tier"]
        .as_u64()
        .filter(|t| (1..=3).contains(t))
        .ok_or_else(|| anyhow!("Bậc tiêu xa không hợp lệ."))? as usize;
    let map = data["map"]
        .as_str()
        .ok_or_else(|| anyhow!("Thiếu bản đồ hộ tống."))?;
    let route = route(map).ok_or_else(|| anyhow!("Bản đồ không hỗ trợ Tông Vận."))?;
    ensure!(state.maps.contains_key(map), "Bản đồ không tồn tại.");
    let lv = super::inventory_smith::character_level(ch);
    ensure!(
        lv >= minimum_level(map) && lv <= boss_level(map) + 8,
        "Cấp nhân vật không phù hợp bản đồ hộ tống."
    );
    let g = db
        .guilds
        .iter()
        .find(|g| g["id"] == guild)
        .ok_or_else(|| anyhow!("Tông môn không còn tồn tại."))?;
    ensure!(
        guild_level(g["exp"].as_i64().unwrap_or(0)) >= tier(t).0,
        "Cấp tông môn chưa đủ mở bậc tiêu xa."
    );
    let minute = (now + OFFSET).rem_euclid(DAY) / 60_000;
    ensure!(
        (1170..1200).contains(&minute),
        "Tông Vận mở từ 19:30 đến 20:00."
    );
    ensure!(
        !schedule_conflict(now),
        "Thời gian hộ tống trùng hoạt động tông môn."
    );
    ensure!(
        !book.departed.contains(&format!("{}:{guild}", day(now))),
        "Tông môn đã xuất phát Tông Vận hôm nay."
    );
    ensure!(
        !book
            .runs
            .values()
            .any(|r| r.finished == 0 && (r.guild == guild || r.map == map)),
        "Tông môn hoặc bản đồ đã có tiêu xa."
    );
    let fee = super::inventory_smith::hourly_linh_thach(lv).round() as i64 * (t as i64 - 1);
    let name = g["name"].as_str().unwrap_or("Tông môn").to_owned();
    let ch = db.characters.get_mut(&aid).unwrap();
    let balance = ch["linhThach"].as_i64().unwrap_or(0);
    ensure!(balance >= fee, "Không đủ Linh Thạch mở tiêu xa.");
    ch["linhThach"] = json!(balance - fee);
    let (_, _, hp, _, _, _, _) = tier(t);
    let run = Run {
        id: format!("{PREFIX}{}", uuid::Uuid::new_v4().simple()),
        reward_salt: uuid::Uuid::new_v4().to_string(),
        guild,
        name,
        opener: aid,
        map: map.into(),
        tier: t,
        day: day(now),
        opened: now,
        departed: 0,
        last_tick: now,
        phase: "rally".into(),
        distance: 0.,
        station: 0,
        stop_until: 0,
        hp,
        max_hp: hp,
        fee,
        refunded: false,
        route,
        members: BTreeMap::new(),
        marks: Vec::new(),
        bags: Vec::new(),
        damage: DamageWindow::default(),
        outcome: String::new(),
        finished: 0,
        lots: Vec::new(),
        have: 0,
    };
    book.runs.insert(run.id.clone(), run.clone());
    save(db, &book)?;
    Ok(run)
}
// Filled from the public schedules, with VN-local recurring windows. The
// overlap test includes the full possible 25-minute rally/travel lifetime.
fn schedule_conflict(now: i64) -> bool {
    let local = now + OFFSET;
    // Đạo Hỏa18:30-18:45; Thần Tướng15:30-16:00 daily. Weekly
    //21:00-21:30 Thần Tướng/siege collectively cover every day.
    let slots = [
        (DAY, 66_600_000, 900_000),
        (DAY, 55_800_000, 1_800_000),
        (DAY, 75_600_000, 1_800_000),
    ];
    slots.iter().any(|(period, offset, duration)| {
        let base = (local - offset).div_euclid(*period);
        [base, base + 1].iter().any(|n| {
            let start = n * period + offset - OFFSET;
            start < now + RUN && now < start + duration
        })
    })
}
fn rng(seed: &mut u64) -> f64 {
    *seed ^= *seed << 13;
    *seed ^= *seed >> 7;
    *seed ^= *seed << 17;
    (*seed >> 11) as f64 / ((1u64 << 53) as f64)
}
fn base_items<F: FnMut() -> f64>(kills: i64, mut random: F) -> Vec<Value> {
    if kills <= 0 {
        return Vec::new();
    }
    [("thuHonThach", 0.53), ("boiLinhDan", 3.)]
        .into_iter()
        .filter_map(|(id, rate)| {
            let expected = kills as f64 / 420. * rate;
            let qty = expected.floor() as i64 + i64::from(random() < expected.fract());
            (qty > 0).then(|| json!({"id":id,"qty":qty}))
        })
        .collect()
}
fn reward_items(
    state: &AppState,
    run: &Run,
    aid: u64,
    kills: i64,
    _tokens: i64,
    salt: &str,
) -> Result<Vec<Value>> {
    let mut seed = 0xcbf29ce484222325u64;
    for byte in run
        .reward_salt
        .bytes()
        .chain(aid.to_le_bytes())
        .chain(salt.bytes())
    {
        seed = (seed ^ byte as u64).wrapping_mul(0x100000001b3);
    }
    let out = base_items(kills, || rng(&mut seed));
    for item in &out {
        let id = item["id"].as_str().unwrap_or("");
        ensure!(
            state.items_catalog.contains_key(id),
            "Thiếu vật phẩm thưởng Tông Vận."
        );
    }
    // The active public tongVan shop has no offers. Its reward consumer
    // includes tieuKyLenh only when that shop is enabled, so no dead token is
    // minted by this catalog version.
    Ok(out)
}
fn contribution(db: &mut PersistentDb, guild: &str, aid: u64, n: i64) -> Result<()> {
    if !db
        .characters
        .get(&aid)
        .is_some_and(|ch| ch["guild"] == guild)
    {
        return Ok(());
    }
    if let Some(m) = db
        .guilds
        .iter_mut()
        .find(|g| g["id"] == guild)
        .and_then(|g| g["members"].as_array_mut())
        .and_then(|rows| rows.iter_mut().find(|m| m["aid"] == aid))
    {
        add(m, "contribution", n)?;
        add(m, "total", n)?;
    }
    Ok(())
}
fn mail(db: &mut PersistentDb, aid: u64, id: String, items: &[Value], now: i64) -> Result<()> {
    let ch = db
        .characters
        .get_mut(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy người nhận."))?;
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    let messages = ch["mail"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Hộp thư không hợp lệ."))?;
    ensure!(
        !messages.iter().any(|m| m["id"] == id),
        "Thư Tông Vận đã tồn tại."
    );
    messages.push(
        json!({"id":id,"from":"Tông Vận","subject":"Quyết toán hộ tống tiêu xa",
        "body":"Phần thưởng dựa trên quãng đường hộ tống và sinh lực thực tế của tiêu xa.",
        "at":now,"expires":now+30*DAY,"items":items,"claimed":false,"read":false}),
    );
    Ok(())
}
fn settle(
    state: &AppState,
    db: &mut PersistentDb,
    book: &mut Book,
    run: &mut Run,
    outcome: &str,
    now: i64,
) -> Result<()> {
    if run.finished != 0 {
        return Ok(());
    }
    run.outcome = outcome.into();
    run.finished = now;
    run.phase = "done".into();
    if outcome == "cancel" {
        if !run.refunded {
            if let Some(ch) = db.characters.get_mut(&run.opener) {
                add(ch, "linhThach", run.fee)?;
            }
            run.refunded = true;
        }
        return Ok(());
    }
    let hp = ratio(run);
    let scale = if outcome == "broken" {
        0.
    } else {
        hp * if outcome == "late" { 0.5 } else { 1. }
    };
    let exp = ([500., 1000., 2000.][run.tier - 1] * scale).round() as i64;
    if let Some(g) = db.guilds.iter_mut().find(|g| g["id"] == run.guild) {
        add(g, "exp", exp)?;
        g["level"] = json!(guild_level(g["exp"].as_i64().unwrap_or(0)));
    }
    let eligible_roster: Vec<_> = run
        .members
        .iter()
        .filter(|(aid, m)| {
            m.distance + 1e-8 >= run.route.len * 0.5
                && m.eligible
                && aged(db, run, **aid)
                && reward_level_eligible(db, run, **aid)
        })
        .map(|(aid, _)| *aid)
        .collect();
    if run.tier == 3 && outcome == "arrive" && hp >= 0.6 {
        run.lots = super::guild_auction::create_from_event_in_db(
            state,
            db,
            &run.id,
            "tongVan",
            &run.guild,
            &eligible_roster,
            1,
            run.opened,
            now,
        )?;
    }
    let (_, _, _, _, base_kills, base_tokens, base_contrib) = tier(run.tier);
    for aid in run.members.keys().copied().collect::<Vec<_>>() {
        let m = run.members.get(&aid).unwrap();
        let part = (m.distance / run.route.len).clamp(0., 1.);
        let key = format!("{}:{aid}", run.day);
        let why = if part + 1e-8 < 0.5 {
            Some("credit")
        } else if !aged(db, run, aid) {
            Some("joined")
        } else if !m.eligible || !reward_level_eligible(db, run, aid) {
            Some("high")
        } else if book.chests.contains(&key) {
            Some("got")
        } else {
            None
        };
        let mut mine = json!({"part":part,"contrib":0,"guildExp":exp,"lots":run.lots.len()});
        if let Some(why) = why {
            mine["why"] = json!(why);
        } else {
            let mult = if aid == run.opener { 1.5 } else { 1. };
            let floor = 0.5 + 0.5 * scale;
            let kills = (base_kills as f64 * floor * mult).round() as i64;
            let tokens = (base_tokens as f64 * scale * mult).floor() as i64;
            let contrib = (base_contrib as f64 * floor * mult).round() as i64;
            let items = reward_items(state, run, aid, kills, tokens, "chest")?;
            let mail_id = format!("{}:chest:{aid}", run.id);
            mail(db, aid, mail_id.clone(), &items, now)?;
            contribution(db, &run.guild, aid, contrib)?;
            book.chests.insert(key);
            mine["chest"] = json!({"items":items});
            mine["contrib"] = json!(contrib);
            mine["mail"] = json!(mail_id);
        }
        run.members.get_mut(&aid).unwrap().result =
            json!({"map":run.map,"tier":run.tier,"outcome":outcome,"hp":hp,"mine":mine});
    }
    Ok(())
}
fn advance(
    state: &AppState,
    db: &mut PersistentDb,
    book: &mut Book,
    run: &mut Run,
    people: &[Presence],
    now: i64,
) -> Result<()> {
    if run.finished != 0 || now < run.last_tick {
        return Ok(());
    }
    if run.phase == "go" && now >= run.opened + RUN {
        settle(
            state,
            db,
            book,
            run,
            if run.hp <= 0 { "broken" } else { "late" },
            now,
        )?;
        return Ok(());
    }
    let gap = now - run.last_tick;
    let nearby = near(db, run, people);
    let creditors = in_radius(db, run, people, 10.);
    run.have = nearby.len();
    if run.phase == "rally" {
        for p in &creditors {
            let qualifies = aged(db, run, p.aid);
            let m = run.members.entry(p.aid).or_default();
            m.sid = p.sid.clone();
            m.seen = now;
            m.eligible = qualifies;
        }
    }
    if run.phase == "rally" && now >= run.opened + RALLY {
        if gap > OBSERVE || nearby.len() < tier(run.tier).1 {
            settle(state, db, book, run, "cancel", now)?;
            return Ok(());
        }
        run.phase = "go".into();
        run.departed = now;
        run.max_hp = tier(run.tier).2 + tier(run.tier).3 * nearby.len() as i64;
        run.hp = run.max_hp;
        book.departed.insert(format!("{}:{}", run.day, run.guild));
        // Rally observation never becomes escort credit.
        // This observation is the departure boundary. The following interval
        // may earn distance; none of the preceding rally time can do so.
        run.last_tick = now;
    } else if run.phase == "go" {
        if run.hp <= 0 {
            settle(state, db, book, run, "broken", now)?;
            return Ok(());
        }
        let previous = run.distance;
        if gap <= OBSERVE && gap > 0 && !nearby.is_empty() && now >= run.stop_until {
            let elapsed = gap.min(now - run.stop_until.max(run.last_tick));
            let speed = 0.5_f64.min(run.route.len / 480.);
            let target = (run.distance + speed * elapsed.max(0) as f64 / 1000.).min(run.route.len);
            if let Some(station) = run
                .route
                .stations
                .get(run.station)
                .copied()
                .filter(|d| *d <= target)
            {
                run.distance = station;
                run.station += 1;
                run.stop_until = now + 30_000;
            } else {
                run.distance = target;
            }
        }
        let movement = (run.distance - previous).max(0.);
        for p in &creditors {
            let qualifies = aged(db, run, p.aid);
            let m = run.members.entry(p.aid).or_default();
            if gap <= OBSERVE && m.seen == run.last_tick && m.sid == p.sid {
                m.distance += movement;
            }
            m.sid = p.sid.clone();
            m.seen = now;
            m.eligible = qualifies;
        }
        run.last_tick = now;
        if run.distance + 1e-8 >= run.route.len {
            settle(
                state,
                db,
                book,
                run,
                if now - run.departed > LATE {
                    "late"
                } else {
                    "arrive"
                },
                now,
            )?;
        } else if now >= run.opened + RUN {
            settle(state, db, book, run, "late", now)?;
        }
    } else {
        run.last_tick = now;
    }
    Ok(())
}
fn view(run: &Run, aid: u64, _have: usize) -> Value {
    let (x, y) = position(&run.route, run.distance);
    json!({"id":run.id,"gid":run.guild,"guild":run.name,"tier":run.tier,"map":run.map,"phase":run.phase,
        "x":x,"y":y,"hp":ratio(run),"st":run.station,"ends":if run.phase=="rally"{run.opened+RALLY}else{run.opened+RUN},
        "have":run.have,"need":tier(run.tier).1,"credit":run.members.get(&aid).map_or(0.,|m|(m.distance/run.route.len).clamp(0.,1.))})
}
fn native(run: &Run) -> MonsterInstance {
    let (x, y) = position(&run.route, run.distance);
    MonsterInstance {
        id: run.id.clone(),
        kind: CARTS[run.tier - 1].into(),
        element: "tho".into(),
        behavior: "passive".into(),
        is_boss: false,
        is_world_boss: false,
        is_elite: false,
        x,
        y,
        spawn_x: x,
        spawn_y: y,
        spawn_w: 0.,
        spawn_h: 0.,
        patrol_x: x,
        patrol_y: y,
        next_patrol_at: i64::MAX,
        hp: run.hp,
        max_hp: run.max_hp,
        atk: 0,
        def: 0,
        speed: 0.,
        range: 0.,
        aggro_range: 0.,
        attack_ms: i64::MAX,
        respawn_ms: -1,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: Vec::new(),
        gear_drop: None,
        loot_drop: None,
        abilities: Vec::new(),
        boss_phases: Vec::new(),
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
    }
}

/// Both positions must be within the same active cart's radius. The caller
/// still owns range, session and alive checks on the combat path.
pub(crate) fn allow_player_damage(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    a: u64,
    b: u64,
    now: i64,
) -> Option<bool> {
    if !public_room(room) {
        return None;
    }
    let actor = room.players.values().find(|p| p.account_id == a);
    let victim = room.players.values().find(|p| p.account_id == b);
    let (Some(actor), Some(victim)) = (actor, victim) else {
        return None;
    };
    let zone = pair_in_zone(db, room, a, b, now);
    if !zone {
        return None;
    }
    Some(
        a != b
            && canonical(state, room, a)
            && canonical(state, room, b)
            && db
                .characters
                .get(&a)
                .zip(db.characters.get(&b))
                .is_some_and(|(a, b)| {
                    super::pvp::can_attack(a, b, false, false, true)
                        && crate::ws::character_matches_room(a, room)
                        && crate::ws::character_matches_room(b, room)
                        && free(a)
                        && free(b)
                        && !state
                            .maps
                            .get(&room.map_id)
                            .and_then(|m| m["npcs"].as_array())
                            .is_some_and(|npcs| {
                                npcs.iter().any(|n| {
                                    let (nx, ny) = (
                                        n["x"].as_f64().unwrap_or(-1000.),
                                        n["y"].as_f64().unwrap_or(-1000.),
                                    );
                                    (actor.x - nx).hypot(actor.y - ny) <= 3.5
                                        || (victim.x - nx).hypot(victim.y - ny) <= 3.5
                                })
                            })
                }),
    )
}
fn pair_in_zone(db: &PersistentDb, room: &MapRoom, a: u64, b: u64, now: i64) -> bool {
    if !public_room(room) {
        return false;
    }
    let (Some(a), Some(b)) = (
        room.players.values().find(|p| p.account_id == a),
        room.players.values().find(|p| p.account_id == b),
    ) else {
        return false;
    };
    let levels = db
        .characters
        .get(&a.account_id)
        .zip(db.characters.get(&b.account_id))
        .map(|(a, b)| {
            (
                super::inventory_smith::character_level(a),
                super::inventory_smith::character_level(b),
            )
        });
    let Some((la, lb)) = levels else { return false };
    load(db).is_ok_and(|book| {
        book.runs.values().any(|r| {
            active(r, now)
                && r.phase == "go"
                && r.hp > 0
                && r.map == room.map_id
                && la <= boss_level(&r.map) + 8
                && lb <= boss_level(&r.map) + 8
                && {
                    let (x, y) = position(&r.route, r.distance);
                    (a.x - x).hypot(a.y - y) <= 12. && (b.x - x).hypot(b.y - y) <= 12.
                }
        })
    })
}
pub(crate) fn can_support(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    a: u64,
    b: u64,
    now: i64,
) -> Option<bool> {
    if !pair_in_zone(db, room, a, b, now) {
        return None;
    }
    Some(
        canonical(state, room, a)
            && canonical(state, room, b)
            && db
                .characters
                .get(&a)
                .zip(db.characters.get(&b))
                .is_some_and(|(a, b)| {
                    crate::ws::character_matches_room(a, room)
                        && crate::ws::character_matches_room(b, room)
                        && !super::pvp::can_attack(a, b, false, false, true)
                        && !super::pvp::can_attack(b, a, false, false, true)
                }),
    )
}
/// Only fresh ordinary-mob acquisition is suppressed; existing retaliation
/// and boss aggression remain with the caller's normal combat rules.
pub(crate) fn protects_from_monster_aggro(
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    now: i64,
) -> bool {
    pair_in_zone(db, room, aid, aid, now)
}
pub(crate) fn suppress_death_losses(db: &PersistentDb, ch: &Value, now: i64) -> bool {
    if !ch["instance"].as_str().unwrap_or("").is_empty() || ch["line"].as_u64().unwrap_or(1) != 1 {
        return false;
    }
    let (Some(x), Some(y)) = (ch["x"].as_f64(), ch["y"].as_f64()) else {
        return false;
    };
    load(db).is_ok_and(|book| {
        book.runs.values().any(|r| {
            active(r, now) && r.phase == "go" && r.hp > 0 && ch["map"] == r.map && {
                let (cx, cy) = position(&r.route, r.distance);
                (x - cx).hypot(y - cy) <= 12.
            }
        })
    })
}
pub(crate) fn record_pvp_kill(
    db: &mut PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
) -> Result<bool> {
    if !public_room(room) || killer == victim {
        return Ok(false);
    }
    let mut book = load(db)?;
    let guild = db
        .characters
        .get(&killer)
        .and_then(|ch| ch["guild"].as_str())
        .unwrap_or("")
        .to_owned();
    let in_zone = pair_in_zone(db, room, killer, victim, now);
    if !in_zone {
        return Ok(false);
    }
    if guild.is_empty() {
        return Ok(true);
    }
    if db
        .characters
        .get(&victim)
        .is_none_or(|ch| ch["guild"] == guild)
    {
        return Ok(false);
    }
    let key = format!("{killer}:{victim}");
    if book
        .kills
        .get(&key)
        .is_none_or(|at| now.saturating_sub(*at) >= 300_000)
    {
        contribution(db, &guild, killer, 5)?;
        book.kills.insert(key, now);
        save(db, &book)?;
    }
    Ok(true)
}

fn publish_me(tx: &mpsc::UnboundedSender<String>, ch: &Value) {
    crate::ws::send_room_msg(tx, "me", ch.clone());
    let list = ch["mail"].as_array().cloned().unwrap_or_default();
    let unread = list.iter().filter(|m| m["read"] != true).count();
    crate::ws::send_room_msg(tx, "mail", json!({"list":list,"unread":unread}));
}
pub(crate) async fn handle(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    handle_at(
        state,
        aid,
        tx,
        msg,
        data,
        chrono::Utc::now().timestamp_millis(),
    )
    .await
}
async fn handle_at(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
    now: i64,
) -> bool {
    if !matches!(msg, "tongVanOpen" | "tongVanList" | "tongVanLeave")
        && !(msg == "pickDrop" && data["id"].as_str().is_some_and(|s| s.starts_with(PREFIX)))
    {
        return false;
    }
    let rooms: Vec<_> = state.rooms.iter().map(|r| r.value().clone()).collect();
    let mut source = None;
    for r in rooms {
        let guard = r.read().await;
        if let Some((sid, _)) = guard.players.iter().find(|(sid, p)| {
            p.account_id == aid
                && p.tx.same_channel(tx)
                && !p.tx.is_closed()
                && state
                    .active_sessions
                    .get(&aid)
                    .is_some_and(|s| s.value() == *sid)
        }) {
            source = Some((r.clone(), sid.clone()));
            break;
        }
    }
    let Some((room_arc, sid)) = source else {
        crate::ws::reject_action(tx, "Phiên chơi đã thay đổi.");
        return true;
    };
    let room = room_arc.read().await;
    let result=state.mutate_persisted_finalized(|db|{
        ensure!(state.active_sessions.get(&aid).is_some_and(|s|s.value()==&sid),"Phiên chơi đã thay đổi.");
        let p=room.players.get(&sid).filter(|p|p.account_id==aid&&p.tx.same_channel(tx)&&!p.tx.is_closed()).ok_or_else(||anyhow!("Phiên chơi đã thay đổi."))?;
        if msg=="tongVanOpen" {
            ensure!(p.hp>0&&p.dead_at==0&&!matches!(p.action.as_str(),"dead"|"breakthrough"|"tribulation"),"Đang bận hoặc tử trận.");
            ensure!(db.characters.get(&aid).is_some_and(|ch|crate::ws::character_matches_room(ch,&room)),"Vị trí nhân vật đã thay đổi.");
            expire(state,db,now)?;let run=open(state,db,aid,data,now)?;
            let result=json!({"list":{"runs":[view(&run,aid,0)],"online":{},"done":false}});
            return Ok((Some(run.map),result,Value::Null));
        }
        expire(state,db,now)?;
        if msg=="pickDrop" {let out=pickup(state,db,aid,&sid,&room,data,now)?;return Ok((None,out,Value::Null));}
        let mut book=load(db)?;
        if msg=="tongVanLeave" {for r in book.runs.values_mut() {if let Some(m)=r.members.get_mut(&aid){m.sid.clear();m.seen=0;}}save(db,&book)?;}
        let ch=db.characters.get(&aid).ok_or_else(||anyhow!("Không tìm thấy nhân vật."))?;
        let guild=ch["guild"].as_str().unwrap_or("");
        let list:Vec<_>=book.runs.values().filter(|r|active(r,now)).map(|r|view(r,aid,0)).collect();
        let mut online=serde_json::Map::new();
        for map in ["huyetTrach","coMo","cuuU","bangCung","loiKiep","phiThang","honDon","coThanh","kiepHoa","thienHa","nguyetTam"] {
            let count=db.characters.iter().filter(|(id,c)|state.active_sessions.contains_key(id)&&c["map"]==map&&c["guild"]==guild
                &&c["instance"].as_str().unwrap_or("").is_empty()&&c["line"].as_u64().unwrap_or(1)==1
                &&super::inventory_smith::character_level(c)>=minimum_level(map)&&super::inventory_smith::character_level(c)<=boss_level(map)+8
                &&member(db,guild,**id).is_some()).count();online.insert(map.into(),json!(count));
        }
        let previous=book.runs.values().filter(|r|r.finished>0&&r.members.get(&aid).is_some_and(|m|m.result.is_object())).max_by_key(|r|r.finished)
            .and_then(|r|r.members.get(&aid)).map(|m|m.result.clone()).unwrap_or(Value::Null);
        Ok((None,json!({"list":{"runs":list,"online":online,"done":book.departed.contains(&format!("{}:{guild}",day(now)))},"previous":previous}),Value::Null))
    },|db,out|{out.2=db.characters.get(&aid).cloned().unwrap_or(Value::Null);}).await;
    drop(room);
    match result {
        Ok((map, out, ch)) => {
            publish_me(tx, &ch);
            if let Some(map) = map {
                let target = state.get_or_create_room(&map, 1).await;
                tick(state, &target, now).await;
            }
            if out["list"].is_object() {
                crate::ws::send_room_msg(tx, "tongVanList", out["list"].clone());
            }
            if out["previous"].is_object() {
                crate::ws::send_room_msg(tx, "tongVanResult", out["previous"].clone());
            }
            if out["pickup"].is_object() {
                crate::ws::send_room_msg(
                    tx,
                    "toast",
                    json!({"kind":"info","text":"Đã nhặt Tiêu Bảo. Phần thưởng đã gửi vào thư."}),
                );
            }
        }
        Err(e) => crate::ws::reject_action(tx, &e.to_string()),
    }
    true
}

fn pickup(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    sid: &str,
    room: &MapRoom,
    data: &Value,
    now: i64,
) -> Result<Value> {
    ensure!(
        public_room(room) && canonical(state, room, aid),
        "Không thể nhặt Tiêu Bảo tại đây."
    );
    let p = room
        .players
        .get(sid)
        .ok_or_else(|| anyhow!("Phiên chơi đã thay đổi."))?;
    let id = data["id"]
        .as_str()
        .ok_or_else(|| anyhow!("Tiêu Bảo không hợp lệ."))?;
    let mut book = load(db)?;
    let run_id = book
        .runs
        .iter()
        .find(|(_, r)| r.map == room.map_id && r.bags.iter().any(|b| b.id == id))
        .map(|(id, _)| id.clone())
        .ok_or_else(|| anyhow!("Tiêu Bảo không còn tồn tại."))?;
    let mut run = book.runs.remove(&run_id).unwrap();
    let bag = run.bags.iter().find(|b| b.id == id).unwrap().clone();
    ensure!(
        bag.claimed.is_none() && bag.expires > now,
        "Tiêu Bảo đã được nhặt hoặc hết hạn."
    );
    ensure!(
        (p.x - bag.x).hypot(p.y - bag.y) <= 1.6,
        "Tiêu Bảo ở quá xa."
    );
    let ch = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let lv = super::inventory_smith::character_level(ch);
    ensure!(
        lv >= minimum_level(&run.map) && lv <= boss_level(&run.map) + 8,
        "Cấp nhân vật không phù hợp Tiêu Bảo."
    );
    ensure!(
        ch["map"] == run.map && ch["instance"].as_str().unwrap_or("").is_empty(),
        "Vị trí nhặt Tiêu Bảo đã thay đổi."
    );
    let key = format!("{}:{aid}", day(now));
    let count = book.bag_counts.get(&key).copied().unwrap_or(0);
    ensure!(count < 3, "Đã nhận đủ ba Tiêu Bảo hôm nay.");
    // The current protocol provides a device identifier, not a verified IP.
    // Nonempty device IDs share this advisory three-bag budget; account caps
    // remain authoritative and are never bypassed by omitting the device ID.
    let network = state
        .session_devices
        .get(sid)
        .filter(|v| !v.value().is_empty())
        .map(|v| format!("{}:{}", run.id, v.value()));
    if let Some(key) = &network {
        ensure!(
            book.network_counts.get(key).copied().unwrap_or(0) < 3,
            "Thiết bị đã nhận đủ Tiêu Bảo hôm nay."
        );
    }
    let (kills, tokens) = [(20, 1), (40, 3), (60, 8)][run.tier - 1];
    let items = reward_items(state, &run, aid, kills, tokens, id)?;
    mail(db, aid, format!("{id}:claim:{aid}"), &items, now)?;
    run.bags.iter_mut().find(|b| b.id == id).unwrap().claimed = Some(aid);
    book.bag_counts.insert(key, count + 1);
    if let Some(key) = network {
        *book.network_counts.entry(key).or_default() += 1;
    }
    let ch = db.characters.get_mut(&aid).unwrap();
    let today = super::social_economy::activity_day(now);
    if ch["bossDay"]["day"] != today {
        ch["bossDay"] = json!({"day":today,"n":{}});
    }
    if !ch["bossDay"]["n"].is_object() {
        ch["bossDay"]["n"] = json!({});
    }
    ch["bossDay"]["n"]["tongVanBao"] = json!(count + 1);
    let packet = json!({"id":id,"items":items,"mail":format!("{id}:claim:{aid}")});
    book.runs.insert(run_id, run);
    save(db, &book)?;
    Ok(json!({"pickup":packet}))
}
/// Expiry is independent of room population and safely recovers after restart.
pub(crate) fn expire(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<()> {
    let mut book = load(db)?;
    let mut changed = false;
    for id in book.runs.keys().cloned().collect::<Vec<_>>() {
        let mut run = book.runs.remove(&id).unwrap();
        if run.finished == 0
            && (now >= run.opened + RUN
                || (run.phase == "rally" && now > run.opened + RALLY + OBSERVE))
        {
            let outcome = if run.phase == "rally" {
                "cancel"
            } else if run.hp <= 0 {
                "broken"
            } else {
                "late"
            };
            settle(state, db, &mut book, &mut run, outcome, now)?;
            changed = true;
        }
        book.runs.insert(id, run);
    }
    if changed {
        save(db, &book)?;
    }
    Ok(())
}
pub(crate) fn due(db: &PersistentDb, now: i64) -> bool {
    load(db).is_ok_and(|b| {
        b.runs.values().any(|r| {
            r.finished == 0
                && (now >= r.opened + RUN || r.phase == "rally" && now > r.opened + RALLY + OBSERVE)
        })
    })
}
pub(crate) async fn tick(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) {
    let mut room = room_arc.write().await;
    if !public_room(&room) || route(&room.map_id).is_none() {
        return;
    }
    let people = presence(state, &room);
    let map = room.map_id.clone();
    let projected: HashSet<_> = room
        .monsters
        .values()
        .filter(|m| is_cart(&m.kind))
        .map(|m| m.id.clone())
        .collect();
    let projection_at = room
        .zones
        .get("activity:tongVan")
        .and_then(|v| v["at"].as_i64())
        .unwrap_or(0);
    let ready = now.saturating_sub(projection_at) >= 1000 && {
        let db = state.db.read().await;
        load(&db).is_ok_and(|b| {
            b.runs.values().any(|r| {
                r.map == map
                    && (r.finished == 0
                        || r.bags
                            .iter()
                            .any(|b| b.claimed.is_none() && b.expires > now))
            }) || room.monsters.values().any(|m| is_cart(&m.kind))
                || room.zones.keys().any(|id| id.starts_with(PREFIX))
        })
    };
    if !ready {
        return;
    }
    let result = state
        .mutate_persisted_finalized(
            |db| {
                let people: Vec<_> = people
                    .iter()
                    .filter(|p| {
                        state
                            .active_sessions
                            .get(&p.aid)
                            .is_some_and(|s| s.value() == &p.sid)
                    })
                    .cloned()
                    .collect();
                let mut book = load(db)?;
                let mut finished = Vec::new();
                for id in book.runs.keys().cloned().collect::<Vec<_>>() {
                    let mut run = book.runs.remove(&id).unwrap();
                    if run.map == map && run.finished == 0 {
                        advance(state, db, &mut book, &mut run, &people, now)?;
                        if run.finished > 0 {
                            finished.push(run.id.clone());
                        }
                    } else if run.map == map && run.finished > 0 && projected.contains(&run.id) {
                        finished.push(run.id.clone());
                    }
                    book.runs.insert(id, run);
                }
                save(db, &book)?;
                Ok((book, finished, HashMap::new()))
            },
            |db, (book, finished, chars)| {
                let changed: Vec<_> = finished
                    .iter()
                    .flat_map(|id| {
                        book.runs[id]
                            .members
                            .keys()
                            .copied()
                            .chain(std::iter::once(book.runs[id].opener))
                    })
                    .collect();
                *chars = changed
                    .into_iter()
                    .filter_map(|id| db.characters.get(&id).map(|ch| (id, ch.clone())))
                    .collect();
            },
        )
        .await;
    match result {
        Ok((book, finished, chars)) => {
            room.zones.insert(
                "activity:tongVan".into(),
                json!({"x":0,"y":0,"r":0,"at":now,"ends":0}),
            );
            room.monsters.retain(|_, m| !is_cart(&m.kind));
            room.zones.retain(|id, _| !id.starts_with(PREFIX));
            for run in book.runs.values().filter(|r| r.map == map) {
                if run.finished == 0 {
                    let m = native(run);
                    room.monsters.insert(m.id.clone(), m);
                    for p in room.players.values() {
                        crate::ws::send_room_msg(
                            &p.tx,
                            "tongVanHud",
                            view(run, p.account_id, run.have),
                        );
                    }
                }
                for bag in run
                    .bags
                    .iter()
                    .filter(|b| b.claimed.is_none() && b.expires > now)
                {
                    room.zones.insert(bag.id.clone(),json!({"x":bag.x,"y":bag.y,"r":0.6,"fx":format!("bao|{}",run.tier),"ends":bag.expires}));
                }
                if finished.contains(&run.id) {
                    for p in room.players.values() {
                        if let Some(m) = run
                            .members
                            .get(&p.account_id)
                            .filter(|m| m.result.is_object())
                        {
                            crate::ws::send_room_msg(&p.tx, "tongVanResult", m.result.clone());
                        }
                        if let Some(ch) = chars.get(&p.account_id) {
                            publish_me(&p.tx, ch);
                        }
                        if run.outcome == "cancel" && p.account_id == run.opener {
                            crate::ws::reject_action(
                                &p.tx,
                                "Tông Vận hủy vì không đủ đồng môn; phí đã hoàn trả.",
                            );
                        }
                    }
                }
            }
        }
        Err(e) => tracing::warn!(%e,"Could not commit TongVan cart tick"),
    }
}
#[cfg(test)]
#[path = "tong_van_tests.rs"]
mod tests;

#[cfg(test)]
pub(crate) fn seed_active_cart_for_pvp_test(
    db: &mut PersistentDb,
    owner: u64,
    map: &str,
    x: f64,
    y: f64,
    now: i64,
) {
    let mut r = Run {
        id: format!("{PREFIX}test"),
        reward_salt: "test-private-entropy".into(),
        guild: db.characters[&owner]["guild"]
            .as_str()
            .unwrap_or("g1")
            .into(),
        name: "Test".into(),
        opener: owner,
        map: map.into(),
        tier: 1,
        day: day(now),
        opened: now - 300_000,
        departed: now,
        last_tick: now,
        phase: "go".into(),
        distance: 0.,
        station: 0,
        stop_until: 0,
        hp: 1200,
        max_hp: 1200,
        fee: 0,
        refunded: false,
        route: Route {
            pts: vec![[x, y], [x + 100., y]],
            cum: vec![0., 100.],
            stations: vec![25., 50., 75.],
            len: 100.,
        },
        members: BTreeMap::new(),
        marks: vec![],
        bags: vec![],
        damage: DamageWindow::default(),
        outcome: String::new(),
        finished: 0,
        lots: vec![],
        have: 1,
    };
    r.members.insert(owner, Member::default());
    let mut b = load(db).unwrap();
    b.runs.insert(r.id.clone(), r);
    save(db, &b).unwrap();
}
