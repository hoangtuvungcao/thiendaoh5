//! Authoritative Mặc Ngọc heart procs from the public Jade node table.
//! Only direct landed hits enter this module. Bonus hits and DOT ticks never
//! dispatch procs again, and internal cooldowns live on the character snapshot.
use super::effects::{self, DotSource, Effects};
use crate::state::{AppState, PlayerRoomEntity};
use serde_json::{json, Value};

#[derive(Clone, Copy)]
enum Trigger {
    Hit,
    Crit,
    Hurt,
}

#[derive(Clone, Copy)]
enum Action {
    Effect(&'static str, bool, i64, f64, f64),
    Heal(f64),
    Bonus(f64),
}

#[derive(Clone, Copy)]
struct Node {
    id: &'static str,
    trigger: Trigger,
    chance: f64,
    icd: i64,
    action: Action,
}

/// Values captured from the ordinary hit before a proc changes either actor.
/// `bonus_multiplier` contains the caller's damage, element and defense
/// modifiers; the extra 90% attack has no second critical or skill multiplier.
#[derive(Clone, Copy, Default)]
pub(crate) struct HitContext {
    pub critical: bool,
    pub attack: f64,
    pub bonus_multiplier: f64,
    pub dot_pct: f64,
    pub eff_hit: f64,
    pub target_eff_res: f64,
    pub now: i64,
}

#[derive(Debug, Default)]
pub(crate) struct ProcOutcome {
    /// Raw bonus hit. The caller applies damage-taken modifiers and shields
    /// once, then uses the normal kill/reward bookkeeping.
    pub bonus_damage: i64,
    pub healed: i64,
    pub triggered: Vec<&'static str>,
}

fn node(direction: &str, index: usize) -> Option<Node> {
    use Action::{Bonus, Effect, Heal};
    use Trigger::{Crit, Hit, Hurt};
    let (id, trigger, chance, icd, action) = match (direction, index) {
        ("ho", 0) => (
            "hoThe",
            Hurt,
            0.12,
            20_000,
            Effect("shield", false, 6000, 0.0, 0.10),
        ),
        ("ho", 1) => (
            "phanChan",
            Hurt,
            0.15,
            15_000,
            Effect("weaken", true, 4000, 0.0, 0.0),
        ),
        ("ho", 2) => (
            "kimThan",
            Hurt,
            0.10,
            30_000,
            Effect("diamond", false, 3000, 0.0, 0.0),
        ),
        ("sat", 0) => (
            "huyetKhe",
            Hit,
            0.10,
            6000,
            Effect("bleed", true, 5000, 0.15, 0.0),
        ),
        ("sat", 1) => ("lienKich", Crit, 0.20, 7000, Bonus(0.90)),
        ("sat", 2) => (
            "thienTam",
            Crit,
            0.25,
            12_000,
            Effect("bless", false, 5000, 0.0, 0.0),
        ),
        ("linh", 0) => ("linhTuyen", Hit, 0.06, 10_000, Heal(0.03)),
        ("linh", 1) => (
            "dinhHon",
            Hit,
            0.08,
            12_000,
            Effect("root", true, 1500, 0.0, 0.0),
        ),
        ("linh", 2) => (
            "ngungThan",
            Hit,
            0.10,
            15_000,
            Effect("silence", true, 2000, 0.0, 0.0),
        ),
        _ => return None,
    };
    Some(Node {
        id,
        trigger,
        chance,
        icd,
        action,
    })
}

fn equipped_nodes(state: &AppState, character: &Value) -> Vec<Node> {
    // Mặc Ngọc has its own equipment slot. Its catalog slot is historically
    // `artifact`, but the equip handler remaps it to `jade`.
    let item = &character["equipment"]["jade"];
    let Some(id) = item["id"].as_str() else {
        return Vec::new();
    };
    let stage = if id == "macNgoc" {
        1
    } else {
        let Some(stage) = id
            .strip_prefix("macNgoc_")
            .and_then(|s| s.parse::<usize>().ok())
        else {
            return Vec::new();
        };
        if !(2..=11).contains(&stage) || id != format!("macNgoc_{stage}") {
            return Vec::new();
        }
        stage
    };
    if !state
        .items_catalog
        .get(id)
        .is_some_and(|def| def["kind"] == "gear" && def["slot"] == "artifact")
    {
        return Vec::new();
    }
    let unlocked = [3, 8, 11].iter().filter(|&&at| stage >= at).count();
    if item.get("tam").is_none() {
        // Old Jade items acquired their default hearts at 5/8/11. New slot
        // selection opens at 3/8/11; a missing legacy array is not a choice.
        let legacy = [5, 8, 11].iter().filter(|&&at| stage >= at).count();
        return ["ho", "linh", "sat"]
            .iter()
            .take(legacy)
            .enumerate()
            .filter_map(|(index, direction)| node(direction, index))
            .collect();
    }
    item["tam"]
        .as_array()
        .filter(|choices| {
            choices.len() <= unlocked
                && choices
                    .iter()
                    .all(|direction| matches!(direction.as_str(), Some("ho" | "sat" | "linh")))
        })
        .into_iter()
        .flatten()
        .enumerate()
        .filter_map(|(index, direction)| node(direction.as_str()?, index))
        .collect()
}

fn proc_roll() -> f64 {
    #[cfg(test)]
    if let Some(value) = TEST_ROLL.with(|value| value.get()) {
        return value;
    }
    rand::random::<f64>()
}

#[cfg(test)]
thread_local! {
    static TEST_ROLL: std::cell::Cell<Option<f64>> = const { std::cell::Cell::new(None) };
}

/// Scope deterministic proc rolls to one synchronous combat transaction.
#[cfg(test)]
pub(crate) fn with_test_roll<T>(value: f64, run: impl FnOnce() -> T) -> T {
    struct Restore(Option<f64>);
    impl Drop for Restore {
        fn drop(&mut self) {
            TEST_ROLL.with(|value| value.set(self.0));
        }
    }
    let _restore = Restore(TEST_ROLL.with(|slot| slot.replace(Some(value))));
    run()
}

pub(crate) fn apply_hit_procs(
    state: &AppState,
    character: &mut Value,
    player: &mut PlayerRoomEntity,
    target_effects: &mut Effects,
    context: HitContext,
) -> ProcOutcome {
    apply_procs(
        state,
        character,
        player,
        target_effects,
        false,
        context,
        proc_roll,
    )
}

/// Call after a direct, undodged hit while the defender is still alive.
/// Ho procs protect subsequent hits; they cannot revive a lethal-hit victim.
/// Pass the persisted character or the mutable arena fighter snapshot so the
/// proc cooldown survives later hits, map changes and normal reconnects.
pub(crate) fn apply_hurt_procs(
    state: &AppState,
    character: &mut Value,
    player: &mut PlayerRoomEntity,
    attacker_effects: &mut Effects,
    attacker_eff_res: f64,
    now: i64,
) -> ProcOutcome {
    let context = HitContext {
        eff_hit: character["stats"]["effHit"].as_f64().unwrap_or(0.0)
            + effects::modifier(state, &player.effects, "effHit", now),
        target_eff_res: attacker_eff_res,
        now,
        ..HitContext::default()
    };
    apply_procs(
        state,
        character,
        player,
        attacker_effects,
        true,
        context,
        proc_roll,
    )
}

#[allow(clippy::too_many_arguments)]
fn apply_procs(
    state: &AppState,
    character: &mut Value,
    player: &mut PlayerRoomEntity,
    target_effects: &mut Effects,
    hurt: bool,
    context: HitContext,
    mut roll: impl FnMut() -> f64,
) -> ProcOutcome {
    let mut outcome = ProcOutcome::default();
    if player.hp <= 0 || player.dead_at != 0 || player.action == "dead" {
        return outcome;
    }
    for node in equipped_nodes(state, character) {
        let eligible = match node.trigger {
            Trigger::Hurt => hurt,
            Trigger::Hit => !hurt,
            Trigger::Crit => !hurt && context.critical,
        };
        if !eligible || character["jadeProc"][node.id].as_i64().unwrap_or(0) > context.now {
            continue;
        }
        let effect = match node.action {
            Action::Effect(id, target, duration, power, shield_pct) => {
                let spec = json!({"id":id,"to":if target {"target"} else {"self"},
                    "durationMs":duration,"power":power,"shieldPct":shield_pct,"chance":node.chance});
                Some(if target {
                    effects::scale_debuff_spec(
                        state,
                        &spec,
                        context.eff_hit,
                        context.target_eff_res,
                    )
                } else {
                    spec
                })
            }
            _ => None,
        };
        let chance = effect
            .as_ref()
            .and_then(|spec| spec["chance"].as_f64())
            .unwrap_or(node.chance)
            .clamp(0.0, 1.0);
        let rolled = roll();
        if !rolled.is_finite() || rolled < 0.0 || rolled >= chance {
            continue;
        }
        let applied = match node.action {
            Action::Effect(_, target, _, _, _) => {
                let destination = if target {
                    &mut *target_effects
                } else {
                    &mut player.effects
                };
                effects::apply_from(
                    state,
                    destination,
                    effect.as_ref().unwrap(),
                    1,
                    player.max_hp,
                    context.now,
                    Some(DotSource {
                        account_id: player.account_id,
                        name: player.name.clone(),
                        attack: context.attack.max(0.0),
                        dot_pct: context.dot_pct,
                        power: 0.0,
                        stacks: 1,
                    }),
                )
            }
            Action::Heal(percent) => {
                let healed = ((player.max_hp.max(0) as f64 * percent).round() as i64)
                    .min(player.max_hp.saturating_sub(player.hp).max(0));
                player.hp = player.hp.saturating_add(healed);
                outcome.healed = outcome.healed.saturating_add(healed);
                true
            }
            Action::Bonus(percent) => {
                let damage = context.attack * percent * context.bonus_multiplier;
                if !damage.is_finite() || damage <= 0.0 {
                    continue;
                }
                outcome.bonus_damage = outcome
                    .bonus_damage
                    .saturating_add((damage.round() as i64).max(1));
                true
            }
        };
        if applied {
            if !character["jadeProc"].is_object() {
                character["jadeProc"] = json!({});
            }
            character["jadeProc"][node.id] = json!(context.now.saturating_add(node.icd));
            outcome.triggered.push(node.id);
        }
    }
    outcome
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    fn jade(stage: usize, tam: Value) -> Value {
        json!({"equipment":{"jade":{"id":if stage == 1 {"macNgoc".to_string()}
            else {format!("macNgoc_{stage}")},"tam":tam}}})
    }

    fn player() -> PlayerRoomEntity {
        let (tx, _rx) = tokio::sync::mpsc::unbounded_channel();
        let mut player = test_support::player(42, tx);
        player.max_hp = 1000;
        player.hp = 500;
        player
    }

    fn hit(now: i64, critical: bool) -> HitContext {
        HitContext {
            now,
            critical,
            attack: 1000.0,
            bonus_multiplier: 0.5,
            dot_pct: 0.2,
            ..HitContext::default()
        }
    }

    #[test]
    fn jade_combat_unlocks_validate_stage_catalog_slot_and_exact_node_index() {
        let state = test_support::state();
        for (stage, expected) in [(1, 0), (2, 0), (3, 1), (7, 1), (8, 2), (10, 2), (11, 3)] {
            let choices = ["ho", "sat", "linh"][..expected].to_vec();
            let nodes = equipped_nodes(&state, &jade(stage, json!(choices)));
            assert_eq!(nodes.len(), expected, "stage {stage}");
            let ids: Vec<_> = nodes.iter().map(|node| node.id).collect();
            assert_eq!(ids, ["hoThe", "lienKich", "ngungThan"][..expected]);
        }
        for id in [
            "macNgoc_1",
            "macNgoc_03",
            "macNgoc_0",
            "macNgoc_12",
            "not-jade",
        ] {
            let mut ch = jade(11, json!(["ho", "sat", "linh"]));
            ch["equipment"]["jade"]["id"] = json!(id);
            assert!(equipped_nodes(&state, &ch).is_empty());
        }
        for malformed in [
            json!(["unknown", null, "linh"]),
            Value::Null,
            json!(["ho", "sat", "linh", "ho"]),
        ] {
            assert!(equipped_nodes(&state, &jade(11, malformed)).is_empty());
        }
        assert!(equipped_nodes(&state, &jade(3, json!(["ho", "sat"]))).is_empty());
        let mut ch = jade(11, json!(["ho", "sat", "linh"]));
        ch["equipment"]["artifact"] = ch["equipment"]["jade"].take();
        assert!(equipped_nodes(&state, &ch).is_empty());
        for (stage, expected) in [(3, 0), (5, 1), (8, 2), (11, 3)] {
            let mut ch = jade(stage, Value::Null);
            ch["equipment"]["jade"]
                .as_object_mut()
                .unwrap()
                .remove("tam");
            assert_eq!(
                equipped_nodes(&state, &ch)
                    .iter()
                    .map(|node| node.id)
                    .collect::<Vec<_>>(),
                ["hoThe", "dinhHon", "thienTam"][..expected]
            );
        }
    }

    #[test]
    fn jade_combat_hit_crit_and_hurt_are_distinct_and_bonus_does_not_recurse() {
        let state = test_support::state();
        let mut ch = jade(11, json!(["sat", "sat", "sat"]));
        let mut player = player();
        let mut target = Effects::new();
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(1000, false),
            || 0.0,
        );
        assert_eq!(result.triggered, ["huyetKhe"]);
        assert_eq!(result.bonus_damage, 0);
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(2000, true),
            || 0.0,
        );
        assert_eq!(result.triggered, ["lienKich", "thienTam"]);
        assert_eq!(result.bonus_damage, 450);
        assert_eq!(ch["jadeProc"]["lienKich"], 9000);
        assert_eq!(player.effects["bless"].until, 7000);
        assert!((effects::modifier(&state, &player.effects, "dmgPct", 2000) - 0.15).abs() < 1e-9);
        let repeat = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(2000, true),
            || 0.0,
        );
        assert!(repeat.triggered.is_empty());
        let hurt = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            true,
            hit(3000, true),
            || 0.0,
        );
        assert!(hurt.triggered.is_empty());
    }

    #[test]
    fn jade_combat_failed_roll_preserves_icd_and_saved_icd_survives_swap_and_reload() {
        let state = test_support::state();
        let mut ch = jade(8, json!(["ho", "sat"]));
        let mut player = player();
        let mut target = Effects::new();
        let failed = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(1000, true),
            || 0.20,
        );
        assert!(failed.triggered.is_empty());
        assert!(ch["jadeProc"].is_null());
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(1000, true),
            || 0.19,
        );
        assert_eq!(result.triggered, ["lienKich"]);
        let saved = serde_json::to_vec(&ch).unwrap();
        let mut ch: Value = serde_json::from_slice(&saved).unwrap();
        let item = ch["equipment"]["jade"].take();
        assert!(apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(2000, true),
            || 0.0
        )
        .triggered
        .is_empty());
        ch["equipment"]["jade"] = item;
        assert!(apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(7999, true),
            || 0.0
        )
        .triggered
        .is_empty());
        assert_eq!(
            apply_procs(
                &state,
                &mut ch,
                &mut player,
                &mut target,
                false,
                hit(8000, true),
                || 0.0
            )
            .triggered,
            ["lienKich"]
        );
    }

    #[test]
    fn jade_combat_ho_procs_apply_exact_shield_weaken_and_diamond() {
        let state = test_support::state();
        let mut ch = jade(11, json!(["ho", "ho", "ho"]));
        let mut player = player();
        let mut attacker = Effects::new();
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut attacker,
            true,
            hit(1000, false),
            || 0.0,
        );
        assert_eq!(result.triggered, ["hoThe", "phanChan", "kimThan"]);
        assert_eq!(player.effects["shield"].shield, 100.0);
        assert_eq!(player.effects["shield"].until, 7000);
        assert_eq!(player.effects["diamond"].until, 4000);
        assert_eq!(attacker["weaken"].until, 5000);
        assert_eq!(effects::outgoing_damage(&state, &attacker, 100, 1000), 80);
        assert_eq!(effects::absorb(&state, &mut player.effects, 200, 1000), 20);
        assert_eq!(ch["jadeProc"]["kimThan"], 31_000);
    }

    #[test]
    fn jade_combat_linh_procs_heal_cap_and_apply_control_without_reviving() {
        let state = test_support::state();
        let mut ch = jade(11, json!(["linh", "linh", "linh"]));
        let mut player = player();
        let mut target = Effects::new();
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(1000, false),
            || 0.0,
        );
        assert_eq!(result.healed, 30);
        assert_eq!(player.hp, 530);
        assert_eq!(target["root"].until, 2500);
        assert_eq!(target["silence"].until, 3000);
        player.hp = 999;
        assert_eq!(
            apply_procs(
                &state,
                &mut ch,
                &mut player,
                &mut target,
                false,
                hit(11_000, false),
                || 0.0
            )
            .healed,
            1
        );
        assert_eq!(player.hp, 1000);
        player.hp = 0;
        let before = ch.clone();
        assert!(apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(50_000, true),
            || 0.0
        )
        .triggered
        .is_empty());
        assert_eq!(ch, before);
        assert_eq!(player.hp, 0);
    }

    #[test]
    fn jade_combat_target_procs_respect_effect_resistance_and_duration_scaling() {
        let state = test_support::state();
        let mut ch = jade(11, json!(["linh", "linh", "linh"]));
        let mut player = player();
        let mut target = Effects::new();
        let mut context = hit(1000, false);
        context.target_eff_res = 1.0;
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            context,
            || 0.0,
        );
        assert_eq!(result.triggered, ["linhTuyen"]);
        assert!(target.is_empty());
        context.target_eff_res = 0.5;
        context.eff_hit = 0.2;
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            context,
            || 0.0,
        );
        assert_eq!(result.triggered, ["dinhHon", "ngungThan"]);
        assert_eq!(target["root"].until, 1825);
        assert_eq!(target["silence"].until, 2100);
    }

    #[test]
    fn jade_combat_bleed_keeps_damage_basis_and_durable_kill_attribution() {
        let state = test_support::state();
        let mut ch = jade(3, json!(["sat"]));
        let mut player = player();
        let mut target = Effects::new();
        let result = apply_procs(
            &state,
            &mut ch,
            &mut player,
            &mut target,
            false,
            hit(1000, false),
            || 0.0,
        );
        assert_eq!(result.triggered, ["huyetKhe"]);
        assert_eq!(target["bleed"].until, 6000);
        let source = &target["bleed"].dot_sources[0];
        assert_eq!(source.account_id, 42);
        assert_eq!(source.attack, 1000.0);
        assert_eq!(source.dot_pct, 0.2);
        assert_eq!(source.power, 0.15);
        let saved = effects::serialize(&target, 1000);
        let mut restored = effects::restore(&state, &saved, 1500);
        let mut hp = 1000;
        let result = effects::tick(&state, &mut restored, &mut hp, 1000, 2000);
        assert_eq!(hp, 820);
        assert_eq!(result.dots[0].source_account_id, 42);
    }
}
