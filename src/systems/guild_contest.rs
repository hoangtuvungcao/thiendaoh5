//! Local, authoritative Tiên Minh / Thần Tướng rounds. The archived public
//! client supplies definitions and presentation only; damage, membership,
//! ranks, daily reward receipts and auction sources belong to this ledger.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use anyhow::{anyhow, ensure, Result};
use rand::Rng;
use serde_json::{json, Map, Value};
use std::collections::HashMap;

const DAY: i64 = 86_400_000;
const WEEK: i64 = 7 * DAY;
const VN: i64 = 25_200_000;
const META: &str = "_guildContest";
const TIERS: [(i64, i64); 4] = [(20, 39), (40, 59), (60, 79), (80, 98)];
const IDS: [&str; 2] = ["tienMinh", "thanTuong"];
// maps.X, evaluated at each public level; tongVan.kr divides real damage by
// this standard attack, rather than the attack of the account submitting it.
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
// Public maps.Q(minhChuLangTieu, level); all seven contest bosses share this
// base attack and defense. Keep their real catalog abilities and phase rules.
const BOSS_ATK: [i64; 99] = [
    8, 12, 16, 20, 24, 27, 31, 34, 37, 65, 68, 75, 82, 90, 98, 107, 124, 144, 220, 240, 262, 285,
    310, 317, 324, 331, 337, 426, 462, 500, 541, 585, 632, 683, 738, 797, 1035, 1105, 1179, 1258,
    1342, 1431, 1525, 1625, 1731, 2180, 2347, 2525, 2717, 2923, 3144, 3381, 3635, 3908, 4906, 5273,
    5667, 6090, 6543, 7029, 7551, 8110, 8710, 10829, 11753, 12755, 13839, 15014, 16287, 17665,
    19158, 20775, 25914, 28026, 30308, 32774, 35437, 38314, 41422, 44779, 48405, 60092, 65847,
    72149, 79048, 86601, 94869, 103920, 113826, 124669, 155670, 173447, 193243, 215288, 239835,
    267167, 297599, 331481, 334369,
];
const BOSS_DEF: [i64; 99] = [
    5, 8, 11, 14, 18, 21, 24, 27, 30, 50, 53, 56, 59, 62, 66, 69, 72, 75, 94, 98, 101, 104, 107,
    110, 114, 117, 120, 139, 142, 146, 149, 152, 155, 159, 162, 165, 184, 187, 191, 194, 197, 200,
    203, 207, 210, 229, 232, 235, 239, 242, 245, 248, 251, 255, 274, 277, 280, 283, 287, 290, 293,
    296, 299, 319, 322, 325, 328, 331, 335, 338, 341, 344, 363, 367, 370, 373, 376, 379, 383, 386,
    389, 408, 411, 415, 418, 421, 424, 427, 431, 434, 453, 456, 460, 463, 466, 469, 472, 476, 479,
];

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
struct Window {
    start: i64,
    end: i64,
    phase: &'static str,
}

