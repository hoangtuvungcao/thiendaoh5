//! Identity consumables from the public item and cosmetic catalogs.
//!
//! `apply` stages only the identity mutation. The caller must validate the bag
//! UID, lock, level and available quantity, then consume `Outcome::consumed`
//! inside the same durable transaction. Live room health/session checks also
//! belong to that caller. Neither a rejected nor an unrelated item changes ch.
use serde_json::{json, Value};
use std::collections::HashSet;

const DAY: i64 = 86_400_000;
const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;
// Public maps.js `oc`, consumed by cosmetic.js `L`: same-story outfits only.
const LEGEND_PAIRS: [(&str, &str); 2] = [("yVuongLam", "yLyMoUyen"), ("yTieuPham", "yTuyetKy")];

#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub(crate) struct Outcome {
    pub consumed: i64,
    /// The caller must refresh collection stats and the room identity view.
    pub identity_changed: bool,
}

fn truthy(v: &Value) -> bool {
    match v {
        Value::Null | Value::Bool(false) => false,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.0),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

fn owned(own: &Value, id: &str) -> bool {
    !id.is_empty()
        && own
            .as_array()
            .is_some_and(|items| items.iter().any(|v| v.as_str() == Some(id)))
}

/// Missing/null/zero expiry is a permanent entitlement. Invalid or unsafe
/// timestamps are never allowed to turn a timed title into a permanent one.
fn expiry(v: &Value) -> Result<Option<i64>, ()> {
    if v.is_null() || v.as_i64() == Some(0) {
        return Ok(None);
    }
    v.as_i64()
        .filter(|n| (1..=MAX_SAFE_INTEGER).contains(n))
        .map(Some)
        .ok_or(())
}

pub(crate) fn owns_title(ch: &Value, id: &str, now: i64) -> bool {
    owned(&ch["titles"]["own"], id)
        && match expiry(&ch["titles"]["exp"][id]) {
            Ok(None) => true,
            Ok(Some(until)) => until > now,
            Err(()) => false,
        }
}

pub(crate) fn active_title(ch: &Value, now: i64) -> String {
    ch["titles"]["on"]
        .as_str()
        .filter(|id| owns_title(ch, id, now))
        .unwrap_or("")
        .to_owned()
}

/// Run on login and in the persisted online maintenance transaction. This
/// removes expired ownership as well as its display selection and deadline;
/// merely hiding the title would leave title-unlocked appearances usable.
pub(crate) fn expire_titles(ch: &mut Value, now: i64) -> bool {
    let expired: HashSet<String> = ch["titles"]["exp"]
        .as_object()
        .into_iter()
        .flatten()
        .filter(|(_, v)| match expiry(v) {
            Ok(None) => false,
            Ok(Some(until)) => until <= now,
            Err(()) => true,
        })
        .map(|(id, _)| id.clone())
        .collect();
    if expired.is_empty() {
        return false;
    }
    if let Some(exp) = ch["titles"]["exp"].as_object_mut() {
        exp.retain(|id, _| !expired.contains(id));
    }
    if let Some(own) = ch["titles"]["own"].as_array_mut() {
        own.retain(|id| id.as_str().is_none_or(|id| !expired.contains(id)));
    }
    if ch["titles"]["on"]
        .as_str()
        .is_some_and(|id| expired.contains(id))
    {
        ch["titles"]["on"] = json!("");
    }
    true
}

fn object_field<'a>(v: &'a mut Value, key: &str) -> Result<&'a mut Value, String> {
    if !v.is_object() {
        return Err("Dữ liệu nhân vật không hợp lệ.".into());
    }
    if v[key].is_null() {
        v[key] = json!({});
    }
    if !v[key].is_object() {
        return Err("Dữ liệu danh hiệu hoặc ngoại trang không hợp lệ.".into());
    }
    Ok(&mut v[key])
}

fn prepare_titles(ch: &mut Value) -> Result<(), String> {
    let titles = object_field(ch, "titles")?;
    if titles["own"].is_null() {
        titles["own"] = json!([]);
    }
    if !titles["own"].as_array().is_some_and(|v| {
        v.iter()
            .all(|id| id.as_str().is_some_and(|id| !id.is_empty()))
    }) || (!titles["on"].is_null() && !titles["on"].is_string())
        || (!titles["exp"].is_null() && !titles["exp"].is_object())
    {
        return Err("Dữ liệu danh hiệu không hợp lệ.".into());
    }
    if titles["on"].is_null() {
        titles["on"] = json!("");
    }
    Ok(())
}

