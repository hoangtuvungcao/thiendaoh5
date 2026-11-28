//! Server-authoritative daily Thương Hội orders.
//!
//! The browser catalog describes the order shapes and prices; this module
//! owns generation, upgrades, progress, day rollover, and rewards. Client
//! commands can start/upgrade an order but can never report progress.

use crate::state::{AppState, MapRoom};
use crate::ws::{character_matches_room, commit_room_change, send_room_msg};
use chrono::Utc;
use rand::Rng;
use serde_json::{json, Value};
use std::collections::{HashSet, VecDeque};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const QUALITIES: [(i64, f64, i64, i64, i64); 5] = [
    // percentage, tu-vi equivalent, normal kills, elite kills, upgrade price
    (50, 1.0, 12, 1, 0),
    (30, 1.3, 16, 1, 2),
    (13, 1.7, 22, 2, 3),
    (5, 2.5, 32, 0, 5),
    (2, 4.0, 45, 0, 9),
];
const STEP_EQUIVALENT: f64 = 40.0;
const MIN_UPGRADE_WINDOW_MS: i64 = 600_000;

fn character_level(ch: &Value) -> i64 {
    ch["realm"]
        .as_i64()
        .unwrap_or(0)
        .max(0)
        .saturating_mul(9)
        .saturating_add(ch["layer"].as_i64().unwrap_or(1).clamp(1, 9))
        .saturating_sub(1)
}

fn quality(value: i64) -> usize {
    value.clamp(0, (QUALITIES.len() - 1) as i64) as usize
}

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null => false,
        Value::Bool(value) => *value,
        Value::Number(value) => value.as_f64().is_some_and(|number| number != 0.0),
        Value::String(value) => !value.is_empty(),
        Value::Array(value) => !value.is_empty(),
        Value::Object(value) => !value.is_empty(),
    }
}

fn kills_per_minute(level: i64) -> f64 {
    const CURVE: [(f64, f64); 5] = [(0., 30.), (18., 43.), (27., 48.), (36., 62.), (45., 60.)];
    let level = level as f64;
    if level <= CURVE[0].0 {
        return CURVE[0].1;
    }
    for pair in CURVE.windows(2) {
        let (low_level, low_rate) = pair[0];
        let (high_level, high_rate) = pair[1];
        if level <= high_level {
            let t = (level - low_level) / (high_level - low_level);
            return low_rate + (high_rate - low_rate) * t;
        }
    }
    CURVE[CURVE.len() - 1].1
}

fn kill_count(q: usize, level: i64) -> i64 {
    let row = QUALITIES[q];
    let equivalent_seconds = STEP_EQUIVALENT * row.1 / 15.0 - 4.0;
    let pacing_count = (equivalent_seconds.max(0.0) * kills_per_minute(level) / 5.0).ceil() * 5.0;
    row.2.max(pacing_count as i64)
}

fn upgrade_window(q: usize, level: i64) -> i64 {
    let minutes = (2.0 * (2.0 + kill_count(q, level) as f64 / kills_per_minute(level))).ceil();
    MIN_UPGRADE_WINDOW_MS.max((minutes as i64).saturating_mul(60_000))
}

fn is_normal_monster(state: &AppState, id: &str) -> bool {
    let Some(monster) = state.monsters_catalog.get(id) else {
        return false;
    };
    !truthy(&monster["boss"])
        && !truthy(&monster["elite"])
        && !truthy(&monster["rare"])
        && !truthy(&monster["worldBoss"])
}

fn normal_monsters<'a>(state: &'a AppState, map: &'a Value) -> Vec<&'a Value> {
    let mut seen = HashSet::new();
    map["spawns"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|spawn| spawn["monster"].as_str())
        .filter(|id| seen.insert(*id))
        .filter(|id| is_normal_monster(state, id))
        .filter_map(|id| state.monsters_catalog.get(id))
        .collect()
}

