//! Public companion.v2.js Thu Cụ and tinhVuc.js W/Ta/Oa. All rolls, ownership,
//! costs, pity and pending receipts are server-owned and committed together.
use crate::state::{AppState, MapRoom};
use crate::systems::inventory_smith::{character_level, insert_owned_item, pay_cost};
use crate::ws::{character_matches_room, reject_action, send_room_msg};
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const SLOTS: [&str; 4] = ["linhHoan", "thuGiap", "loiTrao", "linhDang"];
const KEYS: [&str; 10] = [
    "maxHpPct",
    "dmgPct",
    "crit",
    "critDmg",
    "defPct",
    "resPct",
    "pvpDmgPct",
    "pvpTakenPct",
    "petPow",
    "petSpd",
];
const BASE: [f64; 10] = [
    0.005, 0.0045, 0.004, 0.01, 0.008, 0.008, 0.012, -0.012, 0.03, 0.02,
];
const SCALE: [f64; 6] = [0.0, 0.3, 0.45, 0.6, 0.8, 1.0];
const FEED: [i64; 6] = [0, 1, 3, 8, 20, 50];
const NEED: [i64; 5] = [0, 6, 18, 60, 160];
const SALVAGE: [i64; 6] = [0, 2, 3, 4, 5, 7];
const MAX_SAFE: i64 = 9_007_199_254_740_991;

pub(super) fn handles(cmd: &str) -> bool {
    matches!(
        cmd,
        "tcForge" | "tcEquip" | "tcWash" | "tcWashWish" | "tcKeep" | "tcFeed" | "tcSalvage"
    )
}

fn number(v: &Value, key: &str, max: i64) -> Result<i64> {
    v.get(key)
        .filter(|v| !v.is_null())
        .map_or(Some(0), Value::as_i64)
        .filter(|n| (0..=max).contains(n))
        .context("Trạng thái Thu Cụ không hợp lệ.")
}

fn uid(v: &Value) -> Result<&str> {
    v.as_str()
        .filter(|s| !s.is_empty() && s.len() <= 128)
        .context("UID Thu Cụ không hợp lệ.")
}

fn lines(v: &Value, count: usize) -> Result<&Vec<Value>> {
    let mut seen = HashSet::new();
    v.as_array()
        .filter(|v| {
            v.len() == count
                && v.iter().all(|line| {
                    line["k"]
                        .as_str()
                        .is_some_and(|key| KEYS.contains(&key) && seen.insert(key))
                        && line["r"]
                            .as_i64()
                            .is_some_and(|rank| (55..=100).contains(&rank))
                })
        })
        .context("Dòng Thu Cụ không hợp lệ.")
}

fn index(tc: &Value, id: &str) -> Result<usize> {
    tc["list"]
        .as_array()
        .and_then(|v| v.iter().position(|it| it["uid"] == id))
        .context("Không sở hữu Thu Cụ này.")
}

fn worn(tc: &Value, id: &str) -> bool {
    SLOTS.iter().any(|slot| tc["on"][*slot] == id)
}

