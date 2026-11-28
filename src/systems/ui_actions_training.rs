//! Tu Tâm pool arithmetic and public automatic-war slot selection.
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};

const DAY: i64 = 86_400_000;
const VN: i64 = 25_200_000;
const GIFT: i64 = 1_800_000;
const CAP: i64 = 18_000_000;

fn day(now: i64) -> i64 {
    now.saturating_add(VN).div_euclid(DAY)
}

fn end(ch: &Value) -> i64 {
    let effects: Vec<_> = if let Some(effects) = ch["effects"].as_array() {
        effects.iter().collect()
    } else if let Some(effects) = ch["effects"].as_object() {
        effects.values().collect()
    } else {
        Vec::new()
    };
    effects
        .into_iter()
        .filter(|effect| effect["id"] == "tuTam")
        .filter_map(|effect| effect["ends"].as_i64().or_else(|| effect["until"].as_i64()))
        .max()
        .unwrap_or(0)
        .max(ch["svTuTamUntil"].as_i64().unwrap_or(0))
}

pub(super) fn active(ch: &Value, now: i64) -> bool {
    end(ch) > now
}

fn remaining(ch: &Value, now: i64) -> i64 {
    end(ch).saturating_sub(now).clamp(0, CAP)
}

fn remove_effect(ch: &mut Value) {
    if let Some(effects) = ch["effects"].as_array_mut() {
        effects.retain(|effect| effect["id"] != "tuTam");
    }
    if let Some(effects) = ch["effects"].as_object_mut() {
        effects.retain(|_, effect| effect["id"] != "tuTam");
    }
    ch["svTuTamUntil"] = json!(0);
}

/// The private expiry survives normal room-effect serialization. Keep the
/// public effect in the live fighter as well so buff displays and logout saves
/// use the same authoritative timer even when no catalog modifier is needed.
pub(super) fn sync_live(ch: &Value, player: &mut crate::state::PlayerRoomEntity, now: i64) {
    sync_effects(ch, &mut player.effects, now);
}

pub(super) fn sync_effects(
    ch: &Value,
    effects: &mut crate::systems::combat_effects::Effects,
    now: i64,
) -> bool {
    let until = end(ch);
    let expected = (until > now).then_some(until);
    if effects.get("tuTam").map(|effect| effect.until) == expected {
        return false;
    }
    if until > now {
        effects.insert(
            "tuTam".into(),
            crate::systems::combat_effects::CombatEffect {
                id: "tuTam".into(),
                until,
                stacks: 1,
                shield: 0.0,
                next_tick: 0,
                dot_sources: Vec::new(),
            },
        );
    } else {
        effects.remove("tuTam");
    }
    true
}

/// Public tuTam.ut: thirty minutes per elapsed server day, at most five hours
/// across the stored pool and the currently running effect. Clock rollback
/// never grants a daily gift or resets the escalating purchase price.
pub(super) fn prepare(ch: &mut Value, now: i64) -> Result<bool> {
    ensure!(now >= 0, "Đồng hồ Tu Tâm không hợp lệ.");
    let today = day(now);
    let running = remaining(ch, now);
    let previous_end = end(ch);
    let old_private_end = ch.get("svTuTamUntil").cloned();
    let old_effects = ch.get("effects").cloned();
    let old = ch["tuTam"].clone();
    let previous = old["d"].as_i64().unwrap_or(today.saturating_sub(1));
    let elapsed = today.saturating_sub(previous).max(0);
    let stored = old["ms"].as_i64().unwrap_or(0).clamp(0, CAP);
    let next = stored
        .saturating_add(elapsed.saturating_mul(GIFT))
        .min(CAP - running);
    if !ch["tuTam"].is_object() {
        ch["tuTam"] = json!({});
    }
    ch["tuTam"]["d"] = json!(today.max(previous));
    ch["tuTam"]["ms"] = json!(next);
    if today > previous || old.is_null() {
        ch["tuTam"]["b"] = json!(0);
    }
    if previous_end > 0 && running == 0 {
        remove_effect(ch);
    } else if running > 0 {
        ch["svTuTamUntil"] = json!(previous_end);
        if ch["effects"].is_null() {
            ch["effects"] = json!([]);
        }
        if let Some(effects) = ch["effects"].as_array_mut() {
            if !effects.iter().any(|effect| effect["id"] == "tuTam") {
                effects.push(json!({"id":"tuTam","ends":previous_end,"until":previous_end}));
            }
        } else if let Some(effects) = ch["effects"].as_object_mut() {
            effects.insert(
                "tuTam".into(),
                json!({"id":"tuTam","ends":previous_end,"until":previous_end}),
            );
        }
    }
    Ok(ch["tuTam"] != old
        || old_private_end != ch.get("svTuTamUntil").cloned()
        || old_effects != ch.get("effects").cloned()
        || (previous_end > 0 && running == 0))
}

