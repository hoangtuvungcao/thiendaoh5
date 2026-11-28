//! Public maps.js jade curves and tinhVuc.js tu/nu/ru/iu/au.
//! Clients select an owned jade and a direction; prices, gates and stats stay
//! authoritative. Locked jade can grow, while locked materials cannot be spent.
use super::{character_level, gear_path, hourly_linh_thach, item_at, pay_cost, set_item};
use crate::state::AppState;
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};

const LEVELS: [i64; 23] = [
    0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88, 92, 97,
];
const UNLOCK: [usize; 3] = [3, 8, 11];
const MATERIALS: [i64; 7] = [1, 2, 3, 4, 5, 6, 3];
const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;
const GLYPH_KEYS: [&str; 12] = [
    "atk",
    "dmgPct",
    "critDmg",
    "pen",
    "cdr",
    "aspdPct",
    "effHit",
    "healPct",
    "maxHpPct",
    "dmgTakenPct",
    "lifesteal",
    "critRes",
];

pub(super) fn handles(msg: &str) -> bool {
    matches!(
        msg,
        "jadeNurture" | "jadeHeart" | "jadeWash" | "jadeWashKeep" | "jadeWashWish"
    )
}

fn stage(id: &str) -> Option<usize> {
    if id == "macNgoc" {
        return Some(1);
    }
    let n = id.strip_prefix("macNgoc_")?.parse::<usize>().ok()?;
    ((2..=11).contains(&n) && id == format!("macNgoc_{n}")).then_some(n)
}

fn capacity(stage: usize) -> i64 {
    match stage {
        1..=4 => 0,
        5..=10 => (stage as i64 - 4) * 10,
        11 => 120,
        _ => 0,
    }
}

fn segment(step: i64) -> usize {
    if step > 60 {
        11
    } else {
        (5 + (step.max(1) - 1) / 10) as usize
    }
}

fn stage_weight(stage: usize) -> f64 {
    if stage == 11 {
        10.0
    } else {
        0.17 * 1.49_f64.powi(stage as i32 - 2)
    }
}

fn day(now: i64) -> String {
    (chrono::DateTime::from_timestamp_millis(now).unwrap_or_else(chrono::Utc::now)
        + chrono::Duration::hours(7))
    .format("%Y-%m-%d")
    .to_string()
}

fn unsigned_field(item: &Value, key: &str, max: i64) -> Result<i64> {
    item.get(key)
        .filter(|value| !value.is_null())
        .map_or(Some(0), Value::as_i64)
        .filter(|n| (0..=max).contains(n))
        .with_context(|| format!("Trạng thái Mặc Ngọc không hợp lệ: {key}."))
}

fn unique_path(ch: &Value, uid: &str) -> Result<Vec<String>> {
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
        .filter(|item| item["uid"].as_str() == Some(uid))
        .count();
    ensure!(count == 1, "Không sở hữu duy nhất Mặc Ngọc này.");
    gear_path(ch, uid).context("Không sở hữu Mặc Ngọc này.")
}

fn selected_uid<'a>(ch: &'a Value, msg: &str, data: &'a Value) -> Result<&'a str> {
    let uid = if data.get("uid").is_some() || matches!(msg, "jadeNurture" | "jadeHeart") {
        data["uid"].as_str()
    } else {
        // Older public clients omitted the selected UID for the wash tab.
        // Match their equipment-first selector; current clients send it.
        std::iter::once(&ch["equipment"]["jade"])
            .chain(ch["inventory"].as_array().into_iter().flatten())
            .find(|item| item["id"].as_str().and_then(stage).is_some())
            .and_then(|item| item["uid"].as_str())
    };
    uid.filter(|uid| !uid.is_empty() && uid.len() <= 128)
        .context("UID Mặc Ngọc không hợp lệ.")
}

fn glyph_count(item: &Value) -> usize {
    item["q"].as_i64().unwrap_or(3).clamp(3, 5) as usize
}

fn glyphs(item: &Value, field: &str) -> Result<Vec<Value>> {
    let mut seen = HashSet::new();
    item[field]
        .as_array()
        .filter(|lines| {
            (1..=glyph_count(item)).contains(&lines.len())
                && lines.iter().all(|line| {
                    line["k"]
                        .as_str()
                        .is_some_and(|key| GLYPH_KEYS.contains(&key) && seen.insert(key))
                        && line["r"]
                            .as_i64()
                            .is_some_and(|rank| (55..=100).contains(&rank))
                })
        })
        .cloned()
        .context("Trạng thái Ngọc Văn không hợp lệ.")
}

fn draw_index(roll: &mut dyn FnMut() -> f64, length: usize) -> usize {
    ((roll().clamp(0.0, 1.0 - f64::EPSILON) * length as f64) as usize).min(length - 1)
}