fn quest_is_done(ch: &Value, id: &str) -> bool {
    ch["quests"]["done"]
        .as_array()
        .is_some_and(|done| done.iter().any(|entry| entry.as_str() == Some(id)))
        || ch["quests"]["daily"].get(id).is_some()
}

fn quest_min_level(state: &AppState, id: &str, visiting: &mut HashSet<String>) -> i64 {
    if !visiting.insert(id.to_owned()) {
        return i64::MAX;
    }
    let Some(quest) = state.quests_by_id.get(id) else {
        visiting.remove(id);
        return 0;
    };
    let mut required = quest["minLevel"].as_i64().unwrap_or(0).max(0);
    for objective in quest["objectives"].as_array().into_iter().flatten() {
        if objective["kind"] == "realm" {
            required = required.max(
                objective["realm"]
                    .as_i64()
                    .unwrap_or(0)
                    .max(0)
                    .saturating_mul(9),
            );
        }
    }
    for prerequisite in quest["requires"].as_array().into_iter().flatten() {
        if let Some(prerequisite) = prerequisite.as_str() {
            required = required.max(quest_min_level(state, prerequisite, visiting));
        }
    }
    visiting.remove(id);
    required
}

fn map_min_level(state: &AppState, id: &str) -> i64 {
    let Some(map) = state.maps.get(id) else {
        return i64::MAX;
    };
    let mut min_level = map["minLevel"].as_i64().unwrap_or(0).max(0);
    for source in state.maps.values() {
        for portal in source["portals"].as_array().into_iter().flatten() {
            if portal["to"].as_str() != Some(id) {
                continue;
            }
            if let Some(quest) = portal["requireQuest"].as_str() {
                min_level = min_level.max(quest_min_level(state, quest, &mut HashSet::new()));
            }
        }
    }
    min_level
}

fn reachable_maps(state: &AppState, ch: &Value) -> HashSet<String> {
    let mut reached = HashSet::new();
    let mut queue = VecDeque::new();
    if let Some(start) = ch["map"].as_str().filter(|id| state.maps.contains_key(*id)) {
        reached.insert(start.to_owned());
        queue.push_back(start.to_owned());
    }
    while let Some(id) = queue.pop_front() {
        let Some(map) = state.maps.get(&id) else {
            continue;
        };
        for portal in map["portals"].as_array().into_iter().flatten() {
            let Some(to) = portal["to"]
                .as_str()
                .filter(|to| state.maps.contains_key(*to))
            else {
                continue;
            };
            if portal["requireQuest"]
                .as_str()
                .is_some_and(|quest| !quest_is_done(ch, quest))
            {
                continue;
            }
            if reached.insert(to.to_owned()) {
                queue.push_back(to.to_owned());
            }
        }
    }
    reached
}

fn candidate_maps(state: &AppState, ch: &Value, level: i64) -> Vec<String> {
    let reachable = reachable_maps(state, ch);
    let mut eligible: Vec<_> = reachable
        .into_iter()
        .filter_map(|id| {
            let map = state.maps.get(&id)?;
            let usable = !truthy(&map["safe"])
                && !truthy(&map["hidden"])
                && !truthy(&map["sect"])
                && !truthy(&map["vault"])
                && !truthy(&map["war"])
                && !truthy(&map["outland"]);
            let monsters = normal_monsters(state, map);
            (usable && map_min_level(state, &id) <= level && !monsters.is_empty())
                .then_some((id, monsters))
        })
        .collect();
    eligible.sort_by(|a, b| a.0.cmp(&b.0));
    if eligible.is_empty() {
        return Vec::new();
    }
    let near: Vec<_> = eligible
        .iter()
        .filter(|(_, monsters)| {
            monsters.iter().any(|monster| {
                let monster_level = monster["level"].as_i64().unwrap_or(-1000);
                monster_level >= level.saturating_sub(10)
                    && monster_level <= level.saturating_add(3)
            })
        })
        .map(|(id, _)| id.clone())
        .collect();
    if !near.is_empty() {
        return near;
    }
    eligible
        .into_iter()
        .min_by(|a, b| {
            let avg = |rows: &[&Value]| {
                rows.iter()
                    .map(|monster| monster["level"].as_i64().unwrap_or(0) as f64)
                    .sum::<f64>()
                    / rows.len().max(1) as f64
            };
            (avg(&a.1) - level as f64)
                .abs()
                .total_cmp(&(avg(&b.1) - level as f64).abs())
                .then_with(|| a.0.cmp(&b.0))
        })
        .map(|(id, _)| vec![id])
        .unwrap_or_default()
}

