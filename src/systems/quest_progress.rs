//! Quest objectives are evaluated from server-owned character state. Combat,
//! conversations and completed activities remain authoritative event counters.
use crate::state::AppState;
use chrono::{Datelike, Utc};
use serde_json::{json, Value};
use std::{
    collections::hash_map::DefaultHasher,
    hash::{Hash, Hasher},
};

pub fn fingerprint(ch: &Value) -> u64 {
    let mut hash = DefaultHasher::new();
    for key in [
        "quests",
        "realm",
        "layer",
        "inventory",
        "overflow",
        "equipment",
        "skills",
        "tamPhap",
        "attrs",
        "map",
        "instance",
        "x",
        "y",
        "tower",
        "dv",
        "lk",
        "tt",
        "svActivityDone",
        "gv",
        "root",
    ] {
        ch.get(key).hash(&mut hash);
    }
    hash.finish()
}

fn level(ch: &Value) -> i64 {
    ch["realm"]
        .as_i64()
        .unwrap_or(0)
        .max(0)
        .saturating_mul(9)
        .saturating_add(ch["layer"].as_i64().unwrap_or(1).clamp(1, 9))
        .saturating_sub(1)
}

pub(crate) fn periods(now: i64) -> (String, String) {
    let shifted = chrono::DateTime::from_timestamp_millis(now.saturating_add(25_200_000))
        .unwrap_or_else(Utc::now);
    let monday = shifted.date_naive()
        - chrono::Duration::days(i64::from(shifted.weekday().num_days_from_monday()));
    (
        shifted.format("%Y-%m-%d").to_string(),
        format!("W{}", monday.format("%Y-%m-%d")),
    )
}

fn period<'a>(quest: &Value, day: &'a str, week: &'a str) -> Option<&'a str> {
    match quest["type"].as_str() {
        Some("daily") => Some(day),
        Some("weekly") => Some(week),
        _ => None,
    }
}

/// Keep the public daily/weekly completion ledger, while permanent quest
/// prerequisites remain in `done`. Legacy completions migrate without paying twice.
pub fn reset_periods(state: &AppState, ch: &mut Value, now: i64) {
    if !ch["quests"].is_object() {
        return;
    }
    let (day, week) = periods(now);
    if ch["quests"]["_periods"]["day"] == day && ch["quests"]["_periods"]["week"] == week {
        return;
    }
    let old_day = ch["quests"]["_periods"]["day"].as_str().map(str::to_owned);
    let old_week = ch["quests"]["_periods"]["week"].as_str().map(str::to_owned);
    for key in ["daily", "lv", "active"] {
        if !ch["quests"][key].is_object() {
            ch["quests"][key] = json!({});
        }
    }
    for quest in &state.quests_catalog {
        let Some(id) = quest["id"].as_str() else {
            continue;
        };
        let Some(current) = period(quest, &day, &week) else {
            continue;
        };
        let legacy_done = ch["quests"]["done"]
            .as_array()
            .is_some_and(|done| done.contains(&json!(id)));
        if legacy_done && ch["quests"]["daily"].get(id).is_none() {
            ch["quests"]["daily"][id] = json!(current);
        }
        let expired = if quest["type"] == "daily" {
            old_day.as_deref().is_some_and(|old| old != day)
        } else {
            old_week.as_deref().is_some_and(|old| old != week)
        };
        if expired {
            ch["quests"]["active"].as_object_mut().unwrap().remove(id);
            ch["quests"]["lv"].as_object_mut().unwrap().remove(id);
        }
    }
    if let Some(done) = ch["quests"]["done"].as_array_mut() {
        done.retain(|id| {
            !id.as_str()
                .and_then(|id| state.quests_by_id.get(id))
                .is_some_and(|quest| period(quest, &day, &week).is_some())
        });
    }
    ch["quests"]["_periods"] = json!({"day":day,"week":week});
}

pub fn completed_at(ch: &Value, quest: &Value, now: i64) -> bool {
    let (day, week) = periods(now);
    if let Some(current) = period(quest, &day, &week) {
        return ch["quests"]["daily"][quest["id"].as_str().unwrap_or("")] == current;
    }
    ch["quests"]["done"]
        .as_array()
        .is_some_and(|done| done.contains(&quest["id"]))
}

pub fn requirements_met_at(ch: &Value, quest: &Value, now: i64) -> bool {
    let done = ch["quests"]["done"].as_array();
    !completed_at(ch, quest, now)
        && quest["requires"].as_array().is_none_or(|required| {
            required
                .iter()
                .all(|id| done.is_some_and(|done| done.contains(id)))
        })
}

fn rotating_quests(state: &AppState, now: i64) -> Vec<&str> {
    let ids: Vec<_> = state
        .quests_catalog
        .iter()
        .filter(|q| q["rotate"] == true)
        .filter_map(|q| q["id"].as_str())
        .collect();
    let mut seed = 2_166_136_261_u32;
    for byte in periods(now).1.bytes() {
        seed = (seed ^ u32::from(byte)).wrapping_mul(16_777_619);
    }
    let mut chosen = Vec::new();
    while chosen.len() < 3.min(ids.len()) {
        seed = (seed ^ (seed >> 15)).wrapping_mul(2_246_822_507);
        let id = ids[seed as usize % ids.len()];
        if !chosen.contains(&id) {
            chosen.push(id);
        }
    }
    chosen
}

