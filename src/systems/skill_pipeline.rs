//! Public skill-definition transformations, applied once before a cast is committed.
//!
//! The caller owns learned-skill/sect/selection validation and persistence. This module
//! only transforms a private clone, so delayed casts can retain the exact resolved
//! definition without mutating the shared skill catalogue or transforming it twice.
use serde_json::{json, Value};
use std::collections::BTreeSet;
use std::sync::OnceLock;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BienThucGroup {
    Single,
    Aoe,
    Summon,
    Ultimate,
}

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct EffectKind {
    pub dot: bool,
    pub cc: bool,
}

#[derive(Debug, Clone, Copy)]
pub struct SkillContext<'a> {
    pub learned_level: i64,
    pub ma_active: bool,
    pub tam_phap: &'a Value,
    pub bien_thuc: Option<i64>,
}

/// PUBLIC: base/Ma -> unlocked traits from the base skill -> active Tâm Pháp
/// rules in node-key order -> selected Biến Thức.
pub fn resolve_skill(base: &Value, context: SkillContext<'_>) -> Value {
    resolve_skill_with_effects(base, context, catalog_effect_kind)
}

/// The classification hook lets combat use its authoritative effect catalogue
/// while keeping this transformation independent of rooms, players, and storage.
pub fn resolve_skill_with_effects(
    base: &Value,
    context: SkillContext<'_>,
    effect_kind: impl Fn(&str) -> EffectKind,
) -> Value {
    let mut skill = base.clone();
    if context.ma_active {
        if let (Some(ma), Some(output)) = (
            base.get("ma").and_then(Value::as_object),
            skill.as_object_mut(),
        ) {
            for (key, value) in ma {
                if key != "id" {
                    output.insert(key.clone(), value.clone());
                }
            }
        }
    }
    let threshold = if base.get("type").and_then(Value::as_str) == Some("ultimate") {
        [3, 8]
    } else {
        [5, 15]
    };
    if let Some(traits) = base.get("traits").and_then(Value::as_array) {
        for (index, code) in traits.iter().enumerate() {
            if index < threshold.len() && context.learned_level >= threshold[index] {
                if let Some(code) = code.as_str() {
                    apply_trait(&mut skill, code, &effect_kind);
                }
            }
        }
    }
    apply_tam_phap(&mut skill, context.tam_phap, &effect_kind);
    if let Some(variant @ (0 | 1)) = context.bien_thuc {
        apply_bien_thuc(&mut skill, variant);
    }
    skill
}

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null => false,
        Value::Bool(value) => *value,
        Value::Number(value) => value.as_f64().is_some_and(|value| value != 0.0),
        Value::String(value) => !value.is_empty(),
        Value::Array(_) | Value::Object(_) => true,
    }
}

fn number_at(value: &Value, pointer: &str) -> Option<f64> {
    value.pointer(pointer).and_then(Value::as_f64)
}

fn multiply(value: &mut Value, pointer: &str, factor: f64, round: bool) {
    let Some(existing) = value.pointer_mut(pointer) else {
        return;
    };
    let Some(number) = existing.as_f64() else {
        return;
    };
    let result = number * factor;
    if result.is_finite() {
        *existing = if round {
            // All game durations/costs are non-negative. floor(x + 0.5)
            // also retains JavaScript Math.round semantics at the boundary.
            json!((result + 0.5).floor() as i64)
        } else {
            json!(result)
        };
    }
}

fn set_number(skill: &mut Value, key: &str, number: f64) {
    if number.is_finite() {
        if let Some(object) = skill.as_object_mut() {
            object.insert(key.to_string(), json!(number));
        }
    }
}

fn multiply_power(skill: &mut Value, factor: f64) {
    for pointer in [
        "/power",
        "/zone/power",
        "/summon/power",
        "/raise/power",
        "/leap/power",
    ] {
        multiply(skill, pointer, factor, false);
    }
}

fn multiply_area(skill: &mut Value, factor: f64) {
    match skill.pointer("/shape/kind").and_then(Value::as_str) {
        Some("circle") => multiply(skill, "/shape/radius", factor, false),
        Some("line" | "cone") => multiply(skill, "/shape/length", factor, false),
        _ => {}
    }
    multiply(skill, "/zone/radius", factor, false);
    multiply(skill, "/meteors/radius", factor, false);
}

