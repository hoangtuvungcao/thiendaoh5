//! Ordinary public-client teleport routes. Prices and source NPC proximity are
//! server-owned, and the character commits before room changes or travel packets.
use super::*;
use anyhow::{anyhow, ensure, Result};

fn truthy(v: &Value) -> bool {
    match v {
        Value::Null | Value::Bool(false) => false,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.0),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

fn ordinary_map(def: &Value) -> bool {
    ![
        "hidden",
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
    .any(|key| truthy(&def[*key]))
        && def["hoangLang"].is_null()
}

fn point(def: &Value, x: &Value, y: &Value) -> Result<(f64, f64)> {
    let x = x
        .as_f64()
        .filter(|v| v.is_finite())
        .ok_or_else(|| anyhow!("Tọa độ truyền tống không hợp lệ."))?;
    let y = y
        .as_f64()
        .filter(|v| v.is_finite())
        .ok_or_else(|| anyhow!("Tọa độ truyền tống không hợp lệ."))?;
    ensure!(
        x >= 0.0
            && y >= 0.0
            && x < def["w"].as_f64().unwrap_or(0.0)
            && y < def["h"].as_f64().unwrap_or(0.0),
        "Tọa độ truyền tống nằm ngoài bản đồ."
    );
    Ok((x, y))
}

fn vip_free(state: &AppState, ch: &Value) -> bool {
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0).max(0);
    state.mechanics_raw["vipLevels"]
        .as_array()
        .and_then(|rows| {
            rows.iter()
                .filter_map(|row| {
                    let need = row["need"].as_i64()?;
                    (need >= 0 && paid >= need).then_some((need, row))
                })
                .max_by_key(|(need, _)| *need)
        })
        .is_some_and(|(_, row)| row["freeTeleport"] == true)
}

fn base_cost(state: &AppState, def: &Value, npc: bool, quick: bool) -> Result<i64> {
    if def["sect"].as_str().is_some_and(|s| !s.is_empty()) {
        return Ok(0);
    }
    if npc {
        return Ok(50);
    }
    // tinhVuc Ic/Rc/Bc: lowest spawned monster level, or zero on empty maps;
    // normal world map 200 + 2*level², quick coordinate travel costs twice.
    let level = def["spawns"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|spawn| {
            spawn["monster"]
                .as_str()
                .and_then(|id| state.monsters_catalog.get(id))
                .and_then(|monster| monster["level"].as_i64())
                .unwrap_or(0)
        })
        .min()
        .unwrap_or(0)
        .max(0);
    let base = level
        .checked_mul(level)
        .and_then(|n| n.checked_mul(2))
        .and_then(|n| n.checked_add(200))
        .and_then(|n| n.checked_mul(if quick { 2 } else { 1 }))
        .filter(|n| *n <= 9_007_199_254_740_991)
        .ok_or_else(|| anyhow!("Phí truyền tống vượt giới hạn."))?;
    Ok(base)
}

fn apply(
    state: &AppState,
    room: &MapRoom,
    ch: &mut Value,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
) -> Result<()> {
    ensure!(data.is_object(), "Yêu cầu truyền tống không hợp lệ.");
    ensure!(
        state
            .active_sessions
            .get(&aid)
            .is_some_and(|s| s.value() == sid),
        "Phiên đăng nhập đã thay đổi."
    );
    let player = room
        .players
        .get(sid)
        .filter(|p| {
            p.account_id == aid && p.session_id == sid && p.tx.same_channel(tx) && !p.tx.is_closed()
        })
        .ok_or_else(|| anyhow!("Phiên nhân vật không hợp lệ."))?;
    ensure!(
        player.hp > 0
            && player.dead_at == 0
            && !matches!(
                player.action.as_str(),
                "dead" | "breakthrough" | "tribulation"
            ),
        "Đang bận hoặc tử trận, không thể truyền tống."
    );
    ensure!(character_matches_room(ch, room), "Nhân vật đã đổi bản đồ.");
    ensure!(
        ch["hp"].as_i64().is_none_or(|hp| hp > 0)
            && !truthy(&ch["trial"])
            && ch["_sectTrial"].is_null()
            && ch["arena"]["_battle"].is_null()
            && !matches!(
                ch["action"].as_str(),
                Some("dead" | "breakthrough" | "tribulation")
            ),
        "Đang bận hoặc tử trận, không thể truyền tống."
    );
    let source = state
        .maps
        .get(&room.map_id)
        .ok_or_else(|| anyhow!("Bản đồ hiện tại không hợp lệ."))?;
    ensure!(
        ordinary_map(source)
            && room.arena.is_none()
            && room.room_id == format!("room_{}_{}", room.map_id, room.line),
        "Không thể truyền tống trong phụ bản hoặc chiến trường."
    );
    let target = data["map"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Bản đồ đích không hợp lệ."))?;
    let destination = state
        .maps
        .get(target)
        .ok_or_else(|| anyhow!("Bản đồ đích chưa mở."))?;
    ensure!(
        ordinary_map(destination),
        "Không thể truyền tống vào phụ bản hoặc chiến trường."
    );
    let own_sect = destination["sect"]
        .as_str()
        .is_some_and(|sect| ch["sect"] == sect);
    ensure!(
        destination["sect"]
            .as_str()
            .is_none_or(|sect| sect.is_empty())
            || own_sect,
        "Không thể truyền tống vào sơn môn phái khác."
    );
    ensure!(
        target == room.map_id
            || own_sect
            || ch["visited"]
                .as_array()
                .is_some_and(|visited| visited.iter().any(|map| map == target)),
        "Chưa khám phá bản đồ này."
    );
    let npc = match data.get("npc") {
        None => false,
        Some(id) => {
            let id = id
                .as_str()
                .filter(|id| !id.is_empty())
                .ok_or_else(|| anyhow!("Người truyền tống không hợp lệ."))?;
            ensure!(
                state
                    .npcs_catalog
                    .get(id)
                    .is_some_and(|npc| npc["role"] == "teleport"),
                "NPC này không có Truyền Tống Trận."
            );
            let entries: Vec<_> = source["npcs"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|entry| entry["id"] == id)
                .collect();
            ensure!(
                entries.len() == 1,
                "Người truyền tống không ở bản đồ hiện tại."
            );
            let (x, y) = point(source, &entries[0]["x"], &entries[0]["y"])?;
            ensure!(
                (player.x - x).hypot(player.y - y) <= 4.5,
                "Cần đứng gần người truyền tống."
            );
            true
        }
    };
    let quick = data.get("x").is_some() || data.get("y").is_some();
    ensure!(!npc || !quick, "Chỉ được chọn một cách truyền tống.");
    let (x, y) = if quick {
        point(destination, &data["x"], &data["y"])?
    } else {
        point(
            destination,
            &destination["spawn"][0],
            &destination["spawn"][1],
        )?
    };
    ensure!(
        valid_player_map_position(state, target, x, y),
        "Vị trí truyền tống bị địa hình cản trở."
    );
    let price = if vip_free(state, ch) {
        0
    } else {
        crate::systems::cultivation::sword_teleport_cost(
            ch,
            base_cost(state, destination, npc, quick)?,
        )
    };
    let balance = ch["linhThach"]
        .as_i64()
        .filter(|n| *n >= 0)
        .ok_or_else(|| anyhow!("Linh Thạch không hợp lệ."))?;
    ensure!(
        balance >= price,
        "Không đủ Linh Thạch truyền tống (cần {}).",
        price
    );
    ch["linhThach"] = json!(balance - price);
    ch["hp"] = json!(player.hp);
    ch["mp"] = json!(player.mp);
    ch["map"] = json!(target);
    ch["instance"] = json!("");
    ch["x"] = json!(x);
    ch["y"] = json!(y);
    ch["auto"] = json!(false);
    ch["action"] = json!("");
    Ok(())
}

/// ServerConfig currently exposes one home server and no authenticated remote
/// destinations. Advertise that fact using the actual client's go/home keys.
pub(super) fn cross_capability(config: &crate::config::ServerConfig) -> Value {
    json!({"go":false,"home":null,"available":false,"server":config.server_id,
        "serverName":config.server_name,"destinations":[],"mode":"single",
        "reason":"Máy chủ hiện chưa cấu hình kết nối Liên Đấu đến máy chủ khác."})
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    if !matches!(msg, "teleport" | "crossInfo" | "crossGo") {
        return false;
    }
    if msg != "teleport" {
        let capability = cross_capability(&*state.config.read().await);
        send_room_msg(tx, "cross", capability.clone());
        if msg == "crossGo" {
            reject_action(tx, capability["reason"].as_str().unwrap());
        }
        return true;
    }
    let mut room = room_arc.write().await;
    let result = state
        .mutate_persisted_finalized(
            |db| {
                let ch = db
                    .characters
                    .get_mut(&aid)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                apply(state, &room, ch, sid, aid, tx, data)?;
                Ok(Value::Null)
            },
            |db, ch| *ch = db.characters[&aid].clone(),
        )
        .await;
    match result {
        Err(error) => reject_action(tx, &error.to_string()),
        Ok(ch) => {
            let moved = ch["map"].as_str() != Some(room.map_id.as_str());
            room.skill_pulses.retain(|pulse| pulse.session_id != sid);
            let removed_zones: Vec<_> = room
                .zones
                .iter()
                .filter(|(_, zone)| zone["owner"] == sid)
                .map(|(id, _)| id.clone())
                .collect();
            room.zones.retain(|_, zone| zone["owner"] != sid);
            if moved {
                room.players.remove(sid);
                broadcast_room_packet(
                    &room,
                    &json!({"_op":"patch","removedPlayers":[sid],"removedZones":removed_zones}),
                );
            } else if let Some(player) = room.players.get_mut(sid) {
                player.x = ch["x"].as_f64().unwrap();
                player.y = ch["y"].as_f64().unwrap();
                player.target_id = None;
                player.auto_combat = false;
                player.meditate = false;
                player.action.clear();
                player.movement_credit = 0.0;
                player.last_move_at = Utc::now().timestamp_millis();
                let patch = serialize_player_entity(player);
                broadcast_room_packet(
                    &room,
                    &json!({"_op":"patch","players":{sid:patch},"removedZones":removed_zones}),
                );
            }
            send_room_msg(tx, "me", ch.clone());
            if moved {
                send_room_msg(
                    tx,
                    "travel",
                    json!({"map":ch["map"],"instance":"","line":room.line}),
                );
            } else {
                send_room_msg(
                    tx,
                    "correct",
                    json!({"x":ch["x"],"y":ch["y"],"teleport":true}),
                );
            }
        }
    }
    true
}

#[cfg(test)]
#[path = "ws_travel_tests.rs"]
mod tests;
