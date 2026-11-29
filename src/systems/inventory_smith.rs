use super::cultivation::consume_item_by_id;
use crate::state::AppState;
use crate::ws::{reject_action, send_room_msg};
use rand::Rng;
use serde_json::{json, Value};
use std::{collections::HashSet, sync::Arc};
use tokio::sync::mpsc;

#[path = "inventory_advanced.rs"]
mod advanced;
#[path = "inventory_affixes.rs"]
mod affixes;
#[path = "inventory_forge.rs"]
mod forge;
#[cfg(test)]
#[path = "inventory_forge_handlers.rs"]
mod forge_handler_regressions;
#[cfg(test)]
#[path = "inventory_forge_socket_tests.rs"]
mod forge_socket_regressions;
#[path = "inventory_gear_sets.rs"]
mod gear_sets;
#[path = "inventory_jade.rs"]
mod jade;
#[cfg(test)]
#[path = "inventory_liveops_progress_tests.rs"]
mod liveops_progress_regressions;
#[path = "inventory_profession.rs"]
mod profession;
#[path = "inventory_reforge.rs"]
mod reforge;
#[path = "inventory_salvage.rs"]
mod salvage;

/// Currency-per-hour and gear-tier curves from public maps.js (Df/kf/h).
pub(crate) fn hourly_linh_thach(level: i64) -> f64 {
    50_000.0
        * ((level.max(0) + 2) as f64 / 20.0).min(1.0)
        * 1.055_f64.powf((level - 15).max(0) as f64)
        * 0.7_f64.powf((level - 44).clamp(0, 8) as f64 / 8.0)
}

pub(crate) fn character_level(ch: &Value) -> i64 {
    ch["realm"].as_i64().unwrap_or(0).max(0) * 9 + ch["layer"].as_i64().unwrap_or(1).clamp(1, 9) - 1
}

pub(crate) fn equip_owned_item(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
) -> anyhow::Result<()> {
    gear_sets::equip(state, ch, data)
}

pub(crate) fn unequip_owned_item(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
) -> anyhow::Result<()> {
    gear_sets::unequip(state, ch, data)
}

/// Public Jade migration initializes the wash tab once, preserving existing
/// rolls and extending them when the jade's rarity opens an additional line.
pub(crate) fn initialize_jade_glyphs(_state: &AppState, ch: &mut Value) {
    jade::initialize_owned(ch, &mut rand::random::<f64>);
}

pub(crate) fn evolve_owned_jade(
    state: &AppState,
    ch: &mut Value,
    stage: i64,
) -> anyhow::Result<()> {
    jade::evolve_owned(state, ch, stage, &mut rand::random::<f64>)
}

pub(crate) fn equipment_modifiers(
    state: &AppState,
    ch: &Value,
) -> std::collections::HashMap<String, f64> {
    let mut sum = std::collections::HashMap::new();
    let Some(eq) = ch["equipment"].as_object() else {
        return sum;
    };
    const TIER_SCALE: [f64; 23] = [
        1., 2.2, 4., 6.5, 10., 14., 19., 25.5, 33., 42., 55., 72., 92., 118., 150., 190., 240.,
        302., 380., 478., 600., 755., 950.,
    ];
    const TIER_LEVEL: [i64; 23] = [
        0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88, 92, 97,
    ];
    let fractional = |key: &str| {
        key.ends_with("Pct")
            || [
                "crit",
                "critDmg",
                "dodge",
                "lifesteal",
                "cdr",
                "reflect",
                "hit",
                "critRes",
                "critDmgRes",
                "pen",
                "elemAtk",
                "elemRes",
                "effHit",
                "effRes",
                "healOut",
            ]
            .contains(&key)
    };
    let round = |key: &str, v: f64| {
        if v.abs() >= 1. && !fractional(key) {
            v.round()
        } else {
            (v * 1000.).round() / 1000.
        }
    };
    for item in eq.values() {
        let mut item_sum = std::collections::HashMap::new();
        let Some(def) = state.items_catalog.get(item["id"].as_str().unwrap_or("")) else {
            continue;
        };
        let q = item["q"].as_u64().unwrap_or(0).min(5) as usize;
        let rarity = state.mechanics_raw["rarities"][q]["mult"]
            .as_f64()
            .unwrap_or(1.);
        let plus = item["plus"].as_i64().unwrap_or(0).clamp(0, 15);
        let star = item["star"].as_i64().unwrap_or(0).clamp(0, 20);
        let mult = rarity * (1. + 0.07 * plus as f64)
            + 0.03 * star.min(10) as f64
            + 0.15 * (star - 10).max(0) as f64;
        if let Some(base) = def["base"].as_object() {
            for (key, value) in base {
                let factor = if key == "speedPct" || key == "crit" {
                    rarity
                } else {
                    mult
                };
                *item_sum.entry(key.clone()).or_default() +=
                    round(key, value.as_f64().unwrap_or(0.) * factor);
            }
        }
        let slot = def["slot"].as_str().unwrap_or("");
        let slot_mult = if ["wrist", "head", "ring", "earring"].contains(&slot) {
            0.25
        } else {
            1.
        };
        if let Some(affixes) = item["aff"].as_array() {
            for (index, aff) in affixes.iter().enumerate() {
                let Some(key) = aff[0].as_str() else {
                    continue;
                };
                let mut value = aff[1].as_f64().unwrap_or(0.);
                let fixed = def["fixedAff"].as_array().is_some_and(|a| index < a.len());
                if fixed {
                    if let Some(base) = def["fixedAff"]
                        .as_array()
                        .and_then(|a| a.iter().find(|v| v[0] == key))
                        .and_then(|v| v[1].as_f64())
                    {
                        let growth = 0.03 * item["tg"].as_i64().unwrap_or(0).clamp(0, 5) as f64;
                        value = base.signum() * base.abs().min(value.abs() + growth * base.abs());
                    }
                } else {
                    // Public Yr -> Ge/_g doubles already quarter-scaled
                    // wrist/ring rolls. Gem scaling stays separate below.
                    value *= if ["wrist", "ring"].contains(&slot) {
                        2.
                    } else {
                        1.
                    };
                }
                *item_sum.entry(key.to_string()).or_default() += value;
            }
        }
        let group = match slot {
            "weapon" => "weapon",
            "robe" | "belt" | "wrist" | "head" => "armor",
            _ => "acc",
        };
        let tier = def["tier"].as_u64().unwrap_or(1).clamp(1, 23) as usize;
        for id in item["sock"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(Value::as_str)
            .filter(|id| !id.is_empty())
        {
            let Some(gem) = state
                .items_catalog
                .get(id)
                .map(|d| &d["gem"])
                .filter(|g| g.is_object())
            else {
                continue;
            };
            let el = gem["el"].as_str().unwrap_or("");
            let grade = gem["grade"].as_u64().unwrap_or(1).clamp(1, 10) as usize - 1;
            let Some(lines) = state.mechanics_raw["gems"]
                .as_array()
                .and_then(|a| a.iter().find(|g| g["el"] == el))
                .and_then(|d| d["lines"][group].as_array())
            else {
                continue;
            };
            for line in lines {
                let Some(key) = line[0].as_str() else {
                    continue;
                };
                let pct = fractional(key);
                let special = !["kim", "moc", "thuy", "hoa", "tho", "thai"].contains(&el);
                let grade_mult = if special {
                    if pct {
                        [0., 0., 0.55, 0.76, 0.98, 1.15, 1.32, 1.52, 1.75, 2.01][grade]
                    } else {
                        [0., 0., 0.9, 1.25, 1.65, 2.1, 2.42, 2.78, 3.2, 3.68][grade]
                    }
                } else if el == "thai" {
                    if pct {
                        [0.2, 0.33, 0.48, 0.9, 1.12, 1.4, 1.68, 2.02, 2.42, 2.9][grade]
                    } else {
                        [0.3, 0.5, 0.78, 1.1, 1.7, 2.7, 3.24, 3.89, 4.67, 5.6][grade]
                    }
                } else if pct {
                    [0.2, 0.33, 0.48, 0.66, 0.85, 0.96, 1.1, 1.27, 1.46, 1.68][grade]
                } else {
                    [0.3, 0.5, 0.78, 1.1, 1.5, 1.8, 2.05, 2.34, 2.65, 2.98][grade]
                };
                let tier_mult = if pct {
                    1. + 0.35 * (tier - 1) as f64
                } else if ["canCot", "lucDao", "thanPhap", "linhThuc"].contains(&key) {
                    1. + 0.4 * TIER_LEVEL[tier - 1] as f64
                } else {
                    TIER_SCALE[tier - 1]
                };
                let value = line[1].as_f64().unwrap_or(0.) * grade_mult * tier_mult;
                let value = if value.abs() >= 1. {
                    value.round()
                } else {
                    (value * 1000.).round() / 1000.
                };
                *item_sum.entry(key.to_string()).or_default() += value * slot_mult;
            }
        }
        jade::apply_stats(item, &mut item_sum);
        for (key, value) in item_sum {
            *sum.entry(key).or_default() += value;
        }
    }
    sum
}

pub(crate) fn pay_cost(
    ch: &mut Value,
    money: i64,
    materials: &[(&str, i64)],
) -> anyhow::Result<()> {
    anyhow::ensure!(
        money >= 0 && ch["linhThach"].as_i64().unwrap_or(0) >= money,
        "Không đủ linh thạch."
    );
    let mut next = ch.clone();
    for (id, qty) in materials {
        anyhow::ensure!(
            *qty >= 0 && (*qty == 0 || consume_item_by_id(&mut next, id, *qty)),
            "Không đủ nguyên liệu: {}.",
            id
        );
    }
    next["linhThach"] = json!(next["linhThach"].as_i64().unwrap_or(0) - money);
    *ch = next;
    Ok(())
}

fn gear_path(ch: &Value, uid: &str) -> Option<Vec<String>> {
    if let Some((i, _)) = ch["inventory"]
        .as_array()?
        .iter()
        .enumerate()
        .find(|(_, it)| it["uid"].as_str() == Some(uid))
    {
        return Some(vec!["inventory".into(), i.to_string()]);
    }
    ch["equipment"]
        .as_object()?
        .iter()
        .find(|(_, it)| it["uid"].as_str() == Some(uid))
        .map(|(key, _)| vec!["equipment".into(), key.clone()])
}

fn item_at<'a>(ch: &'a Value, path: &[String]) -> &'a Value {
    if path[0] == "inventory" {
        &ch["inventory"][path[1].parse::<usize>().unwrap()]
    } else {
        &ch["equipment"][&path[1]]
    }
}

/// Public tinhVuc.js Ti/Ci consumes linked stacks first, from the end of
/// inventory, and reports whether linked material was used. Locked items are
/// excluded here just as they are from the server's other material payments.
fn consume_fusion_material(ch: &mut Value, id: &str, qty: i64) -> anyhow::Result<bool> {
    anyhow::ensure!(qty > 0, "Số lượng nguyên liệu không hợp lệ.");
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
    anyhow::ensure!(available >= qty, "Không đủ nguyên liệu: {}.", id);
    let mut remaining = qty;
    let mut linked = false;
    for bound in [true, false] {
        for item in inv.iter_mut().rev().filter(|it| {
            it["id"] == id
                && !it["locked"].as_bool().unwrap_or(false)
                && it["bound"].as_bool().unwrap_or(false) == bound
        }) {
            let owned = item["qty"].as_i64().unwrap_or(1).max(0);
            let taken = remaining.min(owned);
            if taken > 0 {
                item["qty"] = json!(owned - taken);
                remaining -= taken;
                linked |= bound;
            }
            if remaining == 0 {
                break;
            }
        }
        if remaining == 0 {
            break;
        }
    }
    inv.retain(|it| it["qty"].as_i64().unwrap_or(1) > 0);
    Ok(linked)
}