fn multiply_summon_duration(skill: &mut Value, factor: f64) {
    multiply(skill, "/summon/durationMs", factor, true);
    multiply(skill, "/raise/durationMs", factor, true);
}

fn target_effect(effect: &Value) -> bool {
    effect
        .get("to")
        .or_else(|| effect.get("target"))
        .and_then(Value::as_str)
        == Some("target")
}

fn effect_kind_of(effect: &Value, classify: &impl Fn(&str) -> EffectKind) -> EffectKind {
    let mut kind = classify(effect.get("id").and_then(Value::as_str).unwrap_or_default());
    kind.dot |= effect.get("dot").is_some_and(truthy);
    kind.cc |= effect.get("cc").is_some_and(truthy);
    kind
}

fn is_target_dot(effect: &Value, classify: &impl Fn(&str) -> EffectKind) -> bool {
    target_effect(effect) && effect_kind_of(effect, classify).dot
}

fn is_target_cc(effect: &Value, classify: &impl Fn(&str) -> EffectKind) -> bool {
    target_effect(effect) && effect_kind_of(effect, classify).cc
}

fn for_effects(skill: &mut Value, mut apply: impl FnMut(&mut Value)) {
    if let Some(effects) = skill.get_mut("effects").and_then(Value::as_array_mut) {
        for effect in effects {
            apply(effect);
        }
    }
}

fn extend_effect_duration(effect: &mut Value, factor: f64) {
    multiply(effect, "/durationMs", factor, true);
}

fn merge_execute(skill: &mut Value, below: f64, mult: f64) {
    let existing = skill.get("execute");
    let existing_below = existing
        .and_then(|value| value.get("below"))
        .and_then(Value::as_f64)
        .unwrap_or(0.0);
    let existing_mult = existing
        .and_then(|value| value.get("mult"))
        .and_then(Value::as_f64)
        .unwrap_or(1.0);
    if let Some(object) = skill.as_object_mut() {
        object.insert(
            "execute".to_string(),
            json!({
                "below": existing_below.max(below),
                "mult": existing_mult + mult - 1.0
            }),
        );
    }
}

fn apply_trait(skill: &mut Value, code: &str, classify: &impl Fn(&str) -> EffectKind) {
    match code {
        "cuong" => {
            multiply_power(skill, 1.2);
            multiply(skill, "/heal", 1.2, false);
            multiply(skill, "/zone/heal", 1.2, false);
            for_effects(skill, |effect| multiply(effect, "/shieldPct", 1.2, false));
        }
        "toc" => multiply(skill, "/cooldownMs", 0.85, true),
        "quang" => {
            multiply_area(skill, 1.3);
            if skill.get("needTarget").is_some_and(truthy) {
                multiply(skill, "/range", 1.2, false);
            }
            for pointer in ["/dash", "/burst/r", "/bounce/r"] {
                multiply(skill, pointer, 1.3, false);
            }
        }
        "lien" => {
            if let Some(bounce) = skill.get_mut("bounce").and_then(Value::as_object_mut) {
                let count = bounce.get("n").and_then(Value::as_i64).unwrap_or(0) + 1;
                bounce.insert("n".to_string(), json!(count));
            } else if let Some(count) = number_at(skill, "/meteors/count") {
                if let Some(meteors) = skill.get_mut("meteors").and_then(Value::as_object_mut) {
                    meteors.insert("count".to_string(), json!((count * 1.3).ceil() as i64));
                }
            } else if skill.get("power").is_some_and(truthy) {
                let hits = skill.get("hits").and_then(Value::as_i64).unwrap_or(1);
                multiply(
                    skill,
                    "/power",
                    (hits as f64 + 1.0 / 3.0) / (hits as f64 + 1.0),
                    false,
                );
                if let Some(object) = skill.as_object_mut() {
                    object.insert("hits".to_string(), json!(hits + 1));
                    if !object.get("hitDelayMs").is_some_and(truthy) {
                        object.insert("hitDelayMs".to_string(), json!(260));
                    }
                }
            }
        }
        "an" => {
            if let Some(object) = skill.as_object_mut() {
                object.insert("imbue".to_string(), json!(true));
            }
        }
        "hap" => {
            let existing = skill
                .get("lifesteal")
                .and_then(Value::as_f64)
                .unwrap_or(0.0);
            set_number(skill, "lifesteal", existing + 0.1);
        }
        "bao" => {
            let existing = skill
                .get("critBonus")
                .and_then(Value::as_f64)
                .unwrap_or(0.0);
            set_number(skill, "critBonus", existing + 0.2);
        }
        "tru" => merge_execute(skill, 0.3, 1.5),
        "ho" => {
            let cooldown = skill
                .get("cooldownMs")
                .and_then(Value::as_f64)
                .unwrap_or(0.0);
            if let Some(object) = skill.as_object_mut() {
                let effects = object.entry("effects").or_insert_with(|| json!([]));
                if let Some(effects) = effects.as_array_mut() {
                    effects.push(json!({
                        "id": "shield",
                        "to": "self",
                        "durationMs": 5000,
                        "shieldPct": 0.08 * (cooldown / 8000.0).min(1.0)
                    }));
                }
            }
        }
        "tri" => {
            for_effects(skill, |effect| {
                if is_target_cc(effect, classify) {
                    extend_effect_duration(effect, 1.4);
                }
            });
        }
        "truong" => {
            for_effects(skill, |effect| {
                if !target_effect(effect) {
                    extend_effect_duration(effect, 1.4);
                }
            });
            multiply(skill, "/zone/durationMs", 1.4, true);
            multiply_summon_duration(skill, 1.4);
        }
        _ => {}
    }
}

