//! Ordinary bag and flying-sword commands sent by the shipped public client.
//! Payments and outputs are staged together, including direct helper callers.
use crate::state::AppState;
use crate::systems::inventory_smith::{character_level, insert_owned_item, pay_cost};
use anyhow::{ensure, Result};
use serde_json::{json, Value};
use std::collections::HashMap;

const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;
const ELEMENTS: [&str; 5] = ["kim", "moc", "thuy", "hoa", "tho"];
const TIER_SKINS: [&str; 5] = ["thanhPhong", "bichNgoc", "linhQuang", "tuKim", "tienKiem"];

pub(super) fn handles(msg: &str) -> bool {
    matches!(msg, "swordUp" | "changeRoot" | "treasureFuse")
}

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null | Value::Bool(false) => false,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

fn count(data: &Value, max: i64) -> Result<i64> {
    let n = match data.get("n") {
        None => 1,
        Some(n) => n
            .as_i64()
            .ok_or_else(|| anyhow::anyhow!("Số lượng không hợp lệ."))?,
    };
    ensure!((1..=max).contains(&n), "Số lượng không hợp lệ.");
    Ok(n)
}

fn consume_material(ch: &mut Value, id: &str, qty: i64) -> Result<bool> {
    let inv = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    let available = inv
        .iter()
        .filter(|it| it["id"] == id && !it["locked"].as_bool().unwrap_or(false))
        .try_fold(0_i64, |sum, it| {
            sum.checked_add(it["qty"].as_i64().unwrap_or(1).max(0))
                .ok_or_else(|| anyhow::anyhow!("Số lượng nguyên liệu quá lớn."))
        })?;
    ensure!(qty > 0 && available >= qty, "Không đủ nguyên liệu: {}.", id);
    let mut left = qty;
    let mut linked = false;
    // Public fusion consumes linked stacks first, from the back of the bag.
    for bound in [true, false] {
        for item in inv.iter_mut().rev().filter(|it| {
            it["id"] == id
                && !it["locked"].as_bool().unwrap_or(false)
                && it["bound"].as_bool().unwrap_or(false) == bound
        }) {
            let owned = item["qty"].as_i64().unwrap_or(1).max(0);
            let taken = left.min(owned);
            if taken > 0 {
                item["qty"] = json!(owned - taken);
                linked |= bound;
                left -= taken;
            }
            if left == 0 {
                break;
            }
        }
        if left == 0 {
            break;
        }
    }
    inv.retain(|item| item["qty"].as_i64().unwrap_or(1) > 0);
    Ok(linked)
}