/// Deterministic public gem recipe: tinhVuc.js er/tr/yr/xr/_r and maps.js Df.
/// Work on a candidate so missing ingredients or output capacity cannot charge
/// even callers that do not wrap this helper in mutate_persisted.
fn fuse_gems(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    const NEED: [i64; 10] = [0, 3, 4, 5, 3, 3, 3, 3, 3, 3];
    const HOUR_COST: [f64; 10] = [0., 0.02, 0.06, 0.2, 0.3, 0.5, 0.8, 1.2, 1.8, 2.5];
    const LINK_BELOW_LEVEL: [i64; 10] = [0, 0, 30, 50, 65, 80, 85, 90, 93, 96];
    let gem = data["gem"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Ngọc không hợp lệ."))?;
    let def = state
        .items_catalog
        .get(gem)
        .ok_or_else(|| anyhow::anyhow!("Ngọc không hợp lệ."))?;
    let grade = def["gem"]["grade"]
        .as_u64()
        .filter(|grade| (1..10).contains(grade))
        .ok_or_else(|| anyhow::anyhow!("Ngọc không hợp lệ hoặc đã đạt phẩm tối đa."))?
        as usize;
    let element = def["gem"]["el"]
        .as_str()
        .filter(|element| !element.is_empty())
        .ok_or_else(|| anyhow::anyhow!("Ngọc không hợp lệ."))?;
    let result_id = format!("gem_{}_{}", element, grade + 1);
    anyhow::ensure!(
        state.items_catalog.get(&result_id).is_some_and(|result| {
            result["gem"]["el"] == element && result["gem"]["grade"] == grade + 1
        }),
        "Chưa có dữ liệu phẩm ngọc tiếp theo."
    );
    let count = match data.get("n") {
        None => 1,
        Some(value) => value
            .as_i64()
            .filter(|count| *count > 0)
            .ok_or_else(|| anyhow::anyhow!("Số lượt ghép không hợp lệ."))?,
    };
    let level = ch["realm"]
        .as_i64()
        .unwrap_or(0)
        .max(0)
        .checked_mul(9)
        .and_then(|level| level.checked_add(ch["layer"].as_i64().unwrap_or(1).clamp(1, 9) - 1))
        .ok_or_else(|| anyhow::anyhow!("Cấp nhân vật không hợp lệ."))?;
    let fee = (HOUR_COST[grade] * hourly_linh_thach(level)).round();
    anyhow::ensure!(
        fee.is_finite() && fee > 0. && fee < i64::MAX as f64,
        "Phí ghép ngọc không hợp lệ."
    );
    let money = (fee as i64)
        .checked_mul(count)
        .ok_or_else(|| anyhow::anyhow!("Số lượt ghép quá lớn."))?;
    let gems = NEED[grade]
        .checked_mul(count)
        .ok_or_else(|| anyhow::anyhow!("Số lượt ghép quá lớn."))?;
    let catalyst = match grade {
        1..=3 => 0_i64,
        4 => 1,
        _ => 3,
    }
    .checked_mul(count)
    .ok_or_else(|| anyhow::anyhow!("Số lượt ghép quá lớn."))?;
    let mut next = ch.clone();
    pay_cost(&mut next, money, &[])?;
    let mut bound = consume_fusion_material(&mut next, gem, gems)?;
    if catalyst > 0 {
        bound |= consume_fusion_material(&mut next, "hongMongTinh", catalyst)?;
    }
    bound |= level < LINK_BELOW_LEVEL[grade];
    insert_owned_item(
        state,
        &mut next,
        json!({"id":result_id,"qty":count,"bound":bound}),
    )
    .map_err(anyhow::Error::msg)?;
    // Public Luyện Ngọc counts actual catalysts spent on linked outputs,
    // not transferable gems or a caller-supplied event score.
    if bound && catalyst > 0 {
        super::liveops::record_progress(
            state,
            &mut next,
            "hongMong",
            catalyst,
            chrono::Utc::now().timestamp_millis(),
        );
    }
    *ch = next;
    Ok(())
}

#[derive(Clone, Copy, Debug)]
struct AlchemyRecipe {
    materials: [(&'static str, i64); 2],
    fee: i64,
    per_level: i64,
    min_level: i64,
    skill_at: i64,
    breakthrough_realm: Option<i64>,
}

/// Public activityDrops.js Fo/Po: nine ordinary and ten breakthrough recipes.
fn alchemy_recipe(id: &str) -> Option<AlchemyRecipe> {
    let normal = match id {
        "tuLinhDan" => Some(([("linhThao", 6), ("langNha", 2)], 100, 0, 0)),
        "chieuTaiDan" => Some(([("thuBi", 6), ("langNha", 3)], 120, 0, 0)),
        "hoThanDan" => Some(([("nhamTinh", 3), ("thuTam", 3)], 150, 3, 0)),
        "lietHoaDan" => Some(([("docNang", 3), ("nhamTinh", 2)], 150, 3, 0)),
        "ichLinhDan" => Some(([("thuBi", 2), ("langNha", 2)], 125, 9, 5)),
        "tatPhongDan" => Some(([("thuBi", 2), ("docNang", 2)], 140, 9, 10)),
        "tinhTamDan" => Some(([("nhamTinh", 2), ("thuTam", 2)], 150, 18, 15)),
        "hoiXuanDan" => Some(([("linhThao", 2), ("thuTam", 2)], 160, 18, 30)),
        "thietCotDan" => Some(([("nhamTinh", 2), ("langNha", 2)], 170, 18, 30)),
        _ => None,
    };
    if let Some((materials, fee, min_level, skill_at)) = normal {
        return Some(AlchemyRecipe {
            materials,
            fee,
            per_level: 40,
            min_level,
            skill_at,
            breakthrough_realm: None,
        });
    }
    const BREAKTHROUGH: [&str; 10] = [
        "trucCoDan",
        "ketDanQua",
        "hoaAnhDan",
        "hoaThanDan",
        "luyenHuDan",
        "hopTheDan",
        "daiThuaDan",
        "doKiepDan",
        "chanTienDan",
        "kimTienDan",
    ];
    const FEES: [i64; 10] = [
        400, 2160, 5000, 10270, 12700, 15700, 19400, 23900, 29600, 36500,
    ];
    let index = BREAKTHROUGH.iter().position(|candidate| *candidate == id)?;
    let realm = index as i64 + 1;
    Some(AlchemyRecipe {
        materials: [
            if realm <= 3 {
                ("linhThao", 4 + 2 * realm)
            } else {
                ("thanhTamThao", 2 + (realm + 1) / 2)
            },
            ("yeuDan", realm + 1),
        ],
        fee: FEES[index],
        per_level: 0,
        min_level: realm * 9 - 1,
        skill_at: 0,
        breakthrough_realm: Some(realm),
    })
}

/// Public Lo uses maps.js Ef directly; the hourly-income curve additionally
/// includes 50,000 and the low-level ramp, so it cannot be reused for this fee.
fn alchemy_fee(recipe: AlchemyRecipe, level: i64) -> anyhow::Result<i64> {
    let base = recipe
        .per_level
        .checked_mul(level)
        .and_then(|scaled| recipe.fee.checked_add(scaled))
        .ok_or_else(|| anyhow::anyhow!("Phí luyện đan quá lớn."))?;
    let scale = 1.055_f64.powf((level - 15).max(0) as f64)
        * 0.7_f64.powf((level - 44).clamp(0, 8) as f64 / 8.);
    let fee = (base as f64 * scale).round();
    anyhow::ensure!(
        fee.is_finite() && fee > 0. && fee < i64::MAX as f64,
        "Phí luyện đan không hợp lệ."
    );
    Ok(fee as i64)
}

/// Normal craft wire contract from shared/panel.js: recipe id, 1..10 batches,
/// each batch yielding one linked pill or two on the public 15%/20% bonus.
/// Profession orders additionally validate the public event/day/attempt cursor.
fn craft_alchemy_with_roll(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    roll: impl FnMut() -> f64,
) -> anyhow::Result<()> {
    craft_alchemy_at_with_roll(state, ch, data, chrono::Utc::now().timestamp_millis(), roll)
}

fn craft_alchemy_at_with_roll(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
    mut roll: impl FnMut() -> f64,
) -> anyhow::Result<()> {
    let id = data["id"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Công thức luyện đan không hợp lệ."))?;
    let recipe =
        alchemy_recipe(id).ok_or_else(|| anyhow::anyhow!("Công thức luyện đan không hợp lệ."))?;
    let batch = data["batch"]
        .as_i64()
        .filter(|batch| (1..=10).contains(batch))
        .ok_or_else(|| anyhow::anyhow!("Mỗi lần chỉ luyện từ 1 đến 10 mẻ."))?;
    let realm = ch["realm"].as_i64().unwrap_or(0).max(0);
    let level = realm
        .checked_mul(9)
        .and_then(|level| level.checked_add(ch["layer"].as_i64().unwrap_or(1).clamp(1, 9) - 1))
        .ok_or_else(|| anyhow::anyhow!("Cấp nhân vật không hợp lệ."))?;
    anyhow::ensure!(level >= recipe.min_level, "Chưa đủ cấp để luyện đan này.");
    let def = state
        .items_catalog
        .get(id)
        .filter(|def| def["kind"] == "consumable")
        .ok_or_else(|| anyhow::anyhow!("Chưa có dữ liệu đan dược."))?;
    if let Some(target_realm) = recipe.breakthrough_realm {
        anyhow::ensure!(
            realm.checked_add(1) == Some(target_realm)
                && def["breakthrough"]["realm"].as_i64() == Some(target_realm),
            "Chỉ luyện đan đột phá của cảnh giới kế tiếp."
        );
    }
    anyhow::ensure!(
        ch.get("record")
            .is_none_or(|record| record.is_null() || record.is_object()),
        "Dữ liệu tay nghề luyện đan không hợp lệ."
    );
    let mastery = match ch["record"].get("alchemyBatches") {
        None | Some(Value::Null) => 0,
        Some(value) => value
            .as_i64()
            .filter(|mastery| *mastery >= 0)
            .ok_or_else(|| anyhow::anyhow!("Dữ liệu tay nghề luyện đan không hợp lệ."))?,
    };
    anyhow::ensure!(
        mastery >= recipe.skill_at,
        "Cần {} mẻ luyện đan.",
        recipe.skill_at
    );
    let order = profession::prepare(state, ch, data, false, recipe.skill_at > 0, now)?;
    let next_mastery = mastery
        .checked_add(batch)
        .ok_or_else(|| anyhow::anyhow!("Số mẻ luyện đan quá lớn."))?;
    let fee = alchemy_fee(recipe, level)?
        .checked_mul(batch)
        .ok_or_else(|| anyhow::anyhow!("Phí luyện đan quá lớn."))?;
    let mut next = ch.clone();
    pay_cost(&mut next, fee, &[])?;
    for (material, quantity) in recipe.materials {
        anyhow::ensure!(
            state
                .items_catalog
                .get(material)
                .is_some_and(|def| def["kind"] == "material"),
            "Chưa có dữ liệu nguyên liệu luyện đan."
        );
        consume_fusion_material(&mut next, material, quantity * batch)?;
    }
    let mut quantity = batch;
    for index in 0..batch {
        // Local chronology: each completed batch immediately advances mastery.
        let chance = if recipe.breakthrough_realm.is_none() && mastery + index >= 30 {
            0.2
        } else {
            0.15
        };
        let value = roll();
        anyhow::ensure!(
            value.is_finite() && (0.0..1.0).contains(&value),
            "Kết quả luyện đan không hợp lệ."
        );
        quantity += i64::from(value < chance);
    }
    insert_owned_item(
        state,
        &mut next,
        json!({"id":id,"qty":quantity,"bound":true}),
    )
    .map_err(anyhow::Error::msg)?;
    if !next["record"].is_object() {
        next["record"] = json!({});
    }
    // This is the public count of crafted batches (UI: "{n} mẻ"), not the
    // produced pill quantity, which may include bonus pills.
    next["record"]["alchemyBatches"] = json!(next_mastery);
    if let Some(order) = order {
        order.commit(&mut next);
    }
    *ch = next;
    Ok(())
}

fn set_item(ch: &mut Value, path: &[String], item: Value) {
    if path[0] == "inventory" {
        ch["inventory"][path[1].parse::<usize>().unwrap()] = item;
    } else {
        ch["equipment"][&path[1]] = item;
    }
}

/// Public char.js `Me` (maps.js `Re`, sorted by slot display order) contains
/// these eight preset slots. Legacy head/earring and Mặc Ngọc are not presets.
const GEAR_SET_SLOTS: [&str; 8] = [
    "weapon", "robe", "boots", "belt", "pendant", "wrist", "ring", "artifact",
];

/// `gearSave {i}` snapshots only authoritative equipped UIDs. Saving a preset
/// never equips, copies, consumes, binds or creates an inventory item.
fn save_gear_set(ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let index = data["i"]
        .as_u64()
        .filter(|index| *index < 3)
        .ok_or_else(|| anyhow::anyhow!("Bộ trang bị không hợp lệ."))? as usize;
    let equipment = ch["equipment"]
        .as_object()
        .ok_or_else(|| anyhow::anyhow!("Dữ liệu trang bị không hợp lệ."))?;
    let preset = GEAR_SET_SLOTS
        .iter()
        .filter_map(|slot| {
            equipment
                .get(*slot)
                .and_then(|item| item["uid"].as_str())
                .filter(|uid| !uid.is_empty())
                .map(|uid| ((*slot).to_owned(), json!(uid)))
        })
        .collect::<serde_json::Map<String, Value>>();
    let mut sets = match &ch["gearSets"] {
        Value::Null => Vec::new(),
        Value::Array(sets) => sets.clone(),
        _ => anyhow::bail!("Dữ liệu bộ trang bị không hợp lệ."),
    };
    if sets.len() < 3 {
        sets.resize_with(3, || json!({}));
    }
    sets[index] = Value::Object(preset);
    ch["gearSets"] = Value::Array(sets);
    Ok(())
}

/// Public tinhVuc.js Uc/Gc retains 40% of expected enhancement effort, scaled
/// by the old/new gear tiers (maps.js kf), rather than 40% of the plus count.
fn inherited_enhancement(
    state: &AppState,
    plus: usize,
    from_tier: usize,
    to_tier: usize,
) -> anyhow::Result<usize> {
    const TIER_LEVELS: [i64; 23] = [
        0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88, 92, 97,
    ];
    anyhow::ensure!(
        (1..=15).contains(&plus)
            && (1..=TIER_LEVELS.len()).contains(&from_tier)
            && (1..=TIER_LEVELS.len()).contains(&to_tier),
        "Dữ liệu cường hóa không hợp lệ."
    );
    let mut effort = [0.; 16];
    for step in 0..plus {
        // Public Uc uses `qe[step] ?? 1`; reject malformed published data
        // instead of deriving a free upgrade from an invalid probability.
        let rate = match state.mechanics_raw["enhanceRates"].get(step) {
            None | Some(Value::Null) => 1.,
            Some(value) => value
                .as_f64()
                .ok_or_else(|| anyhow::anyhow!("Dữ liệu tỉ lệ cường hóa không hợp lệ."))?,
        };
        anyhow::ensure!(
            rate.is_finite() && rate > 0. && rate <= 1.,
            "Dữ liệu tỉ lệ cường hóa không hợp lệ."
        );
        effort[step + 1] = effort[step] + 0.02 * (step + 1) as f64 / rate;
    }
    let retained = 0.4 * effort[plus] * hourly_linh_thach(TIER_LEVELS[from_tier - 1]);
    let target_hour = hourly_linh_thach(TIER_LEVELS[to_tier - 1]);
    let mut result = 0;
    while result < plus && effort[result + 1] * target_hour <= retained {
        result += 1;
    }
    Ok(result)
}

/// Public Kc validates owned same-slot gear with a higher, unenhanced target.
/// UI confirms losing the source's plus and binding the receiving item. No
/// currency/material charge is shown or sent by that public inheritance flow.
fn inherit_enhancement(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let uid = |key: &str| {
        data[key]
            .as_str()
            .filter(|uid| !uid.is_empty())
            .ok_or_else(|| anyhow::anyhow!("UID không hợp lệ."))
    };
    let from_uid = uid("from")?;
    let to_uid = uid("to")?;
    anyhow::ensure!(from_uid != to_uid, "Hãy chọn hai trang bị khác nhau.");
    let from_path =
        gear_path(ch, from_uid).ok_or_else(|| anyhow::anyhow!("Không sở hữu trang bị nguồn."))?;
    let to_path =
        gear_path(ch, to_uid).ok_or_else(|| anyhow::anyhow!("Không sở hữu trang bị nhận."))?;
    let mut from = item_at(ch, &from_path).clone();
    let mut to = item_at(ch, &to_path).clone();
    let gear_def = |gear: &Value| -> anyhow::Result<&Value> {
        let id = gear["id"]
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("Trang bị không hợp lệ."))?;
        let def = state
            .items_catalog
            .get(id)
            .ok_or_else(|| anyhow::anyhow!("Trang bị không hợp lệ."))?;
        anyhow::ensure!(
            def["kind"] == "gear"
                && def["slot"].as_str().is_some_and(|slot| !slot.is_empty())
                && !id.starts_with("macNgoc")
                && !gear["locked"].as_bool().unwrap_or(false),
            "Trang bị không thể kế thừa hoặc đang khóa."
        );
        Ok(def)
    };
    let from_def = gear_def(&from)?;
    let to_def = gear_def(&to)?;
    anyhow::ensure!(
        from_def["slot"] == to_def["slot"],
        "Chỉ kế thừa giữa hai trang bị cùng ô."
    );
    let tier = |def: &Value| {
        def.get("tier")
            .map_or(Some(1), Value::as_u64)
            .filter(|tier| (1..=23).contains(tier))
            .ok_or_else(|| anyhow::anyhow!("Bậc trang bị không hợp lệ."))
    };
    let from_tier = tier(from_def)? as usize;
    let to_tier = tier(to_def)? as usize;
    anyhow::ensure!(
        to_tier > from_tier,
        "Trang bị nhận phải có bậc cao hơn trang bị nguồn."
    );
    let plus = |gear: &Value| {
        gear.get("plus")
            .map_or(Some(0), Value::as_u64)
            .filter(|plus| *plus <= 15)
            .ok_or_else(|| anyhow::anyhow!("Dữ liệu cường hóa không hợp lệ."))
    };
    anyhow::ensure!(plus(&to)? == 0, "Trang bị nhận đã được cường hóa.");
    let from_plus = plus(&from)? as usize;
    let result = inherited_enhancement(state, from_plus, from_tier, to_tier)?;
    anyhow::ensure!(result > 0, "Không đủ công cường hóa để kế thừa.");
    from["plus"] = json!(0);
    to["plus"] = json!(result);
    to["bound"] = json!(true);
    // Both paths are resolved before mutation; no item is removed or inserted.
    let mut next = ch.clone();
    set_item(&mut next, &from_path, from);
    set_item(&mut next, &to_path, to);
    *ch = next;
    Ok(())
}

fn inventory_action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    rate_bonus: f64,
) -> anyhow::Result<()> {
    if jade::handles(msg) {
        return jade::action(state, ch, msg, data, chrono::Utc::now().timestamp_millis());
    }
    if advanced::action(
        state,
        ch,
        msg,
        data,
        chrono::Utc::now().timestamp_millis(),
        &mut rand::random::<f64>,
    )? {
        return Ok(());
    }
    match msg {
        "gearUse" => gear_sets::use_gear_set(state, ch, data)?,
        "salvage" => {
            forge::validate_npc(state, ch, data)?;
            salvage::action(state, ch, msg, data)?;
        }
        "boxSalvage" => salvage::action(state, ch, msg, data)?,
        "reforge" => {
            forge::validate_npc(state, ch, data)?;
            reforge::start(state, ch, data)?;
        }
        "reforgePick" => reforge::pick(state, ch, data)?,
        "gemFuse" => fuse_gems(state, ch, data)?,
        "inherit" => inherit_enhancement(state, ch, data)?,
        "craft" => craft_alchemy_with_roll(state, ch, data, || rand::thread_rng().gen::<f64>())?,
        "bagExpand" => {
            anyhow::ensure!(bag_capacity(state, ch) < 240, "Túi đã đạt giới hạn.");
            let extra = ch["bagExtra"].as_i64().unwrap_or(0).clamp(0, 176);
            let tier = ((extra as f64 / 8.0).round() as u32).min(22);
            let cost = if tier < 5 {
                100 * 2_i64.pow(tier)
            } else {
                2_000
            };
            let currency = if ch["wallet"]["khoa"].as_i64().unwrap_or(0) >= cost {
                "khoa"
            } else {
                "ngoc"
            };
            let balance = ch["wallet"][currency].as_i64().unwrap_or(0);
            anyhow::ensure!(balance >= cost, "Không đủ Ngọc Khóa hoặc Tiên Ngọc.");
            ch["wallet"][currency] = json!(balance - cost);
            ch["bagExtra"] = json!((extra + 8).min(176));
        }
        "bankExpand" => {
            let extra = ch["bank"]["extra"].as_i64().unwrap_or(0).clamp(0, 160);
            anyhow::ensure!(extra < 160, "Kho đã đạt giới hạn.");
            let mult = [0.5, 1.0, 2.0, 3.0, 5.0, 8.0, 12.0, 16.0][(extra / 20) as usize];
            let cost = (hourly_linh_thach(character_level(ch)) * mult / 100.0)
                .round()
                .max(1.0) as i64
                * 100;
            pay_cost(ch, cost, &[])?;
            if !ch["bank"].is_object() {
                ch["bank"] = json!({"items":[]});
            }
            ch["bank"]["extra"] = json!(extra + 20);
        }
        "bankPut" | "bankTake" | "bankPutMaterials" | "bankTakeMaterials" => {
            let put = msg.starts_with("bankPut");
            let many = msg.ends_with("Materials");
            let uid = data["uid"].as_str().unwrap_or("");
            let mut bank = ch["bank"]["items"].as_array().cloned().unwrap_or_default();
            let mut inv = ch["inventory"]
                .as_array()
                .cloned()
                .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
            let (source, target) = if put {
                (&mut inv, &mut bank)
            } else {
                (&mut bank, &mut inv)
            };
            let positions: Vec<usize> = source
                .iter()
                .enumerate()
                .filter(|(_, it)| {
                    if many {
                        state
                            .items_catalog
                            .get(it["id"].as_str().unwrap_or(""))
                            .is_some_and(|d| d["kind"] == "material")
                            && !it["locked"].as_bool().unwrap_or(false)
                    } else {
                        it["uid"].as_str() == Some(uid)
                    }
                })
                .map(|(i, _)| i)
                .collect();
            anyhow::ensure!(!positions.is_empty(), "Không có vật phẩm phù hợp.");
            let target_cap = if put {
                (40 + ch["bank"]["extra"].as_u64().unwrap_or(0)).min(200) as usize
            } else {
                bag_capacity(state, ch)
            };
            for index in positions.into_iter().rev() {
                let mut item = source[index].clone();
                let def = state
                    .items_catalog
                    .get(item["id"].as_str().unwrap_or(""))
                    .ok_or_else(|| anyhow::anyhow!("Vật phẩm không hợp lệ."))?;
                let id = item["id"].as_str().unwrap_or("");
                anyhow::ensure!(
                    !put || (def["kind"] != "quest"
                        && !def["keep"].as_bool().unwrap_or(false)
                        && id != "macNgoc"
                        && !id.starts_with("macNgoc_")),
                    "Vật phẩm không thể gửi kho."
                );
                anyhow::ensure!(
                    !item["locked"].as_bool().unwrap_or(false),
                    "Vật phẩm đang khóa."
                );
                let own = item["qty"].as_i64().unwrap_or(1);
                let qty = if many {
                    own
                } else {
                    data["qty"].as_i64().unwrap_or(own)
                };
                anyhow::ensure!(qty > 0 && qty <= own, "Số lượng không hợp lệ.");
                anyhow::ensure!(
                    def["kind"] != "gear" || (own == 1 && qty == 1),
                    "Trang bị phải là một vật phẩm riêng biệt."
                );
                item["qty"] = json!(qty);
                // Reuse the same checked insertion for banks without changing
                // the character's purchased bag capacity.
                let mut holder =
                    json!({"inventory":target,"bagExtra":target_cap.saturating_sub(64)});
                if target_cap < 64 {
                    anyhow::ensure!(
                        holder["inventory"].as_array().unwrap().len() < target_cap
                            || def["stack"].as_i64().unwrap_or(1) > 1,
                        "Kho đã đầy."
                    );
                }
                if def["kind"] == "gear" {
                    gear_sets::unique_owned_uid(ch, item["uid"].as_str().unwrap_or(""))?;
                    gear_sets::insert_existing_gear(state, &mut holder, item)?;
                } else {
                    insert_owned_item(state, &mut holder, item).map_err(anyhow::Error::msg)?;
                }
                let moved = holder["inventory"].as_array().unwrap();
                anyhow::ensure!(moved.len() <= target_cap, "Kho hoặc túi đã đầy.");
                *target = moved.clone();
                if own == qty {
                    source.remove(index);
                } else {
                    source[index]["qty"] = json!(own - qty);
                }
            }
            ch["inventory"] = json!(inv);
            if !ch["bank"].is_object() {
                ch["bank"] = json!({});
            }
            ch["bank"]["items"] = json!(bank);
        }
        "claimOverflow" => {
            let overflow = ch["overflow"].as_array().cloned().unwrap_or_default();
            anyhow::ensure!(!overflow.is_empty(), "Không có vật phẩm chờ nhận.");
            for item in overflow {
                insert_owned_item(state, ch, item).map_err(anyhow::Error::msg)?;
            }
            ch["overflow"] = json!([]);
        }
        "enhance" | "refine" | "socketOpen" | "gemSet" | "gemTake" => {
            let uid = data["uid"]
                .as_str()
                .ok_or_else(|| anyhow::anyhow!("UID không hợp lệ."))?;
            let path =
                gear_path(ch, uid).ok_or_else(|| anyhow::anyhow!("Không sở hữu trang bị."))?;
            let mut gear = item_at(ch, &path).clone();
            let def = state
                .items_catalog
                .get(gear["id"].as_str().unwrap_or(""))
                .ok_or_else(|| anyhow::anyhow!("Trang bị không hợp lệ."))?;
            anyhow::ensure!(
                def["kind"] == "gear" && !gear["locked"].as_bool().unwrap_or(false),
                "Trang bị không hợp lệ hoặc đang khóa."
            );
            let tier = def["tier"].as_u64().unwrap_or(1).clamp(1, 23) as usize;
            const TIER_LEVELS: [i64; 23] = [
                0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88,
                92, 97,
            ];
            const TIER_SCALE: [f64; 23] = [
                1.0, 2.2, 4.0, 6.5, 10.0, 14.0, 19.0, 25.5, 33.0, 42.0, 55.0, 72.0, 92.0, 118.0,
                150.0, 190.0, 240.0, 302.0, 380.0, 478.0, 600.0, 755.0, 950.0,
            ];
            match msg {
                "enhance" => {
                    let mut plus = gear["plus"].as_i64().unwrap_or(0);
                    anyhow::ensure!((0..15).contains(&plus), "Đã cường hóa tối đa.");
                    let target = data["to"].as_i64().unwrap_or(plus + 1);
                    anyhow::ensure!(
                        data["to"].is_null() || data["to"].as_i64().is_some(),
                        "Mốc cường hóa không hợp lệ."
                    );
                    anyhow::ensure!(
                        (plus + 1..=15).contains(&target),
                        "Mốc cường hóa không hợp lệ."
                    );
                    for attempt in 0..if data["to"].is_null() { 1 } else { 1000 } {
                        let protect = plus >= 7 && data["protect"].as_bool().unwrap_or(false);
                        let cost =
                            (0.02 * (plus + 1) as f64 * hourly_linh_thach(TIER_LEVELS[tier - 1]))
                                .round() as i64;
                        if let Err(error) = pay_cost(
                            ch,
                            cost,
                            &[
                                ("cuongHoaThach", 1 + plus / 3),
                                ("hoPhuThach", i64::from(protect)),
                            ],
                        ) {
                            if attempt == 0 {
                                return Err(error);
                            }
                            break;
                        }
                        // Every paid attempt counts, including failed rolls
                        // and all attempts in an automatic target request.
                        super::liveops::record_progress(
                            state,
                            ch,
                            "enhance",
                            1,
                            chrono::Utc::now().timestamp_millis(),
                        );
                        let chance = (state.mechanics_raw["enhanceRates"][plus as usize]
                            .as_f64()
                            .unwrap_or(0.0)
                            + rate_bonus)
                            .clamp(0.0, 1.0);
                        plus = if rand::thread_rng().gen_bool(chance) {
                            plus + 1
                        } else if plus >= 7 && !protect {
                            plus - 1
                        } else {
                            plus
                        };
                        if plus >= target {
                            break;
                        }
                    }
                    gear["plus"] = json!(plus);
                }
                "refine" => {
                    let mut star = gear["star"].as_i64().unwrap_or(0);
                    anyhow::ensure!(
                        (0..20).contains(&star)
                            && def["slot"] != "jade"
                            && !gear["id"].as_str().unwrap_or("").starts_with("macNgoc"),
                        "Không thể tinh luyện thêm."
                    );
                    let target = data["to"].as_i64().unwrap_or(star + 1);
                    anyhow::ensure!(
                        data["to"].is_null() || data["to"].as_i64().is_some(),
                        "Mốc tinh luyện không hợp lệ."
                    );
                    anyhow::ensure!(
                        (star + 1..=20).contains(&target),
                        "Mốc tinh luyện không hợp lệ."
                    );
                    const RATES: [f64; 20] = [
                        0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.33, 0.27, 0.22, 0.18, 0.3, 0.27, 0.24,
                        0.21, 0.18, 0.16, 0.14, 0.12, 0.1, 0.08,
                    ];
                    for attempt in 0..if data["to"].is_null() { 1 } else { 1000 } {
                        let next = star + 1;
                        let mat = if next > 10 {
                            "thanHoaTinh"
                        } else {
                            "honNguyenThach"
                        };
                        if let Err(error) = pay_cost(
                            ch,
                            (400.0 * TIER_SCALE[tier - 1] * next as f64).round() as i64,
                            &[(mat, if next > 10 { next - 10 } else { next })],
                        ) {
                            if attempt == 0 {
                                return Err(error);
                            }
                            break;
                        }
                        // The public Thần Binh rules award the target star
                        // for each paid attempt, regardless of its roll.
                        super::liveops::record_progress(
                            state,
                            ch,
                            "refine",
                            next,
                            chrono::Utc::now().timestamp_millis(),
                        );
                        if rand::thread_rng().gen_bool(RATES[star as usize]) {
                            star += 1;
                        }
                        if star >= target {
                            break;
                        }
                    }
                    gear["star"] = json!(star);
                }
                "socketOpen" => {
                    let slot = def["slot"].as_str().unwrap_or("");
                    let max = match slot {
                        "weapon" => 3,
                        "robe" | "pendant" | "artifact" => 2,
                        "belt" | "boots" | "wrist" | "head" | "ring" | "earring" => 1,
                        _ => 0,
                    };
                    let mut sockets = gear["sock"].as_array().cloned().unwrap_or_default();
                    let count = sockets.len();
                    anyhow::ensure!(count < max, "Trang bị đã mở hết lỗ ngọc.");
                    pay_cost(
                        ch,
                        (0.13 * hourly_linh_thach(TIER_LEVELS[tier - 1]) * (count + 1) as f64)
                            .round() as i64,
                        &[("taiTaoTinh", 1 + 2 * count as i64 + tier as i64 / 2)],
                    )?;
                    if rand::thread_rng().gen_bool([1.0, 0.65, 0.4][count]) {
                        sockets.push(json!(""));
                        gear["sock"] = json!(sockets);
                    }
                }
                "gemSet" | "gemTake" => {
                    let at = data["at"]
                        .as_u64()
                        .ok_or_else(|| anyhow::anyhow!("Lỗ ngọc không hợp lệ."))?
                        as usize;
                    let mut sockets = gear["sock"].as_array().cloned().unwrap_or_default();
                    anyhow::ensure!(at < sockets.len(), "Chưa mở lỗ ngọc này.");
                    if msg == "gemTake" {
                        let gem = sockets[at]
                            .as_str()
                            .filter(|s| !s.is_empty())
                            .ok_or_else(|| anyhow::anyhow!("Lỗ ngọc trống."))?;
                        let grade = state
                            .items_catalog
                            .get(gem)
                            .and_then(|d| d["gem"]["grade"].as_i64())
                            .ok_or_else(|| anyhow::anyhow!("Ngọc không hợp lệ."))?
                            .clamp(1, 10);
                        pay_cost(ch, 40 * grade * grade, &[])?;
                        insert_owned_item(state,ch,json!({"id":gem,"qty":1,"bound":gear["bound"].as_bool().unwrap_or(false)})).map_err(anyhow::Error::msg)?;
                        sockets[at] = json!("");
                    } else {
                        anyhow::ensure!(
                            sockets[at].as_str().unwrap_or("").is_empty(),
                            "Hãy tháo ngọc cũ trước."
                        );
                        let gem = data["gem"]
                            .as_str()
                            .ok_or_else(|| anyhow::anyhow!("Ngọc không hợp lệ."))?;
                        anyhow::ensure!(
                            state
                                .items_catalog
                                .get(gem)
                                .is_some_and(|d| d["gem"].is_object()),
                            "Ngọc không hợp lệ."
                        );
                        let group = match def["slot"].as_str().unwrap_or("") {
                            "weapon" => "weapon",
                            "robe" | "belt" | "wrist" | "head" => "armor",
                            _ => "acc",
                        };
                        let named_group = |id: &str| match state
                            .items_catalog
                            .get(id)
                            .and_then(|d| d["gem"]["el"].as_str())
                            .unwrap_or("")
                        {
                            "hamTran" | "voTuong" => Some("weapon"),
                            "thanhDong" | "dinhSon" => Some("armor"),
                            "thienVong" | "amHuyet" => Some("acc"),
                            _ => None,
                        };
                        if let Some(required) = named_group(gem) {
                            anyhow::ensure!(
                                required == group
                                    && !sockets
                                        .iter()
                                        .filter_map(Value::as_str)
                                        .any(|id| named_group(id).is_some()),
                                "Danh ngọc không hợp ô hoặc đã có một viên trên trang bị."
                            );
                        }
                        pay_cost(ch, 0, &[(gem, 1)])?;
                        sockets[at] = json!(gem);
                    }
                    gear["sock"] = json!(sockets);
                }
                _ => unreachable!(),
            }
            // Public bind-on-smith rule: crafted/improved items cannot be
            // turned back into freely tradable equipment.
            gear["bound"] = json!(true);
            // Consuming materials can shift inventory indices. Resolve by UID.
            let path =
                gear_path(ch, uid).ok_or_else(|| anyhow::anyhow!("Không tìm thấy trang bị."))?;
            set_item(ch, &path, gear);
        }
        _ => anyhow::bail!("Thao tác không hợp lệ."),
    }
    Ok(())
}

/// Public client: 64 base bag slots plus purchased and current VIP slots.
pub(crate) fn bag_capacity(state: &AppState, ch: &Value) -> usize {
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0);
    let vip = state.mechanics_raw["vipLevels"]
        .as_array()
        .and_then(|levels| {
            levels
                .iter()
                .rev()
                .find(|v| v["need"].as_i64().unwrap_or(i64::MAX) <= paid)
        })
        .and_then(|level| level["bagSlots"].as_u64())
        .unwrap_or(0);
    (64 + ch["bagExtra"].as_u64().unwrap_or(0).min(176) + vip).min(240) as usize
}

/// Insert server-owned item data, preserving gear rolls and bound status. The
/// capacity check precedes all writes so callers can safely return an error.
pub(crate) fn insert_owned_item(
    state: &AppState,
    ch: &mut Value,
    item: Value,
) -> Result<(), &'static str> {
    let id = item["id"].as_str().ok_or("Vật phẩm không hợp lệ.")?;
    let def = state
        .items_catalog
        .get(id)
        .ok_or("Vật phẩm không hợp lệ.")?;
    let qty = item["qty"].as_i64().unwrap_or(1);
    if qty <= 0 {
        return Err("Số lượng không hợp lệ.");
    }
    let stack = def["stack"].as_i64().unwrap_or(1).max(1);
    let cap = bag_capacity(state, ch);
    let bound = item["bound"].as_bool().unwrap_or(false);
    let inv = ch
        .get("inventory")
        .and_then(Value::as_array)
        .ok_or("Túi đồ không hợp lệ.")?;
    let room_in_stacks: i64 = if stack > 1 {
        inv.iter()
            .filter(|s| {
                s["id"].as_str() == Some(id)
                    && s["bound"].as_bool().unwrap_or(false) == bound
                    && !s["locked"].as_bool().unwrap_or(false)
            })
            .map(|s| (stack - s["qty"].as_i64().unwrap_or(1)).max(0))
            .sum()
    } else {
        0
    };
    let leftover = qty.saturating_sub(room_in_stacks).max(0);
    let needed = leftover / stack + i64::from(leftover % stack != 0);
    if needed > cap.saturating_sub(inv.len()) as i64 {
        return Err("Túi đồ đã đầy.");
    }
    let inv = ch["inventory"].as_array_mut().unwrap();
    let mut remaining = qty;
    if stack > 1 {
        for slot in inv.iter_mut().filter(|s| {
            s["id"].as_str() == Some(id)
                && s["bound"].as_bool().unwrap_or(false) == bound
                && !s["locked"].as_bool().unwrap_or(false)
        }) {
            let owned = slot["qty"].as_i64().unwrap_or(1);
            let added = remaining.min((stack - owned).max(0));
            slot["qty"] = json!(owned + added);
            remaining -= added;
        }
    }
    while remaining > 0 {
        let mut slot = item.clone();
        let added = stack.min(remaining);
        slot["qty"] = json!(added);
        // Split stacks and transferred gear must never retain another owned UID.
        slot["uid"] = json!(uuid::Uuid::new_v4().to_string());
        inv.push(slot);
        remaining -= added;
    }
    Ok(())
}

