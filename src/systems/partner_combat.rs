//! Source-backed couple combat. Every mutation runs in the caller's durable
//! room transaction, and a live pair context is usable only in its own tick.
use super::combat_effects::{self as effects, Effects};
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{broadcast_room_packet, send_room_msg, serialize_player_entity};
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::{collections::HashMap, sync::Arc};
use tokio::sync::mpsc;

const RANGE: f64 = 20.;
const SONG_RANGE: f64 = 15.;
const SONG_MS: i64 = 15_000;
const SONG_CD: i64 = 300_000;
const SAVE_MS: i64 = 2_000;
const SAVE_CD: i64 = 600_000;
const LOVE_THRESHOLDS: [i64; 10] = [0, 100, 300, 700, 1500, 3000, 6000, 10000, 16000, 25000];
const AURA_MS: i64 = 2_000;
const DUAL_MINUTE: i64 = 60_000;

#[derive(Clone, Debug)]
pub(crate) struct NearPartner {
    aid: u64,
    partner: u64,
    names: [String; 2],
    since: [i64; 2],
    distance: f64,
    at: i64,
}

fn partner_name(ch: &Value) -> &str {
    ch["partner"]
        .as_str()
        .or_else(|| ch["partner"]["name"].as_str())
        .unwrap_or("")
}

fn reciprocal(a: &Value, b: &Value) -> bool {
    let an = a["name"].as_str().unwrap_or("");
    let bn = b["name"].as_str().unwrap_or("");
    !an.is_empty() && !bn.is_empty() && an != bn && partner_name(a) == bn && partner_name(b) == an
}

fn live(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    sid: &str,
    p: &PlayerRoomEntity,
) -> bool {
    sid == p.session_id
        && p.account_id > 0
        && p.hp > 0
        && p.dead_at == 0
        && p.action != "dead"
        && !p.tx.is_closed()
        && p.x.is_finite()
        && p.y.is_finite()
        && state
            .active_sessions
            .get(&p.account_id)
            .is_some_and(|sid| sid.value() == &p.session_id)
        && db.accounts.values().any(|a| {
            a.id == p.account_id && !a.banned && !a.token.is_empty() && a.token == p.auth_token
        })
        && db.characters.get(&p.account_id).is_some_and(|ch| {
            crate::ws::character_matches_room(ch, room)
                && ch["line"].as_u64().unwrap_or(1) == u64::from(room.line)
                && !super::ui_spar::active(ch, 0)
        })
}

/// Snapshot only authenticated living reciprocal partners in the same actual
/// room. This does not infer online/range from a cached character projection.
pub(crate) fn nearby(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    now: i64,
) -> HashMap<u64, NearPartner> {
    if room.map_id == super::arena::MAP || room.map_id == "dienVoTruong" {
        return HashMap::new();
    }
    let players: Vec<_> = room
        .players
        .iter()
        .filter(|(sid, p)| live(state, db, room, sid, p))
        .map(|(_, p)| p)
        .collect();
    let mut out = HashMap::new();
    for p in &players {
        let ch = &db.characters[&p.account_id];
        let Some(other) = players.iter().find(|other| {
            other.account_id != p.account_id && reciprocal(ch, &db.characters[&other.account_id])
        }) else {
            continue;
        };
        let distance = (p.x - other.x).hypot(p.y - other.y);
        if distance > RANGE
            || !crate::ws::guild_events::event_can_support(
                state,
                db,
                room,
                p.account_id,
                other.account_id,
                now,
            )
            .unwrap_or_else(|| super::pvp::can_support(ch, &db.characters[&other.account_id]))
        {
            continue;
        }
        let other_ch = &db.characters[&other.account_id];
        out.insert(
            p.account_id,
            NearPartner {
                aid: p.account_id,
                partner: other.account_id,
                names: [
                    ch["name"].as_str().unwrap_or("").into(),
                    other_ch["name"].as_str().unwrap_or("").into(),
                ],
                since: [
                    ch["svPartner"]["since"].as_i64().unwrap_or(0),
                    other_ch["svPartner"]["since"].as_i64().unwrap_or(0),
                ],
                distance,
                at: now,
            },
        );
    }
    out
}

fn current(db: &PersistentDb, near: &NearPartner, now: i64) -> bool {
    if near.at != now || near.aid == near.partner {
        return false;
    }
    let (Some(a), Some(b)) = (
        db.characters.get(&near.aid),
        db.characters.get(&near.partner),
    ) else {
        return false;
    };
    reciprocal(a, b)
        && a["name"] == near.names[0]
        && b["name"] == near.names[1]
        && a["svPartner"]["since"].as_i64().unwrap_or(0) == near.since[0]
        && b["svPartner"]["since"].as_i64().unwrap_or(0) == near.since[1]
}