/// The public rotating-order dialogue and tinhVuc.zn promise permanent
/// cosmetics after four/eight consecutive fully completed three-order weeks.
/// Call within the same durable character transaction as the final turn-in.
pub(crate) fn record_weekly_set(state: &AppState, ch: &mut Value, now: i64) {
    let selected = rotating_quests(state, now);
    let week = periods(now).1;
    if selected.len() != 3 || !selected.iter().all(|id| ch["quests"]["daily"][*id] == week) {
        return;
    }
    let last = ch["quests"]["weekly"]["last"].as_str();
    if last.is_some_and(|last| last >= week.as_str()) {
        return;
    }
    let previous_week = periods(now.saturating_sub(7 * 86_400_000)).1;
    let streak = if last == Some(previous_week.as_str()) {
        ch["quests"]["weekly"]["streak"]
            .as_i64()
            .unwrap_or(0)
            .max(0)
            .saturating_add(1)
    } else {
        1
    };
    let best = ch["quests"]["weekly"]["best"]
        .as_i64()
        .unwrap_or(0)
        .max(streak);
    if !ch["quests"]["weekly"].is_object() {
        ch["quests"]["weekly"] = json!({});
    }
    ch["quests"]["weekly"]["last"] = json!(week);
    ch["quests"]["weekly"]["streak"] = json!(streak);
    ch["quests"]["weekly"]["best"] = json!(best);
    let mut granted = false;
    for (need, id) in [(4, "khungTranYeu"), (8, "nenTranYeu")] {
        if streak < need {
            continue;
        }
        if !ch["cos"].is_object() {
            ch["cos"] = json!({});
        }
        if !ch["cos"]["own"].is_array() {
            ch["cos"]["own"] = json!([]);
        }
        let owned = ch["cos"]["own"].as_array_mut().unwrap();
        if !owned.iter().any(|value| value == id) {
            owned.push(json!(id));
            granted = true;
        }
    }
    if granted {
        state.recalculate_character_stats(ch);
    }
}

pub fn eligible_at(state: &AppState, ch: &Value, quest: &Value, now: i64) -> bool {
    requirements_met_at(ch, quest, now)
        && level(ch) >= quest["minLevel"].as_i64().unwrap_or(0)
        && quest["maxLevel"]
            .as_i64()
            .is_none_or(|max| level(ch) <= max)
        && (quest["rotate"] != true
            || rotating_quests(state, now).contains(&quest["id"].as_str().unwrap_or("")))
}

pub fn accept_unlocked(state: &AppState, ch: &mut Value) {
    accept_unlocked_at(state, ch, Utc::now().timestamp_millis());
}

pub(crate) fn accept_unlocked_at(state: &AppState, ch: &mut Value, now: i64) {
    if !ch["quests"].is_object() {
        return;
    }
    reset_periods(state, ch, now);
    if !ch["quests"]["done"].is_array() {
        ch["quests"]["done"] = json!([]);
    }
    if !ch["quests"]["active"].is_object() {
        ch["quests"]["active"] = json!({});
    }
    for quest in &state.quests_catalog {
        let Some(id) = quest["id"].as_str() else {
            continue;
        };
        if quest["autoAccept"] != true
            || !eligible_at(state, ch, quest, now)
            || ch["quests"]["active"].get(id).is_some()
        {
            continue;
        }
        let count = quest["objectives"].as_array().map_or(0, Vec::len);
        if count > 0 {
            ch["quests"]["active"][id] = json!(vec![0; count]);
        }
    }
}

fn collect_ids<'a>(state: &'a AppState, id: &'a str) -> Vec<&'a str> {
    let base = state
        .items_catalog
        .get(id)
        .and_then(|d| d["questOf"].as_str())
        .unwrap_or(id);
    let mut ids = vec![id];
    if base != id {
        ids.push(base);
    }
    for (other, def) in &state.items_catalog {
        if def["questOf"] == base && other != id {
            ids.push(other);
        }
    }
    ids
}

fn owned_collection(state: &AppState, ch: &Value, id: &str) -> i64 {
    let ids = collect_ids(state, id);
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .chain(ch["overflow"].as_array().into_iter().flatten())
        .filter(|item| {
            item["id"].as_str().is_some_and(|id| ids.contains(&id)) && item["locked"] != true
        })
        .fold(0_i64, |sum, item| {
            sum.saturating_add(item["qty"].as_i64().unwrap_or(1).max(0))
        })
}

fn positive_values(value: &Value) -> i64 {
    value
        .as_object()
        .into_iter()
        .flat_map(|v| v.values())
        .fold(0_i64, |sum, v| {
            sum.saturating_add(v.as_i64().unwrap_or(0).max(0))
        })
}

fn derived(state: &AppState, ch: &Value, objective: &Value) -> Option<i64> {
    let yes = |value: bool| i64::from(value);
    match objective["kind"].as_str()? {
        "collect" => Some(owned_collection(state, ch, objective["item"].as_str()?)),
        "realm" => {
            Some(yes(ch["realm"].as_i64().unwrap_or(0)
                >= objective["realm"].as_i64().unwrap_or(i64::MAX)))
        }
        "equip" => Some(yes(ch["equipment"]
            .as_object()
            .is_some_and(|eq| eq.values().any(|v| v["id"].as_str().is_some())))),
        "skill" => Some(yes(ch["skills"].as_object().is_some_and(|skills| {
            skills.iter().any(|(id, lv)| {
                lv.as_i64().unwrap_or(0) > 0
                    && state
                        .skills_catalog
                        .get(id)
                        .is_some_and(|skill| skill["basic"] != true && !skill["basic"].is_object())
            })
        }))),
        "attr" => Some(yes(positive_values(&ch["attrs"]) > 0)),
        "tamPhap" => {
            let cur = ch["tamPhap"]["cur"].as_u64().unwrap_or(0) as usize;
            Some(yes(ch["tamPhap"]["pages"]
                .get(cur)
                .is_some_and(|page| positive_values(page) > 0)))
        }
        "reach" => Some(yes(ch["map"] == objective["map"]
            && ch["instance"].as_str().is_none_or(str::is_empty)
            && ch["x"]
                .as_f64()
                .zip(ch["y"].as_f64())
                .zip(objective["x"].as_f64().zip(objective["y"].as_f64()))
                .is_some_and(|((x, y), (tx, ty))| {
                    x.is_finite()
                        && y.is_finite()
                        && (x - tx).hypot(y - ty)
                            <= objective["r"].as_f64().unwrap_or(3.5).clamp(0.0, 20.0)
                }))),
        "tower" => Some(
            ["solo", "party", "best"]
                .iter()
                .map(|key| ch["tower"][*key].as_i64().unwrap_or(0))
                .max()
                .unwrap_or(0),
        ),
        "vault" => objective["vault"]
            .as_str()
            .map(|id| yes(ch["svActivityDone"][id] == true)),
        "lk" => Some(ch["lk"]["n"].as_i64().unwrap_or(0)),
        "tt" => Some(positive_values(&ch["tt"]["n"])),
        "dv" => match objective["act"].as_str()? {
            "pick" => Some(yes(ch["dv"]["el"].is_string())),
            "up" => Some(ch["dv"]["lv"].as_i64().unwrap_or(0)),
            _ => None,
        },
        "jadePlus" => Some(
            ch["inventory"]
                .as_array()
                .into_iter()
                .flatten()
                .chain(ch["overflow"].as_array().into_iter().flatten())
                .chain(
                    ch["equipment"]
                        .as_object()
                        .into_iter()
                        .flat_map(|eq| eq.values()),
                )
                .filter(|item| {
                    item["id"]
                        .as_str()
                        .is_some_and(|id| id == "macNgoc" || id.starts_with("macNgoc_"))
                })
                .map(|item| item["plus"].as_i64().unwrap_or(0))
                .max()
                .unwrap_or(0),
        ),
        _ => None,
    }
}