fn random_index(rng: &mut impl Rng, len: usize) -> usize {
    rng.gen_range(0..len)
}

fn generate_task(
    state: &AppState,
    ch: &Value,
    level: i64,
    q: usize,
    force_kill: bool,
    rng: &mut impl Rng,
) -> Option<Value> {
    let maps = candidate_maps(state, ch, level);
    if maps.is_empty() {
        return None;
    }

    // Keep the public 4:2:2:2 task weights, omitting unavailable task kinds.
    let mut choices = vec![("kill", 4)];
    if !force_kill && q < 2 {
        choices.extend([("reach", 2), ("talk", 2)]);
    }
    if !force_kill && QUALITIES[q].3 > 0 {
        choices.push(("elite", 2));
    }
    let total: i64 = choices.iter().map(|(_, weight)| weight).sum();
    let mut roll = rng.gen_range(0..total);
    let mut kind = "kill";
    for (candidate, weight) in choices {
        if roll < weight {
            kind = candidate;
            break;
        }
        roll -= weight;
    }
    let selected_map_id = &maps[random_index(rng, maps.len())];
    let selected_map = &state.maps[selected_map_id];

    if kind == "elite" {
        let mut elites: Vec<_> = maps
            .iter()
            .filter_map(|map_id| state.maps.get(map_id))
            .flat_map(|map| map["spawns"].as_array().into_iter().flatten())
            .filter_map(|spawn| spawn["monster"].as_str())
            .filter(|id| {
                state.monsters_catalog.get(*id).is_some_and(|monster| {
                    truthy(&monster["elite"])
                        && !truthy(&monster["boss"])
                        && monster["level"].as_i64().unwrap_or(i64::MAX) <= level + 5
                })
            })
            .collect();
        elites.sort_unstable();
        elites.dedup();
        if !elites.is_empty() {
            return Some(
                json!({"kind":"kill","monster":elites[random_index(rng,elites.len())],"count":QUALITIES[q].3}),
            );
        }
    }
    if kind == "reach" {
        let camps: Vec<_> = selected_map["spawns"]
            .as_array()
            .into_iter()
            .flatten()
            .filter(|spawn| {
                spawn["monster"]
                    .as_str()
                    .is_some_and(|id| is_normal_monster(state, id))
            })
            .collect();
        if !camps.is_empty() {
            let spawn = camps[random_index(rng, camps.len())];
            let monster = spawn["monster"].as_str().unwrap_or_default();
            let name = state.monsters_catalog[monster]["name"]
                .as_str()
                .unwrap_or("quái vật");
            return Some(json!({"kind":"reach","map":selected_map_id,
                "x":spawn["x"].as_f64().unwrap_or(0.)+spawn["w"].as_f64().unwrap_or(0.)/2.,
                "y":spawn["y"].as_f64().unwrap_or(0.)+spawn["h"].as_f64().unwrap_or(0.)/2.,
                "r":3,"label":format!("bãi {name}"),"camp":monster}));
        }
    }
    if kind == "talk" {
        let reachable = reachable_maps(state, ch);
        let mut npcs: Vec<_> = reachable
            .iter()
            .filter_map(|id| state.maps.get(id))
            .filter(|map| truthy(&map["safe"]))
            .flat_map(|map| map["npcs"].as_array().into_iter().flatten())
            .filter_map(|npc| npc["id"].as_str())
            .filter(|id| {
                state
                    .npcs_catalog
                    .get(*id)
                    .is_some_and(|npc| !truthy(&npc["downAfter"]) && !truthy(&npc["sect"]))
            })
            .collect();
        npcs.sort_unstable();
        npcs.dedup();
        if !npcs.is_empty() {
            return Some(json!({"kind":"talk","npc":npcs[random_index(rng,npcs.len())]}));
        }
    }

    let monsters = normal_monsters(state, selected_map);
    if monsters.is_empty() {
        return None;
    }
    let near: Vec<_> = monsters
        .iter()
        .copied()
        .filter(|monster| {
            let monster_level = monster["level"].as_i64().unwrap_or(i64::MIN);
            monster_level >= level - 10 && monster_level <= level + 3
        })
        .collect();
    let pool = if near.is_empty() { monsters } else { near };
    let monster = pool[random_index(rng, pool.len())];
    Some(json!({"kind":"kill","monster":monster["id"],"count":kill_count(q,level)}))
}