fn validate(tc: &Value) -> Result<()> {
    let list = tc["list"]
        .as_array()
        .filter(|v| v.len() <= 40)
        .context("Túi Thu Cụ không hợp lệ.")?;
    let mut owned = HashSet::new();
    for item in list {
        ensure!(owned.insert(uid(&item["uid"])?), "UID Thu Cụ bị trùng.");
        ensure!(
            item["slot"].as_str().is_some_and(|v| SLOTS.contains(&v)),
            "Ô Thu Cụ không hợp lệ."
        );
        let q = item["q"]
            .as_u64()
            .filter(|n| (1..=5).contains(n))
            .context("Phẩm Thu Cụ không hợp lệ.")? as usize;
        lines(&item["lines"], q)?;
        number(item, "f", if q < 5 { NEED[q] - 1 } else { 0 })?;
        number(item, "wn", MAX_SAFE - 22)?;
        ensure!(
            item.get("wt")
                .is_none_or(|v| v.is_null() || v.as_str().is_some_and(|k| KEYS.contains(&k))),
            "Nguyện vọng Thu Cụ không hợp lệ."
        );
    }
    ensure!(tc["on"].is_object(), "Trang bị Thu Cụ không hợp lệ.");
    for (slot, id) in tc["on"].as_object().unwrap() {
        ensure!(SLOTS.contains(&slot.as_str()), "Ô Thu Cụ không hợp lệ.");
        if id.is_null() || id == "" {
            continue;
        }
        let at = index(tc, uid(id)?)?;
        ensure!(
            tc["list"][at]["slot"] == slot.as_str(),
            "Thu Cụ sai ô trang bị."
        );
    }
    number(tc, "fp", 24)?;
    number(tc, "tp", 29)?;
    number(tc, "wp", 39)?;
    if let Some(pend) = tc.get("pend").filter(|v| !v.is_null()) {
        let at = index(tc, uid(&pend["uid"])?)?;
        lines(
            &pend["lines"],
            tc["list"][at]["q"].as_u64().unwrap() as usize,
        )?;
    }
    Ok(())
}

fn draw(rng: &mut impl FnMut() -> f64, size: usize) -> usize {
    ((rng().clamp(0.0, 1.0 - f64::EPSILON) * size as f64) as usize).min(size - 1)
}

fn rank(rng: &mut impl FnMut() -> f64) -> i64 {
    (55.0 + 45.0 * rng().clamp(0.0, 1.0).powf(2.5)).round() as i64
}

fn extend(lines: &mut Vec<Value>, count: usize, rng: &mut impl FnMut() -> f64) {
    while lines.len() < count {
        let pool: Vec<_> = KEYS
            .iter()
            .filter(|key| !lines.iter().any(|line| line["k"] == **key))
            .collect();
        let key = pool[draw(rng, pool.len())];
        lines.push(json!({"k":key,"r":rank(rng)}));
    }
}

fn wash(
    old: &[Value],
    locks: &HashSet<usize>,
    force: bool,
    wish: Option<&str>,
    rng: &mut impl FnMut() -> f64,
) -> Vec<Value> {
    let mut next = old.to_vec();
    let mut used: HashSet<&str> = old
        .iter()
        .enumerate()
        .filter(|(i, _)| locks.contains(i))
        .filter_map(|(_, line)| line["k"].as_str())
        .collect();
    let mut open: Vec<_> = (0..old.len()).filter(|i| !locks.contains(i)).collect();
    let forced = force.then(|| open[draw(rng, open.len())]);
    if let Some(at) = forced.filter(|_| wish.is_some()) {
        open.retain(|i| *i != at);
        open.insert(0, at);
    }
    for at in open {
        let pool: Vec<_> = KEYS.into_iter().filter(|key| !used.contains(key)).collect();
        let key = forced
            .filter(|i| *i == at)
            .and(wish)
            .filter(|key| pool.contains(key))
            .unwrap_or_else(|| pool[draw(rng, pool.len())]);
        used.insert(key);
        let r = if forced == Some(at) {
            95 + draw(rng, 6) as i64
        } else {
            rank(rng)
        };
        next[at] = json!({"k":key,"r":r});
    }
    next
}

