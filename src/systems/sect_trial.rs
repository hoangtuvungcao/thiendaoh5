//! Chuyển Môn Đài: consume a token to enter a private trial, freely try sects,
//! then keep the chosen sect when leaving. The websocket layer owns room locks,
//! live action gates and durable travel publication.
use crate::state::AppState;
use anyhow::{ensure, Result};
use serde_json::{json, Value};
use std::collections::HashSet;

const MAP: &str = "chuyenMonDai";
const META: &str = "_sectTrial";
const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;
const ATTRS: [&str; 4] = ["canCot", "lucDao", "thanPhap", "linhThuc"];

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null | Value::Bool(false) => false,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

fn private_instance(value: &Value) -> Option<&str> {
    value.as_str().filter(|instance| {
        instance
            .strip_prefix("sect-")
            .is_some_and(|id| uuid::Uuid::parse_str(id).is_ok())
    })
}

pub(crate) fn active(ch: &Value) -> bool {
    ch[META]["v"] == 1 && private_instance(&ch[META]["instance"]).is_some()
}

fn ordinary_map(state: &AppState, map: &str) -> bool {
    let Some(def) = state.maps.get(map) else {
        return false;
    };
    ![
        "instanced",
        "vault",
        "war",
        "duel",
        "contest",
        "siege",
        "sectTrial",
        "thiDau",
        "home",
    ]
    .iter()
    .any(|key| def[*key].as_bool().unwrap_or(false))
        && def["hoangLang"].is_null()
}

fn location(state: &AppState, saved: &Value) -> Option<Value> {
    let map = saved["map"]
        .as_str()
        .filter(|map| ordinary_map(state, map))?;
    if saved["instance"].as_str().is_some_and(|s| !s.is_empty()) {
        return None;
    }
    let def = &state.maps[map];
    let w = def["w"].as_f64().filter(|v| *v > 0.)?;
    let h = def["h"].as_f64().filter(|v| *v > 0.)?;
    let x = saved["x"]
        .as_f64()
        .filter(|v| v.is_finite() && *v >= 0. && *v < w)?;
    let y = saved["y"]
        .as_f64()
        .filter(|v| v.is_finite() && *v >= 0. && *v < h)?;
    Some(json!({"map":map,"instance":"","x":x,"y":y}))
}

fn fallback(state: &AppState) -> Value {
    let def = &state.maps["vanKhe"];
    json!({"map":"vanKhe","instance":"",
        "x":def["spawn"][0].as_f64().unwrap_or(11.5),
        "y":def["spawn"][1].as_f64().unwrap_or(16.5)})
}

fn set_location(ch: &mut Value, loc: &Value) {
    for key in ["map", "instance", "x", "y"] {
        ch[key] = loc[key].clone();
    }
}

fn clear_meta(ch: &mut Value) {
    if let Some(obj) = ch.as_object_mut() {
        obj.remove(META);
    }
}

/// Restore a paid stage before selecting the reconnect room. Invalid/orphaned
/// private state returns to a normal map and can never grant a free entry.
pub(crate) fn resume(state: &AppState, ch: &mut Value) -> Result<bool> {
    let before = ch.clone();
    let stage_map_available = state
        .maps
        .get(MAP)
        .is_some_and(|def| def["sectTrial"] == true);
    if active(ch) && stage_map_available {
        let instance = ch[META]["instance"].clone();
        let def = &state.maps[MAP];
        let point_valid = ch["x"]
            .as_f64()
            .is_some_and(|v| v.is_finite() && v >= 0. && v < def["w"].as_f64().unwrap_or(36.))
            && ch["y"]
                .as_f64()
                .is_some_and(|v| v.is_finite() && v >= 0. && v < def["h"].as_f64().unwrap_or(28.));
        if ch["map"] != MAP || ch["instance"] != instance || !point_valid {
            set_location(
                ch,
                &json!({"map":MAP,"instance":instance,"x":18.5,"y":25.5}),
            );
        }
    } else if !ch[META].is_null()
        || ch["map"] == MAP
        || ch["instance"]
            .as_str()
            .is_some_and(|s| s.starts_with("sect-"))
    {
        let back = location(state, &ch[META]["return"]).unwrap_or_else(|| fallback(state));
        set_location(ch, &back);
        clear_meta(ch);
    }
    Ok(before != *ch)
}