fn love_level(ch: &Value) -> i64 {
    let love = ch["svPartner"]["love"].as_i64().unwrap_or(0).max(0);
    LOVE_THRESHOLDS.iter().filter(|&&n| love >= n).count() as i64
}

/// Refresh the native, source-backed proximity aura before resolving combat.
/// Its exact stack count is replaced, never cumulatively added every tick.
/// Losing proximity removes it immediately and never heals the recipient.
pub(crate) fn refresh_pair_effects(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> HashMap<u64, NearPartner> {
    let near = nearby(state, db, room, now);
    let mut patches = serde_json::Map::new();
    let arena_hp: HashMap<_, _> = if room.map_id == super::arena::MAP {
        room.players
            .keys()
            .filter_map(|sid| {
                super::arena::fighter_character(room, sid)
                    .and_then(|ch| ch["stats"]["maxHp"].as_i64())
                    .map(|hp| (sid.clone(), hp))
            })
            .collect()
    } else {
        HashMap::new()
    };
    for p in room.players.values_mut() {
        let Some(ch) = db.characters.get_mut(&p.account_id) else {
            continue;
        };
        let stacks = near.get(&p.account_id).map(|_| love_level(ch));
        if stacks.is_none() && !p.effects.contains_key("dongTam") {
            continue;
        }
        let old_stacks = p
            .effects
            .get("dongTam")
            .filter(|e| e.until > now)
            .map(|e| e.stacks);
        let old_hp = (p.hp, p.max_hp);
        match stacks {
            Some(stacks)
                if !p.effects.get("dongTam").is_some_and(|e| {
                    e.stacks == stacks && e.until > now.saturating_add(AURA_MS / 2)
                }) =>
            {
                p.effects.remove("dongTam");
                effects::apply(
                    state,
                    &mut p.effects,
                    &json!({"id":"dongTam","stacks":stacks,"durationMs":AURA_MS}),
                    1,
                    p.max_hp,
                    now,
                );
            }
            None => {
                p.effects.remove("dongTam");
            }
            _ => {}
        }
        p.max_hp = effects::effective_max_hp(
            state,
            arena_hp
                .get(&p.session_id)
                .copied()
                .or_else(|| ch["stats"]["maxHp"].as_i64())
                .unwrap_or(p.max_hp),
            &p.effects,
            now,
        );
        p.hp = p.hp.clamp(0, p.max_hp);
        if old_stacks != stacks || old_hp != (p.hp, p.max_hp) {
            ch["hp"] = json!(p.hp);
            ch["effects"] = saved_effects(&p.effects, now);
            send_room_msg(
                &p.tx,
                "me",
                json!({"hp":p.hp,"effects":ch["effects"],"now":now}),
            );
            patches.insert(p.session_id.clone(), serialize_player_entity(p));
        }
    }
    if !patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    }
    near
}

fn notify_love(db: &PersistentDb, room: &MapRoom, ids: &[u64], now: i64) {
    let maps = room
        .players
        .values()
        .map(|p| (p.account_id, room.map_id.clone()))
        .collect();
    for p in room
        .players
        .values()
        .filter(|p| ids.contains(&p.account_id))
    {
        if let Some(ch) = db.characters.get(&p.account_id) {
            send_room_msg(&p.tx, "me", super::social_bonds::public_character(ch, now));
            send_room_msg(
                &p.tx,
                "partner",
                super::social_bonds::partner_snapshot(db, p.account_id, &maps),
            );
        }
    }
}

/// One actual monster death grants the nearby reciprocal pair one affection.
/// Both contributor orderings share a bounded durable receipt. The death key
/// must identify the actual monster life (room, monster ID and respawn time).
/// This runs in the same durable room transaction as that monster's death.
pub(crate) fn grant_hunt_kill(
    db: &mut PersistentDb,
    room: &MapRoom,
    near: Option<&NearPartner>,
    death_key: &str,
    now: i64,
) -> bool {
    let Some(near) = near.filter(|pair| current(db, pair, now)) else {
        return false;
    };
    if death_key.is_empty() {
        return false;
    }
    let key = format!(
        "{}:{}:{}",
        room.room_id,
        near.aid.min(near.partner),
        death_key
    );
    let ids = [near.aid, near.partner];
    if ids.iter().any(|aid| {
        let receipt = &db.characters[aid]["svPartnerHunt"];
        receipt["kills"]
            .as_array()
            .is_some_and(|v| v.iter().any(|v| v.as_str() == Some(key.as_str())))
    }) {
        return false;
    }
    for aid in ids {
        let ch = db.characters.get_mut(&aid).unwrap();
        let mut kills = ch["svPartnerHunt"]["kills"]
            .as_array()
            .cloned()
            .unwrap_or_default();
        kills.push(json!(key));
        if kills.len() > 128 {
            kills.drain(..kills.len() - 128);
        }
        ch["svPartnerHunt"] = json!({"at":now,"kills":kills});
        if !ch["svPartner"].is_object() {
            ch["svPartner"] = json!({});
        }
        ch["svPartner"]["love"] = json!(ch["svPartner"]["love"]
            .as_i64()
            .unwrap_or(0)
            .max(0)
            .saturating_add(1));
    }
    notify_love(db, room, &ids, now);
    true
}