fn definition(id: &str) -> Result<(&'static str, i64, &'static [(&'static str, f64, f64)])> {
    match id {
        "tienMinh" => Ok(("tienMinhDai", 900_000, &[("minhChuLangTieu", 32., 20.)])),
        "thanTuong" => Ok((
            "phongThanCoDia",
            1_800_000,
            &[
                ("thanTuongThietKy", 14., 12.),
                ("thanTuongXaNhat", 50., 12.),
                ("thanTuongPhaTran", 8., 30.),
                ("thanTuongSongThuong", 56., 30.),
                ("thanTuongHuyenGiap", 18., 44.),
                ("thanTuongNguLoi", 46., 44.),
            ],
        )),
        _ => Err(anyhow!("Hoạt động tông môn không tồn tại.")),
    }
}

fn window(id: &str, now: i64) -> Result<Window> {
    let (_, duration, _) = definition(id)?;
    let slots: &[(i64, i64)] = if id == "tienMinh" {
        &[(DAY, 48_600_000), (DAY, 70_200_000)]
    } else {
        &[
            (DAY, 55_800_000),
            (WEEK, 334_800_000),
            (WEEK, 421_200_000),
            (WEEK, 594_000_000),
            (WEEK, 162_000_000),
        ]
    };
    let local = now.saturating_add(VN);
    let mut candidates = Vec::new();
    for &(period, offset) in slots {
        let n = (local - offset).div_euclid(period);
        for delta in [0, 1] {
            let start = (n + delta) * period + offset - VN;
            let end = start + duration;
            if now < end {
                candidates.push(Window {
                    start,
                    end,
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
    candidates.sort_by_key(|w| {
        (
            match w.phase {
                "live" => 0,
                "announce" => 1,
                _ => 2,
            },
            w.start,
        )
    });
    candidates
        .into_iter()
        .next()
        .ok_or_else(|| anyhow!("Chưa có lịch hoạt động."))
}

fn key(id: &str, start: i64) -> String {
    format!("contest:{id}:{start}")
}
fn number(v: &Value) -> i64 {
    v.as_i64().unwrap_or(0).max(0)
}
fn score(v: &Value) -> f64 {
    v.as_f64()
        .filter(|v| v.is_finite() && *v >= 0.)
        .unwrap_or(0.)
}
fn points(v: &Value) -> i64 {
    score(v).floor().min(9_007_199_254_740_991.) as i64
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn level(ch: &Value) -> i64 {
    super::inventory_smith::character_level(ch).clamp(0, 98)
}
fn tier(id: &str, lv: i64) -> Option<usize> {
    if id == "thanTuong" {
        Some(0)
    } else if lv < 20 {
        None
    } else {
        Some(TIERS.iter().position(|&(_, max)| lv <= max).unwrap_or(3))
    }
}
fn instance(id: &str, tier: usize) -> String {
    if id == "thanTuong" {
        "all".into()
    } else {
        format!("t{}", tier + 1)
    }
}
fn tier_of(id: &str, inst: &str) -> Option<usize> {
    if id == "thanTuong" {
        (inst == "all").then_some(0)
    } else {
        match inst {
            "t1" => Some(0),
            "t2" => Some(1),
            "t3" => Some(2),
            "t4" => Some(3),
            _ => None,
        }
    }
}
pub(crate) fn is_contest_map(map: &str) -> bool {
    matches!(map, "tienMinhDai" | "phongThanCoDia")
}
fn id_for_map(map: &str) -> Option<&'static str> {
    match map {
        "tienMinhDai" => Some("tienMinh"),
        "phongThanCoDia" => Some("thanTuong"),
        _ => None,
    }
}
pub(crate) fn instance_for_room(room: &MapRoom) -> Option<String> {
    let id = id_for_map(&room.map_id)?;
    let tail = room
        .room_id
        .strip_prefix(&format!("room_{}_", room.map_id))?;
    let inst = tail.split('_').next()?;
    tier_of(id, inst).map(|_| inst.to_owned())
}

fn membership<'a>(db: &'a PersistentDb, aid: u64, ch: &Value) -> Option<&'a Value> {
    db.guilds.iter().find(|g| {
        g["id"].is_string()
            && g["id"] == ch["guild"]
            && g["members"]
                .as_array()
                .is_some_and(|m| m.iter().any(|m| m["aid"] == aid))
    })
}
fn live_round<'a>(db: &'a PersistentDb, ch: &Value, now: i64) -> Option<&'a Value> {
    let id = ch[META]["id"].as_str()?;
    let w = window(id, now).ok()?;
    let saved = ch[META]["round"].as_i64()?;
    if saved != w.start
        || w.phase == "idle"
        || ch[META]["instance"] != ch["instance"]
        || ch["map"] != definition(id).ok()?.0
    {
        return None;
    }
    let r = db.liveops_state.get(&key(id, saved))?;
    (r["settled"] != true && now < r["end"].as_i64().unwrap_or(0)).then_some(r)
}
pub(crate) fn valid_instance(
    db: &PersistentDb,
    ch: &Value,
    map: &str,
    inst: &str,
    now: i64,
) -> bool {
    let Some(r) = live_round(db, ch, now) else {
        return false;
    };
    let Some(aid) = ch[META]["aid"].as_u64() else {
        return false;
    };
    valid_member(db, r, aid, ch, map, inst)
}
fn valid_member(db: &PersistentDb, r: &Value, aid: u64, ch: &Value, map: &str, inst: &str) -> bool {
    let id = r["id"].as_str().unwrap_or("");
    let m = &r["members"][aid.to_string()];
    let Some(g) = membership(db, aid, ch) else {
        return false;
    };
    ch["map"] == map
        && ch["instance"] == inst
        && definition(id).is_ok_and(|d| d.0 == map)
        && tier_of(id, inst).is_some()
        && m["instance"] == inst
        && m["guild"] == g["id"]
        && ch[META]["aid"] == aid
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
        .any(|k| m[*k] == true)
            && m["hoangLang"].is_null()
    })
}
fn return_location(state: &AppState, ch: &Value) -> Value {
    let saved = &ch[META]["return"];
    if let Some(map) = saved["map"].as_str().filter(|map| ordinary(state, map)) {
        let def = &state.maps[map];
        if saved["instance"].as_str().is_none_or(str::is_empty)
            && saved["x"]
                .as_f64()
                .is_some_and(|x| x.is_finite() && x >= 0. && x < def["w"].as_f64().unwrap_or(0.))
            && saved["y"]
                .as_f64()
                .is_some_and(|y| y.is_finite() && y >= 0. && y < def["h"].as_f64().unwrap_or(0.))
        {
            return saved.clone();
        }
    }
    json!({"map":"vanKhe","instance":"","x":state.maps["vanKhe"]["spawn"][0].as_f64().unwrap_or(11.5),"y":state.maps["vanKhe"]["spawn"][1].as_f64().unwrap_or(16.5)})
}
fn move_to(ch: &mut Value, loc: &Value) {
    for k in ["map", "instance", "x", "y"] {
        ch[k] = loc[k].clone();
    }
}
pub(crate) fn leave(state: &AppState, db: &mut PersistentDb, aid: u64, _now: i64) -> Result<bool> {
    let Some(ch) = db.characters.get_mut(&aid) else {
        return Ok(false);
    };
    if !ch[META].is_object() && !ch["map"].as_str().is_some_and(is_contest_map) {
        return Ok(false);
    }
    let loc = return_location(state, ch);
    move_to(ch, &loc);
    if let Some(obj) = ch.as_object_mut() {
        obj.remove(META);
    }
    Ok(true)
}
pub(crate) fn resume(state: &AppState, db: &mut PersistentDb, aid: u64, now: i64) -> Result<bool> {
    let Some(ch) = db.characters.get(&aid) else {
        return Ok(false);
    };
    if !ch[META].is_object() && !ch["map"].as_str().is_some_and(is_contest_map) {
        return Ok(false);
    }
    if valid_instance(
        db,
        ch,
        ch["map"].as_str().unwrap_or(""),
        ch["instance"].as_str().unwrap_or(""),
        now,
    ) {
        return Ok(false);
    }
    leave(state, db, aid, now)
}

fn room_level(round: &Value, id: &str, inst: &str) -> i64 {
    let mut levels: Vec<_> = round["members"]
        .as_object()
        .into_iter()
        .flatten()
        .filter(|(_, m)| m["instance"] == inst)
        .map(|(_, m)| number(&m["level"]).clamp(0, 98))
        .collect();
    if id == "thanTuong" {
        levels.sort_unstable();
        return levels.get(levels.len() * 3 / 4).copied().unwrap_or(20);
    }
    let t = tier_of(id, inst).unwrap_or(0);
    let (min, max) = TIERS[t];
    if levels.is_empty() {
        (min + max + 1) / 2
    } else {
        ((levels.iter().sum::<i64>() as f64 / levels.len() as f64).round() as i64).clamp(min, max)
    }
}
fn ensure_room(state: &AppState, round: &mut Value, id: &str, inst: &str) -> Result<()> {
    if let Some(monsters) = round["rooms"][inst]["monsters"].as_object() {
        // Assemble the public roster scale while players are gathering. Freeze
        // it at the first attempted hit so late arrivals cannot dilute a
        // general's finite score pool or heal a boss already under attack.
        if monsters.values().any(|m| {
            number(&m["firstAt"]) > 0
                || m["dead"] == true
                || number(&m["hp"]) != number(&m["maxHp"])
                || m["damage"].as_object().is_some_and(|d| !d.is_empty())
        }) {
            return Ok(());
        }
    }
    let lv = room_level(round, id, inst);
    let n = round["members"]
        .as_object()
        .map_or(0, |m| m.values().filter(|m| m["instance"] == inst).count())
        .max(1);
    let hp = STANDARD_ATK[lv as usize]
        .saturating_mul(if id == "tienMinh" {
            2400 + 700 * n as i64
        } else {
            300 + 200 * n.min(100) as i64
        })
        .max(1);
    let mut monsters = Map::new();
    for &(kind, x, y) in definition(id)?.2 {
        ensure!(
            state.monsters_catalog.contains_key(kind),
            "Thiếu dữ liệu Thần Tướng."
        );
        monsters.insert(kind.into(),json!({"kind":kind,"x":x,"y":y,"hp":hp,"maxHp":hp,"firstAt":0,"damage":{},"dead":false}));
    }
    round["rooms"][inst] = json!({"level":lv,"monsters":monsters});
    Ok(())
}
fn make_round(id: &str, w: Window) -> Value {
    json!({"v":1,"id":id,"round":w.start,"start":w.start,"end":w.end,"settled":false,"members":{},"guilds":{},"bonus":{},"bossWins":{},"rooms":{}})
}

fn board(round: &Value) -> Vec<Value> {
    let mut scores: HashMap<String, f64> = HashMap::new();
    for m in round["members"]
        .as_object()
        .into_iter()
        .flatten()
        .map(|(_, m)| m)
    {
        if let Some(g) = m["guild"].as_str() {
            *scores.entry(g.into()).or_default() += score(&m["pts"]);
        }
    }
    for (g, n) in round["bonus"].as_object().into_iter().flatten() {
        *scores.entry(g.clone()).or_default() += score(n);
    }
    let mut top:Vec<_>=scores.into_iter().map(|(g,pts)|json!({"id":g,"name":round["guilds"][&g]["name"],"emblem":round["guilds"][&g]["emblem"],"pts":pts.floor() as i64,"bosses":number(&round["bossWins"][&g])})).collect();
    top.sort_by(|a, b| {
        number(&b["pts"])
            .cmp(&number(&a["pts"]))
            .then_with(|| number(&b["bosses"]).cmp(&number(&a["bosses"])))
            .then_with(|| a["id"].as_str().cmp(&b["id"].as_str()))
    });
    for (i, row) in top.iter_mut().enumerate() {
        row["rank"] = json!(i + 1);
    }
    top
}
fn personal_rank(round: &Value, aid: u64) -> usize {
    let mut rows: Vec<_> = round["members"]
        .as_object()
        .into_iter()
        .flatten()
        .filter_map(|(id, m)| Some((id.parse::<u64>().ok()?, points(&m["pts"]))))
        .collect();
    rows.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(&b.0)));
    rows.iter()
        .position(|(id, _)| *id == aid)
        .map_or(0, |i| i + 1)
}
fn mine(round: &Value, aid: u64) -> Value {
    let m = &round["members"][aid.to_string()];
    if !m.is_object() {
        return Value::Null;
    }
    let guild_rank = board(round)
        .iter()
        .position(|g| g["id"] == m["guild"])
        .map(|i| i + 1);
    json!({"rank":personal_rank(round,aid),"pts":points(&m["pts"]),"guildRank":guild_rank})
}
pub(crate) fn view(
    _state: &AppState,
    db: &PersistentDb,
    aid: u64,
    id: &str,
    now: i64,
) -> Result<Value> {
    let w = window(id, now)?;
    let ch = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let r = db.liveops_state.get(&key(id, w.start));
    let inst = instance(id, tier(id, level(ch)).unwrap_or(0));
    let last = db
        .liveops_state
        .values()
        .filter(|r| r["id"] == id && r["settled"] == true && r["v"] == 1)
        .max_by_key(|r| r["round"].as_i64().unwrap_or(0));
    let top = r.map(board).unwrap_or_default();
    let own = r.map(|r| mine(r, aid)).unwrap_or(Value::Null);
    let guild = top.iter().find(|g| g["id"] == ch["guild"]).cloned();
    let closed: Vec<_> = if id == "thanTuong" && r.is_some_and(|r| all_dead(r, id)) {
        vec![0]
    } else {
        vec![]
    };
    let bosses:Vec<_>=definition(id)?.2.iter().map(|&(kind,_,_)|json!({"id":kind,"dead":r.is_some_and(|r|r["rooms"][&inst]["monsters"][kind]["dead"]==true)})).collect();
    let room_level = r
        .and_then(|r| r["rooms"][&inst]["level"].as_i64())
        .unwrap_or_else(|| {
            if id == "thanTuong" {
                20
            } else {
                let (a, b) = TIERS[tier(id, level(ch)).unwrap_or(0)];
                (a + b + 1) / 2
            }
        });
    Ok(
        json!({"id":id,"phase":w.phase,"startsAt":w.start,"endsAt":w.end,"closed":closed,"level":room_level,"top":top,"me":own,"guild":guild,"bosses":bosses,"last":last.map(|r|json!({"round":r["round"],"top":r["top"],"mine":mine(r,aid)}))}),
    )
}