/// tinhVuc.js W/Zl: distinct keys; ordinary ranks round(55+45*r^3.5),
/// while a forced wish rolls its chosen line uniformly from 95 through 100.
fn roll_glyphs(
    old: &[Value],
    locks: &HashSet<usize>,
    wish: Option<&str>,
    force: bool,
    roll: &mut dyn FnMut() -> f64,
) -> Vec<Value> {
    let mut lines = old.to_vec();
    let mut used: HashSet<&str> = old
        .iter()
        .enumerate()
        .filter(|(at, _)| locks.contains(at))
        .filter_map(|(_, line)| line["k"].as_str())
        .collect();
    let mut open: Vec<usize> = (0..old.len()).filter(|at| !locks.contains(at)).collect();
    let forced = force.then(|| open[draw_index(roll, open.len())]);
    if let Some(at) = forced.filter(|_| wish.is_some()) {
        open.retain(|index| *index != at);
        open.insert(0, at);
    }
    for at in open {
        let pool: Vec<_> = GLYPH_KEYS
            .into_iter()
            .filter(|key| !used.contains(key))
            .collect();
        let key = if forced == Some(at) {
            wish.filter(|key| pool.contains(key))
        } else {
            None
        }
        .unwrap_or_else(|| pool[draw_index(roll, pool.len())]);
        used.insert(key);
        let rank = if forced == Some(at) {
            95 + draw_index(roll, 6) as i64
        } else {
            (55.0 + 45.0 * roll().clamp(0.0, 1.0).powf(3.5)).round() as i64
        };
        lines[at] = json!({"k":key,"r":rank});
    }
    lines
}

fn initialize_item(item: &mut Value, roll: &mut dyn FnMut() -> f64) {
    let Some(stage) = item["id"].as_str().and_then(stage) else {
        return;
    };
    if item["shop"] == true || stage < 5 {
        return;
    }
    let count = glyph_count(item);
    let old = if item.get("jv").is_none_or(Value::is_null) || item["jv"] == json!([]) {
        Vec::new()
    } else {
        let Ok(lines) = glyphs(item, "jv") else {
            return;
        };
        lines
    };
    if old.len() >= count || item.get("jvp").is_some_and(|v| !v.is_null()) {
        return;
    }
    let locks = (0..old.len()).collect();
    let mut placeholders = old;
    placeholders.resize(count, json!({"k":"atk","r":0}));
    item["jv"] = json!(roll_glyphs(&placeholders, &locks, None, false, roll));
}

pub(super) fn initialize_owned(ch: &mut Value, roll: &mut dyn FnMut() -> f64) {
    if let Some(items) = ch["equipment"].as_object_mut() {
        for item in items.values_mut() {
            initialize_item(item, roll);
        }
    }
    if let Some(items) = ch["inventory"].as_array_mut() {
        for item in items {
            initialize_item(item, roll);
        }
    }
}

fn legacy_hearts(stage: usize) -> Vec<Value> {
    // The public migration predates the stage-3 first-choice unlock and only
    // supplies old saves at stages 5/8/11. New choices use UNLOCK above.
    [5, 8, 11]
        .into_iter()
        .zip(["ho", "linh", "sat"])
        .filter(|(at, _)| stage >= *at)
        .map(|(_, dir)| json!(dir))
        .collect()
}