/// Refresh derived objectives and finish ready automatic quests once. Completion
/// removes an active quest before granting rewards, so retries cannot duplicate it.
pub fn refresh(state: &AppState, ch: &mut Value) {
    refresh_at(state, ch, Utc::now().timestamp_millis());
}

pub fn refresh_at(state: &AppState, ch: &mut Value, now: i64) {
    // Reconcile a board completed before this reward hook was deployed. The
    // current-period ledger remains the authority; older boards never backpay.
    record_weekly_set(state, ch, now);
    for _ in 0..=state.quests_catalog.len() {
        accept_unlocked_at(state, ch, now);
        let ids: Vec<String> = ch["quests"]["active"]
            .as_object()
            .into_iter()
            .flat_map(|active| active.keys().cloned())
            .collect();
        for id in &ids {
            let Some(quest) = state.quests_by_id.get(id) else {
                continue;
            };
            let Some(objectives) = quest["objectives"].as_array() else {
                continue;
            };
            let mut progress = ch["quests"]["active"][id]
                .as_array()
                .cloned()
                .unwrap_or_default();
            progress.resize(objectives.len(), json!(0));
            progress.truncate(objectives.len());
            for (i, objective) in objectives.iter().enumerate() {
                let required = objective["count"].as_i64().unwrap_or(1).max(1);
                if let Some(value) = derived(state, ch, objective) {
                    // Reaching a place or learning a skill is a lasting event;
                    // collections must still be owned when the quest is handed in.
                    let value = if objective["kind"] == "collect" || objective["kind"] == "vault" {
                        value
                    } else {
                        value.max(progress[i].as_i64().unwrap_or(0))
                    };
                    progress[i] = json!(value.clamp(0, required));
                } else {
                    progress[i] = json!(progress[i].as_i64().unwrap_or(0).clamp(0, required));
                }
            }
            ch["quests"]["active"][id] = json!(progress);
        }
        let mut completed = false;
        for id in ids {
            let Some(quest) = state.quests_by_id.get(&id) else {
                continue;
            };
            if quest["autoComplete"] != true {
                continue;
            }
            let before = ch["quests"]["active"].get(&id).is_some();
            crate::ws::complete_quest_by_id_at(state, ch, &id, now);
            completed |= before && ch["quests"]["active"].get(&id).is_none();
        }
        if !completed {
            break;
        }
    }
}

/// Movement uses a narrow character transaction. Avoid the full catalog pass
/// until an active reach objective actually gains server-validated progress.
pub fn tracks_movement(state: &AppState, ch: &Value) -> bool {
    ch["quests"]["active"]
        .as_object()
        .into_iter()
        .flat_map(|active| active.iter())
        .any(|(id, progress)| {
            state
                .quests_by_id
                .get(id)
                .and_then(|q| q["objectives"].as_array())
                .is_some_and(|objectives| {
                    objectives.iter().enumerate().any(|(index, objective)| {
                        objective["kind"] == "reach"
                            && progress[index].as_i64().unwrap_or(0)
                                < objective["count"].as_i64().unwrap_or(1).max(1)
                    })
                })
        })
}

pub fn refresh_after_movement(state: &AppState, ch: &mut Value) -> bool {
    let improves = ch["quests"]["active"]
        .as_object()
        .into_iter()
        .flat_map(|active| active.iter())
        .any(|(id, progress)| {
            state
                .quests_by_id
                .get(id)
                .and_then(|q| q["objectives"].as_array())
                .is_some_and(|objectives| {
                    objectives.iter().enumerate().any(|(index, objective)| {
                        objective["kind"] == "reach"
                            && derived(state, ch, objective)
                                .is_some_and(|value| value > progress[index].as_i64().unwrap_or(0))
                    })
                })
        });
    if improves {
        refresh(state, ch);
    }
    improves
}

/// Only canonical counters emitted by successful activity implementations count
/// toward the rotating weekly orders. Command names never grant progress.
pub fn record_activity(state: &AppState, ch: &mut Value, key: &str, amount: i64) {
    if matches!(
        key,
        "craft"
            | "vault"
            | "boss"
            | "tower"
            | "hoangLang"
            | "tide"
            | "treasure"
            | "enhance"
            | "thuongHoi"
            | "worldBoss"
    ) {
        record_amount(state, ch, "act", Some(key), amount);
    }
}

