//! Public preset UIDs with explicit local atomic-swap semantics for edge cases.
//! Missing entries reject the whole request; omitted slots stay equipped.
use super::{bag_capacity, character_level, GEAR_SET_SLOTS};
use crate::state::AppState;
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};

pub(super) fn unique_owned_uid(ch: &Value, uid: &str) -> anyhow::Result<()> {
    let count = ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .chain(
            ch["equipment"]
                .as_object()
                .into_iter()
                .flat_map(|eq| eq.values()),
        )
        .chain(ch["bank"]["items"].as_array().into_iter().flatten())
        .filter(|item| item["uid"].as_str() == Some(uid))
        .count();
    anyhow::ensure!(count == 1, "Không sở hữu duy nhất trang bị này.");
    Ok(())
}

/// Moves keep their identity so saved presets and pending reforge UIDs remain
/// valid after taking off a piece or putting it through the bank.
pub(super) fn insert_existing_gear(
    state: &AppState,
    ch: &mut Value,
    item: Value,
) -> anyhow::Result<()> {
    let id = item["id"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Trang bị không hợp lệ."))?;
    let uid = item["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty() && uid.len() <= 128)
        .ok_or_else(|| anyhow::anyhow!("UID trang bị không hợp lệ."))?;
    anyhow::ensure!(
        state
            .items_catalog
            .get(id)
            .is_some_and(|def| def["kind"] == "gear")
            && item.get("qty").is_none_or(|qty| qty.as_i64() == Some(1)),
        "Trang bị không hợp lệ."
    );
    let inventory = ch["inventory"]
        .as_array()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    anyhow::ensure!(inventory.len() < bag_capacity(state, ch), "Túi đồ đã đầy.");
    anyhow::ensure!(
        !inventory
            .iter()
            .chain(
                ch["equipment"]
                    .as_object()
                    .into_iter()
                    .flat_map(|eq| eq.values())
            )
            .chain(ch["bank"]["items"].as_array().into_iter().flatten())
            .any(|owned| owned["uid"].as_str() == Some(uid)),
        "Dữ liệu vật phẩm có UID bị trùng."
    );
    ch["inventory"].as_array_mut().unwrap().push(item);
    Ok(())
}

pub(super) fn equip(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let uid = data["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty() && uid.len() <= 128)
        .ok_or_else(|| anyhow::anyhow!("UID trang bị không hợp lệ."))?;
    unique_owned_uid(ch, uid)?;
    let inventory = ch["inventory"]
        .as_array()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    let index = inventory
        .iter()
        .position(|item| item["uid"] == uid)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy trang bị trong túi."))?;
    let item = &inventory[index];
    let id = item["id"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Trang bị không hợp lệ."))?;
    let def = state
        .items_catalog
        .get(id)
        .ok_or_else(|| anyhow::anyhow!("Trang bị không tồn tại."))?;
    let jade = id == "macNgoc" || id.starts_with("macNgoc_");
    let slot = if jade {
        "jade"
    } else {
        def["slot"]
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("Ô trang bị không hợp lệ."))?
    };
    if jade {
        anyhow::ensure!(
            def["kind"] == "gear"
                && item.get("qty").is_none_or(|qty| qty.as_i64() == Some(1))
                && character_level(ch) >= def["reqLevel"].as_i64().unwrap_or(0),
            "Không thể trang bị Mặc Ngọc này."
        );
    } else {
        validate_item(state, ch, item, slot, true)?;
    }
    let equipment = ch["equipment"]
        .as_object()
        .ok_or_else(|| anyhow::anyhow!("Dữ liệu trang bị không hợp lệ."))?;
    let old = equipment.get(slot).filter(|item| !item.is_null()).cloned();
    anyhow::ensure!(
        old.as_ref().is_none_or(Value::is_object),
        "Dữ liệu trang bị không hợp lệ."
    );
    anyhow::ensure!(
        inventory.len() - 1 + usize::from(old.is_some()) <= bag_capacity(state, ch),
        "Túi đồ đã đầy."
    );
    let item = ch["inventory"].as_array_mut().unwrap().remove(index);
    ch["equipment"][slot] = item;
    if let Some(old) = old {
        ch["inventory"].as_array_mut().unwrap().push(old);
    }
    crate::ws::record_quest_event(state, ch, "equip");
    Ok(())
}

pub(super) fn unequip(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let slot = data["slot"]
        .as_str()
        .filter(|slot| GEAR_SET_SLOTS.contains(slot) || ["jade", "head", "earring"].contains(slot))
        .ok_or_else(|| anyhow::anyhow!("Ô trang bị không hợp lệ."))?;
    let Some(item) = ch["equipment"]
        .as_object()
        .and_then(|eq| eq.get(slot))
        .filter(|item| !item.is_null())
    else {
        return Ok(());
    };
    let uid = item["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty())
        .ok_or_else(|| anyhow::anyhow!("UID trang bị không hợp lệ."))?;
    unique_owned_uid(ch, uid)?;
    let mut next = ch.clone();
    let item = next["equipment"]
        .as_object_mut()
        .unwrap()
        .remove(slot)
        .unwrap();
    insert_existing_gear(state, &mut next, item)?;
    *ch = next;
    Ok(())
}

fn slot_open(ch: &Value, slot: &str) -> bool {
    // Public maps.js He/Be: legacy ownership can retain an unlocked slot.
    let at = match slot {
        "weapon" => 0,
        "robe" => 1,
        "boots" => 2,
        "belt" => 3,
        "pendant" => 4,
        "wrist" => 5,
        "ring" => 7,
        "artifact" => 8,
        _ => return false,
    };
    character_level(ch) >= at
        || ch["legacyGearSlots"]
            .as_array()
            .is_some_and(|slots| slots.iter().any(|v| v.as_str() == Some(slot)))
}

fn validate_item(
    state: &AppState,
    ch: &Value,
    item: &Value,
    slot: &str,
    incoming: bool,
) -> anyhow::Result<()> {
    let id = item["id"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Trang bị trong bộ không hợp lệ."))?;
    let def = state
        .items_catalog
        .get(id)
        .ok_or_else(|| anyhow::anyhow!("Trang bị trong bộ không tồn tại."))?;
    anyhow::ensure!(
        item.is_object()
            && item["uid"].as_str().is_some_and(|uid| !uid.is_empty())
            && item.get("qty").is_none_or(|n| n.as_i64() == Some(1))
            && def["kind"] == "gear"
            && def["slot"].as_str() == Some(slot)
            && !id.starts_with("macNgoc"),
        "Trang bị không đúng ô hoặc dữ liệu không hợp lệ."
    );
    if incoming {
        anyhow::ensure!(slot_open(ch, slot), "Ô trang bị này chưa mở.");
        anyhow::ensure!(
            character_level(ch) >= def["reqLevel"].as_i64().unwrap_or(0)
                && def["sect"]
                    .as_str()
                    .is_none_or(|sect| ch["sect"].as_str() == Some(sect)),
            "Chưa đủ cấp hoặc không đúng môn phái để mặc bộ này."
        );
    }
    // A lock protects against destructive operations. Equipping moves the same
    // owned instance, preserving its UID, binding, lock, rolls and sockets.
    Ok(())
}

pub(super) fn use_gear_set(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let index = data["i"]
        .as_u64()
        .filter(|i| *i < 3)
        .ok_or_else(|| anyhow::anyhow!("Bộ trang bị không hợp lệ."))? as usize;
    let preset = ch["gearSets"]
        .as_array()
        .and_then(|sets| sets.get(index))
        .and_then(Value::as_object)
        .ok_or_else(|| anyhow::anyhow!("Chưa lưu bộ trang bị này."))?;
    let inv = ch["inventory"]
        .as_array()
        .ok_or_else(|| anyhow::anyhow!("Dữ liệu túi đồ không hợp lệ."))?;
    let eq = ch["equipment"]
        .as_object()
        .ok_or_else(|| anyhow::anyhow!("Dữ liệu trang bị không hợp lệ."))?;
    let mut seen = HashSet::new();
    let mut bag_by_uid = HashMap::new();
    for (position, item) in inv.iter().enumerate() {
        if let Some(uid) = item["uid"].as_str().filter(|uid| !uid.is_empty()) {
            anyhow::ensure!(seen.insert(uid), "Dữ liệu vật phẩm có UID bị trùng.");
            bag_by_uid.insert(uid, position);
        }
    }
    for item in eq.values() {
        if let Some(uid) = item["uid"].as_str().filter(|uid| !uid.is_empty()) {
            anyhow::ensure!(seen.insert(uid), "Dữ liệu vật phẩm có UID bị trùng.");
        }
    }
    let mut requested = HashSet::new();
    let mut take = HashSet::new();
    let mut replacements = Vec::new();
    for slot in GEAR_SET_SLOTS {
        let Some(value) = preset.get(slot) else {
            continue;
        };
        let uid = value
            .as_str()
            .filter(|uid| !uid.is_empty())
            .ok_or_else(|| anyhow::anyhow!("UID trong bộ trang bị không hợp lệ."))?;
        anyhow::ensure!(requested.insert(uid), "Một vật phẩm bị chọn cho nhiều ô.");
        let current = eq.get(slot).filter(|item| !item.is_null());
        if let Some(item) = current.filter(|item| item["uid"].as_str() == Some(uid)) {
            validate_item(state, ch, item, slot, true)?;
            continue;
        }
        let position = bag_by_uid.get(uid).copied().ok_or_else(|| {
            anyhow::anyhow!("Một trang bị đã lưu không còn trong túi hoặc đang mặc.")
        })?;
        let item = &inv[position];
        validate_item(state, ch, item, slot, true)?;
        if let Some(old) = current {
            validate_item(state, ch, old, slot, false)?;
        }
        take.insert(position);
        replacements.push((slot, item.clone(), current.cloned()));
    }
    anyhow::ensure!(!requested.is_empty(), "Bộ trang bị đang rỗng.");
    // Evaluate final capacity after removing every incoming instance, so a
    // full bag can atomically exchange all eight slots without overflow.
    let displaced = replacements
        .iter()
        .filter(|(_, _, old)| old.is_some())
        .count();
    let final_len = inv.len() - take.len() + displaced;
    anyhow::ensure!(final_len <= bag_capacity(state, ch), "Túi đồ đã đầy.");
    if replacements.is_empty() {
        return Ok(());
    }
    let mut next_inv: Vec<Value> = inv
        .iter()
        .enumerate()
        .filter(|(position, _)| !take.contains(position))
        .map(|(_, item)| item.clone())
        .collect();
    let mut next_eq = eq.clone();
    for (slot, item, old) in replacements {
        next_eq.insert(slot.to_owned(), item);
        if let Some(old) = old {
            next_inv.push(old);
        }
    }
    ch["inventory"] = json!(next_inv);
    ch["equipment"] = json!(next_eq);
    crate::ws::record_quest_event(state, ch, "equip");
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn character() -> Value {
        json!({"realm":1,"layer":1,"sect":"thaiHu","inventory":[],"equipment":{},
            "gearSets":[{}, {}, {}],"wallet":{"ngoc":7},"linhThach":19})
    }

    #[test]
    fn individual_equip_uses_the_same_public_slot_unlocks_as_presets() {
        let state = crate::state::test_support::state();
        for (slot, unlock) in [
            ("robe", 1),
            ("boots", 2),
            ("belt", 3),
            ("pendant", 4),
            ("wrist", 5),
            ("ring", 7),
            ("artifact", 8),
        ] {
            let mut ch = character();
            ch["realm"] = json!(0);
            ch["layer"] = json!(unlock);
            ch["inventory"] =
                json!([{"id":format!("{slot}_1"),"uid":"piece","qty":1,"locked":true}]);
            let before = ch.clone();
            assert!(
                equip(
                    &state,
                    &mut ch,
                    &json!({"uid":"piece","slot":"weapon","level":99})
                )
                .is_err(),
                "{slot}"
            );
            assert_eq!(ch, before);
            ch["layer"] = json!(unlock + 1);
            equip(&state, &mut ch, &json!({"uid":"piece"})).unwrap();
            assert_eq!(ch["equipment"][slot]["uid"], "piece");
            assert_eq!(ch["equipment"][slot]["locked"], true);
        }
        let mut ch = character();
        ch["realm"] = json!(0);
        ch["inventory"] = json!([{"id":"artifact_1","uid":"legacy","qty":1}]);
        ch["legacyGearSlots"] = json!(["artifact"]);
        equip(&state, &mut ch, &json!({"uid":"legacy"})).unwrap();
        assert_eq!(ch["equipment"]["artifact"]["uid"], "legacy");
    }

    #[test]
    fn equip_and_unequip_preserve_saved_uids_and_reject_ambiguous_ownership_and_full_bags() {
        let state = crate::state::test_support::state();
        let item = json!({"id":"wp_thaiHu_1","uid":"saved-piece","qty":1,"q":4,"plus":7,"bound":true,"locked":true,"sock":["gem_kim_1"],"aff":[["crit",0.02]]});
        let mut ch = character();
        ch["equipment"]["weapon"] = item.clone();
        ch["gearSets"][0] = json!({"weapon":"saved-piece"});
        unequip(&state, &mut ch, &json!({"slot":"weapon"})).unwrap();
        assert_eq!(ch["inventory"], json!([item]));
        use_gear_set(&state, &mut ch, &json!({"i":0})).unwrap();
        assert_eq!(ch["equipment"]["weapon"], item);
        let before = ch.clone();
        for i in 0..64 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"hoiKhiDan","uid":format!("full-{i}"),"qty":99}));
        }
        let full = ch.clone();
        assert!(unequip(&state, &mut ch, &json!({"slot":"weapon"})).is_err());
        assert_eq!(ch, full);
        ch = before;
        ch["bank"] = json!({"items":[item]});
        let duplicate = ch.clone();
        assert!(unequip(&state, &mut ch, &json!({"slot":"weapon"})).is_err());
        assert_eq!(ch, duplicate);
        ch["equipment"] = json!({});
        ch["inventory"] = json!([item]);
        let duplicate = ch.clone();
        assert!(equip(&state, &mut ch, &json!({"uid":"saved-piece"})).is_err());
        assert_eq!(ch, duplicate);
    }

    #[test]
    fn swaps_all_public_slots_at_full_capacity_and_preserves_owned_instances() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        for slot in GEAR_SET_SLOTS {
            let id = if slot == "weapon" {
                "wp_thaiHu_1".to_owned()
            } else {
                format!("{slot}_1")
            };
            let old = format!("old-{slot}");
            let new = format!("new-{slot}");
            ch["equipment"][slot] =
                json!({"id":id,"uid":old,"q":1,"locked":true,"bound":false,"aff":[["maxHp",7]]});
            ch["inventory"].as_array_mut().unwrap().push(json!({"id":id,"uid":new,"q":4,"locked":true,"bound":true,"plus":5,"sock":["gem_kim_1"]}));
            ch["gearSets"][0][slot] = json!(new);
        }
        ch["equipment"]["jade"] = json!({"uid":"jade-keep","id":"legacy-jade"});
        for i in 8..64 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"uid":format!("filler-{i}"),"id":"linhThao","qty":1}));
        }
        let before = ch.clone();
        use_gear_set(
            &state,
            &mut ch,
            &json!({"i":0,"equipment":{"weapon":{"uid":"forged"}}}),
        )
        .unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        for slot in GEAR_SET_SLOTS {
            let uid = format!("new-{slot}");
            let item = before["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .find(|v| v["uid"] == uid)
                .unwrap();
            assert_eq!(&ch["equipment"][slot], item);
            assert!(ch["inventory"]
                .as_array()
                .unwrap()
                .contains(&before["equipment"][slot]));
        }
        assert_eq!(ch["equipment"]["jade"], before["equipment"]["jade"]);
        assert_eq!(ch["wallet"], before["wallet"]);
        assert_eq!(ch["linhThach"], before["linhThach"]);
        assert_eq!(ch["gearSets"], before["gearSets"]);
        let wearing = ch.clone();
        use_gear_set(&state, &mut ch, &json!({"i":0})).unwrap();
        assert_eq!(ch, wearing);
    }

    #[test]
    fn omitted_slots_stay_and_missing_or_ambiguous_uids_reject_the_whole_set() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["equipment"] =
            json!({"weapon":{"id":"wp_thaiHu_1","uid":"old"},"robe":{"id":"robe_1","uid":"robe"}});
        ch["inventory"] = json!([{"id":"wp_thaiHu_1","uid":"new"}]);
        ch["gearSets"][0] = json!({"weapon":"new","ring":"missing"});
        let before = ch.clone();
        assert!(use_gear_set(&state, &mut ch, &json!({"i":0})).is_err());
        assert_eq!(ch, before);
        ch["gearSets"][0] = json!({"weapon":"new"});
        use_gear_set(&state, &mut ch, &json!({"i":0})).unwrap();
        assert_eq!(ch["equipment"]["robe"], before["equipment"]["robe"]);
        ch["inventory"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id":"linhThao","uid":"new"}));
        let before = ch.clone();
        assert!(use_gear_set(&state, &mut ch, &json!({"i":0})).is_err());
        assert_eq!(ch, before);
    }

    #[test]
    fn validates_slot_unlocks_levels_sect_and_all_request_types_without_mutation() {
        let state = crate::state::test_support::state();
        let mut valid = character();
        valid["inventory"] = json!([{"id":"wp_thaiHu_1","uid":"new"}]);
        valid["gearSets"][0] = json!({"weapon":"new"});
        for data in [
            json!({}),
            json!({"i":-1}),
            json!({"i":3}),
            json!({"i":"0"}),
            json!({"i":0.0}),
            json!({"i":false}),
        ] {
            let mut ch = valid.clone();
            assert!(use_gear_set(&state, &mut ch, &data).is_err());
            assert_eq!(ch, valid);
        }
        for (slot, id, realm, layer) in [
            ("weapon", "wp_viemHoang_1", 1, 1),
            ("weapon", "wp_thaiHu_3", 0, 1),
            ("weapon", "robe_1", 1, 1),
            ("ring", "ring_1", 0, 1),
        ] {
            let mut ch = character();
            ch["realm"] = json!(realm);
            ch["layer"] = json!(layer);
            ch["inventory"] = json!([{"id":id,"uid":"new"}]);
            ch["gearSets"][0] = json!({slot:"new"});
            let before = ch.clone();
            assert!(
                use_gear_set(&state, &mut ch, &json!({"i":0})).is_err(),
                "{id}"
            );
            assert_eq!(ch, before);
        }
        let mut ch = character();
        ch["realm"] = json!(0);
        ch["inventory"] = json!([{"id":"ring_1","uid":"new"}]);
        ch["gearSets"][0] = json!({"ring":"new"});
        ch["legacyGearSlots"] = json!(["ring"]);
        use_gear_set(&state, &mut ch, &json!({"i":0})).unwrap();
        assert_eq!(ch["equipment"]["ring"]["uid"], "new");
    }
}
