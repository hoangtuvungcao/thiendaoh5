use super::inventory_smith::{character_level, hourly_linh_thach, insert_owned_item, pay_cost};
use crate::state::{AppState, MapRoom};
use crate::ws::{
    broadcast_room_packet, character_matches_room, reject_action, send_room_msg,
    serialize_player_entity,
};
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

#[path = "growth_benchmark.rs"]
mod growth_benchmark;
#[path = "progression_late.rs"]
mod late;
#[path = "companion_nurture.rs"]
mod nurture;
#[path = "ordinary_actions.rs"]
mod ordinary;
#[cfg(test)]
#[path = "ordinary_action_boundary_tests.rs"]
mod ordinary_boundary_tests;
#[path = "progression.rs"]
mod progression;
#[cfg(test)]
#[path = "progression_runtime_tests.rs"]
mod progression_runtime_tests;
#[cfg(test)]
#[path = "cultivation_liveops_progress_tests.rs"]
mod tu_luyen_progress_tests;

pub(crate) use late::{gain_combat_energy, tick as tick_progression};

pub(crate) fn ensure_sword_unlock(ch: &mut Value) -> bool {
    ordinary::ensure_sword_unlock(ch)
}

pub(crate) fn sword_ride_speed_bonus(ch: &Value) -> f64 {
    ordinary::sword_ride_speed_bonus(ch)
}

pub(crate) fn sword_remount_ms(ch: &Value) -> i64 {
    ordinary::sword_remount_ms(ch)
}

pub(crate) fn sword_regen_multiplier(ch: &Value) -> f64 {
    ordinary::sword_regen_multiplier(ch)
}

pub(crate) fn sword_teleport_cost(ch: &Value, base: i64) -> i64 {
    ordinary::sword_teleport_cost(ch, base)
}

fn owned_material(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|s| s["id"].as_str() == Some(id) && !s["locked"].as_bool().unwrap_or(false))
        .map(|s| s["qty"].as_i64().unwrap_or(1).max(0))
        .sum()
}

fn duplicate_cost(level: i64) -> i64 {
    match level {
        9 | 10 => 1,
        11 | 12 => 2,
        _ => 0,
    }
}

fn spend_duplicates(ch: &mut Value, id: &str, qty: i64) -> anyhow::Result<()> {
    let book = format!("biTich_{id}");
    let exact = owned_material(ch, &book).min(qty);
    pay_cost(ch, 0, &[(&book, exact), ("vanPhapBiTich", qty - exact)])
}

