//! Public Bỉ Ngạn death/altar rules. All entry points run inside the caller's
//! persisted room transaction; no client death or resurrection claim is used.
use super::super::{arena, combat_effects as effects, pvp};
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{broadcast_room_packet, send_room_msg, serialize_player_entity};
use serde_json::{json, Value};
use std::collections::HashMap;

fn heal_only_map(map: &str) -> bool {
    crate::ws::guild_events::is_event_map(map)
        || map.starts_with("hoangLang")
        || matches!(map, "luanKiemDai" | "dienVoTruong")
}

/// Durable provenance prevents reconnecting from laundering a PvP corpse
/// into an eligible monster death. The ordinary five-second corpse lifetime
/// remains authoritative; reconnect must not extend it.
pub(crate) fn record_death(db: &mut PersistentDb, player: &PlayerRoomEntity, kind: &str, now: i64) {
    if let Some(character) = db.characters.get_mut(&player.account_id) {
        character["svDeath"] = json!({"at":now,"kind":kind,"map":character["map"],
            "instance":character["instance"]});
    }
}

pub(crate) fn restored_dead_at(character: &Value, now: i64) -> i64 {
    character["svDeath"]["at"]
        .as_i64()
        .filter(|at| *at > 0 && *at <= now)
        .unwrap_or(now)
}

/// Public biNgan.js: one monster/Yêu Vương lethal hit during eight seconds
/// keeps 30% HP. The caller invokes this only for server-owned monster damage.
pub(crate) fn save_from_monster(
    character: &Value,
    active: &mut effects::Effects,
    hp: &mut i64,
    max_hp: i64,
    map: &str,
    now: i64,
) -> bool {
    if *hp > 0
        || max_hp <= 0
        || heal_only_map(map)
        || super::super::ui_spar::active(character, now)
        || !active
            .get("hoanDuong")
            .is_some_and(|effect| effect.until > now)
    {
        return false;
    }
    active.remove("hoanDuong");
    *hp = (max_hp as f64 * 0.30).round().max(1.0) as i64;
    true
}

fn support_character(db: &PersistentDb, room: &MapRoom, sid: &str) -> Option<Value> {
    let player = room.players.get(sid)?;
    arena::fighter_character(room, sid).or_else(|| db.characters.get(&player.account_id).cloned())
}

fn healing_recipients(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    sid: &str,
    now: i64,
) -> HashMap<String, f64> {
    let Some(source) = room.players.get(sid) else {
        return HashMap::new();
    };
    let Some(source_ch) = support_character(db, room, sid) else {
        return HashMap::new();
    };
    room.players
        .iter()
        .filter_map(|(target_sid, target)| {
            let target_ch = support_character(db, room, target_sid)?;
            if !pvp::valid_player(state, room, target, &target_ch)
                || (room.map_id == arena::MAP && target_sid != sid)
                || !crate::ws::guild_events::event_can_support(
                    state,
                    db,
                    room,
                    source.account_id,
                    target.account_id,
                    now,
                )
                .unwrap_or_else(|| pvp::can_support(&source_ch, &target_ch))
            {
                return None;
            }
            Some((
                target_sid.clone(),
                target_ch["stats"]["healPct"].as_f64().unwrap_or(0.0),
            ))
        })
        .collect()
}

fn sync_players(state: &AppState, db: &mut PersistentDb, room: &MapRoom, now: i64) {
    if room.map_id == arena::MAP {
        return;
    }
    for player in room.players.values() {
        let Some(character) = db.characters.get_mut(&player.account_id) else {
            continue;
        };
        if !pvp::valid_player(state, room, player, character) {
            continue;
        }
        character["hp"] = json!(player.hp);
        character["effects"] = json!(effects::serialize(&player.effects, now)
            .as_object()
            .map(|effects| effects.values().cloned().collect::<Vec<_>>())
            .unwrap_or_default());
    }
}