/// Native Song Tu grants +50% meditation tu vi while both spouses meditate
/// nearby, and +3 affection per actual minute together. Wall-clock gaps never
/// count as online time; partial earned minutes survive pauses and restart.
pub(crate) fn tick_dual_cultivation(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    now: i64,
) -> HashMap<u64, f64> {
    let near = nearby(state, db, room, now);
    let meditating: std::collections::HashSet<_> = room
        .players
        .values()
        .filter(|p| p.meditate && p.hp > 0 && p.dead_at == 0)
        .map(|p| p.account_id)
        .collect();
    let mut bonuses = HashMap::new();
    let mut changed = Vec::new();
    for p in room.players.values() {
        let Some(ch) = db.characters.get_mut(&p.account_id) else {
            continue;
        };
        let eligible = near
            .get(&p.account_id)
            .filter(|pair| meditating.contains(&pair.aid) && meditating.contains(&pair.partner));
        let Some(pair) = eligible else {
            if ch["svPartnerDual"].is_object() {
                ch["svPartnerDual"]["last"] = json!(0);
            }
            continue;
        };
        bonuses.insert(p.account_id, 0.5);
        let same_bond = ch["svPartnerDual"]["partner"] == pair.partner
            && ch["svPartnerDual"]["since"] == pair.since[0];
        let last = if same_bond {
            ch["svPartnerDual"]["last"].as_i64().unwrap_or(0)
        } else {
            0
        };
        // The world also calls this on its fast combat tick so a pause clears
        // the timer immediately; quantize earned time updates to one second.
        if last > 0 && now >= last && now - last < 1_000 {
            continue;
        }
        let earned = if same_bond {
            ch["svPartnerDual"]["ms"]
                .as_i64()
                .unwrap_or(0)
                .clamp(0, DUAL_MINUTE - 1)
        } else {
            0
        };
        let elapsed = if last > 0 && now >= last && now - last <= 2_000 {
            now - last
        } else {
            0
        };
        let total = earned.saturating_add(elapsed);
        let gain = total / DUAL_MINUTE * 3;
        ch["svPartnerDual"] =
            json!({"partner":pair.partner,"since":pair.since[0],"last":now,"ms":total%DUAL_MINUTE});
        if gain > 0 {
            ch["svPartner"]["love"] = json!(ch["svPartner"]["love"]
                .as_i64()
                .unwrap_or(0)
                .max(0)
                .saturating_add(gain));
            changed.push(p.account_id);
        }
    }
    if !changed.is_empty() {
        notify_love(db, room, &changed, now);
    }
    bonuses
}

/// Invalidate both recipient and donor eligibility after a real death in the
/// same room tick, rather than letting a dead spouse protect a later target.
pub(crate) fn remove_dead(near: &mut HashMap<u64, NearPartner>, aid: u64) {
    near.retain(|_, pair| pair.aid != aid && pair.partner != aid);
}

/// The shared credited kill hook reads this short-lived provenance. Clear
/// every present player's old marker before marking the current live pairs.
pub(crate) fn mark_daily_near(
    db: &mut PersistentDb,
    room: &MapRoom,
    near: &HashMap<u64, NearPartner>,
    now: i64,
) {
    for p in room.players.values() {
        if let Some(ch) = db.characters.get_mut(&p.account_id) {
            ch["svPartnerDailyNearAt"] = Value::Null;
        }
    }
    for (&aid, pair) in near {
        if current(db, pair, now) {
            if let Some(ch) = db.characters.get_mut(&aid) {
                ch["svPartnerDailyNearAt"] = json!(now);
            }
        }
    }
}

fn saved_effects(active: &Effects, now: i64) -> Value {
    json!(effects::serialize(active, now)
        .as_object()
        .map(|map| map.values().cloned().collect::<Vec<_>>())
        .unwrap_or_default())
}