pub(super) fn transaction(ch: &mut Value, data: &Value, now: i64) -> Result<()> {
    let mut next = ch.clone();
    prepare(&mut next, now)?;
    let stored = next["tuTam"]["ms"].as_i64().unwrap_or(0);
    let running = remaining(&next, now);
    match data["act"].as_str() {
        Some("on") if running > 0 => {}
        Some("on") => {
            ensure!(stored > 0, "Tu Tâm đã hết thời gian tích lũy.");
            remove_effect(&mut next);
            if !next["effects"].is_array() {
                ensure!(next["effects"].is_null(), "Dữ liệu hiệu ứng không hợp lệ.");
                next["effects"] = json!([]);
            }
            next["effects"].as_array_mut().unwrap().push(json!({
                "id":"tuTam","ends":now.saturating_add(stored)
            }));
            next["svTuTamUntil"] = json!(now.saturating_add(stored));
            next["tuTam"]["ms"] = json!(0);
        }
        Some("off") => {
            remove_effect(&mut next);
            next["tuTam"]["ms"] = json!(stored.saturating_add(running).min(CAP));
        }
        Some("buy") => {
            ensure!(stored + running + GIFT <= CAP, "Thời gian Tu Tâm đã đầy.");
            let purchases = next["tuTam"]["b"].as_i64().unwrap_or(0);
            ensure!(
                (0..=1_000_000).contains(&purchases),
                "Dữ liệu mua Tu Tâm không hợp lệ."
            );
            let price = 50 + 10 * purchases;
            let balance = next["wallet"]["ngoc"].as_i64().unwrap_or(0);
            ensure!(balance >= price, "Không đủ Tiên Ngọc.");
            next["wallet"]["ngoc"] = json!(balance - price);
            next["tuTam"]["b"] = json!(purchases + 1);
            next["tuTam"]["ms"] = json!(stored + GIFT);
        }
        Some("away") => {
            ensure!(
                next["auto"] == true,
                "Hãy bật tự động đánh trước khi thoát treo máy."
            );
            if !next["autoCfg"].is_object() {
                next["autoCfg"] = json!({});
            }
            next["autoCfg"]["away"] = json!(true);
        }
        _ => return Err(anyhow!("Thao tác Tu Tâm không hợp lệ.")),
    }
    *ch = next;
    Ok(())
}

pub(super) fn war_settings(ch: &mut Value, data: &Value) -> Result<()> {
    let slots = data["s"]
        .as_array()
        .filter(|slots| slots.len() <= 3)
        .ok_or_else(|| anyhow!("Danh sách giờ chiến trường không hợp lệ."))?;
    let ticket = data["tk"]
        .as_bool()
        .ok_or_else(|| anyhow!("Cài đặt quân lệnh không hợp lệ."))?;
    let mut selected = Vec::new();
    for slot in slots {
        let slot = slot
            .as_u64()
            .filter(|slot| *slot < 3)
            .ok_or_else(|| anyhow!("Giờ chiến trường không hợp lệ."))?;
        ensure!(!selected.contains(&slot), "Giờ chiến trường bị trùng.");
        selected.push(slot);
    }
    selected.sort_unstable();
    ch["warAuto"] = json!({"s":selected,"tk":ticket});
    Ok(())
}

/// Returns the public schedule's start only during its five-minute signup
/// window. The caller must issue the ordinary authoritative warJoin action;
/// this helper grants no admission and spends no ticket by itself.
pub(super) fn automatic_war(ch: &Value, now: i64) -> Option<i64> {
    let today = day(now);
    for (slot, offset) in [54_000_000, 73_800_000, 84_900_000].into_iter().enumerate() {
        let start = today
            .checked_mul(DAY)?
            .checked_add(offset)?
            .checked_sub(VN)?;
        if now < start - 300_000 || now >= start {
            continue;
        }
        if !ch["warAuto"]["s"]
            .as_array()?
            .iter()
            .any(|n| n.as_u64() == Some(slot as u64))
        {
            continue;
        }
        if ch["_war"]["round"].as_i64() == Some(start)
            || ch["warDay"]["match"].as_i64() == Some(start)
            || ch["svWarAutoStart"].as_i64() == Some(start)
        {
            return None;
        }
        let date = chrono::DateTime::from_timestamp_millis(now.saturating_add(VN))?
            .format("%Y-%m-%d")
            .to_string();
        let free = ch["warDay"]["day"] != date || ch["warDay"]["used"].as_i64().unwrap_or(0) < 1;
        return (free || ch["warAuto"]["tk"] == true).then_some(start);
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;
    const NOW: i64 = 1_795_885_200_000;

    #[test]
    fn daily_pool_pause_resume_price_and_capacity_follow_public_rules() {
        let mut ch = json!({"effects":[],"wallet":{"ngoc":500}});
        transaction(&mut ch, &json!({"act":"on"}), NOW).unwrap();
        assert_eq!(remaining(&ch, NOW), GIFT);
        transaction(&mut ch, &json!({"act":"off"}), NOW + 1000).unwrap();
        assert_eq!(ch["tuTam"]["ms"], GIFT - 1000);
        transaction(&mut ch, &json!({"act":"off"}), NOW + 1000).unwrap();
        assert_eq!(ch["tuTam"]["ms"], GIFT - 1000);
        transaction(&mut ch, &json!({"act":"buy"}), NOW + 1000).unwrap();
        transaction(&mut ch, &json!({"act":"buy"}), NOW + 1000).unwrap();
        assert_eq!(ch["wallet"]["ngoc"], 390);
        prepare(&mut ch, NOW + 20 * DAY).unwrap();
        assert_eq!(ch["tuTam"]["ms"], CAP);
        let before = ch.clone();
        assert!(transaction(&mut ch, &json!({"act":"buy"}), NOW + 20 * DAY).is_err());
        assert_eq!(ch, before);
    }

    #[test]
    fn rollback_and_invalid_war_slots_grant_nothing() {
        let mut ch = json!({"effects":[],"wallet":{"ngoc":100}});
        prepare(&mut ch, NOW).unwrap();
        transaction(&mut ch, &json!({"act":"buy"}), NOW).unwrap();
        let before = ch.clone();
        prepare(&mut ch, NOW - DAY).unwrap();
        assert_eq!(ch, before);
        assert!(war_settings(&mut ch, &json!({"s":[1,1],"tk":false})).is_err());
        assert!(war_settings(&mut ch, &json!({"s":[3],"tk":false})).is_err());
        war_settings(&mut ch, &json!({"s":[2,0],"tk":true})).unwrap();
        assert_eq!(ch["warAuto"], json!({"s":[0,2],"tk":true}));
    }
}
