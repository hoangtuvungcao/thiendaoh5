//! Authoritative recall and monthly festivals. Public formulas/configuration are
//! extracted from recall.js and liveContent.js; mutations are staged as a whole.
use super::*;
use crate::state::PersistentDb;
use chrono::{Datelike, TimeZone, Utc};
use std::collections::BTreeSet;
use std::sync::OnceLock;

#[path = "ui_festival_engine.rs"]
mod festival;
#[path = "ui_festival_mini.rs"]
mod mini;
const DAY: i64 = 86_400_000;
const VN: i64 = 25_200_000;
const SAFE: i64 = 9_007_199_254_740_991;
const CATEGORIES: [&str; 6] = ["act", "vault", "arena", "th", "war", "daily"];

fn public() -> &'static Value {
    static DATA: OnceLock<Value> = OnceLock::new();
    DATA.get_or_init(|| {
        serde_json::from_str(include_str!("ui_festival_public.json"))
            .expect("public festival rules")
    })
}
fn num(v: &Value) -> i64 {
    v.as_i64().unwrap_or(0).max(0)
}
fn obj(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn arr(v: &mut Value) {
    if !v.is_array() {
        *v = json!([]);
    }
}
fn day(now: i64) -> String {
    chrono::DateTime::from_timestamp_millis(now.saturating_add(VN))
        .map(|d| d.format("%Y-%m-%d").to_string())
        .unwrap_or_default()
}
fn level(ch: &Value) -> i64 {
    crate::systems::inventory_smith::character_level(ch).clamp(0, 98)
}
fn add(value: &mut Value, n: i64) -> anyhow::Result<()> {
    ensure!(n >= 0, "invalid");
    let next = num(value)
        .checked_add(n)
        .filter(|n| *n <= SAFE)
        .ok_or_else(|| anyhow!("limit"))?;
    *value = json!(next);
    Ok(())
}
fn take(value: &mut Value, n: i64) -> anyhow::Result<()> {
    ensure!(n >= 0 && num(value) >= n, "poor");
    *value = json!(num(value) - n);
    Ok(())
}
fn element(ch: &Value) -> Option<&str> {
    ch["root"]["elements"][0]
        .as_str()
        .filter(|el| ["kim", "moc", "thuy", "hoa", "tho"].contains(el))
}
fn rate(ch: &Value, lv: i64) -> &'static Value {
    let el = public()["elements"]
        .as_array()
        .unwrap()
        .iter()
        .position(|v| v.as_str() == element(ch))
        .unwrap_or(0);
    let index = public()["index"][lv.clamp(0, 98) as usize][el]
        .as_u64()
        .unwrap() as usize;
    &public()["rows"][index]
}
fn reward_item(reward: &mut Value, id: &str, qty: i64, bound: bool) -> anyhow::Result<()> {
    if qty <= 0 {
        return Ok(());
    }
    arr(&mut reward["items"]);
    let items = reward["items"].as_array_mut().unwrap();
    if let Some(item) = items
        .iter_mut()
        .find(|v| v["id"] == id && v["bound"].as_bool().unwrap_or(false) == bound)
    {
        add(&mut item["qty"], qty)?;
    } else {
        items.push(json!({"id":id,"qty":qty,"bound":bound}));
    }
    Ok(())
}
fn grant(state: &AppState, ch: &mut Value, reward: &Value, bound: bool) -> anyhow::Result<()> {
    for key in ["linhThach", "tuVi"] {
        add(&mut ch[key], num(&reward[key]))?;
    }
    obj(&mut ch["wallet"]);
    for key in ["ngoc", "khoa"] {
        add(&mut ch["wallet"][key], num(&reward[key]))?;
    }
    for item in reward["items"].as_array().into_iter().flatten() {
        let mut item = item.clone();
        if bound {
            item["bound"] = json!(true);
        }
        crate::systems::inventory_smith::insert_owned_item(state, ch, item)
            .map_err(anyhow::Error::msg)?;
    }
    Ok(())
}
fn remaining(saved: &Value, yesterday: &str, limit: i64, used: i64) -> i64 {
    match saved.as_str() {
        Some(d) if d == yesterday => (limit - used).max(0),
        Some(d) if d > yesterday => 0,
        _ => limit,
    }
}