/// Validate the whole request before touching inventory or currency. Client UIDs
/// identify owned slots; they never determine the amount of currency rewarded.
fn remove_owned_items(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    many: bool,
    sell: bool,
) -> Result<(), &'static str> {
    let requests: Vec<(String, Option<i64>)> = if many {
        let rows = data
            .get("uids")
            .and_then(Value::as_array)
            .ok_or("Danh sách vật phẩm không hợp lệ.")?;
        if rows.is_empty() || rows.len() > 200 {
            return Err("Danh sách vật phẩm không hợp lệ.");
        }
        rows.iter()
            .map(|v| {
                v.as_str()
                    .filter(|s| !s.is_empty())
                    .map(|s| (s.to_string(), None))
                    .ok_or("UID không hợp lệ.")
            })
            .collect::<Result<_, _>>()?
    } else {
        let uid = data
            .get("uid")
            .and_then(Value::as_str)
            .filter(|s| !s.is_empty())
            .ok_or("UID không hợp lệ.")?;
        let qty = data.get("qty").and_then(Value::as_i64).unwrap_or(1);
        if qty <= 0 {
            return Err("Số lượng không hợp lệ.");
        }
        vec![(uid.to_string(), Some(qty))]
    };
    let inv = ch
        .get("inventory")
        .and_then(Value::as_array)
        .ok_or("Không có vật phẩm.")?;
    let mut seen = HashSet::new();
    let mut changes = Vec::new();
    let mut reward = 0_i64;
    for (uid, requested) in requests {
        if !seen.insert(uid.clone()) {
            return Err("UID bị lặp lại.");
        }
        let pos = inv
            .iter()
            .position(|it| it["uid"].as_str() == Some(&uid))
            .ok_or("Không sở hữu vật phẩm.")?;
        let item = &inv[pos];
        if item["locked"].as_bool().unwrap_or(false) {
            return Err("Vật phẩm đang khóa.");
        }
        if ch["rfPend"]["uid"].as_str() == Some(uid.as_str()) {
            return Err("Hãy chọn giữ hoặc lấy kết quả tái tạo trước.");
        }
        let owned = item["qty"].as_i64().unwrap_or(1);
        let qty = requested.unwrap_or(owned);
        if qty <= 0 || qty > owned {
            return Err("Không đủ vật phẩm.");
        }
        if sell {
            let id = item["id"].as_str().ok_or("Vật phẩm không hợp lệ.")?;
            let def = state
                .items_catalog
                .get(id)
                .ok_or("Vật phẩm không hợp lệ.")?;
            // The client applies the quality multiplier to gear resale; ordinary
            // stackables use their quantity. Keep this calculation authoritative.
            let price = def
                .get("price")
                .and_then(Value::as_i64)
                .filter(|p| *p >= 0)
                .ok_or("Vật phẩm không thể bán.")?
                .checked_mul(1)
                .ok_or("Giá quá lớn.")?;
            let unit = if def.get("kind").and_then(Value::as_str) == Some("gear") {
                let quality = item["q"].as_i64().unwrap_or(0);
                const RARITY_MULT_PERMILLE: [i64; 6] = [1000, 1100, 1220, 1360, 1520, 1700];
                let idx = usize::try_from(quality).map_err(|_| "Phẩm chất không hợp lệ.")?;
                let mult = *RARITY_MULT_PERMILLE
                    .get(idx)
                    .ok_or("Phẩm chất không hợp lệ.")?;
                price
                    .checked_mul(25)
                    .and_then(|v| v.checked_mul(mult))
                    .map(|v| v / 100_000)
                    .ok_or("Giá quá lớn.")?
            } else {
                price
                    .checked_mul(25)
                    .map(|v| v / 100)
                    .ok_or("Giá quá lớn.")?
            };
            reward = reward
                .checked_add(unit.checked_mul(qty).ok_or("Số lượng quá lớn.")?)
                .ok_or("Số lượng quá lớn.")?;
        }
        changes.push((pos, owned - qty));
    }
    let balance = ch["linhThach"]
        .as_i64()
        .unwrap_or(0)
        .checked_add(reward)
        .ok_or("Số dư quá lớn.")?;
    changes.sort_unstable_by_key(|(pos, _)| std::cmp::Reverse(*pos));
    let inv = ch["inventory"].as_array_mut().unwrap();
    for (pos, remaining) in changes {
        if remaining == 0 {
            inv.remove(pos);
        } else {
            inv[pos]["qty"] = json!(remaining);
        }
    }
    if sell {
        ch["linhThach"] = json!(balance);
    }
    Ok(())
}

