//! Authoritative Mệnh Luân. Numbers follow tinhVuc.js; the equipped wheel is
//! the public mlFeed destination. Nurture remains owned by companion_nurture.
use crate::state::{AppState, MapRoom};
use crate::systems::inventory_smith::{
    character_level, hourly_linh_thach, insert_owned_item, pay_cost,
};
use crate::ws::{character_matches_room, reject_action, send_room_msg};
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const KEYS: [&str; 16] = [
    "maxHpPct",
    "atk",
    "defPct",
    "resPct",
    "crit",
    "critDmg",
    "dmgPct",
    "dmgTakenPct",
    "pvpDmgPct",
    "pvpTakenPct",
    "hit",
    "critRes",
    "pen",
    "effRes",
    "elemAtk",
    "healPct",
];
const BASE: [f64; 16] = [
    0.014, 0.014, 0.022, 0.022, 0.012, 0.03, 0.012, -0.01, 0.03, -0.03, 0.018, 0.012, 0.018, 0.024,
    0.018, 0.036,
];
const SCALE: [f64; 6] = [0., 0.3, 0.45, 0.6, 0.8, 1.];
const FEED: [i64; 6] = [0, 1, 3, 8, 20, 50];
const NEED: [i64; 5] = [0, 6, 18, 60, 240];
const SALVAGE: [i64; 6] = [0, 2, 3, 4, 5, 7];
const MAX_SAFE: i64 = 9_007_199_254_740_991;

