//! Previously emitted public commands which need a durable authoritative action.
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{
    broadcast_room_packet, character_matches_room, reject_action, send_room_msg,
    serialize_player_entity,
};
use anyhow::{anyhow, ensure};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

#[path = "ui_actions_guild.rs"]
mod guild;
#[path = "ui_actions_hongbao.rs"]
mod hongbao;
#[path = "ui_actions_pet_combat.rs"]
mod pet_combat;
#[path = "ui_actions_pets.rs"]
mod pets;
#[path = "ui_recall_festival.rs"]
mod recall_festival;
#[path = "ui_actions_training.rs"]
mod training;

pub(crate) fn handles(cmd: &str) -> bool {
    matches!(
        cmd,
        "tut"
            | "warAuto"
            | "tuTam"
            | "petGodCraft"
            | "petGodStudy"
            | "petGodEquip"
            | "guildStashPut"
            | "hbGrab"
            | "recallClaim"
            | "festival"
            | "translate"
    )
}

fn authorize(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    player: &PlayerRoomEntity,
    sid: &str,
    who: u64,
) -> anyhow::Result<()> {
    ensure!(
        who != 0
            && player.account_id == who
            && player.session_id == sid
            && state
                .active_sessions
                .get(&who)
                .is_some_and(|active| active.value() == sid),
        "Phiên đăng nhập đã thay đổi."
    );
    ensure!(
        !player.auth_token.is_empty()
            && db.accounts.values().any(|account| account.id == who
                && !account.banned
                && account.token == player.auth_token),
        "Phiên đăng nhập đã hết hiệu lực."
    );
    let ch = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    ensure!(character_matches_room(ch, room), "Bản đồ đã thay đổi.");
    Ok(())
}

/// Intercept useItem before the generic per-character consumable path, since
/// this item also creates a shared guild budget in the same durable commit.
pub(crate) async fn handle_hongbao_use(
    state: &Arc<AppState>,
    room: &Arc<RwLock<MapRoom>>,
    sid: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
) -> bool {
    hongbao::use_item(state, room, sid, who, tx, data).await
}

pub(crate) fn pending_hongbao_packets(db: &PersistentDb, who: u64, now: i64) -> Vec<Value> {
    hongbao::pending(db, who, now)
}

/// Call from the ordinary reward-bonus calculation, before assigning a kill's
/// Tu Vi. The bonus is fifty percent and is active for the server-owned expiry.
pub(crate) fn tu_tam_active(ch: &Value, now: i64) -> bool {
    training::active(ch, now)
}

/// Restore this reserved display-only effect from the persisted character
/// after ordinary catalog-backed effects, including on reconnect and travel.
pub(crate) fn sync_training_effects(
    ch: &Value,
    effects: &mut crate::systems::combat_effects::Effects,
    now: i64,
) -> bool {
    training::sync_effects(ch, effects, now)
}

/// Call within the normal login/online maintenance character transaction.
pub(crate) fn prepare_character(ch: &mut Value, now: i64) -> anyhow::Result<bool> {
    let recall_changed = recall_festival::prepare(ch, now)?;
    let training_changed = training::prepare(ch, now)?;
    Ok(recall_changed || training_changed)
}

pub(crate) fn record_festival_progress(
    state: &AppState,
    ch: &mut Value,
    activity: &str,
    n: i64,
    now: i64,
) {
    recall_festival::record_progress(state, ch, activity, n, now);
}

pub(crate) fn record_boss_progress(state: &AppState, ch: &mut Value, monster: &str, now: i64) {
    recall_festival::record_boss_progress(state, ch, monster, now);
}

/// The world heartbeat can issue its ordinary warJoin command for this account
/// when Some(start) is returned. Reuse that handler's admission/transfer path;
/// record svWarAutoStart only after successful admission in the same commit.
pub(crate) fn automatic_war_intent(ch: &Value, now: i64) -> Option<i64> {
    training::automatic_war(ch, now)
}

pub(crate) fn divine_pet_prepare(ch: &Value, definition: &mut Value) {
    pet_combat::prepare(ch, definition);
}

pub(crate) fn divine_pet_fire_enabled(ch: &Value) -> bool {
    pets::active(ch).is_some_and(|(id, _)| id == "lietDiem")
}

pub(crate) fn divine_pet_shield_bonus(ch: &Value) -> f64 {
    pet_combat::shield_bonus(ch)
}

pub(crate) fn divine_pet_landed(
    state: &AppState,
    definition: &Value,
    target: &mut crate::state::MonsterInstance,
    now: i64,
) {
    pet_combat::landed(state, definition, target, now);
}

