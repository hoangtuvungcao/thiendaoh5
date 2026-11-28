//! Public set/unique and limited rows, connected by an explicit local policy.
//! Each rank-owned roll independently checks the set, then unique rows in
//! catalog order. Pity counts eligible kills per boss/base unique and
//! survives schedules, sect changes, restart and normal-reward daily resets.
use super::{gear, Contributor};
use crate::state::AppState;
use crate::systems::item_buffs::RewardBonuses;
use anyhow::{ensure, Context, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{BTreeMap, BTreeSet};

#[derive(Default, Debug, Clone, Serialize, Deserialize)]
pub(super) struct Ledger {
    #[serde(default)]
    pub(super) pity: BTreeMap<String, u64>,
}

pub(super) fn roll(random: &mut impl FnMut() -> f64) -> Result<f64> {
    let n = random();
    ensure!(
        n.is_finite() && (0.0..1.0).contains(&n),
        "Kết quả rơi đồ không hợp lệ."
    );
    Ok(n)
}

fn chance(row: &Value) -> Result<f64> {
    row["chance"]
        .as_f64()
        .filter(|n| n.is_finite() && (0.0..=1.0).contains(n))
        .context("Tỉ lệ rơi đồ không hợp lệ.")
}

/// Public maps.in and farm._. World bosses always use maps.ln(..., true)=1.
pub(super) fn level_factor(level: i64) -> f64 {
    let level = level.max(0) as f64;
    let table = [
        (1., 1.2),
        (8., 3.),
        (13., 6.),
        (22., 7.),
        (31., 6.9),
        (40., 4.6),
        (49., 3.07),
        (58., 1.94),
        (67., 1.48),
        (76., 1.33),
        (85., 1.02),
        (94., 0.67),
    ];
    let mut scale = table[table.len() - 1].1;
    if level <= table[0].0 {
        scale = table[0].1;
    } else {
        for pair in table.windows(2) {
            if level <= pair[1].0 {
                scale = pair[0].1
                    + (pair[1].1 - pair[0].1) * (level - pair[0].0) / (pair[1].0 - pair[0].0);
                break;
            }
        }
    }
    let growth =
        (1. + 2. * ((level - 9.) / 18.).clamp(0., 1.)) * 1.05_f64.powf((level - 27.).max(0.));
    let base =
        ((52. + 33. * level) * growth * (scale * if level >= 45. { 4. } else { 1. })).round();
    (9000. / base).min(1.)
}

pub(super) fn set_pool(state: &AppState, set: &str, sect: &str) -> Vec<String> {
    let mut ids: Vec<_> = state
        .items_catalog
        .iter()
        .filter_map(|(id, def)| {
            (def["kind"] == "gear"
                && def["set"] == set
                && (def["sect"].is_null() || def["sect"] == sect))
                .then(|| id.clone())
        })
        .collect();
    // The catalog map is unordered. This is a stable uniform local caller,
    // independent of process hash seeds or the current client character.
    ids.sort();
    ids
}

pub(super) fn unique_id(state: &AppState, base: &str, sect: &str) -> Result<String> {
    let sect_id = format!("{base}_{sect}");
    let id =
        if state.items_catalog.get(&sect_id).is_some_and(|def| {
            def["unique"] == true && def["kind"] == "gear" && def["sect"] == sect
        }) {
            sect_id
        } else {
            base.to_owned()
        };
    ensure!(
        state.items_catalog.get(&id).is_some_and(|def| {
            def["unique"] == true
                && def["kind"] == "gear"
                && (def["sect"].is_null() || def["sect"] == sect)
        }),
        "Thiếu trang bị độc nhất theo môn phái."
    );
    Ok(id)
}

fn gear_roll_once(
    state: &AppState,
    boss: &Value,
    member: &Contributor,
    ledger: &mut Ledger,
    guarantee: bool,
    bonuses: RewardBonuses,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    let mut items = Vec::new();
    let factor = level_factor(
        boss["level"]
            .as_i64()
            .context("Cấp Yêu Vương không hợp lệ.")?,
    );
    let bonus = boss["gear"]["rarityBonus"].as_f64().unwrap_or(0.);
    if let Some(set) = boss["loot"].get("set").filter(|set| set.is_object()) {
        let id = set["id"].as_str().context("Bộ trang bị không hợp lệ.")?;
        let pool = set_pool(state, id, &member.sect);
        ensure!(!pool.is_empty(), "Thiếu bộ trang bị theo môn phái.");
        if roll(random)? < bonuses.gear_drop_chance(chance(set)? * factor) {
            let id = &pool[(roll(random)? * pool.len() as f64).floor() as usize];
            let mut item = gear::generate(state, id, bonus, random)?;
            item["bound"] = json!(false);
            items.push(item);
        }
    }
    for row in boss["loot"]["uniques"].as_array().into_iter().flatten() {
        let base = row["id"]
            .as_str()
            .context("Trang bị độc nhất không hợp lệ.")?;
        let id = unique_id(state, base, &member.sect)?;
        let limit = row["pity"]
            .as_u64()
            .filter(|n| *n > 0)
            .context("Bảo hiểm trang bị không hợp lệ.")?;
        let limit = (limit as f64 / factor).round().max(1.) as u64;
        let boss_id = boss["id"].as_str().context("Yêu Vương không hợp lệ.")?;
        let key = format!("{boss_id}:{base}");
        let next = ledger
            .pity
            .get(&key)
            .copied()
            .unwrap_or(0)
            .saturating_add(1);
        // Consume the chance draw even on a guaranteed attempt. This keeps
        // a stable documented RNG order; only actual success resets pity.
        let won = roll(random)? < bonuses.gear_drop_chance(chance(row)? * factor)
            || (guarantee && next >= limit);
        if won {
            let mut item = gear::generate(state, &id, bonus, random)?;
            item["bound"] = json!(false);
            items.push(item);
            ledger.pity.insert(key, 0);
        } else {
            ledger.pity.insert(key, next);
        }
    }
    Ok(items)
}

/// Rank gives independent chance rolls, but the public pity UI counts kills.
/// A complete eligible kill increments once only when every own-roll missed;
/// any success resets that unique. At the threshold, the first roll guarantees
/// it and the remaining rolls retain their ordinary independent chances.
pub(super) fn gear_rolls(
    state: &AppState,
    boss: &Value,
    member: &Contributor,
    ledger: &mut Ledger,
    count: usize,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    gear_rolls_with_bonuses(
        state,
        boss,
        member,
        ledger,
        count,
        RewardBonuses::default(),
        random,
    )
}

/// Reward buffs alter only chance checks. Pity thresholds, kill accounting,
/// rank-owned roll counts and the number/order of RNG draws remain unchanged.
#[allow(clippy::too_many_arguments)]
pub(super) fn gear_rolls_with_bonuses(
    state: &AppState,
    boss: &Value,
    member: &Contributor,
    ledger: &mut Ledger,
    count: usize,
    bonuses: RewardBonuses,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    ensure!(
        (1..=3).contains(&count),
        "Số lượt rơi trang bị không hợp lệ."
    );
    let boss_id = boss["id"].as_str().context("Yêu Vương không hợp lệ.")?;
    let keys: Vec<_> = boss["loot"]["uniques"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|row| {
            row["id"]
                .as_str()
                .map(|base| format!("{boss_id}:{base}"))
                .context("Trang bị độc nhất không hợp lệ.")
        })
        .collect::<Result<_>>()?;
    let previous = ledger.clone();
    let mut won = BTreeSet::new();
    let mut items = Vec::new();
    for index in 0..count {
        let mut trial = previous.clone();
        items.extend(gear_roll_once(
            state,
            boss,
            member,
            &mut trial,
            index == 0,
            bonuses,
            random,
        )?);
        for key in &keys {
            if trial.pity.get(key) == Some(&0) {
                won.insert(key.clone());
            }
        }
    }
    for key in keys {
        let next = if won.contains(&key) {
            0
        } else {
            previous
                .pity
                .get(&key)
                .copied()
                .unwrap_or(0)
                .saturating_add(1)
        };
        ledger.pity.insert(key, next);
    }
    Ok(items)
}

/// Existing shipped boss UI reads character.pity[baseUniqueID]. This is a
/// server-written projection; the durable book remains the authoritative key.
pub(super) fn project_pity(ch: &mut Value, boss: &Value, ledger: &Ledger) -> Result<()> {
    ensure!(
        ch["pity"].is_null() || ch["pity"].is_object(),
        "Sổ bảo hiểm không hợp lệ."
    );
    if ch["pity"].is_null() {
        ch["pity"] = json!({});
    }
    let boss_id = boss["id"].as_str().context("Yêu Vương không hợp lệ.")?;
    for row in boss["loot"]["uniques"].as_array().into_iter().flatten() {
        let base = row["id"]
            .as_str()
            .context("Trang bị độc nhất không hợp lệ.")?;
        ch["pity"][base] = json!(ledger
            .pity
            .get(&format!("{boss_id}:{base}"))
            .copied()
            .unwrap_or(0));
    }
    Ok(())
}

#[cfg(test)]
pub(super) fn gear_roll(
    state: &AppState,
    boss: &Value,
    member: &Contributor,
    ledger: &mut Ledger,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    gear_rolls(state, boss, member, ledger, 1, random)
}

/// Public rare rows keep their displayed raw probabilities. The shipped
/// cappedWorld message and maps.D prescribe half chance after normal quota.
/// No unsupported daily success ceiling is added to these catalog rows.
pub(super) fn limited_roll(
    state: &AppState,
    boss: &Value,
    capped: bool,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    limited_roll_with_bonuses(state, boss, capped, RewardBonuses::default(), false, random)
}

/// Keep the limited-row quota factor independent of consumable chance buffs.
/// A bonus never adds a roll or bypasses the half-rate capped contract.
pub(super) fn limited_roll_with_bonuses(
    state: &AppState,
    boss: &Value,
    capped: bool,
    bonuses: RewardBonuses,
    eligible_instance: bool,
    random: &mut impl FnMut() -> f64,
) -> Result<Vec<Value>> {
    let mut items = Vec::new();
    for row in boss["drops"].as_array().into_iter().flatten() {
        if row["rare"] != true || row["quest"] == true {
            continue;
        }
        let id = row["item"]
            .as_str()
            .context("Vật phẩm giới hạn không hợp lệ.")?;
        ensure!(
            state.items_catalog.contains_key(id),
            "Thiếu vật phẩm giới hạn."
        );
        let adjusted = bonuses.nongear_drop_chance(
            chance(row)? * if capped { 0.5 } else { 1. },
            eligible_instance,
        );
        if roll(random)? < adjusted {
            let low = row["qty"][0].as_i64().unwrap_or(1);
            let high = row["qty"][1].as_i64().unwrap_or(low);
            ensure!(
                low > 0 && high >= low && high <= 1_000_000,
                "Số lượng rơi đồ không hợp lệ."
            );
            let qty = low + (roll(random)? * (high - low + 1) as f64).floor() as i64;
            items.push(json!({"id":id,"qty":qty,"bound":false}));
        }
    }
    Ok(items)
}

#[cfg(test)]
#[path = "world_boss_loot_tests.rs"]
mod tests;

#[cfg(test)]
#[path = "world_boss_loot_source_tests.rs"]
mod source_tests;