fn handles(cmd: &str) -> bool {
    matches!(
        cmd,
        "mlForge"
            | "mlEquip"
            | "mlLevel"
            | "mlWash"
            | "mlWashWish"
            | "mlKeep"
            | "mlFeed"
            | "mlSalvage"
    )
}
fn number(v: &Value, key: &str, max: i64) -> Result<i64> {
    v.get(key)
        .filter(|v| !v.is_null())
        .map_or(Some(0), Value::as_i64)
        .filter(|n| (0..=max).contains(n))
        .context("Trạng thái Mệnh Luân không hợp lệ.")
}
fn uid(v: &Value) -> Result<&str> {
    v.as_str()
        .filter(|s| !s.is_empty() && s.len() <= 128)
        .context("UID Mệnh Luân không hợp lệ.")
}
fn index(ml: &Value, id: &str) -> Result<usize> {
    ml["list"]
        .as_array()
        .and_then(|v| v.iter().position(|v| v["uid"] == id))
        .context("Không sở hữu Mệnh Luân này.")
}
fn lines(v: &Value, q: usize) -> Result<&Vec<Value>> {
    let mut seen = HashSet::new();
    v.as_array()
        .filter(|v| {
            v.len() == q
                && v.iter().all(|l| {
                    l["k"]
                        .as_str()
                        .is_some_and(|k| KEYS.contains(&k) && seen.insert(k))
                        && l["r"].as_i64().is_some_and(|n| (55..=100).contains(&n))
                })
        })
        .context("Dòng Mệnh Luân không hợp lệ.")
}
fn validate(ml: &Value) -> Result<()> {
    let list = ml["list"]
        .as_array()
        .filter(|v| v.len() <= 50)
        .context("Túi Mệnh Luân không hợp lệ.")?;
    let mut ids = HashSet::new();
    for it in list {
        ensure!(ids.insert(uid(&it["uid"])?), "UID Mệnh Luân bị trùng.");
        let q = it["q"]
            .as_u64()
            .filter(|q| (1..=5).contains(q))
            .context("Phẩm Mệnh Luân không hợp lệ.")? as usize;
        lines(&it["lines"], q)?;
        number(it, "f", if q < 5 { NEED[q] - 1 } else { 0 })?;
        number(it, "wn", MAX_SAFE - 22)?;
        ensure!(
            it.get("wt").is_none_or(|v| v.is_null()
                || v == ""
                || v.as_str().is_some_and(|k| KEYS.contains(&k))),
            "Nguyện vọng không hợp lệ."
        );
    }
    if !ml["on"].is_null() && ml["on"] != "" {
        index(ml, uid(&ml["on"])?)?;
    }
    number(ml, "lv", 150)?;
    number(ml, "fp", 24)?;
    number(ml, "tp", 59)?;
    number(ml, "wp", 39)?;
    if let Some(p) = ml.get("pend").filter(|v| !v.is_null()) {
        let at = index(ml, uid(&p["uid"])?)?;
        lines(&p["lines"], list[at]["q"].as_u64().unwrap() as usize)?;
    }
    Ok(())
}
fn draw(rng: &mut impl FnMut() -> f64, size: usize) -> usize {
    ((rng().clamp(0., 1. - f64::EPSILON) * size as f64) as usize).min(size - 1)
}
fn rank(rng: &mut impl FnMut() -> f64) -> i64 {
    (55. + 45. * rng().clamp(0., 1.).powf(2.5)).round() as i64
}
fn extend(v: &mut Vec<Value>, q: usize, rng: &mut impl FnMut() -> f64) {
    while v.len() < q {
        let pool: Vec<_> = KEYS
            .into_iter()
            .filter(|k| !v.iter().any(|l| l["k"] == *k))
            .collect();
        v.push(json!({"k":pool[draw(rng,pool.len())],"r":rank(rng)}));
    }
}
fn wash(
    old: &[Value],
    locks: &HashSet<usize>,
    force: bool,
    wish: Option<&str>,
    rng: &mut impl FnMut() -> f64,
) -> Vec<Value> {
    let mut out = old.to_vec();
    let mut used: HashSet<&str> = old
        .iter()
        .enumerate()
        .filter(|(i, _)| locks.contains(i))
        .filter_map(|(_, l)| l["k"].as_str())
        .collect();
    let mut open: Vec<_> = (0..old.len()).filter(|i| !locks.contains(i)).collect();
    let forced = force.then(|| open[draw(rng, open.len())]);
    if let Some(at) = forced.filter(|_| wish.is_some()) {
        open.retain(|i| *i != at);
        open.insert(0, at);
    }
    for at in open {
        let pool: Vec<_> = KEYS.into_iter().filter(|k| !used.contains(k)).collect();
        let key = forced
            .filter(|i| *i == at)
            .and(wish)
            .filter(|k| pool.contains(k))
            .unwrap_or_else(|| pool[draw(rng, pool.len())]);
        used.insert(key);
        out[at] = json!({"k":key,"r":if forced==Some(at){95+draw(rng,6)as i64}else{rank(rng)}});
    }
    out
}