/// Finalize the currently selected sect; no refund even if no switch occurred.
pub(crate) fn exit(state: &AppState, ch: &mut Value) -> Result<bool> {
    if !active(ch) && ch[META].is_null() && ch["map"] != MAP {
        return Ok(false);
    }
    let back = location(state, &ch[META]["return"]).unwrap_or_else(|| fallback(state));
    set_location(ch, &back);
    clear_meta(ch);
    Ok(true)
}

fn weapon_items(ch: &Value) -> Vec<&Value> {
    let mut items = Vec::new();
    if ch["equipment"]["weapon"].is_object() {
        items.push(&ch["equipment"]["weapon"]);
    }
    for path in ["inventory", "overflow"] {
        items.extend(ch[path].as_array().into_iter().flatten());
    }
    items.extend(ch["bank"]["items"].as_array().into_iter().flatten());
    items
}

fn original_weapons(state: &AppState, ch: &Value) -> Vec<String> {
    let mut seen = HashSet::new();
    weapon_items(ch)
        .into_iter()
        .filter(|item| {
            item["id"].as_str().is_some_and(|id| {
                state
                    .items_catalog
                    .get(id)
                    .is_some_and(|def| def["sect"] == ch["sect"])
            })
        })
        .filter_map(|item| item["uid"].as_str().filter(|uid| !uid.is_empty()))
        .filter(|uid| seen.insert((*uid).to_owned()))
        .map(str::to_owned)
        .collect()
}

