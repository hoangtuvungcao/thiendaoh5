//! Public generic gear rolls from maps.Tu/Cu/Oc and tinhVuc.Pr/H/U/zr/Br.
//!
//! This accepts the quality bonus explicitly. The public world-boss catalog
//! stores `rarityBonus: 1.5`, but its private drop caller is not shipped; treating
//! that field as Pr's second argument is a documented native-server choice at
//! the call site, rather than evidence of a visible public server algorithm.
//! This module does not choose slots, sets, uniques, pity or limited-drop caps.
use crate::state::AppState;
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::collections::HashSet;

const QUALITY_WEIGHTS: [f64; 6] = [62., 25., 9., 3.2, 0.7, 0.1];

fn roll(rng: &mut impl FnMut() -> f64) -> Result<f64> {
    let value = rng();
    ensure!(
        value.is_finite() && (0.0..1.0).contains(&value),
        "Kết quả rơi trang bị không hợp lệ."
    );
    Ok(value)
}

/// Public Pr with the remaining multipliers at their visible defaults.
fn quality(bonus: f64, rng: &mut impl FnMut() -> f64) -> Result<i64> {
    ensure!(
        bonus.is_finite() && bonus >= 0.,
        "Hệ số phẩm chất không hợp lệ."
    );
    let weights: [f64; 6] =
        std::array::from_fn(|index| QUALITY_WEIGHTS[index] * (1. + bonus).powi(index as i32));
    let total: f64 = weights.iter().sum();
    ensure!(
        total.is_finite() && total > 0.,
        "Trọng số phẩm chất không hợp lệ."
    );
    let mut target = roll(rng)? * total;
    for (index, weight) in weights.iter().enumerate() {
        if target < *weight {
            return Ok(index as i64);
        }
        target -= weight;
    }
    // Pr initializes its result to zero, including floating-point edge fallthrough.
    Ok(0)
}

fn rounded(value: f64) -> f64 {
    if value.abs() >= 1. {
        (value + 0.5).floor()
    } else {
        // toFixed rounds the exact binary value to decimal, not a previously
        // rounded `value * 1000` double. Ties go away from zero.
        let bits = value.abs().to_bits();
        let exponent = ((bits >> 52) & 0x7ff) as u32;
        let mantissa = (bits & ((1u64 << 52) - 1)) | if exponent == 0 { 0 } else { 1u64 << 52 };
        let shift = if exponent == 0 { 1074 } else { 1075 - exponent };
        if shift >= 128 {
            return 0.;
        }
        let scaled = u128::from(mantissa) * 1000;
        let whole = scaled >> shift;
        let remainder = scaled & ((1u128 << shift) - 1);
        let rounded = whole + u128::from(remainder >= (1u128 << (shift - 1)));
        if rounded == 0 {
            0.
        } else {
            value.signum() * rounded as f64 / 1000.
        }
    }
}

fn jade(id: &str) -> bool {
    id == "macNgoc"
        || id
            .strip_prefix("macNgoc_")
            .is_some_and(|n| n.parse::<u64>().is_ok_and(|n| (2..=11).contains(&n)))
}

fn pools() -> &'static Value {
    crate::catalog::document("inventory_affix_data")
}

fn extra() -> &'static Value {
    crate::catalog::document("inventory_reforge_data")
}

fn pool(def: &Value) -> Result<Vec<(String, f64)>> {
    let tier = def["tier"].as_u64().context("Bậc trang bị không hợp lệ.")?;
    let slot = def["slot"].as_str().context("Ô trang bị không hợp lệ.")?;
    let band = if tier < 3 { "low" } else { "high" };
    let name = if slot == "weapon" {
        let candidate = format!("weapon/{}/{band}", def["sect"].as_str().unwrap_or(""));
        if pools()["pools"].get(&candidate).is_some() {
            candidate
        } else {
            // Public Cu treats weapons without a magical sect as physical.
            format!("weapon/thaiHu/{band}")
        }
    } else {
        extra()["aliases"][format!("{slot}/{band}")]
            .as_str()
            .context("Thiếu nhóm dòng trang bị.")?
            .to_owned()
    };
    let entries = pools()["pools"]
        .get(&name)
        .or_else(|| extra()["pools"].get(&name))
        .and_then(Value::as_array)
        .context("Thiếu nhóm dòng trang bị.")?;
    let mut seen = HashSet::new();
    entries
        .iter()
        .map(|entry| {
            let key = entry[0].as_str().context("Dòng trang bị không hợp lệ.")?;
            let weight = entry[1].as_f64().context("Trọng số dòng không hợp lệ.")?;
            ensure!(
                weight.is_finite() && weight > 0. && seen.insert(key),
                "Nhóm dòng trang bị không hợp lệ."
            );
            Ok((key.to_owned(), weight))
        })
        .collect()
}