fn action(
    state: &AppState,
    ch: &mut Value,
    cmd: &str,
    data: &Value,
    rng: &mut impl FnMut() -> f64,
) -> Result<()> {
    ensure!(character_level(ch) >= 15, "Thu Cụ mở từ cấp 15.");
    ensure!(ch["hp"].as_i64().unwrap_or(1) > 0, "Đang tử trận.");
    ensure!(
        !matches!(
            ch["action"].as_str(),
            Some("dead" | "breakthrough" | "tribulation")
        ),
        "Đang bận tu luyện."
    );
    ensure!(
        match &ch["trial"] {
            Value::Null | Value::Bool(false) => true,
            Value::Number(n) => n.as_f64() == Some(0.0),
            Value::String(s) => s.is_empty(),
            _ => false,
        },
        "Không thể luyện Thu Cụ trong thử luyện."
    );
    let mut next = ch.clone();
    if next["thuCu"].is_null() {
        next["thuCu"] = json!({"list":[],"on":{},"fp":0,"tp":0,"wp":0});
    }
    validate(&next["thuCu"])?;
    let mut tc = next["thuCu"].clone();
    match cmd {
        "tcForge" => {
            let slot = data["slot"]
                .as_str()
                .filter(|slot| SLOTS.contains(slot))
                .context("Ô Thu Cụ không hợp lệ.")?;
            let premium = match data["kind"].as_str() {
                Some("thuong") => false,
                Some("thuongPham") => true,
                _ => anyhow::bail!("Cách rèn Thu Cụ không hợp lệ."),
            };
            let n = data
                .get("n")
                .map_or(Some(1), Value::as_u64)
                .filter(|n| (1..=10).contains(n))
                .context("Số lần rèn không hợp lệ.")? as usize;
            ensure!(
                tc["list"].as_array().unwrap().len() + n <= 40,
                "Túi Thu Cụ đã đầy."
            );
            pay_cost(
                &mut next,
                0,
                &[
                    ("thuCuPhien", n as i64 * 10),
                    ("linhThuTinh", n as i64 * 5),
                    ("thanThuTinh", if premium { n as i64 * 2 } else { 0 }),
                ],
            )?;
            for _ in 0..n {
                let weights = if premium {
                    [0.0, 0.0, 25.0, 40.0, 28.0, 7.0]
                } else {
                    [0.0, 40.0, 32.0, 20.0, 8.0, 0.0]
                };
                let mut choice = rng().clamp(0.0, 1.0 - f64::EPSILON) * 100.0;
                let mut q = 5;
                for (at, weight) in weights.into_iter().enumerate() {
                    choice -= weight;
                    if choice < 0.0 {
                        q = at;
                        break;
                    }
                }
                let counter = if premium { "tp" } else { "fp" };
                let old = number(&tc, counter, if premium { 29 } else { 24 })?;
                if old + 1 >= if premium { 30 } else { 25 } {
                    q = q.max(if premium { 5 } else { 4 });
                }
                tc[counter] = json!(if q >= if premium { 5 } else { 4 } {
                    0
                } else {
                    old + 1
                });
                let mut rolled = Vec::new();
                extend(&mut rolled, q, rng);
                tc["list"].as_array_mut().unwrap().push(json!({"uid":uuid::Uuid::new_v4().to_string(),"slot":slot,"q":q,"lines":rolled}));
            }
        }
        "tcEquip" => {
            let id = uid(&data["uid"])?;
            let at = index(&tc, id)?;
            let slot = tc["list"][at]["slot"].as_str().unwrap().to_owned();
            tc["on"][&slot] = if tc["on"][&slot] == id {
                json!("")
            } else {
                json!(id)
            };
        }
        "tcWash" | "tcWashWish" => {
            ensure!(tc["pend"].is_null(), "Hãy giữ hoặc nhận kết quả tẩy trước.");
            let at = index(&tc, uid(&data["uid"])?)?;
            if cmd == "tcWashWish" {
                let key = data.get("key").context("Thiếu nguyện vọng Thu Cụ.")?;
                if key.is_null() || key == "" {
                    tc["list"][at].as_object_mut().unwrap().remove("wt");
                    tc["list"][at].as_object_mut().unwrap().remove("wn");
                } else {
                    let key = key
                        .as_str()
                        .filter(|key| KEYS.contains(key))
                        .context("Nguyện vọng Thu Cụ không hợp lệ.")?;
                    if tc["list"][at]["wt"] != key {
                        tc["list"][at]["wt"] = json!(key);
                        tc["list"][at]["wn"] = json!(0);
                    }
                }
            } else {
                let old = tc["list"][at]["lines"].as_array().unwrap().clone();
                let requested = data["locks"]
                    .as_array()
                    .context("Danh sách khóa Thu Cụ không hợp lệ.")?;
                ensure!(requested.len() < old.len(), "Cần để một dòng chưa khóa.");
                let mut locks = HashSet::new();
                for lock in requested {
                    let i = lock
                        .as_u64()
                        .filter(|i| *i < old.len() as u64)
                        .context("Dòng khóa Thu Cụ không hợp lệ.")?
                        as usize;
                    ensure!(locks.insert(i), "Dòng khóa bị trùng.");
                }
                let price = 2 * (1 + (locks.len() * (locks.len() + 1) / 2) as i64);
                pay_cost(&mut next, 0, &[("linhThuTinh", price)])?;
                let wish = tc["list"][at]["wt"].as_str().map(str::to_owned);
                let held = wish.as_deref().is_some_and(|key| {
                    old.iter()
                        .enumerate()
                        .any(|(i, line)| locks.contains(&i) && line["k"] == key)
                });
                let spent = number(&tc["list"][at], "wn", MAX_SAFE - 22)?;
                let wish_force = wish.is_some() && !held && spent / price >= 199;
                let wp = number(&tc, "wp", 39)?;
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
                    .map(|(_, line)| line)
                    .collect();
                tc["wp"] = json!(
                    if fresh.iter().any(|line| line["r"].as_i64().unwrap() >= 95) {
                        0
                    } else {
                        wp + 1
                    }
                );
                if let Some(key) = wish.filter(|_| !held) {
                    tc["list"][at]["wn"] = json!(if fresh
                        .iter()
                        .any(|line| line["k"] == key && line["r"].as_i64().unwrap() >= 95)
                    {
                        0
                    } else {
                        spent + price
                    });
                }
                tc["pend"] = json!({"uid":tc["list"][at]["uid"],"lines":rolled});
            }
        }
        "tcKeep" => {
            let keep = data["keep"]
                .as_bool()
                .context("Lựa chọn Thu Cụ không hợp lệ.")?;
            let at = index(&tc, uid(&tc["pend"]["uid"])?)?;
            if !keep {
                tc["list"][at]["lines"] = tc["pend"]["lines"].clone();
            }
            tc.as_object_mut().unwrap().remove("pend");
        }
        "tcFeed" | "tcSalvage" => {
            let ids = data["uids"]
                .as_array()
                .filter(|v| !v.is_empty() && v.len() <= 40)
                .context("Danh sách Thu Cụ không hợp lệ.")?;
            let mut selected = HashSet::new();
            let mut points = 0;
            for id in ids {
                let id = uid(id)?;
                ensure!(selected.insert(id), "Thu Cụ bị trùng.");
                let at = index(&tc, id)?;
                ensure!(
                    !worn(&tc, id) && tc["pend"]["uid"] != id && tc["list"][at]["locked"] != true,
                    "Thu Cụ đang dùng hoặc đã khóa."
                );
                let q = tc["list"][at]["q"].as_u64().unwrap() as usize;
                points += if cmd == "tcFeed" { FEED[q] } else { SALVAGE[q] };
            }
            if cmd == "tcFeed" {
                let dst = uid(&data["dst"])?;
                ensure!(
                    !selected.contains(dst) && tc["pend"]["uid"] != dst,
                    "Thu Cụ đích đang tẩy hoặc bị chọn làm nguyên liệu."
                );
                let at = index(&tc, dst)?;
                let mut item = tc["list"][at].clone();
                let mut q = item["q"].as_u64().unwrap() as usize;
                ensure!(q < 5, "Thu Cụ đã đạt phẩm tối đa.");
                let mut f = number(&item, "f", NEED[q] - 1)? + points;
                while q < 5 && f >= NEED[q] {
                    f -= NEED[q];
                    q += 1;
                    extend(item["lines"].as_array_mut().unwrap(), q, rng);
                }
                item["q"] = json!(q);
                if f > 0 && q < 5 {
                    item["f"] = json!(f);
                } else {
                    item.as_object_mut().unwrap().remove("f");
                }
                tc["list"][at] = item;
            } else {
                insert_owned_item(
                    state,
                    &mut next,
                    json!({"id":"linhThuTinh","qty":points,"bound":true}),
                )
                .map_err(anyhow::Error::msg)?;
            }
            tc["list"]
                .as_array_mut()
                .unwrap()
                .retain(|item| !selected.contains(item["uid"].as_str().unwrap()));
        }
        _ => anyhow::bail!("Thao tác Thu Cụ không hợp lệ."),
    }
    validate(&tc)?;
    next["thuCu"] = tc;
    *ch = next;
    Ok(())
}