fn skill_tags(skill: &Value, classify: &impl Fn(&str) -> EffectKind) -> BTreeSet<&'static str> {
    let mut tags = BTreeSet::from(["all"]);
    let power = skill.get("power").is_some_and(truthy);
    let shape = skill.pointer("/shape/kind").and_then(Value::as_str);
    if power && shape == Some("single") {
        tags.insert("single");
    }
    if (power && matches!(shape, Some("circle" | "line" | "cone")))
        || skill.get("zone").is_some_and(truthy)
        || skill.get("meteors").is_some_and(truthy)
    {
        tags.insert("aoe");
    }
    if skill.get("hits").and_then(Value::as_i64).unwrap_or(1) >= 2 {
        tags.insert("multi");
    }
    if let Some(effects) = skill.get("effects").and_then(Value::as_array) {
        if effects.iter().any(|effect| is_target_dot(effect, classify)) {
            tags.insert("dot");
        }
        if effects.iter().any(|effect| is_target_cc(effect, classify)) {
            tags.insert("cc");
        }
    }
    if skill.get("summon").is_some_and(truthy) || skill.get("raise").is_some_and(truthy) {
        tags.insert("summon");
    }
    if skill.get("type").and_then(Value::as_str) == Some("ultimate") {
        tags.insert("ult");
    }
    tags
}

/// PUBLIC: positive nodes on the current page, sorted by key; a node grants
/// its skill rule once regardless of its invested level.
pub fn active_tam_phap_rules(tam_phap: &Value) -> Vec<(&'static str, Value)> {
    let Some(pages) = tam_phap.get("pages") else {
        return Vec::new();
    };
    let current = tam_phap.get("cur").cloned().unwrap_or_else(|| json!(0));
    let page = match (&current, pages) {
        (Value::Number(index), Value::Array(pages)) => {
            index.as_u64().and_then(|index| pages.get(index as usize))
        }
        (Value::String(index), Value::Array(pages)) => index
            .parse::<usize>()
            .ok()
            .and_then(|index| pages.get(index)),
        (Value::Number(index), Value::Object(pages)) => pages.get(&index.to_string()),
        (Value::String(index), Value::Object(pages)) => pages.get(index),
        _ => None,
    };
    let Some(page) = page.and_then(Value::as_object) else {
        return Vec::new();
    };
    let mut keys: Vec<_> = page
        .iter()
        .filter_map(|(key, value)| {
            value
                .as_f64()
                .filter(|value| *value > 0.0)
                .map(|_| key.as_str())
        })
        .collect();
    keys.sort_unstable();
    keys.into_iter()
        .filter_map(|key| {
            let (name, rule) = match key {
                "tuyetSat" => ("tuyetSat", json!({"when":"single","power":1.06})),
                "baoLiet" => ("baoLiet", json!({"when":"aoe","power":1.05,"area":1.1})),
                "doanHon" => (
                    "doanHon",
                    json!({"when":"single","execute":{"below":0.3,"mult":1.25}}),
                ),
                "tranHon" => ("tranHon", json!({"when":"cc","ccDur":1.25})),
                "trienMien" => ("trienMien", json!({"when":"dot","dotDur":1.3})),
                "khoiLoi" => (
                    "khoiLoi",
                    json!({"when":"summon","power":1.1,"summonDur":1.3}),
                ),
                "huyenDieu" => ("huyenDieu", json!({"when":"ult","cd":0.85})),
                "thuatDao" => (
                    "thuatDao",
                    json!({"when":"all","cd":0.8,"mp":1.4,"paidPower":1.08}),
                ),
                "lienHoan" => ("lienHoan", json!({"when":"multi","power":1.05})),
                _ => return None,
            };
            Some((name, rule))
        })
        .collect()
}