fn cultivation_action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    roll: &mut dyn FnMut(f64) -> bool,
) -> anyhow::Result<()> {
    let realm = ch["realm"].as_i64().unwrap_or(0);
    if msg == "nurture" {
        return nurture::action(state, ch, data, chrono::Utc::now().timestamp_millis());
    }
    if ordinary::action(state, ch, msg, data, chrono::Utc::now().timestamp_millis())? {
        return Ok(());
    }
    if !ch["tuLuyen"].is_object() {
        ch["tuLuyen"] = json!({});
    }
    if late::action(
        state,
        ch,
        msg,
        data,
        day,
        chrono::Utc::now().timestamp_millis(),
        &mut rand::random::<f64>,
    )? {
        return Ok(());
    }
    if progression::action(state, ch, msg, data, day, &mut rand::random::<f64>)? {
        return Ok(());
    }
    if msg.starts_with("cp") {
        anyhow::ensure!(character_level(ch) >= 12, "Công pháp mở từ cấp 12.");
        if !ch["tuLuyen"]["cp"].is_object() {
            ch["tuLuyen"]["cp"] = json!({"lv":{},"on":[]});
        }
        let mut cp = ch["tuLuyen"]["cp"].clone();
        if !cp["lv"].is_object() {
            cp["lv"] = json!({});
        }
        if !cp["on"].is_array() {
            cp["on"] = json!([]);
        }
        let valid_id = |id: &str| {
            state.mechanics_raw["congPhap"]
                .as_array()
                .is_some_and(|a| a.iter().any(|d| d["id"].as_str() == Some(id)))
        };
        let slots = [12, 18, 36]
            .iter()
            .filter(|v| character_level(ch) >= **v)
            .count();
        match msg {
            // Public tongVan.v5.js Fu/Iu/Ru/zu: each page stores an active
            // loadout, while manual levels remain shared across all pages.
            "cpPage" | "cpBuyPage" => {
                const PRICES: [i64; 3] = [0, 300, 600];
                let mut pages = if cp["pages"].is_null() {
                    vec![cp["on"].clone()]
                } else {
                    cp["pages"]
                        .as_array()
                        .filter(|pages| {
                            (1..=PRICES.len()).contains(&pages.len())
                                && pages.iter().all(Value::is_array)
                        })
                        .cloned()
                        .ok_or_else(|| {
                            anyhow::anyhow!("Trạng thái trang công pháp không hợp lệ.")
                        })?
                };
                let current = if cp["cur"].is_null() {
                    0
                } else {
                    cp["cur"]
                        .as_u64()
                        .filter(|i| *i < pages.len() as u64)
                        .ok_or_else(|| anyhow::anyhow!("Trang công pháp hiện tại không hợp lệ."))?
                        as usize
                };
                if msg == "cpBuyPage" {
                    let price = PRICES
                        .get(pages.len())
                        .copied()
                        .ok_or_else(|| anyhow::anyhow!("Đã mở tối đa trang công pháp."))?;
                    let balance = ch["wallet"]["ngoc"]
                        .as_i64()
                        .filter(|balance| *balance >= price)
                        .ok_or_else(|| anyhow::anyhow!("Không đủ Tiên Ngọc."))?;
                    ch["wallet"]["ngoc"] = json!(balance - price);
                    pages.push(cp["on"].clone());
                } else {
                    let target = data["i"]
                        .as_u64()
                        .filter(|i| *i < pages.len() as u64 && *i != current as u64)
                        .ok_or_else(|| {
                            anyhow::anyhow!("Trang công pháp không hợp lệ hoặc đang sử dụng.")
                        })? as usize;
                    pages[current] = cp["on"].clone();
                    let mut seen = std::collections::HashSet::new();
                    let mut on: Vec<Value> = pages[target]
                        .as_array()
                        .unwrap()
                        .iter()
                        .take(slots)
                        .map(|entry| {
                            entry
                                .as_str()
                                .filter(|id| {
                                    valid_id(id)
                                        && cp["lv"][*id].as_i64().unwrap_or(0) > 0
                                        && seen.insert((*id).to_string())
                                })
                                .map_or_else(|| json!(""), |id| json!(id))
                        })
                        .collect();
                    if on.first().is_some_and(|id| id == "") {
                        on.retain(|id| id != "");
                    }
                    while on.last().is_some_and(|id| id == "") {
                        on.pop();
                    }
                    cp["on"] = json!(on);
                    cp["cur"] = json!(target);
                }
                cp["pages"] = json!(pages);
            }
            "cpEquip" => {
                let on = data["on"]
                    .as_array()
                    .ok_or_else(|| anyhow::anyhow!("Danh sách công pháp không hợp lệ."))?;
                anyhow::ensure!(on.len() <= slots, "Chưa mở đủ ô công pháp.");
                let mut unique = std::collections::HashSet::new();
                for value in on {
                    let id = value
                        .as_str()
                        .ok_or_else(|| anyhow::anyhow!("Công pháp không hợp lệ."))?;
                    anyhow::ensure!(
                        id.is_empty()
                            || (valid_id(id)
                                && cp["lv"][id].as_i64().unwrap_or(0) > 0
                                && unique.insert(id)),
                        "Công pháp chưa học hoặc bị trùng."
                    );
                }
                let mut trimmed = on.clone();
                while trimmed.last().is_some_and(|v| v == "") {
                    trimmed.pop();
                }
                anyhow::ensure!(
                    trimmed.first().is_none_or(|id| id != ""),
                    "Ô công pháp chính không được để trống."
                );
                cp["on"] = json!(trimmed);
            }
            "cpSwap" => {
                let a = data["a"].as_str().unwrap_or("");
                let b = data["b"].as_str().unwrap_or("");
                let la = cp["lv"][a].as_i64().unwrap_or(0);
                let lb = cp["lv"][b].as_i64().unwrap_or(0);
                anyhow::ensure!(
                    a != b && valid_id(a) && valid_id(b) && la > 0 && lb > 0 && la != lb,
                    "Công pháp hoán đổi không hợp lệ."
                );
                let low_id = if la < lb { a } else { b };
                let duplicates = ((la.min(lb) + 1)..=la.max(lb)).map(duplicate_cost).sum();
                pay_cost(ch, 0, &[("hoanPhapDan", 1)])?;
                spend_duplicates(ch, low_id, duplicates)?;
                cp["lv"][a] = json!(lb);
                cp["lv"][b] = json!(la);
            }
            _ => {
                let id = data["id"].as_str().unwrap_or("");
                anyhow::ensure!(valid_id(id), "Công pháp không hợp lệ.");
                let level = cp["lv"][id].as_i64().unwrap_or(0);
                match msg {
                    "cpLearn" => {
                        anyhow::ensure!(level == 0, "Đã học công pháp này.");
                        let first = cp["lv"]
                            .as_object()
                            .unwrap()
                            .values()
                            .all(|v| v.as_i64().unwrap_or(0) <= 0);
                        if !first {
                            pay_cost(ch, 0, &[(&format!("biTich_{id}"), 1)])?;
                        }
                        cp["lv"][id] = json!(1);
                        if first {
                            cp["on"] = json!([id]);
                        }
                    }
                    "cpUp" => {
                        let n = data["n"].as_i64().unwrap_or(1);
                        let cap = (realm + 2).min(12);
                        anyhow::ensure!(
                            level > 0 && (1..=11).contains(&n) && level + n <= cap,
                            "Chưa đủ cảnh giới hoặc đã luyện tối đa."
                        );
                        for next in (level + 1)..=(level + n) {
                            let money = (30_000.0 * 2.28_f64.powf((next - 3) as f64) / 100.0)
                                .round() as i64
                                * 100;
                            let pages = (5.0 * 1.45_f64.powf((next - 1) as f64)).round() as i64;
                            pay_cost(ch, money, &[("kinhVan", pages)])?;
                            spend_duplicates(ch, id, duplicate_cost(next))?;
                        }
                        cp["lv"][id] = json!(level + n);
                    }
                    "cpSalvage" => {
                        let n = data["n"].as_i64().unwrap_or(1);
                        anyhow::ensure!((1..=9_999).contains(&n), "Số lượng không hợp lệ.");
                        pay_cost(ch, 0, &[(&format!("biTich_{id}"), n)])?;
                        insert_owned_item(state, ch, json!({"id":"kinhVan","qty":n * 12}))
                            .map_err(anyhow::Error::msg)?;
                    }
                    _ => anyhow::bail!("Thao tác công pháp không hợp lệ."),
                }
            }
        }
        ch["tuLuyen"]["cp"] = cp;
        return Ok(());
    }
    match msg {
        "mtUp" => {
            let level = ch["tuLuyen"]["mt"].as_i64().unwrap_or(0);
            anyhow::ensure!(
                realm >= 2 && (0..10).contains(&level) && level < realm,
                "Mật tịch đang bị giới hạn cảnh giới."
            );
            let pages = [20, 30, 40, 60, 80, 110, 140, 180, 230, 290][level as usize];
            let money = (30_000.0 * 2.28_f64.powf((level - 2) as f64) / 100.0).round() as i64 * 100;
            pay_cost(ch, money, &[("matTichTrang", pages)])?;
            ch["tuLuyen"]["mt"] = json!(level + 1);
        }
        "mtQuyet" => {
            let i = data["i"]
                .as_u64()
                .filter(|i| *i < 3)
                .ok_or_else(|| anyhow::anyhow!("Quyết không hợp lệ."))?
                as usize;
            let t = data["t"]
                .as_u64()
                .filter(|t| *t < 3)
                .ok_or_else(|| anyhow::anyhow!("Lựa chọn không hợp lệ."))?;
            anyhow::ensure!(
                ch["tuLuyen"]["mt"].as_i64().unwrap_or(0) >= [3, 6, 10][i],
                "Chưa mở khẩu quyết này."
            );
            let mut choices = ch["tuLuyen"]["mq"].as_array().cloned().unwrap_or_default();
            choices.resize(3, json!(0));
            choices[i] = json!(t);
            ch["tuLuyen"]["mq"] = json!(choices);
        }
        "kmOpen" | "kmRefine" | "kmTalent" => {
            let k = data["k"]
                .as_u64()
                .filter(|k| *k < 8)
                .ok_or_else(|| anyhow::anyhow!("Kinh mạch không hợp lệ."))?
                as usize;
            anyhow::ensure!(realm >= k as i64 + 2, "Chưa đủ cảnh giới mở kinh mạch này.");
            let mut km = ch["tuLuyen"]["km"].clone();
            if !km.is_object() {
                km = json!({"n":[0,0,0,0,0,0,0,0]});
            }
            let mut nodes = km["n"].as_array().cloned().unwrap_or_default();
            nodes.resize(8, json!(0));
            let opened = nodes[k].as_i64().unwrap_or(0).clamp(0, 9);
            let top = data["top"].as_bool().unwrap_or(false);
            match msg {
                "kmOpen" => {
                    anyhow::ensure!(opened < 9, "Kinh mạch đã khai thông.");
                    let n = data["n"].as_i64().unwrap_or(1);
                    anyhow::ensure!((1..=9).contains(&n), "Số lượt không hợp lệ.");
                    let mut attempts = 0;
                    for _ in 0..n {
                        let opened = nodes[k].as_i64().unwrap_or(0);
                        if opened >= 9 {
                            break;
                        }
                        let cost = ([60., 90., 130., 180., 250., 340., 450., 600.][k]
                            * (1.0 + 0.1 * opened as f64))
                            .round() as i64;
                        let cn = ch["tuLuyen"]["cn"].as_i64().unwrap_or(0);
                        let free = !top && km["free"].as_str() != Some(day);
                        let pill = if top {
                            "thongMachDanTot"
                        } else {
                            "thongMachDan"
                        };
                        if cn < cost || (!free && owned_material(ch, pill) < 1) {
                            anyhow::ensure!(
                                attempts > 0,
                                "Không đủ chân nguyên hoặc Thông Mạch Đan."
                            );
                            break;
                        }
                        if free {
                            km["free"] = json!(day);
                        } else {
                            pay_cost(ch, 0, &[(pill, 1)])?;
                        }
                        let fail = km["fail"].as_i64().unwrap_or(0);
                        let chance = if fail >= 3 {
                            1.0
                        } else {
                            (0.6 - 0.04 * k as f64 + if top { 0.25 } else { 0.0 }).min(1.0)
                        };
                        if roll(chance) {
                            nodes[k] = json!(opened + 1);
                            ch["tuLuyen"]["cn"] = json!(cn - cost);
                            km["fail"] = json!(0);
                        } else {
                            km["fail"] = json!((fail + 1).min(3));
                        }
                        attempts += 1;
                    }
                    super::liveops::record_progress(
                        state,
                        ch,
                        "tuLuyen",
                        attempts,
                        chrono::Utc::now().timestamp_millis(),
                    );
                }
                "kmRefine" => {
                    anyhow::ensure!(opened == 9, "Cần khai thông đủ chín huyệt trước.");
                    let rank = km["c"][k.to_string()].as_i64().unwrap_or(0);
                    let cap = if realm >= 10 {
                        6
                    } else {
                        (realm - 3).clamp(0, 5)
                    };
                    anyhow::ensure!(rank < cap, "Chưa đủ cảnh giới hoặc đã đạt tối đa.");
                    let pills = if rank < 2 || rank >= 5 { 1 } else { 2 };
                    let money = (0.05 * hourly_linh_thach((rank + 4) * 9) * (1.0 + 0.1 * k as f64)
                        / 1_000.0)
                        .round() as i64
                        * 1_000;
                    pay_cost(
                        ch,
                        money,
                        &[
                            ("thongMachDan", pills - i64::from(top)),
                            ("thongMachDanTot", i64::from(top)),
                        ],
                    )?;
                    let pity = km["b"][k.to_string()].as_i64().unwrap_or(0).max(0);
                    let chance = ((0.5 - 0.05 * rank as f64 - 0.01 * k as f64).max(0.05)
                        + 0.2 * pity as f64
                        + if top { 0.2 } else { 0.0 })
                    .min(1.0);
                    if !km["c"].is_object() {
                        km["c"] = json!({});
                    }
                    if !km["b"].is_object() {
                        km["b"] = json!({});
                    }
                    if roll(chance) {
                        km["c"][k.to_string()] = json!(rank + 1);
                        km["b"][k.to_string()] = json!(0);
                    } else {
                        km["b"][k.to_string()] = json!(pity + 1);
                    }
                }
                "kmTalent" => {
                    let t = data["t"]
                        .as_i64()
                        .filter(|t| (0..=1).contains(t))
                        .ok_or_else(|| anyhow::anyhow!("Thiên phú không hợp lệ."))?;
                    anyhow::ensure!(opened == 9, "Cần khai thông kinh mạch trước.");
                    let old = km["tal"][k.to_string()].as_i64();
                    anyhow::ensure!(old != Some(t), "Đã chọn thiên phú này.");
                    if old.is_some() {
                        if km["reset"].as_str() == Some(day) {
                            anyhow::ensure!(
                                data["pay"].as_bool().unwrap_or(false),
                                "Đã dùng lượt đổi miễn phí hôm nay."
                            );
                            pay_cost(ch, 0, &[("tayMachDan", 1)])?;
                        } else {
                            km["reset"] = json!(day);
                        }
                    }
                    if !km["tal"].is_object() {
                        km["tal"] = json!({});
                    }
                    km["tal"][k.to_string()] = json!(t);
                }
                _ => unreachable!(),
            }
            km["n"] = json!(nodes);
            ch["tuLuyen"]["km"] = km;
        }
        _ => anyhow::bail!("Thao tác tu luyện không hợp lệ."),
    }
    Ok(())
}

