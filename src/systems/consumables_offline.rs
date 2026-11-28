//! Live offline hunting: retain the real room fighter under a durable lease.
//! No simulated kills or restart catch-up rewards are generated here.
use crate::state::{AppState, PlayerRoomEntity};
use serde_json::{json, Value};
use std::sync::Arc;

const DAY: i64 = 86_400_000;
const OFFSET: i64 = 25_200_000;
const HOUR: i64 = 3_600_000;

fn day(now: i64) -> String {
    chrono::DateTime::from_timestamp_millis(now.saturating_add(OFFSET))
        .map(|dt| dt.format("%Y-%m-%d").to_string())
        .unwrap_or_default()
}
fn day_start(now: i64) -> i64 {
    (now + OFFSET).div_euclid(DAY) * DAY - OFFSET
}

/// Public maps.js co + vipLevels.afkHours: card 16h, otherwise max(4h, VIP).
pub(crate) fn budget(state: &AppState, ch: &Value, now: i64) -> i64 {
    if super::consumables::active_effect(ch, "theUyThac", now) {
        return 16 * HOUR;
    }
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0).max(0);
    let hours = state.mechanics_raw["vipLevels"]
        .as_array()
        .into_iter()
        .flatten()
        .rev()
        .find(|level| level["need"].as_i64().is_some_and(|need| paid >= need))
        .and_then(|level| level["afkHours"].as_i64())
        .unwrap_or(4)
        .clamp(4, 10);
    hours * HOUR
}

pub(crate) fn active(ch: &Value, sid: &str) -> bool {
    ch["_offlineHunt"]["sid"].as_str() == Some(sid)
}

fn eligible(state: &AppState, ch: &Value, p: &PlayerRoomEntity) -> bool {
    p.hp > 0
        && p.dead_at == 0
        && p.auto_combat
        && ch["auto"] == true
        && ch["autoCfg"]["away"].as_bool().unwrap_or(true)
        && ch["instance"].as_str().is_none_or(str::is_empty)
        && ch["map"]
            .as_str()
            .and_then(|map| state.maps.get(map))
            .is_some_and(super::consumables::field_map)
}

/// Called only from the authenticated disconnect checkpoint transaction.
pub(crate) fn start(state: &AppState, ch: &mut Value, p: &PlayerRoomEntity, now: i64) -> bool {
    if !eligible(state, ch, p) {
        return false;
    }
    let today = day(now);
    let used = if ch["awayDay"]["day"] == today {
        ch["awayDay"]["ms"].as_i64().unwrap_or(0).max(0)
    } else {
        0
    };
    let remaining = budget(state, ch, now).saturating_sub(used);
    if remaining <= 0 {
        return false;
    }
    ch["awayDay"] = json!({"day":today,"ms":used});
    ch["_offlineHunt"] =
        json!({"sid":p.session_id,"at":now,"endsAt":now.saturating_add(remaining)});
    true
}

/// Charge only a running lease. At daily/card/auth/death boundaries the caller
/// removes the actual fighter before selecting another automatic cast.
pub(crate) fn tick(
    state: &AppState,
    ch: &mut Value,
    p: &PlayerRoomEntity,
    now: i64,
    authenticated: bool,
) -> bool {
    if !active(ch, &p.session_id) {
        return true;
    }
    let last = ch["_offlineHunt"]["at"].as_i64().unwrap_or(now);
    let today = day(now);
    let same_day = ch["awayDay"]["day"] == today;
    let prior = if same_day {
        ch["awayDay"]["ms"].as_i64().unwrap_or(0).max(0)
    } else {
        0
    };
    let elapsed = now.saturating_sub(last).max(0).min(if same_day {
        i64::MAX
    } else {
        now.saturating_sub(day_start(now)).max(0)
    });
    let limit = budget(state, ch, now);
    let used = prior.saturating_add(elapsed).min(16 * HOUR);
    ch["awayDay"] = json!({"day":today,"ms":used});
    if !authenticated || !eligible(state, ch, p) || now < last || used >= limit {
        ch["_offlineHunt"] = Value::Null;
        return false;
    }
    ch["_offlineHunt"]["at"] = json!(now);
    ch["_offlineHunt"]["endsAt"] = json!(now.saturating_add(limit - used));
    true
}

/// A new process has no retained fighter. Never pay or charge a stale lease's
/// downtime; the next login cancels its marker and resumes normal online play.
pub(crate) fn prepare_join(ch: &mut Value) {
    ch["_offlineHunt"] = Value::Null;
}

/// Reclaim only an explicitly detached lease, never another live connection.
/// Durable cancellation and final health/position checkpoint precede releasing
/// the session slot, so two concurrent joins cannot own the offline fighter.
pub(crate) async fn reclaim(
    state: &Arc<AppState>,
    aid: u64,
    token: &str,
    now: i64,
) -> anyhow::Result<bool> {
    let Some(sid) = state
        .active_sessions
        .get(&aid)
        .map(|sid| sid.value().clone())
    else {
        return Ok(false);
    };
    let location = {
        let db = state.db.read().await;
        anyhow::ensure!(
            db.accounts
                .values()
                .any(|a| a.id == aid && !a.banned && a.token == token),
            "Phiên đăng nhập không hợp lệ hoặc tài khoản bị khóa."
        );
        let Some(ch) = db.characters.get(&aid).filter(|ch| active(ch, &sid)) else {
            return Ok(false);
        };
        (
            ch["map"].as_str().unwrap_or("vanKhe").to_owned(),
            ch["line"].as_u64().unwrap_or(1) as u32,
        )
    };
    let room_arc = state.get_or_create_room(&location.0, location.1).await;
    let mut room = room_arc.write().await;
    let player = room
        .players
        .get(&sid)
        .filter(|p| p.account_id == aid)
        .cloned();
    let reclaimed = state
        .mutate_persisted(|db| {
            anyhow::ensure!(
                db.accounts
                    .values()
                    .any(|a| a.id == aid && !a.banned && a.token == token),
                "Phiên đăng nhập không hợp lệ hoặc tài khoản bị khóa."
            );
            let ch = db
                .characters
                .get_mut(&aid)
                .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
            if !active(ch, &sid) {
                return Ok(false);
            }
            if let Some(p) = &player {
                tick(state, ch, p, now, true);
                ch["hp"] = json!(p.hp);
                ch["mp"] = json!(p.mp);
                ch["x"] = json!(p.x);
                ch["y"] = json!(p.y);
                let effects = super::combat_effects::serialize(&p.effects, now);
                ch["effects"] = json!(effects
                    .as_object()
                    .map(|e| e.values().cloned().collect::<Vec<_>>())
                    .unwrap_or_default());
            }
            prepare_join(ch);
            Ok(true)
        })
        .await?;
    if reclaimed {
        room.players.remove(&sid);
        crate::ws::broadcast_room_packet(&room, &json!({"_op":"patch","removedPlayers":[sid]}));
        state
            .active_sessions
            .remove_if(&aid, |_, active| active == &sid);
        state.session_devices.remove(&sid);
    }
    Ok(reclaimed)
}

#[cfg(test)]
#[path = "consumables_offline_tests.rs"]
mod tests;