pub async fn handle_inventory_smith_message(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    if msg_type == "smithCraft" {
        let result = state
            .mutate_persisted_finalized(
                |db| {
                    let ch = db
                        .characters
                        .get_mut(&account_id)
                        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                    forge::validate_npc(state, ch, data)?;
                    let serial = match ch.get("smithSerial") {
                        None | Some(Value::Null) => 0,
                        Some(value) => value
                            .as_u64()
                            .ok_or_else(|| anyhow::anyhow!("Số lượt luyện khí không hợp lệ."))?,
                    };
                    anyhow::ensure!(
                        serial < 9_007_199_254_740_991_u64 && data["at"].as_u64() == Some(serial),
                        "Yêu cầu luyện khí đã cũ; hãy thử lại."
                    );
                    let made = forge::craft(state, ch, data)?;
                    ch["smithSerial"] = json!(serial + 1);
                    state.recalculate_character_stats(ch);
                    Ok((Value::Null, made))
                },
                |db, (ch, _)| *ch = db.characters[&account_id].clone(),
            )
            .await;
        match result {
            Ok((ch, made)) => {
                send_room_msg(tx, "wallet", ch["wallet"].clone());
                send_room_msg(tx, "me", ch);
                send_room_msg(
                    tx,
                    "smithResult",
                    json!({"at":data["at"],"ok":true,"made":made}),
                );
            }
            Err(error) => {
                reject_action(tx, &error.to_string());
                send_room_msg(
                    tx,
                    "smithResult",
                    json!({"at":data["at"],"ok":false,"made":[],"error":error.to_string()}),
                );
            }
        }
        return true;
    }
    if msg_type == "buyUse"
        && (data["k"] == "arena"
            || data["k"]
                .as_str()
                .is_some_and(|k| k == "vault" || k.starts_with("vault:")))
    {
        return false;
    }
    if matches!(
        msg_type,
        "bagExpand"
            | "bankExpand"
            | "bankPut"
            | "bankTake"
            | "bankPutMaterials"
            | "bankTakeMaterials"
            | "claimOverflow"
            | "enhance"
            | "refine"
            | "socketOpen"
            | "gemSet"
            | "gemTake"
            | "gemFuse"
            | "inherit"
            | "craft"
            | "gearUse"
            | "salvage"
            | "boxSalvage"
            | "reforge"
            | "reforgePick"
    ) || advanced::handles(msg_type)
        || jade::handles(msg_type)
    {
        let bonus = state.config.read().await.rates.enhance_success_bonus;
        let result = state
            .mutate_persisted_finalized(
                |db| {
                    let ch = db
                        .characters
                        .get_mut(&account_id)
                        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                    let ngoc_before = ch["wallet"]["ngoc"].as_i64().unwrap_or(0);
                    inventory_action(state, ch, msg_type, data, bonus)?;
                    let ngoc_spent =
                        ngoc_before.saturating_sub(ch["wallet"]["ngoc"].as_i64().unwrap_or(0));
                    super::liveops::record_spend(
                        state,
                        ch,
                        ngoc_spent,
                        chrono::Utc::now().timestamp_millis(),
                    );
                    if msg_type == "craft" {
                        super::liveops::record_progress(
                            state,
                            ch,
                            msg_type,
                            data["batch"].as_i64().unwrap_or(1),
                            chrono::Utc::now().timestamp_millis(),
                        );
                    }
                    state.recalculate_character_stats(ch);
                    Ok(Value::Null)
                },
                |db, ch| *ch = db.characters[&account_id].clone(),
            )
            .await;
        match result {
            Ok(ch) => {
                send_room_msg(tx, "wallet", ch["wallet"].clone());
                send_room_msg(tx, "me", ch);
                if msg_type == "smithTransfer" {
                    send_room_msg(
                        tx,
                        "smithResult",
                        json!({"at":data["at"],"ok":true,"made":[]}),
                    );
                }
            }
            Err(err) => {
                reject_action(tx, &err.to_string());
                if msg_type == "smithTransfer" {
                    send_room_msg(
                        tx,
                        "smithResult",
                        json!({"at":data["at"],"ok":false,"made":[],"error":err.to_string()}),
                    );
                }
            }
        }
        return true;
    }
    match msg_type {
        "gearSave" => {
            let result = state
                .mutate_persisted_finalized(
                    |db| {
                        let ch = db
                            .characters
                            .get_mut(&account_id)
                            .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                        save_gear_set(ch, data)?;
                        Ok(Value::Null)
                    },
                    |db, ch| *ch = db.characters[&account_id].clone(),
                )
                .await;
            match result {
                Ok(snapshot) => send_room_msg(tx, "me", snapshot),
                Err(error) => reject_action(tx, &error.to_string()),
            }
            true
        }
        "sell" | "sellMany" | "destroy" | "lock" => {
            let result = state
                .mutate_persisted_finalized(
                    |db| {
                        let Some(ch) = db.characters.get_mut(&account_id) else {
                            return Err(anyhow::anyhow!("Không tìm thấy nhân vật."));
                        };
                        let result = if msg_type == "lock" {
                            let uid = data.get("uid").and_then(Value::as_str).unwrap_or("");
                            if let Some(item) = ch
                                .get_mut("inventory")
                                .and_then(Value::as_array_mut)
                                .and_then(|inv| {
                                    inv.iter_mut().find(|it| it["uid"].as_str() == Some(uid))
                                })
                            {
                                item["locked"] = json!(!item["locked"].as_bool().unwrap_or(false));
                                Ok(())
                            } else {
                                Err(anyhow::anyhow!("Không sở hữu vật phẩm."))
                            }
                        } else {
                            remove_owned_items(
                                state,
                                ch,
                                data,
                                msg_type == "sellMany",
                                msg_type != "destroy",
                            )
                            .map_err(anyhow::Error::msg)
                        };
                        result.map(|()| Value::Null)
                    },
                    |db, ch| *ch = db.characters[&account_id].clone(),
                )
                .await;
            match result {
                Ok(snapshot) => send_room_msg(tx, "me", snapshot),
                Err(error) => reject_action(tx, &error.to_string()),
            }
            true
        }
        // Former scaffold handlers granted items/upgrades without authoritative
        // recipes or resource costs. Keep closed until the rules are ported.
        "ascend" | "uniqueAscend" | "pkUpgrade" | "weaponSect" | "smithTransfer" | "hoaTinh"
        | "hoaTinhBuy" | "openBox" | "buyUse" => {
            reject_action(tx, "Tính năng chưa mở: máy chủ chưa có đủ luật xử lý.");
            true
        }
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn equipment_affixes_match_public_wrist_ring_scaling_and_preserve_fixed_lines() {
        let mut state = crate::state::test_support::state();
        for (slot, multiplier) in [("wrist", 2.), ("ring", 2.), ("robe", 1.)] {
            let mut ch = json!({"equipment":{slot:{"id":format!("{slot}_3"),"q":0,"aff":[]}}});
            let before = equipment_modifiers(&state, &ch)
                .get("maxHp")
                .copied()
                .unwrap_or(0.);
            ch["equipment"][slot]["aff"] = json!([["maxHp", 20]]);
            assert_eq!(
                equipment_modifiers(&state, &ch)["maxHp"] - before,
                20. * multiplier,
                "{slot}"
            );
        }
        Arc::get_mut(&mut state).unwrap().items_catalog.insert(
            "fixed-wrist-test".to_owned(),
            json!({"kind":"gear","slot":"wrist","tier":3,"base":{},"fixedAff":[["maxHp",20]]}),
        );
        let ch =
            json!({"equipment":{"wrist":{"id":"fixed-wrist-test","q":0,"aff":[["maxHp",20]]}}});
        assert_eq!(equipment_modifiers(&state, &ch)["maxHp"], 20.);
    }

    #[test]
    fn gear_save_uses_only_the_eight_public_equipped_slots_and_server_uids() {
        let mut equipment = serde_json::Map::new();
        for slot in GEAR_SET_SLOTS {
            let uid = format!("owned-{slot}");
            equipment.insert(
                slot.to_owned(),
                json!({"id":"server-gear","uid":uid,"q":4,"bound":false,"locked":true}),
            );
        }
        for slot in ["head", "earring", "jade", "clientSlot"] {
            equipment.insert(slot.to_owned(), json!({"uid":format!("excluded-{slot}")}));
        }
        let mut ch = json!({"equipment":equipment,
            "inventory":[{"id":"wp_thaiHu_1","uid":"bag-only"}],
            "linhThach":0,"wallet":{"ngoc":0},"stats":{"untouched":99},
            "record":{"untouched":true},"bank":{"items":[]}});
        let original = ch.clone();
        save_gear_set(
            &mut ch,
            &json!({"i":2,"equipment":{"weapon":{"uid":"forged"}},
                "gearSets":[{"weapon":"forged"}],"uid":"bag-only","fee":-100}),
        )
        .unwrap();
        assert_eq!(
            ch["gearSets"],
            json!([{}, {}, {
                "weapon":"owned-weapon","robe":"owned-robe","boots":"owned-boots",
                "belt":"owned-belt","pendant":"owned-pendant","wrist":"owned-wrist",
                "ring":"owned-ring","artifact":"owned-artifact"
            }])
        );
        ch.as_object_mut().unwrap().remove("gearSets");
        assert_eq!(ch, original);
    }

    #[test]
    fn gear_save_overwrites_one_preset_can_clear_it_and_preserves_other_data() {
        let mut ch = json!({"equipment":{"weapon":{"uid":"new"},
            "robe":{"id":"missing-uid"},"boots":{"uid":""},"belt":{"uid":7}},
            "gearSets":[{"weapon":"first"},{"weapon":"old"},{"ring":"third"},
                {"future":"preserved"}],"inventory":[],"legacyGearSlots":["head"]});
        save_gear_set(&mut ch, &json!({"i":1})).unwrap();
        assert_eq!(
            ch["gearSets"],
            json!([{"weapon":"first"},{"weapon":"new"},
            {"ring":"third"},{"future":"preserved"}])
        );
        ch["equipment"] = json!({});
        save_gear_set(&mut ch, &json!({"i":1})).unwrap();
        assert_eq!(
            ch["gearSets"],
            json!([{"weapon":"first"},{},
            {"ring":"third"},{"future":"preserved"}])
        );
        assert_eq!(ch["legacyGearSlots"], json!(["head"]));
        let saved = ch.clone();
        save_gear_set(&mut ch, &json!({"i":1})).unwrap();
        assert_eq!(ch, saved);
        ch["gearSets"] = json!([{"ring":"keep"}]);
        save_gear_set(&mut ch, &json!({"i":2})).unwrap();
        assert_eq!(ch["gearSets"], json!([{"ring":"keep"},{},{}]));
    }

    #[test]
    fn gear_save_rejects_invalid_indices_and_corrupt_containers_without_mutation() {
        let original = json!({"equipment":{"weapon":{"uid":"owned"}},
            "gearSets":[{"weapon":"saved"}],"inventory":[]});
        for data in [
            json!({}),
            json!({"i":null}),
            json!({"i":-1}),
            json!({"i":3}),
            json!({"i":u64::MAX}),
            json!({"i":"0"}),
            json!({"i":false}),
            json!({"i":0.5}),
            json!({"i":0.0}),
        ] {
            let mut ch = original.clone();
            assert!(save_gear_set(&mut ch, &data).is_err(), "{data}");
            assert_eq!(ch, original);
        }
        for (field, bad_value) in [
            ("equipment", Value::Null),
            ("equipment", json!([])),
            ("gearSets", json!({"0":{"weapon":"keep"}})),
            ("gearSets", json!("keep")),
        ] {
            let mut ch = original.clone();
            ch[field] = bad_value;
            let snapshot = ch.clone();
            assert!(save_gear_set(&mut ch, &json!({"i":0})).is_err());
            assert_eq!(ch, snapshot);
        }
    }

    #[tokio::test]
    async fn gear_save_handler_persists_only_preset_and_rolls_back_failed_write() {
        let state = crate::state::test_support::state();
        let original = json!({"equipment":{"weapon":{"id":"wp_thaiHu_1",
            "uid":"owned","q":3,"bound":false}},"inventory":[],
            "linhThach":0,"wallet":{"ngoc":0},"stats":{"preserved":7},
            "gearSets":[{"weapon":"first"},{"ring":"second"},{}]});
        state
            .db
            .write()
            .await
            .characters
            .insert(1, original.clone());
        state
            .db
            .write()
            .await
            .characters
            .insert(2, original.clone());
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearSave", &json!({"i":2})).await);
        let saved = state.db.read().await.characters[&1].clone();
        let mut expected = original.clone();
        expected["gearSets"][2] = json!({"weapon":"owned"});
        assert_eq!(saved, expected);
        assert_eq!(state.db.read().await.characters[&2], original);
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let disk: Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(disk["characters"]["1"], saved);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "me");
        assert_eq!(reply["data"], saved);
        assert!(rx.try_recv().is_err());

        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearSave", &json!({"i":3})).await);
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "toast");
        assert_eq!(reply["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());

        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearSave", &json!({"i":0})).await);
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "toast");
        assert_eq!(reply["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
    }

    #[tokio::test]
    async fn gear_use_handler_persists_atomic_swap_and_rolls_back_failed_write() {
        let state = crate::state::test_support::state();
        let original = json!({"realm":1,"layer":1,"sect":"thaiHu",
            "equipment":{"weapon":{"id":"wp_thaiHu_1","uid":"current"}},
            "inventory":[{"id":"wp_thaiHu_1","uid":"saved"}],
            "gearSets":[{"weapon":"saved"}]});
        state
            .db
            .write()
            .await
            .characters
            .insert(1, original.clone());
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearUse", &json!({"i":0})).await);
        let saved = state.db.read().await.characters[&1].clone();
        assert_eq!(saved["equipment"]["weapon"]["uid"], "saved");
        assert_eq!(saved["inventory"][0]["uid"], "current");
        assert!(saved["stats"].is_object());
        while rx.try_recv().is_ok() {}
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        assert_eq!(
            serde_json::from_slice::<Value>(&bytes).unwrap()["characters"]["1"],
            saved
        );
        state.db.write().await.characters.get_mut(&1).unwrap()["gearSets"][0] =
            json!({"weapon":"current"});
        let before = state.db.read().await.characters[&1].clone();
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearUse", &json!({"i":0})).await);
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(error["type"], "toast");
        assert_eq!(error["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
    }

    fn owned_qty(ch: &Value, id: &str) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["id"] == id)
            .map(|item| item["qty"].as_i64().unwrap_or(1))
            .sum()
    }

    fn basic_alchemist(mastery: i64) -> Value {
        json!({"realm":0,"layer":1,"sect":"thaiHu","linhThach":100000,
            "inventory":[{"id":"linhThao","qty":100,"uid":"herb"},
                {"id":"langNha","qty":100,"uid":"fang"}],
            "equipment":{},"record":{"alchemyBatches":mastery,"untouched":7},
            "wallet":{"ngoc":3,"khoa":4}})
    }

    #[test]
    fn alchemy_craft_uses_all_public_recipes_fees_and_materials() {
        let state = crate::state::test_support::state();
        // Independent values evaluated with public Fo/Po and Lo at minLevel.
        for (id, level, mastery, fee, material, need, second, second_need) in [
            ("tuLinhDan", 0, 0, 100, "linhThao", 6, "langNha", 2),
            ("chieuTaiDan", 0, 0, 120, "thuBi", 6, "langNha", 3),
            ("hoThanDan", 3, 0, 270, "nhamTinh", 3, "thuTam", 3),
            ("lietHoaDan", 3, 0, 270, "docNang", 3, "nhamTinh", 2),
            ("ichLinhDan", 9, 5, 485, "thuBi", 2, "langNha", 2),
            ("tatPhongDan", 9, 10, 500, "thuBi", 2, "docNang", 2),
            ("tinhTamDan", 18, 15, 1022, "nhamTinh", 2, "thuTam", 2),
            ("hoiXuanDan", 18, 30, 1033, "linhThao", 2, "thuTam", 2),
            ("thietCotDan", 18, 30, 1045, "nhamTinh", 2, "langNha", 2),
            ("trucCoDan", 8, 29, 400, "linhThao", 6, "yeuDan", 2),
            ("ketDanQua", 17, 29, 2404, "linhThao", 8, "yeuDan", 3),
            ("hoaAnhDan", 26, 29, 9010, "linhThao", 10, "yeuDan", 4),
            ("hoaThanDan", 35, 29, 29965, "thanhTamThao", 4, "yeuDan", 5),
            ("luyenHuDan", 44, 29, 59996, "thanhTamThao", 5, "yeuDan", 6),
            ("hopTheDan", 53, 29, 84060, "thanhTamThao", 5, "yeuDan", 7),
            ("daiThuaDan", 62, 29, 168177, "thanhTamThao", 6, "yeuDan", 8),
            ("doKiepDan", 71, 29, 335455, "thanhTamThao", 6, "yeuDan", 9),
            (
                "chanTienDan",
                80,
                29,
                672666,
                "thanhTamThao",
                7,
                "yeuDan",
                10,
            ),
            (
                "kimTienDan",
                89,
                29,
                1342990,
                "thanhTamThao",
                7,
                "yeuDan",
                11,
            ),
        ] {
            let mut ch = json!({"realm":level/9,"layer":level%9+1,"linhThach":10000000,
                "inventory":[{"id":material,"qty":need*2+1,"uid":"first"},
                    {"id":second,"qty":second_need*2+1,"uid":"second"}],
                "record":{"alchemyBatches":mastery,"other":{"keep":true}},
                "wallet":{"ngoc":7},"bank":{"items":[]}});
            craft_alchemy_with_roll(
                &state,
                &mut ch,
                &json!({"id":id,"batch":2,"qty":999,"fee":0,"bound":false}),
                || 0.99,
            )
            .unwrap();
            assert_eq!(ch["linhThach"], 10000000 - fee * 2, "{id}");
            assert_eq!(owned_qty(&ch, material), 1, "{id}");
            assert_eq!(owned_qty(&ch, second), 1, "{id}");
            assert_eq!(owned_qty(&ch, id), 2, "{id}");
            assert_eq!(ch["record"]["alchemyBatches"], mastery + 2);
            assert_eq!(ch["record"]["other"], json!({"keep":true}));
            assert_eq!(ch["wallet"], json!({"ngoc":7}));
            assert_eq!(ch["bank"], json!({"items":[]}));
            let output = ch["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .find(|item| item["id"] == id)
                .unwrap();
            assert_eq!(output["bound"], true);
            assert!(output["uid"].as_str().is_some_and(|uid| !uid.is_empty()));
            assert_ne!(output["uid"], "first");
        }
    }

    #[test]
    fn alchemy_craft_fee_uses_public_level_scaling_without_hourly_income_ramp() {
        let recipe = alchemy_recipe("tuLinhDan").unwrap();
        for (level, fee) in [
            (0, 100),
            (3, 220),
            (9, 460),
            (18, 963),
            (31, 3156),
            (44, 8787),
            (45, 9057),
            (52, 11064),
            (89, 134667),
        ] {
            assert_eq!(alchemy_fee(recipe, level).unwrap(), fee, "level {level}");
        }
        assert!(alchemy_fee(recipe, i64::MAX).is_err());
        assert!(alchemy_fee(alchemy_recipe("trucCoDan").unwrap(), i64::MAX).is_err());
        assert!(alchemy_recipe("hoiKhiDan").is_none());
    }

    #[test]
    fn alchemy_craft_rolls_each_batch_at_the_exact_public_bonus_boundary() {
        let state = crate::state::test_support::state();
        for (mastery, roll, expected) in [
            (0, 0.149999, 2),
            (0, 0.15, 1),
            (29, 0.15, 1),
            (30, 0.199999, 2),
            (30, 0.2, 1),
            (100, 0.2, 1),
        ] {
            let mut ch = basic_alchemist(mastery);
            craft_alchemy_with_roll(
                &state,
                &mut ch,
                &json!({"id":"tuLinhDan","batch":1}),
                || roll,
            )
            .unwrap();
            assert_eq!(owned_qty(&ch, "tuLinhDan"), expected);
            assert_eq!(ch["record"]["alchemyBatches"], mastery + 1);
        }
        let mut ch = basic_alchemist(0);
        let mut rolls = [0., 0.149999, 0.15, 0.999999].into_iter();
        craft_alchemy_with_roll(
            &state,
            &mut ch,
            &json!({"id":"tuLinhDan","batch":4}),
            || rolls.next().unwrap(),
        )
        .unwrap();
        assert_eq!(owned_qty(&ch, "tuLinhDan"), 6);
        assert_eq!(ch["record"]["alchemyBatches"], 4);
        assert!(rolls.next().is_none());
        // Breakthrough recipes retain 15%, even after 30 crafted batches.
        for (roll, expected) in [(0.149999, 2), (0.15, 1), (0.199999, 1)] {
            let mut ch = basic_alchemist(100);
            ch["layer"] = json!(9);
            ch["inventory"][1]["id"] = json!("yeuDan");
            craft_alchemy_with_roll(
                &state,
                &mut ch,
                &json!({"id":"trucCoDan","batch":1}),
                || roll,
            )
            .unwrap();
            assert_eq!(owned_qty(&ch, "trucCoDan"), expected);
        }
    }

    #[test]
    fn alchemy_craft_invalid_requests_fail_before_rng_or_resource_changes() {
        let state = crate::state::test_support::state();
        let original = basic_alchemist(0);
        let mut requests = vec![
            json!({}),
            json!({"id":"tuLinhDan"}),
            json!({"id":"missing","batch":1}),
            json!({"id":1,"batch":1}),
            json!({"id":"tuLinhDan","batch":1,"order":null}),
            json!({"id":"tuLinhDan","batch":1,"order":1}),
            json!({"id":"hoThanDan","batch":1}),
            json!({"id":"ichLinhDan","batch":1}),
            json!({"id":"trucCoDan","batch":1}),
        ];
        for batch in [
            json!(0),
            json!(-1),
            json!(11),
            json!(1.5),
            json!("1"),
            json!(true),
            json!(null),
            json!(i64::MAX),
        ] {
            requests.push(json!({"id":"tuLinhDan","batch":batch}));
        }
        for request in requests {
            let mut ch = original.clone();
            assert!(
                craft_alchemy_with_roll(&state, &mut ch, &request, || panic!(
                    "invalid request rolled"
                ))
                .is_err(),
                "request {request}"
            );
            assert_eq!(ch, original, "request {request}");
        }
        let request = json!({"id":"tuLinhDan","batch":1});
        let mut invalid = Vec::new();
        for value in [
            json!(-1),
            json!(1.5),
            json!("30"),
            json!(false),
            json!(i64::MAX),
        ] {
            let mut ch = original.clone();
            ch["record"]["alchemyBatches"] = value;
            invalid.push(ch);
        }
        for record in [json!([]), json!(7), json!("invalid")] {
            let mut ch = original.clone();
            ch["record"] = record;
            invalid.push(ch);
        }
        let mut ch = original.clone();
        ch["realm"] = json!(i64::MAX);
        invalid.push(ch);
        let mut ch = original.clone();
        ch["linhThach"] = json!(99);
        invalid.push(ch);
        let mut ch = original.clone();
        ch["inventory"][0]["locked"] = json!(true);
        invalid.push(ch);
        let mut ch = original.clone();
        ch["inventory"][1]["qty"] = json!(1);
        invalid.push(ch);
        for mut ch in invalid {
            let snapshot = ch.clone();
            assert!(
                craft_alchemy_with_roll(&state, &mut ch, &request, || panic!(
                    "invalid character rolled"
                ))
                .is_err()
            );
            assert_eq!(ch, snapshot);
        }
    }

    #[test]
    fn alchemy_craft_crossing_mastery_threshold_advances_bonus_per_completed_batch() {
        let state = crate::state::test_support::state();
        for (mastery, batch, roll, expected) in [
            (25, 10, 0.17, 15),
            (29, 2, 0.15, 3),
            (29, 2, 0.2, 2),
            (29, 2, 0.149999, 4),
        ] {
            let mut ch = basic_alchemist(mastery);
            let mut rolls = 0;
            craft_alchemy_with_roll(
                &state,
                &mut ch,
                &json!({"id":"tuLinhDan","batch":batch}),
                || {
                    rolls += 1;
                    roll
                },
            )
            .unwrap();
            assert_eq!(rolls, batch);
            assert_eq!(owned_qty(&ch, "tuLinhDan"), expected);
            assert_eq!(ch["record"]["alchemyBatches"], mastery + batch);
            assert_eq!(owned_qty(&ch, "linhThao"), 100 - 6 * batch);
            assert_eq!(owned_qty(&ch, "langNha"), 100 - 2 * batch);
            assert_eq!(ch["linhThach"], 100000 - 100 * batch);
            assert_eq!(ch["record"]["untouched"], 7);
            assert_eq!(ch["wallet"], json!({"ngoc":3,"khoa":4}));
        }
    }

    #[test]
    fn alchemy_craft_enforces_mastery_level_and_next_realm_gates() {
        let state = crate::state::test_support::state();
        for (id, level, mastery) in [
            ("ichLinhDan", 9, 4),
            ("tatPhongDan", 9, 9),
            ("tinhTamDan", 18, 14),
            ("hoiXuanDan", 18, 29),
            ("thietCotDan", 18, 29),
            ("hoThanDan", 2, 30),
            ("lietHoaDan", 2, 30),
            ("trucCoDan", 9, 30),
            ("ketDanQua", 26, 30),
        ] {
            let mut ch = basic_alchemist(mastery);
            ch["realm"] = json!(level / 9);
            ch["layer"] = json!(level % 9 + 1);
            let snapshot = ch.clone();
            assert!(
                craft_alchemy_with_roll(&state, &mut ch, &json!({"id":id,"batch":1}), || panic!(
                    "locked recipe rolled"
                ))
                .is_err(),
                "{id}"
            );
            assert_eq!(ch, snapshot);
        }
        let mut ch = basic_alchemist(20);
        craft_alchemy_with_roll(
            &state,
            &mut ch,
            &json!({"id":"tuLinhDan","batch":10}),
            || 0.99,
        )
        .unwrap();
        assert_eq!(ch["record"]["alchemyBatches"], 30);
        assert_eq!(owned_qty(&ch, "tuLinhDan"), 10);
        assert_eq!(owned_qty(&ch, "linhThao"), 40);
        assert_eq!(owned_qty(&ch, "langNha"), 80);
        assert_eq!(ch["linhThach"], 99000);
    }

    #[test]
    fn alchemy_craft_capacity_and_bad_roll_fail_without_partial_payment() {
        let state = crate::state::test_support::state();
        let mut ch = basic_alchemist(0);
        for index in 2..64 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"hoiKhiDan","qty":999,"uid":format!("filler-{index}")}));
        }
        let snapshot = ch.clone();
        assert!(craft_alchemy_with_roll(
            &state,
            &mut ch,
            &json!({"id":"tuLinhDan","batch":1}),
            || 0.99
        )
        .is_err());
        assert_eq!(ch, snapshot);
        // Capacity is checked after payment: fully used material slots are freed.
        ch["inventory"][0]["qty"] = json!(6);
        ch["inventory"][1]["qty"] = json!(2);
        craft_alchemy_with_roll(
            &state,
            &mut ch,
            &json!({"id":"tuLinhDan","batch":1}),
            || 0.99,
        )
        .unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 63);
        assert_eq!(owned_qty(&ch, "tuLinhDan"), 1);
        for value in [f64::NAN, f64::INFINITY, -0.1, 1.] {
            let mut ch = basic_alchemist(0);
            let snapshot = ch.clone();
            assert!(craft_alchemy_with_roll(
                &state,
                &mut ch,
                &json!({"id":"tuLinhDan","batch":1}),
                || value
            )
            .is_err());
            assert_eq!(ch, snapshot);
        }
        let mut ch = basic_alchemist(0);
        ch["record"] = Value::Null;
        craft_alchemy_with_roll(
            &state,
            &mut ch,
            &json!({"id":"tuLinhDan","batch":1}),
            || 0.99,
        )
        .unwrap();
        assert_eq!(ch["record"], json!({"alchemyBatches":1}));
    }

    #[test]
    fn alchemy_craft_stacks_linked_pills_without_changing_unlinked_owned_items() {
        let state = crate::state::test_support::state();
        let mut ch = basic_alchemist(0);
        let unlinked = json!({"id":"tuLinhDan","qty":7,"bound":false,"uid":"unlinked"});
        ch["inventory"].as_array_mut().unwrap().extend([
            unlinked.clone(),
            json!({"id":"tuLinhDan","qty":998,"bound":true,"uid":"linked"}),
        ]);
        craft_alchemy_with_roll(
            &state,
            &mut ch,
            &json!({"id":"tuLinhDan","batch":2}),
            || 0.99,
        )
        .unwrap();
        assert_eq!(ch["inventory"][2], unlinked);
        assert_eq!(ch["inventory"][3]["qty"], 999);
        assert_eq!(ch["inventory"][3]["uid"], "linked");
        assert_eq!(ch["inventory"][4]["qty"], 1);
        assert_eq!(ch["inventory"][4]["bound"], true);
        assert_ne!(ch["inventory"][4]["uid"], "linked");
        assert_eq!(ch["record"]["alchemyBatches"], 2);
    }

    #[tokio::test]
    async fn alchemy_craft_handler_persists_snapshot_and_rolls_back_failed_save() {
        let state = crate::state::test_support::state();
        state
            .db
            .write()
            .await
            .characters
            .insert(1, basic_alchemist(0));
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "craft",
                &json!({"id":"tuLinhDan","batch":1})
            )
            .await
        );
        let saved = state.db.read().await.characters[&1].clone();
        assert!((1..=2).contains(&owned_qty(&saved, "tuLinhDan")));
        assert_eq!(saved["record"]["alchemyBatches"], 1);
        assert_eq!(saved["linhThach"], 99900);
        assert_eq!(owned_qty(&saved, "linhThao"), 94);
        assert_eq!(owned_qty(&saved, "langNha"), 98);
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let disk: Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(disk["characters"]["1"], saved);
        let replies: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|message| serde_json::from_str(&message).unwrap())
            .collect();
        assert_eq!(replies.len(), 2);
        assert_eq!(replies[0]["type"], "wallet");
        assert_eq!(replies[1]["type"], "me");
        assert_eq!(replies[1]["data"], saved);
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "craft",
                &json!({"id":"tuLinhDan","batch":11})
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "toast");
        assert_eq!(reply["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "craft",
                &json!({"id":"tuLinhDan","batch":1})
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "toast");
        assert_eq!(reply["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
    }

    #[test]
    fn inheritance_matches_public_expected_effort_curve_and_tier_scaling() {
        let state = crate::state::test_support::state();
        // Reference values evaluated from public Uc/Gc and maps.js m/kf/wu.
        for (from_tier, to_tier, expected) in [
            (1, 2, [0, 0, 0, 1, 1, 2, 2, 2, 3, 4, 4, 5, 6, 7, 8]),
            (2, 3, [0, 0, 1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 10]),
            (10, 11, [0, 0, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
            (22, 23, [0, 0, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
        ] {
            for (index, expected) in expected.into_iter().enumerate() {
                assert_eq!(
                    inherited_enhancement(&state, index + 1, from_tier, to_tier).unwrap(),
                    expected,
                    "+{} tier {from_tier} -> {to_tier}",
                    index + 1
                );
            }
        }
        assert_eq!(inherited_enhancement(&state, 15, 1, 23).unwrap(), 0);
        assert!(inherited_enhancement(&state, 0, 1, 2).is_err());
        assert!(inherited_enhancement(&state, 16, 1, 2).is_err());
        assert!(inherited_enhancement(&state, 15, 0, 2).is_err());
        assert!(inherited_enhancement(&state, 15, 1, 24).is_err());
    }

    #[test]
    fn inheritance_only_moves_plus_and_binds_recipient_with_server_derived_result() {
        let state = crate::state::test_support::state();
        let from = json!({"id":"wp_thaiHu_1","uid":"source","plus":15,
            "q":5,"star":11,"bound":false,"aff":[["crit",0.02]],
            "sock":["gem_kim_1"],"rf":4,"custom":"keep-source"});
        let to = json!({"id":"wp_tinhLien_2","uid":"target","plus":0,
            "q":1,"star":3,"bound":false,"aff":[["maxHp",120]],
            "sock":[""],"custom":"keep-target"});
        for (from_equipped, to_equipped) in [(false, false), (true, false), (false, true)] {
            let mut ch = json!({"realm":0,"layer":1,"sect":"thaiHu","linhThach":1,
                "wallet":{"ngoc":3,"khoa":4},"inventory":[],"equipment":{},
                "bank":{"items":[{"id":"hoiKhiDan","qty":2}]}});
            if from_equipped {
                ch["equipment"]["weapon"] = from.clone();
            } else {
                ch["inventory"].as_array_mut().unwrap().push(from.clone());
            }
            if to_equipped {
                ch["equipment"]["weapon"] = to.clone();
            } else {
                ch["inventory"].as_array_mut().unwrap().push(to.clone());
            }
            let mut expected = ch.clone();
            let from_path = gear_path(&ch, "source").unwrap();
            let to_path = gear_path(&ch, "target").unwrap();
            let mut expected_from = from.clone();
            expected_from["plus"] = json!(0);
            let mut expected_to = to.clone();
            expected_to["plus"] = json!(8);
            expected_to["bound"] = json!(true);
            set_item(&mut expected, &from_path, expected_from);
            set_item(&mut expected, &to_path, expected_to);
            inventory_action(
                &state,
                &mut ch,
                "inherit",
                &json!({"from":"source","to":"target","plus":15,"after":999,
                    "tier":1,"n":999,"npc":"forged"}),
                1.,
            )
            .unwrap();
            assert_eq!(ch, expected);
            let snapshot = ch.clone();
            assert!(inventory_action(
                &state,
                &mut ch,
                "inherit",
                &json!({"from":"source","to":"target"}),
                0.,
            )
            .is_err());
            assert_eq!(ch, snapshot);
        }
    }

    #[test]
    fn inheritance_invalid_requests_never_change_owned_items_or_currency() {
        let state = crate::state::test_support::state();
        let original = json!({"linhThach":0,"inventory":[
            {"id":"wp_thaiHu_1","uid":"source","plus":15},
            {"id":"wp_thaiHu_2","uid":"target","plus":0}],"equipment":{},
            "bank":{"items":[{"id":"wp_thaiHu_2","uid":"bank"}]}});
        for request in [
            json!({}),
            json!({"from":null,"to":"target"}),
            json!({"from":"source","to":1}),
            json!({"from":"","to":"target"}),
            json!({"from":"source","to":"source"}),
            json!({"from":"missing","to":"target"}),
            json!({"from":"source","to":"missing"}),
            json!({"from":"source","to":"bank"}),
        ] {
            let mut ch = original.clone();
            assert!(inventory_action(&state, &mut ch, "inherit", &request, 0.).is_err());
            assert_eq!(ch, original, "request {request}");
        }
        let mut invalid = Vec::new();
        for (item, key, value) in [
            (0, "locked", json!(true)),
            (1, "locked", json!(true)),
            (0, "id", json!("missing")),
            (1, "id", json!("hoiKhiDan")),
            (0, "id", json!("macNgoc")),
            (1, "id", json!("macNgoc_2")),
            (1, "id", json!("robe_2")),
            (1, "id", json!("wp_thaiHu_1")),
            (0, "id", json!("wp_thaiHu_3")),
            (1, "id", json!("wp_thaiHu_23")),
            (0, "plus", json!(0)),
            (0, "plus", json!(3)),
            (1, "plus", json!(1)),
        ] {
            let mut ch = original.clone();
            ch["inventory"][item][key] = value;
            invalid.push(ch);
        }
        for value in [
            json!(-1),
            json!(16),
            json!(2.5),
            json!("15"),
            json!(null),
            json!(true),
        ] {
            for item in 0..2 {
                let mut ch = original.clone();
                ch["inventory"][item]["plus"] = value.clone();
                invalid.push(ch);
            }
        }
        for mut ch in invalid {
            let snapshot = ch.clone();
            assert!(inventory_action(
                &state,
                &mut ch,
                "inherit",
                &json!({"from":"source","to":"target"}),
                0.,
            )
            .is_err());
            assert_eq!(ch, snapshot);
        }
    }

    #[test]
    fn inheritance_uses_missing_public_rate_fallback_and_rejects_malformed_rates() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["enhanceRates"] = json!([]);
        // With probability 1 throughout, Uc(15)=2.4; 40% at tier 1
        // permits Uc(5)*3=0.9, but not Uc(6)*3=1.26 at tier 2.
        assert_eq!(inherited_enhancement(&state, 15, 1, 2).unwrap(), 5);
        for invalid in [json!(0), json!(-0.1), json!(1.1), json!("1"), json!(false)] {
            Arc::get_mut(&mut state).unwrap().mechanics_raw["enhanceRates"] = json!([invalid]);
            let mut ch = json!({"linhThach":0,"inventory":[
                {"id":"wp_thaiHu_1","uid":"source","plus":15},
                {"id":"wp_thaiHu_2","uid":"target"}],"equipment":{}});
            let snapshot = ch.clone();
            assert!(
                inherit_enhancement(&state, &mut ch, &json!({"from":"source","to":"target"}),)
                    .is_err()
            );
            assert_eq!(ch, snapshot);
        }
    }

    #[tokio::test]
    async fn inheritance_handler_persists_result_and_rolls_back_failed_save() {
        let state = crate::state::test_support::state();
        state.db.write().await.characters.insert(
            1,
            json!({"realm":0,"layer":1,"sect":"thaiHu","linhThach":0,
                "inventory":[{"id":"wp_thaiHu_1","uid":"source","plus":15},
                    {"id":"wp_thaiHu_2","uid":"target"},
                    {"id":"wp_thaiHu_1","uid":"source2","plus":15},
                    {"id":"wp_thaiHu_2","uid":"target2"}],"equipment":{}}),
        );
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "inherit",
                &json!({"from":"source","to":"target"}),
            )
            .await
        );
        let saved = state.db.read().await.characters[&1].clone();
        assert_eq!(saved["inventory"][0]["plus"], 0);
        assert_eq!(saved["inventory"][1]["plus"], 8);
        assert_eq!(saved["inventory"][1]["bound"], true);
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let disk: Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(disk["characters"]["1"], saved);
        let replies: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|message| serde_json::from_str(&message).unwrap())
            .collect();
        assert_eq!(replies.len(), 2);
        assert_eq!(replies[0]["type"], "wallet");
        assert_eq!(replies[1]["type"], "me");
        assert_eq!(replies[1]["data"], saved);
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "inherit",
                &json!({"from":"source2","to":"target2"}),
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "toast");
        assert_eq!(reply["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
    }

    #[test]
    fn gem_fusion_uses_every_public_recipe_and_never_rolls() {
        let state = crate::state::test_support::state();
        for (grade, need, fee, catalyst) in [
            (1, 3, 100, 0),
            (2, 4, 300, 0),
            (3, 5, 1000, 0),
            (4, 3, 1500, 1),
            (5, 3, 2500, 3),
            (6, 3, 4000, 3),
            (7, 3, 6000, 3),
            (8, 3, 9000, 3),
            (9, 3, 12500, 3),
        ] {
            let gem = format!("gem_kim_{grade}");
            let output = format!("gem_kim_{}", grade + 1);
            let mut ch = json!({"realm":0,"layer":1,"linhThach":1000000,
                "inventory":[{"id":gem,"qty":need,"uid":"gem"},
                    {"id":"hongMongTinh","qty":10,"uid":"hm"}]});
            inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":gem}), 0.).unwrap();
            assert_eq!(ch["linhThach"], 1000000 - fee, "grade {grade}");
            assert_eq!(owned_qty(&ch, &gem), 0);
            assert_eq!(owned_qty(&ch, "hongMongTinh"), 10 - catalyst);
            assert_eq!(owned_qty(&ch, &output), 1);
            let result = ch["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .find(|item| item["id"] == output)
                .unwrap();
            assert_eq!(result["bound"], grade > 1);
            assert_ne!(result["uid"], "gem");
        }
    }

    #[test]
    fn gem_fusion_batch_uses_character_level_fee_and_keeps_named_element() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":3,"layer":5,"linhThach":1000000,
            "inventory":[{"id":"gem_hamTran_4","qty":7,"uid":"gem"},
                {"id":"hongMongTinh","qty":3,"uid":"hm"}]});
        inventory_action(
            &state,
            &mut ch,
            "gemFuse",
            &json!({"gem":"gem_hamTran_4","n":2}),
            0.,
        )
        .unwrap();
        // Public Df(31)=117763.1349655518, round(.3 * Df)=35329 per result.
        assert_eq!(ch["linhThach"], 929342);
        assert_eq!(owned_qty(&ch, "gem_hamTran_4"), 1);
        assert_eq!(owned_qty(&ch, "hongMongTinh"), 1);
        assert_eq!(owned_qty(&ch, "gem_hamTran_5"), 2);
    }

    #[test]
    fn gem_fusion_link_thresholds_are_strict_and_use_source_grade() {
        let state = crate::state::test_support::state();
        for (grade, threshold) in [
            (2, 30),
            (3, 50),
            (4, 65),
            (5, 80),
            (6, 85),
            (7, 90),
            (8, 93),
            (9, 96),
        ] {
            for level in [threshold - 1, threshold] {
                let gem = format!("gem_thuy_{grade}");
                let output = format!("gem_thuy_{}", grade + 1);
                let mut ch = json!({"realm":level / 9,"layer":level % 9 + 1,"linhThach":1000000000,
                    "inventory":[{"id":gem,"qty":5},{"id":"hongMongTinh","qty":3}]});
                inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":gem}), 0.).unwrap();
                let result = ch["inventory"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .find(|item| item["id"] == output)
                    .unwrap();
                assert_eq!(
                    result["bound"],
                    level < threshold,
                    "grade {grade}, level {level}"
                );
            }
        }
    }

    #[test]
    fn gem_fusion_consumes_linked_first_from_last_stack_and_excludes_locked() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":0,"layer":1,"linhThach":1000,"inventory":[
            {"id":"gem_kim_1","qty":4,"uid":"u0"},
            {"id":"gem_kim_1","qty":1,"uid":"b0","bound":true},
            {"id":"gem_kim_1","qty":4,"uid":"u1"},
            {"id":"gem_kim_1","qty":2,"uid":"b1","bound":true},
            {"id":"gem_kim_1","qty":999,"uid":"locked","bound":true,"locked":true}]});
        inventory_action(
            &state,
            &mut ch,
            "gemFuse",
            &json!({"gem":"gem_kim_1","n":2}),
            0.,
        )
        .unwrap();
        let inv = ch["inventory"].as_array().unwrap();
        assert_eq!(
            inv.iter().find(|item| item["uid"] == "u0").unwrap()["qty"],
            4
        );
        assert_eq!(
            inv.iter().find(|item| item["uid"] == "u1").unwrap()["qty"],
            1
        );
        assert_eq!(
            inv.iter().find(|item| item["uid"] == "locked").unwrap()["qty"],
            999
        );
        assert!(inv
            .iter()
            .all(|item| item["uid"] != "b0" && item["uid"] != "b1"));
        let result = inv.iter().find(|item| item["id"] == "gem_kim_2").unwrap();
        assert_eq!(result["qty"], 2);
        assert_eq!(result["bound"], true);
        assert_eq!(ch["linhThach"], 800);
    }

    #[test]
    fn gem_fusion_cannot_launder_linked_catalysts_at_high_level() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":10,"layer":9,"linhThach":1000000,"inventory":[
            {"id":"gem_kim_4","qty":3},
            {"id":"hongMongTinh","qty":1,"bound":true}]});
        inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":"gem_kim_4"}), 0.).unwrap();
        assert_eq!(ch["inventory"][0]["id"], "gem_kim_5");
        assert_eq!(ch["inventory"][0]["bound"], true);
        assert_eq!(ch["linhThach"], 106399);
    }

    #[test]
    fn gem_fusion_rejects_invalid_batches_items_and_costs_without_mutation() {
        let state = crate::state::test_support::state();
        let original = json!({"realm":0,"layer":1,"linhThach":2000,"inventory":[
            {"id":"gem_kim_4","qty":3},{"id":"hongMongTinh","qty":1}]});
        for n in [
            json!(0),
            json!(-1),
            json!(1.5),
            json!("2"),
            json!(null),
            json!(true),
            json!(u64::MAX),
            json!(i64::MAX),
        ] {
            let mut ch = original.clone();
            assert!(inventory_action(
                &state,
                &mut ch,
                "gemFuse",
                &json!({"gem":"gem_kim_4","n":n}),
                0.
            )
            .is_err());
            assert_eq!(ch, original);
        }
        for data in [
            json!({}),
            json!({"gem":"hoiKhiDan"}),
            json!({"gem":"gem_kim_10"}),
            json!({"gem":"gem_kim_4","n":2}),
            json!({"gem":"missing"}),
        ] {
            let mut ch = original.clone();
            assert!(inventory_action(&state, &mut ch, "gemFuse", &data, 0.).is_err());
            assert_eq!(ch, original);
        }
        for (key, value) in [
            ("linhThach", json!(1499)),
            ("realm", json!(i64::MAX)),
            ("realm", json!(1000000)),
        ] {
            let mut ch = original.clone();
            ch[key] = value;
            let before = ch.clone();
            assert!(
                inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":"gem_kim_4"}), 0.)
                    .is_err()
            );
            assert_eq!(ch, before);
        }
        for index in [0, 1] {
            let mut ch = original.clone();
            ch["inventory"][index]["locked"] = json!(true);
            let before = ch.clone();
            assert!(
                inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":"gem_kim_4"}), 0.)
                    .is_err()
            );
            assert_eq!(ch, before);
        }
    }

    #[test]
    fn gem_fusion_checks_space_after_consumption_and_rolls_back_full_bags() {
        let state = crate::state::test_support::state();
        let mut inv: Vec<Value> = (0..64)
            .map(|n| json!({"id":"wp_thaiHu_1","uid":format!("g{n}")}))
            .collect();
        inv[0] = json!({"id":"gem_kim_1","qty":4,"uid":"gem"});
        let mut ch = json!({"linhThach":1000,"inventory":inv});
        let before = ch.clone();
        assert!(
            inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":"gem_kim_1"}), 0.).is_err()
        );
        assert_eq!(ch, before);
        ch["inventory"][0]["qty"] = json!(3);
        inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":"gem_kim_1"}), 0.).unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        assert_eq!(owned_qty(&ch, "gem_kim_2"), 1);
        assert_eq!(ch["linhThach"], 900);
    }

    #[test]
    fn gem_fusion_splits_public_99_stacks_without_truncating_legacy_materials() {
        let state = crate::state::test_support::state();
        assert_eq!(state.items_catalog["gem_kim_2"]["stack"], 99);
        let mut inv: Vec<Value> = (0..64)
            .map(|n| json!({"id":"wp_thaiHu_1","uid":format!("g{n}")}))
            .collect();
        // A legacy over-limit source is neither truncated nor counted as
        // multiple free inventory slots: 300 are paid and three stay owned.
        inv[0] = json!({"id":"gem_kim_1","qty":303,"uid":"legacy"});
        let mut ch = json!({"linhThach":20000,"inventory":inv});
        let before = ch.clone();
        assert!(inventory_action(
            &state,
            &mut ch,
            "gemFuse",
            &json!({"gem":"gem_kim_1","n":100}),
            0.
        )
        .is_err());
        assert_eq!(ch, before);
        ch["inventory"].as_array_mut().unwrap().truncate(62);
        inventory_action(
            &state,
            &mut ch,
            "gemFuse",
            &json!({"gem":"gem_kim_1","n":100}),
            0.,
        )
        .unwrap();
        assert_eq!(owned_qty(&ch, "gem_kim_1"), 3);
        assert_eq!(ch["inventory"][0]["uid"], "legacy");
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        let outputs: Vec<&Value> = ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["id"] == "gem_kim_2")
            .collect();
        assert_eq!(outputs.len(), 2);
        assert_eq!(outputs[0]["qty"], 99);
        assert_eq!(outputs[1]["qty"], 1);
        assert_ne!(outputs[0]["uid"], outputs[1]["uid"]);
        assert_eq!(ch["linhThach"], 10000);
    }

    #[tokio::test]
    async fn gem_fusion_handler_persists_success_and_restores_on_save_failure() {
        let state = crate::state::test_support::state();
        let original = json!({"realm":0,"layer":1,"sect":"thaiHu","linhThach":1000,"inventory":[
            {"id":"gem_kim_1","qty":6,"uid":"gem"}],"equipment":{}});
        state.db.write().await.characters.insert(1, original);
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(
            handle_inventory_smith_message(&state, 1, &tx, "gemFuse", &json!({"gem":"gem_kim_1"}))
                .await
        );
        let saved = state.db.read().await.characters[&1].clone();
        assert_eq!(saved["linhThach"], 900);
        assert_eq!(owned_qty(&saved, "gem_kim_2"), 1);
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let disk: Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(disk["characters"]["1"], saved);
        while rx.try_recv().is_ok() {}
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(
            handle_inventory_smith_message(&state, 1, &tx, "gemFuse", &json!({"gem":"gem_kim_1"}))
                .await
        );
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let reply: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(reply["type"], "toast");
        assert_eq!(reply["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
    }

    #[test]
    fn bag_expansion_uses_bound_jade_first_then_full_unbound_cost() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"linhThach":1000,"wallet":{"khoa":100,"ngoc":1000},"inventory":[]});
        inventory_action(&state, &mut ch, "bagExpand", &json!({}), 0.).unwrap();
        assert_eq!(ch["wallet"]["khoa"], 0);
        assert_eq!(ch["bagExtra"], 8);
        inventory_action(&state, &mut ch, "bagExpand", &json!({}), 0.).unwrap();
        assert_eq!(ch["wallet"]["ngoc"], 800);
        assert_eq!(ch["linhThach"], 1000);
        assert_eq!(bag_capacity(&state, &ch), 80);
        ch["bagExtra"] = json!(176);
        assert!(inventory_action(&state, &mut ch, "bagExpand", &json!({}), 0.).is_err());
    }

    #[tokio::test]
    async fn bag_expansion_tracks_only_committed_unbound_spending() {
        let state = crate::state::test_support::state();
        let mut original = state.initial_char_template.clone();
        original["wallet"] = json!({"khoa":0,"ngoc":1000});
        original["bagExtra"] = json!(0);
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, original.clone());
                Ok(())
            })
            .await
            .unwrap();
        let original = state.db.read().await.characters[&1].clone();
        let (tx, mut rx) = mpsc::unbounded_channel();
        let tmp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&tmp).await.unwrap();
        handle_inventory_smith_message(&state, 1, &tx, "bagExpand", &json!({})).await;
        assert_eq!(state.db.read().await.characters[&1], original);
        while rx.try_recv().is_ok() {}
        tokio::fs::remove_dir(&tmp).await.unwrap();
        handle_inventory_smith_message(&state, 1, &tx, "bagExpand", &json!({})).await;
        let saved = state.db.read().await.characters[&1].clone();
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        let public_saved: Value =
            serde_json::from_slice(&serde_json::to_vec(&saved).unwrap()).unwrap();
        assert_eq!(
            packets
                .iter()
                .find(|packet| packet["type"] == "me")
                .unwrap()["data"],
            public_saved
        );
        assert_eq!(saved["wallet"]["ngoc"], 900);
        let spend = saved["wallet"]["events"]
            .as_object()
            .unwrap()
            .iter()
            .filter(|(key, _)| key.starts_with("spend:"))
            .map(|(_, value)| value.as_i64().unwrap())
            .sum::<i64>();
        assert_eq!(spend, 100);
        state
            .mutate_persisted(|db| {
                db.characters.get_mut(&1).unwrap()["wallet"]["khoa"] = json!(200);
                Ok(())
            })
            .await
            .unwrap();
        handle_inventory_smith_message(&state, 1, &tx, "bagExpand", &json!({})).await;
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        let ch = reopened.db.read().await.characters[&1].clone();
        assert_eq!(ch["wallet"]["ngoc"], 900);
        assert_eq!(ch["wallet"]["khoa"], 0);
        assert_eq!(ch["wallet"]["events"], saved["wallet"]["events"]);
    }

    #[test]
    fn bank_transfers_preserve_property_values_and_do_not_duplicate_items() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":0,"layer":1,"linhThach":5000,"inventory":[{"id":"hoiKhiDan","qty":20,"uid":"potions","bound":true},{"id":"wp_thaiHu_1","uid":"gear","q":3,"plus":4,"aff":[["crit",0.02]]}],"bank":{"items":[]}});
        inventory_action(
            &state,
            &mut ch,
            "bankPut",
            &json!({"uid":"potions","qty":5}),
            0.,
        )
        .unwrap();
        assert_eq!(ch["inventory"][0]["qty"], 15);
        assert_eq!(ch["bank"]["items"][0]["qty"], 5);
        assert_eq!(ch["bank"]["items"][0]["bound"], true);
        let uid = ch["bank"]["items"][0]["uid"].clone();
        inventory_action(&state, &mut ch, "bankTake", &json!({"uid":uid}), 0.).unwrap();
        assert_eq!(ch["inventory"][0]["qty"], 20);
        assert_eq!(ch["bank"]["items"], json!([]));
        inventory_action(&state, &mut ch, "bankPut", &json!({"uid":"gear"}), 0.).unwrap();
        assert_eq!(ch["bank"]["items"][0]["q"], 3);
        assert_eq!(ch["bank"]["items"][0]["aff"], json!([["crit", 0.02]]));
        inventory_action(&state, &mut ch, "bankExpand", &json!({}), 0.).unwrap();
        assert_eq!(ch["bank"]["extra"], 20);
        assert_eq!(ch["linhThach"], 2500);
    }

    #[test]
    fn smith_consumes_verified_costs_and_resolves_gear_after_material_indices_move() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"linhThach":10000,"inventory":[{"id":"cuongHoaThach","qty":1,"uid":"stone"},{"id":"taiTaoTinh","qty":1,"uid":"essence"},{"id":"gem_kim_1","qty":1,"uid":"gem"},{"id":"wp_thaiHu_1","uid":"gear","q":0}],"equipment":{}});
        inventory_action(&state, &mut ch, "enhance", &json!({"uid":"gear"}), 1.).unwrap();
        let p = gear_path(&ch, "gear").unwrap();
        assert_eq!(item_at(&ch, &p)["plus"], 1);
        assert_eq!(item_at(&ch, &p)["bound"], true);
        assert_eq!(ch["linhThach"], 9900);
        inventory_action(&state, &mut ch, "socketOpen", &json!({"uid":"gear"}), 0.).unwrap();
        assert_eq!(ch["linhThach"], 9250);
        inventory_action(
            &state,
            &mut ch,
            "gemSet",
            &json!({"uid":"gear","at":0,"gem":"gem_kim_1"}),
            0.,
        )
        .unwrap();
        let p = gear_path(&ch, "gear").unwrap();
        assert_eq!(item_at(&ch, &p)["sock"], json!(["gem_kim_1"]));
        inventory_action(
            &state,
            &mut ch,
            "gemTake",
            &json!({"uid":"gear","at":0}),
            0.,
        )
        .unwrap();
        assert_eq!(ch["linhThach"], 9210);
        assert!(ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .any(|v| v["id"] == "gem_kim_1" && v["bound"] == true));
        assert!(inventory_action(&state, &mut ch, "enhance", &json!({"uid":"gear"}), 1.).is_err());
        assert!(inventory_action(
            &state,
            &mut ch,
            "gemSet",
            &json!({"uid":"gear","at":2,"gem":"gem_kim_1"}),
            0.
        )
        .is_err());
    }

    #[test]
    fn enhancement_target_batches_charge_every_attempt() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"linhThach":10000,"inventory":[{"id":"cuongHoaThach","qty":20},{"id":"wp_thaiHu_1","uid":"gear"}],"equipment":{}});
        inventory_action(
            &state,
            &mut ch,
            "enhance",
            &json!({"uid":"gear","to":7}),
            1.,
        )
        .unwrap();
        assert_eq!(item_at(&ch, &gear_path(&ch, "gear").unwrap())["plus"], 7);
        assert_eq!(ch["linhThach"], 7200);
        assert_eq!(ch["inventory"][0]["qty"], 8);
    }

    #[test]
    fn equipment_stats_use_public_quality_enhancement_stars_and_socket_mods() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":0,"layer":1,"sect":"thaiHu","attrs":{},"tuLuyen":{},"equipment":{"weapon":{"id":"wp_thaiHu_1","q":0,"plus":5,"star":10,"rf":999,"sock":["gem_kim_1"],"aff":[["maxMp",5]]}}});
        let mods = equipment_modifiers(&state, &ch);
        assert_eq!(mods["patk"], 17.);
        assert_eq!(mods["crit"], 0.002);
        assert_eq!(mods["critDmg"], 0.003);
        assert_eq!(mods["maxMp"], 5.);
        state.recalculate_character_stats(&mut ch);
        let stats = ch["stats"].clone();
        ch["equipment"]["weapon"]["rf"] = json!(0);
        state.recalculate_character_stats(&mut ch);
        assert_eq!(ch["stats"], stats);
        ch["equipment"]["weapon"]["star"] = json!(11);
        assert_eq!(equipment_modifiers(&state, &ch)["patk"], 18.);
    }

    #[tokio::test]
    async fn full_bags_and_missing_materials_roll_back_currency_and_items() {
        let state = crate::state::test_support::state();
        let mut inventory: Vec<Value> = (0..64)
            .map(|n| json!({"id":"wp_thaiHu_1","uid":format!("g{n}")}))
            .collect();
        inventory[0]["sock"] = json!(["gem_kim_1"]);
        let original = json!({"linhThach":1000,"inventory":inventory,"equipment":{}});
        state
            .db
            .write()
            .await
            .characters
            .insert(1, original.clone());
        let result = state
            .mutate_persisted(|db| {
                inventory_action(
                    &state,
                    db.characters.get_mut(&1).unwrap(),
                    "gemTake",
                    &json!({"uid":"g0","at":0}),
                    0.,
                )
            })
            .await;
        assert!(result.is_err());
        assert_eq!(state.db.read().await.characters[&1], original);
        let mut ch = json!({"inventory":[{"id":"hoiKhiDan","qty":999,"uid":"full"},{"id":"hoiKhiDan","qty":1,"uid":"bound","bound":true}]});
        insert_owned_item(&state, &mut ch, json!({"id":"hoiKhiDan","qty":1})).unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 3);
        assert_eq!(ch["inventory"][1]["qty"], 1);
    }
    #[test]
    fn missing_duplicate_excess_and_locked_sales_never_mint_money() {
        let state = crate::state::test_support::state();
        let original = json!({"linhThach": 10, "inventory": [{"id":"hoiKhiDan","uid":"a","qty":3},{"id":"hoiKhiDan","uid":"b","qty":2,"locked":true}]});
        for (data, many) in [
            (json!({"uid":"missing","qty":1000}), false),
            (json!({"uid":"a","qty":4}), false),
            (json!({"uid":"a","qty":i64::MAX}), false),
            (json!({"uids":["a","a"]}), true),
            (json!({"uid":"b"}), false),
            (json!({"uids":["a","missing"]}), true),
        ] {
            let mut ch = original.clone();
            assert!(remove_owned_items(&state, &mut ch, &data, many, true).is_err());
            assert_eq!(ch, original);
        }
        let mut ch = original;
        remove_owned_items(&state, &mut ch, &json!({"uid":"a","qty":2}), false, true).unwrap();
        assert_eq!(ch["linhThach"], 14);
        assert_eq!(ch["inventory"][0]["qty"], 1);
    }

    #[test]
    fn gear_resale_uses_catalog_quality_multiplier_and_floors_after_multiplication() {
        let state = crate::state::test_support::state();
        let def = &state.items_catalog["wp_thaiHu_1"];
        assert_eq!(def["price"], 60);
        for (quality, expected) in [(1, 16), (5, 25)] {
            let mut ch = json!({
                "linhThach": 0,
                "inventory": [{"id":"wp_thaiHu_1","uid":"gear","qty":1,"q":quality}]
            });
            remove_owned_items(&state, &mut ch, &json!({"uid":"gear"}), false, true).unwrap();
            assert_eq!(ch["linhThach"], expected);
            assert!(ch["inventory"].as_array().unwrap().is_empty());
        }
    }
}