/// Call only after server-owned monster damage leaves HP at zero. Hoàn Dương
/// may run first; a successful earlier save leaves this cooldown untouched.
/// The catalog grants 90% damage reduction for two seconds, not immunity.
pub(crate) fn save_from_monster(
    state: &AppState,
    db: &mut PersistentDb,
    near: Option<&NearPartner>,
    active: &mut Effects,
    hp: &mut i64,
    max_hp: i64,
    now: i64,
) -> bool {
    let Some(near) = near else { return false };
    if *hp > 0 || max_hp <= 0 || !current(db, near, now) {
        return false;
    }
    let Some(ch) = db.characters.get(&near.aid) else {
        return false;
    };
    if ch["svPartner"]["love"].as_i64().unwrap_or(0) < 300
        || ch["dongSinhAt"].as_i64().unwrap_or(0) > now
    {
        return false;
    }
    let mut staged = active.clone();
    if !effects::apply(
        state,
        &mut staged,
        &json!({"id":"dongSinh","durationMs":SAVE_MS}),
        1,
        max_hp,
        now,
    ) {
        return false;
    }
    let restored = (max_hp as f64 * 0.3).round().max(1.) as i64;
    let ch = db.characters.get_mut(&near.aid).unwrap();
    ch["dongSinhAt"] = json!(now.saturating_add(SAVE_CD));
    ch["hp"] = json!(restored);
    ch["effects"] = saved_effects(&staged, now);
    *active = staged;
    *hp = restored;
    true
}

fn activate_in_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    now: i64,
) -> Result<()> {
    ensure!(
        room.players.get(sid).is_some_and(|p| p.account_id == aid),
        "Phiên đăng nhập đã thay đổi."
    );
    let near = nearby(state, db, room, now)
        .remove(&aid)
        .context("Đạo lữ phải còn sống và ở trong 15 ô cùng bản đồ.")?;
    ensure!(near.distance <= SONG_RANGE, "Đạo lữ phải ở trong 15 ô.");
    let ch = &db.characters[&aid];
    ensure!(
        ch["svPartner"]["love"].as_i64().unwrap_or(0) >= 1500,
        "Song Kiếm mở ở thân mật cấp 5."
    );
    ensure!(
        ch["songKiemAt"].as_i64().unwrap_or(0) <= now,
        "Song Kiếm chưa hồi phục."
    );
    ensure!(
        state.mechanics_raw["effects"]["songKiem"].is_object(),
        "Không tìm thấy hiệu ứng Song Kiếm."
    );
    let ids = [aid, near.partner];
    let maps = ids.iter().map(|id| (*id, room.map_id.clone())).collect();
    for p in room
        .players
        .values_mut()
        .filter(|p| ids.contains(&p.account_id))
    {
        ensure!(
            !p.meditate && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation"),
            "Đạo hữu chưa sẵn sàng hợp kích."
        );
    }
    let mut patches = serde_json::Map::new();
    for p in room
        .players
        .values_mut()
        .filter(|p| ids.contains(&p.account_id))
    {
        ensure!(
            effects::apply(
                state,
                &mut p.effects,
                &json!({"id":"songKiem","durationMs":SONG_MS}),
                1,
                p.max_hp,
                now
            ),
            "Không thể kích hoạt Song Kiếm."
        );
        let ch = db.characters.get_mut(&p.account_id).unwrap();
        if p.account_id == aid {
            ch["songKiemAt"] = json!(now.saturating_add(SONG_CD));
        }
        ch["effects"] = saved_effects(&p.effects, now);
        send_room_msg(&p.tx, "me", super::social_bonds::public_character(ch, now));
        patches.insert(p.session_id.clone(), serialize_player_entity(p));
    }
    for p in room
        .players
        .values()
        .filter(|p| ids.contains(&p.account_id))
    {
        send_room_msg(
            &p.tx,
            "partner",
            super::social_bonds::partner_snapshot(db, p.account_id, &maps),
        );
    }
    broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    Ok(())
}

/// Native social handler entry: find the caller's current authoritative room,
/// then commit cooldown, both buffs and their packets as one operation.
pub(crate) async fn activate(
    state: &Arc<AppState>,
    aid: u64,
    _tx: &mpsc::UnboundedSender<String>,
) -> Result<()> {
    let sid = state
        .active_sessions
        .get(&aid)
        .map(|sid| sid.value().clone())
        .context("Đạo hữu đã ngoại tuyến.")?;
    let rooms = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect::<Vec<_>>();
    for arc in rooms {
        let mut room = arc.write().await;
        if !room.players.get(&sid).is_some_and(|p| p.account_id == aid) {
            continue;
        }
        return crate::ws::commit_room_change(state, &mut room, |db, room| {
            activate_in_room(
                state,
                db,
                room,
                &sid,
                aid,
                chrono::Utc::now().timestamp_millis(),
            )
        })
        .await;
    }
    anyhow::bail!("Không tìm thấy bản đồ hiện tại.")
}

#[cfg(test)]
#[path = "partner_combat_tests.rs"]
mod tests;