/// Public Ul/ou/Gl/ql: evolution preserves roll quality while rescaling its
/// affixes, migrates hearts from the previous stage, then opens rarity/glyphs.
pub(super) fn evolve_owned(
    state: &AppState,
    ch: &mut Value,
    target: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<()> {
    ensure!((2..=11).contains(&target), "Bậc Mặc Ngọc không hợp lệ.");
    let wanted = target as usize - 1;
    let mut next = ch.clone();
    let item = next["equipment"].as_object_mut().and_then(|items| {
        // A Jade equipped in its canonical slot has the same precedence
        // as the public character selector.
        if items
            .get("jade")
            .is_some_and(|item| item["id"].as_str().and_then(stage) == Some(wanted))
        {
            items.get_mut("jade")
        } else {
            items
                .values_mut()
                .find(|item| item["id"].as_str().and_then(stage) == Some(wanted))
        }
    });
    if let Some(item) = item {
        evolve_item(state, item, target as usize, roll)?;
    } else {
        let mut found = false;
        for bag in ["inventory", "overflow"] {
            if let Some(item) = next[bag].as_array_mut().and_then(|items| {
                items
                    .iter_mut()
                    .find(|item| item["id"].as_str().and_then(stage) == Some(wanted))
            }) {
                evolve_item(state, item, target as usize, roll)?;
                found = true;
                break;
            }
        }
        ensure!(found, "Không tìm thấy Mặc Ngọc đúng bậc để ôn dưỡng.");
    }
    *ch = next;
    Ok(())
}

fn evolve_item(
    state: &AppState,
    item: &mut Value,
    target: usize,
    roll: &mut impl FnMut() -> f64,
) -> Result<()> {
    let old_id = item["id"].as_str().context("Mặc Ngọc không hợp lệ.")?;
    ensure!(
        stage(old_id) == Some(target - 1),
        "Không thể bỏ qua bậc Mặc Ngọc."
    );
    ensure!(
        item["shop"] != true,
        "Mặc Ngọc cửa hàng không thể ôn dưỡng."
    );
    let old_row = super::affixes::reforge_row(state, old_id)?;
    let id = format!("macNgoc_{target}");
    let new_row = super::affixes::reforge_row(state, &id)?;
    let old_hearts = hearts(item, target - 1)?;
    if let Some(aff) = item.get("aff").filter(|value| !value.is_null()) {
        let mut aff = aff
            .as_array()
            .cloned()
            .context("Dòng Mặc Ngọc không hợp lệ.")?;
        for line in &mut aff {
            let key = line[0].as_str().context("Dòng Mặc Ngọc không hợp lệ.")?;
            let value = line[1]
                .as_f64()
                .filter(|n| n.is_finite())
                .context("Trị số Mặc Ngọc không hợp lệ.")?;
            if let (Ok(from), Ok(to)) = (
                super::affixes::base_value(&old_row, key),
                super::affixes::base_value(&new_row, key),
            ) {
                if from != 0.0 {
                    let value = value * to / from;
                    let rounded = if value.abs() >= 1.0 {
                        (value + 0.5).floor()
                    } else {
                        (value * 1000.0 + 0.5).floor() / 1000.0
                    };
                    *line = json!([key, rounded]);
                }
            }
        }
        item["aff"] = json!(aff);
    }
    item["id"] = json!(id);
    item["tam"] = json!(old_hearts);
    let goal = match target {
        8 => 4,
        11 => 5,
        _ => 0,
    };
    let mut quality = unsigned_field(item, "q", 5)?;
    if item["aff"].is_array() {
        while quality < goal {
            let excluded = item["aff"]
                .as_array()
                .unwrap()
                .iter()
                .filter_map(|line| line[0].as_str().map(str::to_owned))
                .collect::<Vec<_>>();
            item["aff"]
                .as_array_mut()
                .unwrap()
                .push(super::affixes::new_affix(&new_row, &excluded, roll)?);
            quality += 1;
            item["q"] = json!(quality);
        }
    }
    initialize_item(item, roll);
    Ok(())
}

fn hearts(item: &Value, stage: usize) -> Result<Vec<Value>> {
    if item.get("tam").is_none() {
        return Ok(legacy_hearts(stage));
    }
    item["tam"]
        .as_array()
        .filter(|choices| {
            choices.len() <= UNLOCK.iter().filter(|at| stage >= **at).count()
                && choices
                    .iter()
                    .all(|dir| matches!(dir.as_str(), Some("ho" | "sat" | "linh")))
        })
        .cloned()
        .context("Trạng thái Ngọc Tâm không hợp lệ.")
}

fn tier(state: &AppState, stage: usize) -> Result<usize> {
    let id = if stage == 1 {
        "macNgoc".to_owned()
    } else {
        format!("macNgoc_{stage}")
    };
    state
        .items_catalog
        .get(&id)
        .and_then(|def| def.get("tier"))
        .and_then(Value::as_u64)
        .filter(|n| (1..=LEVELS.len() as u64).contains(n))
        .map(|n| n as usize)
        .context("Dữ liệu Mặc Ngọc chưa hợp lệ.")
}

fn nurture_cost(state: &AppState, old: i64) -> Result<(i64, i64, i64)> {
    let next = old + 1;
    let stage = segment(next);
    let tier = tier(state, stage)?;
    let steps = if stage == 11 { 60 } else { 10 };
    let ordinal = next - capacity(stage - 1);
    let price = (stage_weight(stage) * hourly_linh_thach(LEVELS[tier - 1]) * ordinal as f64
        / (steps * (steps + 1) / 2) as f64)
        .round() as i64;
    // Pl(stage) requires the next tier's level; the final tier uses its own.
    let required_level = LEVELS[tier.min(LEVELS.len() - 1)];
    Ok((MATERIALS[stage - 5], price, required_level))
}

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null | Value::Bool(false) => false,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.0),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<()> {
    action_with_roll(state, ch, msg, data, now, &mut rand::random::<f64>)
}