/// Consume one server-measured direct hit. If every eligible living ally is
/// full, return a damage leaf for that hit's enemy; callers never feed the
/// leaf back through borrowing, DOT, or proc dispatch.
pub(crate) fn borrow_life(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    def: &Value,
    direct_damage: i64,
    now: i64,
) -> anyhow::Result<i64> {
    let Some(source_ch) = support_character(db, room, sid) else {
        return Ok(0);
    };
    let amount = super::super::shared_drain::bi_ngan_amount(&source_ch, def, direct_damage, false);
    if amount <= 0 {
        return Ok(0);
    }
    let Some(source) = room.players.get(sid).filter(|source| {
        source.hp > 0 && source.dead_at == 0 && pvp::valid_player(state, room, source, &source_ch)
    }) else {
        return Ok(0);
    };
    let (x, y, source_account) = (source.x, source.y, source.account_id);
    let heal_out = source_ch["stats"]["healOut"].as_f64().unwrap_or(0.0)
        + effects::modifier(state, &source.effects, "healOut", now);
    let healing = healing_recipients(state, db, room, sid, now);
    let target_sid = room
        .players
        .iter()
        .filter(|(id, player)| {
            healing.contains_key(*id)
                && player.hp > 0
                && player.dead_at == 0
                && player.hp < player.max_hp
                && (player.x - x).hypot(player.y - y) <= 6.0
        })
        .min_by(|(a_id, a), (b_id, b)| {
            (a.hp as f64 / a.max_hp.max(1) as f64)
                .total_cmp(&(b.hp as f64 / b.max_hp.max(1) as f64))
                .then_with(|| a_id.cmp(b_id))
        })
        .map(|(id, _)| id.clone());
    let Some(target_sid) = target_sid else {
        return Ok(amount);
    };
    let player = room.players.get_mut(&target_sid).unwrap();
    let before = player.hp;
    let multiplier = effects::direct_heal_passive_multiplier(
        effects::sinh_sinh_level(&source_ch),
        before,
        player.max_hp,
    );
    let received = (1.0
        + healing.get(&target_sid).copied().unwrap_or(0.0)
        + effects::modifier(state, &player.effects, "healPct", now))
    .max(0.0);
    let healed = ((amount as f64) * (1.0 + heal_out).max(0.0) * multiplier * received)
        .round()
        .max(0.0) as i64;
    player.hp = player.hp.saturating_add(healed).min(player.max_hp);
    let healed = player.hp.saturating_sub(before);
    if healed > 0 {
        send_room_msg(
            &player.tx,
            "me",
            json!({"hp":player.hp,"mp":player.mp,"now":now}),
        );
        let patch = serialize_player_entity(player);
        let target_account = player.account_id;
        broadcast_room_packet(room, &json!({"_op":"patch","players":{&target_sid:patch}}));
        broadcast_room_packet(
            room,
            &json!({"_op":"msg","type":"fx","data":[
            {"k":"heal","from":sid,"to":target_sid,"amount":healed,"by":"muonMenh"}]}),
        );
        super::super::vault::record_heal(
            db,
            &room.map_id,
            crate::ws::room_garden_instance(room).unwrap_or(""),
            source_account,
            target_account,
            healed,
            now,
        )?;
        sync_players(state, db, room, now);
    }
    Ok(0)
}

pub(crate) fn hoan_duong(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    def: &Value,
    now: i64,
) -> anyhow::Result<()> {
    let Some(source) = room
        .players
        .get(sid)
        .filter(|source| source.hp > 0 && source.dead_at == 0)
    else {
        return Ok(());
    };
    let Some(source_ch) = support_character(db, room, sid) else {
        return Ok(());
    };
    if source.sect != "biNgan" || !pvp::valid_player(state, room, source, &source_ch) {
        return Ok(());
    }
    let (x, y) = (source.x, source.y);
    let recipients = healing_recipients(state, db, room, sid, now);
    let range = def["shape"]["radius"].as_f64().unwrap_or(6.0).max(0.0);
    let restricted = heal_only_map(&room.map_id) || super::super::ui_spar::active(&source_ch, now);
    let mut patches = serde_json::Map::new();
    let mut fx = Vec::new();
    for (target_sid, player) in &mut room.players {
        if !recipients.contains_key(target_sid) || (player.x - x).hypot(player.y - y) > range {
            continue;
        }
        let target_ch = db
            .characters
            .get(&player.account_id)
            .cloned()
            .unwrap_or(Value::Null);
        let before = player.hp;
        let dead = player.hp <= 0 || player.dead_at > 0;
        if restricted {
            if dead {
                continue;
            }
            player.hp = player
                .hp
                .saturating_add((player.max_hp as f64 * 0.25).round() as i64)
                .min(player.max_hp);
        } else {
            if dead {
                if player.dead_at <= 0
                    || now < player.dead_at
                    || now.saturating_sub(player.dead_at) >= crate::ws::PLAYER_RESPAWN_MS
                    || target_ch["svDeath"]["kind"] != "monster"
                    || target_ch["svDeath"]["at"].as_i64() != Some(player.dead_at)
                    || target_ch["svDeath"]["map"] != target_ch["map"]
                    || target_ch["svDeath"]["instance"] != target_ch["instance"]
                    || room.map_id == "tranYeuThap"
                    || super::super::vault::suppress_revive(&target_ch, now)
                    || super::super::soul::held(&target_ch, now)
                    || super::super::ui_spar::active(&target_ch, now)
                {
                    continue;
                }
                player.hp = (player.max_hp as f64 * 0.35).round().max(1.0) as i64;
                player.dead_at = 0;
                player.action.clear();
                player.target_id = None;
                player.auto_combat = false;
                player.meditate = false;
                if let Some(character) = db.characters.get_mut(&player.account_id) {
                    character["svDeath"] = Value::Null;
                }
                send_room_msg(
                    &player.tx,
                    "correct",
                    json!({"x":player.x,"y":player.y,"teleport":true}),
                );
            }
            // `to:target` preserves the public fixed eight-second window;
            // ordinary friendly buff duration level scaling does not apply.
            effects::apply(
                state,
                &mut player.effects,
                &json!({"id":"hoanDuong","to":"target","durationMs":8000}),
                1,
                player.max_hp,
                now,
            );
        }
        let healed = player.hp.saturating_sub(before).max(0);
        if healed > 0 {
            fx.push(json!({"k":"heal","to":target_sid,"amount":healed,"by":"hoanDuong"}));
        }
        send_room_msg(
            &player.tx,
            "me",
            json!({"hp":player.hp,"mp":player.mp,"effects":
            effects::serialize(&player.effects,now).as_object().map(|e|e.values().cloned().collect::<Vec<_>>()).unwrap_or_default(),"now":now}),
        );
        patches.insert(target_sid.clone(), serialize_player_entity(player));
    }
    sync_players(state, db, room, now);
    if !patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    }
    if !fx.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"msg","type":"fx","data":fx}));
    }
    Ok(())
}