/// Only call after a validated server-side action has succeeded.
pub fn record_amount(state: &AppState, ch: &mut Value, kind: &str, key: Option<&str>, amount: i64) {
    if amount <= 0 {
        return;
    }
    reset_periods(state, ch, Utc::now().timestamp_millis());
    let ids: Vec<String> = ch["quests"]["active"]
        .as_object()
        .into_iter()
        .flat_map(|active| active.keys().cloned())
        .collect();
    for id in ids {
        let Some(objectives) = state
            .quests_by_id
            .get(&id)
            .and_then(|q| q["objectives"].as_array())
        else {
            continue;
        };
        for (index, objective) in objectives.iter().enumerate() {
            let matches = objective["kind"] == kind
                && match kind {
                    "act" => key.is_some_and(|key| objective["key"] == key),
                    "gv" | "dv" => key.is_some_and(|key| objective["act"] == key),
                    "vault" => false, // Derived from the completed dungeon ID, never a generic event.
                    _ => key.is_none(),
                };
            if !matches {
                continue;
            }
            let required = objective["count"].as_i64().unwrap_or(1).max(1);
            let current = ch["quests"]["active"][&id][index].as_i64().unwrap_or(0);
            ch["quests"]["active"][&id][index] =
                json!(current.saturating_add(amount).clamp(0, required));
        }
    }
}

pub fn record_kill(state: &AppState, ch: &mut Value, monster_kind: &str) {
    let Some(monster) = state.monsters_catalog.get(monster_kind) else {
        return;
    };
    super::ui_actions::record_boss_progress(
        state, ch, monster_kind, Utc::now().timestamp_millis(),
    );
    reset_periods(state, ch, Utc::now().timestamp_millis());
    let base = monster["base"].as_str().unwrap_or(monster_kind);
    let boss = monster["boss"].is_object() || monster["boss"] == true;
    let elite = monster["elite"].is_object() || monster["elite"] == true;
    let world_boss = monster["worldBoss"] == true;
    let ids: Vec<String> = ch["quests"]["active"]
        .as_object()
        .into_iter()
        .flat_map(|active| active.keys().cloned())
        .collect();
    for id in ids {
        let Some(objectives) = state
            .quests_by_id
            .get(&id)
            .and_then(|q| q["objectives"].as_array())
        else {
            continue;
        };
        for (index, objective) in objectives.iter().enumerate() {
            let matches = match objective["kind"].as_str().unwrap_or("") {
                "kill" => objective["monster"].as_str().is_some_and(|target| {
                    target == monster_kind || target == base || target == "any"
                }),
                "killMap" => ch["map"] == objective["map"] && !boss && !elite && !world_boss,
                "killAny" => {
                    !boss
                        && !elite
                        && !world_boss
                        && monster["level"].as_i64().unwrap_or(-1)
                            >= level(ch)
                                .saturating_add(objective["minLevelDiff"].as_i64().unwrap_or(-4))
                }
                "killElite" => elite,
                "killBoss" => {
                    boss && (objective["songEl"] != true || {
                        let song = ch["root"]["song"]["el"].as_str().unwrap_or("");
                        let element = crate::systems::combat::normalize_base_element(
                            monster["element"].as_str().unwrap_or(""),
                        );
                        let source = match song {
                            "kim" => "tho",
                            "moc" => "thuy",
                            "thuy" => "kim",
                            "hoa" => "moc",
                            "tho" => "hoa",
                            _ => "",
                        };
                        !world_boss && !song.is_empty() && (element == song || element == source)
                    })
                }
                _ => false,
            };
            if !matches {
                continue;
            }
            let required = objective["count"].as_i64().unwrap_or(1).max(1);
            let current = ch["quests"]["active"][&id][index].as_i64().unwrap_or(0);
            ch["quests"]["active"][&id][index] =
                json!(current.saturating_add(1).clamp(0, required));
        }
    }
    refresh(state, ch);
}

/// Spend quest-specific collection stacks before ordinary materials. Locked
/// stacks never satisfy an objective and failed reward commits discard this draft.
pub fn consume_collections(state: &AppState, ch: &mut Value, quest: &Value) -> anyhow::Result<()> {
    for objective in quest["objectives"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|o| o["kind"] == "collect")
    {
        let id = objective["item"]
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("Vật phẩm nhiệm vụ không hợp lệ."))?;
        let ids = collect_ids(state, id);
        let mut remaining = objective["count"].as_i64().unwrap_or(1).max(1);
        for candidate in ids {
            for bag in ["inventory", "overflow"] {
                let Some(items) = ch[bag].as_array_mut() else {
                    continue;
                };
                for item in items
                    .iter_mut()
                    .filter(|item| item["id"] == candidate && item["locked"] != true)
                {
                    let qty = item["qty"].as_i64().unwrap_or(1).max(0);
                    let taken = remaining.min(qty);
                    item["qty"] = json!(qty - taken);
                    remaining -= taken;
                }
                items.retain(|item| item["qty"].as_i64().unwrap_or(1) > 0);
            }
        }
        anyhow::ensure!(remaining == 0, "Chưa đủ vật phẩm nhiệm vụ.");
    }
    Ok(())
}