#[cfg(test)]
mod preset_empty_regression {
    use super::*;
    use serde_json::json;

    #[test]
    fn saving_empty_equipment_then_wearing_preset_rejects_without_any_mutation() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":0,"layer":9,"inventory":[],
            "equipment":{},"gearSets":[],"money":12345,"derived":{"sentinel":7}});
        save_gear_set(&mut ch, &json!({"i":0})).unwrap();
        let before = ch.clone();
        assert!(inventory_action(&state, &mut ch, "gearUse", &json!({"i":0}), 0.).is_err());
        assert_eq!(
            ch, before,
            "An empty saved preset must not change gear, stats, money, or presets"
        );
    }
}

#[cfg(test)]
mod salvage_handler_regressions {
    use super::*;

    fn character() -> Value {
        json!({"realm":7,"layer":1,"sect":"thaiHu","inventory":[
            {"id":"hopThienKhi","uid":"box-a","qty":1,"bound":false},
            {"id":"wp_thaiHu_1","uid":"gear-a","qty":1,"q":2,"plus":0,"star":0,"tg":0}],
            "equipment":{},"wallet":{"ngoc":0,"khoa":0},"linhThach":123,
            "gearSets":[{}]})
    }

    #[tokio::test]
    async fn both_salvage_routes_persist_and_storage_failure_preserves_all_accounts() {
        for (msg, mut data, uid) in [
            ("boxSalvage", json!({"id":"hopThienKhi","n":1}), "box-a"),
            ("salvage", json!({"uids":["gear-a"]}), "gear-a"),
        ] {
            let state = crate::state::test_support::state();
            let mut before = character();
            if msg == "salvage" {
                let npc = state.maps["lacPhong"]["npcs"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .find(|npc| npc["id"] == "luuThietThu")
                    .unwrap();
                before["map"] = json!("lacPhong");
                before["x"] = npc["x"].clone();
                before["y"] = npc["y"].clone();
                data["npc"] = json!("luuThietThu");
            }
            state.db.write().await.characters.insert(1, before.clone());
            state
                .db
                .write()
                .await
                .characters
                .insert(2, json!({"sentinel":"other-account","inventory":[]}));
            let other = state.db.read().await.characters[&2].clone();
            let (tx, mut rx) = mpsc::unbounded_channel();
            assert!(handle_inventory_smith_message(&state, 1, &tx, msg, &data).await);
            let saved = state.db.read().await.characters[&1].clone();
            assert!(
                saved["inventory"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .all(|v| v["uid"] != uid),
                "{msg} must consume the owned source via the live handler; received {saved}"
            );
            assert_eq!(state.db.read().await.characters[&2], other);
            let path = state.data_dir.join("runtime_db.json");
            let bytes = tokio::fs::read(&path).await.unwrap();
            let disk: Value = serde_json::from_slice(&bytes).unwrap();
            assert_eq!(
                disk["characters"]["1"],
                serde_json::from_slice::<Value>(&serde_json::to_vec(&saved).unwrap()).unwrap()
            );
            assert_eq!(disk["characters"]["2"], other);
            while rx.try_recv().is_ok() {}
            state.db.write().await.characters.insert(1, before.clone());
            tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
                .await
                .unwrap();
            assert!(handle_inventory_smith_message(&state, 1, &tx, msg, &data).await);
            assert_eq!(state.db.read().await.characters[&1], before);
            assert_eq!(state.db.read().await.characters[&2], other);
            assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
            let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(error["type"], "toast");
            assert_eq!(error["data"]["kind"], "error");
            assert!(rx.try_recv().is_err());
        }
    }

    #[tokio::test]
    async fn salvage_handler_rejects_wrong_or_remote_smith_before_any_payment_or_save() {
        for case in ["missing", "shop", "remote", "wrong-map"] {
            let state = crate::state::test_support::state();
            let mut ch = character();
            let npc = state.maps["lacPhong"]["npcs"]
                .as_array()
                .unwrap()
                .iter()
                .find(|npc| npc["id"] == "luuThietThu")
                .unwrap();
            ch["map"] = json!("lacPhong");
            ch["x"] = npc["x"].clone();
            ch["y"] = npc["y"].clone();
            let mut data = json!({"uids":["gear-a"],"npc":"luuThietThu"});
            match case {
                "missing" => {
                    data.as_object_mut().unwrap().remove("npc");
                }
                "shop" => data["npc"] = json!("vuongPhu"),
                "remote" => {
                    ch["x"] = json!(0);
                    ch["y"] = json!(0);
                }
                "wrong-map" => ch["map"] = json!("vanKhe"),
                _ => unreachable!(),
            }
            state.db.write().await.characters.insert(1, ch.clone());
            state.mutate_persisted(|_| Ok(())).await.unwrap();
            let path = state.data_dir.join("runtime_db.json");
            let bytes = tokio::fs::read(&path).await.unwrap();
            let (tx, mut rx) = mpsc::unbounded_channel();
            assert!(handle_inventory_smith_message(&state, 1, &tx, "salvage", &data).await);
            assert_eq!(state.db.read().await.characters[&1], ch, "{case}");
            assert_eq!(tokio::fs::read(path).await.unwrap(), bytes, "{case}");
            let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(error["type"], "toast");
            assert!(rx.try_recv().is_err());
        }
    }

    #[tokio::test]
    async fn empty_saved_preset_rejection_preserves_disk_memory_and_other_accounts() {
        let state = crate::state::test_support::state();
        let original = json!({"realm":1,"layer":1,"sect":"thaiHu","equipment":{},
            "inventory":[],"gearSets":[],"stats":{"sentinel":88},"wallet":{"ngoc":7}});
        state.db.write().await.characters.insert(1, original);
        state
            .db
            .write()
            .await
            .characters
            .insert(2, json!({"sentinel":"other-account"}));
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearSave", &json!({"i":0})).await);
        let before = state.db.read().await.characters[&1].clone();
        assert_eq!(before["gearSets"][0], json!({}));
        let other = state.db.read().await.characters[&2].clone();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        while rx.try_recv().is_ok() {}
        assert!(handle_inventory_smith_message(&state, 1, &tx, "gearUse", &json!({"i":0})).await);
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(state.db.read().await.characters[&2], other);
        assert_eq!(tokio::fs::read(path).await.unwrap(), bytes);
        let error: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(error["type"], "toast");
        assert_eq!(error["data"]["kind"], "error");
        assert!(rx.try_recv().is_err());
    }
}