fn apply_tam_phap(skill: &mut Value, tam_phap: &Value, classify: &impl Fn(&str) -> EffectKind) {
    let rules = active_tam_phap_rules(tam_phap);
    let tags = skill_tags(skill, classify);
    let paid = skill.get("mp").and_then(Value::as_f64).unwrap_or(0.0) > 0.0;
    let mut dot_duration = 1.0;
    for (_, rule) in rules {
        // The public network consumer extends DOT duration separately from the
        // generic skill-rule transformer. Do it here exactly once, on this clone.
        dot_duration *= rule.get("dotDur").and_then(Value::as_f64).unwrap_or(1.0);
        let when = rule.get("when").and_then(Value::as_str).unwrap_or("all");
        if !tags.contains(when) {
            continue;
        }
        if let Some(factor) = rule.get("power").and_then(Value::as_f64) {
            multiply_power(skill, factor);
        }
        if let Some(factor) = rule
            .get("paidPower")
            .and_then(Value::as_f64)
            .filter(|_| paid)
        {
            multiply_power(skill, factor);
            for_effects(skill, |effect| {
                if is_target_dot(effect, classify) {
                    multiply(effect, "/power", factor, false);
                }
            });
        }
        if let Some(factor) = rule.get("area").and_then(Value::as_f64) {
            multiply_area(skill, factor);
        }
        if let Some(factor) = rule.get("cd").and_then(Value::as_f64) {
            multiply(skill, "/cooldownMs", factor, true);
        }
        if let Some(factor) = rule.get("mp").and_then(Value::as_f64) {
            multiply(skill, "/mp", factor, true);
        }
        if let Some(factor) = rule.get("summonDur").and_then(Value::as_f64) {
            multiply_summon_duration(skill, factor);
        }
        if let Some(factor) = rule.get("ccDur").and_then(Value::as_f64) {
            for_effects(skill, |effect| {
                if is_target_cc(effect, classify) {
                    extend_effect_duration(effect, factor);
                }
            });
        }
        if let Some(execute) = rule.get("execute") {
            merge_execute(
                skill,
                execute.get("below").and_then(Value::as_f64).unwrap_or(0.0),
                execute.get("mult").and_then(Value::as_f64).unwrap_or(1.0),
            );
        }
    }
    if dot_duration != 1.0 {
        for_effects(skill, |effect| {
            if is_target_dot(effect, classify) {
                extend_effect_duration(effect, dot_duration);
            }
        });
    }
}

pub fn bien_thuc_group(skill: &Value) -> Option<BienThucGroup> {
    let tags = skill_tags(skill, &catalog_effect_kind);
    if tags.contains("ult") {
        Some(BienThucGroup::Ultimate)
    } else if tags.contains("summon") {
        Some(BienThucGroup::Summon)
    } else if tags.contains("aoe") {
        Some(BienThucGroup::Aoe)
    } else if tags.contains("single") {
        Some(BienThucGroup::Single)
    } else {
        None
    }
}

pub fn bien_thuc_slots(level: i64) -> usize {
    [50, 60, 70, 90]
        .into_iter()
        .filter(|milestone| level >= *milestone)
        .count()
        * 2
}

