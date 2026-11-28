//! Public ordinary-gear quality, weighted affixes, value rolls and sockets.
use crate::state::AppState;
use anyhow::{ensure, Context};
use serde_json::{json, Value};
use std::collections::HashSet;
use std::sync::OnceLock;

fn tables() -> &'static Value {
    static DATA: OnceLock<Value> = OnceLock::new();
    DATA.get_or_init(|| {
        serde_json::from_str(include_str!("inventory_affix_data.json"))
            .expect("validated embedded public affix data")
    })
}
fn reforge_data() -> &'static Value {
    static DATA: OnceLock<Value> = OnceLock::new();
    DATA.get_or_init(|| {
        serde_json::from_str(include_str!("inventory_reforge_data.json"))
            .expect("validated embedded public reforge data")
    })
}

/// Public maps.js Cu pools also serve set, unique, artifact and legacy gear.
pub(super) fn reforge_row(state: &AppState, id: &str) -> anyhow::Result<Value> {
    let def = state
        .items_catalog
        .get(id)
        .context("Trang bị không hợp lệ.")?;
    let slot = def["slot"]
        .as_str()
        .filter(|s| !s.is_empty())
        .context("Ô trang bị không hợp lệ.")?;
    let tier = def["tier"]
        .as_u64()
        .filter(|t| (1..=23).contains(t))
        .context("Bậc trang bị không hợp lệ.")?;
    ensure!(def["kind"] == "gear", "Vật phẩm không phải trang bị.");
    let band = if tier < 3 { "low" } else { "high" };
    let candidate = format!("weapon/{}/{band}", def["sect"].as_str().unwrap_or(""));
    let pool = if slot == "weapon" {
        if tables()["pools"].get(&candidate).is_some() {
            candidate
        } else {
            format!("weapon/thaiHu/{band}")
        }
    } else {
        reforge_data()["aliases"][format!("{slot}/{band}")]
            .as_str()
            .or_else(|| reforge_data()["aliases"][format!("unknown/{band}")].as_str())
            .context("Thiếu nhóm dòng trang bị.")?
            .to_owned()
    };
    let jade = id == "macNgoc"
        || id
            .strip_prefix("macNgoc_")
            .is_some_and(|n| n.parse::<u64>().is_ok_and(|n| n > 0));
    Ok(json!({"id":id,"slot":slot,"tier":tier,"pool":pool,
        "fixed":def["fixedAff"].as_array().map_or(0, Vec::len),
        "special":def["unique"]==true || jade,"jade":jade,
        "income":reforge_data()["tierIncome"][tier as usize - 1]}))
}