fn task_upgrade(
    state: &AppState,
    ch: &Value,
    task: &Value,
    next_q: usize,
    level: i64,
    rng: &mut impl Rng,
) -> Option<Value> {
    if task["kind"] == "kill" {
        let monster_id = task["monster"].as_str().unwrap_or_default();
        let monster = state.monsters_catalog.get(monster_id);
        let elite = monster.is_some_and(|monster| truthy(&monster["elite"]));
        if !elite || QUALITIES[next_q].3 > 0 {
            let mut keep = task.clone();
            keep["count"] = json!(if elite {
                QUALITIES[next_q].3
            } else {
                kill_count(next_q, level)
            });
            return Some(keep);
        }
    } else if next_q < 2 {
        return Some(task.clone());
    }
    generate_task(state, ch, level, next_q, next_q >= 2, rng)
}

fn task_count(task: &Value) -> i64 {
    if task["kind"] == "kill" {
        task["count"].as_i64().unwrap_or(1).clamp(1, 1000)
    } else {
        1
    }
}

fn deliver_step_reward(state: &AppState, ch: &mut Value, order: &Value, now: i64) {
    let q = quality(order["q"].as_i64().unwrap_or(0));
    let order_level = order["lv"].as_i64().unwrap_or(character_level(ch));
    let level = order_level.min(character_level(ch)).max(0);
    // Public maps.js Ut(level, kills): kills * (levelPace / 15) * expPerKill.
    let reward = (STEP_EQUIVALENT * QUALITIES[q].1 * reward_pace(level) / 15.0
        * (300 + 9 * level) as f64)
        .round();
    let balance = ch["tuVi"].as_i64().unwrap_or(0);
    ch["tuVi"] = json!(balance.saturating_add(reward.max(0.0) as i64));
    crate::ws::check_auto_layer_up(state, ch);
    crate::systems::liveops::record_progress(state, ch, "thuongHoi", 1, now);
}

fn reward_pace(level: i64) -> f64 {
    const CURVE: [(f64, f64); 5] = [(0., 30.), (18., 43.), (27., 48.), (36., 62.), (45., 60.)];
    let level = level as f64;
    if level <= CURVE[0].0 {
        return CURVE[0].1;
    }
    for pair in CURVE.windows(2) {
        let (low_level, low_rate) = pair[0];
        let (high_level, high_rate) = pair[1];
        if level <= high_level {
            let t = (level - low_level) / (high_level - low_level);
            return low_rate + (high_rate - low_rate) * t;
        }
    }
    CURVE[CURVE.len() - 1].1
}

fn finish_order_step(state: &AppState, ch: &mut Value, now: i64) {
    let Some(mut order) = ch["thuongHoi"].as_object().cloned() else {
        return;
    };
    // Clear the task before rewards/counters so repeated callbacks cannot pay twice.
    let snapshot = Value::Object(order.clone());
    let step = order
        .get("step")
        .and_then(Value::as_i64)
        .unwrap_or(0)
        .clamp(0, 9);
    order.insert("step".into(), json!(step + 1));
    order.insert("task".into(), Value::Null);
    order.insert("prog".into(), json!(0));
    order.insert("q".into(), json!(0));
    order.insert("lv".into(), json!(character_level(ch)));
    ch["thuongHoi"] = Value::Object(order);
    deliver_step_reward(state, ch, &snapshot, now);
}