pub(crate) fn handles(msg: &str) -> bool {
    matches!(msg, "contestInfo" | "contestJoin")
}
pub(crate) fn action(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<Value> {
    ensure!(handles(msg), "Thao tác hoạt động không hợp lệ.");
    let id = data["id"]
        .as_str()
        .ok_or_else(|| anyhow!("Hoạt động không hợp lệ."))?;
    let w = window(id, now)?;
    if msg == "contestInfo" {
        return view(state, db, aid, id, now);
    }
    ensure!(
        w.phase == "live" || w.phase == "announce",
        "Hoạt động chưa mở."
    );
    let actor = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    let g = membership(db, aid, &actor)
        .ok_or_else(|| anyhow!("Chưa gia nhập tông môn."))?
        .clone();
    ensure!(
        number(&actor["hp"]) > 0
            && number(&actor["deadAt"]) == 0
            && actor["breakthrough"].is_null()
            && actor["trial"].is_null()
            && actor["tribulation"].is_null()
            && !super::sect_trial::active(&actor),
        "Không thể vào hoạt động lúc này."
    );
    let t =
        tier(id, level(&actor)).ok_or_else(|| anyhow!("Cần đạt cấp 20 để tham gia Tiên Minh."))?;
    let inst = instance(id, t);
    let map = definition(id)?.0;
    ensure!(
        state.maps.get(map).is_some_and(|m| m["contest"] == true),
        "Thiếu bản đồ hoạt động."
    );
    let same = valid_instance(db, &actor, map, &inst, now);
    ensure!(
        same || (actor["instance"].as_str().is_none_or(str::is_empty)
            && ordinary(state, actor["map"].as_str().unwrap_or(""))),
        "Hãy rời hoạt động hiện tại trước."
    );
    let rkey = key(id, w.start);
    let mut r = db
        .liveops_state
        .get(&rkey)
        .cloned()
        .unwrap_or_else(|| make_round(id, w));
    ensure!(
        r["settled"] != true && !all_dead(&r, id),
        "Đợt hoạt động đã kết thúc."
    );
    let account = aid.to_string();
    if r["members"][&account].is_object() {
        ensure!(
            r["members"][&account]["guild"] == g["id"]
                && r["members"][&account]["instance"] == inst,
            "Tư cách tham gia của đợt này đã được chốt."
        );
    } else {
        r["members"][&account] = json!({"guild":g["id"],"name":actor["name"],"level":level(&actor),"instance":inst,"joined":now,"pts":0.,"deaths":0});
        let gid = g["id"].as_str().unwrap();
        r["guilds"][gid] = json!({"name":g["name"],"emblem":g["emblem"]});
    }
    ensure_room(state, &mut r, id, &inst)?;
    let mut ch = actor;
    if !same {
        let saved = json!({"map":ch["map"],"instance":ch["instance"].as_str().unwrap_or(""),"x":ch["x"],"y":ch["y"]});
        ch[META] = json!({"id":id,"aid":aid,"round":w.start,"instance":inst,"return":saved});
        ch["map"] = json!(map);
        ch["instance"] = json!(inst);
        ch["x"] = state.maps[map]["spawn"][0].clone();
        ch["y"] = state.maps[map]["spawn"][1].clone();
    }
    db.characters.insert(aid, ch);
    db.liveops_state.insert(rkey, r);
    view(state, db, aid, id, now)
}

fn all_dead(round: &Value, id: &str) -> bool {
    id == "thanTuong"
        && round["rooms"]["all"]["monsters"]
            .as_object()
            .is_some_and(|m| m.len() == 6 && m.values().all(|m| m["dead"] == true))
}

/// Boss damage is applied here exactly once, before the ordinary subtraction.
/// Some(0) is an authoritative denial; None means this is not a contest room.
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
    let Some(id) = id_for_map(map) else {
        return Ok(None);
    };
    let Some(ch) = db.characters.get(&aid) else {
        return Ok(Some(0));
    };
    let Some(round) = live_round(db, ch, now) else {
        return Ok(Some(0));
    };
    if !valid_member(db, round, aid, ch, map, inst)
        || window(id, now)?.phase != "live"
        || proposed <= 0
        || number(&ch["hp"]) == 0
    {
        return Ok(Some(0));
    }
    let rkey = key(id, round["round"].as_i64().unwrap());
    let mut round = round.clone();
    let room_level = number(&round["rooms"][inst]["level"]).clamp(0, 98);
    // The actual runtime ID distinguishes the two public waves of Hộ Pháp.
    let boss_key = if monster.kind == "tienMinhHoPhap" {
        monster.id.clone()
    } else {
        monster.kind.clone()
    };
    if !round["rooms"][inst]["monsters"][&boss_key].is_object() && monster.kind == "tienMinhHoPhap"
    {
        // Only the server's public boss phases may create guards. A forged
        // client monster ID never reaches this native MonsterInstance input.
        round["rooms"][inst]["monsters"][&boss_key] = json!({"kind":"tienMinhHoPhap","x":monster.x,"y":monster.y,"hp":monster.hp,"maxHp":monster.max_hp,"dead":false,"damage":{}});
    }
    let mut row = round["rooms"][inst]["monsters"][&boss_key].clone();
    if !row.is_object() || row["dead"] == true {
        return Ok(Some(0));
    }
    let hp = number(&row["hp"]).min(monster.hp.max(0));
    let max_hp = number(&row["maxHp"]).max(1);
    let mut actual = proposed.min(hp);
    if monster.kind == "minhChuLangTieu" {
        // His visible HP never reaches zero. Damage must still score once he
        // reaches the floor: the public event runs until its scheduled end.
        actual = proposed;
    } else if id == "thanTuong" {
        let first = row["firstAt"].as_i64().filter(|n| *n > 0).unwrap_or(now);
        row["firstAt"] = json!(first);
        // tongVan.Dr: real damage cannot burn a new general immediately. Its
        // health budget unlocks over 40% of the then-remaining round duration.
        let survives =
            ((round["end"].as_i64().unwrap_or(now) - first).max(0) as f64 * 0.4).round() as i64;
        let until = first.saturating_add(survives);
        if now < until && survives > 0 {
            let floor = ((max_hp as f64 * (until - now) as f64 / survives as f64).ceil() as i64)
                .clamp(1, max_hp);
            actual = actual.min(hp.saturating_sub(floor).max(0));
        }
    }
    let old_ratio = hp as f64 / max_hp as f64;
    let next_hp = if monster.kind == "minhChuLangTieu" {
        hp.saturating_sub(actual).max(1)
    } else {
        hp - actual
    };
    row["hp"] = json!(next_hp);
    monster.hp = next_hp;
    if actual > 0 {
        let a = aid.to_string();
        object(&mut row["damage"]);
        row["damage"][&a] = json!(number(&row["damage"][&a]).saturating_add(actual));
        let mut gain = 0.;
        if monster.kind == "minhChuLangTieu" {
            let mult = if old_ratio < 0.3 {
                3.
            } else if old_ratio < 0.6 {
                2.
            } else {
                1.
            };
            gain = actual as f64 / STANDARD_ATK[room_level as usize] as f64 * mult;
        } else if id == "thanTuong" {
            gain = 1000. * actual as f64 / max_hp as f64;
        }
        if monster.hp == 0 {
            row["dead"] = json!(true);
            monster.respawn_at = i64::MAX;
            monster.respawn_ms = -1;
            if monster.kind == "tienMinhHoPhap" {
                gain += 5.;
            }
            if id == "thanTuong" {
                let mut guild_damage: HashMap<String, i64> = HashMap::new();
                for (a, d) in row["damage"].as_object().into_iter().flatten() {
                    if let Some(g) = round["members"][a]["guild"].as_str() {
                        *guild_damage.entry(g.into()).or_default() += number(d);
                    }
                }
                let mut winners: Vec<_> = guild_damage.into_iter().collect();
                winners.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(&b.0)));
                if let Some((g, _)) = winners.first() {
                    round["bonus"][g] = json!(number(&round["bonus"][g]) + 300);
                    round["bossWins"][g] = json!(number(&round["bossWins"][g]) + 1);
                    row["winner"] = json!(g);
                }
            }
        }
        round["members"][&a]["pts"] =
            json!((score(&round["members"][&a]["pts"]) + gain).min(9_007_199_254_740_991.));
    }
    round["rooms"][inst]["monsters"][&boss_key] = row;
    db.liveops_state.insert(rkey, round);
    let _ = state;
    Ok(Some(actual))
}