/// Public preloadHelper Rn/Un: kills use the level-dependent average combat
/// reward, while ltHours uses the same hourly income as shops and alchemy.
pub fn apply_extra_rewards(
    state: &AppState,
    ch: &mut Value,
    rewards: &Value,
    quest: &Value,
    multiplier: f64,
) -> Result<(), &'static str> {
    let current_level = level(ch);
    let reward_level = if quest["type"] == "daily" || quest["type"] == "weekly" {
        current_level.min(
            ch["quests"]["lv"][quest["id"].as_str().unwrap_or("")]
                .as_i64()
                .or_else(|| quest["maxLevel"].as_i64())
                .unwrap_or(current_level),
        )
    } else {
        current_level
    }
    .max(0);
    if let Some(kills) = rewards["tuViKills"].as_i64().filter(|n| *n > 0) {
        let knots = [(0, 30.), (18, 43.), (27, 48.), (36, 62.), (45, 60.)];
        let mut pace = knots.last().unwrap().1;
        for segment in knots.windows(2) {
            let [(from, a), (to, b)] = segment else {
                unreachable!()
            };
            if reward_level <= *to {
                pace = a + (b - a) * ((reward_level - from).max(0) as f64) / ((to - from) as f64);
                break;
            }
        }
        let gain = ((kills as f64) * (pace / 15.) * (300. + 9. * reward_level as f64) * multiplier)
            .round()
            .max(0.) as i64;
        ch["tuVi"] = json!(ch["tuVi"].as_i64().unwrap_or(0).saturating_add(gain));
    }
    if let Some(hours) = rewards["ltHours"]
        .as_f64()
        .filter(|h| h.is_finite() && *h > 0.)
    {
        let gain = (crate::systems::inventory_smith::hourly_linh_thach(reward_level) * hours)
            .round()
            .max(0.) as i64;
        ch["linhThach"] = json!(ch["linhThach"].as_i64().unwrap_or(0).saturating_add(gain));
    }
    if let Some(points) = rewards["skillPoints"].as_i64().filter(|n| *n > 0) {
        ch["skillPoints"] = json!(ch["skillPoints"]
            .as_i64()
            .unwrap_or(0)
            .saturating_add(points));
    }
    if let Some(stage) = rewards["evolveJade"].as_i64() {
        crate::systems::inventory_smith::evolve_owned_jade(state, ch, stage)
            .map_err(|_| "Không thể ôn dưỡng Mặc Ngọc đúng bậc.")?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn character() -> Value {
        json!({"realm":0,"layer":1,"sect":"thaiHu","map":"smThaiHu","instance":"","x":0,"y":0,
            "quests":{"active":{},"done":["p_tinhLai","p_huyetLang","p_suGia","c1_nhapMon"]},
            "inventory":[],"overflow":[],"equipment":{},"skills":{},"attrs":{},"tamPhap":{"pages":[{}],"cur":0},
            "linhThach":0,"tuVi":0,"tuViReq":18600})
    }

    #[test]
    fn quest_progress_derives_training_state_and_preserves_validated_casts() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["quests"]["active"]["c1_hocVo"] = json!([0, 0, 0, 2]);
        ch["equipment"]["weapon"] = json!({"id":"wp_thaiHu_1","uid":"weapon"});
        let skill = state
            .skills_catalog
            .iter()
            .find(|(_, skill)| {
                skill["sect"] == "thaiHu" && skill["basic"] != true && !skill["basic"].is_object()
            })
            .unwrap()
            .0;
        ch["skills"][skill] = json!(1);
        ch["tamPhap"]["pages"][0] = json!({"satY":1});
        refresh(&state, &mut ch);
        assert_eq!(ch["quests"]["active"]["c1_hocVo"], json!([1, 1, 1, 2]));
        assert!(crate::ws::complete_quest_by_id(&state, &mut ch, "c1_hocVo").is_none());
        assert!(ch["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("c1_hocVo")));
        let after = ch.clone();
        crate::ws::complete_quest_by_id(&state, &mut ch, "c1_hocVo");
        assert_eq!(ch, after);
    }

    #[test]
    fn quest_progress_collection_aliases_are_spent_and_locked_stacks_do_not_count() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["quests"]["done"]
            .as_array_mut()
            .unwrap()
            .push(json!("c1_meVu"));
        ch["quests"]["active"]["c1_thuYeu"] = json!([6, 0]);
        ch["inventory"] = json!([
            {"id":"nv_thuTam","qty":1,"uid":"quest"},
            {"id":"thuTam","qty":2,"uid":"normal"},
            {"id":"thuTam","qty":99,"uid":"locked","locked":true}]);
        refresh(&state, &mut ch);
        assert_eq!(ch["quests"]["active"]["c1_thuYeu"], json!([6, 3]));
        crate::ws::complete_quest_by_id(&state, &mut ch, "c1_thuYeu");
        assert!(ch["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("c1_thuYeu")));
        let inventory = ch["inventory"].as_array().unwrap();
        assert!(inventory
            .iter()
            .all(|item| item["uid"] != "quest" && item["uid"] != "normal"));
        assert!(inventory
            .iter()
            .any(|item| item["uid"] == "locked" && item["qty"] == 99));
    }

    #[test]
    fn quest_progress_craft_automatic_quest_respects_level_and_pays_once() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        refresh(&state, &mut ch);
        assert!(ch["quests"]["active"].get("c1_trucCoDan").is_none());
        ch["layer"] = json!(9);
        refresh(&state, &mut ch);
        assert_eq!(ch["quests"]["active"]["c1_trucCoDan"], json!([0]));
        record_activity(&state, &mut ch, "craft", 1);
        refresh(&state, &mut ch);
        assert!(ch["quests"]["active"].get("c1_trucCoDan").is_none());
        assert_eq!(ch["linhThach"], 200);
        refresh(&state, &mut ch);
        assert_eq!(ch["linhThach"], 200);
    }

    #[test]
    fn quest_progress_sect_monster_aliases_and_map_kills_are_authoritative() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["quests"]["done"]
            .as_array_mut()
            .unwrap()
            .push(json!("c1_hocVo"));
        ch["quests"]["active"]["c1_thuLuyen"] = json!([0, 0, 0]);
        let alias = state
            .monsters_catalog
            .iter()
            .find(|(_, m)| m["base"] == "daTru")
            .unwrap()
            .0;
        record_kill(&state, &mut ch, alias);
        assert_eq!(ch["quests"]["active"]["c1_thuLuyen"][1], 1);
        ch["quests"]["active"]["d_don_bichThao"] = json!([0]);
        ch["map"] = json!("bichThao");
        record_kill(&state, &mut ch, "daTru");
        assert_eq!(ch["quests"]["active"]["d_don_bichThao"][0], 1);
        ch["map"] = json!("meVu");
        record_kill(&state, &mut ch, "daTru");
        assert_eq!(ch["quests"]["active"]["d_don_bichThao"][0], 1);
    }

    #[test]
    fn quest_progress_omitted_reward_fields_are_granted_without_replacing_jade() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["equipment"]["artifact"] =
            json!({"id":"macNgoc","uid":"same","plus":3,"aff":[["patk",9]],"bound":true});
        let quest = json!({"id":"test","type":"side"});
        apply_extra_rewards(
            &state,
            &mut ch,
            &json!({"tuViKills":2,"ltHours":0.25,"skillPoints":1,"evolveJade":2}),
            &quest,
            1.5,
        )
        .unwrap();
        assert_eq!(ch["tuVi"], 1800);
        assert_eq!(ch["skillPoints"], 1);
        assert!(ch["linhThach"].as_i64().unwrap() > 0);
        assert_eq!(ch["equipment"]["artifact"]["id"], "macNgoc_2");
        assert_eq!(ch["equipment"]["artifact"]["uid"], "same");
        assert_eq!(ch["equipment"]["artifact"]["plus"], 3);
        // Public tinhVuc.js Ul(macNgoc with patk 9, 2) returns patk 59.
        assert_eq!(ch["equipment"]["artifact"]["aff"], json!([["patk", 59.0]]));
        assert_eq!(ch["equipment"]["artifact"]["tam"], json!([]));
    }

    #[tokio::test]
    async fn jade_quest_wrong_stage_rolls_back_other_rewards_and_cannot_evolve_twice() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["equipment"]["jade"] = json!({"id":"macNgoc","uid":"same","q":3,
            "plus":3,"aff":[["patk",9]],"bound":true});
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, ch.clone());
                Ok(())
            })
            .await
            .unwrap();
        let path = state.data_dir.join("runtime_db.json");
        let quest = json!({"id":"test","type":"side"});
        for target in [1, 3, 12, 2, 2] {
            let before = state.db.read().await.clone();
            let disk = tokio::fs::read(&path).await.unwrap();
            let result = state
                .mutate_persisted(|db| {
                    apply_extra_rewards(
                        &state,
                        db.characters.get_mut(&1).unwrap(),
                        &json!({"tuViKills":2,"ltHours":0.25,"skillPoints":1,
                            "evolveJade":target}),
                        &quest,
                        1.5,
                    )
                    .map_err(anyhow::Error::msg)
                })
                .await;
            if target == 2 && before.characters[&1]["equipment"]["jade"]["id"] == "macNgoc" {
                result.unwrap();
                assert_eq!(
                    state.db.read().await.characters[&1]["equipment"]["jade"]["id"],
                    "macNgoc_2"
                );
            } else {
                assert!(result.is_err());
                assert_eq!(*state.db.read().await, before);
                assert_eq!(tokio::fs::read(&path).await.unwrap(), disk);
            }
        }
    }

    #[test]
    fn quest_progress_fingerprint_skips_unrelated_wallet_and_effect_changes() {
        let mut ch = character();
        let before = fingerprint(&ch);
        ch["wallet"] = json!({"ngoc":100});
        ch["effects"] = json!([{"id":"haste","until":i64::MAX}]);
        assert_eq!(fingerprint(&ch), before);
        ch["inventory"] = json!([{"id":"huyetTinh","qty":1}]);
        assert_ne!(fingerprint(&ch), before);
    }

    #[test]
    fn quest_progress_daily_and_weekly_rewards_reset_at_vietnam_midnight_once_per_period() {
        let mut state = crate::state::test_support::state();
        let rules = std::sync::Arc::get_mut(&mut state).unwrap();
        let quests = vec![
            json!({"id":"test-day","type":"daily","autoAccept":true,"objectives":[{"kind":"cast"}],"rewards":{"linhThach":7}}),
            json!({"id":"test-week","type":"weekly","autoAccept":true,"objectives":[{"kind":"cast"}],"rewards":{"linhThach":11}}),
        ];
        rules.quests_catalog = quests.clone();
        rules.quests_by_id = quests
            .into_iter()
            .map(|q| (q["id"].as_str().unwrap().to_owned(), q))
            .collect();
        let sunday = chrono::DateTime::parse_from_rfc3339("2026-11-29T16:59:59Z")
            .unwrap()
            .timestamp_millis();
        let monday = sunday + 1_000;
        let mut ch = character();
        refresh_at(&state, &mut ch, sunday);
        for id in ["test-day", "test-week"] {
            ch["quests"]["active"][id] = json!([1]);
            crate::ws::complete_quest_by_id_at(&state, &mut ch, id, sunday);
        }
        assert_eq!(ch["linhThach"], 18);
        assert_eq!(ch["quests"]["daily"]["test-day"], "2026-11-29");
        assert_eq!(ch["quests"]["daily"]["test-week"], "W2026-11-23");
        assert!(!ch["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("test-week")));
        ch["quests"]["active"]["test-day"] = json!([1]);
        crate::ws::complete_quest_by_id_at(&state, &mut ch, "test-day", sunday);
        assert_eq!(ch["linhThach"], 18, "Replayed progress cannot pay twice");
        refresh_at(&state, &mut ch, monday);
        assert_eq!(ch["quests"]["active"]["test-day"], json!([0]));
        assert_eq!(ch["quests"]["active"]["test-week"], json!([0]));
        for id in ["test-day", "test-week"] {
            ch["quests"]["active"][id] = json!([1]);
            crate::ws::complete_quest_by_id_at(&state, &mut ch, id, monday);
        }
        assert_eq!(ch["linhThach"], 36);
        assert_eq!(ch["quests"]["daily"]["test-week"], "W2026-11-30");
        refresh_at(&state, &mut ch, monday + 86_400_000);
        assert!(ch["quests"]["active"].get("test-day").is_some());
        assert!(ch["quests"]["active"].get("test-week").is_none());
    }

    #[test]
    fn quest_progress_migrates_legacy_repeatable_done_without_duplicate_current_reward() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = character();
        ch["quests"]["done"]
            .as_array_mut()
            .unwrap()
            .extend([json!("d_tinhAnh"), json!("w_vanThu")]);
        reset_periods(&state, &mut ch, now);
        assert!(completed_at(&ch, &state.quests_by_id["d_tinhAnh"], now));
        assert!(completed_at(&ch, &state.quests_by_id["w_vanThu"], now));
        assert!(!completed_at(
            &ch,
            &state.quests_by_id["d_tinhAnh"],
            now + 86_400_000
        ));
        assert!(!ch["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("d_tinhAnh")));
        assert!(ch["quests"]["done"]
            .as_array()
            .unwrap()
            .contains(&json!("p_tinhLai")));
    }

    #[test]
    fn quest_progress_rotating_orders_match_public_fnv_selection() {
        let state = crate::state::test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-28T05:00:00Z")
            .unwrap()
            .timestamp_millis();
        assert_eq!(
            rotating_quests(&state, now),
            vec!["w_tl_biCanh", "w_tl_thap", "w_tl_luyenDan"]
        );
        assert_eq!(
            rotating_quests(&state, now + 7 * 86_400_000),
            vec!["w_tl_thuTrieu", "w_tl_coLang", "w_tl_yeuVuong"]
        );
    }

    fn finish_rotating_week(state: &AppState, ch: &mut Value, now: i64) {
        reset_periods(state, ch, now);
        for id in rotating_quests(state, now) {
            ch["quests"]["active"][id] = json!(state.quests_by_id[id]["objectives"]
                .as_array()
                .unwrap()
                .iter()
                .map(|objective| objective["count"].as_i64().unwrap_or(1))
                .collect::<Vec<_>>());
            crate::ws::complete_quest_by_id_at(state, ch, id, now);
            assert!(completed_at(ch, &state.quests_by_id[id], now));
        }
    }

    #[test]
    fn quest_progress_weekly_sets_grant_public_four_and_eight_week_cosmetics_once() {
        let state = crate::state::test_support::state();
        let first = chrono::DateTime::parse_from_rfc3339("2026-10-05T05:00:00Z")
            .unwrap()
            .timestamp_millis();
        let mut ch = character();
        ch["realm"] = json!(2);
        ch["quests"]["done"]
            .as_array_mut()
            .unwrap()
            .push(json!("c1_hocVo"));
        ch["cos"] = json!({"own":["unrelated"],"on":{"frame":"unrelated"},"star":{"unrelated":2}});
        for n in 1..=9 {
            let now = first + (n - 1) * 7 * 86_400_000;
            finish_rotating_week(&state, &mut ch, now);
            assert_eq!(ch["quests"]["weekly"]["streak"], n);
            let owned = ch["cos"]["own"].as_array().unwrap();
            for (threshold, id) in [(4, "khungTranYeu"), (8, "nenTranYeu")] {
                assert_eq!(
                    owned.iter().filter(|value| *value == id).count(),
                    usize::from(n >= threshold)
                );
            }
            if n == 4 || n == 8 {
                let mut recalculated = ch.clone();
                state.recalculate_character_stats(&mut recalculated);
                assert_eq!(
                    ch["stats"], recalculated["stats"],
                    "Milestone stats must be current"
                );
                assert_eq!(
                    ch["power"], recalculated["power"],
                    "Milestone power must be current"
                );
                let mut without_reward = ch.clone();
                without_reward["cos"]["own"]
                    .as_array_mut()
                    .unwrap()
                    .retain(|value| value != if n == 4 { "khungTranYeu" } else { "nenTranYeu" });
                state.recalculate_character_stats(&mut without_reward);
                assert_ne!(
                    ch["stats"], without_reward["stats"],
                    "The fixture must observe the cosmetic bonus"
                );
            }
            let committed = ch.clone();
            for id in rotating_quests(&state, now) {
                crate::ws::complete_quest_by_id_at(&state, &mut ch, id, now);
            }
            record_weekly_set(&state, &mut ch, now);
            assert_eq!(
                ch, committed,
                "Replaying all three turn-ins must change nothing"
            );
        }
        assert_eq!(ch["cos"]["on"]["frame"], "unrelated");
        assert_eq!(ch["cos"]["star"]["unrelated"], 2);
    }

    #[test]
    fn quest_progress_weekly_streak_requires_current_selected_set_and_resets_after_gap() {
        let state = crate::state::test_support::state();
        let first = chrono::DateTime::parse_from_rfc3339("2026-10-05T05:00:00Z")
            .unwrap()
            .timestamp_millis();
        let mut ch = character();
        ch["realm"] = json!(2);
        ch["quests"]["done"]
            .as_array_mut()
            .unwrap()
            .push(json!("c1_hocVo"));
        ch["cos"] = json!({"own":[]});
        for n in 0..4 {
            finish_rotating_week(&state, &mut ch, first + n * 7 * 86_400_000);
        }
        let next = first + 4 * 7 * 86_400_000;
        reset_periods(&state, &mut ch, next);
        let chosen = rotating_quests(&state, next);
        for id in &chosen[..2] {
            ch["quests"]["daily"][*id] = json!(periods(next).1);
        }
        ch["quests"]["daily"][chosen[2]] = json!(periods(next - 7 * 86_400_000).1);
        ch["quests"]["daily"]["w_vanThu"] = json!(periods(next).1);
        record_weekly_set(&state, &mut ch, next);
        assert_eq!(ch["quests"]["weekly"]["streak"], 4);
        finish_rotating_week(&state, &mut ch, next + 7 * 86_400_000);
        assert_eq!(ch["quests"]["weekly"]["streak"], 1);
        assert_eq!(ch["quests"]["weekly"]["best"], 4);
        assert_eq!(ch["cos"]["own"], json!(["khungTranYeu"]));
    }

    #[tokio::test]
    async fn quest_progress_weekly_milestone_commits_with_reward_and_survives_restart() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = character();
        ch["realm"] = json!(2);
        ch["quests"]["done"]
            .as_array_mut()
            .unwrap()
            .push(json!("c1_hocVo"));
        ch["quests"]["weekly"] =
            json!({"last":periods(now - 7 * 86_400_000).1,"streak":3,"best":3});
        let selected = rotating_quests(&state, now);
        for id in &selected[..2] {
            ch["quests"]["daily"][*id] = json!(periods(now).1);
        }
        let id = selected[2].to_owned();
        ch["quests"]["active"][&id] = json!(state.quests_by_id[&id]["objectives"]
            .as_array()
            .unwrap()
            .iter()
            .map(|o| o["count"].as_i64().unwrap_or(1))
            .collect::<Vec<_>>());
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, ch.clone());
                Ok(())
            })
            .await
            .unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let saved = tokio::fs::read(&path).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        assert!(state
            .mutate_persisted(|db| {
                crate::ws::complete_quest_by_id_at(
                    &state,
                    db.characters.get_mut(&1).unwrap(),
                    &id,
                    now,
                );
                Ok(())
            })
            .await
            .is_err());
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), saved);
        tokio::fs::remove_dir(&obstruction).await.unwrap();
        state
            .mutate_persisted(|db| {
                crate::ws::complete_quest_by_id_at(
                    &state,
                    db.characters.get_mut(&1).unwrap(),
                    &id,
                    now,
                );
                Ok(())
            })
            .await
            .unwrap();
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["quests"]["weekly"]["streak"], 4);
        assert!(committed["cos"]["own"]
            .as_array()
            .unwrap()
            .contains(&json!("khungTranYeu")));
        let mut recalculated = committed.clone();
        state.recalculate_character_stats(&mut recalculated);
        assert_eq!(committed["stats"], recalculated["stats"]);
        assert_eq!(committed["power"], recalculated["power"]);
        let restarted = AppState::load(state.base_dir.clone()).unwrap();
        let mut reloaded = restarted.db.read().await.characters[&1].clone();
        assert_eq!(reloaded, committed);
        crate::ws::complete_quest_by_id_at(&state, &mut reloaded, &id, now);
        assert_eq!(reloaded, committed);
    }

    #[test]
    fn quest_progress_reconciles_completed_current_board_without_repaying_orders() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = character();
        ch["realm"] = json!(2);
        for id in rotating_quests(&state, now) {
            ch["quests"]["daily"][id] = json!(periods(now).1);
        }
        refresh_at(&state, &mut ch, now);
        assert_eq!(ch["quests"]["weekly"]["streak"], 1);
        assert_eq!(ch["linhThach"], 0);
        let recorded = ch.clone();
        refresh_at(&state, &mut ch, now);
        assert_eq!(ch, recorded);
        let mut stale = character();
        for id in rotating_quests(&state, now) {
            stale["quests"]["daily"][id] = json!(periods(now - 7 * 86_400_000).1);
        }
        refresh_at(&state, &mut stale, now);
        assert!(stale["quests"]["weekly"].is_null());
    }

    #[test]
    fn quest_progress_activity_counts_only_canonical_success_and_vault_identity() {
        let mut state = crate::state::test_support::state();
        let quest = json!({"id":"activity-test","objectives":[{"kind":"act","key":"craft","count":6},
            {"kind":"vault","vault":"tinhKhu"},{"kind":"vault","vault":"tinhKieu"}]});
        let rules = std::sync::Arc::get_mut(&mut state).unwrap();
        rules.quests_catalog = vec![quest.clone()];
        rules.quests_by_id.insert("activity-test".into(), quest);
        let mut ch = character();
        ch["quests"]["active"]["activity-test"] = json!([0, 0, 0]);
        crate::ws::record_quest_event(&state, &mut ch, "craft");
        crate::ws::record_quest_event(&state, &mut ch, "vault");
        record_activity(&state, &mut ch, "market", 9);
        assert_eq!(ch["quests"]["active"]["activity-test"], json!([0, 0, 0]));
        crate::systems::liveops::record_progress(
            &state,
            &mut ch,
            "craft",
            3,
            Utc::now().timestamp_millis(),
        );
        ch["svActivityDone"] = json!({"tinhKhu":true});
        refresh(&state, &mut ch);
        assert_eq!(ch["quests"]["active"]["activity-test"], json!([3, 1, 0]));
    }

    #[test]
    fn quest_progress_movement_reaches_once_without_refreshing_unrelated_moves() {
        let mut state = crate::state::test_support::state();
        let quest = json!({"id":"reach-test","autoComplete":true,"objectives":[{"kind":"reach","map":"smThaiHu","x":10,"y":10,"r":1}],"rewards":{"linhThach":7}});
        let rules = std::sync::Arc::get_mut(&mut state).unwrap();
        rules.quests_catalog = vec![quest.clone()];
        rules.quests_by_id.insert("reach-test".into(), quest);
        let mut ch = character();
        ch["quests"]["active"]["reach-test"] = json!([0]);
        assert!(tracks_movement(&state, &ch));
        let before = ch.clone();
        assert!(!refresh_after_movement(&state, &mut ch));
        assert_eq!(ch, before);
        ch["x"] = json!(10);
        ch["y"] = json!(10);
        ch["instance"] = json!("private-instance");
        assert!(!refresh_after_movement(&state, &mut ch));
        ch["instance"] = json!("");
        assert!(refresh_after_movement(&state, &mut ch));
        assert_eq!(ch["linhThach"], 7);
        assert!(!tracks_movement(&state, &ch));
        assert!(!refresh_after_movement(&state, &mut ch));
        assert_eq!(ch["linhThach"], 7);
    }
}
