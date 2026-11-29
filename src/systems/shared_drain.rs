//! Shared owner/pet drain. Public constants are exact; the rolling window is
//! local policy because the public client does not expose server execution.
use serde_json::{json, Value};

const OWNER_RATE_CAP: f64 = 0.30;
const PLAYER_HEAL_FACTOR: f64 = 0.50;
const WINDOW_MS: i64 = 1_000;
const MAX_EVENTS: usize = 128;

#[derive(Clone, Copy, Debug, Default)]
pub(crate) struct Input {
    pub ordinary_damage: i64,
    pub limited_damage: i64,
    pub owner_lifesteal: f64,
    pub heal_modifier: f64,
    pub hp: i64,
    pub max_hp: i64,
    pub against_player: bool,
    pub dot: bool,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub(crate) struct Outcome {
    pub healed: i64,
    pub pet_healed: i64,
    pub damage_basis: i64,
}

fn nonnegative(value: f64) -> f64 {
    if value.is_finite() {
        value.max(0.0)
    } else {
        0.0
    }
}

/// Bỉ Ngạn's borrowed life is a directed heal, distinct from the owner's
/// lifesteal stat. Public biNgan.js exposes 6% + .3% per learned level,
/// plus five percentage points from a learned Vạn Hồn. Its skill drain
/// (Hoàng Sa/Nhiếp Phách) goes to that same weakest ally, not the owner.
pub(crate) fn bi_ngan_amount(owner: &Value, def: &Value, damage: i64, dot: bool) -> i64 {
    if dot
        || damage <= 0
        || owner["sect"] != "biNgan"
        || def["sect"] != "biNgan"
        || def["_companion"] == true
        || def["_petNoDrain"] == true
    {
        return 0;
    }
    let level = owner["skills"]["bn_muonMenh"]
        .as_i64()
        .unwrap_or(0)
        .clamp(0, 20);
    let passive = if level > 0 {
        0.06 + 0.003 * level as f64
            + if owner["skills"]["bn_vanHon"].as_i64().unwrap_or(0) > 0 {
                0.05
            } else {
                0.0
            }
    } else {
        0.0
    };
    ((damage as f64) * (passive + nonnegative(def["drain"].as_f64().unwrap_or(0.0))))
        .round()
        .max(0.0) as i64
}

/// Charge actual eligible HP damage once, regardless of healing headroom.
/// Merging old entries at the newer timestamp only delays budget release.
fn limited_basis(owner: &mut Value, damage: i64, max_hp: i64, now: i64) -> i64 {
    let cutoff = now.saturating_sub(WINDOW_MS);
    let mut events: Vec<(i64, i64)> = owner["svDrainBudget"]["events"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|event| Some((event[0].as_i64()?, event[1].as_i64()?)))
        .filter(|(at, basis)| *at > cutoff && *basis > 0)
        .collect();
    events.sort_unstable_by_key(|(at, _)| *at);
    let spent = events
        .iter()
        .fold(0_i64, |sum, (_, basis)| sum.saturating_add(*basis));
    // Public 5% max-HP basis, rounded down to whole points of actual damage.
    let available = (max_hp.max(0) / 20).saturating_sub(spent).max(0);
    let charged = damage.max(0).min(available);
    if charged > 0 {
        if let Some((_, basis)) = events.iter_mut().find(|(at, _)| *at == now) {
            *basis = basis.saturating_add(charged);
        } else {
            events.push((now, charged));
            events.sort_unstable_by_key(|(at, _)| *at);
        }
    }
    while events.len() > MAX_EVENTS {
        let (_, older) = events.remove(0);
        events[0].1 = events[0].1.saturating_add(older);
    }
    owner["svDrainBudget"] = json!({"v":1,"events":events});
    charged
}

pub(crate) fn apply(owner: &mut Value, def: &Value, input: Input, now: i64) -> Outcome {
    if input.dot || def["_petNoDrain"] == true {
        return Outcome::default();
    }
    let owner_rate = nonnegative(input.owner_lifesteal).min(OWNER_RATE_CAP);
    let extra_rate =
        if owner["sect"] == "biNgan" && def["sect"] == "biNgan" && def["_companion"] != true {
            0.0
        } else {
            nonnegative(def["drain"].as_f64().unwrap_or(0.0))
        };
    if owner_rate == 0.0 && extra_rate == 0.0 {
        return Outcome::default();
    }
    let ordinary = input.ordinary_damage.max(0);
    let limited = input.limited_damage.max(0);
    // Defensively treat every player hit as limited even if a caller supplied
    // its damage in the ordinary bucket.
    let basis = if input.against_player {
        limited_basis(owner, ordinary.saturating_add(limited), input.max_hp, now)
    } else {
        ordinary.saturating_add(if limited > 0 {
            limited_basis(owner, limited, input.max_hp, now)
        } else {
            0
        })
    };
    let modifier = nonnegative(input.heal_modifier)
        * if input.against_player {
            PLAYER_HEAL_FACTOR
        } else {
            1.0
        };
    let headroom = input.max_hp.saturating_sub(input.hp).max(0);
    let combined = ((basis as f64) * (owner_rate + extra_rate) * modifier).round() as i64;
    let healed = combined.max(0).min(headroom);
    let owner_healed = (((basis as f64) * owner_rate * modifier).round() as i64)
        .max(0)
        .min(headroom);
    Outcome {
        healed,
        pet_healed: if def["_companion"] == true && extra_rate > 0.0 {
            healed.saturating_sub(owner_healed).max(0)
        } else {
            0
        },
        damage_basis: basis,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn input() -> Input {
        Input {
            ordinary_damage: 1_000,
            owner_lifesteal: 0.3,
            heal_modifier: 1.0,
            hp: 1_000,
            max_hp: 10_000,
            ..Input::default()
        }
    }

    #[test]
    fn bi_ngan_borrow_keeps_public_passive_bonus_and_skill_drain_distinct_from_lifesteal() {
        let mut owner = json!({"sect":"biNgan","skills":{"bn_muonMenh":1,"bn_vanHon":0}});
        let mut def = json!({"sect":"biNgan"});
        assert_eq!(bi_ngan_amount(&owner, &def, 1000, false), 63);
        owner["skills"]["bn_vanHon"] = json!(1);
        assert_eq!(bi_ngan_amount(&owner, &def, 1000, false), 113);
        def["drain"] = json!(0.1);
        assert_eq!(bi_ngan_amount(&owner, &def, 1000, false), 213);
        owner["skills"]["bn_muonMenh"] = json!(0);
        assert_eq!(bi_ngan_amount(&owner, &def, 1000, false), 100);
        assert_eq!(bi_ngan_amount(&owner, &def, 1000, true), 0);
        assert_eq!(bi_ngan_amount(&owner, &def, 0, false), 0);
        let out = apply(&mut owner, &def, input(), 5000);
        assert_eq!(out.healed, 300, "skill drain cannot also heal the owner");
        for key in ["_companion", "_petNoDrain"] {
            let mut leaf = def.clone();
            leaf[key] = json!(true);
            assert_eq!(bi_ngan_amount(&owner, &leaf, 1000, false), 0);
        }
        owner["sect"] = json!("thaiHu");
        assert_eq!(bi_ngan_amount(&owner, &def, 1000, false), 0);
    }

    #[test]
    fn owner_stat_cap_preserves_separate_pet_rank_rates() {
        for (rate, heal) in [(0.30, 600), (0.375, 675), (0.45, 750)] {
            let mut i = input();
            i.owner_lifesteal = 99.;
            let out = apply(
                &mut json!({}),
                &json!({"_companion":true,"drain":rate}),
                i,
                5_000,
            );
            assert_eq!((out.healed, out.pet_healed), (heal, heal - 300));
        }
    }

    #[test]
    fn player_factor_halves_combined_healing_after_modifiers() {
        let mut i = input();
        i.against_player = true;
        i.heal_modifier = 2.;
        let out = apply(
            &mut json!({}),
            &json!({"_companion":true,"drain":0.4}),
            i,
            5_000,
        );
        assert_eq!(
            out,
            Outcome {
                healed: 350,
                pet_healed: 200,
                damage_basis: 500
            }
        );
    }

    #[test]
    fn actual_headroom_credits_owner_before_pet_and_skill_drain_is_not_pet() {
        let mut i = input();
        i.hp = 9_900;
        assert_eq!(
            apply(
                &mut json!({}),
                &json!({"_companion":true,"drain":0.4}),
                i,
                5_000
            )
            .pet_healed,
            0
        );
        i.hp = 9_600;
        let out = apply(
            &mut json!({}),
            &json!({"_companion":true,"drain":0.4}),
            i,
            5_000,
        );
        assert_eq!((out.healed, out.pet_healed), (400, 100));
        let out = apply(&mut json!({}), &json!({"drain":0.4}), i, 5_000);
        assert_eq!((out.healed, out.pet_healed), (400, 0));
    }

    #[test]
    fn one_persisted_budget_is_shared_by_pve_pvp_and_pet() {
        let mut ch = json!({});
        let mut i = input();
        i.ordinary_damage = 0;
        i.limited_damage = 300;
        assert_eq!(apply(&mut ch, &json!({}), i, 5_000).damage_basis, 300);
        i.against_player = true;
        i.limited_damage = 1_000;
        let out = apply(&mut ch, &json!({"_companion":true,"drain":0.45}), i, 5_001);
        assert_eq!(
            (out.damage_basis, out.healed, out.pet_healed),
            (200, 75, 45)
        );
        let mut reconnected = ch.clone();
        assert_eq!(
            apply(&mut reconnected, &json!({}), i, 5_999).damage_basis,
            0
        );
        assert_eq!(
            apply(&mut reconnected, &json!({}), i, 6_000).damage_basis,
            300
        );
        assert_eq!(
            apply(&mut reconnected, &json!({}), i, 6_001).damage_basis,
            200
        );
    }

    #[test]
    fn unrestricted_damage_does_not_consume_limited_basis() {
        let mut ch = json!({});
        let mut i = input();
        i.limited_damage = 1_000;
        assert_eq!(apply(&mut ch, &json!({}), i, 5_000).damage_basis, 1_500);
        assert_eq!(apply(&mut ch, &json!({}), i, 5_001).damage_basis, 1_000);
    }

    #[test]
    fn full_health_and_zero_healing_still_charge_but_dot_and_leaves_do_not() {
        let mut i = input();
        i.ordinary_damage = 0;
        i.limited_damage = 1_000;
        i.hp = i.max_hp;
        let mut ch = json!({});
        assert_eq!(apply(&mut ch, &json!({}), i, 5_000).damage_basis, 500);
        assert_eq!(apply(&mut ch, &json!({}), i, 5_001).damage_basis, 0);
        for (dot, def) in [(true, json!({})), (false, json!({"_petNoDrain":true}))] {
            let mut empty = json!({});
            i.dot = dot;
            assert_eq!(apply(&mut empty, &def, i, 6_000), Outcome::default());
            assert!(empty["svDrainBudget"].is_null());
        }
        i.dot = false;
        i.heal_modifier = 0.;
        let mut empty = json!({});
        let out = apply(&mut empty, &json!({}), i, 6_000);
        assert_eq!((out.healed, out.damage_basis), (0, 500));
    }

    #[test]
    fn bounded_event_book_never_releases_merged_damage_early() {
        let mut ch = json!({});
        let mut i = input();
        i.max_hp = 200_000;
        i.ordinary_damage = 0;
        i.limited_damage = 1;
        for at in 5_000..5_140 {
            assert_eq!(apply(&mut ch, &json!({}), i, at).damage_basis, 1);
        }
        assert_eq!(
            ch["svDrainBudget"]["events"].as_array().unwrap().len(),
            MAX_EVENTS
        );
        i.limited_damage = 10_000;
        assert_eq!(apply(&mut ch, &json!({}), i, 6_000).damage_basis, 9_860);
        assert_eq!(apply(&mut ch, &json!({}), i, 6_001).damage_basis, 0);
    }

    #[test]
    fn invalid_rates_and_negative_damage_do_not_create_healing() {
        let mut i = input();
        i.owner_lifesteal = f64::NAN;
        assert_eq!(
            apply(&mut json!({}), &json!({}), i, 5_000),
            Outcome::default()
        );
        i.owner_lifesteal = 0.3;
        i.ordinary_damage = -100;
        i.limited_damage = -100;
        assert_eq!(
            apply(&mut json!({}), &json!({"drain":-1}), i, 5_000),
            Outcome::default()
        );
        i.ordinary_damage = 1_000;
        i.heal_modifier = f64::INFINITY;
        assert_eq!(apply(&mut json!({}), &json!({}), i, 5_000).healed, 0);
    }
}