fn same_team(a: &Value, b: &Value) -> bool {
    ["team", "teamId"].iter().any(|k| {
        a[*k].is_string() && a[*k].as_str().is_some_and(|s| !s.is_empty()) && a[*k] == b[*k]
    }) || a["team"]["id"].as_str().is_some_and(|s| !s.is_empty())
        && a["team"]["id"] == b["team"]["id"]
}
pub(crate) fn suppress_death_losses(db: &PersistentDb, ch: &Value, now: i64) -> bool {
    valid_instance(
        db,
        ch,
        ch["map"].as_str().unwrap_or(""),
        ch["instance"].as_str().unwrap_or(""),
        now,
    )
}
pub(crate) fn allow_player_damage(
    db: &PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
) -> bool {
    if killer == victim || killer == 0 || victim == 0 {
        return false;
    }
    let Some(inst) = instance_for_room(room) else {
        return false;
    };
    let (Some(a), Some(b)) = (db.characters.get(&killer), db.characters.get(&victim)) else {
        return false;
    };
    let alive = |aid| {
        room.players.iter().any(|(sid, p)| {
            p.account_id == aid
                && sid == &p.session_id
                && p.hp > 0
                && p.dead_at == 0
                && p.action != "dead"
        })
    };
    alive(killer)
        && alive(victim)
        && valid_instance(db, a, &room.map_id, &inst, now)
        && valid_instance(db, b, &room.map_id, &inst, now)
        && a[META]["id"] == b[META]["id"]
        && a[META]["round"] == b[META]["round"]
        && a["guild"] != b["guild"]
        && !same_team(a, b)
        && a[META]["id"]
            .as_str()
            .is_some_and(|id| window(id, now).is_ok_and(|w| w.phase == "live"))
}
pub(crate) fn record_pvp(
    _state: &AppState,
    db: &mut PersistentDb,
    killer: u64,
    victim: u64,
    now: i64,
) -> Result<bool> {
    if killer == victim || killer == 0 || victim == 0 {
        return Ok(false);
    }
    let (Some(a), Some(b)) = (db.characters.get(&killer), db.characters.get(&victim)) else {
        return Ok(false);
    };
    let Some(r) = live_round(db, a, now) else {
        return Ok(false);
    };
    if live_round(db, b, now).is_none()
        || a[META]["round"] != b[META]["round"]
        || a[META]["id"] != b[META]["id"]
        || a["map"] != b["map"]
        || a["instance"] != b["instance"]
        || a["guild"] == b["guild"]
        || same_team(a, b)
    {
        return Ok(false);
    }
    if !valid_member(
        db,
        r,
        killer,
        a,
        a["map"].as_str().unwrap_or(""),
        a["instance"].as_str().unwrap_or(""),
    ) || !valid_member(
        db,
        r,
        victim,
        b,
        b["map"].as_str().unwrap_or(""),
        b["instance"].as_str().unwrap_or(""),
    ) {
        return Ok(false);
    }
    let id = r["id"].as_str().unwrap();
    if window(id, now)?.phase != "live" {
        return Ok(false);
    }
    let k = key(id, r["round"].as_i64().unwrap());
    let keep = id == "thanTuong";
    let mut r = r.clone();
    let victim_pts = points(&r["members"][victim.to_string()]["pts"]);
    let gain = if keep {
        (victim_pts / 10).max(5)
    } else {
        victim_pts / 10
    };
    let killer_key = killer.to_string();
    let victim_key = victim.to_string();
    r["members"][&killer_key]["pts"] =
        json!(score(&r["members"][&killer_key]["pts"]) + gain as f64);
    if !keep {
        r["members"][&victim_key]["pts"] =
            json!((score(&r["members"][&victim_key]["pts"]) - gain as f64).max(0.));
    }
    r["members"][&victim_key]["deaths"] = json!(number(&r["members"][&victim_key]["deaths"]) + 1);
    db.liveops_state.insert(k, r);
    Ok(true)
}