fn action_with_roll(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
    roll: &mut dyn FnMut() -> f64,
) -> Result<()> {
    ensure!(handles(msg), "Thao tác Mặc Ngọc không hợp lệ.");
    ensure!(
        ch["hp"].as_i64().is_none_or(|hp| hp > 0)
            && !truthy(&ch["trial"])
            && !matches!(ch["action"].as_str(), Some("breakthrough" | "tribulation")),
        "Đang bận hoặc tử trận, không thể dưỡng ngọc."
    );
    let uid = selected_uid(ch, msg, data)?.to_owned();
    let path = unique_path(ch, &uid)?;
    let mut item = item_at(ch, &path).clone();
    let id = item["id"].as_str().context("Mặc Ngọc không hợp lệ.")?;
    let stage = stage(id)
        .filter(|_| {
            state
                .items_catalog
                .get(id)
                .is_some_and(|def| def["kind"] == "gear")
        })
        .context("Vật phẩm này không phải Mặc Ngọc.")?;
    ensure!(item["shop"] != true, "Không thể dưỡng vật phẩm cửa hàng.");
    ensure!(
        item.get("qty").map_or(Some(1), Value::as_i64) == Some(1),
        "Số lượng Mặc Ngọc không hợp lệ."
    );
    let mut next = ch.clone();
    match msg {
        "jadeNurture" => {
            ensure!(stage >= 5, "Ôn Dưỡng mở từ Mặc Ngọc giai 5.");
            let old = unsigned_field(&item, "od", capacity(stage))?;
            ensure!(
                old < capacity(stage),
                "Mặc Ngọc đã ôn dưỡng tối đa ở giai này."
            );
            let (material, money, level) = nurture_cost(state, old)?;
            ensure!(
                character_level(ch) >= level,
                "Chưa đủ cấp ôn dưỡng Mặc Ngọc."
            );
            let today = day(now);
            let used = if item["odt"][0] == today {
                item["odt"][1]
                    .as_i64()
                    .filter(|n| (0..=3).contains(n))
                    .context("Số lượt ôn dưỡng không hợp lệ.")?
            } else {
                0
            };
            let bought = if ch["uses"]["day"] == today {
                ch["uses"]["n"]
                    .get("jade")
                    .map_or(Some(0), Value::as_i64)
                    .filter(|n| (0..=2).contains(n))
                    .context("Số lượt mua ôn dưỡng không hợp lệ.")?
            } else {
                0
            };
            ensure!(used < 1 + bought, "Đã hết lượt ôn dưỡng hôm nay.");
            pay_cost(&mut next, money, &[("ngocTuy", material)])?;
            item["od"] = json!(old + 1);
            item["odt"] = json!([today, used + 1]);
        }
        "jadeHeart" => {
            let at = data["at"]
                .as_u64()
                .filter(|at| *at < UNLOCK.len() as u64 && stage >= UNLOCK[*at as usize])
                .context("Chưa mở Ngọc Tâm này.")? as usize;
            let dir = data["dir"]
                .as_str()
                .filter(|dir| matches!(*dir, "ho" | "sat" | "linh"))
                .context("Hướng Ngọc Tâm không hợp lệ.")?;
            let mut chosen = hearts(&item, stage)?;
            ensure!(at <= chosen.len(), "Hãy chọn Ngọc Tâm theo thứ tự.");
            ensure!(
                chosen.get(at).is_none_or(|old| old != dir),
                "Đang sử dụng hướng Ngọc Tâm này."
            );
            if at < chosen.len() {
                let changes = unsigned_field(&item, "tz", MAX_SAFE_INTEGER - 1)?;
                if changes > 0 {
                    let material = if stage >= 5 {
                        (0.5 * MATERIALS[stage - 5] as f64 * if stage == 11 { 60.0 } else { 10.0 })
                            .round() as i64
                    } else {
                        0
                    };
                    let tier = tier(state, stage)?;
                    let money = (0.5 * stage_weight(stage) * hourly_linh_thach(LEVELS[tier - 1]))
                        .round() as i64;
                    pay_cost(&mut next, money, &[("ngocTuy", material)])?;
                }
                item["tz"] = json!(changes + 1);
                chosen[at] = json!(dir);
            } else {
                chosen.push(json!(dir));
            }
            item["tam"] = json!(chosen);
        }
        "jadeWash" | "jadeWashKeep" | "jadeWashWish" => {
            ensure!(stage >= 5, "Ngọc Văn mở từ Mặc Ngọc giai 5.");
            initialize_item(&mut item, roll);
            let lines = glyphs(&item, "jv")?;
            match msg {
                "jadeWashKeep" => {
                    let take = data["take"]
                        .as_bool()
                        .context("Lựa chọn Ngọc Văn không hợp lệ.")?;
                    let candidate = glyphs(&item, "jvp")?;
                    ensure!(
                        candidate.len() == lines.len(),
                        "Kết quả Ngọc Văn không hợp lệ."
                    );
                    if take {
                        item["jv"] = json!(candidate);
                    }
                    item.as_object_mut().unwrap().remove("jvp");
                }
                "jadeWashWish" => {
                    ensure!(
                        item.get("jvp").is_none_or(Value::is_null),
                        "Hãy chọn giữ hoặc nhận kết quả trước."
                    );
                    let key = data.get("key").context("Thiếu nguyện ước Ngọc Văn.")?;
                    if key.is_null() {
                        item.as_object_mut().unwrap().remove("jvt");
                        item.as_object_mut().unwrap().remove("jvn");
                    } else {
                        let key = key
                            .as_str()
                            .filter(|key| GLYPH_KEYS.contains(key))
                            .context("Nguyện ước Ngọc Văn không hợp lệ.")?;
                        if item["jvt"] != key {
                            item["jvt"] = json!(key);
                            item["jvn"] = json!(0);
                        }
                    }
                }
                "jadeWash" => {
                    ensure!(
                        item.get("jvp").is_none_or(Value::is_null),
                        "Hãy chọn giữ hoặc nhận kết quả trước."
                    );
                    let requested = data["locks"]
                        .as_array()
                        .context("Danh sách khóa Ngọc Văn không hợp lệ.")?;
                    ensure!(
                        requested.len() < lines.len(),
                        "Cần để ít nhất một dòng chưa khóa."
                    );
                    let mut locks = HashSet::new();
                    for index in requested {
                        let at = index
                            .as_u64()
                            .filter(|at| *at < lines.len() as u64)
                            .context("Dòng khóa Ngọc Văn không hợp lệ.")?
                            as usize;
                        ensure!(locks.insert(at), "Dòng khóa Ngọc Văn bị trùng.");
                    }
                    let wish = item
                        .get("jvt")
                        .filter(|key| !key.is_null())
                        .map(|key| {
                            key.as_str()
                                .filter(|key| GLYPH_KEYS.contains(key))
                                .context("Nguyện ước Ngọc Văn không hợp lệ.")
                        })
                        .transpose()?;
                    let held = wish.is_some_and(|key| {
                        lines
                            .iter()
                            .enumerate()
                            .any(|(at, line)| locks.contains(&at) && line["k"] == key)
                    });
                    let pity = unsigned_field(&item, "jvn", MAX_SAFE_INTEGER - 1)?;
                    let forced = wish.is_some() && !held && pity + 1 >= 150;
                    let today = day(now);
                    let free = item["jvf"] != today;
                    let n = locks.len() as i64;
                    let cost = 1 + n * (n + 1) / 2 - i64::from(free);
                    pay_cost(&mut next, 0, &[("tayNgocThach", cost)])?;
                    let candidate = roll_glyphs(&lines, &locks, wish, forced, roll);
                    if let Some(wish) = wish.filter(|_| !held) {
                        let red = candidate.iter().enumerate().any(|(at, line)| {
                            !locks.contains(&at)
                                && line["k"] == wish
                                && line["r"].as_i64().unwrap_or(0) >= 95
                        });
                        item["jvn"] = json!(if red { 0 } else { pity + 1 });
                    }
                    item["jvp"] = json!(candidate);
                    if free {
                        item["jvf"] = json!(today);
                    }
                }
                _ => unreachable!(),
            }
        }
        _ => unreachable!(),
    }
    // Material stacks can disappear before the jade's bag slot. Resolve its
    // UID again after payment rather than writing through a stale array index.
    let path = unique_path(&next, &uid)?;
    set_item(&mut next, &path, item);
    *ch = next;
    Ok(())
}