fn grant_title(ch: &mut Value, item: &Value, requested: i64, now: i64) -> Result<i64, String> {
    let id = item["use"]["title"]
        .as_str()
        .filter(|id| !id.is_empty())
        .ok_or("Danh hiệu của vật phẩm không hợp lệ.")?;
    prepare_titles(ch)?;
    expire_titles(ch, now);
    let permanent = owned(&ch["titles"]["own"], id) && expiry(&ch["titles"]["exp"][id]) == Ok(None);
    if permanent {
        return Err("Đã sở hữu vĩnh viễn danh hiệu này.".into());
    }
    let consumed = if let Some(days) = item["use"].get("titleDays") {
        let days = days
            .as_i64()
            .filter(|days| *days > 0)
            .ok_or("Thời hạn danh hiệu không hợp lệ.")?;
        let duration = days
            .checked_mul(DAY)
            .and_then(|n| n.checked_mul(requested))
            .filter(|n| *n <= MAX_SAFE_INTEGER)
            .ok_or("Thời hạn danh hiệu vượt giới hạn.")?;
        let old = expiry(&ch["titles"]["exp"][id])
            .map_err(|_| "Thời hạn danh hiệu đã lưu không hợp lệ.")?
            .unwrap_or(0);
        let until = old
            .max(now)
            .checked_add(duration)
            .filter(|until| *until <= MAX_SAFE_INTEGER)
            .ok_or("Thời hạn danh hiệu vượt giới hạn.")?;
        object_field(&mut ch["titles"], "exp")?[id] = json!(until);
        requested
    } else {
        if let Some(exp) = ch["titles"]["exp"].as_object_mut() {
            exp.remove(id);
        }
        // Permanent tokens do not consume the rest of a client-supplied stack.
        1
    };
    if !owned(&ch["titles"]["own"], id) {
        ch["titles"]["own"].as_array_mut().unwrap().push(json!(id));
    }
    if active_title(ch, now).is_empty() {
        ch["titles"]["on"] = json!(id);
    }
    Ok(consumed)
}

fn catalog_row<'a>(mechanics: &'a Value, key: &str, id: &str) -> Option<&'a Value> {
    mechanics[key]
        .as_array()?
        .iter()
        .find(|entry| entry["id"].as_str() == Some(id))
}

fn unlocked(ch: &Value, entry: &Value, rule: &str, own: &Value, now: i64) -> bool {
    match entry[rule]["by"].as_str() {
        Some("free") => true,
        Some("realm") => entry[rule]["at"]
            .as_i64()
            .is_some_and(|at| ch["realm"].as_i64().unwrap_or(0) >= at),
        Some("title") => entry[rule]["id"]
            .as_str()
            .is_some_and(|id| owns_title(ch, id, now)),
        _ => entry["id"].as_str().is_some_and(|id| owned(own, id)),
    }
}

/// Keep the preferred portrait and all owned portraits in the save. The room
/// view, like cosmetic.js `S`, hides it until its gender is accessible again.
pub(crate) fn visible_avatar(ch: &Value, mechanics: &Value, now: i64) -> String {
    let id = ch["avatar"]["on"].as_str().unwrap_or("");
    catalog_row(mechanics, "avatars", id)
        .filter(|entry| {
            matches!(entry["gender"].as_str(), Some("nam" | "nu"))
                && entry["gender"] == ch["appearance"]["gender"]
                && unlocked(ch, entry, "unlock", &ch["avatar"]["own"], now)
        })
        .map(|_| id.to_owned())
        .unwrap_or_default()
}

pub(crate) fn visible_cosmetic(ch: &Value, mechanics: &Value, slot: &str, now: i64) -> String {
    let id = ch["cos"]["on"][slot].as_str().unwrap_or("");
    catalog_row(mechanics, "cosmetics", id)
        .filter(|entry| {
            entry["slot"] == slot
                && entry["gender"]
                    .as_str()
                    .is_none_or(|gender| ch["appearance"]["gender"] == gender)
                && unlocked(ch, entry, "src", &ch["cos"]["own"], now)
        })
        .map(|_| id.to_owned())
        .unwrap_or_default()
}

fn stars(ch: &Value, id: &str) -> Result<i64, String> {
    match ch["cos"]["star"].get(id).filter(|v| !v.is_null()) {
        None => Ok(0),
        Some(v) => v
            .as_i64()
            .filter(|n| (0..=MAX_SAFE_INTEGER).contains(n))
            .ok_or_else(|| "Số sao ngoại trang không hợp lệ.".into()),
    }
}