fn new_affix(
    def: &Value,
    keys: &[(String, f64)],
    aff: &[Value],
    rng: &mut impl FnMut() -> f64,
) -> Result<Option<Value>> {
    let candidates: Vec<_> = keys
        .iter()
        .filter(|(key, _)| !aff.iter().any(|line| line[0].as_str() == Some(key)))
        .collect();
    if candidates.is_empty() {
        return Ok(None);
    }
    let total: f64 = candidates.iter().map(|(_, weight)| *weight).sum();
    ensure!(
        total.is_finite() && total > 0.,
        "Trọng số dòng không hợp lệ."
    );
    let mut target = roll(rng)? * total;
    let mut key = candidates.last().unwrap().0.clone();
    for (candidate, weight) in candidates {
        if target < *weight {
            key = candidate.clone();
            break;
        }
        target -= weight;
    }
    let tier = def["tier"].as_u64().unwrap().to_string();
    let base = pools()["bases"][&tier]
        .get(&key)
        .or_else(|| extra()["bases"][&tier].get(&key))
        .and_then(Value::as_f64)
        .context("Thiếu trị số dòng trang bị.")?;
    let scale = if ["wrist", "ring", "head", "earring"].contains(&def["slot"].as_str().unwrap()) {
        0.25
    } else {
        1.
    };
    let value = rounded(base * scale * (0.55 + 0.44999999999999996 * roll(rng)?));
    ensure!(value.is_finite(), "Trị số dòng không hợp lệ.");
    Ok(Some(json!([key, value])))
}

/// Create one independent, unbound generic drop. No forged client gear is read.
pub(super) fn generate(
    state: &AppState,
    id: &str,
    bonus: f64,
    rng: &mut impl FnMut() -> f64,
) -> Result<Value> {
    let def = state
        .items_catalog
        .get(id)
        .context("Trang bị không tồn tại.")?;
    ensure!(def["kind"] == "gear", "Vật phẩm không phải trang bị.");
    ensure!(
        def["tier"].as_u64().is_some_and(|n| (1..=23).contains(&n))
            && def["slot"].as_str().is_some_and(|s| [
                "weapon", "robe", "belt", "boots", "pendant", "artifact", "wrist", "ring", "head",
                "earring"
            ]
            .contains(&s)),
        "Dữ liệu trang bị không hợp lệ."
    );
    let keys = pool(def)?;
    // Explicit Pr is evaluated even when zr subsequently overrides fixed rarity.
    let rolled = quality(bonus, rng)?;
    let q = match def.get("fixedRarity") {
        Some(value) => value
            .as_u64()
            .filter(|n| *n <= 5)
            .context("Phẩm chất cố định không hợp lệ.")? as i64,
        None => rolled,
    };
    let mut aff = Vec::new();
    let count = if let Some(fixed) = def.get("fixedAff") {
        let fixed = fixed.as_array().context("Dòng cố định không hợp lệ.")?;
        for line in fixed {
            let key = line[0].as_str().context("Dòng cố định không hợp lệ.")?;
            let base = line[1]
                .as_f64()
                .filter(|n| n.is_finite())
                .context("Trị số cố định không hợp lệ.")?;
            ensure!(
                !aff.iter().any(|v: &Value| v[0] == key),
                "Dòng cố định bị trùng."
            );
            aff.push(json!([key, rounded(base * (0.85 + 0.15 * roll(rng)?))]));
        }
        fixed.len() + 2
    } else {
        q as usize
    };
    while aff.len() < count {
        let Some(line) = new_affix(def, &keys, &aff, rng)? else {
            break;
        };
        aff.push(line);
    }
    // Source B consumes one final draw for its transient eight-character UID.
    // A mail attachment has no owned identity; insert_owned_item assigns a fresh
    // durable UUID on claiming, so retain the draw without copying that UID.
    roll(rng)?;
    let mut item = json!({"id":id,"qty":1,"q":q,"plus":0,"aff":aff});
    if def["unique"] == true || q >= 4 {
        item["locked"] = json!(true);
        if !jade(id) {
            item["sock"] = json!([""]);
        }
    }
    Ok(item)
}

#[cfg(test)]
#[path = "world_boss_gear_tests.rs"]
mod tests;