fn fraction(key: &str) -> bool {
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
}

pub(super) fn apply_stats(item: &Value, normal: &mut HashMap<String, f64>) {
    let Some(stage) = item["id"].as_str().and_then(stage) else {
        return;
    };
    let od = item["od"].as_i64().unwrap_or(0).clamp(0, capacity(stage));
    let scale = 0.022 * (1.0 + 0.025 * od as f64);
    for (key, value) in normal.iter_mut() {
        *value *= scale;
        *value = if value.abs() >= 1.0 && !fraction(key) {
            value.round()
        } else {
            (*value * 1000.0).round() / 1000.0
        };
    }
    let mut add = |key: &str, value: f64| {
        *normal.entry(key.into()).or_default() += value;
    };
    let choices = hearts(item, stage).unwrap_or_default();
    for (at, dir) in choices.iter().filter_map(Value::as_str).enumerate() {
        match (dir, at) {
            ("ho", 0 | 1) => add("dmgTakenPct", -0.03),
            ("ho", 2) => add("dmgTakenPct", -0.06),
            ("sat", 0) => {
                add("dmgPct", 0.008);
                add("lifesteal", 0.01);
            }
            ("sat", 1) => add("dmgPct", 0.016),
            ("sat", 2) => add("dmgPct", 0.02),
            ("linh", 0) => add("cdr", 0.025),
            ("linh", 1) => add("cdr", 0.03),
            ("linh", 2) => add("cdr", 0.035),
            _ => {}
        }
        if dir == "ho" && at == 1 {
            add("reflect", 0.02);
        }
    }
    if choices.len() == 3 {
        if choices.iter().all(|dir| dir == &choices[0]) {
            match choices[0].as_str() {
                Some("ho") => add("maxHpPct", 0.015),
                Some("sat") => add("critDmg", 0.04),
                Some("linh") => add("cdr", 0.015),
                _ => {}
            }
        } else if ["ho", "sat", "linh"]
            .iter()
            .all(|dir| choices.iter().any(|v| v == dir))
        {
            add("dmgPct", 0.004);
            add("dmgTakenPct", -0.004);
            add("cdr", 0.004);
        }
    }
    if stage < 5 {
        return;
    }
    let quality = item["q"].as_i64().unwrap_or(3).clamp(3, 5) as usize;
    let quality_scale = [0.0, 0.0, 0.0, 0.6, 0.8, 1.0][quality];
    let mut lines: HashMap<String, f64> = HashMap::new();
    for line in item["jv"].as_array().into_iter().flatten().take(quality) {
        let Some(key) = line["k"].as_str() else {
            continue;
        };
        let cap = match key {
            "atk" => 0.007,
            "dmgPct" => 0.0065,
            "critDmg" => 0.02,
            "pen" | "cdr" => 0.012,
            "aspdPct" => 0.02,
            "effHit" | "healPct" => 0.04,
            "maxHpPct" => 0.03,
            "dmgTakenPct" => -0.02,
            "lifesteal" => 0.01,
            "critRes" => 0.024,
            _ => continue,
        };
        let Some(rank) = line["r"]
            .as_f64()
            .filter(|v| v.is_finite() && (0.0..=100.0).contains(v))
        else {
            continue;
        };
        let value = cap * quality_scale * rank / 100.0;
        let mut line = |key: &str| {
            let total = lines.entry(key.into()).or_default();
            *total = ((*total + value) * 100_000.0).round() / 100_000.0;
        };
        if key == "atk" {
            line("patkPct");
            line("matkPct");
        } else {
            line(key);
        }
    }
    for (key, value) in lines {
        add(&key, value);
    }
}

#[cfg(test)]
#[path = "inventory_jade_wash_tests.rs"]
mod wash_tests;

#[cfg(test)]
mod tests {
    use super::*;

    fn instant(value: &str) -> i64 {
        chrono::DateTime::parse_from_rfc3339(value)
            .unwrap()
            .timestamp_millis()
    }

    fn now() -> i64 {
        instant("2026-11-28T05:00:00Z")
    }