fn enter(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<()> {
    ensure!(ch[META].is_null(), "Đã ở trong Chuyển Môn Đài.");
    ensure!(
        state
            .maps
            .get(MAP)
            .is_some_and(|def| def["sectTrial"] == true),
        "Chuyển Môn Đài chưa mở."
    );
    ensure!(
        !truthy(&ch["trial"])
            && ch["arena"]["_battle"].is_null()
            && !matches!(
                ch["action"].as_str(),
                Some("dead" | "breakthrough" | "tribulation")
            ),
        "Đang bận hoặc ở trong thử luyện khác."
    );
    let back = location(state, ch)
        .ok_or_else(|| anyhow::anyhow!("Không thể chuyển môn tại bản đồ này."))?;
    let sect = ch["sect"]
        .as_str()
        .filter(|sect| state.sects_catalog.contains_key(*sect))
        .ok_or_else(|| anyhow::anyhow!("Môn phái không hợp lệ."))?
        .to_owned();
    let weapons = original_weapons(state, ch);
    let uid = data["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty())
        .ok_or_else(|| anyhow::anyhow!("UID Chuyển Môn Lệnh không hợp lệ."))?;
    let inv = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    let matches: Vec<usize> = inv
        .iter()
        .enumerate()
        .filter_map(|(i, item)| (item["uid"] == uid).then_some(i))
        .collect();
    ensure!(matches.len() == 1, "Không sở hữu Chuyển Môn Lệnh này.");
    let i = matches[0];
    ensure!(
        inv[i]["id"] == "chuyenMonLenh" && !inv[i]["locked"].as_bool().unwrap_or(false),
        "Chuyển Môn Lệnh không hợp lệ hoặc đang khóa."
    );
    let qty = inv[i]["qty"].as_i64().unwrap_or(1);
    ensure!(qty > 0, "Không còn Chuyển Môn Lệnh.");
    if qty == 1 {
        inv.remove(i);
    } else {
        inv[i]["qty"] = json!(qty - 1);
    }
    let instance = format!("sect-{}", uuid::Uuid::new_v4());
    ch[META] = json!({"v":1,"instance":instance,"return":back,"weaponUids":weapons,"originalSect":sect,"enteredAt":now});
    set_location(
        ch,
        &json!({"map":MAP,"instance":instance,"x":18.5,"y":25.5}),
    );
    Ok(())
}

fn convert_item(
    state: &AppState,
    item: &mut Value,
    old: &str,
    target: &str,
    allowed: &HashSet<String>,
) {
    if item["uid"]
        .as_str()
        .is_none_or(|uid| !allowed.contains(uid))
    {
        return;
    }
    let Some(id) = item["id"].as_str() else {
        return;
    };
    if state
        .items_catalog
        .get(id)
        .is_none_or(|def| def["sect"] != old)
    {
        return;
    }
    // String.replace replaces the first matching suffix in the public Ba.
    let next = id.replacen(&format!("_{old}"), &format!("_{target}"), 1);
    if next != id
        && state
            .items_catalog
            .get(&next)
            .is_some_and(|def| def["sect"] == target)
    {
        item["id"] = json!(next);
    }
}

fn add_free(ch: &mut Value, key: &str, amount: i64) -> Result<()> {
    let old = match ch.get(key) {
        None | Some(Value::Null) => 0,
        Some(value) => value
            .as_i64()
            .filter(|n| *n >= 0)
            .ok_or_else(|| anyhow::anyhow!("Điểm còn lại không hợp lệ."))?,
    };
    let next = old
        .checked_add(amount)
        .filter(|n| *n <= MAX_SAFE_INTEGER)
        .ok_or_else(|| anyhow::anyhow!("Điểm hoàn trả vượt giới hạn."))?;
    ch[key] = json!(next);
    Ok(())
}

/// maps.Gh/Yh: the basic first level is free, levels beyond 10 (5 for an
/// ultimate) cost two. Tâm Pháp passive cores do not spend skill points.
fn skill_refund(state: &AppState, ch: &Value) -> Result<i64> {
    let mut sum = 0_i64;
    for (id, level) in ch["skills"].as_object().into_iter().flatten() {
        let Some(def) = state.skills_catalog.get(id) else {
            continue;
        };
        let basic = def["basic"] == true || def["basic"].is_object();
        if def["type"] == "passive" && !basic {
            continue;
        }
        let level = level
            .as_i64()
            .filter(|n| (0..=100).contains(n))
            .ok_or_else(|| anyhow::anyhow!("Cấp võ công không hợp lệ."))?;
        let threshold = if def["type"] == "ultimate" { 5 } else { 10 };
        let paid = level + (level - threshold).max(0) - i64::from(basic && level > 0);
        sum = sum
            .checked_add(paid)
            .filter(|n| *n <= MAX_SAFE_INTEGER)
            .ok_or_else(|| anyhow::anyhow!("Điểm hoàn trả vượt giới hạn."))?;
    }
    Ok(sum)
}

fn switch(state: &AppState, ch: &mut Value, data: &Value) -> Result<()> {
    ensure!(
        active(ch) && ch["map"] == MAP && ch["instance"] == ch[META]["instance"],
        "Chỉ được thử môn phái trong Chuyển Môn Đài."
    );
    ensure!(!truthy(&ch["trial"]), "Đang ở thử luyện khác.");
    let target = data["sect"]
        .as_str()
        .and_then(|id| state.sects_catalog.get(id).map(|def| (id, def)))
        .ok_or_else(|| anyhow::anyhow!("Môn phái không hợp lệ."))?;
    ensure!(
        !target.1["wip"].as_bool().unwrap_or(false),
        "Môn phái này chưa mở."
    );
    ensure!(ch["sect"] != target.0, "Đang thuộc môn phái này.");
    let old = ch["sect"]
        .as_str()
        .filter(|sect| state.sects_catalog.contains_key(*sect))
        .ok_or_else(|| anyhow::anyhow!("Môn phái hiện tại không hợp lệ."))?
        .to_owned();
    let basic = state.find_basic_skill_for_sect(target.0);
    ensure!(
        state.skills_catalog.get(&basic).is_some_and(|def| {
            def["sect"] == target.0 && (def["basic"] == true || def["basic"].is_object())
        }),
        "Môn phái chưa có võ công cơ bản."
    );
    let allowed: HashSet<String> = ch[META]["weaponUids"]
        .as_array()
        .ok_or_else(|| anyhow::anyhow!("Trạng thái thử phái không hợp lệ."))?
        .iter()
        .map(|uid| {
            uid.as_str()
                .map(str::to_owned)
                .ok_or_else(|| anyhow::anyhow!("Trạng thái thử phái không hợp lệ."))
        })
        .collect::<Result<_>>()?;
    let mut attr_refund = 0_i64;
    for key in ATTRS {
        let amount = ch["attrs"][key].as_i64().unwrap_or(0);
        ensure!(
            (0..=MAX_SAFE_INTEGER).contains(&amount),
            "Điểm thuộc tính không hợp lệ."
        );
        attr_refund = attr_refund
            .checked_add(amount)
            .filter(|n| *n <= MAX_SAFE_INTEGER)
            .ok_or_else(|| anyhow::anyhow!("Điểm thuộc tính vượt giới hạn."))?;
    }
    let skill_refund = skill_refund(state, ch)?;
    add_free(ch, "attrFree", attr_refund)?;
    add_free(ch, "skillFree", skill_refund)?;
    if !ch["attrs"].is_object() {
        ch["attrs"] = json!({});
    }
    for key in ATTRS {
        ch["attrs"][key] = json!(0);
    }
    if let Some(weapon) = ch
        .get_mut("equipment")
        .and_then(|gear| gear.get_mut("weapon"))
    {
        convert_item(state, weapon, &old, target.0, &allowed);
    }
    for key in ["inventory", "overflow"] {
        if let Some(items) = ch[key].as_array_mut() {
            for item in items {
                convert_item(state, item, &old, target.0, &allowed);
            }
        }
    }
    if let Some(items) = ch
        .get_mut("bank")
        .and_then(|bank| bank.get_mut("items"))
        .and_then(Value::as_array_mut)
    {
        for item in items {
            convert_item(state, item, &old, target.0, &allowed);
        }
    }
    ch["sect"] = json!(target.0);
    ch["skills"] = json!({&basic:1});
    if !ch["hotbar"].is_array() {
        ch["hotbar"] = json!([null]);
    }
    let bar = ch["hotbar"].as_array_mut().unwrap();
    for slot in bar.iter_mut() {
        if slot["t"] == "skill"
            && slot["id"]
                .as_str()
                .is_some_and(|id| state.skills_catalog.contains_key(id))
        {
            *slot = Value::Null;
        }
    }
    if bar.is_empty() {
        bar.push(Value::Null);
    }
    if bar[0].is_null()
        && !bar
            .iter()
            .any(|slot| slot["t"] == "skill" && slot["id"] == basic)
    {
        bar[0] = json!({"t":"skill","id":basic});
    }
    if let Some(obj) = ch.as_object_mut() {
        obj.remove("bienThuc");
    }
    if let Some(pages) = ch
        .get_mut("tamPhap")
        .and_then(|tp| tp.get_mut("pages"))
        .and_then(Value::as_array_mut)
    {
        for page in pages {
            *page = json!({});
        }
    }
    Ok(())
}

pub(crate) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<bool> {
    if !matches!(msg, "changeSect" | "trialSect") {
        return Ok(false);
    }
    ensure!(data.is_object(), "Yêu cầu chuyển môn không hợp lệ.");
    ensure!(
        ch["hp"].as_i64().is_none_or(|hp| hp > 0)
            && !matches!(
                ch["action"].as_str(),
                Some("dead" | "breakthrough" | "tribulation")
            ),
        "Đang bận hoặc tử trận, không thể chuyển môn."
    );
    let mut candidate = ch.clone();
    match msg {
        "changeSect" => enter(state, &mut candidate, data, now)?,
        "trialSect" => switch(state, &mut candidate, data)?,
        _ => unreachable!(),
    }
    *ch = candidate;
    Ok(true)
}

#[cfg(test)]
#[path = "sect_trial_tests.rs"]
mod tests;