fn progress_matches_kill(task: &Value, monster_kind: &str) -> bool {
    task["kind"] == "kill" && task["monster"].as_str() == Some(monster_kind)
}

fn advance_order(state: &AppState, ch: &mut Value, now: i64) -> bool {
    let progress = ch["thuongHoi"]["prog"]
        .as_i64()
        .unwrap_or(0)
        .saturating_add(1);
    ch["thuongHoi"]["prog"] = json!(progress);
    if progress >= task_count(&ch["thuongHoi"]["task"]) {
        finish_order_step(state, ch, now);
        true
    } else {
        false
    }
}

/// Count a server-confirmed monster death for the active daily task.
pub(crate) fn record_kill(
    state: &AppState,
    ch: &mut Value,
    monster_kind: &str,
    now: i64,
) -> Result<bool, &'static str> {
    let day = crate::systems::quest_progress::periods(now).0;
    if ch["thuongHoi"]["day"].as_str() != Some(day.as_str())
        || ch["thuongHoi"]["task"].is_null()
        || !progress_matches_kill(&ch["thuongHoi"]["task"], monster_kind)
    {
        return Ok(false);
    }
    Ok(advance_order(state, ch, now))
}

/// Count a server-validated interaction with the exact target NPC.
pub(crate) fn record_talk(
    state: &AppState,
    ch: &mut Value,
    npc_id: &str,
    now: i64,
) -> Result<bool, &'static str> {
    let day = crate::systems::quest_progress::periods(now).0;
    let task = &ch["thuongHoi"]["task"];
    if ch["thuongHoi"]["day"].as_str() != Some(day.as_str())
        || task["kind"] != "talk"
        || task["npc"].as_str() != Some(npc_id)
    {
        return Ok(false);
    }
    Ok(advance_order(state, ch, now))
}

fn reach_matches(ch: &Value, task: &Value) -> bool {
    if task["kind"] != "reach" || ch["map"].as_str() != task["map"].as_str() {
        return false;
    }
    let (Some(x), Some(y), Some(tx), Some(ty)) = (
        ch["x"].as_f64(),
        ch["y"].as_f64(),
        task["x"].as_f64(),
        task["y"].as_f64(),
    ) else {
        return false;
    };
    let radius = task["r"].as_f64().unwrap_or(3.0).clamp(0.5, 10.0);
    (x - tx).hypot(y - ty) <= radius
}

/// Re-evaluate a reach order only after coordinates have been changed through
/// the normal server movement transaction.
pub(crate) fn refresh_after_movement(
    state: &AppState,
    ch: &mut Value,
    now: i64,
) -> Result<bool, &'static str> {
    let day = crate::systems::quest_progress::periods(now).0;
    if ch["thuongHoi"]["day"].as_str() != Some(day.as_str())
        || !reach_matches(ch, &ch["thuongHoi"]["task"])
    {
        return Ok(false);
    }
    Ok(advance_order(state, ch, now))
}

fn toast(tx: &mpsc::UnboundedSender<String>, message: &str) {
    send_room_msg(tx, "toast", json!({"kind":"error","text":message}));
}

/// Handles only the two public Thương Hội write commands. The room and
/// character/economy drafts are committed together before any response packet.
pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    command: &str,
    data: &Value,
) -> bool {
    handle_at(
        state,
        room_arc,
        session,
        account,
        tx,
        command,
        data,
        Utc::now().timestamp_millis(),
    )
    .await
}

