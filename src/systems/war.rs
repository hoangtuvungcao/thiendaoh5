//! Authoritative Chính Tà Chi Chiến. Public JS defines the contract; this
//! ledger owns admission, objective HP, combat receipts, time and settlement.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb, PlayerRoomEntity};
use anyhow::{anyhow, ensure, Result};
use rand::Rng;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{BTreeMap, BTreeSet, HashMap};

pub(crate) const MAP: &str = "chienTruong";
const META: &str = "_war";
const PREFIX: &str = "war:v1:";
const WEEK_PREFIX: &str = "warweek:v1:";
const WEEK_RETIRED: &str = "warweek:retired:v1";
const DAY: i64 = 86_400_000;
const WEEK_HISTORY: i64 = 52 * 7 * DAY;
const VN: i64 = 25_200_000;
const DURATION: i64 = 1_200_000;
const PROTECTION: i64 = 8_000;
const RESPAWN: i64 = 5_000;
const ASSIST: i64 = 30_000;
const HOLD: i64 = 10_000;
const LIMIT: u64 = 9_007_199_254_740_991;
const SIDES: [&str; 2] = ["chinh", "ta"];
const FLAGS: [(&str, &str, f64, f64); 3] = [
    ("thien", "warKyThien", 45., 12.),
    ("dia", "warKyDia", 45., 28.),
    ("nhan", "warKyNhan", 45., 44.),
];
const ATK: [i64; 99] = [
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
struct Window {
    start: i64,
    end: i64,
    phase: &'static str,
}
fn window(now: i64) -> Window {
    let day = now.saturating_add(VN).div_euclid(DAY);
    let mut slots = Vec::new();
    for d in [day - 1, day, day + 1] {
        for offset in [54_000_000, 73_800_000, 84_900_000] {
            let start = d * DAY + offset - VN;
            if now < start + DURATION {
                slots.push(Window {
                    start,
                    end: start + DURATION,
                    phase: if now >= start {
                        "live"
                    } else if now >= start - 300_000 {
                        "announce"
                    } else {
                        "idle"
                    },
                });
            }
        }
    }
    slots.sort_by_key(|w| {
        (
            if w.phase == "live" {
                0
            } else if w.phase == "announce" {
                1
            } else {
                2
            },
            w.start,
        )
    });
    slots[0]
}
fn key(start: i64) -> String {
    format!("{PREFIX}{start}")
}
fn week_start(week: &str) -> Option<i64> {
    let start = chrono::NaiveDate::parse_from_str(week.strip_prefix('W')?, "%Y-%m-%d")
        .ok()?
        .and_hms_opt(0, 0, 0)?
        .and_utc()
        .timestamp_millis()
        .checked_sub(VN)?;
    (super::quest_progress::periods(start).1 == week).then_some(start)
}
fn retired_before(db: &PersistentDb) -> Result<Option<String>> {
    let Some(value) = db.liveops_state.get(WEEK_RETIRED) else {
        return Ok(None);
    };
    let week = value["before"]
        .as_str()
        .filter(|week| week_start(week).is_some())
        .ok_or_else(|| anyhow!("Mốc lưu trữ chiến công tuần không hợp lệ."))?;
    ensure!(value["v"] == 1, "Mốc lưu trữ chiến công tuần không hợp lệ.");
    Ok(Some(week.into()))
}
fn week_is_retired(db: &PersistentDb, week: &str) -> Result<bool> {
    ensure!(
        week_start(week).is_some(),
        "Tuần chiến trường không hợp lệ."
    );
    Ok(retired_before(db)?.is_some_and(|before| week < before.as_str()))
}

/// Only paid history may cross the durable floor. An unresolved round or week
/// pins it until its existing entitlement has settled in the same transaction.
fn prune_week_history(db: &mut PersistentDb, now: i64) -> Result<bool> {
    let previous = retired_before(db)?;
    let current = super::quest_progress::periods(now).1;
    let mut cutoff = week_start(&current)
        .ok_or_else(|| anyhow!("Tuần chiến trường không hợp lệ."))?
        .saturating_sub(WEEK_HISTORY);
    for (key, value) in &db.liveops_state {
        if let Some(week) = key.strip_prefix(WEEK_PREFIX) {
            let start =
                week_start(week).ok_or_else(|| anyhow!("Tuần chiến trường không hợp lệ."))?;
            if value["settled"] != true {
                cutoff = cutoff.min(start);
            }
        } else if let Some(start) = key.strip_prefix(PREFIX) {
            if value["settled"] != true {
                let start = start
                    .parse::<i64>()
                    .map_err(|_| anyhow!("Đợt chiến trường không hợp lệ."))?;
                let round = load(db, start)?.ok_or_else(|| anyhow!("Thiếu đợt chiến trường."))?;
                let week = super::quest_progress::periods(round.start).1;
                cutoff = cutoff.min(week_start(&week).unwrap());
            }
        }
    }
    let mut before = super::quest_progress::periods(cutoff).1;
    if let Some(old) = previous.as_ref().filter(|old| *old > &before) {
        before = old.clone();
    }
    let count = db.liveops_state.len();
    db.liveops_state.retain(|key, value| {
        !key.strip_prefix(WEEK_PREFIX)
            .is_some_and(|week| value["settled"] == true && week < before.as_str())
    });
    let advanced = previous.as_ref() != Some(&before);
    if advanced {
        db.liveops_state
            .insert(WEEK_RETIRED.into(), json!({"v":1,"before":before}));
    }
    Ok(advanced || db.liveops_state.len() != count)
}
fn number(v: &Value) -> i64 {
    v.as_i64().unwrap_or(0).max(0)
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn lv(ch: &Value) -> i64 {
    super::inventory_smith::character_level(ch).clamp(0, 98)
}
fn band(level: i64) -> u8 {
    match level / 9 {
        0..=2 => 0,
        3..=4 => 1,
        5..=6 => 2,
        _ => 3,
    }
}
fn other(side: &str) -> &'static str {
    if side == "chinh" {
        "ta"
    } else {
        "chinh"
    }
}
fn rank(points: u64) -> usize {
    [80, 200, 340, 500].iter().filter(|&&n| points >= n).count() + 1
}
fn add_score(v: &mut u64, amount: u64) {
    *v = v.saturating_add(amount).min(LIMIT);
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Member {
    name: String,
    side: String,
    instance: String,
    level: i64,
    element: String,
    joined: i64,
    ticket: bool,
    points: u64,
    kills: u64,
    assists: u64,
    streak: u64,
    last_seen: i64,
    stay: i64,
    last_death: i64,
    protected_until: i64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Objective {
    kind: String,
    side: String,
    flag: String,
    x: f64,
    y: f64,
    hp: i64,
    max_hp: i64,
    life: u64,
    respawn_at: i64,
    locked_until: i64,
    points: u64,
    respawn_ms: i64,
    appears: i64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Hit {
    at: i64,
    damage: i64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct ObjectiveFeed {
    kind: String,
    side: String,
    monster: String,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Battle {
    band: u8,
    level: i64,
    scores: BTreeMap<String, u64>,
    objectives: BTreeMap<String, Objective>,
    next_hold: i64,
    hits: BTreeMap<String, BTreeMap<String, Hit>>,
    deaths: BTreeSet<String>,
    repeat: BTreeMap<String, i64>,
    #[serde(default)]
    pending_feed: BTreeMap<String, ObjectiveFeed>,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Round {
    v: u8,
    start: i64,
    end: i64,
    settled: bool,
    members: BTreeMap<String, Member>,
    rooms: BTreeMap<String, Battle>,
}
fn load(db: &PersistentDb, start: i64) -> Result<Option<Round>> {
    db.liveops_state
        .get(&key(start))
        .map(|v| {
            let r: Round = serde_json::from_value(v.clone())
                .map_err(|_| anyhow!("Dữ liệu chiến trường không hợp lệ."))?;
            ensure!(
                r.v == 1 && r.start == start && r.end == start + DURATION,
                "Đợt chiến trường không hợp lệ."
            );
            Ok(r)
        })
        .transpose()
}
fn save(db: &mut PersistentDb, r: &Round) -> Result<()> {
    ensure!(
        !week_is_retired(db, &super::quest_progress::periods(r.start).1)?,
        "Tuần chiến trường đã lưu trữ."
    );
    db.liveops_state
        .insert(key(r.start), serde_json::to_value(r)?);
    Ok(())
}
fn empty_round(w: Window) -> Round {
    Round {
        v: 1,
        start: w.start,
        end: w.end,
        settled: false,
        members: BTreeMap::new(),
        rooms: BTreeMap::new(),
    }
}
fn objective(
    kind: &str,
    side: &str,
    flag: &str,
    x: f64,
    y: f64,
    atk: i64,
    secs: i64,
    points: u64,
    respawn_ms: i64,
    appears: i64,
) -> Objective {
    let hp = atk.saturating_mul(secs).max(1);
    Objective {
        kind: kind.into(),
        side: side.into(),
        flag: flag.into(),
        x,
        y,
        hp,
        max_hp: hp,
        life: 0,
        respawn_at: 0,
        locked_until: 0,
        points,
        respawn_ms,
        appears,
    }
}
fn battle(level: i64, start: i64) -> Battle {
    let b = band(level);
    let level = [18, 36, 54, 72][b as usize];
    let atk = ATK[level as usize];
    let mut rows = BTreeMap::new();
    for (f, k, x, y) in FLAGS {
        rows.insert(
            format!("flag-{f}"),
            objective(k, "", f, x, y, atk, 20, 2, 0, start),
        );
    }
    for side in SIDES {
        let flip = |x| if side == "chinh" { x } else { 90. - x };
        let suffix = if side == "chinh" { "Chinh" } else { "Ta" };
        let mut n = 0;
        for (x, y) in [
            (25., 12.),
            (36., 12.),
            (26., 28.),
            (37., 28.),
            (25., 44.),
            (36., 44.),
        ] {
            for (dx, dy) in [(-1.2, -1.), (1.2, -1.), (0., 1.2)] {
                rows.insert(
                    format!("{side}-binh-{n}"),
                    objective(
                        &format!("warBinh{suffix}"),
                        side,
                        "",
                        flip(x + dx),
                        y + dy,
                        atk,
                        10,
                        1,
                        60_000,
                        start,
                    ),
                );
                n += 1;
            }
        }
        for (i, (x, y)) in [(30.5, 13.5), (31.5, 26.5), (30.5, 42.5)]
            .into_iter()
            .enumerate()
        {
            rows.insert(
                format!("{side}-tinh-{i}"),
                objective(
                    &format!("warTinh{suffix}"),
                    side,
                    "",
                    flip(x),
                    y,
                    atk,
                    45,
                    3,
                    120_000,
                    start,
                ),
            );
        }
        rows.insert(
            format!("{side}-tuong"),
            objective(
                &format!("warTuong{suffix}"),
                side,
                "",
                flip(21.5),
                28.,
                atk,
                150,
                10,
                0,
                start + 480_000,
            ),
        );
    }
    Battle {
        band: b,
        level,
        scores: BTreeMap::from([("chinh".into(), 0), ("ta".into(), 0)]),
        objectives: rows,
        next_hold: start + HOLD,
        hits: BTreeMap::new(),
        deaths: BTreeSet::new(),
        repeat: BTreeMap::new(),
        pending_feed: BTreeMap::new(),
    }
}
fn monster_id(instance: &str, slot: &str, life: u64) -> String {
    format!("war:{instance}:{slot}:{life}")
}
pub(crate) fn is_map(map: &str) -> bool {
    map == MAP
}
pub(crate) fn is_monster(kind: &str) -> bool {
    kind.starts_with("warKy")
        || matches!(
            kind,
            "warBinhChinh"
                | "warBinhTa"
                | "warTinhChinh"
                | "warTinhTa"
                | "warTuongChinh"
                | "warTuongTa"
        )
}
pub(crate) fn handles(msg: &str) -> bool {
    matches!(msg, "warInfo" | "warJoin" | "warLeave")
}
fn room_instance(room: &MapRoom) -> Option<&str> {
    if !is_map(&room.map_id) || room.line != 1 {
        return None;
    }
    room.room_id
        .strip_prefix("room_chienTruong_")?
        .strip_suffix("_1")
}
fn admitted<'a>(r: &'a Round, ch: &Value, map: &str, inst: &str, now: i64) -> Option<&'a Member> {
    if map != MAP
        || ch["map"] != MAP
        || ch["instance"] != inst
        || r.settled
        || now < r.start - 300_000
        || now >= r.end
        || ch[META]["round"].as_i64() != Some(r.start)
        || ch[META]["instance"] != inst
    {
        return None;
    }
    let aid = ch[META]["aid"].as_u64()?;
    let m = r.members.get(&aid.to_string())?;
    (m.instance == inst && SIDES.contains(&m.side.as_str()) && r.rooms.contains_key(inst))
        .then_some(m)
}
pub(crate) fn valid_instance(
    db: &PersistentDb,
    ch: &Value,
    map: &str,
    inst: &str,
    now: i64,
) -> bool {
    ch[META]["round"]
        .as_i64()
        .and_then(|start| load(db, start).ok().flatten())
        .is_some_and(|r| admitted(&r, ch, map, inst, now).is_some())
}
fn current(db: &PersistentDb, aid: u64, now: i64) -> Result<Option<(Round, String)>> {
    let Some(ch) = db.characters.get(&aid) else {
        return Ok(None);
    };
    if ch[META]["aid"] != aid {
        return Ok(None);
    }
    let Some(start) = ch[META]["round"].as_i64() else {
        return Ok(None);
    };
    let Some(r) = load(db, start)? else {
        return Ok(None);
    };
    let inst = ch["instance"].as_str().unwrap_or("").to_owned();
    Ok(admitted(&r, ch, MAP, &inst, now)
        .is_some()
        .then_some((r, inst)))
}
pub(crate) fn side_number(db: &PersistentDb, ch: &Value) -> Option<u8> {
    if ch["map"] != MAP {
        return None;
    }
    let r = load(db, ch[META]["round"].as_i64()?).ok()??;
    let side = &r.members.get(&ch[META]["aid"].as_u64()?.to_string())?.side;
    Some(if side == "chinh" { 1 } else { 2 })
}
pub(crate) fn rank_number(db: &PersistentDb, ch: &Value) -> Option<u8> {
    if ch["map"] != MAP {
        return None;
    }
    let r = load(db, ch[META]["round"].as_i64()?).ok()??;
    let m = r.members.get(&ch[META]["aid"].as_u64()?.to_string())?;
    if r.settled || ch["instance"] != m.instance || ch[META]["instance"] != m.instance {
        return None;
    }
    Some(rank(m.points) as u8)
}
fn ordinary(state: &AppState, map: &str) -> bool {
    state.maps.get(map).is_some_and(|m| {
        ![
            "instanced",
            "contest",
            "siege",
            "war",
            "duel",
            "sectTrial",
            "thiDau",
        ]
        .iter()
        .any(|k| m[*k] == true || m[*k].is_object())
            && m["hoangLang"].is_null()
    })
}
fn return_location(state: &AppState, ch: &Value) -> Value {
    let s = &ch[META]["return"];
    if let Some(map) = s["map"].as_str().filter(|m| ordinary(state, m)) {
        let d = &state.maps[map];
        if s["instance"].as_str().is_none_or(str::is_empty)
            && s["x"]
                .as_f64()
                .is_some_and(|x| x.is_finite() && x >= 0. && x < d["w"].as_f64().unwrap_or(0.))
            && s["y"]
                .as_f64()
                .is_some_and(|y| y.is_finite() && y >= 0. && y < d["h"].as_f64().unwrap_or(0.))
        {
            return s.clone();
        }
    }
    json!({"map":"lacPhong","instance":"","x":32.5,"y":33.})
}
pub(crate) fn leave(state: &AppState, db: &mut PersistentDb, aid: u64, _now: i64) -> Result<bool> {
    let Some(ch) = db.characters.get_mut(&aid) else {
        return Ok(false);
    };
    if !ch[META].is_object() && ch["map"] != MAP {
        return Ok(false);
    };
    let loc = return_location(state, ch);
    for k in ["map", "instance", "x", "y"] {
        ch[k] = loc[k].clone();
    }
    ch.as_object_mut().unwrap().remove(META);
    ch["line"] = json!(1);
    Ok(true)
}
pub(crate) fn resume(state: &AppState, db: &mut PersistentDb, aid: u64, now: i64) -> Result<bool> {
    let Some(ch) = db.characters.get(&aid) else {
        return Ok(false);
    };
    if (ch[META].is_object() || ch["map"] == MAP)
        && !valid_instance(db, ch, MAP, ch["instance"].as_str().unwrap_or(""), now)
    {
        return leave(state, db, aid, now);
    }
    Ok(false)
}
fn free(ch: &Value, now: i64) -> bool {
    ch["warDay"]["day"] != super::quest_progress::periods(now).0
        || number(&ch["warDay"]["used"]) == 0
}
fn ticket(ch: &mut Value) -> Result<()> {
    let bag = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Túi đồ không hợp lệ."))?;
    let index = bag
        .iter()
        .position(|i| i["id"] == "chinhTaLenh" && number(&i["qty"]) > 0)
        .ok_or_else(|| anyhow!("Cần Chiến Lệnh Chính Tà."))?;
    let qty = number(&bag[index]["qty"]);
    if qty == 1 {
        bag.remove(index);
    } else {
        bag[index]["qty"] = json!(qty - 1);
    }
    Ok(())
}
fn joined_room(r: &Round, level: i64) -> Option<String> {
    let mut rooms: Vec<_> = r
        .rooms
        .iter()
        .filter_map(|(id, b)| {
            let n = r.members.values().filter(|m| m.instance == *id).count();
            (n < 40).then_some((
                b.band.abs_diff(band(level)),
                std::cmp::Reverse(n),
                id.clone(),
            ))
        })
        .collect();
    rooms.sort();
    rooms.first().map(|x| x.2.clone())
}
pub(crate) fn transaction(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    msg: &str,
    _data: &Value,
    now: i64,
) -> Result<Value> {
    ensure!(handles(msg), "Thao tác chiến trường không hợp lệ.");
    expire(state, db, now)?;
    if msg == "warLeave" {
        leave(state, db, aid, now)?;
        return view(state, db, aid, now);
    }
    if msg == "warInfo" {
        return view(state, db, aid, now);
    }
    let w = window(now);
    ensure!(w.phase != "idle", "Chiến trường chưa mở báo danh.");
    let mut ch = db
        .characters
        .get(&aid)
        .cloned()
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    ensure!(lv(&ch) >= 9, "Cần đạt Trúc Cơ để tham gia chiến trường.");
    ensure!(
        number(&ch["hp"]) > 0
            && number(&ch["deadAt"]) == 0
            && ch["breakthrough"].is_null()
            && ch["trial"].is_null()
            && ch["tribulation"].is_null()
            && !super::sect_trial::active(&ch),
        "Đang bận hoặc tử trận."
    );
    ensure!(state.maps.contains_key(MAP), "Thiếu bản đồ chiến trường.");
    let mut r = load(db, w.start)?.unwrap_or_else(|| empty_round(w));
    ensure!(!r.settled, "Trận đã kết thúc.");
    let a = aid.to_string();
    let again = r.members.contains_key(&a);
    ensure!(
        again || w.phase == "announce",
        "Trận đã khai chiến; chỉ người đã báo danh được trở lại."
    );
    let same = valid_instance(db, &ch, MAP, ch["instance"].as_str().unwrap_or(""), now);
    ensure!(
        same || (ch["instance"].as_str().is_none_or(str::is_empty)
            && ordinary(state, ch["map"].as_str().unwrap_or(""))),
        "Hãy rời hoạt động hiện tại trước."
    );
    if !again {
        let paid = !free(&ch, now);
        if paid {
            ticket(&mut ch)?;
        }
        let inst = joined_room(&r, lv(&ch))
            .unwrap_or_else(|| format!("b{}.{}", band(lv(&ch)), r.rooms.len() + 1));
        r.rooms
            .entry(inst.clone())
            .or_insert_with(|| battle(lv(&ch), w.start));
        let counts = |side: &str| {
            r.members
                .values()
                .filter(|m| m.instance == inst && m.side == side)
                .count()
        };
        let natural = state
            .sects_catalog
            .get(ch["sect"].as_str().unwrap_or("thaiHu"))
            .and_then(|s| s["faction"].as_str())
            .filter(|s| SIDES.contains(s))
            .unwrap_or("chinh");
        let side = if counts("chinh") < counts("ta") {
            "chinh"
        } else if counts("ta") < counts("chinh") {
            "ta"
        } else {
            natural
        };
        let element = state
            .sects_catalog
            .get(ch["sect"].as_str().unwrap_or("thaiHu"))
            .and_then(|s| s["element"].as_str())
            .unwrap_or("kim")
            .to_owned();
        r.members.insert(
            a.clone(),
            Member {
                name: ch["name"].as_str().unwrap_or("").into(),
                side: side.into(),
                instance: inst,
                level: lv(&ch),
                element,
                joined: now,
                ticket: paid,
                points: 0,
                kills: 0,
                assists: 0,
                streak: 0,
                last_seen: 0,
                stay: 0,
                last_death: 0,
                protected_until: now + PROTECTION,
            },
        );
        ch["warDay"] = json!({"day":super::quest_progress::periods(now).0,"used":1,"match":w.start,"side":side,"ticket":paid});
    }
    let m = r.members.get_mut(&a).unwrap();
    if !same {
        let saved = json!({"map":ch["map"],"instance":"","x":ch["x"],"y":ch["y"]});
        ch[META] = json!({"aid":aid,"round":w.start,"instance":m.instance,"return":saved});
        ch["map"] = json!(MAP);
        ch["instance"] = json!(m.instance);
        ch["line"] = json!(1);
        let (x, y) = base(&m.side);
        ch["x"] = json!(x);
        ch["y"] = json!(y);
        m.protected_until = now + PROTECTION;
        m.last_seen = 0;
    }
    db.characters.insert(aid, ch);
    save(db, &r)?;
    view(state, db, aid, now)
}
fn board(r: &Round, inst: Option<&str>) -> Vec<(String, Member)> {
    let mut rows: Vec<_> = r
        .members
        .iter()
        .filter(|(_, m)| inst.is_none_or(|i| m.instance == i))
        .map(|(a, m)| (a.clone(), m.clone()))
        .collect();
    rows.sort_by(|a, b| {
        b.1.points
            .cmp(&a.1.points)
            .then(b.1.kills.cmp(&a.1.kills))
            .then(a.0.cmp(&b.0))
    });
    rows
}
fn counts(r: &Round, inst: Option<&str>) -> Value {
    let n = |s: &str| {
        r.members
            .values()
            .filter(|m| m.side == s && inst.is_none_or(|i| m.instance == i))
            .count()
    };
    json!({"chinh":n("chinh"),"ta":n("ta")})
}
fn result(scores: &BTreeMap<String, u64>) -> Option<&'static str> {
    match scores
        .get("chinh")
        .unwrap_or(&0)
        .cmp(scores.get("ta").unwrap_or(&0))
    {
        std::cmp::Ordering::Greater => Some("chinh"),
        std::cmp::Ordering::Less => Some("ta"),
        _ => None,
    }
}
pub(crate) fn view(_state: &AppState, db: &PersistentDb, aid: u64, now: i64) -> Result<Value> {
    let ch = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let w = window(now);
    let r = load(db, w.start)?;
    let m = r.as_ref().and_then(|r| r.members.get(&aid.to_string()));
    let b = m.and_then(|m| r.as_ref()?.rooms.get(&m.instance));
    let mut last: Option<Round> = None;
    for (k, v) in &db.liveops_state {
        if k.starts_with(PREFIX) {
            let x: Round = serde_json::from_value(v.clone())
                .map_err(|_| anyhow!("Dữ liệu chiến trường không hợp lệ."))?;
            if x.settled && last.as_ref().is_none_or(|l| x.start > l.start) {
                last = Some(x);
            }
        }
    }
    let last = last.map(|r| {
        let inst = r
            .members
            .get(&aid.to_string())
            .map(|m| m.instance.as_str())
            .or_else(|| r.rooms.keys().next().map(String::as_str));
        inst.and_then(|i| r.rooms.get(i))
            .map(|b| json!({"round":r.start,"scores":b.scores,"winner":result(&b.scores)}))
            .unwrap_or(Value::Null)
    });
    let standings = r
        .as_ref()
        .zip(m)
        .map(|(r, m)| board(r, Some(m.instance.as_str())))
        .unwrap_or_default();
    let account = aid.to_string();
    let pos = standings
        .iter()
        .position(|(id, _)| id == &account)
        .map_or(0, |index| index + 1);
    let me = m.map(
        |m| json!({"pos":pos,"rank":rank(m.points),"points":m.points,"kills":m.kills,"assists":m.assists}),
    );
    let top: Vec<_> = standings
        .iter()
        .take(5)
        .map(|(_, m)| json!({"name":m.name,"side":m.side,"points":m.points,"kills":m.kills}))
        .collect();
    let flags:Vec<_>=b.into_iter().flat_map(|b|b.objectives.values()).filter(|o|!o.flag.is_empty()).map(|o|json!({"key":o.flag,"owner":if o.side.is_empty(){Value::Null}else{json!(o.side)},"hp":o.hp as f64/o.max_hp.max(1) as f64})).collect();
    let week = super::quest_progress::periods(now).1;
    let week_points = if ch["warWk"]["wk"] == week {
        number(&ch["warWk"]["pts"])
    } else {
        0
    };
    Ok(
        json!({"phase":w.phase,"startsAt":w.start,"endsAt":w.end,"entry":{"entered":m.is_some(),"free":u8::from(free(ch,now)),"ticket":m.is_some_and(|m|m.ticket)},"signed":r.as_ref().map_or(0,|r|r.members.len()),"side":m.map(|m|m.side.as_str()),"scores":b.map(|b|json!(b.scores)).unwrap_or_else(||json!({"chinh":0,"ta":0})),"sides":r.as_ref().map(|r|counts(r,m.map(|m|m.instance.as_str()))).unwrap_or_else(||json!({"chinh":0,"ta":0})),"online":r.as_ref().map(|r|{let n=|s:&str|r.members.values().filter(|x|x.side==s&&x.last_seen>0&&now-x.last_seen<=2500&&m.is_none_or(|m|x.instance==m.instance)).count();json!({"chinh":n("chinh"),"ta":n("ta")})}).unwrap_or_else(||json!({"chinh":0,"ta":0})),"me":me,"top":top,"flags":flags,"week":week_points,"last":last}),
    )
}
fn base(side: &str) -> (f64, f64) {
    if side == "chinh" {
        (10.5, 28.)
    } else {
        (79.5, 28.)
    }
}
fn in_base(x: f64, y: f64) -> bool {
    SIDES.iter().any(|s| {
        let (bx, by) = base(s);
        (x - bx).hypot(y - by) <= 7.
    })
}
fn player<'a>(room: &'a MapRoom, aid: u64) -> Option<&'a PlayerRoomEntity> {
    room.players
        .values()
        .find(|p| p.account_id == aid && p.account_id > 0 && !p.tx.is_closed())
}
fn living(p: &PlayerRoomEntity) -> bool {
    p.hp > 0 && p.dead_at == 0 && p.action != "dead"
}
fn pair<'a>(
    r: &'a Round,
    db: &PersistentDb,
    room: &MapRoom,
    a: u64,
    b: u64,
    now: i64,
) -> Option<(&'a Member, &'a Member)> {
    let inst = room_instance(room)?;
    let ca = db.characters.get(&a)?;
    let cb = db.characters.get(&b)?;
    if ca[META]["aid"] != a || cb[META]["aid"] != b {
        return None;
    }
    Some((
        admitted(r, ca, MAP, inst, now)?,
        admitted(r, cb, MAP, inst, now)?,
    ))
}
pub(crate) fn allow_player_damage(
    db: &PersistentDb,
    room: &MapRoom,
    a: u64,
    b: u64,
    now: i64,
) -> bool {
    if a == b {
        return false;
    }
    let Ok(Some((r, _))) = current(db, a, now) else {
        return false;
    };
    let Some((ma, mb)) = pair(&r, db, room, a, b, now) else {
        return false;
    };
    let (Some(pa), Some(pb)) = (player(room, a), player(room, b)) else {
        return false;
    };
    now >= r.start
        && ma.side != mb.side
        && living(pa)
        && living(pb)
        && !in_base(pa.x, pa.y)
        && !in_base(pb.x, pb.y)
        && now
            >= ma
                .protected_until
                .max(ma.last_death.saturating_add(RESPAWN + PROTECTION))
        && now
            >= mb
                .protected_until
                .max(mb.last_death.saturating_add(RESPAWN + PROTECTION))
}
pub(crate) fn can_support(db: &PersistentDb, room: &MapRoom, a: u64, b: u64, now: i64) -> bool {
    let Ok(Some((r, _))) = current(db, a, now) else {
        return false;
    };
    pair(&r, db, room, a, b, now).is_some_and(|(a, b)| a.side == b.side)
        && player(room, a).is_some_and(living)
        && player(room, b).is_some_and(living)
}
pub(crate) fn suppress_death_losses(db: &PersistentDb, ch: &Value, now: i64) -> bool {
    valid_instance(db, ch, MAP, ch["instance"].as_str().unwrap_or(""), now)
}
pub(crate) fn respawn_position(
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    now: i64,
) -> Option<(f64, f64)> {
    let (r, inst) = current(db, aid, now).ok()??;
    if room_instance(room)? != inst {
        return None;
    }
    Some(base(&r.members.get(&aid.to_string())?.side))
}

/// Called only with the actual HP removed by a committed server hit. The
/// death receipt below additionally requires the real runtime corpse.
pub(crate) fn record_player_damage(
    db: &mut PersistentDb,
    room: &MapRoom,
    a: u64,
    b: u64,
    applied: i64,
    now: i64,
) -> Result<bool> {
    if applied <= 0 || a == b {
        return Ok(false);
    }
    let Some((mut r, inst)) = current(db, a, now)? else {
        return Ok(false);
    };
    let Some((ma, mb)) = pair(&r, db, room, a, b, now) else {
        return Ok(false);
    };
    if now < r.start || ma.side == mb.side {
        return Ok(false);
    }
    let (Some(pa), Some(pb)) = (player(room, a), player(room, b)) else {
        return Ok(false);
    };
    if in_base(pa.x, pa.y)
        || in_base(pb.x, pb.y)
        || now < ma.protected_until
        || now < mb.protected_until
    {
        return Ok(false);
    }
    let hits = r
        .rooms
        .get_mut(&inst)
        .unwrap()
        .hits
        .entry(b.to_string())
        .or_default();
    hits.retain(|_, h| now.saturating_sub(h.at) <= ASSIST);
    let h = hits
        .entry(a.to_string())
        .or_insert(Hit { at: now, damage: 0 });
    h.at = now;
    h.damage = h.damage.saturating_add(applied);
    save(db, &r)?;
    Ok(true)
}
pub(crate) fn record_pvp_kill(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
) -> Result<bool> {
    if !is_map(&room.map_id) {
        return Ok(false);
    }
    let Some((mut r, inst)) = current(db, killer, now)? else {
        return Ok(true);
    };
    let Some((a, b)) = pair(&r, db, room, killer, victim, now) else {
        return Ok(true);
    };
    let (Some(pk), Some(pv)) = (player(room, killer), player(room, victim)) else {
        return Ok(true);
    };
    if now < r.start
        || killer == victim
        || a.side == b.side
        || pv.hp > 0
        || pv.dead_at <= 0
        || pv.action != "dead"
        || in_base(pk.x, pk.y)
        || in_base(pv.x, pv.y)
        || now < a.protected_until
        || now < b.protected_until
    {
        return Ok(true);
    }
    let side = a.side.clone();
    let victim_points = b.points;
    let victim_streak = b.streak;
    let shutdown = b.streak >= 5;
    let attacker = json!({"n":a.name,"s":a.side});
    let target = json!({"n":b.name,"s":b.side});
    let k = killer.to_string();
    let v = victim.to_string();
    let receipt = format!("{victim}:{}", pv.dead_at);
    let room_row = r.rooms.get_mut(&inst).unwrap();
    if !room_row.deaths.insert(receipt) {
        return Ok(true);
    }
    let repeat = format!("{killer}:{victim}");
    let farm = room_row
        .repeat
        .get(&repeat)
        .is_some_and(|last| now.saturating_sub(*last) < ASSIST);
    room_row.repeat.insert(repeat, now);
    room_row
        .repeat
        .retain(|_, t| now.saturating_sub(*t) < DURATION);
    let contributors = room_row.hits.remove(&v).unwrap_or_default();
    let victim_m = r.members.get_mut(&v).unwrap();
    victim_m.last_death = pv.dead_at;
    victim_m.streak = 0;
    let mut points = BTreeMap::new();
    let mut streak = 0;
    if !farm {
        let m = r.members.get_mut(&k).unwrap();
        m.kills = m.kills.saturating_add(1);
        m.streak = m.streak.saturating_add(1);
        streak = m.streak;
        let gain = [6, 6, 8, 10, 12][rank(victim_points) - 1]
            + [3, 5, 8].iter().filter(|&&n| m.streak >= n).count() as u64
            + if shutdown { 6 } else { 0 };
        let before = m.points;
        add_score(&mut m.points, gain);
        points.insert(k.clone(), m.points - before);
        add_score(
            r.rooms
                .get_mut(&inst)
                .unwrap()
                .scores
                .entry(side.clone())
                .or_default(),
            gain,
        );
        for (aid, h) in contributors {
            if aid == k || aid == v || h.damage <= 0 || now.saturating_sub(h.at) > ASSIST {
                continue;
            }
            if let Some(m) = r
                .members
                .get_mut(&aid)
                .filter(|m| m.side == side && m.instance == inst)
            {
                m.assists = m.assists.saturating_add(1);
                let before = m.points;
                add_score(&mut m.points, 3);
                points.insert(aid.clone(), m.points - before);
                add_score(
                    r.rooms
                        .get_mut(&inst)
                        .unwrap()
                        .scores
                        .entry(side.clone())
                        .or_default(),
                    3,
                );
            }
        }
        if let Some(ch) = db.characters.get_mut(&killer) {
            object(&mut ch["record"]);
            ch["record"]["pvpKills"] = json!(number(&ch["record"]["pvpKills"]).saturating_add(1));
            super::liveops::record_progress(state, ch, "pvp", 1, now);
        }
    }
    save(db, &r)?;
    if !farm {
        for p in room.players.values() {
            let Some(ch) = db.characters.get(&p.account_id) else {
                continue;
            };
            if p.tx.is_closed()
                || admitted(&r, ch, MAP, &inst, now).is_none()
                || !state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|s| s.value() == &p.session_id)
            {
                continue;
            }
            if let Some(&n) = points.get(&p.account_id.to_string()).filter(|&&n| n > 0) {
                crate::ws::send_room_msg(&p.tx, "warPts", json!({"n":n}));
            }
            let relationship = if p.account_id == killer {
                1
            } else if p.account_id == victim {
                2
            } else {
                let related = |key: &str| {
                    let id = |c: &Value| {
                        c[key]
                            .as_str()
                            .or_else(|| c[key]["id"].as_str())
                            .filter(|s| !s.is_empty())
                            .map(str::to_owned)
                    };
                    let mine = id(ch);
                    mine.is_some()
                        && [killer, victim]
                            .iter()
                            .filter_map(|aid| db.characters.get(aid))
                            .any(|c| id(c) == mine)
                };
                if related("party") {
                    3
                } else if related("guild") {
                    4
                } else {
                    0
                }
            };
            let feed = |kind: &str, x: u64| {
                crate::ws::send_room_msg(
                    &p.tx,
                    "warFeed",
                    json!({"k":kind,"a":attacker,"b":target,"r":relationship,"x":x}),
                );
            };
            feed("kill", 0);
            if [3, 5, 8].contains(&streak) || (streak >= 10 && (streak - 10) % 5 == 0) {
                feed("streak", streak);
            }
            if shutdown {
                feed("shutdown", victim_streak);
            }
        }
    }
    Ok(true)
}