/// Public tinhVuc.js dl/fl/H/U: low ordinary rolls, squared HQ, full special rolls.
pub(super) fn reforge_line(
    state: &AppState,
    item: &Value,
    line: usize,
    hq: bool,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    let row = reforge_row(
        state,
        item["id"].as_str().context("Trang bị không hợp lệ.")?,
    )?;
    let aff = item["aff"].as_array().context("Trang bị chưa có dòng.")?;
    ensure!(
        line >= row["fixed"].as_u64().unwrap() as usize && line < aff.len(),
        "Không thể tái tạo dòng cố định hoặc dòng không tồn tại."
    );
    let special = row["special"] == true;
    let hq = hq && !special;
    let old_key = aff[line][0]
        .as_str()
        .context("Dòng trang bị không hợp lệ.")?;
    let key = if hq {
        old_key.to_owned()
    } else {
        let others: HashSet<&str> = aff
            .iter()
            .enumerate()
            .filter(|(i, _)| *i != line)
            .filter_map(|(_, a)| a[0].as_str())
            .collect();
        let pool: Vec<_> = keys(&row)?
            .into_iter()
            .filter(|(k, _)| !others.contains(k.as_str()))
            .collect();
        ensure!(!pool.is_empty(), "Không còn dòng hợp lệ để tái tạo.");
        let total: f64 = pool.iter().map(|(_, w)| w).sum();
        let target = checked_roll(rng)? * total;
        let mut sum = 0.;
        pool.iter()
            .find(|(_, w)| {
                sum += w;
                target < sum
            })
            .unwrap_or_else(|| pool.last().unwrap())
            .0
            .clone()
    };
    ensure!(
        !aff.iter()
            .enumerate()
            .any(|(i, a)| i != line && a[0] == key),
        "Dòng trang bị bị trùng."
    );
    let tier = row["tier"].as_u64().unwrap().to_string();
    let base = tables()["bases"][&tier]
        .get(&key)
        .or_else(|| reforge_data()["bases"][&tier].get(&key))
        .and_then(Value::as_f64)
        .context("Thiếu trị số dòng trang bị.")?;
    let scale = if ["wrist", "ring", "head", "earring"].contains(&row["slot"].as_str().unwrap()) {
        0.25
    } else {
        1.
    };
    let (lo, hi, power) = if special {
        (0., 1., if row["jade"] == true { 3.5 } else { 1. })
    } else if hq {
        (0.5, 1., 2.)
    } else {
        (0., 0.5, 1.)
    };
    let raw = base
        * scale
        * (0.55 + 0.44999999999999996 * (lo + (hi - lo) * checked_roll(rng)?.powf(power)));
    let unit = if raw.abs() >= 1. { 1. } else { 1000. };
    let mut value = if hi >= 1. {
        rounded(raw)
    } else {
        (raw * unit).trunc() / unit
    };
    if lo > 0. {
        let normalized =
            ((value.abs() / (base * scale).abs() - 0.55) / 0.44999999999999996).clamp(0., 1.);
        if normalized < lo {
            value = raw.signum() * (raw.abs() * unit).ceil() / unit;
        }
    }
    ensure!(
        value.is_finite() && value != 0.,
        "Dòng tái tạo không có tác dụng."
    );
    Ok(json!([key, value]))
}
pub(super) fn recipe(state: &AppState, id: &str) -> anyhow::Result<&'static Value> {
    let row = tables()["recipes"]
        .get(id)
        .context("Chưa có công thức luyện khí.")?;
    let def = state
        .items_catalog
        .get(id)
        .context("Chưa có trang bị trong dữ liệu máy chủ.")?;
    ensure!(
        def["kind"] == "gear"
            && def["slot"] == row["slot"]
            && def["tier"] == row["tier"]
            && def["sect"] == row["sect"]
            && def["unique"] != true,
        "Công thức không khớp dữ liệu trang bị máy chủ."
    );
    Ok(row)
}
pub(super) fn checked_roll(rng: &mut impl FnMut() -> f64) -> anyhow::Result<f64> {
    let value = rng();
    ensure!(
        value.is_finite() && (0.0..1.0).contains(&value),
        "Kết quả luyện khí không hợp lệ."
    );
    Ok(value)
}
pub(super) fn quality(value: f64) -> anyhow::Result<i64> {
    ensure!(
        value.is_finite() && (0.0..1.0).contains(&value),
        "Kết quả phẩm chất không hợp lệ."
    );
    let mut sum = 0.;
    for (index, weight) in [45., 40., 14.6, 0.4].iter().enumerate() {
        sum += weight;
        if value * 100. < sum {
            return Ok(index as i64 + 1);
        }
    }
    Ok(4)
}
pub(super) fn keys(row: &Value) -> anyhow::Result<Vec<(String, f64)>> {
    let name = row["pool"].as_str().context("Thiếu nhóm dòng trang bị.")?;
    let pool = tables()["pools"]
        .get(name)
        .or_else(|| reforge_data()["pools"].get(name))
        .context("Thiếu nhóm dòng trang bị.")?
        .as_array()
        .context("Thiếu nhóm dòng trang bị.")?;
    let mut seen = HashSet::new();
    pool.iter()
        .map(|entry| {
            let key = entry[0].as_str().context("Dòng trang bị không hợp lệ.")?;
            let weight = entry[1]
                .as_f64()
                .context("Trọng số dòng trang bị không hợp lệ.")?;
            ensure!(
                weight.is_finite() && weight > 0. && seen.insert(key),
                "Nhóm dòng trang bị không hợp lệ."
            );
            Ok((key.to_owned(), weight))
        })
        .collect()
}
fn rounded(value: f64) -> f64 {
    if value.abs() >= 1. {
        (value + 0.5).floor()
    } else {
        (value * 1000. + 0.5).floor() / 1000.
    }
}
pub(super) fn base_value(row: &Value, key: &str) -> anyhow::Result<f64> {
    let tier = row["tier"]
        .as_i64()
        .context("Bậc trang bị không hợp lệ.")?
        .to_string();
    let base = tables()["bases"][&tier]
        .get(key)
        .or_else(|| reforge_data()["bases"][&tier].get(key))
        .and_then(Value::as_f64)
        .context("Thiếu trị số dòng trang bị.")?;
    Ok(base
        * if ["wrist", "ring", "head", "earring"].contains(&row["slot"].as_str().unwrap_or("")) {
            0.25
        } else {
            1.
        })
}
pub(super) fn new_affix(
    row: &Value,
    excluded: &[String],
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    let pool: Vec<_> = keys(row)?
        .into_iter()
        .filter(|(k, _)| !excluded.contains(k))
        .collect();
    ensure!(!pool.is_empty(), "Không còn dòng thuộc tính phù hợp.");
    let target = checked_roll(rng)? * pool.iter().map(|(_, w)| w).sum::<f64>();
    let mut sum = 0.;
    let key = pool
        .iter()
        .find(|(_, w)| {
            sum += w;
            target < sum
        })
        .unwrap_or_else(|| pool.last().unwrap())
        .0
        .clone();
    rolled_affix(row, key, rng)
}
pub(super) fn rolled_affix(
    row: &Value,
    key: String,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    let tier = row["tier"]
        .as_i64()
        .context("Bậc trang bị không hợp lệ.")?
        .to_string();
    let _ = tier;
    let value = rounded(base_value(row, &key)? * (0.55 + 0.45 * checked_roll(rng)?));
    ensure!(
        value.is_finite() && value != 0.,
        "Dòng trang bị không có tác dụng."
    );
    Ok(json!([key, value]))
}
pub(super) fn generate(
    row: &Value,
    focus: Option<&str>,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    let q = quality(checked_roll(rng)?)?;
    let mut pool = keys(row)?;
    let count = (q as usize).min(pool.len());
    ensure!(count > 0, "Trang bị chưa có nhóm dòng.");
    let mut picked = Vec::new();
    if let Some(key) = focus {
        let index = pool
            .iter()
            .position(|(k, _)| k == key)
            .context("Không thể định dòng này cho trang bị.")?;
        picked.push(rolled_affix(row, pool.remove(index).0, rng)?);
    }
    while picked.len() < count {
        let total: f64 = pool.iter().map(|(_, w)| *w).sum();
        ensure!(
            total.is_finite() && total > 0.,
            "Trọng số dòng trang bị không hợp lệ."
        );
        let target = checked_roll(rng)? * total;
        let mut acc = 0.;
        let mut index = pool.len() - 1;
        for (i, (_, weight)) in pool.iter().enumerate() {
            acc += weight;
            if target < acc {
                index = i;
                break;
            }
        }
        picked.push(rolled_affix(row, pool.remove(index).0, rng)?);
    }
    let aff = picked;
    Ok(
        json!({"id":row["id"],"qty":1,"q":q,"plus":0,"star":0,"tg":0,
        "aff":aff,"sock":if q>=4 {json!([""])} else {json!([])},"bound":true,"locked":q>=4}),
    )
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn public_quality_weights_have_exact_boundaries_and_reject_bad_rng() {
        for (roll, q) in [
            (0., 1),
            (0.449999, 1),
            (0.45, 2),
            (0.849999, 2),
            (0.85, 3),
            (0.995999, 3),
            (0.996, 4),
            (0.999999, 4),
        ] {
            assert_eq!(quality(roll).unwrap(), q);
        }
        for value in [f64::NAN, f64::INFINITY, -0.1, 1.] {
            assert!(quality(value).is_err());
        }
    }
    #[test]
    fn every_public_recipe_generates_real_unique_allowed_affixes() {
        let state = crate::state::test_support::state();
        for (id, row) in tables()["recipes"].as_object().unwrap() {
            recipe(&state, id).unwrap();
            for quality_roll in [0., 0.5, 0.9, 0.999] {
                let mut first = true;
                let gear = generate(row, None, &mut || {
                    if first {
                        first = false;
                        quality_roll
                    } else {
                        0.5
                    }
                })
                .unwrap();
                let allowed = keys(row).unwrap();
                let aff = gear["aff"].as_array().unwrap();
                assert_eq!(aff.len(), gear["q"].as_u64().unwrap() as usize);
                let mut seen = HashSet::new();
                for line in aff {
                    let key = line[0].as_str().unwrap();
                    assert!(seen.insert(key));
                    assert!(allowed.iter().any(|(k, _)| k == key));
                    assert_ne!(line[1].as_f64().unwrap(), 0.);
                }
                assert_eq!(gear["bound"], true);
            }
        }
    }
    #[test]
    fn focus_is_first_and_bad_input_cannot_make_placeholder_gear() {
        let state = crate::state::test_support::state();
        let row = recipe(&state, "wp_thaiHu_3").unwrap();
        let key = keys(row).unwrap()[0].0.clone();
        let gear = generate(row, Some(&key), &mut || 0.9).unwrap();
        assert_eq!(gear["aff"][0][0], key);
        assert!(generate(row, Some("inventedStat"), &mut || 0.5).is_err());
        assert!(generate(row, None, &mut || f64::NAN).is_err());
        assert_eq!(rounded(-1.5), -1.);
    }

    #[test]
    fn public_value_rolls_start_at_fifty_five_percent_and_respect_slot_scaling() {
        let state = crate::state::test_support::state();
        let row = recipe(&state, "wp_thaiHu_3").unwrap();
        // Public crit base .0255 at tier 3; zero roll produces .014025 -> .014.
        let gear = generate(row, Some("crit"), &mut || 0.).unwrap();
        assert_eq!(gear["aff"][0], json!(["crit", 0.014]));
        for id in ["wrist_3", "ring_3"] {
            let row = recipe(&state, id).unwrap();
            let key = keys(row).unwrap()[0].0.clone();
            let gear = generate(row, Some(&key), &mut || 0.).unwrap();
            let raw = tables()["bases"]["3"][&key].as_f64().unwrap();
            assert_eq!(gear["aff"][0], json!([key, rounded(raw * 0.25 * 0.55)]));
        }
    }

    #[test]
    fn public_high_quality_outputs_start_with_one_empty_socket() {
        let state = crate::state::test_support::state();
        let row = recipe(&state, "wp_thaiHu_3").unwrap();
        for (quality_roll, expected) in [
            (0., json!([])),
            (0.5, json!([])),
            (0.9, json!([])),
            (0.999, json!([""])),
        ] {
            let mut first = true;
            let gear = generate(row, None, &mut || {
                if first {
                    first = false;
                    quality_roll
                } else {
                    0.5
                }
            })
            .unwrap();
            assert_eq!(gear["sock"], expected);
            assert_eq!(gear["locked"], gear["q"].as_i64().unwrap() >= 4);
        }
    }

    #[test]
    fn public_focus_value_is_rolled_before_the_next_weighted_key() {
        let state = crate::state::test_support::state();
        let row = recipe(&state, "wp_thaiHu_3").unwrap();
        let mut rolls = [0.5, 0., 0., 0.5].into_iter();
        let gear = generate(row, Some("crit"), &mut || {
            rolls.next().expect("public RNG order")
        })
        .unwrap();
        assert_eq!(gear["aff"][0], json!(["crit", 0.014]));
        let next = keys(row)
            .unwrap()
            .into_iter()
            .find(|(key, _)| key != "crit")
            .unwrap()
            .0;
        let raw = tables()["bases"]["3"][&next].as_f64().unwrap();
        assert_eq!(gear["aff"][1], json!([next, rounded(raw * 0.775)]));
        assert!(rolls.next().is_none());
    }
}
