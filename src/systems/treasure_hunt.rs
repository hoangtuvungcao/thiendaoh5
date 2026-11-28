//! Authoritative local treasure-map loop for the public inventory and dig UI.
use crate::{
    state::AppState,
    ws::{reject_action, send_room_msg},
};
use anyhow::{anyhow, ensure, Result};
use chrono::Utc;
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::mpsc;

#[path = "treasure_encounter.rs"]
mod encounter;
pub(crate) use encounter::{allow_monster_damage, is_monster, monster_damage, sync_room};

const SAFE: i64 = 9_007_199_254_740_991;
const MAP: &str = "tangBaoDo";
const MAP_HIGH: &str = "tangBaoDoCC";

fn uid_index(ch: &Value, uid: &str) -> Option<usize> {
    ch["inventory"]
        .as_array()?
        .iter()
        .position(|item| item["uid"] == uid)
}

fn day(now: i64) -> String {
    crate::systems::quest_progress::periods(now).0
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

fn destinations(
    state: &AppState,
    level: i64,
    high: bool,
    avoid: Option<(&str, f64, f64)>,
) -> Vec<Value> {
    let mut choices = Vec::new();
    let mut ids: Vec<_> = state.maps.keys().collect();
    ids.sort();
    for id in ids {
        let map = &state.maps[id];
        if (high && !encounter::public_map(state, id))
            || map["peace"] == true
            || map["safe"] == true
            || map["instanced"] == true
            || map["hidden"] == true
            || map["w"].as_f64().unwrap_or(0.) < 4.
            || map["h"].as_f64().unwrap_or(0.) < 4.
        {
            continue;
        }
        for spawn in map["spawns"].as_array().into_iter().flatten() {
            let Some(monster) = spawn["monster"]
                .as_str()
                .and_then(|id| state.monsters_catalog.get(id))
            else {
                continue;
            };
            let diff = monster["level"]
                .as_i64()
                .unwrap_or(i64::MAX)
                .saturating_sub(level);
            if diff < -8
                || diff > 8
                || spawn["w"].as_f64().unwrap_or(0.) < 2.
                || spawn["h"].as_f64().unwrap_or(0.) < 2.
            {
                continue;
            }
            for _ in 0..6 {
                let mut rng = rand::thread_rng();
                let x = spawn["x"].as_f64().unwrap_or(0.)
                    + rng.gen_range(0.5..spawn["w"].as_f64().unwrap_or(1.).max(0.6));
                let y = spawn["y"].as_f64().unwrap_or(0.)
                    + rng.gen_range(0.5..spawn["h"].as_f64().unwrap_or(1.).max(0.6));
                if x < 1.
                    || y < 1.
                    || x > map["w"].as_f64().unwrap_or(0.) - 1.
                    || y > map["h"].as_f64().unwrap_or(0.) - 1.
                {
                    continue;
                }
                if avoid.is_some_and(|(old_map, ox, oy)| {
                    old_map == id.as_str() && (ox - x).hypot(oy - y) < 5.
                }) {
                    continue;
                }
                choices.push(json!({"map":id,"x":x,"y":y}));
            }
        }
    }
    // A high-grade map is specifically an open-world, non-safe encounter.
    if high && choices.is_empty() {
        return Vec::new();
    }
    choices
}

fn reset_daily(ch: &mut Value, today: &str) {
    if !ch["treasure"].is_object() {
        ch["treasure"] = json!({});
    }
    if ch["treasure"]["day"].as_str() != Some(today) {
        ch["treasure"]["day"] = json!(today);
        ch["treasure"]["n"] = json!(0);
        ch["treasure"]["ccn"] = json!(0);
    }
}

fn consume_uid(ch: &mut Value, uid: &str, amount: i64) -> Result<()> {
    let idx = uid_index(ch, uid).ok_or_else(|| anyhow!("Không tìm thấy vật phẩm."))?;
    ensure!(
        ch["inventory"][idx]["locked"] != true,
        "Vật phẩm đang khóa."
    );
    let qty = ch["inventory"][idx]["qty"].as_i64().unwrap_or(1);
    ensure!(qty >= amount && amount > 0, "Không đủ vật phẩm.");
    if qty == amount {
        ch["inventory"].as_array_mut().unwrap().remove(idx);
    } else {
        ch["inventory"][idx]["qty"] = json!(qty - amount);
    }
    Ok(())
}

fn fuse(state: &AppState, ch: &mut Value, requested: i64) -> Result<()> {
    ensure!(
        (1..=20).contains(&requested),
        "Số bản đồ ghép phải từ 1 đến 20."
    );
    let n = requested;
    let have: i64 = ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|item| item["id"] == MAP && item["locked"] != true)
        .map(|item| item["qty"].as_i64().unwrap_or(1).max(0))
        .sum();
    ensure!(
        have >= n.saturating_mul(5),
        "Cần 5 Tàng Bảo Đồ cho mỗi bản đồ cao cấp."
    );
    let mut left = n * 5;
    let uids: Vec<String> = ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|item| item["id"] == MAP && item["locked"] != true)
        .filter_map(|item| item["uid"].as_str().map(str::to_owned))
        .collect();
    for uid in uids {
        if left == 0 {
            break;
        }
        let idx = uid_index(ch, &uid).expect("UID retained during fusion");
        let take = left.min(ch["inventory"][idx]["qty"].as_i64().unwrap_or(1));
        consume_uid(ch, &uid, take)?;
        left -= take;
    }
    crate::systems::inventory_smith::insert_owned_item(
        state,
        ch,
        json!({"id":MAP_HIGH,"qty":n,"bound":true}),
    )
    .map_err(|e| anyhow!(e))
}