    fn character(stage: usize) -> Value {
        json!({
            "realm":11,"layer":1,"hp":100,"linhThach":100_000_000,
            "inventory":[{"id":"ngocTuy","qty":999},
                {"uid":"jade","id":format!("macNgoc_{stage}"),"q":3,"qty":1,
                 "od":0,"tam":[],"tz":0,"locked":true}],
            "equipment":{},"wallet":{"ngoc":1000,"khoa":1000}
        })
    }

    fn item(ch: &Value) -> &Value {
        item_at(ch, &gear_path(ch, "jade").unwrap())
    }

    fn owned(ch: &Value) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|it| it["id"] == "ngocTuy")
            .map(|it| it["qty"].as_i64().unwrap())
            .sum()
    }

    #[test]
    fn jade_nurture_matches_public_prices_level_gates_and_stage_caps() {
        let state = crate::state::test_support::state();
        for (old, material, money, gate) in [
            (0, 1, 2170, 47),
            (9, 1, 21699, 47),
            (10, 2, 3866, 56),
            (59, 6, 1_309_405, 92),
            (60, 3, 15428, 97),
            (119, 3, 925699, 97),
        ] {
            assert_eq!(nurture_cost(&state, old).unwrap(), (material, money, gate));
            let mut ch = character(11);
            ch["inventory"][1]["od"] = json!(old);
            action(
                &state,
                &mut ch,
                "jadeNurture",
                &json!({"uid":"jade","price":0,"od":999}),
                now(),
            )
            .unwrap();
            assert_eq!(item(&ch)["od"], old + 1);
            assert_eq!(ch["linhThach"], 100_000_000 - money);
            assert_eq!(owned(&ch), 999 - material);
        }
        let mut ch = character(5);
        ch["realm"] = json!(5);
        ch["layer"] = json!(2); // level 46, needs 47.
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            now()
        )
        .is_err());
        assert_eq!(ch, before);
        ch["layer"] = json!(3);
        ch["inventory"][1]["od"] = json!(10);
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            now()
        )
        .is_err());
    }

    #[test]
    fn jade_nurture_uses_one_daily_attempt_plus_bought_attempts_and_resets_at_local_midnight() {
        let state = crate::state::test_support::state();
        let mut ch = character(11);
        let before_midnight = instant("2026-11-28T16:59:59Z");
        action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            before_midnight,
        )
        .unwrap();
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            before_midnight
        )
        .is_err());
        assert_eq!(ch, before);
        ch["uses"] = json!({"day":"2026-11-28","n":{"jade":2}});
        for _ in 0..2 {
            action(
                &state,
                &mut ch,
                "jadeNurture",
                &json!({"uid":"jade"}),
                before_midnight,
            )
            .unwrap();
        }
        assert_eq!(item(&ch)["odt"], json!(["2026-11-28", 3]));
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            before_midnight
        )
        .is_err());
        assert_eq!(ch, before);
        action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            before_midnight + 1000,
        )
        .unwrap();
        assert_eq!(item(&ch)["od"], 4);
        assert_eq!(item(&ch)["odt"], json!(["2026-11-29", 1]));
    }

    #[test]
    fn jade_hearts_unlock_at_three_eight_eleven_choose_in_order_and_share_one_free_respec() {
        let state = crate::state::test_support::state();
        let mut ch = character(3);
        action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":0,"dir":"sat"}),
            now(),
        )
        .unwrap();
        assert_eq!(item(&ch)["tam"], json!(["sat"]));
        assert_eq!(item(&ch)["tz"], 0);
        action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":0,"dir":"linh"}),
            now(),
        )
        .unwrap();
        assert_eq!(item(&ch)["tz"], 1);
        assert_eq!(ch["linhThach"], 100_000_000);
        action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":0,"dir":"ho"}),
            now(),
        )
        .unwrap();
        assert_eq!(item(&ch)["tz"], 2);
        assert_eq!(ch["linhThach"], 100_000_000 - 10253);
        assert_eq!(owned(&ch), 999);
        for (stage, at, len) in [(8, 1, 2), (11, 2, 3)] {
            let path = gear_path(&ch, "jade").unwrap();
            let mut jade = item(&ch).clone();
            jade["id"] = json!(format!("macNgoc_{stage}"));
            set_item(&mut ch, &path, jade);
            let money = ch["linhThach"].clone();
            action(
                &state,
                &mut ch,
                "jadeHeart",
                &json!({"uid":"jade","at":at,"dir":"sat"}),
                now(),
            )
            .unwrap();
            assert_eq!(item(&ch)["tam"].as_array().unwrap().len(), len);
            assert_eq!(ch["linhThach"], money); // New slots remain free after a respec.
            assert_eq!(item(&ch)["tz"], 2);
        }
        action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":1,"dir":"ho"}),
            now(),
        )
        .unwrap();
        assert_eq!(owned(&ch), 909); // Final-stage respec costs 90, not a client amount.
        assert_eq!(ch["linhThach"], 100_000_000 - 10253 - 14_116_913);
    }

    #[test]
    fn jade_payments_relocate_bag_uids_and_do_not_spend_locked_materials() {
        let state = crate::state::test_support::state();
        let mut ch = character(5);
        ch["inventory"][0]["qty"] = json!(1);
        ch["inventory"]
            .as_array_mut()
            .unwrap()
            .push(json!({"uid":"neighbor","id":"hoiKhiDan","qty":3}));
        action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            now(),
        )
        .unwrap();
        assert_eq!(ch["inventory"][0]["uid"], "jade");
        assert_eq!(ch["inventory"][0]["od"], 1);
        assert_eq!(
            ch["inventory"][1],
            json!({"uid":"neighbor","id":"hoiKhiDan","qty":3})
        );
        let mut ch = character(5);
        ch["inventory"][0]["locked"] = json!(true);
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            now()
        )
        .is_err());
        assert_eq!(ch, before);
        let mut ch = character(5);
        ch["inventory"][1]["tam"] = json!(["ho"]);
        ch["inventory"][1]["tz"] = json!(1);
        action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":0,"dir":"sat"}),
            now(),
        )
        .unwrap();
        assert_eq!(owned(&ch), 994);
        assert_eq!(ch["linhThach"], 100_000_000 - 59671);
    }

    #[test]
    fn jade_rejects_forged_requests_bad_saves_locked_gates_and_foreign_ownership_atomically() {
        let state = crate::state::test_support::state();
        for (command, request) in [
            ("jadeHeart", json!({"uid":"jade","at":1,"dir":"ho"})),
            ("jadeHeart", json!({"uid":"jade","at":-1,"dir":"ho"})),
            ("jadeHeart", json!({"uid":"jade","at":0.5,"dir":"ho"})),
            ("jadeHeart", json!({"uid":"jade","at":"0","dir":"ho"})),
            ("jadeHeart", json!({"uid":"jade","at":0,"dir":"unknown"})),
            ("jadeNurture", json!({"uid":"foreign"})),
            ("jadeNurture", json!({"uid":7})),
        ] {
            let mut ch = character(11);
            let before = ch.clone();
            assert!(action(&state, &mut ch, command, &request, now()).is_err());
            assert_eq!(ch, before);
        }
        for (key, value) in [
            ("od", json!(-1)),
            ("od", json!(1.5)),
            ("od", json!("1")),
            ("od", json!(121)),
            ("id", json!("macNgoc_011")),
            ("id", json!("giaTruyenBoi")),
            ("qty", json!(2)),
        ] {
            let mut ch = character(11);
            ch["inventory"][1][key] = value;
            let before = ch.clone();
            assert!(action(
                &state,
                &mut ch,
                "jadeNurture",
                &json!({"uid":"jade"}),
                now()
            )
            .is_err());
            assert_eq!(ch, before);
        }
        for value in [json!(-1), json!("1"), json!(MAX_SAFE_INTEGER)] {
            let mut ch = character(11);
            ch["inventory"][1]["tam"] = json!(["ho"]);
            ch["inventory"][1]["tz"] = value;
            let before = ch.clone();
            assert!(action(
                &state,
                &mut ch,
                "jadeHeart",
                &json!({"uid":"jade","at":0,"dir":"sat"}),
                now()
            )
            .is_err());
            assert_eq!(ch, before);
        }
        for gate in [
            json!({"hp":0}),
            json!({"trial":{}}),
            json!({"action":"breakthrough"}),
            json!({"action":"tribulation"}),
        ] {
            let mut ch = character(11);
            ch.as_object_mut()
                .unwrap()
                .extend(gate.as_object().unwrap().clone());
            let before = ch.clone();
            assert!(action(
                &state,
                &mut ch,
                "jadeNurture",
                &json!({"uid":"jade"}),
                now()
            )
            .is_err());
            assert_eq!(ch, before);
        }
        let mut ch = character(11);
        let jade = ch["inventory"][1].clone();
        ch["equipment"]["jade"] = jade;
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            now()
        )
        .is_err());
        assert_eq!(ch, before);
        let mut ch = character(2);
        assert!(action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":0,"dir":"ho"}),
            now()
        )
        .is_err());
        let mut ch = character(4);
        assert!(action(
            &state,
            &mut ch,
            "jadeNurture",
            &json!({"uid":"jade"}),
            now()
        )
        .is_err());
        let mut ch = character(11);
        ch["inventory"][1]["tam"] = json!(["sat"]);
        assert!(action(
            &state,
            &mut ch,
            "jadeHeart",
            &json!({"uid":"jade","at":0,"dir":"sat"}),
            now()
        )
        .is_err());
    }

    #[test]
    fn jade_stats_apply_public_scale_after_all_item_lines_then_hearts_resonance_and_glyphs() {
        let mut normal = HashMap::from([
            ("maxHp".into(), 1000.0),
            ("patk".into(), 123.0),
            ("crit".into(), 0.1),
            ("mpRegen".into(), 10.0),
        ]);
        apply_stats(
            &json!({"id":"macNgoc_11","q":5,"od":10,"tam":["sat","sat","sat"],
            "jv":[{"k":"atk","r":100},{"k":"dmgPct","r":50},{"k":"unknown","r":100}]}),
            &mut normal,
        );
        for (key, expected) in [
            // Public JavaScript computes 1000 * (.022 * 1.25) just below 27.5.
            ("maxHp", 27.0),
            ("patk", 3.0),
            ("crit", 0.003),
            ("mpRegen", 0.275),
            ("dmgPct", 0.04725),
            ("lifesteal", 0.01),
            ("critDmg", 0.04),
            ("patkPct", 0.007),
            ("matkPct", 0.007),
        ] {
            assert!(
                (normal[key] - expected).abs() < 1e-10,
                "{key}: {}",
                normal[key]
            );
        }
        for (dirs, key, expected) in [
            (json!(["ho", "ho", "ho"]), "dmgTakenPct", -0.12),
            (json!(["linh", "linh", "linh"]), "cdr", 0.105),
            (json!(["ho", "sat", "linh"]), "dmgPct", 0.02),
            (json!(["ho", "ho", "sat"]), "dmgPct", 0.02),
        ] {
            let mut out = HashMap::new();
            apply_stats(&json!({"id":"macNgoc_11","tam":dirs}), &mut out);
            assert!((out[key] - expected).abs() < 1e-10);
        }
        let mut legacy = HashMap::new();
        apply_stats(&json!({"id":"macNgoc_11"}), &mut legacy);
        assert_eq!(legacy.get("reflect").copied().unwrap_or(0.0), 0.0); // Ho at first slot has no reflection.
    }

    #[tokio::test]
    async fn jade_runtime_stats_scale_equipped_items_include_regeneration_and_ignore_bag_jades() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Jade", "thaiHu", &json!({}), "kim")
            .await;
        state.recalculate_character_stats(&mut ch);
        let base = ch["stats"].clone();
        ch["equipment"]["jade"] = json!({"uid":"jade","id":"macNgoc_11","q":3,"plus":0,"star":0,
            "od":120,"tam":["ho","ho","ho"],"aff":[["hpRegen",500],["mpRegen",500]],
            "jv":[{"k":"atk","r":55},{"k":"pen","r":55},{"k":"cdr","r":55}]});
        state.recalculate_character_stats(&mut ch);
        let grown = ch["stats"].clone();
        assert!(grown["maxHp"].as_i64().unwrap() > base["maxHp"].as_i64().unwrap());
        assert!(grown["hpRegen"].as_i64().unwrap() > base["hpRegen"].as_i64().unwrap());
        assert!(grown["mpRegen"].as_i64().unwrap() > base["mpRegen"].as_i64().unwrap());
        assert!((grown["dmgTakenPct"].as_f64().unwrap() + 0.12).abs() < 1e-10);
        let jade = ch["equipment"]
            .as_object_mut()
            .unwrap()
            .remove("jade")
            .unwrap();
        ch["inventory"].as_array_mut().unwrap().push(jade);
        state.recalculate_character_stats(&mut ch);
        assert_eq!(ch["stats"], base);
    }

    #[tokio::test]
    async fn jade_handlers_commit_costs_stats_and_final_ack_once_and_roll_back_failed_storage() {
        for command in ["jadeNurture", "jadeHeart"] {
            let state = crate::state::test_support::state();
            let mut ch = state
                .build_new_character(1, "Jade", "thaiHu", &json!({}), "kim")
                .await;
            let fixture = character(11);
            ch.as_object_mut()
                .unwrap()
                .extend(fixture.as_object().unwrap().clone());
            let mut jade = ch["inventory"].as_array_mut().unwrap().remove(1);
            jade["od"] = json!(119);
            jade["tam"] = json!(["ho", "linh", "sat"]);
            jade["tz"] = json!(1);
            ch["equipment"]["jade"] = jade;
            state.recalculate_character_stats(&mut ch);
            state.db.write().await.characters.insert(1, ch);
            state.mutate_persisted(|_| Ok(())).await.unwrap();
            let before = state.db.read().await.characters[&1].clone();
            let request = json!({"uid":"jade","at":0,"dir":"sat","od":999,"money":0});
            let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
            let blocked = state.data_dir.join("runtime_db.json.tmp");
            std::fs::create_dir(&blocked).unwrap();
            assert!(
                super::super::handle_inventory_smith_message(&state, 1, &tx, command, &request)
                    .await
            );
            assert_eq!(state.db.read().await.characters[&1], before);
            let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(packet["type"], "toast");
            assert!(rx.try_recv().is_err());
            std::fs::remove_dir(blocked).unwrap();
            assert!(
                super::super::handle_inventory_smith_message(&state, 1, &tx, command, &request)
                    .await
            );
            let committed = state.db.read().await.characters[&1].clone();
            if command == "jadeNurture" {
                assert_eq!(committed["equipment"]["jade"]["od"], 120);
                assert_eq!(owned(&committed), 996);
                assert_eq!(committed["linhThach"], 100_000_000 - 925699);
            } else {
                assert_eq!(
                    committed["equipment"]["jade"]["tam"],
                    json!(["sat", "linh", "sat"])
                );
                assert_eq!(committed["equipment"]["jade"]["tz"], 2);
                assert_eq!(owned(&committed), 909);
                assert_eq!(committed["linhThach"], 100_000_000 - 14_116_913);
                assert!(
                    committed["stats"]["dmgPct"].as_f64().unwrap()
                        > before["stats"]["dmgPct"].as_f64().unwrap()
                );
            }
            let disk: crate::state::PersistentDb = serde_json::from_slice(
                &std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            )
            .unwrap();
            assert_eq!(disk.characters[&1], committed);
            let wallet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(wallet["type"], "wallet");
            assert_eq!(wallet["data"], committed["wallet"]);
            let me: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(me["type"], "me");
            assert_eq!(me["data"], committed);
            assert!(rx.try_recv().is_err());
        }
    }
}