/// Runs before maintenance resets yesterday's counters. An absent activity
/// history is not evidence of a missed day and cannot mint a recall snapshot.
pub(super) fn prepare(ch: &mut Value, now: i64) -> anyhow::Result<bool> {
    ensure!(now >= 0, "invalid");
    let yesterday = day(now - DAY);
    let today = day(now);
    if ch["welfare"]["rc"]["day"]
        .as_str()
        .is_some_and(|d| d >= yesterday.as_str())
    {
        return Ok(false);
    }
    obj(&mut ch["welfare"]);
    let observed = [
        ("online", "day"),
        ("act", "day"),
        ("sign", "last"),
        ("login", "last"),
        ("back", "last"),
    ]
    .iter()
    .any(|(a, b)| {
        ch["welfare"][*a][*b]
            .as_str()
            .is_some_and(|d| !d.is_empty())
    });
    let lv = level(ch);
    let mut rc = json!({"day":yesterday,"got":0});
    if observed && lv >= 15 {
        rc["lv"] = json!(lv);
        if ch["welfare"]["act"]["day"] != today {
            let got = if ch["welfare"]["act"]["day"] == yesterday {
                num(&ch["welfare"]["act"]["got"])
            } else {
                0
            };
            let missing = 31 & !got;
            if missing > 0 {
                rc["act"] = json!(missing);
            }
        }
        let mut vaults = json!({});
        for spec in public()["vaults"].as_array().unwrap() {
            if lv < num(&spec["minLevel"])
                || spec["since"]
                    .as_str()
                    .is_some_and(|d| yesterday.as_str() < d)
            {
                continue;
            }
            let id = spec["id"].as_str().unwrap();
            let n = remaining(
                &ch["vaults"]["day"],
                &yesterday,
                num(&spec["dailyRuns"]),
                num(&ch["vaults"]["runs"][id]),
            );
            if n > 0 {
                vaults[id] = json!(n);
            }
        }
        if !vaults.as_object().unwrap().is_empty() {
            rc["v"] = vaults;
        }
        for (key, section, field, limit) in [
            ("arena", "arena", "used", 5),
            ("th", "thuongHoi", "step", 10),
            ("war", "warDay", "used", 1),
        ] {
            let n = remaining(
                &ch[section]["day"],
                &yesterday,
                limit,
                num(&ch[section][field]),
            );
            if n > 0 {
                rc[key] = json!(n);
            }
        }
        let mut count = 0;
        let mut kills = 0;
        let quests = &crate::catalog::document("tkl_full_maps_monsters_quests_npcs")["quests"];
        let rows: Vec<_> = if let Some(rows) = quests.as_array() {
            rows.iter().collect()
        } else {
            quests
                .as_object()
                .into_iter()
                .flat_map(|o| o.values())
                .collect()
        };
        for q in rows {
            let Some(id) = q["id"].as_str() else {
                continue;
            };
            if q["type"] != "daily"
                || num(&q["rewards"]["tuViKills"]) == 0
                || lv < num(&q["minLevel"])
                || q["maxLevel"].as_i64().is_some_and(|max| lv > max)
                || ch["quests"]["daily"][id] == yesterday
                || ch["quests"]["daily"][id] == today
                || q["requires"].as_array().is_some_and(|req| {
                    req.iter().any(|id| {
                        !ch["quests"]["done"]
                            .as_array()
                            .is_some_and(|done| done.contains(id))
                    })
                })
            {
                continue;
            }
            count += 1;
            kills += num(&q["rewards"]["tuViKills"]);
        }
        if count > 0 {
            rc["dq"] = json!([count, kills]);
        }
    }
    ch["welfare"]["rc"] = rc;
    Ok(true)
}
fn tu_vi(lv: i64, kills: i64) -> i64 {
    let curve = [(0., 30.), (18., 43.), (27., 48.), (36., 62.), (45., 60.)];
    let x = lv.max(0) as f64;
    let pace = curve
        .windows(2)
        .find_map(|p| {
            (x <= p[1].0).then(|| p[0].1 + (p[1].1 - p[0].1) * (x - p[0].0) / (p[1].0 - p[0].0))
        })
        .unwrap_or(60.);
    (kills as f64 * pace / 15. * (300. + 9. * x)).round() as i64
}
fn recall_count(rc: &Value, k: &str) -> i64 {
    match k {
        "act" => (num(&rc["act"]) as u64).count_ones() as i64,
        "vault" => rc["v"]
            .as_object()
            .into_iter()
            .flat_map(|v| v.values())
            .map(num)
            .sum(),
        "daily" => num(&rc["dq"][0]),
        _ => num(&rc[k]),
    }
}
fn recall_drops(
    ch: &Value,
    lv: i64,
    act: &str,
    kills: i64,
    reward: &mut Value,
    random: &mut impl FnMut() -> f64,
) -> anyhow::Result<()> {
    let spec = &rate(ch, lv)[act];
    let mult = spec["m"].as_f64().unwrap_or(1.);
    let mut herbs = Vec::new();
    let mut pay = |id: &str, qty: i64, random: &mut dyn FnMut() -> f64| -> anyhow::Result<()> {
        let bound = if mult > 1. {
            qty - (qty as f64 / mult).floor() as i64
                - i64::from(random() < (qty as f64 / mult).fract())
        } else {
            0
        };
        reward_item(reward, id, qty - bound, false)?;
        reward_item(reward, id, bound, true)
    };
    for row in spec["items"].as_array().into_iter().flatten() {
        let id = row[0].as_str().unwrap();
        let expected = row[1].as_f64().unwrap() * kills as f64;
        if act == "daily"
            && [
                "linhThao", "langNha", "thuBi", "nhamTinh", "thuTam", "docNang",
            ]
            .contains(&id)
        {
            herbs.push((id, expected));
            continue;
        }
        let qty = expected.floor() as i64 + i64::from(random() < expected.fract());
        if qty > 0 {
            pay(id, qty, random)?;
        }
    }
    let total: f64 = herbs.iter().map(|(_, n)| n).sum();
    let n = if total > 0. {
        (total.floor() as i64 + i64::from(random() < total.fract())).max(1)
    } else {
        0
    };
    for _ in 0..n {
        let mut roll = random() * total;
        let mut id = herbs[0].0;
        for (candidate, weight) in &herbs {
            roll -= weight;
            if roll < 0. {
                id = candidate;
                break;
            }
        }
        pay(id, 1, random)?;
    }
    Ok(())
}
fn recall(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
    random: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    prepare(ch, now)?;
    let k = data["k"].as_str().ok_or_else(|| anyhow!("invalid"))?;
    let index = CATEGORIES
        .iter()
        .position(|v| *v == k)
        .ok_or_else(|| anyhow!("invalid"))?;
    let pay = data["pay"]
        .as_str()
        .filter(|p| ["lt", "ngoc"].contains(p))
        .ok_or_else(|| anyhow!("invalid"))?;
    let rc = ch["welfare"]["rc"].clone();
    ensure!(
        rc["day"] == day(now - DAY)
            && num(&rc["got"]) & (1 << index) == 0
            && recall_count(&rc, k) > 0,
        "limit"
    );
    let lv = level(ch).min(rc["lv"].as_i64().unwrap_or(98)).max(0);
    let units = if k == "vault" {
        rc["v"]
            .as_object()
            .into_iter()
            .flat_map(|v| v.iter())
            .map(|(id, n)| {
                num(n) as f64
                    * public()["vaults"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .find(|v| v["id"].as_str() == Some(id.as_str()))
                        .map(|s| num(&s["kills"]) as f64 / 150.)
                        .unwrap_or(1.)
            })
            .sum()
    } else {
        recall_count(&rc, k) as f64
    };
    let price = if pay == "lt" {
        (units
            * [0.05, 0.15, 0.08, 0.05, 0.18, 0.05][index]
            * crate::systems::inventory_smith::hourly_linh_thach(lv))
        .round() as i64
    } else {
        (units * [10., 15., 5., 8., 18., 4.][index]).round() as i64
    };
    if pay == "lt" {
        take(&mut ch["linhThach"], price)?;
    } else {
        obj(&mut ch["wallet"]);
        take(&mut ch["wallet"]["ngoc"], price)?;
    }
    let half = pay == "lt";
    let mut reward = json!({});
    let mut experience = 0;
    let mut activities = Vec::new();
    if k == "act" {
        for (i, row) in crate::catalog::document("liveops_public_data")["activity"]
            .as_array()
            .unwrap()
            .iter()
            .enumerate()
        {
            if num(&rc["act"]) & (1 << i) == 0 {
                continue;
            }
            add(&mut reward["linhThach"], num(&row["reward"]["linhThach"]))?;
            for item in row["reward"]["items"].as_array().into_iter().flatten() {
                reward_item(
                    &mut reward,
                    item["id"].as_str().unwrap(),
                    num(&item["qty"]),
                    false,
                )?;
            }
            if i == 3 && ch["gv"].as_bool().unwrap_or(false) {
                reward_item(&mut reward, "tienChung", 1, false)?;
            }
        }
    } else if k == "vault" {
        for (id, n) in rc["v"].as_object().into_iter().flat_map(|v| v.iter()) {
            let Some(spec) = public()["vaults"]
                .as_array()
                .unwrap()
                .iter()
                .find(|s| s["id"].as_str() == Some(id.as_str()))
            else {
                continue;
            };
            let runs = num(n);
            experience += runs * tu_vi(lv, num(&spec["kills"]));
            for item in spec["reward"].as_array().unwrap() {
                reward_item(
                    &mut reward,
                    item["id"].as_str().unwrap(),
                    num(&item["qty"]) * runs,
                    false,
                )?;
            }
            activities.push((spec["act"].as_str().unwrap(), runs * num(&spec["kills"])));
        }
    } else {
        let count = recall_count(&rc, k);
        let kills = match k {
            "arena" => 20,
            "th" => 40,
            "war" => 250,
            _ => num(&rc["dq"][1]),
        };
        experience = if k == "daily" {
            tu_vi(lv, kills)
        } else {
            count * tu_vi(lv, kills)
        };
        if k == "arena" {
            reward_item(&mut reward, "kiemDaiNgocPhu", count, false)?;
        }
        if k != "th" {
            activities.push((k, if k == "daily" { kills } else { count * kills }));
        }
    }
    if half {
        reward["linhThach"] = json!(num(&reward["linhThach"]) / 2);
        if let Some(items) = reward["items"].as_array_mut() {
            for item in items.iter_mut() {
                item["qty"] = json!(num(&item["qty"]) / 2);
            }
            items.retain(|item| num(&item["qty"]) > 0);
        }
        experience /= 2;
    }
    for (act, kills) in activities {
        recall_drops(
            ch,
            lv,
            act,
            if half { kills / 2 } else { kills },
            &mut reward,
            random,
        )?;
    }
    reward["tuVi"] = json!(experience);
    grant(state, ch, &reward, false)?;
    ch["welfare"]["rc"]["got"] = json!(num(&rc["got"]) | (1 << index));
    Ok(reward)
}

pub(super) fn context(db: &PersistentDb, now: i64) -> Value {
    festival::context(db, now)
}

/// The caller commits this staged character with the existing persistence
/// barrier. An expected festival error still returns its correlated response.
pub(super) fn transaction(
    state: &AppState,
    ch: &mut Value,
    cmd: &str,
    data: &Value,
    now: i64,
    context: &Value,
) -> anyhow::Result<Value> {
    let mut next = ch.clone();
    let result = if cmd == "recallClaim" {
        recall(state, &mut next, data, now, &mut rand::random::<f64>)?;
        Value::Null
    } else {
        festival::transaction(
            state,
            &mut next,
            data,
            now,
            context,
            &mut rand::random::<f64>,
        )?
    };
    *ch = next;
    Ok(result)
}

pub(super) fn record_progress(state: &AppState, ch: &mut Value, key: &str, n: i64, now: i64) {
    festival::record_progress(state, ch, key, n, now);
}

pub(super) fn record_boss_progress(state: &AppState, ch: &mut Value, monster: &str, now: i64) {
    festival::record_boss_progress(state, ch, monster, now);
}

#[cfg(test)]
#[path = "ui_recall_festival_tests.rs"]
mod tests;