fn start(state: &AppState, ch: &mut Value, uid: &str, now: i64) -> Result<()> {
    ensure!(
        ch["instance"].as_str().unwrap_or("").is_empty(),
        "Không thể mở bản đồ kho báu trong phụ bản."
    );
    ensure!(
        ch["treasure"]["map"].as_str().unwrap_or("").is_empty(),
        "Hãy đào hoặc bỏ dấu kho báu hiện tại trước."
    );
    ensure!(
        ch["treasure"]["boss"].as_str().unwrap_or("").is_empty(),
        "Yêu Vương bảo tàng đang giữ rương của bạn; hãy hạ nó trước."
    );
    let idx = uid_index(ch, uid).ok_or_else(|| anyhow!("Không tìm thấy vật phẩm."))?;
    let item_id = ch["inventory"][idx]["id"].as_str().unwrap_or("").to_owned();
    ensure!(
        item_id == MAP || item_id == MAP_HIGH,
        "Vật phẩm này không mở bản đồ kho báu."
    );
    let high = item_id == MAP_HIGH;
    let today = day(now);
    reset_daily(ch, &today);
    ensure!(
        high || ch["treasure"]["n"].as_i64().unwrap_or(0) < 10,
        "Đã đào đủ 10 bản đồ thường hôm nay."
    );
    ensure!(
        !high || ch["treasure"]["ccn"].as_i64().unwrap_or(0) < 1,
        "Bản đồ cao cấp đã dùng hết lượt hôm nay."
    );
    let choices = destinations(state, level(ch), high, None);
    ensure!(!choices.is_empty(), "Chưa có bãi đào phù hợp cảnh giới.");
    let mut rng = rand::thread_rng();
    let target = choices[rng.gen_range(0..choices.len())].clone();
    consume_uid(ch, uid, 1)?;
    if high {
        ch["treasure"]["ccn"] = json!(1);
    }
    ch["treasure"]["map"] = target["map"].clone();
    ch["treasure"]["x"] = target["x"].clone();
    ch["treasure"]["y"] = target["y"].clone();
    ch["treasure"]["line"] = json!(ch["line"].as_u64().unwrap_or(1));
    ch["treasure"]["clue"] = json!(0);
    ch["treasure"]["cc"] = json!(high);
    ch["treasure"]["digAfter"] = json!(0);
    Ok(())
}