pub(crate) fn divine_pet_player_landed(
    state: &AppState,
    definition: &Value,
    target_effects: &mut crate::systems::combat_effects::Effects,
    target_ch: &mut Value,
    now: i64,
) -> bool {
    pet_combat::player_landed(state, definition, target_effects, target_ch, now)
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn divine_pet_after_player_attack(
    room: &mut MapRoom,
    ch: &mut Value,
    sid: &str,
    aid: u64,
    definition: &Value,
    primary: &str,
    eligible: &[(String, f64, f64)],
    landed: bool,
    actual_pet_drained: i64,
    now: i64,
) {
    pet_combat::after_player_attack(
        room,
        ch,
        sid,
        aid,
        definition,
        primary,
        eligible,
        landed,
        actual_pet_drained,
        now,
    );
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn divine_pet_after_attack(
    room: &mut MapRoom,
    ch: &mut Value,
    sid: &str,
    aid: u64,
    definition: &Value,
    primary: &str,
    landed: bool,
    actual_healed: i64,
    now: i64,
) {
    pet_combat::after_attack(
        room,
        ch,
        sid,
        aid,
        definition,
        primary,
        landed,
        actual_healed,
        now,
    );
}

pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if !handles(cmd) {
        return false;
    }
    let mut room = room_arc.write().await;
    let Some(player) = room
        .players
        .get(sid)
        .filter(|p| {
            p.account_id == who && p.session_id == sid && p.tx.same_channel(tx) && !tx.is_closed()
        })
        .cloned()
    else {
        reject_action(tx, "Phiên nhân vật không hợp lệ.");
        return true;
    };
    if !state
        .active_sessions
        .get(&who)
        .is_some_and(|active| active.value() == sid)
    {
        reject_action(tx, "Phiên đăng nhập đã thay đổi.");
        return true;
    }
    if cmd == "translate" {
        let db = state.db.read().await;
        if let Err(error) = authorize(state, &db, &room, &player, sid, who) {
            reject_action(tx, &error.to_string());
            return true;
        }
        // No translation provider or credentials are present. This is the
        // shipped client's explicit capability-off response, never a fabricated
        // translation, and stops its ten-second pending spinner immediately.
        send_room_msg(
            tx,
            "translated",
            json!({"text":data["text"],"to":data["to"],"err":"off"}),
        );
        return true;
    }
    let free = matches!(
        cmd,
        "petGodCraft" | "petGodStudy" | "petGodEquip" | "guildStashPut"
    );
    if free
        && (player.hp <= 0
            || player.dead_at != 0
            || matches!(
                player.action.as_str(),
                "dead" | "breakthrough" | "tribulation"
            ))
    {
        reject_action(tx, "Đang bận hoặc tử trận.");
        return true;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let result = state
        .mutate_persisted_finalized(
            |db| {
                ensure!(data.is_object(), "Yêu cầu không hợp lệ.");
                authorize(state, db, &room, &player, sid, who)?;
                let festival_context = if cmd == "festival" {
                    recall_festival::context(db, now)
                } else {
                    Value::Null
                };
                let ch = db
                    .characters
                    .get_mut(&who)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(character_matches_room(ch, &room), "Bản đồ đã thay đổi.");
                ensure!(
                    !free
                        || ch["trial"].is_null()
                        || ch["trial"] == false
                        || ch["trial"] == 0
                        || ch["trial"] == "",
                    "Không thể thực hiện trong thử luyện."
                );
                ch["hp"] = json!(player.hp);
                ch["mp"] = json!(player.mp);
                let mut guild = Value::Null;
                let mut response = Value::Null;
                match cmd {
                    "tut" => {
                        let mask = data["m"]
                            .as_u64()
                            .filter(|mask| *mask <= i32::MAX as u64)
                            .ok_or_else(|| anyhow!("Mã hướng dẫn không hợp lệ."))?;
                        let old = ch["tut"].as_u64().unwrap_or(0);
                        ch["tut"] = json!(old | mask);
                    }
                    "warAuto" => training::war_settings(ch, data)?,
                    "tuTam" => {
                        if data["act"] == "away" {
                            ensure!(
                                player.hp > 0
                                    && player.dead_at == 0
                                    && player.auto_combat
                                    && ch["instance"].as_str().is_none_or(str::is_empty)
                                    && state
                                        .maps
                                        .get(&room.map_id)
                                        .is_some_and(crate::systems::consumables::field_map),
                                "Hãy bật tự động đánh ngoài dã ngoại trước khi thoát treo máy."
                            );
                        }
                        training::transaction(ch, data, now)?;
                    }
                    "guildStashPut" => guild = guild::transaction(state, db, who, data, now)?,
                    "hbGrab" => response = hongbao::claim(db, who, data, now)?,
                    "recallClaim" | "festival" => {
                        response = recall_festival::transaction(
                            state,
                            ch,
                            cmd,
                            data,
                            now,
                            &festival_context,
                        )?;
                    }
                    _ => pets::transaction(state, ch, cmd, data)?,
                }
                state.recalculate_character_stats(db.characters.get_mut(&who).unwrap());
                Ok((Value::Null, guild, response))
            },
            |db, (ch, _, _)| *ch = db.characters[&who].clone(),
        )
        .await;
    match result {
        Err(error) => reject_action(tx, &error.to_string()),
        Ok((ch, guild, response)) => {
            if !character_matches_room(&ch, &room)
                || !state
                    .active_sessions
                    .get(&who)
                    .is_some_and(|active| active.value() == sid)
            {
                return true;
            }
            if let Some(p) = room
                .players
                .get_mut(sid)
                .filter(|p| p.account_id == who && p.tx.same_channel(tx))
            {
                p.pet = crate::systems::companion_home::room_pet(&ch);
                p.max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp);
                p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp);
                p.hp = ch["hp"].as_i64().unwrap_or(p.hp).min(p.max_hp);
                p.mp = ch["mp"].as_i64().unwrap_or(p.mp).min(p.max_mp);
                training::sync_live(&ch, p, now);
                let patch = serialize_player_entity(p);
                broadcast_room_packet(&room, &json!({"_op":"patch","players":{sid:patch}}));
            }
            send_room_msg(tx, "me", ch.clone());
            send_room_msg(tx, "wallet", ch["wallet"].clone());
            if !guild.is_null() {
                send_room_msg(tx, "guild", guild);
            }
            if !response.is_null() {
                send_room_msg(
                    tx,
                    if cmd == "festival" {
                        "festival"
                    } else {
                        "toast"
                    },
                    response,
                );
            }
            if cmd == "tuTam" && data["act"] == "away" {
                send_room_msg(tx, "tuTam", json!({"away":true}));
            }
        }
    }
    true
}

#[cfg(test)]
#[path = "ui_actions_tests.rs"]
mod tests;