/// Selection is a durable mutation; transforms are consumed by both combat paths.
pub async fn handle_bien_thuc(
    state: &std::sync::Arc<crate::state::AppState>,
    account_id: u64,
    tx: &tokio::sync::mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if cmd != "bienThuc" {
        return false;
    }
    let result = state
        .mutate_persisted(|db| {
            let id = data["id"]
                .as_str()
                .ok_or_else(|| anyhow::anyhow!("Võ công không hợp lệ."))?;
            let variant = data["v"]
                .as_i64()
                .filter(|v| (-1..=1).contains(v))
                .ok_or_else(|| anyhow::anyhow!("Biến Thức không hợp lệ."))?;
            let ch = db
                .characters
                .get_mut(&account_id)
                .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
            let def = state
                .skills_catalog
                .get(id)
                .ok_or_else(|| anyhow::anyhow!("Võ công không tồn tại."))?;
            anyhow::ensure!(
                def["sect"] == ch["sect"]
                    && ch["skills"][id].as_i64().unwrap_or(0) > 0
                    && def["type"] != "passive"
                    && !def["basic"].is_object()
                    && ["power", "zone", "summon", "raise", "meteors"]
                        .iter()
                        .any(|k| def.get(*k).is_some_and(truthy)),
                "Võ công này chưa thể chọn Biến Thức."
            );
            if !ch["bienThuc"].is_object() {
                ch["bienThuc"] = json!({});
            }
            let slots = bien_thuc_slots(super::inventory_smith::character_level(ch));
            let choices = ch["bienThuc"].as_object_mut().unwrap();
            if variant < 0 {
                choices.remove(id);
            } else {
                anyhow::ensure!(
                    choices.contains_key(id) || choices.len() < slots,
                    "Đã dùng hết ô Biến Thức."
                );
                choices.insert(id.into(), json!(variant));
            }
            Ok(ch["bienThuc"].clone())
        })
        .await;
    match result {
        Ok(choices) => crate::ws::send_room_msg(tx, "me", json!({"bienThuc":choices})),
        Err(e) => crate::ws::reject_action(tx, &e.to_string()),
    }
    true
}

fn apply_bien_thuc(skill: &mut Value, variant: i64) {
    match (bien_thuc_group(skill), variant) {
        (Some(BienThucGroup::Single), 0) => {
            multiply_power(skill, 1.22);
            multiply(skill, "/cooldownMs", 1.3, true);
        }
        (Some(BienThucGroup::Single), 1) => {
            multiply_power(skill, 0.8);
            multiply(skill, "/cooldownMs", 0.8, true);
        }
        (Some(BienThucGroup::Aoe), 0) => {
            multiply_area(skill, 0.75);
            multiply_power(skill, 1.05);
        }
        (Some(BienThucGroup::Aoe), 1) => {
            multiply_area(skill, 1.35);
            multiply_power(skill, 0.85);
        }
        (Some(BienThucGroup::Summon), 0) => {
            multiply_summon_duration(skill, 1.3);
            multiply_power(skill, 0.77);
        }
        (Some(BienThucGroup::Summon), 1) => {
            multiply_power(skill, 1.12);
            multiply_summon_duration(skill, 0.8);
        }
        (Some(BienThucGroup::Ultimate), 0) => {
            multiply_power(skill, 1.2);
            multiply(skill, "/cooldownMs", 1.25, true);
        }
        (Some(BienThucGroup::Ultimate), 1) => {
            multiply_power(skill, 0.8);
            multiply(skill, "/cooldownMs", 0.8, true);
        }
        _ => {}
    }
}

fn catalog_effect_kind(id: &str) -> EffectKind {
    static CATALOG: OnceLock<Value> = OnceLock::new();
    let catalog = CATALOG.get_or_init(|| {
        serde_json::from_str(include_str!("../../data/tkl_full_mechanics.json"))
            .unwrap_or(Value::Null)
    });
    let definition = catalog.get("effects").and_then(|effects| {
        if let Some(effects) = effects.as_array() {
            effects
                .iter()
                .find(|effect| effect.get("id").and_then(Value::as_str) == Some(id))
        } else {
            effects.get(id)
        }
    });
    EffectKind {
        dot: definition
            .and_then(|effect| effect.get("dot"))
            .is_some_and(truthy),
        cc: matches!(id, "slow" | "hanKhi")
            || definition.is_some_and(|effect| {
                ["cc", "stun", "root", "silence"]
                    .into_iter()
                    .any(|flag| effect.get(flag).is_some_and(truthy))
            }),
    }
}