fn action(
    state: &AppState,
    ch: &mut Value,
    kind: &str,
    map: &str,
    x: f64,
    y: f64,
    actor: (u64, u32),
    now: i64,
) -> Result<Option<encounter::Encounter>> {
    match kind {
        "treasureDrop" => {
            ensure!(
                ch["treasure"]["map"]
                    .as_str()
                    .is_some_and(|id| !id.is_empty()),
                "Không có dấu kho báu để bỏ."
            );
            ch["treasure"]["map"] = Value::Null;
            ch["treasure"]["cc"] = Value::Null;
            ch["treasure"]["clue"] = json!(0);
            Ok(None)
        }
        "treasureDig" => {
            ensure!(
                ch["treasure"]["map"].as_str() == Some(map),
                "Bạn không ở đúng bãi kho báu."
            );
            ensure!(
                ch["instance"].as_str().unwrap_or("").is_empty(),
                "Không thể đào trong phụ bản."
            );
            let tx = ch["treasure"]["x"]
                .as_f64()
                .ok_or_else(|| anyhow!("Tọa độ kho báu không hợp lệ."))?;
            let ty = ch["treasure"]["y"]
                .as_f64()
                .ok_or_else(|| anyhow!("Tọa độ kho báu không hợp lệ."))?;
            ensure!(
                (tx - x).hypot(ty - y) <= 2.5,
                "Hãy đến gần vị trí được đánh dấu rồi mới đào."
            );
            let until = ch["treasure"]["digAfter"].as_i64().unwrap_or(0);
            ensure!(now >= until, "Đang đào; hãy chờ một chút.");
            ch["treasure"]["digAfter"] = json!(now.saturating_add(1200));
            let clue = ch["treasure"]["clue"].as_i64().unwrap_or(0);
            let high = ch["treasure"]["cc"] == true;
            // An advanced chart opens a real fight. Its chest is paid only by
            // the durable encounter's lethal damage transaction, never by dig.
            if high {
                let boss = encounter::open(state, ch, actor.0, actor.1, map, tx, ty, now)?;
                ch["treasure"]["boss"] = json!(boss.id);
                ch["treasure"]["map"] = Value::Null;
                ch["treasure"]["cc"] = Value::Null;
                ch["treasure"]["clue"] = json!(0);
                crate::systems::quest_progress::record_activity(state, ch, "treasure", 1);
                return Ok(Some(boss));
            }
            // Ordinary charts require three distinct location checks.
            if !high && clue < 2 {
                let choices = destinations(state, level(ch), false, Some((map, x, y)));
                ensure!(
                    !choices.is_empty(),
                    "Không tìm thấy manh mối kế tiếp trong bản đồ."
                );
                let mut rng = rand::thread_rng();
                let next = choices[rng.gen_range(0..choices.len())].clone();
                ch["treasure"]["map"] = next["map"].clone();
                ch["treasure"]["x"] = next["x"].clone();
                ch["treasure"]["y"] = next["y"].clone();
                ch["treasure"]["clue"] = json!(clue + 1);
                return Ok(None);
            }
            reset_daily(ch, &day(now));
            let mut rng = rand::thread_rng();
            let (lt, mat) = (rng.gen_range(400..=2000), rng.gen_range(1..=3));
            let next = ch["linhThach"]
                .as_i64()
                .unwrap_or(0)
                .checked_add(lt)
                .filter(|n| *n <= SAFE)
                .ok_or_else(|| anyhow!("Linh thạch đã đầy."))?;
            ch["linhThach"] = json!(next);
            crate::ws::add_item_to_inventory_or_mail(state, ch, "taiTaoTinh", mat, true, now)
                .map_err(|error| anyhow!(error))?;
            if !high {
                ch["treasure"]["n"] =
                    json!(ch["treasure"]["n"].as_i64().unwrap_or(0).saturating_add(1));
            }
            ch["treasure"]["map"] = Value::Null;
            ch["treasure"]["cc"] = Value::Null;
            ch["treasure"]["clue"] = json!(0);
            crate::systems::quest_progress::record_activity(state, ch, "treasure", 1);
            Ok(None)
        }
        _ => Ok(None),
    }
}