fn action(
    state: &AppState,
    ch: &mut Value,
    cmd: &str,
    data: &Value,
    now: i64,
    rng: &mut impl FnMut() -> f64,
) -> Result<()> {
    ensure!(character_level(ch) >= 54, "Mệnh Luân mở từ cấp 54.");
    ensure!(
        ch["hp"].as_i64().unwrap_or(1) > 0
            && !matches!(
                ch["action"].as_str(),
                Some("dead" | "breakthrough" | "tribulation")
            ),
        "Đang bận hoặc tử trận."
    );
    ensure!(
        match &ch["trial"] {
            Value::Null | Value::Bool(false) => true,
            Value::Number(n) => n.as_f64() == Some(0.),
            Value::String(s) => s.is_empty(),
            _ => false,
        },
        "Không thể luyện Mệnh Luân trong thử luyện."
    );
    let mut next = ch.clone();
    if next["ml"].is_null() {
        next["ml"] = json!({});
    }
    ensure!(next["ml"].is_object(), "Trạng thái Mệnh Luân không hợp lệ.");
    if next["ml"]["list"].is_null() {
        next["ml"]["list"] = json!([]);
    }
    let mut ml = next["ml"].clone();
    validate(&ml)?;
    let realm = next["realm"].as_i64().unwrap_or(0);
    let cap = if realm >= 6 { 5usize } else { 4 };
    match cmd {
        "mlForge" => {
            let premium = match data["kind"].as_str() {
                Some("thuong") => false,
                Some("thuongPham") => true,
                _ => anyhow::bail!("Cách rèn không hợp lệ."),
            };
            let n = data
                .get("n")
                .map_or(Some(1), Value::as_u64)
                .filter(|n| (1..=10).contains(n))
                .context("Số lần rèn không hợp lệ.")? as usize;
            ensure!(
                ml["list"].as_array().unwrap().len() + n <= 50,
                "Túi Mệnh Luân đã đầy."
            );
            pay_cost(
                &mut next,
                0,
                &[
                    ("luanPhach", 10 * n as i64),
                    ("menhTinh", if premium { 2 * n as i64 } else { 0 }),
                ],
            )?;
            for _ in 0..n {
                let weights = if premium {
                    [0., 0., 20., 46., 33., 1.]
                } else {
                    [0., 40., 32., 20., 8., 0.]
                };
                let total: f64 = weights[..=cap].iter().sum();
                let mut r = rng().clamp(0., 1. - f64::EPSILON) * total;
                let mut q = cap;
                for (i, w) in weights[..=cap].iter().enumerate() {
                    r -= w;
                    if r < 0. {
                        q = i;
                        break;
                    }
                }
                let (key, limit, target) = if premium {
                    ("tp", 60, cap)
                } else {
                    ("fp", 25, 4)
                };
                let old = number(&ml, key, limit - 1)?;
                if old + 1 >= limit {
                    q = q.max(target);
                }
                ml[key] = json!(if q >= target { 0 } else { old + 1 });
                let mut v = Vec::new();
                extend(&mut v, q, rng);
                ml["list"]
                    .as_array_mut()
                    .unwrap()
                    .push(json!({"uid":uuid::Uuid::new_v4().to_string(),"q":q,"lines":v}));
            }
        }
        "mlEquip" => {
            let id = uid(&data["uid"])?;
            index(&ml, id)?;
            ml["on"] = if ml["on"] == id { json!("") } else { json!(id) };
        }
        "mlLevel" => {
            index(&ml, uid(&ml["on"])?)?;
            let n = data
                .get("n")
                .map_or(Some(1), Value::as_i64)
                .filter(|n| (1..=150).contains(n))
                .context("Số cấp nâng không hợp lệ.")?;
            let lv = number(&ml, "lv", 150)?;
            let lv_cap = ((realm - 5) * 30).clamp(0, 150);
            ensure!(
                lv + n <= lv_cap,
                "Đã chạm giới hạn cấp Mệnh Luân của cảnh giới."
            );
            let mut van = 0;
            let mut money = 0;
            for l in lv..lv + n {
                van += 2 + l / 30;
                money += (0.02 * hourly_linh_thach(character_level(&next)) * (1. + l as f64 / 30.)
                    / 100.)
                    .round() as i64
                    * 100;
            }
            pay_cost(&mut next, money, &[("luanVanThach", van)])?;
            ml["lv"] = json!(lv + n);
        }
        "mlWash" | "mlWashWish" => {
            ensure!(ml["pend"].is_null(), "Hãy giữ hoặc nhận kết quả tẩy trước.");
            let at = index(&ml, uid(&data["uid"])?)?;
            if cmd == "mlWashWish" {
                let k = data.get("key").context("Thiếu nguyện vọng.")?;
                if k.is_null() || k == "" {
                    ml["list"][at].as_object_mut().unwrap().remove("wt");
                    ml["list"][at].as_object_mut().unwrap().remove("wn");
                } else {
                    let key = k
                        .as_str()
                        .filter(|k| KEYS.contains(k))
                        .context("Nguyện vọng không hợp lệ.")?;
                    if ml["list"][at]["wt"] != key {
                        ml["list"][at]["wt"] = json!(key);
                        ml["list"][at]["wn"] = json!(0);
                    }
                }
            } else {
                let old = ml["list"][at]["lines"].as_array().unwrap().clone();
                let requested = data["locks"]
                    .as_array()
                    .context("Danh sách khóa không hợp lệ.")?;
                ensure!(requested.len() < old.len(), "Cần để một dòng chưa khóa.");
                let mut locks = HashSet::new();
                for lock in requested {
                    let i = lock
                        .as_u64()
                        .filter(|i| *i < old.len() as u64)
                        .context("Dòng khóa không hợp lệ.")? as usize;
                    ensure!(locks.insert(i), "Dòng khóa bị trùng.");
                }
                let cost = 1 + (locks.len() * (locks.len() + 1) / 2) as i64;
                let day = super::social_economy::activity_day(now);
                let free = ml["free"] != day;
                pay_cost(&mut next, 0, &[("tayLuanThach", cost - i64::from(free))])?;
                if free {
                    ml["free"] = json!(day);
                }
                let wish = ml["list"][at]["wt"]
                    .as_str()
                    .filter(|s| !s.is_empty())
                    .map(str::to_owned);
                let held = wish.as_deref().is_some_and(|k| {
                    old.iter()
                        .enumerate()
                        .any(|(i, l)| locks.contains(&i) && l["k"] == k)
                });
                let spent = number(&ml["list"][at], "wn", MAX_SAFE - 22)?;
                let wish_force = wish.is_some() && !held && spent / cost >= 199;
                let wp = number(&ml, "wp", 39)?;
                let rolled = wash(
                    &old,
                    &locks,
                    wp + 1 >= 40 || wish_force,
                    if wish_force { wish.as_deref() } else { None },
                    rng,
                );
                let fresh: Vec<_> = rolled
                    .iter()
                    .enumerate()
                    .filter(|(i, _)| !locks.contains(i))
                    .map(|(_, l)| l)
                    .collect();
                ml["wp"] = json!(if fresh.iter().any(|l| l["r"].as_i64().unwrap() >= 95) {
                    0
                } else {
                    wp + 1
                });
                if let Some(k) = wish.filter(|_| !held) {
                    ml["list"][at]["wn"] = json!(if fresh
                        .iter()
                        .any(|l| l["k"] == k && l["r"].as_i64().unwrap() >= 95)
                    {
                        0
                    } else {
                        spent + cost
                    });
                }
                ml["pend"] = json!({"uid":ml["list"][at]["uid"],"lines":rolled});
            }
        }
        "mlKeep" => {
            let keep = data["keep"]
                .as_bool()
                .context("Lựa chọn kết quả không hợp lệ.")?;
            let at = index(&ml, uid(&ml["pend"]["uid"])?)?;
            if !keep {
                ml["list"][at]["lines"] = ml["pend"]["lines"].clone();
            }
            ml.as_object_mut().unwrap().remove("pend");
        }
        "mlFeed" | "mlSalvage" => {
            let ids = data["uids"]
                .as_array()
                .filter(|v| !v.is_empty() && v.len() <= 50)
                .context("Danh sách Mệnh Luân không hợp lệ.")?;
            let mut selected = HashSet::new();
            let mut points = 0;
            for v in ids {
                let id = uid(v)?;
                ensure!(selected.insert(id), "Mệnh Luân bị trùng.");
                let at = index(&ml, id)?;
                ensure!(
                    ml["on"] != id && ml["pend"]["uid"] != id && ml["list"][at]["locked"] != true,
                    "Mệnh Luân đang dùng hoặc đã khóa."
                );
                let q = ml["list"][at]["q"].as_u64().unwrap() as usize;
                points += if cmd == "mlFeed" { FEED[q] } else { SALVAGE[q] };
            }
            if cmd == "mlFeed" {
                let dst = uid(&ml["on"])?;
                ensure!(ml["pend"]["uid"] != dst, "Mệnh Luân đích đang tẩy.");
                let at = index(&ml, dst)?;
                let mut it = ml["list"][at].clone();
                let mut q = it["q"].as_u64().unwrap() as usize;
                ensure!(q < cap, "Mệnh Luân đã chạm giới hạn phẩm.");
                let mut f = number(&it, "f", NEED[q] - 1)? + points;
                while q < cap && f >= NEED[q] {
                    f -= NEED[q];
                    q += 1;
                    extend(it["lines"].as_array_mut().unwrap(), q, rng);
                }
                it["q"] = json!(q);
                if f > 0 && q < cap {
                    it["f"] = json!(f);
                } else {
                    it.as_object_mut().unwrap().remove("f");
                }
                ml["list"][at] = it;
            } else {
                insert_owned_item(
                    state,
                    &mut next,
                    json!({"id":"luanPhach","qty":points,"bound":true}),
                )
                .map_err(anyhow::Error::msg)?;
            }
            ml["list"]
                .as_array_mut()
                .unwrap()
                .retain(|it| !selected.contains(it["uid"].as_str().unwrap()));
        }
        _ => anyhow::bail!("Thao tác Mệnh Luân không hợp lệ."),
    }
    validate(&ml)?;
    next["ml"] = ml;
    *ch = next;
    Ok(())
}