#[derive(Default)]
pub(super) struct PetBonuses {
    pub force: f64,
    pub pow: f64,
    pub spd: f64,
}

fn equipped(ch: &Value) -> impl Iterator<Item = &Value> {
    SLOTS.into_iter().filter_map(|slot| {
        let id = ch["thuCu"]["on"][slot]
            .as_str()
            .filter(|id| !id.is_empty())?;
        let item = ch["thuCu"]["list"]
            .as_array()?
            .iter()
            .find(|item| item["uid"] == id && item["slot"] == slot)?;
        let q = item["q"].as_u64().filter(|q| (1..=5).contains(q))? as usize;
        lines(&item["lines"], q).ok()?;
        Some(item)
    })
}

pub(super) fn pet_bonuses(ch: &Value) -> PetBonuses {
    let mut out = PetBonuses::default();
    for item in equipped(ch) {
        let scale = SCALE[item["q"].as_u64().unwrap() as usize];
        match item["slot"].as_str() {
            Some("linhHoan") => out.force += 0.12 * scale,
            Some("loiTrao") => out.pow += 0.12 * scale,
            Some("linhDang") => out.spd += 0.1 * scale,
            _ => {}
        }
        for line in item["lines"].as_array().unwrap() {
            let r = line["r"].as_f64().unwrap() / 100.0;
            match line["k"].as_str() {
                Some("petPow") => out.pow += 0.03 * scale * r,
                Some("petSpd") => out.spd += 0.02 * scale * r,
                _ => {}
            }
        }
    }
    out
}