/// Handles only the three treasure-map commands plus useItem for the two
/// treasure-map items. All economy mutations are committed before packets.
pub async fn handle_message(
    state: &Arc<AppState>,
    room: &Arc<tokio::sync::RwLock<crate::state::MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    let recognized_use = if msg_type == "useItem" {
        let uid = data["uid"].as_str().unwrap_or("");
        state
            .db
            .read()
            .await
            .characters
            .get(&account_id)
            .and_then(|ch| uid_index(ch, uid).map(|idx| ch["inventory"][idx]["id"].clone()))
            .is_some_and(|id| id == MAP || id == MAP_HIGH)
    } else {
        false
    };
    if !recognized_use && !matches!(msg_type, "treasureDig" | "treasureDrop" | "treasureFuse") {
        return false;
    }
    let now = Utc::now().timestamp_millis();
    let (map_id, line, x, y, alive) = {
        let r = room.read().await;
        if r.arena.is_some() || r.map_id == crate::systems::arena::MAP {
            return false;
        }
        let Some(p) = r
            .players
            .get(session_id)
            .filter(|p| p.account_id == account_id)
        else {
            return false;
        };
        (
            r.map_id.clone(),
            r.line,
            p.x,
            p.y,
            p.hp > 0 && p.dead_at == 0,
        )
    };
    if msg_type == "treasureDig" && !alive {
        reject_action(tx, "Chỉ có thể đào khi còn sống.");
        return true;
    }
    if recognized_use && !alive {
        reject_action(tx, "Chỉ có thể dùng bản đồ kho báu khi còn sống.");
        return true;
    }
    let uid = data["uid"].as_str().unwrap_or("").to_owned();
    let requested = data["n"].as_i64().unwrap_or(1);
    let result = state
        .mutate_persisted_finalized(
            |db| {
                ensure!(
                    state
                        .active_sessions
                        .get(&account_id)
                        .is_some_and(|sid| sid.value() == session_id),
                    "Phiên chơi đã thay đổi. Vui lòng kết nối lại."
                );
                let ch = db
                    .characters
                    .get_mut(&account_id)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(
                    ch["map"] == map_id && ch["line"].as_u64().unwrap_or(1) == u64::from(line),
                    "Vị trí nhân vật đã thay đổi."
                );
                let mut boss = None;
                match msg_type {
                    "useItem" => start(state, ch, &uid, now)?,
                    "treasureFuse" => fuse(state, ch, requested)?,
                    "treasureDig" | "treasureDrop" => {
                        boss = action(state, ch, msg_type, &map_id, x, y, (account_id, line), now)?;
                    }
                    _ => unreachable!(),
                }
                if let Some(boss) = boss {
                    encounter::register(db, boss)?;
                }
                Ok((Value::Null, msg_type.to_owned()))
            },
            |db, (character, _)| *character = db.characters[&account_id].clone(),
        )
        .await;
    match result {
        Ok((character, _)) => {
            send_room_msg(tx, "me", character.clone());
            if recognized_use && character["treasure"]["cc"] == true {
                encounter::announce(state, &character, false, now).await;
            }
            if msg_type == "treasureDig" && character["treasure"]["boss"].is_string() {
                encounter::announce(state, &character, true, now).await;
            } else if msg_type == "treasureDig" && character["treasure"]["map"].is_null() {
                send_room_msg(
                    tx,
                    "toast",
                    json!({"kind":"success","text":"Đào kho báu thành công."}),
                );
            }
        }
        Err(error) => reject_action(tx, &error.to_string()),
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn destination_picker_uses_open_level_appropriate_monster_fields_and_is_repeatable() {
        let state = crate::state::test_support::state();
        let targets = destinations(&state, 0, false, None);
        assert!(!targets.is_empty());
        assert!(targets
            .iter()
            .all(|target| state.maps.contains_key(target["map"].as_str().unwrap())));
        let next = destinations(
            &state,
            0,
            false,
            Some((
                targets[0]["map"].as_str().unwrap(),
                targets[0]["x"].as_f64().unwrap(),
                targets[0]["y"].as_f64().unwrap(),
            )),
        );
        assert!(next.iter().all(|target| target["map"] != targets[0]["map"]
            || (target["x"].as_f64().unwrap() - targets[0]["x"].as_f64().unwrap())
                .hypot(target["y"].as_f64().unwrap() - targets[0]["y"].as_f64().unwrap())
                >= 5.));
    }

    #[test]
    fn daily_reset_preserves_active_map_but_resets_caps() {
        let mut ch = json!({"treasure":{"day":"old","n":10,"ccn":1,"map":"bichThao","x":10,"y":10,"clue":1,"cc":true}});
        reset_daily(&mut ch, "new");
        assert_eq!(ch["treasure"]["n"], 0);
        assert_eq!(ch["treasure"]["ccn"], 0);
        assert_eq!(ch["treasure"]["map"], "bichThao");
        reset_daily(&mut ch, "new");
        assert_eq!(ch["treasure"]["ccn"], 0);
    }

    #[test]
    fn ordinary_map_consumes_once_advances_three_locations_and_rewards_only_at_final_dig() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = state.initial_char_template.clone();
        ch["realm"] = json!(0);
        ch["layer"] = json!(1);
        ch["instance"] = Value::Null;
        ch["inventory"] = json!([{"uid":"map-1","id":MAP,"qty":2,"bound":true}]);
        ch["treasure"] = json!({"day":day(now),"n":0,"ccn":0});
        start(&state, &mut ch, "map-1", now).unwrap();
        assert_eq!(ch["inventory"][0]["qty"], 1);
        assert!(state
            .maps
            .contains_key(ch["treasure"]["map"].as_str().unwrap()));
        for clue in 0..2 {
            let map = ch["treasure"]["map"].as_str().unwrap().to_owned();
            let x = ch["treasure"]["x"].as_f64().unwrap();
            let y = ch["treasure"]["y"].as_f64().unwrap();
            action(
                &state,
                &mut ch,
                "treasureDig",
                &map,
                x,
                y,
                (1, 1),
                now + i64::from(clue) * 2000,
            )
            .unwrap();
            assert_eq!(ch["treasure"]["clue"], clue + 1);
            assert!(!ch["treasure"]["map"].is_null());
        }
        let map = ch["treasure"]["map"].as_str().unwrap().to_owned();
        let x = ch["treasure"]["x"].as_f64().unwrap();
        let y = ch["treasure"]["y"].as_f64().unwrap();
        let before_lt = ch["linhThach"].as_i64().unwrap_or(0);
        action(
            &state,
            &mut ch,
            "treasureDig",
            &map,
            x,
            y,
            (1, 1),
            now + 5000,
        )
        .unwrap();
        assert!(ch["treasure"]["map"].is_null());
        assert_eq!(ch["treasure"]["n"], 1);
        assert!(ch["linhThach"].as_i64().unwrap() > before_lt);
        let after = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "treasureDig",
            &map,
            x,
            y,
            (1, 1),
            now + 8000
        )
        .is_err());
        assert_eq!(
            ch, after,
            "replayed final dig must not issue another reward"
        );
    }

    #[test]
    fn advanced_dig_uses_its_daily_counter_and_opens_a_boss_without_paying_the_chest() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = state.initial_char_template.clone();
        ch["instance"] = Value::Null;
        ch["treasure"] = json!({
            "day":day(now),"n":4,"ccn":1,"map":"bichThao",
            "x":10.0,"y":10.0,"clue":0,"cc":true,"digAfter":0
        });
        let before = ch["linhThach"].as_i64().unwrap_or(0);
        let encounter = action(
            &state,
            &mut ch,
            "treasureDig",
            "bichThao",
            10.,
            10.,
            (1, 1),
            now,
        )
        .unwrap()
        .unwrap();
        assert!(ch["treasure"]["map"].is_null());
        assert_eq!(ch["treasure"]["n"], 4);
        assert_eq!(ch["treasure"]["ccn"], 1);
        assert_eq!(ch["linhThach"].as_i64().unwrap(), before);
        assert_eq!(ch["treasure"]["boss"], encounter.id);
        let after = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "treasureDig",
            "bichThao",
            10.,
            10.,
            (1, 1),
            now + 2000
        )
        .is_err());
        assert_eq!(ch, after);
    }

    #[test]
    fn fuse_requires_exact_unlocked_quantity_and_delivers_bound_advanced_charts() {
        let state = crate::state::test_support::state();
        let mut ch = state.initial_char_template.clone();
        ch["inventory"] = json!([
            {"uid":"a","id":"tangBaoDo","qty":3,"locked":false},
            {"uid":"b","id":"tangBaoDo","qty":2,"locked":false},
            {"uid":"c","id":"tangBaoDo","qty":5,"locked":true}
        ]);
        fuse(&state, &mut ch, 1).unwrap();
        assert_eq!(
            ch["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|i| i["id"] == MAP)
                .map(|i| i["qty"].as_i64().unwrap())
                .sum::<i64>(),
            5
        );
        assert!(ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .any(|i| i["id"] == MAP_HIGH && i["qty"] == 1 && i["bound"] == true));
        let before = ch["inventory"].clone();
        assert!(fuse(&state, &mut ch, 2).is_err());
        assert_eq!(ch["inventory"], before);
    }
}