fn consume_uid(ch: &mut Value, data: &Value, id: &str) -> Result<()> {
    let uid = data["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty())
        .ok_or_else(|| anyhow::anyhow!("UID vật phẩm không hợp lệ."))?;
    let inv = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    let matches: Vec<usize> = inv
        .iter()
        .enumerate()
        .filter_map(|(i, it)| (it["uid"] == uid).then_some(i))
        .collect();
    ensure!(matches.len() == 1, "Không sở hữu vật phẩm này.");
    let i = matches[0];
    ensure!(
        inv[i]["id"] == id && !inv[i]["locked"].as_bool().unwrap_or(false),
        "Vật phẩm không phù hợp hoặc đang khóa."
    );
    let qty = inv[i]["qty"].as_i64().unwrap_or(1);
    ensure!(qty > 0, "Không sở hữu vật phẩm này.");
    if qty == 1 {
        inv.remove(i);
    } else {
        inv[i]["qty"] = json!(qty - 1);
    }
    Ok(())
}

/// Called during stat refresh so the level-15 window becomes reachable before
/// the first upgrade request. Tier appearances are derived from sword level.
pub(super) fn ensure_sword_unlock(ch: &mut Value) -> bool {
    if character_level(ch) < 15 {
        return false;
    }
    let before = ch["sword"].clone();
    if ch["sword"].is_null() {
        ch["sword"] = json!({"lv":1,"skin":"thanhPhong","owned":[]});
    }
    if !ch["sword"].is_object() {
        return false;
    }
    if ch["sword"]["lv"].is_null() {
        ch["sword"]["lv"] = json!(1);
    }
    if !ch["sword"]["owned"].is_array() {
        ch["sword"]["owned"] = json!([]);
    }
    let level = ch["sword"]["lv"].as_i64().unwrap_or(1).max(1);
    let tier = ((level - 1) / 10).min(4) as usize;
    let mut skins = ch["sword"]["skins"].as_array().cloned().unwrap_or_default();
    for skin in ch["sword"]["owned"].as_array().into_iter().flatten() {
        if skin.is_string() && !skins.contains(skin) {
            skins.push(skin.clone());
        }
    }
    for skin in &TIER_SKINS[..=tier] {
        if !skins.iter().any(|owned| owned == skin) {
            skins.push(json!(skin));
        }
    }
    ch["sword"]["skins"] = json!(skins);
    if ch["sword"]["skin"].as_str().is_none_or(str::is_empty) {
        ch["sword"]["skin"] = json!(TIER_SKINS[tier]);
    }
    before != ch["sword"]
}

fn sword_price(level: i64) -> Result<(i64, i64)> {
    ensure!(
        (1..MAX_SAFE_INTEGER).contains(&level),
        "Cấp phi kiếm không hợp lệ."
    );
    let multiplier = if level % 10 == 0 { 2 } else { 1 };
    let crystal = multiplier * (2 + level / 3);
    let l = level as f64;
    let money = ((400. * l + 17. * l.powf(2.75)) / 100.).round() * 100. * multiplier as f64;
    ensure!(
        money.is_finite() && money > 0. && money <= MAX_SAFE_INTEGER as f64,
        "Chi phí phi kiếm vượt giới hạn."
    );
    Ok((crystal, money as i64))
}

fn sword_up(ch: &mut Value, data: &Value) -> Result<()> {
    ensure!(character_level(ch) >= 15, "Phi kiếm mở từ cấp 15.");
    ensure_sword_unlock(ch);
    let n = count(data, 100)?;
    let level = ch["sword"]["lv"]
        .as_i64()
        .filter(|level| *level > 0 && *level <= MAX_SAFE_INTEGER - n)
        .ok_or_else(|| anyhow::anyhow!("Cấp phi kiếm không hợp lệ."))?;
    let mut crystal = 0_i64;
    let mut money = 0_i64;
    for old in level..level + n {
        let (next_crystal, next_money) = sword_price(old)?;
        crystal = crystal
            .checked_add(next_crystal)
            .filter(|v| *v <= MAX_SAFE_INTEGER)
            .ok_or_else(|| anyhow::anyhow!("Chi phí phi kiếm vượt giới hạn."))?;
        money = money
            .checked_add(next_money)
            .filter(|v| *v <= MAX_SAFE_INTEGER)
            .ok_or_else(|| anyhow::anyhow!("Chi phí phi kiếm vượt giới hạn."))?;
    }
    pay_cost(ch, money, &[])?;
    consume_material(ch, "kiemTinh", crystal)?;
    ch["sword"]["lv"] = json!(level + n);
    ensure_sword_unlock(ch);
    Ok(())
}

/// companion.v2.js pe/he: only level bonuses; ownership/collection modifiers
/// are already supplied by cosmetic_stars.
pub(super) fn sword_modifiers(ch: &Value) -> HashMap<String, f64> {
    let Some(level) = ch["sword"]["lv"]
        .as_i64()
        .filter(|v| (1..=MAX_SAFE_INTEGER).contains(v))
    else {
        return HashMap::new();
    };
    let effective = if level <= 50 {
        level as f64
    } else {
        let extra = level - 50;
        let stages = (extra / 10) as f64;
        50. + 10. * 0.9 * (1. - 0.9_f64.powf(stages)) / 0.09999999999999998
            + (extra % 10) as f64 * 0.9_f64.powf(stages + 1.)
    };
    HashMap::from([
        ("maxHpPct".into(), 0.0006 * effective),
        ("dmgPct".into(), 0.0003 * effective),
    ])
}

#[derive(Default)]
struct SwordEffects {
    speed: f64,
    calm_ms: i64,
    regen: f64,
    teleport: f64,
}

/// companion.v2.js y: only choices in already-open tiers contribute. These
/// utility effects remain independent of the selected appearance.
fn sword_effects(ch: &Value) -> SwordEffects {
    let mut effects = SwordEffects::default();
    let Some(level) = ch["sword"]["lv"]
        .as_i64()
        .filter(|level| (1..=MAX_SAFE_INTEGER).contains(level))
    else {
        return effects;
    };
    let tier = ((level - 1) / 10).min(4) as usize;
    for (at, choice) in ch["sword"]["kq"]
        .as_array()
        .into_iter()
        .flatten()
        .take(tier + 1)
        .enumerate()
    {
        let Some(choice) = choice.as_u64().filter(|choice| *choice < 3) else {
            continue;
        };
        match (at, choice) {
            (0, 0) | (1, 1) => effects.speed += 0.05,
            (2, 2) | (3, 1) => effects.speed += 0.06,
            (4, 0) => effects.speed += 0.08,
            (0, 1) | (2, 0) => effects.calm_ms += 1_500,
            (4, 1) => effects.calm_ms += 1_000,
            (0, 2) | (1, 2) => effects.regen += 0.5,
            (3, 0) | (4, 2) => effects.regen += 1.0,
            (1, 0) | (2, 1) | (3, 2) => effects.teleport += 0.2,
            _ => unreachable!(),
        }
    }
    effects.teleport = effects.teleport.min(0.6);
    effects
}

/// Public fe: an additive movement multiplier while actually riding; speed
/// from level stops at 50 while opened Kiếm Quyết choices still contribute.
pub(super) fn sword_ride_speed_bonus(ch: &Value) -> f64 {
    if ch["sword"]["off"].as_bool().unwrap_or(false) {
        return 0.0;
    }
    let Some(level) = ch["sword"]["lv"]
        .as_i64()
        .filter(|level| (1..=MAX_SAFE_INTEGER).contains(level))
    else {
        return 0.0;
    };
    0.35 + 0.006 * (level.min(50) - 1) as f64 + sword_effects(ch).speed
}

pub(super) fn sword_remount_ms(ch: &Value) -> i64 {
    (5_000 - sword_effects(ch).calm_ms).max(1_000)
}

pub(super) fn sword_regen_multiplier(ch: &Value) -> f64 {
    1.0 + sword_effects(ch).regen
}

pub(super) fn sword_teleport_cost(ch: &Value, base: i64) -> i64 {
    ((base.max(0) as f64) * (1.0 - sword_effects(ch).teleport)).round() as i64
}

fn change_root(state: &AppState, ch: &mut Value, data: &Value) -> Result<()> {
    ensure!(
        data.get("sub").is_none_or(Value::is_boolean),
        "Linh căn không hợp lệ."
    );
    let sub = data["sub"].as_bool().unwrap_or(false);
    let new_el = data["el"]
        .as_str()
        .filter(|el| ELEMENTS.contains(el))
        .ok_or_else(|| anyhow::anyhow!("Ngũ hành không hợp lệ."))?;
    let mut root = ch["root"].clone();
    let elements = root["elements"]
        .as_array()
        .filter(|els| (1..=2).contains(&els.len()))
        .ok_or_else(|| anyhow::anyhow!("Linh căn không hợp lệ."))?;
    ensure!(
        elements
            .iter()
            .all(|el| el.as_str().is_some_and(|el| ELEMENTS.contains(&el)))
            && (elements.len() == 1 || elements[0] != elements[1]),
        "Linh căn không hợp lệ."
    );
    ensure!(!sub || elements.len() == 2, "Chưa có linh căn phụ.");
    ensure!(
        sub || !truthy(&root["variant"]),
        "Không thể tẩy linh căn chính đã dị biến."
    );
    ensure!(
        !elements.iter().any(|el| el == new_el) && root["song"]["el"] != new_el,
        "Linh căn này đã có hoặc đang khai mở."
    );
    let selected = usize::from(sub);
    let old_el = elements[selected].as_str().unwrap().to_owned();
    let pure = root["pure"][&old_el].as_i64().unwrap_or(20).clamp(20, 100);
    let refund: i64 = (20..pure).map(|p| 1 + p / 20).sum();
    let mut next_elements = elements.clone();
    next_elements[selected] = json!(new_el);
    let mut next_pure = serde_json::Map::new();
    for el in &next_elements {
        let el = el.as_str().unwrap();
        let value = if el == new_el {
            20
        } else {
            root["pure"][el].as_i64().unwrap_or(20).clamp(20, 100)
        };
        next_pure.insert(el.to_owned(), json!(value));
    }
    consume_uid(ch, data, "tayCanDan")?;
    root["elements"] = json!(next_elements);
    root["pure"] = json!(next_pure);
    ch["root"] = root;
    if refund > 0 {
        insert_owned_item(
            state,
            ch,
            json!({"id":format!("tinhPhach_{old_el}"),"qty":refund}),
        )
        .map_err(anyhow::Error::msg)?;
    }
    Ok(())
}

fn treasure_fuse(state: &AppState, ch: &mut Value, data: &Value) -> Result<()> {
    let n = count(data, 20)?;
    // Finish material consumption before capacity checks. Each recipe keeps
    // its own linked status when a batch crosses bound/unbound stacks.
    let mut outputs = Vec::with_capacity(n as usize);
    for _ in 0..n {
        outputs.push(consume_material(ch, "tangBaoDo", 5)?);
    }
    for bound in outputs {
        insert_owned_item(state, ch, json!({"id":"tangBaoDoCC","qty":1,"bound":bound}))
            .map_err(anyhow::Error::msg)?;
    }
    Ok(())
}

pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    _now: i64,
) -> Result<bool> {
    if !handles(msg) {
        return Ok(false);
    }
    ensure!(data.is_object(), "Yêu cầu không hợp lệ.");
    ensure!(
        ch["hp"].as_i64().is_none_or(|hp| hp > 0)
            && !truthy(&ch["trial"])
            && !matches!(
                ch["action"].as_str(),
                Some("dead" | "breakthrough" | "tribulation")
            ),
        "Đang bận hoặc tử trận, không thể thực hiện."
    );
    let mut candidate = ch.clone();
    match msg {
        "swordUp" => sword_up(&mut candidate, data)?,
        "changeRoot" => change_root(state, &mut candidate, data)?,
        "treasureFuse" => treasure_fuse(state, &mut candidate, data)?,
        _ => unreachable!(),
    }
    *ch = candidate;
    Ok(true)
}

#[cfg(test)]
#[path = "ordinary_actions_tests.rs"]
mod tests;