pub(super) fn modifiers(ch: &Value) -> HashMap<String, f64> {
    let mut out = HashMap::new();
    for item in equipped(ch) {
        let scale = SCALE[item["q"].as_u64().unwrap() as usize];
        if item["slot"] == "thuGiap" {
            *out.entry("maxHpPct".into()).or_default() += 0.02 * scale;
        }
        for line in item["lines"].as_array().unwrap() {
            let key = line["k"].as_str().unwrap();
            if matches!(key, "petPow" | "petSpd") {
                continue;
            }
            let at = KEYS.iter().position(|k| *k == key).unwrap();
            *out.entry(key.to_owned()).or_default() +=
                BASE[at] * scale * line["r"].as_f64().unwrap() / 100.0;
        }
    }
    out
}

pub(super) async fn handle(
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
        reject_action(tx, "Đang bận hoặc tử trận, không thể luyện Thu Cụ.");
        return true;
    };
    let result = state
        .mutate_persisted_finalized(
            |db| {
                ensure!(
                    state
                        .active_sessions
                        .get(&who)
                        .is_none_or(|active| active.value() == sid),
                    "Phiên nhân vật đã thay đổi."
                );
                let ch = db
                    .characters
                    .get_mut(&who)
                    .context("Không tìm thấy nhân vật.")?;
                ensure!(character_matches_room(ch, &room), "Bản đồ đã thay đổi.");
                ch["hp"] = json!(player.hp);
                ch["mp"] = json!(player.mp);
                action(state, ch, cmd, data, &mut rand::random::<f64>)?;
                state.recalculate_character_stats(ch);
                Ok(Value::Null)
            },
            |db, result| *result = db.characters[&who].clone(),
        )
        .await;
    match result {
        Ok(ch) => {
            send_room_msg(tx, "me", ch);
        }
        Err(e) => reject_action(tx, &e.to_string()),
    }
    drop(room);
    true
}

#[cfg(test)]
#[path = "companion_equipment_tests.rs"]
mod tests;

#[cfg(test)]
#[path = "companion_equipment_regression_tests.rs"]
mod regression_tests;