fn spawn(state: &AppState, kind: &str, id: &str, row: &Value, lv: i64) -> Result<MonsterInstance> {
    let d = state
        .monsters_catalog
        .get(kind)
        .ok_or_else(|| anyhow!("Thiếu dữ liệu quái hoạt động."))?;
    let x = row["x"].as_f64().unwrap_or(32.);
    let y = row["y"].as_f64().unwrap_or(20.);
    let hp = number(&row["hp"]);
    let max_hp = number(&row["maxHp"]).max(1);
    let guard = kind == "tienMinhHoPhap";
    Ok(MonsterInstance {
        id: id.into(),
        kind: kind.into(),
        element: d["element"].as_str().unwrap_or("kim").into(),
        behavior: d["behavior"].as_str().unwrap_or("melee").into(),
        is_boss: d["boss"].is_object(),
        is_world_boss: false,
        is_elite: false,
        x,
        y,
        spawn_x: x - 2.,
        spawn_y: y - 2.,
        spawn_w: 4.,
        spawn_h: 4.,
        patrol_x: x,
        patrol_y: y,
        next_patrol_at: 0,
        hp,
        max_hp,
        atk: if guard {
            (BOSS_ATK[lv.clamp(0, 98) as usize] as f64 * d["atk"].as_f64().unwrap_or(336.) / 7551.)
                .round()
                .max(1.) as i64
        } else {
            BOSS_ATK[lv.clamp(0, 98) as usize]
        },
        def: BOSS_DEF[lv.clamp(0, 98) as usize],
        speed: d["speed"].as_f64().unwrap_or(2.6),
        range: d["range"].as_f64().unwrap_or(2.6),
        aggro_range: d["aggro"].as_f64().unwrap_or(12.),
        attack_ms: d["attackMs"].as_i64().unwrap_or(1300),
        respawn_ms: -1,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: Vec::new(),
        gear_drop: None,
        loot_drop: None,
        abilities: d["abilities"].as_array().cloned().unwrap_or_default(),
        boss_phases: d["boss"]["phases"].as_array().cloned().unwrap_or_default(),
        triggered_phases: row["triggeredPhases"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(|n| n.as_u64().map(|n| n as usize))
            .collect(),
        ability_cooldowns: HashMap::new(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: row["enraged"] == true,
        action: if hp > 0 { "idle" } else { "dead" }.into(),
        target_session: None,
        last_attack_at: 0,
        respawn_at: if hp > 0 { 0 } else { i64::MAX },
        last_killer: String::new(),
        effects: HashMap::new(),
    })
}
/// Must run in the same durable room transaction as other event mutations.
/// The wrapper owns room snapshot publication and rollback on storage failure.
pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<bool> {
    let Some(id) = id_for_map(&room.map_id) else {
        return Ok(false);
    };
    let Some(inst) = instance_for_room(room) else {
        return Ok(false);
    };
    let w = window(id, now)?;
    let rkey = key(id, w.start);
    let Some(mut round) = db
        .liveops_state
        .get(&rkey)
        .cloned()
        .filter(|r| r["settled"] != true && w.phase != "idle")
    else {
        let changed = !room.monsters.is_empty();
        room.monsters.clear();
        return Ok(changed);
    };
    ensure_room(state, &mut round, id, &inst)?;
    let fresh = room
        .zones
        .get("contest:round")
        .is_none_or(|z| z["round"] != w.start || z["id"] != id);
    if fresh {
        room.monsters.clear();
        room.zones.insert(
            "contest:round".into(),
            json!({"id":id,"round":w.start,"end":w.end}),
        );
    }
    if !fresh {
        for (mid, mon) in &room.monsters {
            if mon.kind == "tienMinhHoPhap" && !round["rooms"][&inst]["monsters"][mid].is_object() {
                round["rooms"][&inst]["monsters"][mid] = json!({"kind":mon.kind,"x":mon.x,"y":mon.y,"hp":mon.hp,"maxHp":mon.max_hp,"dead":mon.hp<=0,"damage":{}});
            }
            let slot = if mon.kind == "tienMinhHoPhap" {
                mid.as_str()
            } else {
                mon.kind.as_str()
            };
            if round["rooms"][&inst]["monsters"][slot].is_object() {
                round["rooms"][&inst]["monsters"][slot]["triggeredPhases"] =
                    json!(mon.triggered_phases);
                round["rooms"][&inst]["monsters"][slot]["enraged"] = json!(mon.enraged);
            }
        }
    }
    let rows = round["rooms"][&inst]["monsters"]
        .as_object()
        .cloned()
        .unwrap_or_default();
    let lv = number(&round["rooms"][&inst]["level"]);
    let mut changed = fresh;
    for (mid, row) in rows {
        // A join before combat may change the authoritative participant scale.
        // Replace only untouched monsters whose maximum HP actually changed.
        if room
            .monsters
            .get(&mid)
            .is_none_or(|mon| mon.max_hp != number(&row["maxHp"]))
        {
            let kind = row["kind"].as_str().unwrap_or(&mid);
            room.monsters
                .insert(mid.clone(), spawn(state, kind, &mid, &row, lv)?);
            changed = true;
        }
    }
    db.liveops_state.insert(rkey, round);
    Ok(changed)
}

fn rank_factor(rank: usize) -> f64 {
    match rank {
        1 => 1.5,
        2 => 1.35,
        3 => 1.2,
        4..=10 => 1.,
        _ => 0.8,
    }
}
fn exp_for_rank(rank: usize) -> i64 {
    match rank {
        1 => 3000,
        2 => 2000,
        3 => 1500,
        4..=10 => 800,
        _ => 300,
    }
}
fn lots(id: &str, rank: usize) -> usize {
    if id == "tienMinh" {
        [0, 6, 5, 4, 3, 2, 1, 1, 1, 1, 1]
            .get(rank)
            .copied()
            .unwrap_or(0)
    } else {
        [0, 2, 1].get(rank).copied().unwrap_or(0)
    }
}
fn reward_items(state: &AppState, ch: &Value, rank: usize, at: i64) -> Result<Vec<Value>> {
    let lv = level(ch);
    let el = ch["root"]
        .is_object()
        .then(|| ch["root"]["elements"][0].as_str().unwrap_or("kim"));
    let mut random = rand::thread_rng();
    let items = super::social_economy::activity_rewards::items_at(
        state,
        "contest",
        lv,
        (700. * rank_factor(rank)).round(),
        el,
        at,
        || random.gen::<f64>(),
    )?;
    for item in &items {
        ensure!(
            item["id"]
                .as_str()
                .is_some_and(|id| state.items_catalog.contains_key(id)),
            "Thiếu vật phẩm thưởng tông môn."
        );
    }
    Ok(items)
}
fn cultivation_reward(id: &str, lv: i64, rank: usize) -> i64 {
    let table = [(0., 30.), (18., 43.), (27., 48.), (36., 62.), (45., 60.)];
    let l = lv.max(0) as f64;
    let mut rate = 60.;
    for p in table.windows(2) {
        if l <= p[1].0 {
            rate = p[0].1 + (p[1].1 - p[0].1) * (l - p[0].0) / (p[1].0 - p[0].0);
            break;
        }
    }
    let kills = (700. * rank_factor(rank)).round();
    let base = (kills * rate / 15. * (300. + 9. * l)).round();
    // Public TienMinh is deathless; ThanTuong rank multiplier is applied to
    // personal rank by the runtime settlement below when appropriate.
    (base * if id == "tienMinh" { 0.55 } else { 0.8 }).round() as i64
}

/// Settle every durable round, including rounds that ended while offline.
/// Receipt, mail, guild exp, auction and immutable final board commit together.
pub(crate) fn expire(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<bool> {
    let mut keys: Vec<_> = db
        .liveops_state
        .iter()
        .filter(|(k, r)| {
            k.starts_with("contest:")
                && r["v"] == 1
                && r["settled"] != true
                && (r["end"].as_i64().is_some_and(|end| now >= end)
                    || all_dead(r, r["id"].as_str().unwrap_or("")))
        })
        .map(|(k, _)| k.clone())
        .collect();
    keys.sort();
    let mut changed = false;
    for k in keys {
        let mut r = db.liveops_state[&k].clone();
        let id = r["id"].as_str().unwrap_or("").to_owned();
        definition(&id)?;
        let start = r["start"]
            .as_i64()
            .ok_or_else(|| anyhow!("Đợt hoạt động không hợp lệ."))?;
        let day = (start + VN).div_euclid(DAY);
        let top = board(&r);
        let members = r["members"].as_object().cloned().unwrap_or_default();
        for (a, m) in &members {
            let Some(aid) = a.parse::<u64>().ok() else {
                continue;
            };
            let guild_rank = top
                .iter()
                .position(|g| g["id"] == m["guild"])
                .map_or(99, |i| i + 1);
            let reward_rank = if points(&m["pts"]) >= 10 {
                guild_rank
            } else {
                99
            };
            let personal = personal_rank(&r, aid);
            let Some(ch) = db.characters.get_mut(&aid) else {
                continue;
            };
            let day_key = day.to_string();
            let receipt = format!("contest:{id}:{day}");
            if ch["guildContestReceipts"][&id][&day_key] == true
                || ch["guildContestDaily"][&id].as_i64() == Some(day)
                || ch["mail"]
                    .as_array()
                    .is_some_and(|mail| mail.iter().any(|row| row["id"] == receipt))
            {
                continue;
            }
            ensure!(
                ch["mail"].is_null() || ch["mail"].is_array(),
                "Hộp thư không hợp lệ."
            );
            let mut tu_vi = cultivation_reward(&id, number(&m["level"]), reward_rank);
            if id == "thanTuong" {
                tu_vi = (tu_vi as f64
                    * match personal {
                        1 => 2.,
                        2..=3 => 1.6,
                        4..=10 => 1.3,
                        _ => 1.,
                    })
                .round() as i64;
            }
            let items = reward_items(state, ch, reward_rank, r["end"].as_i64().unwrap_or(now))?;
            if ch["mail"].is_null() {
                ch["mail"] = json!([]);
            }
            if !ch["mail"]
                .as_array()
                .unwrap()
                .iter()
                .any(|mail| mail["id"] == receipt)
            {
                ch["mail"].as_array_mut().unwrap().push(json!({"id":receipt,"from":"Hoạt Động Tông Môn","subject":if id=="tienMinh"{"Tiên Minh Tranh Bá"}else{"Thần Tướng Giáng Thế"},"body":"Phần thưởng theo hạng tông; mỗi hoạt động chỉ nhận thư và cống hiến một lần mỗi ngày.","at":now,"expires":now+30*DAY,"items":items,"tuVi":tu_vi,"claimed":false,"read":false}));
            }
            object(&mut ch["guildContestDaily"]);
            ch["guildContestDaily"][&id] = json!(ch["guildContestDaily"][&id]
                .as_i64()
                .map_or(day, |last| last.max(day)));
            object(&mut ch["guildContestReceipts"]);
            object(&mut ch["guildContestReceipts"][&id]);
            ch["guildContestReceipts"][&id][day_key] = json!(true);
            if points(&m["pts"]) >= 10 {
                super::liveops::record_progress(state, ch, &id, 1, now);
            }
            // Contribution is membership-bound: changing guild after joining
            // cannot credit the new guild or manufacture another daily claim.
            if let Some(g) = db.guilds.iter_mut().find(|g| g["id"] == m["guild"]) {
                if let Some(member) = g["members"]
                    .as_array_mut()
                    .and_then(|ms| ms.iter_mut().find(|member| member["aid"] == aid))
                {
                    let contribution_rank = if points(&m["pts"]) >= 10 {
                        personal
                    } else {
                        99
                    };
                    let n = if contribution_rank <= 10 {
                        120
                    } else if contribution_rank <= 50 {
                        80
                    } else {
                        40
                    };
                    member["contribution"] = json!(number(&member["contribution"]) + n);
                    member["total"] = json!(number(&member["total"]) + n);
                }
            }
        }
        for (i, row) in top.iter().enumerate() {
            let Some(gid) = row["id"].as_str() else {
                continue;
            };
            if let Some(g) = db.guilds.iter_mut().find(|g| g["id"] == gid) {
                let exp = number(&g["exp"]).saturating_add(exp_for_rank(i + 1));
                g["exp"] = json!(exp);
                let thresholds = [
                    0, 2000, 6000, 14000, 30000, 60000, 110000, 190000, 320000, 520000,
                ];
                let lv = thresholds.iter().rposition(|&n| exp >= n).unwrap_or(0) + 1;
                g["level"] = json!(lv);
                g["cap"] = json!(25 + ((lv - 1) * 25 + 8) / 9);
            }
            let actual: Vec<_> = members
                .iter()
                .filter(|(_, m)| m["guild"] == gid)
                .filter_map(|(a, _)| a.parse::<u64>().ok())
                .collect();
            let n = lots(&id, i + 1)
                + if id == "thanTuong" {
                    number(&r["bossWins"][gid]).min(6) as usize
                } else {
                    0
                };
            if n > 0 {
                super::guild_auction::create_from_event_in_db(
                    state, db, &k, &id, gid, &actual, n, start, now,
                )?;
            }
        }
        r["top"] = json!(top);
        r["settled"] = json!(true);
        r["settledAt"] = json!(now);
        db.liveops_state.insert(k, r);
        changed = true;
    }
    Ok(changed)
}

#[cfg(test)]
#[path = "guild_contest_tests.rs"]
mod tests;