fn add_modifiers(sum: &mut std::collections::HashMap<String, f64>, mods: &Value, scale: f64) {
    if let Some(object) = mods.as_object() {
        for (key, value) in object {
            *sum.entry(key.clone()).or_default() += value.as_f64().unwrap_or(0.0) * scale;
        }
    }
}

/// Public cp.lv/on, km.n/c/tal and scalar mt/mq contracts. Learned but inactive
/// manuals have no stat effect; each meridian point contributes one ninth.
pub(crate) fn cultivation_modifiers(
    state: &AppState,
    ch: &Value,
) -> std::collections::HashMap<String, f64> {
    let mut sum = std::collections::HashMap::new();
    let tl = &ch["tuLuyen"];
    let roles = json!({"sat":{"patkPct":0.02,"matkPct":0.02,"dmgPct":0.005},"ho":{"maxHpPct":0.03,"defPct":0.025,"resPct":0.025},"than":{"crit":0.008,"critDmg":0.03,"aspdPct":0.01},"ngung":{"maxMpPct":0.05,"cdr":0.015,"healPct":0.03}});
    let manuals = state.mechanics_raw["congPhap"].as_array();
    let on = tl["cp"]["on"].as_array();
    if let (Some(manuals), Some(on)) = (manuals, on) {
        let main = on
            .first()
            .and_then(Value::as_str)
            .and_then(|id| manuals.iter().find(|m| m["id"] == id));
        for (slot, id) in on.iter().enumerate() {
            let Some(id) = id.as_str().filter(|id| !id.is_empty()) else {
                continue;
            };
            let Some(def) = manuals.iter().find(|m| m["id"] == id) else {
                continue;
            };
            let lv = tl["cp"]["lv"][id].as_i64().unwrap_or(0).clamp(0, 12);
            let generated = match def["el"].as_str().unwrap_or("") {
                "kim" => "thuy",
                "thuy" => "moc",
                "moc" => "hoa",
                "hoa" => "tho",
                "tho" => "kim",
                _ => "",
            };
            let synergy = main.is_some_and(|m| m["el"] == generated);
            let scale = lv as f64 / 12.0
                * if slot == 0 {
                    1.0
                } else if synergy {
                    0.5
                } else {
                    0.4
                };
            add_modifiers(&mut sum, &roles[def["role"].as_str().unwrap_or("")], scale);
            if slot == 0 {
                let quality = [4, 8, 12].iter().filter(|n| lv >= **n).count() as f64;
                let special = match id {
                    "mocThan" => json!({"aspdPct":0.006}),
                    "mocNgung" => json!({"healPct":0.01}),
                    "thuyThan" => json!({"dodge":0.006,"speedPct":0.02}),
                    "thuyNgung" => json!({"maxMpPct":0.03,"cdr":0.004}),
                    "hoaHo" => json!({"reflect":0.005}),
                    "hoaThan" => json!({"aspdPct":0.005,"critDmg":0.01}),
                    "thoHo" => json!({"dmgTakenPct":-0.008,"defPct":0.01}),
                    "thoThan" => json!({"aspdPct":0.003}),
                    "thoNgung" => json!({"maxHpPct":0.01,"healPct":0.015}),
                    _ => Value::Null,
                };
                add_modifiers(&mut sum, &special, quality);
            }
        }
    }
    if let Some(meridians) = state.mechanics_raw["kinhMach"].as_array() {
        for (i, def) in meridians.iter().enumerate() {
            let n = tl["km"]["n"][i].as_i64().unwrap_or(0).clamp(0, 9);
            let rank = tl["km"]["c"][i.to_string()]
                .as_i64()
                .unwrap_or(0)
                .clamp(0, 6);
            add_modifiers(
                &mut sum,
                &def["full"],
                n as f64 / 9.0 * (1.0 + 0.2 * rank.min(5) as f64),
            );
            if n == 9 {
                if let Some(t) = tl["km"]["tal"][i.to_string()].as_u64().filter(|t| *t < 2) {
                    add_modifiers(
                        &mut sum,
                        &def["tal"][t as usize]["mods"],
                        1.0 + 0.15 * rank.min(5) as f64,
                    );
                }
                if rank > 5 {
                    *sum.entry("effRes".into()).or_default() += 0.015;
                }
            }
        }
        let resonances = json!([
            [{"maxHpPct":0.02},{"dmgPct":0.012},{"healPct":0.03,"dmgPct":0.006}],
            [{"dmgTakenPct":-0.012},{"crit":0.01},{"critRes":0.02}],
            [{"effRes":0.04},{"cdr":0.012},{"effHit":0.04}],
            [{"dodge":0.008},{"aspdPct":0.015},{"hit":0.03,"speedPct":0.02}]
        ]);
        for pair in 0..4 {
            let (a, b) = (pair * 2, pair * 2 + 1);
            if tl["km"]["n"][a].as_i64() != Some(9) || tl["km"]["n"][b].as_i64() != Some(9) {
                continue;
            }
            if let (Some(ta), Some(tb)) = (
                tl["km"]["tal"][a.to_string()].as_u64().filter(|t| *t < 2),
                tl["km"]["tal"][b.to_string()].as_u64().filter(|t| *t < 2),
            ) {
                let kind = if ta == tb { ta as usize } else { 2 };
                add_modifiers(&mut sum, &resonances[pair][kind], 1.0);
            }
        }
        if (0..8).all(|i| tl["km"]["n"][i].as_i64() == Some(9)) {
            add_modifiers(
                &mut sum,
                &json!({"dmgPct":0.01,"maxHpPct":0.015,"dmgTakenPct":-0.01}),
                1.0,
            );
        }
    }
    let mt = tl["mt"].as_i64().unwrap_or(0).clamp(0, 10);
    add_modifiers(
        &mut sum,
        &json!({"dmgPct":0.004,"healPct":0.004}),
        mt as f64,
    );
    let alternatives = json!([
        [{"maxHpPct":0.02},{"dmgPct":0.012}],
        [{"maxHpPct":0.025},{"dmgPct":0.015}],
        [{"maxHpPct":0.03,"healPct":0.01},{"dmgPct":0.02}]
    ]);
    for (i, threshold) in [3, 6, 10].iter().enumerate() {
        if mt < *threshold {
            continue;
        }
        let choice = tl["mq"][i].as_u64().unwrap_or(0);
        let mods = if choice == 0 {
            &state.mechanics_raw["matTich"][ch["sect"].as_str().unwrap_or("thaiHu")]["quyet"][i]
                ["mods"]
        } else {
            &alternatives[i][(choice - 1).min(1) as usize]
        };
        add_modifiers(&mut sum, mods, 1.0);
    }
    for (key, value) in progression::modifiers(state, ch) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in late::modifiers(ch) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in nurture::modifiers(ch) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in super::menh_luan::modifiers(ch) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in super::vault::modifiers(ch, chrono::Utc::now().timestamp_millis()) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in ordinary::sword_modifiers(ch) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in super::companion_home::garden_modifiers(ch) {
        *sum.entry(key).or_default() += value;
    }
    for (key, value) in super::companion_home::cosmetic_modifiers(state, ch) {
        *sum.entry(key).or_default() += value;
    }
    sum
}