fn set_stars(ch: &mut Value, id: &str, stars: i64) -> Result<(), String> {
    let map = object_field(&mut ch["cos"], "star")?;
    if stars == 0 {
        map.as_object_mut().unwrap().remove(id);
    } else {
        map[id] = json!(stars);
    }
    Ok(())
}

fn swap_legend_outfits(ch: &mut Value, mechanics: &Value, gender: &str) -> Result<(), String> {
    if ch["cos"].is_null() {
        return Ok(());
    }
    if !ch["cos"].is_object()
        || !ch["cos"]["own"].as_array().is_some_and(|own| {
            own.iter()
                .all(|id| id.as_str().is_some_and(|id| !id.is_empty()))
        })
        || (!ch["cos"]["on"].is_null() && !ch["cos"]["on"].is_object())
        || (!ch["cos"]["star"].is_null() && !ch["cos"]["star"].is_object())
    {
        return Err("Dữ liệu ngoại trang không hợp lệ.".into());
    }
    for (male, female) in LEGEND_PAIRS {
        let (target, old) = if gender == "nam" {
            (male, female)
        } else {
            (female, male)
        };
        if !owned(&ch["cos"]["own"], old) {
            continue;
        }
        for (id, expected_gender) in [(male, "nam"), (female, "nu")] {
            let valid = catalog_row(mechanics, "cosmetics", id).is_some_and(|entry| {
                entry["slot"] == "outfit"
                    && entry["tier"] == 4
                    && entry["gender"] == expected_gender
            });
            if !valid {
                return Err("Bộ ngoại trang cùng truyện chưa được cấu hình.".into());
            }
        }
        let target_owned = owned(&ch["cos"]["own"], target);
        let old_stars = stars(ch, old)?;
        let target_stars = stars(ch, target)?;
        if !target_owned || old_stars > target_stars {
            let own = ch["cos"]["own"].as_array_mut().unwrap();
            own.retain(|id| id != target && id != old);
            own.push(json!(target));
            if target_owned {
                own.push(json!(old));
            }
            // If both were owned, swap the levels rather than creating stars.
            set_stars(ch, target, old_stars)?;
            set_stars(ch, old, target_stars)?;
        }
        if ch["cos"]["on"]["outfit"] == old {
            object_field(&mut ch["cos"], "on")?["outfit"] = json!(target);
        }
    }
    Ok(())
}

fn swap_gender(ch: &mut Value, mechanics: &Value) -> Result<(), String> {
    let gender = match ch["appearance"]["gender"].as_str() {
        Some("nam") => "nu",
        Some("nu") => "nam",
        _ => return Err("Giới tính nhân vật không hợp lệ.".into()),
    };
    if !ch["hp"].as_f64().is_some_and(|hp| hp > 0.0)
        || matches!(
            ch["action"].as_str(),
            Some("dead" | "breakthrough" | "tribulation")
        )
        || truthy(&ch["trial"])
        || truthy(&ch["_sectTrial"])
        || !ch["arena"]["_battle"].is_null()
        || truthy(&ch["svActivity"])
    {
        return Err("Đang bận hoặc tử trận, không thể đổi giới.".into());
    }
    swap_legend_outfits(ch, mechanics, gender)?;
    // Change this leaf only: hair, hairColor, skin and all progress stay intact.
    ch["appearance"]["gender"] = json!(gender);
    Ok(())
}

pub(crate) fn apply(
    ch: &mut Value,
    item: &Value,
    mechanics: &Value,
    requested: i64,
    now: i64,
) -> Result<Option<Outcome>, String> {
    let title = item["use"].get("title").is_some();
    let gender = item["id"] == "amDuongDan";
    if !title && !gender {
        return Ok(None);
    }
    if !ch.is_object()
        || item["kind"] != "consumable"
        || !(1..=999).contains(&requested)
        || !(0..=MAX_SAFE_INTEGER).contains(&now)
        || (title && gender)
    {
        return Err("Vật phẩm hoặc số lượng sử dụng không hợp lệ.".into());
    }
    let mut candidate = ch.clone();
    let consumed = if title {
        grant_title(&mut candidate, item, requested, now)?
    } else {
        swap_gender(&mut candidate, mechanics)?;
        // A single action changes gender once, even for a forged n > 1.
        1
    };
    *ch = candidate;
    Ok(Some(Outcome {
        consumed,
        identity_changed: true,
    }))
}

#[cfg(test)]
#[path = "consumables_identity_tests.rs"]
mod tests;