/// Resolve a private definition once at cast start from the canonical character.
/// Pulses retain this definition and learned level. Live combat stats, owner
/// liveness, room membership, and PvP permissions are checked on every hit.
pub fn resolve_for_character(base: &Value, character: &Value, ma_active: bool) -> Value {
    let id = base.get("id").and_then(Value::as_str).unwrap_or_default();
    resolve_skill(
        base,
        SkillContext {
            learned_level: character["skills"][id].as_i64().unwrap_or(1).max(1),
            ma_active,
            tam_phap: &character["tamPhap"],
            bien_thuc: character["bienThuc"][id].as_i64(),
        },
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    fn context<'a>(level: i64, tam_phap: &'a Value, variant: Option<i64>) -> SkillContext<'a> {
        SkillContext {
            learned_level: level,
            ma_active: false,
            tam_phap,
            bien_thuc: variant,
        }
    }

    fn close(value: &Value, pointer: &str, expected: f64) {
        let actual = value.pointer(pointer).and_then(Value::as_f64).unwrap();
        assert!(
            (actual - expected).abs() < 1e-9,
            "{pointer}: {actual} != {expected}"
        );
    }

    fn classify(id: &str) -> EffectKind {
        EffectKind {
            dot: matches!(id, "poison" | "burn"),
            cc: matches!(id, "stun" | "slow" | "hanKhi"),
        }
    }

    #[test]
    fn clones_catalog_and_keeps_original_traits_after_ma_override() {
        let base = json!({"id":"skill","power":1.0,"cooldownMs":8000,"shape":{"kind":"single"},"traits":["cuong","toc"],
            "ma":{"id":"wrong","power":2.0,"traits":["quang","quang"]}});
        let original = base.clone();
        let tam_phap = json!({});
        let mut context = context(15, &tam_phap, None);
        context.ma_active = true;
        let resolved = resolve_skill(&base, context);
        assert_eq!(base, original);
        assert_eq!(resolved["id"], "skill");
        close(&resolved, "/power", 2.4);
        close(&resolved, "/cooldownMs", 6800.0);
    }

    #[test]
    fn ordinary_and_ultimate_unlock_thresholds_are_exact() {
        let tam_phap = json!({});
        for (kind, first, second) in [("active", 5, 15), ("ultimate", 3, 8)] {
            let base = json!({"type":kind,"power":1.0,"cooldownMs":8000,"traits":["cuong","toc"]});
            close(
                &resolve_skill(&base, context(first - 1, &tam_phap, None)),
                "/power",
                1.0,
            );
            close(
                &resolve_skill(&base, context(first, &tam_phap, None)),
                "/power",
                1.2,
            );
            close(
                &resolve_skill(&base, context(second - 1, &tam_phap, None)),
                "/cooldownMs",
                8000.0,
            );
            close(
                &resolve_skill(&base, context(second, &tam_phap, None)),
                "/cooldownMs",
                6800.0,
            );
        }
    }

    #[test]
    fn pipeline_order_rounds_each_stage_and_only_once() {
        let base = json!({"power":1.0,"mp":10,"cooldownMs":999,"shape":{"kind":"single"},"traits":["toc"]});
        let tam_phap = json!({"cur":0,"pages":[{"thuatDao":5,"tuyetSat":9}]});
        let output = resolve_skill(&base, context(5, &tam_phap, Some(0)));
        close(&output, "/power", 1.0 * 1.08 * 1.06 * 1.22);
        close(&output, "/mp", 14.0);
        // 999*.85 -> 849; *.8 -> 679; *1.3 -> 883.
        close(&output, "/cooldownMs", 883.0);
    }

    #[test]
    fn active_page_only_positive_known_nodes_once_in_sorted_order() {
        let tam_phap = json!({"cur":1,"pages":[{"baoLiet":1},{"tuyetSat":99,"thuatDao":2,"trienMien":0,"unknown":1,"doanHon":-1}]});
        let names: Vec<_> = active_tam_phap_rules(&tam_phap)
            .into_iter()
            .map(|(name, _)| name)
            .collect();
        assert_eq!(names, vec!["thuatDao", "tuyetSat"]);
        let object_pages = json!({"cur":"a","pages":{"a":{"baoLiet":1}}});
        assert_eq!(active_tam_phap_rules(&object_pages)[0].0, "baoLiet");
    }

    #[test]
    fn generic_power_does_not_scale_heal_or_dot_but_paid_power_scales_dot() {
        let base = json!({"power":2.0,"heal":0.5,"mp":10,"shape":{"kind":"single"},"zone":{"power":0.3,"heal":0.1},
            "effects":[{"id":"burn","to":"target","durationMs":1000,"power":0.2},{"id":"regen","to":"self","power":0.1}]});
        let tam_phap = json!({"cur":0,"pages":[{"thuatDao":1,"trienMien":2}]});
        let output = resolve_skill_with_effects(&base, context(1, &tam_phap, Some(1)), classify);
        // Zone makes the Biến Thức group AOE, so the generic multiplier is .85.
        close(&output, "/power", 2.0 * 1.08 * 0.85);
        close(&output, "/zone/power", 0.3 * 1.08 * 0.85);
        close(&output, "/heal", 0.5);
        close(&output, "/zone/heal", 0.1);
        close(&output, "/effects/0/power", 0.216);
        close(&output, "/effects/0/durationMs", 1300.0);
        close(&output, "/effects/1/power", 0.1);
    }

    #[test]
    fn area_changes_radius_or_length_without_width_range_or_impact() {
        let tam_phap = json!({"cur":0,"pages":[{"baoLiet":1}]});
        let base = json!({"power":1.0,"needTarget":true,"range":7.0,"traits":["quang"],"shape":{"kind":"line","length":5.0,"width":1.2},
            "zone":{"radius":2.0},"meteors":{"radius":4.0,"impact":1.4,"count":7}});
        let output = resolve_skill(&base, context(5, &tam_phap, Some(1)));
        close(&output, "/shape/length", 5.0 * 1.3 * 1.1 * 1.35);
        close(&output, "/zone/radius", 2.0 * 1.3 * 1.1 * 1.35);
        close(&output, "/meteors/radius", 4.0 * 1.3 * 1.1 * 1.35);
        close(&output, "/shape/width", 1.2);
        close(&output, "/range", 8.4);
        close(&output, "/meteors/impact", 1.4);
    }

    #[test]
    fn group_priority_is_ultimate_then_summon_then_aoe_then_single() {
        let mut base = json!({"type":"ultimate","power":1.0,"shape":{"kind":"single"},"zone":{"power":1.0,"radius":2.0},
            "summon":{"power":1.0,"durationMs":1000},"cooldownMs":1000});
        let tam_phap = json!({});
        assert_eq!(bien_thuc_group(&base), Some(BienThucGroup::Ultimate));
        let output = resolve_skill(&base, context(1, &tam_phap, Some(0)));
        close(&output, "/summon/durationMs", 1000.0);
        close(&output, "/zone/radius", 2.0);
        close(&output, "/cooldownMs", 1250.0);
        base["type"] = json!("active");
        assert_eq!(bien_thuc_group(&base), Some(BienThucGroup::Summon));
        let output = resolve_skill(&base, context(1, &tam_phap, Some(0)));
        close(&output, "/summon/durationMs", 1300.0);
        close(&output, "/power", 0.77);
        base.as_object_mut().unwrap().remove("summon");
        assert_eq!(bien_thuc_group(&base), Some(BienThucGroup::Aoe));
        base.as_object_mut().unwrap().remove("zone");
        assert_eq!(bien_thuc_group(&base), Some(BienThucGroup::Single));
    }

    #[test]
    fn cc_dot_and_non_target_duration_are_distinct() {
        let base = json!({"traits":["tri","truong"],"zone":{"durationMs":1000},"summon":{"durationMs":1000},"raise":{"durationMs":1000},
            "effects":[{"id":"stun","to":"target","durationMs":1000},{"id":"burn","to":"target","durationMs":1000},
                {"id":"regen","to":"self","durationMs":1000}]});
        let tam_phap = json!({"cur":0,"pages":[{"tranHon":1,"trienMien":1}]});
        let output = resolve_skill_with_effects(&base, context(15, &tam_phap, None), classify);
        close(&output, "/effects/0/durationMs", 1750.0);
        close(&output, "/effects/1/durationMs", 1300.0);
        close(&output, "/effects/2/durationMs", 1400.0);
        close(&output, "/zone/durationMs", 1400.0);
        close(&output, "/summon/durationMs", 1400.0);
        close(&output, "/raise/durationMs", 1400.0);
    }

    #[test]
    fn chained_trait_respects_bounce_then_meteors_then_hits_priority() {
        let tam_phap = json!({});
        let base = json!({"power":2.0,"traits":["lien"],"bounce":{"n":2},"meteors":{"count":7}});
        let output = resolve_skill(&base, context(5, &tam_phap, None));
        close(&output, "/bounce/n", 3.0);
        close(&output, "/meteors/count", 7.0);
        assert!(output.get("hits").is_none());
        let base = json!({"power":2.0,"traits":["lien"],"meteors":{"count":7}});
        close(
            &resolve_skill(&base, context(5, &tam_phap, None)),
            "/meteors/count",
            10.0,
        );
        let base = json!({"power":2.0,"traits":["lien"]});
        let output = resolve_skill(&base, context(5, &tam_phap, None));
        close(&output, "/power", 4.0 / 3.0);
        close(&output, "/hits", 2.0);
        close(&output, "/hitDelayMs", 260.0);
    }

    #[test]
    fn execute_merges_threshold_max_and_incremental_multiplier() {
        let base = json!({"power":1.0,"shape":{"kind":"single"},"traits":["tru"],"execute":{"below":0.4,"mult":2.0}});
        let tam_phap = json!({"cur":0,"pages":[{"doanHon":1}]});
        let output = resolve_skill(&base, context(5, &tam_phap, None));
        close(&output, "/execute/below", 0.4);
        close(&output, "/execute/mult", 2.75);
    }

    #[test]
    fn slots_follow_exact_four_public_milestones() {
        for (level, slots) in [
            (0, 0),
            (49, 0),
            (50, 2),
            (59, 2),
            (60, 4),
            (69, 4),
            (70, 6),
            (89, 6),
            (90, 8),
            (500, 8),
        ] {
            assert_eq!(bien_thuc_slots(level), slots);
        }
    }

    #[test]
    fn invalid_variant_is_noop_and_zero_mp_does_not_gain_paid_power() {
        let tam_phap = json!({"cur":0,"pages":[{"thuatDao":1}]});
        let base = json!({"power":1.0,"mp":0,"shape":{"kind":"single"},"cooldownMs":1000});
        let output = resolve_skill(&base, context(1, &tam_phap, Some(-1)));
        close(&output, "/power", 1.0);
        close(&output, "/mp", 0.0);
        close(&output, "/cooldownMs", 800.0);
    }

    #[test]
    fn runtime_shape_kind_matches_real_catalog_and_transforms_bien_thuc() {
        let base = json!({"power":1.0,"cooldownMs":1000,"shape":{"kind":"single"}});
        let tp = json!({});
        assert_eq!(bien_thuc_group(&base), Some(BienThucGroup::Single));
        let changed = resolve_skill(&base, context(1, &tp, Some(0)));
        close(&changed, "/power", 1.22);
        close(&changed, "/cooldownMs", 1300.0);
        let base = json!({"power":1.0,"shape":{"kind":"circle","radius":2.0},"traits":["quang"]});
        let changed = resolve_skill(&base, context(5, &tp, Some(1)));
        close(&changed, "/shape/radius", 2.0 * 1.3 * 1.35);
    }

    #[test]
    fn catalog_cc_uses_stun_root_silence_flags_and_keeps_dot_separate() {
        for id in ["stun", "root", "silence", "slow", "hanKhi"] {
            assert!(
                catalog_effect_kind(id).cc,
                "catalog CC classification for {id}"
            );
        }
        let base = json!({"traits":["tri"],
            "effects":[{"id":"stun","to":"target","durationMs":1000},
                {"id":"burn","to":"target","durationMs":1000}]});
        let tp = json!({"cur":0,"pages":[{"tranHon":1}]});
        let changed = resolve_skill(&base, context(5, &tp, None));
        close(&changed, "/effects/0/durationMs", 1750.0);
        close(&changed, "/effects/1/durationMs", 1000.0);
    }

    #[test]
    fn character_adapter_uses_learned_level_current_page_and_variant() {
        let base = json!({"id":"probe","power":1.0,"shape":{"kind":"single"},"traits":["cuong"],"ma":{"power":2.0}});
        let ch = json!({"skills":{"probe":5},"tamPhap":{"cur":1,"pages":[{},{"tuyetSat":1}]},"bienThuc":{"probe":0}});
        close(
            &resolve_for_character(&base, &ch, true),
            "/power",
            2.0 * 1.2 * 1.06 * 1.22,
        );
        close(&base, "/power", 1.0);
    }
}