pub fn consume_item_by_id(ch: &mut Value, item_id: &str, qty: i64) -> bool {
    if qty <= 0 {
        return false;
    }
    let Some(inv) = ch.get_mut("inventory").and_then(Value::as_array_mut) else {
        return false;
    };
    let total = inv
        .iter()
        .filter(|s| s["id"].as_str() == Some(item_id) && !s["locked"].as_bool().unwrap_or(false))
        .fold(0_i64, |n, s| {
            n.saturating_add(s["qty"].as_i64().unwrap_or(1).max(0))
        });
    if total < qty {
        return false;
    }
    let mut rem = qty;
    for slot in inv.iter_mut() {
        if rem == 0 {
            break;
        }
        if slot["id"].as_str() != Some(item_id) || slot["locked"].as_bool().unwrap_or(false) {
            continue;
        }
        let owned = slot["qty"].as_i64().unwrap_or(1).max(0);
        let taken = owned.min(rem);
        slot["qty"] = json!(owned - taken);
        rem -= taken;
    }
    inv.retain(|s| s["qty"].as_i64().unwrap_or(1) > 0);
    true
}

pub async fn handle_cultivation_message(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    if msg_type == "growBench" {
        growth_benchmark::handle(state, account_id, tx).await;
        return true;
    }
    if super::skill_pipeline::handle_bien_thuc(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if matches!(
        msg_type,
        "cpLearn"
            | "cpUp"
            | "cpEquip"
            | "cpPage"
            | "cpBuyPage"
            | "cpSwap"
            | "cpSalvage"
            | "mtUp"
            | "mtQuyet"
            | "kmOpen"
            | "kmRefine"
            | "kmTalent"
            | "nurture"
    ) || progression::handles(msg_type)
        || late::handles(msg_type)
        || ordinary::handles(msg_type)
    {
        // Hold ordinary bag actions against the current room while their
        // payment commits, so combat/travel cannot invalidate the free state.
        let ordinary_room = if ordinary::handles(msg_type) {
            Some(room_arc.read().await)
        } else {
            None
        };
        let alive = if let Some(room) = ordinary_room.as_ref() {
            room.players
                .get(session_id)
                .is_some_and(|p| p.account_id == account_id && p.hp > 0 && p.dead_at == 0)
        } else {
            room_arc
                .read()
                .await
                .players
                .get(session_id)
                .is_some_and(|p| p.account_id == account_id && p.hp > 0 && p.dead_at == 0)
        };
        if !alive {
            reject_action(tx, "Không thể tu luyện khi tử trận.");
            return true;
        }
        if ordinary_room.as_ref().is_some_and(|room| {
            room.players.get(session_id).is_some_and(|p| {
                matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation")
            })
        }) {
            reject_action(tx, "Đang bận, không thể thực hiện.");
            return true;
        }
        if msg_type == "nurture"
            && room_arc
                .read()
                .await
                .players
                .get(session_id)
                .is_some_and(|p| matches!(p.action.as_str(), "breakthrough" | "tribulation"))
        {
            reject_action(tx, "Đang bận, không thể bồi dưỡng.");
            return true;
        }
        let day = (chrono::Utc::now() + chrono::Duration::hours(7))
            .format("%Y-%m-%d")
            .to_string();
        let now = chrono::Utc::now().timestamp_millis();
        let result = state
            .mutate_persisted_finalized(
                |db| {
                    let ch = db
                        .characters
                        .get_mut(&account_id)
                        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                    if let Some(room) = ordinary_room.as_ref() {
                        anyhow::ensure!(
                            state
                                .active_sessions
                                .get(&account_id)
                                .is_none_or(|active| active.value() == session_id),
                            "Phiên nhân vật đã thay đổi."
                        );
                        anyhow::ensure!(character_matches_room(ch, room), "Bản đồ đã thay đổi.");
                    }
                    let ngoc_before = ch["wallet"]["ngoc"].as_i64().unwrap_or(0);
                    let quit_trial = (msg_type == "lkQuit").then(|| ch["trial"].clone());
                    cultivation_action(state, ch, msg_type, data, &day, &mut |p| {
                        rand::thread_rng().gen_bool(p.clamp(0.0, 1.0))
                    })?;
                    if let Some(player) = ordinary_room
                        .as_ref()
                        .and_then(|room| room.players.get(session_id))
                    {
                        ch["hp"] = json!(player.hp);
                        ch["mp"] = json!(player.mp);
                    }
                    let ngoc_spent =
                        ngoc_before.saturating_sub(ch["wallet"]["ngoc"].as_i64().unwrap_or(0));
                    super::liveops::record_spend(state, ch, ngoc_spent, now);
                    let lt_crit = ch
                        .as_object_mut()
                        .and_then(|ch| ch.remove("_ltCrit"))
                        .and_then(|v| v.as_i64())
                        .unwrap_or(0);
                    let lightning_result = quit_trial
                        .map(|trial| late::lightning_result(ch, &trial, now, false, true));
                    state.recalculate_character_stats(ch);
                    Ok((ch.clone(), lt_crit, lightning_result))
                },
                |db, (ch, _, _)| {
                    if let Some(committed) = db.characters.get(&account_id) {
                        *ch = committed.clone();
                    }
                },
            )
            .await;
        match result {
            Ok((ch, lt_crit, lightning_result)) => {
                if msg_type == "ptDraw" {
                    send_room_msg(tx, "ptDraw", json!({"got":ch["tuLuyen"]["nt"]["lastDraw"]}));
                }
                if msg_type == "ttDraw" {
                    send_room_msg(
                        tx,
                        "ttDrawn",
                        json!({"got":ch["tt"]["lastDraw"],"wp":ch["tt"]["wp"]}),
                    );
                }
                send_room_msg(tx, "me", ch);
                if let Some(result) = lightning_result {
                    send_room_msg(tx, "actResult", result);
                }
                if lt_crit > 0 {
                    send_room_msg(
                        tx,
                        "toast",
                        json!({"kind":"success","text":format!("Bạo Thể! Thêm {lt_crit} bậc không tốn Yêu Huyết")}),
                    );
                }
            }
            Err(error) => reject_action(tx, &error.to_string()),
        }
        return true;
    }
    if msg_type == "breakthrough" {
        let cfg = state.config.read().await.clone();
        let mut room = room_arc.write().await;
        if !room
            .players
            .get(session_id)
            .map(|p| p.account_id == account_id && p.hp > 0 && p.dead_at == 0)
            .unwrap_or(false)
        {
            reject_action(tx, "Không thể đột phá khi tử trận.");
            return true;
        }
        let result = state
            .mutate_persisted_finalized(|db| {
                let full_realm_opening = db.full_realm_opening;
                let ch = db
                    .characters
                    .get_mut(&account_id)
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                state.recalculate_character_stats(ch);
                let realm = ch["realm"].as_i64().unwrap_or(0);
                let layer = ch["layer"].as_i64().unwrap_or(1);
                let tv = ch["tuVi"].as_i64().unwrap_or(0);
                let req = ch["tuViReq"].as_i64().unwrap_or(i64::MAX);
                if realm < 0
                    || realm as usize + 1 >= state.realms_catalog.len()
                    || layer != 9
                    || req <= 0
                    || tv < req
                {
                    anyhow::bail!("Chưa đủ tu vi hoặc đã đạt cảnh giới tối đa.");
                }
                if !full_realm_opening
                    && state.realms_catalog[realm as usize + 1]["openDay"]
                        .as_i64()
                        .unwrap_or(0)
                        > 0
                {
                    anyhow::bail!("Cảnh giới này chưa mở.");
                }
                let mut pill_bonus = 0.0;
                if data["usePill"].as_bool().unwrap_or(false) {
                    let pill = state
                        .items_catalog
                        .iter()
                        .find(|(_, it)| it["breakthrough"]["realm"].as_i64() == Some(realm + 1));
                    let (id, def) =
                        pill.ok_or_else(|| anyhow::anyhow!("Không có đan đột phá phù hợp."))?;
                    if !consume_item_by_id(ch, id, 1) {
                        anyhow::bail!("Không đủ đan đột phá.");
                    }
                    pill_bonus = def["breakthrough"]["bonus"]
                        .as_f64()
                        .unwrap_or(0.0)
                        .clamp(0.0, 1.0);
                }
                let chance = (state.realms_catalog[realm as usize + 1]["baseChance"]
                    .as_f64()
                    .unwrap_or(0.0)
                    + cfg.rates.breakthrough_chance_bonus
                    + pill_bonus)
                    .clamp(0.0, 1.0);
                let success = rand::thread_rng().gen_bool(chance);
                if success {
                    ch["realm"] = json!(realm + 1);
                    ch["layer"] = json!(1);
                    ch["tuVi"] = json!(tv - req);
                    ch["skillPoints"] =
                        json!(ch["skillPoints"].as_i64().unwrap_or(0).saturating_add(3));
                    ch["attrPoints"] =
                        json!(ch["attrPoints"].as_i64().unwrap_or(0).saturating_add(10));
                    state.recalculate_character_stats(ch);
                    ch["hp"] = ch["stats"]["maxHp"].clone();
                    ch["mp"] = ch["stats"]["maxMp"].clone();
                } else {
                    ch["tuVi"] = json!(tv / 100 * 85 + tv % 100 * 85 / 100);
                    state.recalculate_character_stats(ch);
                }
                Ok((ch.clone(), success, realm, layer))
            }, |db, (ch, _, _, _)| {
                if let Some(committed) = db.characters.get(&account_id) {
                    *ch = committed.clone();
                }
            })
            .await;
        let (snapshot, success, realm, layer) = match result {
            Ok(value) => value,
            Err(error) => {
                reject_action(tx, &error.to_string());
                return true;
            }
        };
        if let Some(p) = room.players.get_mut(session_id) {
            p.realm = snapshot["realm"].as_i64().unwrap_or(realm);
            p.layer = snapshot["layer"].as_i64().unwrap_or(layer);
            p.max_hp = snapshot["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp);
            p.max_mp = snapshot["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp);
            p.hp = snapshot["hp"].as_i64().unwrap_or(p.hp);
            p.mp = snapshot["mp"].as_i64().unwrap_or(p.mp);
            let pv = serialize_player_entity(p);
            broadcast_room_packet(&room, &json!({"_op":"patch","players":{session_id:pv}}));
        }
        drop(room);
        send_room_msg(tx, "me", snapshot);
        send_room_msg(
            tx,
            "toast",
            json!({"kind":if success {"big"} else {"error"},"text":if success {"Đột phá cảnh giới đại thành!"} else {"Đột phá thất bại, tổn thất 15% tu vi."}}),
        );
        return true;
    }
    match msg_type {
        // No resource/prerequisite rules were implemented for these scaffold
        // actions. They must not grant free stats or trust client node JSON.
        "rootAwaken" | "rootRefine" | "rootMutate" | "rootRepick" | "rootSongOpen"
        | "rootSongPay" | "rootSongPick" | "ltUp" | "ltRoll" | "ltKeep" | "ltTc" | "ltArt"
        | "phachSwap" | "ntUp" | "ntArt" | "ptDraw" | "ptPick" | "ptStar" | "ptSwap" | "ptPts"
        | "phapTuong" | "dvPick" | "dvUp" | "dvBreak" | "dvWash" | "dvKeep" | "lkStart"
        | "lkQuit" | "lkTemper" | "ttDraw" | "ttLight" | "ttLuc" | "ttMelt" | "dqPick"
        | "dqSwap" | "dqUp" | "bienThuc" | "legendPick" | "legendUp" | "tpApply" | "tpBuyPage"
        | "tpPage" | "tpRefund" | "tpReset" => {
            reject_action(tx, "Tính năng chưa mở: máy chủ chưa có đủ luật xử lý.");
            true
        }
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run(
        state: &AppState,
        ch: &mut Value,
        action: &str,
        data: Value,
        win: bool,
    ) -> anyhow::Result<()> {
        let mut next = ch.clone();
        cultivation_action(state, &mut next, action, &data, "2026-11-27", &mut |_| win)?;
        *ch = next;
        Ok(())
    }

    #[test]
    fn manuals_require_books_and_resources_and_validate_active_slots() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":2,"layer":1,"linhThach":1_000_000,"inventory":[{"id":"kinhVan","qty":999,"uid":"pages"}],"tuLuyen":{}});
        run(&state, &mut ch, "cpLearn", json!({"id":"kimSat"}), true).unwrap();
        assert_eq!(
            ch["tuLuyen"]["cp"],
            json!({"lv":{"kimSat":1},"on":["kimSat"]})
        );
        let before = ch.clone();
        assert!(run(&state, &mut ch, "cpLearn", json!({"id":"mocHo"}), true).is_err());
        assert_eq!(ch, before);
        run(&state, &mut ch, "cpUp", json!({"id":"kimSat","n":3}), true).unwrap();
        assert_eq!(ch["tuLuyen"]["cp"]["lv"]["kimSat"], 4);
        assert_eq!(owned_material(&ch, "kinhVan"), 966);
        assert_eq!(ch["linhThach"], 888_400);
        assert!(run(&state, &mut ch, "cpUp", json!({"id":"kimSat"}), true).is_err());
        assert!(run(
            &state,
            &mut ch,
            "cpEquip",
            json!({"on":["kimSat","kimSat"]}),
            true
        )
        .is_err());
        assert!(run(&state, &mut ch, "cpEquip", json!({"on":["unknown"]}), true).is_err());
        assert!(run(
            &state,
            &mut ch,
            "cpEquip",
            json!({"on":["","kimSat"]}),
            true,
        )
        .is_err());
        run(
            &state,
            &mut ch,
            "cpEquip",
            json!({"on":["kimSat", ""]}),
            true,
        )
        .unwrap();
        assert_eq!(ch["tuLuyen"]["cp"]["on"], json!(["kimSat"]));
    }

    #[test]
    fn cp_pages_charge_public_prices_and_restore_independent_loadouts() {
        let state = crate::state::test_support::state();
        let mut ch = json!({
            "realm":2,"layer":1,"wallet":{"ngoc":1000},
            "tuLuyen":{"cp":{"lv":{"kimSat":3,"mocHo":2},"on":["kimSat"]}}
        });
        run(&state, &mut ch, "cpBuyPage", json!({"price":0}), true).unwrap();
        assert_eq!(ch["wallet"]["ngoc"], 700);
        assert_eq!(
            ch["tuLuyen"]["cp"]["pages"],
            json!([["kimSat"], ["kimSat"]])
        );
        run(&state, &mut ch, "cpEquip", json!({"on":["mocHo"]}), true).unwrap();
        run(
            &state,
            &mut ch,
            "cpPage",
            json!({"i":1,"on":["unknown"]}),
            true,
        )
        .unwrap();
        assert_eq!(ch["tuLuyen"]["cp"]["cur"], 1);
        assert_eq!(ch["tuLuyen"]["cp"]["on"], json!(["kimSat"]));
        assert_eq!(ch["tuLuyen"]["cp"]["pages"][0], json!(["mocHo"]));
        assert_eq!(ch["tuLuyen"]["cp"]["lv"], json!({"kimSat":3,"mocHo":2}));
        run(&state, &mut ch, "cpBuyPage", json!({}), true).unwrap();
        assert_eq!(ch["wallet"]["ngoc"], 100);
        assert_eq!(ch["tuLuyen"]["cp"]["pages"].as_array().unwrap().len(), 3);
        run(&state, &mut ch, "cpPage", json!({"i":0}), true).unwrap();
        assert_eq!(ch["tuLuyen"]["cp"]["on"], json!(["mocHo"]));
        for (msg, req) in [
            ("cpBuyPage", json!({})),
            ("cpPage", json!({"i":0})),
            ("cpPage", json!({"i":3})),
            ("cpPage", json!({"i":-1})),
            ("cpPage", json!({"i":1.5})),
            ("cpPage", json!({"i":"1"})),
        ] {
            let before = ch.clone();
            assert!(run(&state, &mut ch, msg, req, true).is_err());
            assert_eq!(ch, before);
        }
    }

    #[test]
    fn cp_pages_validate_gates_balances_and_sanitize_saved_loadouts() {
        let state = crate::state::test_support::state();
        let mut ch = json!({
            "realm":2,"layer":1,"wallet":{"ngoc":299},
            "tuLuyen":{"cp":{"lv":{"kimSat":3,"mocHo":2},"on":["kimSat"]}}
        });
        let before = ch.clone();
        assert!(run(&state, &mut ch, "cpBuyPage", json!({}), true).is_err());
        assert_eq!(ch, before);
        ch["wallet"]["ngoc"] = json!(900);
        ch["realm"] = json!(0);
        let before = ch.clone();
        assert!(run(&state, &mut ch, "cpBuyPage", json!({}), true).is_err());
        assert_eq!(ch, before);
        ch["realm"] = json!(2);
        ch["tuLuyen"]["cp"]["pages"] = json!([["kimSat"], ["unknown", "mocHo", "kimSat"]]);
        run(&state, &mut ch, "cpPage", json!({"i":1}), true).unwrap();
        // At level 18 only two slots are open; unavailable leading entries
        // are removed and cannot suppress the valid primary manual.
        assert_eq!(ch["tuLuyen"]["cp"]["on"], json!(["mocHo"]));
        ch["tuLuyen"]["cp"]["pages"][0] = json!(["kimSat", "kimSat"]);
        run(&state, &mut ch, "cpPage", json!({"i":0}), true).unwrap();
        assert_eq!(ch["tuLuyen"]["cp"]["on"], json!(["kimSat"]));
        for malformed in [json!([]), json!([null]), json!([["kimSat"], 1])] {
            ch["tuLuyen"]["cp"]["pages"] = malformed;
            let before = ch.clone();
            assert!(run(&state, &mut ch, "cpBuyPage", json!({}), true).is_err());
            assert_eq!(ch, before);
        }
    }

    #[tokio::test]
    async fn cp_pages_persist_before_ack_and_spending_and_rollback_together() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["wallet"]["ngoc"] = json!(1000);
        ch["tuLuyen"]["cp"] = json!({"lv":{"kimSat":1},"on":["kimSat"]});
        state.db.write().await.characters.insert(1, ch);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        room.write().await.players.insert(
            "test".into(),
            crate::state::test_support::player(1, tx.clone()),
        );
        let before = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(
            handle_cultivation_message(&state, &room, "test", 1, &tx, "cpBuyPage", &json!({}))
                .await
        );
        assert_eq!(state.db.read().await.characters[&1], before);
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me");
        }
        std::fs::remove_dir(blocked).unwrap();
        for (pages, balance, spent) in [(2, 700, 300), (3, 100, 900), (3, 100, 900)] {
            assert!(
                handle_cultivation_message(&state, &room, "test", 1, &tx, "cpBuyPage", &json!({}))
                    .await
            );
            let committed = state.db.read().await.characters[&1].clone();
            assert_eq!(
                committed["tuLuyen"]["cp"]["pages"]
                    .as_array()
                    .unwrap()
                    .len(),
                pages
            );
            assert_eq!(committed["wallet"]["ngoc"], balance);
            let recorded: i64 = committed["wallet"]["events"]
                .as_object()
                .unwrap()
                .iter()
                .filter(|(key, _)| key.starts_with("spend:"))
                .map(|(_, value)| value.as_i64().unwrap())
                .sum();
            assert_eq!(recorded, spent);
            let saved: crate::state::PersistentDb = serde_json::from_slice(
                &std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            )
            .unwrap();
            assert_eq!(saved.characters[&1], committed);
        }
        assert!(
            handle_cultivation_message(&state, &room, "test", 1, &tx, "cpPage", &json!({"i":1}))
                .await
        );
        assert_eq!(
            state.db.read().await.characters[&1]["tuLuyen"]["cp"]["cur"],
            1
        );
        let saved: crate::state::PersistentDb =
            serde_json::from_slice(&std::fs::read(state.data_dir.join("runtime_db.json")).unwrap())
                .unwrap();
        assert_eq!(saved.characters[&1]["tuLuyen"]["cp"]["cur"], 1);
    }

    #[test]
    fn manual_swaps_charge_recipient_duplicates_and_salvage_actual_books() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":10,"layer":1,"linhThach":0,"inventory":[{"id":"hoanPhapDan","qty":1},{"id":"biTich_mocHo","qty":3}],"tuLuyen":{"cp":{"lv":{"kimSat":9,"mocHo":4},"on":["kimSat"]}}});
        run(
            &state,
            &mut ch,
            "cpSwap",
            json!({"a":"kimSat","b":"mocHo"}),
            true,
        )
        .unwrap();
        assert_eq!(ch["tuLuyen"]["cp"]["lv"], json!({"kimSat":4,"mocHo":9}));
        assert_eq!(owned_material(&ch, "biTich_mocHo"), 2);
        assert_eq!(owned_material(&ch, "hoanPhapDan"), 0);
        run(
            &state,
            &mut ch,
            "cpSalvage",
            json!({"id":"mocHo","n":2}),
            true,
        )
        .unwrap();
        assert_eq!(owned_material(&ch, "biTich_mocHo"), 0);
        assert_eq!(owned_material(&ch, "kinhVan"), 24);
    }

    #[test]
    fn meridian_failures_preserve_cn_and_pity_guarantees_the_fourth_attempt() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":2,"layer":1,"linhThach":0,"inventory":[{"id":"thongMachDan","qty":3}],"tuLuyen":{"cn":1000}});
        for _ in 0..3 {
            run(&state, &mut ch, "kmOpen", json!({"k":0}), false).unwrap();
        }
        assert_eq!(ch["tuLuyen"]["cn"], 1000);
        assert_eq!(ch["tuLuyen"]["km"]["fail"], 3);
        assert_eq!(owned_material(&ch, "thongMachDan"), 1);
        let mut next = ch.clone();
        cultivation_action(
            &state,
            &mut next,
            "kmOpen",
            &json!({"k":0}),
            "2026-11-27",
            &mut |p| {
                assert_eq!(p, 1.0);
                true
            },
        )
        .unwrap();
        assert_eq!(next["tuLuyen"]["cn"], 940);
        assert_eq!(next["tuLuyen"]["km"]["n"][0], 1);
        assert_eq!(next["tuLuyen"]["km"]["fail"], 0);
        assert!(run(&state, &mut ch, "kmOpen", json!({"k":1}), true).is_err());
    }

    #[test]
    fn meridian_refinement_and_talent_changes_enforce_costs_and_daily_reset() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":4,"layer":1,"linhThach":1_000_000,"inventory":[{"id":"thongMachDanTot","qty":1},{"id":"tayMachDan","qty":1}],"tuLuyen":{"cn":1000,"km":{"n":[9,0,0,0,0,0,0,0]}}});
        run(&state, &mut ch, "kmRefine", json!({"k":0,"top":true}), true).unwrap();
        assert_eq!(ch["tuLuyen"]["km"]["c"]["0"], 1);
        assert_eq!(owned_material(&ch, "thongMachDanTot"), 0);
        assert!(ch["linhThach"].as_i64().unwrap() < 1_000_000);
        assert!(run(&state, &mut ch, "kmRefine", json!({"k":0}), true).is_err());
        run(&state, &mut ch, "kmTalent", json!({"k":0,"t":0}), true).unwrap();
        run(&state, &mut ch, "kmTalent", json!({"k":0,"t":1}), true).unwrap();
        assert!(run(&state, &mut ch, "kmTalent", json!({"k":0,"t":0}), true).is_err());
        run(
            &state,
            &mut ch,
            "kmTalent",
            json!({"k":0,"t":0,"pay":true}),
            true,
        )
        .unwrap();
        assert_eq!(owned_material(&ch, "tayMachDan"), 0);
    }

    #[test]
    fn scalar_secret_manual_unlocks_verified_choices_and_bonuses() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":3,"layer":1,"sect":"thaiHu","linhThach":50_000,"inventory":[{"id":"matTichTrang","qty":40}],"tuLuyen":{"mt":2}});
        let mut control = ch.clone();
        control["tuLuyen"] = json!({});
        let baseline = cultivation_modifiers(&state, &control);
        run(&state, &mut ch, "mtUp", json!({}), true).unwrap();
        assert_eq!(ch["tuLuyen"]["mt"], 3);
        assert_eq!(ch["linhThach"], 20_000);
        assert_eq!(owned_material(&ch, "matTichTrang"), 0);
        let mods = cultivation_modifiers(&state, &ch);
        assert_eq!(mods["crit"], 0.015);
        run(&state, &mut ch, "mtQuyet", json!({"i":0,"t":2}), true).unwrap();
        let damage_delta = cultivation_modifiers(&state, &ch)["dmgPct"]
            - baseline.get("dmgPct").copied().unwrap_or(0.0);
        assert!((damage_delta - 0.024).abs() < 1e-12);
        assert!(run(&state, &mut ch, "mtQuyet", json!({"i":1,"t":0}), true).is_err());
        assert!(run(&state, &mut ch, "mtUp", json!({}), true).is_err());
    }

    #[test]
    fn only_active_manuals_and_public_meridian_fields_affect_stats() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":2,"layer":1,"sect":"thaiHu","attrs":{},"equipment":{},"tuLuyen":{"cp":{"lv":{"kimSat":12,"mocHo":12},"on":["kimSat"]},"km":{"n":[9,0,0,0,0,0,0,0],"tal":{"0":0}}}});
        let mut control = ch.clone();
        control["tuLuyen"] = json!({});
        let baseline = cultivation_modifiers(&state, &control);
        let mods = cultivation_modifiers(&state, &ch);
        assert_eq!(mods["patkPct"], 0.02);
        let health_delta = mods["maxHpPct"] - baseline.get("maxHpPct").copied().unwrap_or(0.0);
        assert!((health_delta - 0.055).abs() < 1e-12);
        // Stat refresh also unlocks the level-15 sword and its passive bonuses.
        // Compare refreshed characters so only the selected manuals differ.
        state.recalculate_character_stats(&mut control);
        state.recalculate_character_stats(&mut ch);
        let active = ch["stats"]["patk"].as_i64().unwrap();
        ch["tuLuyen"]["cp"]["on"] = json!([]);
        state.recalculate_character_stats(&mut ch);
        assert!(ch["stats"]["patk"].as_i64().unwrap() < active);
        assert!(
            (ch["stats"]["dmgPct"].as_f64().unwrap()
                - control["stats"]["dmgPct"].as_f64().unwrap())
            .abs()
                < 1e-12
        );
    }

    #[tokio::test]
    async fn missing_duplicates_roll_back_all_upgrade_spending() {
        let state = crate::state::test_support::state();
        let ch = json!({"realm":10,"layer":1,"linhThach":1_000_000_000,"inventory":[{"id":"kinhVan","qty":999}],"tuLuyen":{"cp":{"lv":{"kimSat":8},"on":["kimSat"]}}});
        state.db.write().await.characters.insert(1, ch.clone());
        let result = state
            .mutate_persisted(|db| {
                cultivation_action(
                    &state,
                    db.characters.get_mut(&1).unwrap(),
                    "cpUp",
                    &json!({"id":"kimSat"}),
                    "2026-11-27",
                    &mut |_| true,
                )
            })
            .await;
        assert!(result.is_err());
        assert_eq!(state.db.read().await.characters[&1], ch);
    }

    #[tokio::test]
    async fn paid_pages_record_liveops_spending_once_with_the_wallet_commit() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["wallet"]["ngoc"] = json!(1000);
        state.db.write().await.characters.insert(1, ch);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        room.write().await.players.insert(
            "test".into(),
            crate::state::test_support::player(1, tx.clone()),
        );
        let before = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(
            handle_cultivation_message(&state, &room, "test", 1, &tx, "tpBuyPage", &json!({}),)
                .await
        );
        assert_eq!(state.db.read().await.characters[&1], before);
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me");
        }
        std::fs::remove_dir(blocked).unwrap();
        for (expected_pages, expected_ngoc, expected_spent) in
            [(2, 700, 300), (3, 100, 900), (3, 100, 900)]
        {
            assert!(
                handle_cultivation_message(&state, &room, "test", 1, &tx, "tpBuyPage", &json!({}),)
                    .await
            );
            let committed = state.db.read().await.characters[&1].clone();
            assert_eq!(
                committed["tamPhap"]["pages"].as_array().unwrap().len(),
                expected_pages
            );
            assert_eq!(committed["wallet"]["ngoc"], expected_ngoc);
            let recorded: i64 = committed["wallet"]["events"]
                .as_object()
                .unwrap()
                .iter()
                .filter(|(key, _)| key.starts_with("spend:"))
                .map(|(_, value)| value.as_i64().unwrap())
                .sum();
            assert_eq!(recorded, expected_spent);
            let saved: crate::state::PersistentDb = serde_json::from_slice(
                &std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            )
            .unwrap();
            assert_eq!(saved.characters[&1], committed);
        }
    }

    #[test]
    fn material_consumption_is_atomic_and_respects_locked_slots() {
        let mut ch = json!({"inventory":[{"id":"pill","qty":2},{"id":"pill","qty":2},{"id":"pill","qty":9,"locked":true}]});
        let original = ch.clone();
        assert!(!consume_item_by_id(&mut ch, "pill", 5));
        assert_eq!(ch, original);
        assert!(!consume_item_by_id(&mut ch, "pill", -1));
        assert!(consume_item_by_id(&mut ch, "pill", 3));
        assert_eq!(
            ch["inventory"],
            json!([{"id":"pill","qty":1},{"id":"pill","qty":9,"locked":true}])
        );
    }
}