pub(crate) fn allow_monster_damage(
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    mid: &str,
    now: i64,
) -> bool {
    let Ok(Some((r, inst))) = current(db, aid, now) else {
        return false;
    };
    if room_instance(room) != Some(inst.as_str()) || now < r.start {
        return false;
    }
    let Some(p) = player(room, aid).filter(|p| living(p) && !in_base(p.x, p.y)) else {
        return false;
    };
    let m = &r.members[&aid.to_string()];
    let _ = p;
    r.rooms[&inst].objectives.iter().any(|(s, o)| {
        monster_id(&inst, s, o.life) == mid
            && o.hp > 0
            && now >= o.appears
            && now >= o.locked_until
            && o.side != m.side
    })
}
/// Apply once before generic monster HP subtraction, exactly as contest::monster_damage.
pub(crate) fn monster_damage(
    _state: &AppState,
    db: &mut PersistentDb,
    map: &str,
    inst: &str,
    aid: u64,
    monster: &mut MonsterInstance,
    proposed: i64,
    now: i64,
) -> Result<Option<i64>> {
    if map != MAP {
        return Ok(None);
    }
    if proposed <= 0 {
        return Ok(Some(0));
    }
    let Some((mut r, own_inst)) = current(db, aid, now)? else {
        return Ok(Some(0));
    };
    if inst != own_inst || now < r.start {
        return Ok(Some(0));
    }
    let a = aid.to_string();
    let side = r.members[&a].side.clone();
    let Some(ch) = db.characters.get(&aid) else {
        return Ok(Some(0));
    };
    if number(&ch["hp"]) == 0 {
        return Ok(Some(0));
    }
    let battle = r.rooms.get_mut(inst).unwrap();
    let Some((_, o)) = battle
        .objectives
        .iter_mut()
        .find(|(s, o)| monster_id(inst, s, o.life) == monster.id && o.kind == monster.kind)
    else {
        return Ok(Some(0));
    };
    if o.hp <= 0 || now < o.appears || now < o.locked_until || o.side == side {
        return Ok(Some(0));
    }
    let actual = proposed.min(o.hp).min(monster.hp.max(0));
    if actual <= 0 {
        return Ok(Some(0));
    }
    o.hp -= actual;
    monster.hp = o.hp;
    if o.hp == 0 {
        let feed_kind = if !o.flag.is_empty() {
            Some("flag")
        } else if o.kind.starts_with("warTuong") {
            Some("leadSlain")
        } else {
            None
        };
        let feed = feed_kind.map(|kind| ObjectiveFeed {
            kind: kind.into(),
            side: side.clone(),
            monster: o.kind.clone(),
        });
        add_score(&mut r.members.get_mut(&a).unwrap().points, o.points);
        add_score(battle.scores.entry(side.clone()).or_default(), o.points);
        if !o.flag.is_empty() {
            o.side = side;
            o.hp = o.max_hp;
            o.life += 1;
            o.locked_until = now + 20_000;
            monster.hp = o.hp;
        } else {
            if o.kind.starts_with("warTuong") {
                add_score(battle.scores.entry(side).or_default(), 60);
            }
            o.respawn_at = if o.respawn_ms > 0 {
                now + o.respawn_ms
            } else {
                i64::MAX
            };
            monster.respawn_at = i64::MAX;
            monster.respawn_ms = -1;
            monster.action = "dead".into();
        }
        if let Some(feed) = feed {
            // The objective's current HP/generation is the durable receipt;
            // this runtime ID cannot award or queue a second event.
            battle.pending_feed.insert(monster.id.clone(), feed);
        }
    }
    save(db, &r)?;
    Ok(Some(actual))
}
pub(crate) fn monster_can_attack_player(
    db: &PersistentDb,
    room: &MapRoom,
    kind: &str,
    aid: u64,
    now: i64,
) -> Option<bool> {
    if !is_map(&room.map_id) {
        return None;
    }
    let Some((r, inst)) = current(db, aid, now).ok().flatten() else {
        return Some(false);
    };
    let Some(p) = player(room, aid) else {
        return Some(false);
    };
    let m = &r.members[&aid.to_string()];
    Some(
        now >= r.start
            && room_instance(room) == Some(inst.as_str())
            && living(p)
            && !in_base(p.x, p.y)
            && now
                >= m.protected_until
                    .max(m.last_death.saturating_add(RESPAWN + PROTECTION))
            && r.rooms[&inst].objectives.values().any(|o| {
                o.kind == kind
                    && !o.side.is_empty()
                    && o.side != m.side
                    && o.hp > 0
                    && now >= o.appears
            }),
    )
}