#[cfg(test)]
#[path = "combat_bi_ngan_tests.rs"]
mod tests;

/// Any actual enemy death in a live owned altar waters it once and heals
/// allies in the new radius. Call only on the living-to-dead transition.
pub(crate) fn enemy_fell(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    x: f64,
    y: f64,
    player_victim: Option<&str>,
    now: i64,
) -> anyhow::Result<()> {
    let candidates: Vec<_> = room
        .skill_pulses
        .iter()
        .filter_map(|pulse| {
            let definition = pulse.definition.as_ref()?;
            if !definition["_altarState"].is_object() {
                return None;
            }
            let id = super::zones::pulse_id(pulse)?;
            let zone = room.zones.get(id)?;
            let owner = room.players.get(&pulse.session_id)?;
            let character = support_character(db, room, &pulse.session_id)?;
            let level = character["skills"]["bn_vanHon"].as_i64().unwrap_or(0);
            if owner.hp <= 0
                || owner.dead_at != 0
                || owner.sect != "biNgan"
                || level <= 0
                || !pvp::valid_player(state, room, owner, &character)
                || zone["ends"].as_i64().unwrap_or(0) <= now
                || (x - zone["x"].as_f64()?).hypot(y - zone["y"].as_f64()?) > zone["r"].as_f64()?
            {
                return None;
            }
            if let Some(victim_sid) = player_victim {
                if victim_sid == pulse.session_id {
                    return None;
                }
                let victim = room.players.get(victim_sid)?;
                let victim_ch = support_character(db, room, victim_sid)?;
                if room.map_id != arena::MAP
                    && crate::ws::guild_events::event_can_support(
                        state,
                        db,
                        room,
                        owner.account_id,
                        victim.account_id,
                        now,
                    )
                    .unwrap_or_else(|| pvp::can_support(&character, &victim_ch))
                {
                    return None;
                }
            }
            Some((pulse.session_id.clone(), id.to_owned(), level, character))
        })
        .collect();
    for (sid, id, level, character) in candidates {
        super::zones::water_altar_on_kill(room, &sid, now);
        let Some(zone) = room.zones.get(&id) else {
            continue;
        };
        let definition = json!({"heal":0.015+0.0005*level as f64,"shape":{"radius":zone["r"]},
            "_zonePulse":id,"_zoneX":zone["x"],"_zoneY":zone["y"]});
        let healing = healing_recipients(state, db, room, &sid, now);
        let heal_out = character["stats"]["healOut"].as_f64().unwrap_or(0.0)
            + effects::modifier(state, &room.players[&sid].effects, "healOut", now);
        let source_account = room.players[&sid].account_id;
        let before: Vec<_> = room
            .players
            .values()
            .map(|player| (player.account_id, player.hp))
            .collect();
        super::apply_support_skill(
            state,
            room,
            &sid,
            &definition,
            1,
            heal_out,
            0,
            &healing,
            now,
        );
        for (target, hp) in before {
            if let Some(player) = room
                .players
                .values()
                .find(|player| player.account_id == target)
            {
                super::super::vault::record_heal(
                    db,
                    &room.map_id,
                    crate::ws::room_garden_instance(room).unwrap_or(""),
                    source_account,
                    target,
                    player.hp.saturating_sub(hp),
                    now,
                )?;
            }
        }
    }
    sync_players(state, db, room, now);
    Ok(())
}
