//! Timed combat effects backed by the public effects catalog.
use crate::state::AppState;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CombatEffect {
    pub id: String,
    pub until: i64,
    pub stacks: i64,
    #[serde(default)]
    pub shield: f64,
    #[serde(default)]
    pub next_tick: i64,
    /// The catalog's per-tick `power` and the attack basis captured when each
    /// DOT stack was applied. Public tooltip/catalog evidence establishes this
    /// basis and `dotPct` scaling, but not target mitigation or critical rules.
    #[serde(default)]
    pub dot_sources: Vec<DotSource>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct DotSource {
    pub account_id: u64,
    pub name: String,
    pub attack: f64,
    pub dot_pct: f64,
    pub power: f64,
    /// Number of stacks in this contribution (normally one per cast stack).
    pub stacks: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct DotTick {
    pub effect_id: String,
    pub source_account_id: u64,
    pub source_name: String,
    pub damage: i64,
}

#[derive(Debug, Clone, Default)]
pub struct TickOutcome {
    pub changed: bool,
    pub dots: Vec<DotTick>,
}

pub type Effects = HashMap<String, CombatEffect>;

pub fn serialize(effects: &Effects, now: i64) -> Value {
    Value::Object(
        effects
            .iter()
            .filter(|(_, e)| e.until > now)
            .map(|(id, e)| {
                (
                    id.clone(),
                    json!({
                        "id": id,
                        "until": e.until,
                        "ends": e.until,
                        "stacks": e.stacks,
                        "shield": e.shield,
                        "nextTick": e.next_tick,
                        "dotSources": e.dot_sources
                    }),
                )
            })
            .collect(),
    )
}

pub fn restore(state: &AppState, saved: &Value, now: i64) -> Effects {
    let values: Vec<&Value> = if let Some(a) = saved.as_array() {
        a.iter().collect()
    } else if let Some(m) = saved.as_object() {
        m.values().collect()
    } else {
        Vec::new()
    };
    values
        .into_iter()
        .filter_map(|v| {
            let id = v["id"].as_str()?;
            let def = state.mechanics_raw["effects"].get(id)?;
            let until = v["until"].as_i64().or_else(|| v["ends"].as_i64())?;
            if until <= now {
                return None;
            }
            let stacks = v["stacks"]
                .as_i64()
                .unwrap_or(1)
                .clamp(1, def["maxStacks"].as_i64().unwrap_or(1).max(1));
            let interval = def["tickMs"].as_i64().unwrap_or(1000).max(80);
            Some((
                id.to_string(),
                CombatEffect {
                    id: id.into(),
                    until,
                    stacks,
                    shield: v["shield"]
                        .as_f64()
                        .filter(|x| x.is_finite())
                        .unwrap_or(0.0)
                        .max(0.0),
                    // Keep the phase across travel/reconnect. An overdue saved
                    // effect receives one live tick, never an offline backlog.
                    next_tick: v["nextTick"]
                        .as_i64()
                        .unwrap_or_else(|| now.saturating_add(interval))
                        .clamp(now, now.saturating_add(interval)),
                    dot_sources: restore_dot_sources(&v["dotSources"], stacks),
                },
            ))
        })
        .collect()
}

/// Public maps.js wt: soft caps at 10, or 5 for ultimate skills.
pub fn level_factor(skill: &Value, level: i64, step: f64, divisor: f64) -> f64 {
    let soft = if skill["type"].as_str() == Some("ultimate") {
        5
    } else {
        10
    };
    let level = level.max(1);
    1.0 + step * (level.min(soft) - 1) as f64 + step / divisor * (level - soft).max(0) as f64
}

/// Water domains can slow cooldown recovery below the ordinary base rate.
/// Keep both reduction and slowdown bounded even with an edited catalog.
pub(crate) fn cooldown_multiplier(base: f64, timed: f64) -> f64 {
    let finite = |n: f64| if n.is_finite() { n } else { 0.0 };
    1.0 - (finite(base) + finite(timed)).clamp(-0.5, 0.9)
}

pub fn apply(
    state: &AppState,
    effects: &mut Effects,
    spec: &Value,
    level: i64,
    source_max_hp: i64,
    now: i64,
) -> bool {
    apply_from(state, effects, spec, level, source_max_hp, now, None)
}

pub fn apply_from(
    state: &AppState,
    effects: &mut Effects,
    spec: &Value,
    level: i64,
    source_max_hp: i64,
    now: i64,
    dot_source: Option<DotSource>,
) -> bool {
    let Some(id) = spec["id"].as_str() else {
        return false;
    };
    let Some(def) = state.mechanics_raw["effects"].get(id) else {
        return false;
    };
    let duration = spec["durationMs"].as_i64().unwrap_or(0);
    if duration <= 0 {
        return false;
    }
    let active = json!({"type":"active"});
    let duration = if def["kind"].as_str() == Some("buff")
        && !def["extend"].as_bool().unwrap_or(false)
        && spec["to"].as_str() != Some("target")
    {
        (duration as f64 * level_factor(&active, level, 0.04, 3.0)).round() as i64
    } else {
        duration
    };
    let old = effects.get(id).filter(|e| e.until > now);
    let max_stacks = def["maxStacks"].as_i64().unwrap_or(1).max(1);
    let added_stacks = spec["stacks"].as_i64().unwrap_or(1).clamp(1, max_stacks);
    let strongest = def["strongest"] == true;
    if strongest && old.is_some_and(|effect| effect.stacks > added_stacks) {
        return false;
    }
    let stacks = if strongest {
        added_stacks
    } else {
        old.map(|e| e.stacks)
            .unwrap_or(0)
            .saturating_add(added_stacks)
            .min(max_stacks)
    };
    let mut dot_sources = if strongest {
        Vec::new()
    } else {
        old.map(|e| e.dot_sources.clone()).unwrap_or_default()
    };
    if def["dot"].as_bool().unwrap_or(false) {
        if let (Some(mut source), Some(power)) = (
            dot_source,
            spec["power"].as_f64().filter(|n| n.is_finite() && *n > 0.0),
        ) {
            if !source.attack.is_finite() || source.attack < 0.0 || !source.dot_pct.is_finite() {
                return false;
            }
            source.power = power;
            source.stacks = added_stacks.min(max_stacks);
            dot_sources.push(source);
            trim_dot_sources(&mut dot_sources, stacks);
        }
    }
    let shield = source_max_hp.max(1) as f64
        * spec["shieldPct"].as_f64().unwrap_or(0.0).max(0.0)
        * level_factor(&active, level, 0.08, 12.0);
    let until = if def["extend"].as_bool().unwrap_or(false) {
        old.map(|e| e.until).unwrap_or(now).saturating_add(duration)
    } else if strongest && old.is_some_and(|effect| effect.stacks == stacks) {
        old.unwrap().until.max(now.saturating_add(duration))
    } else {
        now.saturating_add(duration)
    };
    effects.insert(
        id.into(),
        CombatEffect {
            id: id.into(),
            until,
            stacks,
            shield: shield.max(old.map(|e| e.shield).unwrap_or(0.0)),
            // Refresh duration and add stacks without postponing a pending
            // periodic tick. Repeated attacks must not suppress their own DOT.
            next_tick: old.map(|e| e.next_tick).unwrap_or_else(|| {
                now.saturating_add(def["tickMs"].as_i64().unwrap_or(1000).max(80))
            }),
            dot_sources,
        },
    );
    true
}

fn restore_dot_sources(saved: &Value, max_stacks: i64) -> Vec<DotSource> {
    let mut sources: Vec<DotSource> = saved
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|value| {
            let attack = value["attack"]
                .as_f64()
                .filter(|n| n.is_finite() && *n >= 0.0)?;
            let dot_pct = value["dotPct"].as_f64().filter(|n| n.is_finite())?;
            let power = value["power"]
                .as_f64()
                .filter(|n| n.is_finite() && *n > 0.0)?;
            let account_id = value["accountId"].as_u64()?;
            let stacks = value["stacks"].as_i64().unwrap_or(1).max(1);
            Some(DotSource {
                account_id,
                name: value["name"].as_str().unwrap_or("Đạo Hữu").to_owned(),
                attack,
                dot_pct,
                power,
                stacks,
            })
        })
        .collect();
    trim_dot_sources(&mut sources, max_stacks.max(1));
    sources
}

fn trim_dot_sources(sources: &mut Vec<DotSource>, max_stacks: i64) {
    let total = sources.iter().fold(0_i64, |sum, source| {
        sum.saturating_add(source.stacks.max(0))
    });
    let mut excess = total.saturating_sub(max_stacks);
    while excess > 0 && !sources.is_empty() {
        let remove = excess.min(sources[0].stacks);
        sources[0].stacks -= remove;
        excess -= remove;
        if sources[0].stacks <= 0 {
            sources.remove(0);
        }
    }
}

pub fn modifier(state: &AppState, effects: &Effects, key: &str, now: i64) -> f64 {
    effects
        .values()
        .filter(|e| e.until > now)
        .map(|e| {
            let def = &state.mechanics_raw["effects"][&e.id];
            def["mods"][key].as_f64().unwrap_or(0.0)
                * if def["perStack"].as_bool().unwrap_or(false) {
                    e.stacks as f64
                } else {
                    1.0
                }
        })
        .sum()
}

pub fn effective_max_hp(state: &AppState, base_max_hp: i64, effects: &Effects, now: i64) -> i64 {
    ((base_max_hp.max(1) as f64 * (1.0 + modifier(state, effects, "maxHpPct", now)).max(0.0))
        .round())
    .clamp(1.0, i64::MAX as f64) as i64
}

pub fn flag(state: &AppState, effects: &Effects, key: &str, now: i64) -> bool {
    effects.values().any(|e| {
        e.until > now
            && state.mechanics_raw["effects"][&e.id][key]
                .as_bool()
                .unwrap_or(false)
    })
}

/// Public biNgan-D4bBVn_X.js `C(level, hpRatio)`: ownership belongs to
/// the healer; each learned level adds 1% to direct healing.
pub fn sinh_sinh_level(character: &Value) -> i64 {
    if character["sect"] == "biNgan" {
        character["skills"]["bn_sinhSinh"]
            .as_i64()
            .unwrap_or(0)
            .max(0)
    } else {
        0
    }
}

pub fn direct_heal_passive_multiplier(learned_level: i64, hp: i64, max_hp: i64) -> f64 {
    if learned_level <= 0 || hp <= 0 || max_hp <= 0 {
        return 1.0;
    }
    (1.0 + 0.01 * learned_level as f64) * low_health_direct_heal_multiplier(true, hp, max_hp)
}

/// The public passive specifies a fixed extra quarter for direct healing
/// below 35% HP. Use the recipient's health before healing and an exact
/// integer comparison; this multiplier is not a periodic-healing modifier.
pub fn low_health_direct_heal_multiplier(learned: bool, hp: i64, max_hp: i64) -> f64 {
    if learned && hp > 0 && max_hp > 0 && i128::from(hp) * 100 < i128::from(max_hp) * 35 {
        1.25
    } else {
        1.0
    }
}

/// Public activityDrops-CeZsDP6W.js `_r` and activityDrops-C4mlCtgz.js `lr`:
/// mitigation is defense / (defense + 60 + 12 * attacker's level).
pub fn defense_multiplier(defense: f64, attacker_level: i64, penetration: f64) -> f64 {
    let defense = if defense.is_finite() {
        defense.max(0.0)
    } else {
        0.0
    };
    let penetration = if penetration.is_finite() {
        penetration.clamp(0.0, 1.0)
    } else {
        0.0
    };
    let basis = 60.0 + 12.0 * attacker_level.max(0) as f64;
    basis / (basis + defense * (1.0 - penetration))
}

/// Accuracy subtracts directly from the target's dodge chance.
pub fn dodge_chance(dodge: f64, hit: f64) -> f64 {
    if !dodge.is_finite() || !hit.is_finite() {
        return 0.0;
    }
    (dodge - hit).clamp(0.0, 1.0)
}

/// Public nguyenThan-I1gVz1J1.js `Me` caps actual critical chance at 75%.
pub fn critical_chance(crit: f64, crit_res: f64) -> f64 {
    if !crit.is_finite() || !crit_res.is_finite() {
        return 0.0;
    }
    (crit - crit_res).clamp(0.0, 0.75)
}

/// Resistance reduces only the additional critical damage, per public `Ne`.
pub fn critical_multiplier(crit_dmg: f64, crit_dmg_res: f64) -> f64 {
    1.0 + (crit_dmg.max(1.0) - 1.0) * (1.0 - crit_dmg_res.clamp(0.0, 1.0))
}

/// Public stat tooltip: reflect returns a fraction of HP actually lost, caps
/// at 50%, and never triggers from damage over time.
pub fn reflected_damage(hp_lost: i64, reflect: f64, is_dot: bool) -> i64 {
    if is_dot || hp_lost <= 0 || !reflect.is_finite() {
        return 0;
    }
    (hp_lost as f64 * reflect.clamp(0.0, 0.5)).round() as i64
}

/// Public nguyenThan-I1gVz1J1.js `Ie` / `Fe`: effect hit increases
/// application chance and duration; effect resistance reduces both. Control
/// retains at least 40% of its original target-side duration.
pub fn scale_debuff_spec(state: &AppState, spec: &Value, eff_hit: f64, eff_res: f64) -> Value {
    let mut scaled = spec.clone();
    let Some(id) = spec["id"].as_str() else {
        return scaled;
    };
    let def = &state.mechanics_raw["effects"][id];
    if def["kind"].as_str() != Some("debuff") {
        return scaled;
    }
    let eff_hit = if eff_hit.is_finite() {
        eff_hit.max(0.0)
    } else {
        0.0
    };
    let resistance = if eff_res.is_finite() {
        eff_res.clamp(0.0, 1.0)
    } else {
        0.0
    };
    let chance = spec["chance"].as_f64().unwrap_or(1.0);
    scaled["chance"] = json!((chance * (1.0 + eff_hit) * (1.0 - resistance)).clamp(0.0, 1.0));
    if let Some(duration) = spec["durationMs"].as_i64() {
        let controlled = ["stun", "root", "silence"]
            .iter()
            .any(|key| def[key].as_bool().unwrap_or(false));
        let target_mult = if controlled {
            (1.0 - resistance).max(0.4)
        } else {
            1.0 - resistance
        };
        scaled["durationMs"] =
            json!((duration.max(0) as f64 * (1.0 + eff_hit / 2.0) * target_mult).round() as i64);
    }
    scaled
}

pub fn outgoing_damage(state: &AppState, effects: &Effects, damage: i64, now: i64) -> i64 {
    let mult = (1.0 + modifier(state, effects, "dmgPct", now)).max(0.1);
    (damage.max(0) as f64 * mult).round() as i64
}

pub fn absorb(state: &AppState, effects: &mut Effects, damage: i64, now: i64) -> i64 {
    absorb_with_base(state, effects, damage, 0.0, now)
}

/// Permanent character modifiers and temporary effects share one additive
/// damage-taken total; shields consume the resulting damage only once.
pub fn absorb_with_base(
    state: &AppState,
    effects: &mut Effects,
    damage: i64,
    base_damage_taken_pct: f64,
    now: i64,
) -> i64 {
    let mult =
        (1.0 + base_damage_taken_pct + modifier(state, effects, "dmgTakenPct", now)).max(0.1);
    let mut remaining = (damage.max(0) as f64 * mult).round();
    // A stable order makes overlapping shield consumption deterministic.
    let mut ids: Vec<_> = effects.keys().cloned().collect();
    ids.sort();
    for id in ids {
        let e = effects.get_mut(&id).unwrap();
        if e.until <= now || e.shield <= 0.0 {
            continue;
        }
        let absorbed = remaining.min(e.shield);
        e.shield -= absorbed;
        remaining -= absorbed;
        if e.shield <= 0.0
            && state.mechanics_raw["effects"][&id]["shield"]
                .as_bool()
                .unwrap_or(false)
        {
            effects.remove(&id);
        }
        if remaining <= 0.0 {
            break;
        }
    }
    remaining.max(0.0) as i64
}

/// Applies timed healing and catalogued DOT. DOT damage uses only the
/// documented attack basis, the effect spec's per-tick power, stack count,
/// and the source's `dotPct`; unknown crit/defense/element rules are omitted.
pub fn tick(
    state: &AppState,
    effects: &mut Effects,
    hp: &mut i64,
    max_hp: i64,
    now: i64,
) -> TickOutcome {
    tick_with_modifiers(state, effects, hp, max_hp, 0.0, 0.0, now)
}

pub fn tick_with_modifiers(
    state: &AppState,
    effects: &mut Effects,
    hp: &mut i64,
    max_hp: i64,
    base_heal_pct: f64,
    base_damage_taken_pct: f64,
    now: i64,
) -> TickOutcome {
    tick_with_damage_resolver(
        state,
        effects,
        hp,
        max_hp,
        base_heal_pct,
        now,
        |_, amount, effects, hp| {
            let dealt = absorb_with_base(state, effects, amount, base_damage_taken_pct, now)
                .min(*hp)
                .max(0);
            *hp -= dealt;
            Ok(dealt)
        },
    )
    .expect("ordinary timed damage cannot fail")
}

/// Resolve each due contribution through the caller's authoritative damage
/// rules. Event bosses may have a health floor, a damage budget or an expired
/// admission; applying ordinary HP loss first would bypass those rules.
pub fn tick_with_damage_resolver(
    state: &AppState,
    effects: &mut Effects,
    hp: &mut i64,
    max_hp: i64,
    base_heal_pct: f64,
    now: i64,
    mut resolve: impl FnMut(u64, i64, &mut Effects, &mut i64) -> anyhow::Result<i64>,
) -> anyhow::Result<TickOutcome> {
    let mut outcome = TickOutcome::default();
    effects.retain(|_, e| {
        let live = e.until > now;
        outcome.changed |= !live;
        live
    });
    if *hp <= 0 {
        outcome.changed |= !effects.is_empty();
        effects.clear();
        return Ok(outcome);
    }
    let heal_mod = (1.0 + base_heal_pct + modifier(state, effects, "healPct", now)).max(0.0);
    for e in effects.values_mut() {
        let def = &state.mechanics_raw["effects"][&e.id];
        let hot = def["hot"].as_f64().unwrap_or(0.0);
        if hot <= 0.0 || e.next_tick > now {
            continue;
        }
        let interval = def["tickMs"].as_i64().unwrap_or(1000).max(80);
        // No offline regeneration: at most one live tick after a reconnect.
        e.next_tick = now.saturating_add(interval);
        outcome.changed = true;
        let before = *hp;
        let stacks = if def["perStack"].as_bool().unwrap_or(false)
            || def["maxStacks"].as_i64().unwrap_or(1) > 1
        {
            e.stacks as f64
        } else {
            1.0
        };
        *hp = (*hp + (max_hp.max(1) as f64 * hot * heal_mod * stacks).round() as i64)
            .min(max_hp.max(1));
        outcome.changed |= *hp != before;
    }

    let mut ids: Vec<String> = effects.keys().cloned().collect();
    ids.sort();
    let mut due = Vec::new();
    for id in ids {
        let Some(effect) = effects.get_mut(&id) else {
            continue;
        };
        let def = &state.mechanics_raw["effects"][&id];
        if !def["dot"].as_bool().unwrap_or(false) || effect.next_tick > now {
            continue;
        }
        let interval = def["tickMs"].as_i64().unwrap_or(1000).max(80);
        effect.next_tick = now.saturating_add(interval);
        outcome.changed = true;
        for source in &effect.dot_sources {
            let raw = source.attack
                * source.power
                * (1.0 + source.dot_pct).max(0.0)
                * source.stacks.max(0) as f64;
            if raw.is_finite() && raw > 0.0 {
                due.push((id.clone(), source.account_id, source.name.clone(), raw));
            }
        }
    }
    // Stable ordering makes shield consumption and same-tick kill attribution
    // deterministic across HashMap iteration orders.
    due.sort_by(|a, b| a.0.cmp(&b.0).then(a.1.cmp(&b.1)).then(a.2.cmp(&b.2)));
    for (effect_id, account_id, source_name, raw) in due {
        let amount = raw.round().clamp(1.0, i64::MAX as f64) as i64;
        let dealt = resolve(account_id, amount, effects, hp)?.max(0);
        if dealt > 0 {
            outcome.dots.push(DotTick {
                effect_id,
                source_account_id: account_id,
                source_name,
                damage: dealt,
            });
        }
        if *hp <= 0 {
            *hp = 0;
            effects.clear();
            break;
        }
    }
    Ok(outcome)
}

pub fn cleanse(state: &AppState, effects: &mut Effects) {
    effects.retain(|id, _| state.mechanics_raw["effects"][id]["kind"].as_str() != Some("debuff"));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn water_domain_slows_cooldown_even_without_positive_base_reduction() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        apply(
            &state,
            &mut effects,
            &json!({"id":"dvThuy","to":"target","durationMs":1500,"stacks":5}),
            1,
            1000,
            1000,
        );
        let timed = modifier(&state, &effects, "cdr", 1100);
        assert!((cooldown_multiplier(0.0, timed) - 1.1).abs() < 1e-9);
        assert!((cooldown_multiplier(0.2, timed) - 0.9).abs() < 1e-9);
        assert_eq!(cooldown_multiplier(0.0, -10.0), 1.5);
        assert!((cooldown_multiplier(10.0, 0.0) - 0.1).abs() < 1e-9);
        assert_eq!(cooldown_multiplier(f64::NAN, f64::INFINITY), 1.0);
        assert_eq!(
            cooldown_multiplier(0.0, modifier(&state, &effects, "cdr", 2500)),
            1.0
        );
    }

    #[test]
    fn sinh_sinh_checks_healer_ownership_and_strict_recipient_health_boundary() {
        let healer = json!({"sect":"biNgan","skills":{"bn_sinhSinh":1}});
        assert_eq!(sinh_sinh_level(&healer), 1);
        assert_eq!(sinh_sinh_level(&json!({"sect":"biNgan","skills":{}})), 0);
        assert_eq!(
            sinh_sinh_level(&json!({"sect":"biNgan","skills":{"bn_sinhSinh":0}})),
            0
        );
        assert_eq!(
            sinh_sinh_level(&json!({"sect":"thaiHu","skills":{"bn_sinhSinh":20}})),
            0
        );
        assert_eq!(low_health_direct_heal_multiplier(true, 349, 1000), 1.25);
        assert_eq!(low_health_direct_heal_multiplier(true, 350, 1000), 1.0);
        assert_eq!(low_health_direct_heal_multiplier(true, 351, 1000), 1.0);
        assert_eq!(low_health_direct_heal_multiplier(false, 1, 1000), 1.0);
        assert_eq!(low_health_direct_heal_multiplier(true, 0, 1000), 1.0);
        assert_eq!(low_health_direct_heal_multiplier(true, 1, 0), 1.0);
        assert_eq!(
            low_health_direct_heal_multiplier(true, i64::MAX / 4, i64::MAX),
            1.25
        );
        for level in [1, 5, 20] {
            let ordinary = 1.0 + 0.01 * level as f64;
            assert_eq!(
                direct_heal_passive_multiplier(level, 349, 1000),
                ordinary * 1.25
            );
            assert_eq!(direct_heal_passive_multiplier(level, 350, 1000), ordinary);
            assert_eq!(direct_heal_passive_multiplier(level, 351, 1000), ordinary);
        }
        assert_eq!(direct_heal_passive_multiplier(0, 1, 1000), 1.0);
        assert_eq!(direct_heal_passive_multiplier(20, 0, 1000), 1.0);
    }

    #[test]
    fn permanent_and_temporary_modifiers_share_one_total_before_shields_and_hot() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        apply(
            &state,
            &mut effects,
            &json!({"id":"diamond","to":"self","durationMs":3000}),
            1,
            1000,
            1000,
        );
        apply(
            &state,
            &mut effects,
            &json!({"id":"shield","to":"self","durationMs":3000,"shieldPct":0.1}),
            1,
            1000,
            1000,
        );
        // 1000 × (1 - .2 - .4) - 100 shield, rather than multiplying reductions.
        assert_eq!(
            absorb_with_base(&state, &mut effects, 1000, -0.2, 1500),
            300
        );
        assert!(!effects.contains_key("shield"));
        assert_eq!(
            absorb_with_base(&state, &mut effects, 1000, -1.0, 1500),
            100
        );
        apply(
            &state,
            &mut effects,
            &json!({"id":"tucMenh","to":"self","durationMs":5000,"stacks":3}),
            1,
            1000,
            1000,
        );
        let mut hp = 100;
        tick_with_modifiers(&state, &mut effects, &mut hp, 1000, 0.5, 0.0, 2000);
        assert_eq!(hp, 127); // 1000 × .006 × 3 × 1.5.
    }

    #[test]
    fn weaken_reduces_each_attack_once_until_expiry_before_target_shields() {
        let state = crate::state::test_support::state();
        let mut source = Effects::new();
        let spec = json!({"id":"weaken","to":"target","durationMs":1000});
        apply(&state, &mut source, &spec, 1, 0, 1000);
        // Reapplying this one-stack effect refreshes its duration, without doubling it.
        apply(&state, &mut source, &spec, 1, 0, 1100);
        assert_eq!(outgoing_damage(&state, &source, 100, 1500), 80);
        assert_eq!(outgoing_damage(&state, &source, 300, 1500), 240);
        assert_eq!(outgoing_damage(&state, &source, -1, 1500), 0);
        assert_eq!(outgoing_damage(&state, &source, 100, 2100), 100);

        let mut target = Effects::new();
        apply(
            &state,
            &mut target,
            &json!({"id":"shield","to":"self","durationMs":1000,"shieldPct":0.1}),
            1,
            500,
            1000,
        );
        let attack = outgoing_damage(&state, &source, 100, 1500);
        assert_eq!(absorb(&state, &mut target, attack, 1500), 30);
        assert!(!target.contains_key("shield"));
    }

    fn source(account_id: u64, attack: f64, dot_pct: f64) -> DotSource {
        DotSource {
            account_id,
            name: format!("DaoHuu{account_id}"),
            attack,
            dot_pct,
            power: 0.0,
            stacks: 0,
        }
    }

    #[test]
    fn burn_dot_scales_by_catalog_power_dot_pct_and_live_stacks() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        let burn = json!({"id":"burn","to":"target","durationMs":2000,"power":0.06});
        for now in [1000, 1100, 1200, 1300] {
            apply_from(
                &state,
                &mut effects,
                &burn,
                1,
                0,
                now,
                Some(source(7, 1000.0, 0.25)),
            );
        }
        assert_eq!(effects["burn"].stacks, 3, "burn's catalog cap is three");
        assert_eq!(
            effects["burn"]
                .dot_sources
                .iter()
                .map(|s| s.stacks)
                .sum::<i64>(),
            3
        );

        let mut hp = 1000;
        assert!(!tick(&state, &mut effects, &mut hp, 1000, 1499).changed);
        let tick = tick(&state, &mut effects, &mut hp, 1000, 1500);
        // 1000 attack × 0.06 catalog power × (1 + 0.25 dotPct) × 3 stacks.
        assert_eq!(tick.dots.iter().map(|d| d.damage).sum::<i64>(), 225);
        assert_eq!(hp, 775);
        assert!(tick.dots.iter().all(|d| d.source_account_id == 7));
    }

    #[test]
    fn poison_spec_stack_count_is_clamped_and_expiry_prevents_a_late_tick() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        let poison = json!({"id":"poison","to":"target","durationMs":1000,"power":0.05,"stacks":2});
        apply_from(
            &state,
            &mut effects,
            &poison,
            1,
            0,
            1000,
            Some(source(4, 100.0, 0.2)),
        );
        apply_from(
            &state,
            &mut effects,
            &poison,
            1,
            0,
            1100,
            Some(source(4, 100.0, 0.2)),
        );
        apply_from(
            &state,
            &mut effects,
            &poison,
            1,
            0,
            1200,
            Some(source(4, 100.0, 0.2)),
        );
        assert_eq!(effects["poison"].stacks, 5, "poison's catalog cap is five");
        assert_eq!(
            effects["poison"]
                .dot_sources
                .iter()
                .map(|s| s.stacks)
                .sum::<i64>(),
            5
        );
        let saved = serialize(&effects, 1200);
        let restored = restore(&state, &saved, 1200);
        assert_eq!(
            restored["poison"]
                .dot_sources
                .iter()
                .map(|s| s.stacks)
                .sum::<i64>(),
            5
        );
        assert_eq!(restored["poison"].dot_sources[0].account_id, 4);

        let mut expiring = Effects::new();
        apply_from(
            &state,
            &mut expiring,
            &json!({"id":"burn","to":"target","durationMs":500,"power":0.06}),
            1,
            0,
            2000,
            Some(source(9, 1000.0, 0.0)),
        );
        let mut hp = 1000;
        let expired = tick(&state, &mut expiring, &mut hp, 1000, 2500);
        assert!(expired.changed);
        assert!(expired.dots.is_empty());
        assert_eq!(hp, 1000);
        assert!(expiring.is_empty());
    }

    #[test]
    fn timed_damage_resolver_scores_health_floor_without_clamping_to_visible_hp() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        apply_from(
            &state,
            &mut effects,
            &json!({"id":"bleed","to":"target","durationMs":4000,"power":0.08}),
            1,
            0,
            1000,
            Some(source(42, 100.0, 0.0)),
        );
        let mut hp = 1;
        let mut scored = 0;
        let tick = tick_with_damage_resolver(
            &state,
            &mut effects,
            &mut hp,
            500,
            0.0,
            2000,
            |account, proposed, _, hp| {
                assert_eq!(account, 42);
                assert_eq!(proposed, 8);
                scored += proposed;
                *hp = hp.saturating_sub(proposed).max(1);
                Ok(proposed)
            },
        )
        .unwrap();
        assert_eq!(hp, 1);
        assert_eq!(scored, 8);
        assert_eq!(tick.dots[0].damage, 8);
        assert!(effects.contains_key("bleed"));
        assert!(tick_with_damage_resolver(
            &state,
            &mut effects,
            &mut hp,
            500,
            0.0,
            2000,
            |_, _, _, _| panic!("a due contribution is consumed exactly once")
        )
        .unwrap()
        .dots
        .is_empty());
    }

    #[test]
    fn timed_damage_resolver_denial_preserves_health_and_can_propagate_storage_errors() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        apply_from(
            &state,
            &mut effects,
            &json!({"id":"bleed","to":"target","durationMs":4000,"power":0.08}),
            1,
            0,
            1000,
            Some(source(42, 100.0, 0.0)),
        );
        let mut hp = 100;
        let denied = tick_with_damage_resolver(
            &state,
            &mut effects,
            &mut hp,
            500,
            0.0,
            2000,
            |_, _, _, _| Ok(0),
        )
        .unwrap();
        assert_eq!(hp, 100);
        assert!(denied.dots.is_empty());
        assert!(tick_with_damage_resolver(
            &state,
            &mut effects,
            &mut hp,
            500,
            0.0,
            3000,
            |_, _, _, _| anyhow::bail!("fixture storage failure")
        )
        .is_err());
        assert_eq!(hp, 100);
    }

    #[test]
    fn lethal_dot_tick_reports_source_for_kill_credit() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        apply_from(
            &state,
            &mut effects,
            &json!({"id":"bleed","to":"target","durationMs":4000,"power":0.08}),
            1,
            0,
            1000,
            Some(source(42, 100.0, 0.0)),
        );
        let mut hp = 5;
        let tick = tick(&state, &mut effects, &mut hp, 500, 2000);
        assert_eq!(hp, 0);
        assert_eq!(tick.dots.len(), 1);
        assert_eq!(tick.dots[0].source_account_id, 42);
        assert_eq!(tick.dots[0].source_name, "DaoHuu42");
        assert_eq!(tick.dots[0].damage, 5);
        assert!(
            effects.is_empty(),
            "death removes all periodic effects immediately"
        );
        let next = super::tick(&state, &mut effects, &mut hp, 500, 3000);
        assert!(
            next.dots.is_empty(),
            "the same death cannot be rewarded twice"
        );
    }

    #[test]
    fn refreshing_periodic_effects_preserves_phase_and_reconnect_never_catches_up() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        let burn = json!({"id":"burn","to":"target","durationMs":8000,"power":0.1});
        apply_from(
            &state,
            &mut effects,
            &burn,
            1,
            0,
            1000,
            Some(source(1, 100.0, 0.0)),
        );
        apply_from(
            &state,
            &mut effects,
            &burn,
            1,
            0,
            1499,
            Some(source(1, 100.0, 0.0)),
        );
        assert_eq!(effects["burn"].next_tick, 1500);

        let saved = serialize(&effects, 1499);
        let mut restored = restore(&state, &saved, 1499);
        assert_eq!(restored["burn"].next_tick, 1500);
        let mut hp = 500;
        assert_eq!(
            tick(&state, &mut restored, &mut hp, 500, 1500)
                .dots
                .iter()
                .map(|d| d.damage)
                .sum::<i64>(),
            20
        );
        assert!(tick(&state, &mut restored, &mut hp, 500, 1500)
            .dots
            .is_empty());

        let mut reconnected = restore(&state, &saved, 6000);
        assert_eq!(reconnected["burn"].next_tick, 6000);
        assert_eq!(
            tick(&state, &mut reconnected, &mut hp, 500, 6000)
                .dots
                .iter()
                .map(|d| d.damage)
                .sum::<i64>(),
            20
        );
        assert_eq!(
            hp, 460,
            "only two live ticks, including one after reconnect"
        );
        assert_eq!(reconnected["burn"].next_tick, 6500);
    }

    #[test]
    fn mixed_sources_obey_stack_cap_and_restore_cannot_inflate_dot_stacks() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        let burn = json!({"id":"burn","to":"target","durationMs":4000,"power":0.06});
        for account in 1..=4 {
            apply_from(
                &state,
                &mut effects,
                &burn,
                1,
                0,
                1000,
                Some(source(account, account as f64 * 100.0, 0.0)),
            );
        }
        let mut hp = 1000;
        let outcome = tick(&state, &mut effects, &mut hp, 1000, 1500);
        assert_eq!(
            outcome
                .dots
                .iter()
                .map(|d| (d.source_account_id, d.damage))
                .collect::<Vec<_>>(),
            vec![(2, 12), (3, 18), (4, 24)]
        );
        assert_eq!(hp, 946);
        let mut saved = serialize(&effects, 1500);
        saved["burn"]["stacks"] = json!(1);
        let mut restored = restore(&state, &saved, 1500);
        assert_eq!(
            restored["burn"]
                .dot_sources
                .iter()
                .map(|s| s.stacks)
                .sum::<i64>(),
            1
        );
        let restored_tick = tick(&state, &mut restored, &mut hp, 1000, 2000);
        assert_eq!(restored_tick.dots.len(), 1);
        assert_eq!(restored_tick.dots[0].source_account_id, 4);
        assert_eq!(restored_tick.dots[0].damage, 24);
    }

    #[test]
    fn cleanse_stops_dot_and_keeps_hot_without_delaying_its_next_tick() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        apply_from(
            &state,
            &mut effects,
            &json!({"id":"poison","to":"target","durationMs":4000,"power":0.1}),
            1,
            0,
            1000,
            Some(source(1, 100.0, 0.0)),
        );
        let hot = json!({"id":"tucMenh","to":"ally","durationMs":8000,"stacks":1});
        apply(&state, &mut effects, &hot, 1, 500, 1000);
        apply(&state, &mut effects, &hot, 1, 500, 1999);
        cleanse(&state, &mut effects);
        assert!(!effects.contains_key("poison"));
        assert_eq!(effects["tucMenh"].next_tick, 2000);
        let mut hp = 100;
        let outcome = tick(&state, &mut effects, &mut hp, 500, 2000);
        assert!(outcome.dots.is_empty());
        assert_eq!(hp, 106, "two Tục Mệnh stacks heal 0.6% each");
    }

    #[test]
    fn max_hp_buff_changes_effective_cap_only_while_active() {
        let state = crate::state::test_support::state();
        let mut effects = Effects::new();
        let base_max_hp = 1000;
        assert!(apply(
            &state,
            &mut effects,
            &json!({"id":"hoThan","durationMs":1000}),
            1,
            base_max_hp,
            100,
        ));
        assert_eq!(effective_max_hp(&state, base_max_hp, &effects, 100), 1100);
        assert_eq!(effective_max_hp(&state, base_max_hp, &effects, 1100), 1000);
    }

    #[test]
    fn public_defense_critical_accuracy_reflection_and_debuff_formulas() {
        assert!((defense_multiplier(180.0, 10, 0.0) - 0.5).abs() < 1e-12);
        assert!((defense_multiplier(180.0, 10, 0.5) - 2.0 / 3.0).abs() < 1e-12);
        assert!(defense_multiplier(180.0, 20, 0.0) > defense_multiplier(180.0, 10, 0.0));
        assert_eq!(critical_chance(1.4, 0.2), 0.75);
        assert_eq!(critical_chance(0.1, 0.2), 0.0);
        assert_eq!(critical_multiplier(2.0, 0.3), 1.7);
        assert!((dodge_chance(0.3, 0.1) - 0.2).abs() < 1e-12);
        assert_eq!(dodge_chance(0.1, 0.2), 0.0);
        assert_eq!(reflected_damage(80, 0.25, false), 20);
        assert_eq!(reflected_damage(80, 1.0, false), 40);
        assert_eq!(reflected_damage(80, 0.25, true), 0);

        let state = crate::state::test_support::state();
        let spec = json!({"id":"silence","to":"target","durationMs":3000,"chance":0.5});
        let scaled = scale_debuff_spec(&state, &spec, 0.2, 0.1);
        assert!((scaled["chance"].as_f64().unwrap() - 0.54).abs() < 1e-12);
        assert_eq!(scaled["durationMs"], 2970);
        let controlled =
            scale_debuff_spec(&state, &json!({"id":"stun","durationMs":1000}), 0.0, 0.9);
        assert_eq!(controlled["durationMs"], 400);
        let dot = scale_debuff_spec(&state, &json!({"id":"poison","durationMs":1000}), 0.0, 0.9);
        assert_eq!(dot["durationMs"], 100);
        let buff = json!({"id":"shield","durationMs":1000});
        assert_eq!(scale_debuff_spec(&state, &buff, 0.5, 0.9), buff);
    }
}