/// War troops use the public fraction of the target's real maximum HP,
/// rather than their catalog's placeholder `atk: 10`. Apply this before
/// shield/damage-taken absorption, without ordinary attack-vs-defense loss.
pub(crate) fn monster_hit_amount(state: &AppState, kind: &str, target_max_hp: i64) -> Option<i64> {
    let fallback = match kind {
        "warBinhChinh" | "warBinhTa" => 1. / 90.,
        "warTinhChinh" | "warTinhTa" => 2. / 90.,
        "warTuongChinh" | "warTuongTa" => 0.04,
        "warKyThien" | "warKyDia" | "warKyNhan" => return Some(0),
        _ => return None,
    };
    let ratio = state
        .monsters_catalog
        .get(kind)
        .and_then(|d| d["hitPct"].as_f64())
        .filter(|n| n.is_finite() && *n > 0. && *n <= 0.04)
        .unwrap_or(fallback);
    Some(
        (target_max_hp.max(1) as f64 * ratio)
            .round()
            .clamp(1., i64::MAX as f64) as i64,
    )
}

fn spawn(state: &AppState, id: &str, o: &Objective) -> Result<MonsterInstance> {
    let d = state
        .monsters_catalog
        .get(&o.kind)
        .ok_or_else(|| anyhow!("Thiếu binh sĩ chiến trường."))?;
    Ok(MonsterInstance {
        id: id.into(),
        kind: o.kind.clone(),
        element: d["element"].as_str().unwrap_or("kim").into(),
        behavior: d["behavior"].as_str().unwrap_or("melee").into(),
        is_boss: false,
        is_world_boss: false,
        is_elite: false,
        x: o.x,
        y: o.y,
        spawn_x: o.x - 2.,
        spawn_y: o.y - 2.,
        spawn_w: 4.,
        spawn_h: 4.,
        patrol_x: o.x,
        patrol_y: o.y,
        next_patrol_at: 0,
        hp: o.hp,
        max_hp: o.max_hp,
        atk: d["atk"].as_i64().unwrap_or(10).max(1),
        def: d["def"].as_i64().unwrap_or(0),
        speed: d["speed"].as_f64().unwrap_or(0.),
        range: d["range"].as_f64().unwrap_or(2.),
        aggro_range: d["aggro"].as_f64().unwrap_or(0.),
        attack_ms: d["attackMs"].as_i64().unwrap_or(1500),
        respawn_ms: -1,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: vec![],
        gear_drop: None,
        loot_drop: None,
        abilities: d["abilities"].as_array().cloned().unwrap_or_default(),
        boss_phases: vec![],
        triggered_phases: vec![],
        ability_cooldowns: HashMap::new(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: false,
        action: if o.hp > 0 { "idle" } else { "dead" }.into(),
        target_session: None,
        last_attack_at: 0,
        respawn_at: if o.hp > 0 { 0 } else { i64::MAX },
        last_killer: String::new(),
        effects: HashMap::new(),
    })
}
/// Must run inside the existing durable room transaction. Offline time never
/// accrues attendance or hold points; native monsters are ledger projections.
pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<bool> {
    let Some(inst) = room_instance(room).map(str::to_owned) else {
        return Ok(false);
    };
    let start = window(now).start;
    let Some(mut r) = load(db, start)? else {
        let changed = !room.monsters.is_empty();
        room.monsters.clear();
        return Ok(changed);
    };
    if r.settled || now >= r.end || now < r.start - 300_000 {
        let changed = !room.monsters.is_empty();
        room.monsters.clear();
        return Ok(changed);
    }
    if !r.rooms.contains_key(&inst) {
        return Ok(false);
    }
    let mut observed = BTreeSet::new();
    let mut observed_sessions = Vec::new();
    for (sid, p) in &room.players {
        if !state
            .active_sessions
            .get(&p.account_id)
            .is_some_and(|s| s.value() == sid)
            || p.session_id != *sid
            || p.tx.is_closed()
        {
            continue;
        }
        let Some(ch) = db.characters.get(&p.account_id) else {
            continue;
        };
        if ch[META]["aid"] != p.account_id || admitted(&r, ch, MAP, &inst, now).is_none() {
            continue;
        }
        let a = p.account_id.to_string();
        let m = r.members.get_mut(&a).unwrap();
        let from = m.last_seen.max(r.start);
        let delta = now.saturating_sub(from);
        if m.last_seen > 0 && now >= r.start && delta <= 2500 {
            m.stay = m.stay.saturating_add(delta).min(DURATION);
        }
        m.last_seen = now;
        if p.dead_at > m.last_death {
            m.last_death = p.dead_at;
            m.streak = 0;
        }
        observed.insert(a);
        observed_sessions.push(sid.clone());
    }
    let b = r.rooms.get_mut(&inst).unwrap();
    if now >= r.start && now >= b.next_hold {
        // No catch-up for a stopped room or server; at most one live interval.
        if now - b.next_hold <= 2500 && !observed.is_empty() {
            for o in b
                .objectives
                .values()
                .filter(|o| !o.flag.is_empty() && !o.side.is_empty())
            {
                add_score(b.scores.entry(o.side.clone()).or_default(), 1);
            }
        }
        b.next_hold = now + HOLD;
    }
    b.hits.retain(|_, hs| {
        hs.retain(|_, h| now.saturating_sub(h.at) <= ASSIST);
        !hs.is_empty()
    });
    for o in b.objectives.values_mut() {
        if o.hp == 0 && o.respawn_ms > 0 && now >= o.respawn_at {
            o.hp = o.max_hp;
            o.life += 1;
            o.respawn_at = 0;
        }
    }
    let expected: BTreeSet<_> = b
        .objectives
        .iter()
        .filter(|(_, o)| now >= o.appears && now >= r.start)
        .map(|(s, o)| monster_id(&inst, s, o.life))
        .collect();
    let before = room.monsters.len();
    room.monsters.retain(|id, _| expected.contains(id));
    let mut changed = before != room.monsters.len();
    for (s, o) in &b.objectives {
        if now < o.appears || now < r.start {
            continue;
        }
        let id = monster_id(&inst, s, o.life);
        if let Some(m) = room.monsters.get_mut(&id) {
            if m.hp != o.hp {
                m.hp = o.hp;
                changed = true;
            }
            m.respawn_ms = -1;
            m.respawn_at = if o.hp > 0 { 0 } else { i64::MAX };
        } else {
            room.monsters.insert(id.clone(), spawn(state, &id, o)?);
            changed = true;
        }
    }
    room.zones
        .insert("war:round".into(), json!({"round":r.start,"endsAt":r.end}));
    let feed = if observed_sessions.is_empty() {
        BTreeMap::new()
    } else {
        std::mem::take(&mut b.pending_feed)
    };
    save(db, &r)?;
    // The room transaction buffers these sends until the objective state and
    // queue removal both commit. Failed commits leave the durable queue intact.
    for event in feed.values() {
        for sid in &observed_sessions {
            if let Some(p) = room.players.get(sid) {
                crate::ws::send_room_msg(
                    &p.tx,
                    "warFeed",
                    json!({"k":event.kind,"a":{"s":event.side},"b":{"m":event.monster}}),
                );
            }
        }
    }
    Ok(changed)
}

// Exact public gl("war", level, 400, element, 0) values, grouped by each
// breakpoint. The public floor scales these rows and creates a bound split.
fn materials(level: i64) -> (f64, f64) {
    match level {
        0..=23 => (0., 0.),
        24..=27 => (9.780796542142635, 3.487891324482865),
        28..=32 => (8.712486187845304, 3.526350497237569),
        33..=36 => (9.258914453754194, 3.506679079664849),
        37..=41 => (9.840801428904246, 3.485731148559447),
        42..=46 => (5.209386326865915, 3.6524620922328275),
        47..=51 => (3.4618077640531717, 3.715374920494086),
        52..=55 => (3.295578807239799, 3.7213591629393674),
        56..=60 => (4.5502586276934744, 3.676190689403035),
        61..=64 => (5.175612069626043, 3.653677965493463),
        65..=69 => (5.39957260436282, 3.6456153862429383),
        70..=73 => (5.7464323644947815, 3.6331284348781883),
        74..=78 => (5.66743167582299, 3.6359724596703717),
        79..=82 => (6.365216919101642, 3.610852190912341),
        83..=87 => (6.8300106528686655, 3.5941196164967284),
        88..=91 => (8.205443645816304, 3.544604028750613),
        92..=96 => (9.249939560583597, 3.507002175818991),
        _ => (7.828825804964214, 3.5581622710212883),
    }
}
fn xp(level: i64, kills: f64) -> i64 {
    let l = level as f64;
    let rate = if l <= 18. {
        30. + 13. * l / 18.
    } else if l <= 27. {
        43. + 5. * (l - 18.) / 9.
    } else if l <= 36. {
        48. + 14. * (l - 27.) / 9.
    } else if l <= 45. {
        62. - 2. * (l - 36.) / 9.
    } else {
        60.
    };
    (kills * rate / 15. * (300. + 9. * l)).round() as i64
}
fn append_mail(
    ch: &mut Value,
    id: &str,
    subject: &str,
    items: Vec<Value>,
    tu_vi: i64,
    now: i64,
) -> Result<()> {
    ensure!(
        ch["mail"].is_null() || ch["mail"].is_array(),
        "Hộp thư không hợp lệ."
    );
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    let mail = ch["mail"].as_array_mut().unwrap();
    if !mail.iter().any(|m| m["id"] == id) {
        mail.push(json!({"id":id,"from":"Chính Tà Chi Chiến","subject":subject,"body":"Chiến công và thời gian tham chiến do máy chủ ghi nhận. Phần thưởng chỉ cấp một lần.","at":now,"expires":now+30*DAY,"items":items,"tuVi":tu_vi,"claimed":false,"read":false}));
    }
    Ok(())
}
fn reward_items(state: &AppState, m: &Member, outcome: &str, now: i64) -> Result<Vec<Value>> {
    let mut rng = rand::thread_rng();
    reward_items_with_random(state, m, outcome, now, || rng.gen::<f64>())
}
fn reward_items_with_random(
    state: &AppState,
    m: &Member,
    outcome: &str,
    now: i64,
    mut random: impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    let kills = match outcome {
        "win" => 400.,
        "draw" => 300.,
        _ => 250.,
    };
    let huan = if m.points == 0 {
        0
    } else {
        ((match outcome {
            "win" => 8,
            "draw" => 6,
            _ => 4,
        } + ((m.points / 4).min(10))) as f64
            * if m.ticket { 0.5 } else { 1. })
        .round()
        .max(1.) as i64
    };
    let mut items = vec![
        json!({"id":format!("gem_{}_{}",m.element,if outcome=="win"{2}else{1}),"qty":if outcome=="draw"{2}else{1}}),
    ];
    if huan > 0 {
        items.push(json!({"id":"chienHuan","qty":huan}));
    }
    let (a, b) = materials(m.level);
    let mut rounded = |x: f64| x.floor() as i64 + i64::from(random() < x.fract());
    let multiplier = if b > 0. { b / 3.3 } else { 1. };
    let mut bound = Vec::new();
    for (id, amount) in [("yeuHuyet", a), ("tayPhachDan", b)] {
        let qty = rounded(amount * kills / 400.);
        if qty > 0 {
            let bound_qty = if multiplier > 1. {
                qty - rounded(qty as f64 / multiplier).min(qty)
            } else {
                0
            };
            if qty > bound_qty {
                items.push(json!({"id":id,"qty":qty-bound_qty}));
            }
            if bound_qty > 0 {
                bound.push(json!({"id":id,"qty":bound_qty,"bound":true}));
            }
        }
    }
    for e in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|e| e["kind"] == "exchange" && super::shop::event_window(e, now).is_some())
    {
        if e["regions"]
            .as_array()
            .is_some_and(|r| !r.iter().any(|x| x == "global"))
        {
            continue;
        }
        if let (Some(id), Some(chance)) = (
            e["exchange"]["token"].as_str(),
            e["exchange"]["chance"]
                .as_f64()
                .filter(|x| x.is_finite() && *x >= 0. && *x <= 1.),
        ) {
            let qty = rounded(kills * chance);
            if qty > 0 {
                items.push(json!({"id":id,"qty":qty}));
            }
        }
    }
    items.extend(bound);
    ensure!(
        items.iter().all(|i| i["id"]
            .as_str()
            .is_some_and(|id| state.items_catalog.contains_key(id))),
        "Thiếu vật phẩm thưởng chiến trường."
    );
    Ok(items)
}
fn settle_week(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<bool> {
    let mut weeks: BTreeMap<String, BTreeMap<String, u64>> = BTreeMap::new();
    for (k, v) in &db.liveops_state {
        if k.starts_with(WEEK_PREFIX) && v["settled"] != true {
            let w = k.trim_start_matches(WEEK_PREFIX);
            ensure!(!week_is_retired(db, w)?, "Tuần chiến trường đã lưu trữ.");
            if w < super::quest_progress::periods(now).1.as_str() {
                let rows: BTreeMap<String, u64> = serde_json::from_value(v["points"].clone())
                    .map_err(|_| anyhow!("Chiến công tuần không hợp lệ."))?;
                weeks.insert(w.into(), rows);
            }
        }
    }
    let changed = !weeks.is_empty();
    for (week, rows) in weeks {
        let mut rows: Vec<_> = rows.into_iter().filter(|(_, p)| *p > 0).collect();
        rows.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(&b.0)));
        let end = chrono::NaiveDate::parse_from_str(week.trim_start_matches('W'), "%Y-%m-%d")
            .ok()
            .and_then(|d| d.and_hms_opt(0, 0, 0))
            .map(|d| d.and_utc().timestamp_millis() - VN + 14 * DAY)
            .ok_or_else(|| anyhow!("Tuần chiến trường không hợp lệ."))?;
        for (index, (a, _)) in rows.iter().take(10).enumerate() {
            if let Some(ch) = a
                .parse::<u64>()
                .ok()
                .and_then(|a| db.characters.get_mut(&a))
            {
                let receipt = format!("warweek:{week}");
                if ch["_warWeeklyReceipt"] == receipt {
                    continue;
                }
                let qty = match index {
                    0 => 40,
                    1 => 30,
                    2 => 25,
                    _ => 15,
                };
                append_mail(
                    ch,
                    &receipt,
                    &format!("Chiến công tuần — hạng {}", index + 1),
                    vec![json!({"id":"chienHuan","qty":qty})],
                    0,
                    now,
                )?;
                if index < 3 && now < end {
                    let title = ["ctChienThan", "ctChienVuong", "ctChienKiet"][index];
                    object(&mut ch["titles"]);
                    if !ch["titles"]["own"].is_array() {
                        ch["titles"]["own"] = json!([]);
                    }
                    ch["titles"]["own"].as_array_mut().unwrap().retain(|id| {
                        !["ctChienThan", "ctChienVuong", "ctChienKiet"]
                            .iter()
                            .any(|title| id == title)
                    });
                    if !ch["titles"]["own"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .any(|t| t == title)
                    {
                        ch["titles"]["own"]
                            .as_array_mut()
                            .unwrap()
                            .push(json!(title));
                    }
                    ch["_warTitle"] =
                        json!({"id":title,"until":end,"bonus":([0.01,0.007,0.005][index])});
                    state.recalculate_character_stats(ch);
                }
                ch["_warWeeklyReceipt"] = json!(receipt);
            }
        }
        db.liveops_state
            .get_mut(&format!("{WEEK_PREFIX}{week}"))
            .unwrap()["settled"] = json!(true);
    }
    Ok(changed)
}
pub(crate) fn title_bonus(ch: &Value, now: i64) -> f64 {
    if ch["_warTitle"]["until"].as_i64().is_some_and(|n| now < n) {
        ch["_warTitle"]["bonus"]
            .as_f64()
            .unwrap_or(0.)
            .clamp(0., 0.01)
    } else {
        0.
    }
}
pub(crate) fn expire(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<bool> {
    let mut starts = Vec::new();
    for (k, v) in &db.liveops_state {
        if k.starts_with(PREFIX) && v["settled"] != true {
            let start = k
                .trim_start_matches(PREFIX)
                .parse::<i64>()
                .map_err(|_| anyhow!("Đợt chiến trường không hợp lệ."))?;
            if now >= start + DURATION {
                starts.push(start);
            }
        }
    }
    starts.sort_unstable();
    let mut changed = false;
    for start in starts {
        let mut r = load(db, start)?.ok_or_else(|| anyhow!("Thiếu đợt chiến trường."))?;
        if r.settled {
            continue;
        }
        for m in r.members.values_mut() {
            if result(&r.rooms[&m.instance].scores) == Some(m.side.as_str()) {
                add_score(&mut m.points, 60);
            }
        }
        let week = super::quest_progress::periods(start).1;
        ensure!(
            !week_is_retired(db, &week)?,
            "Tuần chiến trường đã lưu trữ."
        );
        let wk = format!("{WEEK_PREFIX}{week}");
        let mut weekly = db
            .liveops_state
            .get(&wk)
            .cloned()
            .unwrap_or_else(|| json!({"points":{},"settled":false}));
        ensure!(
            weekly["points"].is_object() && weekly["settled"] != true,
            "Chiến công tuần đã chốt."
        );
        let top = board(&r, None);
        for (a, m) in &r.members {
            let Some(ch) = a
                .parse::<u64>()
                .ok()
                .and_then(|aid| db.characters.get_mut(&aid))
            else {
                continue;
            };
            let receipt = format!("war:{}", r.start);
            if ch["_warLastReceipt"]
                .as_i64()
                .is_some_and(|last| last >= r.start)
            {
                continue;
            }
            // Winner's ranking bonus cannot qualify an absent participant.
            let personal = m.points.saturating_sub(
                if result(&r.rooms[&m.instance].scores) == Some(m.side.as_str()) {
                    60
                } else {
                    0
                },
            );
            let elapsed = r.end - m.joined.max(r.start);
            let eligible = m.stay.saturating_mul(4) >= elapsed.saturating_mul(3)
                && (personal > 0 || m.stay >= 120_000);
            if eligible {
                let outcome = match result(&r.rooms[&m.instance].scores) {
                    Some(s) if s == m.side => "win",
                    Some(_) => "lose",
                    None => "draw",
                };
                let pos = top.iter().position(|(id, _)| id == a).unwrap_or(top.len()) + 1;
                let multiplier = if pos == 1 {
                    2.
                } else if pos <= 3 {
                    1.6
                } else if pos <= 10 {
                    1.3
                } else {
                    1.
                };
                let kills = match outcome {
                    "win" => 400.,
                    "draw" => 300.,
                    _ => 250.,
                };
                let items = reward_items(state, m, outcome, r.end)?;
                append_mail(
                    ch,
                    &receipt,
                    &format!("Chính Tà Chi Chiến — hạng {pos}"),
                    items,
                    (xp(m.level, kills) as f64 * 0.5 * multiplier).round() as i64,
                    now,
                )?;
                super::liveops::record_progress(state, ch, "war", 1, now);
                object(&mut ch["record"]);
                object(&mut ch["record"]["act"]);
                object(&mut ch["record"]["act"]["war"]);
                ch["record"]["act"]["war"]["n"] =
                    json!(number(&ch["record"]["act"]["war"]["n"]) + 1);
                if outcome == "win" {
                    ch["record"]["act"]["war"]["w"] =
                        json!(number(&ch["record"]["act"]["war"]["w"]) + 1);
                }
                if ch["warWk"]["wk"] != week {
                    let last = if ch["warWk"].is_object() {
                        json!({"wk":ch["warWk"]["wk"],"pts":ch["warWk"]["pts"]})
                    } else {
                        Value::Null
                    };
                    ch["warWk"] = json!({"wk":week,"pts":0,"last":last});
                }
                ch["warWk"]["pts"] =
                    json!(number(&ch["warWk"]["pts"]).saturating_add(m.points as i64));
                weekly["points"][a] =
                    json!(number(&weekly["points"][a]).saturating_add(m.points as i64));
            }
            ch["_warLastReceipt"] = json!(r.start);
        }
        r.settled = true;
        save(db, &r)?;
        db.liveops_state.insert(wk, weekly);
        changed = true;
    }
    changed |= settle_week(state, db, now)?;
    for ch in db.characters.values_mut() {
        if ch["_warTitle"].is_object() && number(&ch["_warTitle"]["until"]) <= now {
            let title = ch["_warTitle"]["id"].clone();
            if let Some(own) = ch["titles"]["own"].as_array_mut() {
                own.retain(|v| v != &title);
            }
            if ch["titles"]["on"] == title {
                ch["titles"]["on"] = json!("");
            }
            ch.as_object_mut().unwrap().remove("_warTitle");
            state.recalculate_character_stats(ch);
            changed = true;
        }
    }
    changed |= prune_week_history(db, now)?;
    // Mail and per-character receipts outlive these bounded runtime journals.
    db.liveops_state.retain(|k, v| {
        !(k.starts_with(PREFIX) && v["settled"] == true && number(&v["end"]) < now - 35 * DAY)
    });
    Ok(changed)
}

/// Public Khí Thế: the outnumbered side's offense and defense improve up to
/// 1.4. A 0.5 common hit scale gives doubled effective battlefield health.
pub(crate) fn damage_multiplier(
    db: &PersistentDb,
    room: &MapRoom,
    attacker: u64,
    target: u64,
    now: i64,
) -> f64 {
    let Some((r, inst)) = current(db, attacker, now).ok().flatten() else {
        return 1.;
    };
    if room_instance(room) != Some(inst.as_str()) {
        return 1.;
    }
    let Some((a, b)) = pair(&r, db, room, attacker, target, now) else {
        return 1.;
    };
    let count = |s: &str| {
        r.members
            .iter()
            .filter(|(aid, m)| {
                m.instance == inst
                    && m.side == s
                    && aid
                        .parse::<u64>()
                        .ok()
                        .and_then(|a| player(room, a))
                        .is_some_and(living)
            })
            .count() as f64
    };
    let bonus = |s: &str| {
        let own = count(s);
        let enemy = count(other(s));
        if own > 0. && enemy > own {
            (1. + 0.2 * (enemy / own - 1.)).min(1.4)
        } else {
            1.
        }
    };
    0.5 * bonus(&a.side) / bonus(&b.side)
}

#[cfg(test)]
#[path = "war_tests.rs"]
mod tests;