/// Base and line bonuses only; nurture is already merged by cultivation.
pub(crate) fn modifiers(ch: &Value) -> HashMap<String, f64> {
    let mut out = HashMap::new();
    let ml = &ch["ml"];
    let Some(id) = ml["on"].as_str().filter(|s| !s.is_empty()) else {
        return out;
    };
    let Ok(at) = index(ml, id) else {
        return out;
    };
    let it = &ml["list"][at];
    let Some(q) = it["q"].as_u64().filter(|q| (1..=5).contains(q)) else {
        return out;
    };
    let Ok(lines) = lines(&it["lines"], q as usize) else {
        return out;
    };
    let scale = SCALE[q as usize];
    let lv = ml["lv"].as_f64().unwrap_or(0.).clamp(0., 150.);
    for k in ["maxHpPct", "patkPct", "matkPct"] {
        out.insert(k.to_owned(), 0.025 * scale * (1. + 1.5 * lv / 150.));
    }
    for l in lines {
        let at = KEYS.iter().position(|k| l["k"] == *k).unwrap();
        let v = BASE[at] * scale * l["r"].as_f64().unwrap() / 100.;
        if KEYS[at] == "atk" {
            for k in ["patkPct", "matkPct"] {
                *out.entry(k.to_owned()).or_default() += v;
            }
        } else {
            *out.entry(KEYS[at].to_owned()).or_default() += v;
        }
    }
    out
}

pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if !handles(cmd) {
        return false;
    }
    let room = room_arc.read().await;
    let Some(player) = room.players.get(sid).filter(|p| {
        p.account_id == who
            && p.hp > 0
            && p.dead_at == 0
            && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation")
    }) else {
        reject_action(tx, "Đang bận hoặc tử trận.");
        return true;
    };
    let result = state
        .mutate_persisted_finalized(
            |db| {
                ensure!(
                    state
                        .active_sessions
                        .get(&who)
                        .is_none_or(|s| s.value() == sid),
                    "Phiên nhân vật đã thay đổi."
                );
                let ch = db
                    .characters
                    .get_mut(&who)
                    .context("Không tìm thấy nhân vật.")?;
                ensure!(character_matches_room(ch, &room), "Bản đồ đã thay đổi.");
                ch["hp"] = json!(player.hp);
                ch["mp"] = json!(player.mp);
                action(
                    state,
                    ch,
                    cmd,
                    data,
                    chrono::Utc::now().timestamp_millis(),
                    &mut rand::random::<f64>,
                )?;
                state.recalculate_character_stats(ch);
                Ok(Value::Null)
            },
            |db, result| *result = db.characters[&who].clone(),
        )
        .await;
    match result {
        Ok(ch) => send_room_msg(tx, "me", ch),
        Err(e) => reject_action(tx, &e.to_string()),
    }
    true
}

#[cfg(test)]
#[path = "menh_luan_tests.rs"]
mod tests;