async fn handle_at(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    command: &str,
    data: &Value,
    now: i64,
) -> bool {
    if !matches!(command, "thStart" | "thUp") {
        return false;
    }
    if state
        .active_sessions
        .get(&account)
        .is_none_or(|active| active.value().as_str() != session)
    {
        toast(tx, "Phiên đăng nhập không còn hợp lệ.");
        return true;
    }
    let mut room = room_arc.write().await;
    let result = commit_room_change(state, &mut room, |db, room| {
        let player = room
            .players
            .get(session)
            .filter(|player| player.account_id == account)
            .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật trong khu vực hiện tại."))?;
        let ch = db
            .characters
            .get_mut(&account)
            .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
        anyhow::ensure!(
            character_matches_room(ch, room),
            "Nhân vật đã rời khỏi khu vực này."
        );
        anyhow::ensure!(
            player.hp > 0 && player.dead_at == 0 && ch["hp"].as_i64().unwrap_or(0) > 0,
            "Không thể nhận Lệnh Thương Hội khi đang trọng thương."
        );
        anyhow::ensure!(character_level(ch) >= 15, "Lệnh Thương Hội mở từ cấp 15.");
        anyhow::ensure!(
            ch["instance"].as_str().is_none_or(str::is_empty)
                && !crate::systems::soul::held(ch, now)
                && !truthy(&ch["trial"])
                && !truthy(&ch["breakthrough"]),
            "Không thể nhận lệnh trong hoạt động hoặc phó bản hiện tại."
        );
        anyhow::ensure!(
            !state.maps.get(&room.map_id).is_some_and(|map| {
                truthy(&map["vault"]) || truthy(&map["war"]) || truthy(&map["worldBoss"])
            }),
            "Không thể thao tác Thương Hội tại bản đồ hoạt động."
        );

        let day = crate::systems::quest_progress::periods(now).0;
        let mut order = if ch["thuongHoi"]["day"].as_str() == Some(day.as_str()) {
            ch["thuongHoi"].clone()
        } else {
            json!({"day":day,"step":0,"q":0,"task":null,"prog":0,"lv":character_level(ch)})
        };
        let level = character_level(ch);
        match command {
            "thStart" => {
                if order["task"].is_null() {
                    anyhow::ensure!(
                        order["step"].as_i64().unwrap_or(0) < 10,
                        "Hôm nay đã hoàn tất 10 lệnh."
                    );
                    let mut rng = rand::thread_rng();
                    let mut roll = rng.gen_range(0..100_i64);
                    let mut q = 0;
                    for (index, row) in QUALITIES.iter().enumerate().take(QUALITIES.len() - 1) {
                        if roll < row.0 {
                            q = index;
                            break;
                        }
                        roll -= row.0;
                        q = index + 1;
                    }
                    let task =
                        generate_task(state, ch, level, q, false, &mut rng).ok_or_else(|| {
                            anyhow::anyhow!("Chưa tìm thấy bãi quái phù hợp đã mở khóa.")
                        })?;
                    order["q"] = json!(q);
                    order["lv"] = json!(level);
                    order["task"] = task;
                    order["prog"] = json!(0);
                }
            }
            "thUp" => {
                anyhow::ensure!(
                    !order["task"].is_null(),
                    "Chưa nhận lệnh để nâng phẩm chất."
                );
                anyhow::ensure!(
                    data["step"].as_i64() == order["step"].as_i64()
                        && data["q"].as_i64() == order["q"].as_i64(),
                    "Lệnh đã thay đổi; hãy tải lại Thương Hội."
                );
                let q = quality(order["q"].as_i64().unwrap_or(0));
                anyhow::ensure!(q + 1 < QUALITIES.len(), "Lệnh đã đạt phẩm chất cao nhất.");
                anyhow::ensure!(
                    crate::systems::quest_progress::periods(now + upgrade_window(q, level)).0
                        == day,
                    "Sắp sang ngày mới, không thể nâng phẩm chất lệnh này."
                );
                let pay = data["pay"].as_str().unwrap_or_default();
                anyhow::ensure!(
                    matches!(pay, "khoa" | "ngoc"),
                    "Phương thức thanh toán không hợp lệ."
                );
                let price = QUALITIES[q + 1].4;
                let balance = ch["wallet"][pay].as_i64().unwrap_or(0);
                anyhow::ensure!(balance >= price, "Không đủ tiền để nâng phẩm chất.");
                let mut rng = rand::thread_rng();
                let upgraded = task_upgrade(state, ch, &order["task"], q + 1, level, &mut rng)
                    .ok_or_else(|| {
                        anyhow::anyhow!("Không tìm thấy mục tiêu phù hợp để nâng lệnh.")
                    })?;
                ch["wallet"][pay] = json!(balance - price);
                order["q"] = json!(q + 1);
                order["lv"] = json!(level);
                order["task"] = upgraded;
                order["prog"] = json!(0);
            }
            _ => unreachable!(),
        }
        ch["thuongHoi"] = order;
        let character = ch.clone();
        let player = room.players.get_mut(session).expect("validated room actor");
        send_room_msg(
            &player.tx,
            "me",
            json!({"thuongHoi":character["thuongHoi"],"wallet":character["wallet"],
                "tuVi":character["tuVi"],"layer":character["layer"],"realm":character["realm"],
                "stats":character["stats"],"quests":character["quests"],"now":now}),
        );
        Ok(())
    })
    .await;
    if let Err(error) = result {
        toast(tx, &error.to_string());
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    fn order(day: &str, task: Value) -> Value {
        json!({"day":day,"step":0,"q":0,"lv":15,"task":task,"prog":0})
    }

    #[test]
    fn client_cannot_report_progress_and_server_kill_completes_once() {
        let state = test_support::state();
        let now = 1_760_000_000_000_i64;
        let day = crate::systems::quest_progress::periods(now).0;
        let mut ch = json!({"realm":1,"layer":7,"tuVi":0,"thuongHoi":order(&day,
            json!({"kind":"kill","monster":"target","count":1}))});
        assert_eq!(record_kill(&state, &mut ch, "other", now).unwrap(), false);
        assert_eq!(ch["thuongHoi"]["step"], 0);
        // The exact objective can only be called from the validated kill path.
        assert_eq!(record_kill(&state, &mut ch, "target", now).unwrap(), true);
        assert_eq!(ch["thuongHoi"]["step"], 1);
        let reward = ch["tuVi"].as_i64().unwrap();
        assert!(reward > 0);
        assert_eq!(record_kill(&state, &mut ch, "target", now).unwrap(), false);
        assert_eq!(ch["tuVi"], reward);
    }

    #[test]
    fn talk_and_reach_require_exact_target_and_current_server_location() {
        let state = test_support::state();
        let now = 1_760_000_000_000_i64;
        let day = crate::systems::quest_progress::periods(now).0;
        let mut talk = json!({"realm":1,"layer":7,"tuVi":0,"thuongHoi":order(&day,
            json!({"kind":"talk","npc":"merchant"}))});
        assert!(!record_talk(&state, &mut talk, "other", now).unwrap());
        assert!(record_talk(&state, &mut talk, "merchant", now).unwrap());
        let mut reach = json!({"map":"field","x":13.1,"y":10.0,"thuongHoi":order(&day,
            json!({"kind":"reach","map":"field","x":10.0,"y":10.0,"r":3.0}))});
        assert!(!refresh_after_movement(&state, &mut reach, now).unwrap());
        let mut boundary = reach.clone();
        boundary["x"] = json!(13.0);
        assert!(refresh_after_movement(&state, &mut boundary, now).unwrap());
        reach["x"] = json!(12.0);
        assert!(refresh_after_movement(&state, &mut reach, now).unwrap());
        assert_eq!(reach["thuongHoi"]["step"], 1);
    }

    #[test]
    fn stale_day_cannot_progress_old_task_and_quality_prices_match_public_contract() {
        let state = test_support::state();
        let now = 1_760_000_000_000_i64;
        let stale = crate::systems::quest_progress::periods(now - 86_400_000).0;
        let mut ch = json!({"realm":1,"layer":7,"tuVi":0,"thuongHoi":order(&stale,
            json!({"kind":"kill","monster":"target","count":1}))});
        assert!(!record_kill(&state, &mut ch, "target", now).unwrap());
        assert_eq!(ch["thuongHoi"]["step"], 0);
        assert_eq!(QUALITIES.map(|row| row.4), [0, 2, 3, 5, 9]);
        assert!(kill_count(0, 15) >= 12);
        assert!(upgrade_window(0, 15) >= MIN_UPGRADE_WINDOW_MS);
    }

    #[tokio::test]
    async fn start_and_upgrade_commit_once_and_failed_disk_write_is_retriable() {
        let state = test_support::state();
        let session = "trade-order-session";
        let account = 777;
        let now = 1_760_000_000_000_i64;
        let (tx, mut rx) = mpsc::unbounded_channel();
        let mut ch = state
            .build_new_character(account, "Trade Order", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(1);
        ch["layer"] = json!(7);
        ch["map"] = json!("vanKhe");
        ch["instance"] = json!("");
        ch["hp"] = json!(500);
        ch["wallet"]["khoa"] = json!(100);
        ch["wallet"]["ngoc"] = json!(100);
        ch["quests"]["done"] = json!(state
            .quests_catalog
            .iter()
            .filter_map(|quest| quest["id"].as_str())
            .collect::<Vec<_>>());
        state
            .db
            .write()
            .await
            .characters
            .insert(account, ch.clone());
        state.save_db().await.unwrap();
        state.active_sessions.insert(account, session.to_owned());

        let room = state.get_or_create_room("vanKhe", 1).await;
        let mut player = test_support::player(account, tx.clone());
        player.session_id = session.to_owned();
        player.hp = 500;
        room.write()
            .await
            .players
            .insert(session.to_owned(), player);

        // A failed start must not alter either the cached or durable order.
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        assert!(
            handle_at(
                &state,
                &room,
                session,
                account,
                &tx,
                "thStart",
                &json!({}),
                now
            )
            .await
        );
        assert!(state.db.read().await.characters[&account]["thuongHoi"].is_null());
        assert!(rx.try_recv().is_ok());
        tokio::fs::remove_dir(&blocked).await.unwrap();

        assert!(
            handle_at(
                &state,
                &room,
                session,
                account,
                &tx,
                "thStart",
                &json!({}),
                now
            )
            .await
        );
        let started = state.db.read().await.characters[&account]["thuongHoi"].clone();
        assert_eq!(
            started["day"],
            crate::systems::quest_progress::periods(now).0
        );
        assert_eq!(started["step"], 0);
        assert!(started["task"].is_object());
        let persisted: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&account]["thuongHoi"], started);

        // Repeated start is idempotent; the stored target is never rerolled.
        assert!(
            handle_at(
                &state,
                &room,
                session,
                account,
                &tx,
                "thStart",
                &json!({}),
                now
            )
            .await
        );
        assert_eq!(
            state.db.read().await.characters[&account]["thuongHoi"],
            started
        );
        assert!(
            !handle(
                &state,
                &room,
                session,
                account,
                &tx,
                "thProgress",
                &json!({})
            )
            .await
        );

        // Normalize the randomly generated order to a first-quality kill order
        // so the exact public upgrade-price and stale-replay path are deterministic.
        state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&account).unwrap();
                ch["thuongHoi"]["q"] = json!(0);
                ch["thuongHoi"]["task"] = json!({
                    "kind":"kill", "monster":"huyetLang", "count":12
                });
                Ok(())
            })
            .await
            .unwrap();
        let upgrade = json!({"step":0,"q":0,"pay":"khoa"});
        assert!(handle_at(&state, &room, session, account, &tx, "thUp", &upgrade, now).await);
        let upgraded = state.db.read().await.characters[&account].clone();
        assert_eq!(upgraded["thuongHoi"]["q"], 1);
        assert_eq!(upgraded["wallet"]["khoa"], 98);
        let stale = handle_at(&state, &room, session, account, &tx, "thUp", &upgrade, now).await;
        assert!(stale);
        assert_eq!(
            state.db.read().await.characters[&account]["wallet"]["khoa"],
            98
        );
        let persisted: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&account], upgraded);
    }
}
