//! Authoritative player combat. Eligibility follows public pk-hr0HeOj6.js;
//! damage uses the public activityDrops/core formulas and catalogued skills.
use super::combat::{self, SkillPulse};
use super::combat_effects::{self as effects, DotSource};
use crate::state::{AppState, MapRoom, PlayerRoomEntity};
use crate::ws::{
    broadcast_room_packet, character_matches_room, record_quest_event, reject_action,
    send_room_msg, serialize_player_entity,
};
use chrono::Utc;
use rand::Rng;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

fn number(value: &Value, key: &str) -> f64 {
    value[key].as_f64().filter(|n| n.is_finite()).unwrap_or(0.0)
}

fn level(ch: &Value) -> i64 {
    (ch["realm"].as_i64().unwrap_or(0) * 9 + ch["layer"].as_i64().unwrap_or(1) - 1).max(0)
}

fn relation_id<'a>(ch: &'a Value, key: &str) -> &'a str {
    ch[key]
        .as_str()
        .or_else(|| ch[key]["id"].as_str())
        .unwrap_or("")
}

pub(crate) fn protected_map(state: &AppState, room: &MapRoom) -> bool {
    if room.map_id == "tongMonDia" {
        return true;
    }
    if room.map_id == super::arena::MAP
        || super::guild_contest::is_contest_map(&room.map_id)
        || super::social_economy::guild_siege::is_map(&room.map_id)
        || super::war::is_map(&room.map_id)
    {
        return false;
    }
    let Some(map) = state.maps.get(&room.map_id) else {
        return true;
    };
    map["peace"].as_bool().unwrap_or(false)
        || map["safe"].as_bool().unwrap_or(false)
        || room.map_id.starts_with("giaVien")
}

/// No client-provided defend/war/vuc flags enter this decision. Activities
/// can grant those contexts only after their server owns the encounter.
pub(crate) fn can_attack(
    attacker: &Value,
    target: &Value,
    defend: bool,
    war: bool,
    vuc: bool,
) -> bool {
    if attacker["name"] == target["name"] || level(attacker) < 9 || level(target) < 9 {
        return false;
    }
    let party = relation_id(attacker, "party");
    let partner = attacker["partner"]
        .as_str()
        .or_else(|| attacker["partner"]["name"].as_str())
        .unwrap_or("");
    if (!party.is_empty() && party == relation_id(target, "party"))
        || (!partner.is_empty() && target["name"].as_str() == Some(partner))
    {
        return false;
    }
    if defend || war {
        return true;
    }
    let guild = relation_id(attacker, "guild");
    let different_guild = guild.is_empty() || guild != relation_id(target, "guild");
    if vuc {
        return different_guild;
    }
    match attacker["pk"]["mode"].as_str().unwrap_or("peace") {
        "justice" => target["pkColor"].as_i64().unwrap_or(0) > 0,
        "party" => true,
        "guild" => different_guild,
        _ => false,
    }
}

pub(crate) fn can_support(source: &Value, target: &Value) -> bool {
    !can_attack(source, target, false, false, false)
        && !can_attack(target, source, false, false, false)
}

pub(crate) fn valid_player(
    state: &AppState,
    room: &MapRoom,
    p: &PlayerRoomEntity,
    ch: &Value,
) -> bool {
    if p.account_id == 0 {
        return super::arena::fighter_character(room, &p.session_id).is_some();
    }
    character_matches_room(ch, room)
        && !state
            .active_sessions
            .get(&p.account_id)
            .is_some_and(|sid| sid.value() != &p.session_id)
}

fn offensive(def: &Value) -> bool {
    number(def, "power") > 0.0
        || def["zone"].is_object()
        || def["summon"].is_object()
        || def["raise"].is_object()
        || def["meteors"].is_object()
        || def["effects"]
            .as_array()
            .is_some_and(|a| a.iter().any(|s| s["to"] == "target"))
}

#[allow(clippy::too_many_arguments)]
fn admitted_pair(
    state: &AppState,
    db: &crate::state::PersistentDb,
    room: &MapRoom,
    source_sid: &str,
    source_ch: &Value,
    target_sid: &str,
    target_ch: &Value,
    pvp_enabled: bool,
    now: i64,
) -> bool {
    let (Some(source), Some(target)) = (room.players.get(source_sid), room.players.get(target_sid))
    else {
        return false;
    };
    let admission = super::arena::can_attack(room, source_sid, target_sid, now).or_else(|| {
        crate::ws::guild_events::event_player_attack(
            state,
            db,
            room,
            source.account_id,
            target.account_id,
            now,
        )
    });
    (!protected_map(state, room)
        || super::ui_spar::can_attack(db, room, source.account_id, target.account_id, now)
            == Some(true))
        && admission
            .unwrap_or_else(|| pvp_enabled && can_attack(source_ch, target_ch, false, false, false))
}

/// Pets may follow the owner's explicit player target. The autonomous target
/// fallback remains monster-only in the companion lifecycle.
pub(crate) fn companion_targets(
    state: &AppState,
    db: &crate::state::PersistentDb,
    room: &MapRoom,
    pvp_enabled: bool,
    now: i64,
) -> HashMap<String, (String, f64, f64, f64)> {
    room.players
        .iter()
        .filter_map(|(sid, source)| {
            if source.account_id == 0 || source.hp <= 0 || source.dead_at != 0 {
                return None;
            }
            let target_sid = source.target_id.as_ref().filter(|id| *id != sid)?;
            let target = room.players.get(target_sid)?;
            let source_ch = super::arena::fighter_character(room, sid)
                .or_else(|| db.characters.get(&source.account_id).cloned())?;
            let target_ch = super::arena::fighter_character(room, target_sid)
                .or_else(|| db.characters.get(&target.account_id).cloned())?;
            if target.hp <= 0
                || target.dead_at != 0
                || !valid_player(state, room, source, &source_ch)
                || !valid_player(state, room, target, &target_ch)
                || (target.x - source.x).hypot(target.y - source.y) > 12.0
                || !admitted_pair(
                    state,
                    db,
                    room,
                    sid,
                    &source_ch,
                    target_sid,
                    &target_ch,
                    pvp_enabled,
                    now,
                )
            {
                return None;
            }
            Some((
                sid.clone(),
                (
                    format!("pvp:{target_sid}"),
                    target.x,
                    target.y,
                    target.hp as f64 / target.max_hp.max(1) as f64,
                ),
            ))
        })
        .collect()
}

pub async fn execute_pvp_skill(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    requested_skill: &str,
    target_arg: Option<String>,
) -> bool {
    let now = Utc::now().timestamp_millis();
    let pvp_enabled = state.config.read().await.combat.pvp_enabled;
    let mut room = room_arc.write().await;
    let Some(p) = room.players.get(sid).filter(|p| p.account_id == account_id) else {
        return true;
    };
    if target_arg
        .as_ref()
        .or(p.target_id.as_ref())
        .is_none_or(|target| !room.players.contains_key(target))
    {
        return false;
    }
    match crate::ws::commit_room_change(state, &mut room, |db, pending| {
        let pending_tx = pending.players[sid].tx.clone();
        let handled = execute_pvp_skill_in_db(
            state,
            pending,
            db,
            pvp_enabled,
            sid,
            account_id,
            &pending_tx,
            requested_skill,
            target_arg,
            now,
        );
        super::ui_spar::checkpoint_room(state, db, pending, now)?;
        super::arena::checkpoint_in_db(db, pending, now);
        Ok(handled)
    })
    .await
    {
        Ok(handled) => handled,
        Err(error) => {
            tracing::error!(%error, account_id, "Could not commit PvP skill");
            reject_action(tx, "Không thể lưu chiến đấu. Vui lòng thử lại.");
            true
        }
    }
}

#[allow(clippy::too_many_arguments)]
pub(super) fn execute_pvp_skill_in_db(
    state: &AppState,
    mut room: &mut MapRoom,
    db: &mut crate::state::PersistentDb,
    pvp_enabled: bool,
    sid: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    requested_skill: &str,
    target_arg: Option<String>,
    now: i64,
) -> bool {
    super::partner_combat::refresh_pair_effects(state, db, room, now);
    let Some(p) = room.players.get(sid).filter(|p| p.account_id == account_id) else {
        return true;
    };
    let target_id = target_arg.or_else(|| p.target_id.clone());
    let Some(target_id) = target_id.filter(|id| room.players.contains_key(id)) else {
        return false;
    };
    let basic = state.find_basic_skill_for_sect(&p.sect);
    let skill_id = if requested_skill.is_empty() {
        basic.as_str()
    } else {
        requested_skill
    };
    let Some(base_def) = state.skills_catalog.get(skill_id) else {
        reject_action(tx, "Võ công không tồn tại.");
        return true;
    };
    let source_character_for_skill = match super::arena::fighter_character(&room, sid) {
        Some(character) => character,
        None => {
            let Some(character) = db.characters.get(&account_id) else {
                return true;
            };
            character.clone()
        }
    };
    let resolved_definition = super::skill_pipeline::resolve_for_character(
        base_def,
        &source_character_for_skill,
        p.effects
            .get("maThan")
            .is_some_and(|effect| effect.until > now),
    );
    let def = &resolved_definition;
    // Healing and self effects retain the shared support-skill path.
    if !offensive(def) {
        return false;
    }
    let is_basic = def["basic"].is_object();
    if p.hp <= 0
        || p.dead_at != 0
        || (protected_map(state, &room)
            && room.players.get(&target_id).is_none_or(|target| {
                super::ui_spar::can_attack(db, room, account_id, target.account_id, now)
                    != Some(true)
            }))
        || effects::flag(state, &p.effects, "stun", now)
        || (!is_basic
            && (def["type"] == "passive" || effects::flag(state, &p.effects, "silence", now)))
    {
        return true;
    }
    let (px, py) = (p.x, p.y);
    let Some(target) = room
        .players
        .get(&target_id)
        .filter(|p| p.hp > 0 && p.dead_at == 0)
    else {
        return true;
    };
    let (cx, cy, target_account) = (target.x, target.y, target.account_id);
    let range = number(def, "range").clamp(0.0, 20.0);
    if def["needTarget"].as_bool().unwrap_or(true) && (cx - px).hypot(cy - py) > range + 0.35 {
        return true;
    }
    let Some(target_ch) = super::arena::fighter_character(&room, &target_id)
        .or_else(|| db.characters.get(&target_account).cloned())
    else {
        return true;
    };
    let Some(source_ch) = super::arena::fighter_character(&room, sid)
        .or_else(|| db.characters.get(&account_id).cloned())
    else {
        return true;
    };
    let admission = super::arena::can_attack(&room, sid, &target_id, now).or_else(|| {
        crate::ws::guild_events::event_player_attack(
            state,
            db,
            &room,
            account_id,
            target_account,
            now,
        )
    });
    if !pvp_enabled && admission != Some(true) {
        return true;
    }
    let eligible =
        admission.unwrap_or_else(|| can_attack(&source_ch, &target_ch, false, false, false));
    if !valid_player(state, &room, &room.players[sid], &source_ch)
        || !valid_player(state, &room, &room.players[&target_id], &target_ch)
        || !eligible
    {
        reject_action(
            tx,
            "Chế độ PK hoặc bảo hộ hiện tại không cho phép công kích.",
        );
        return true;
    }
    if base_def["sect"].as_str() != source_ch["sect"].as_str()
        || (!is_basic && source_ch["skills"][skill_id].as_i64().unwrap_or(0) <= 0)
    {
        reject_action(tx, "Chưa học võ công này.");
        return true;
    }
    let skill_lv = source_ch["skills"][skill_id].as_i64().unwrap_or(1).max(1);
    let soft = if def["type"] == "ultimate" { 5 } else { 10 };
    let mp_cost = (number(def, "mp").max(0.0)
        * effects::level_factor(def, skill_lv.min(soft), 0.06, 12.0)
        * combat::mp_level_multiplier(state, level(&source_ch)))
    .round() as i64;
    let p = room.players.get_mut(sid).unwrap();
    let aspd = number(&source_ch["stats"], "aspd").max(0.1)
        * (1.0 + effects::modifier(state, &p.effects, "aspdPct", now)).max(0.1);
    let global = if is_basic {
        (650.0 / aspd.max(0.1)).round() as i64
    } else {
        250
    };
    let next = p
        .skill_cooldowns
        .get(skill_id)
        .copied()
        .unwrap_or(0)
        .max(source_ch["cooldowns"][skill_id].as_i64().unwrap_or(0));
    if now < next
        || now - p.last_attack_at < global
        || now - source_ch["lastCombatAt"].as_i64().unwrap_or(0) < global
    {
        return true;
    }
    if p.mp < mp_cost {
        reject_action(tx, "Không đủ linh lực.");
        return true;
    }
    let cooldown = ((number(def, "cooldownMs")
        * effects::cooldown_multiplier(
            number(&source_ch["stats"], "cdr"),
            effects::modifier(state, &p.effects, "cdr", now),
        ))
    .round() as i64)
        .max(global);
    let remaining_mp = p.mp - mp_cost;
    let mut skill_cooldowns = p.skill_cooldowns.clone();
    skill_cooldowns.insert(skill_id.into(), now.saturating_add(cooldown));
    let heal_out = number(&source_ch["stats"], "healOut")
        + effects::modifier(state, &p.effects, "healOut", now);
    let healing = room
        .players
        .iter()
        .filter(|(id, p)| {
            if room.map_id == super::arena::MAP {
                id.as_str() == sid
            } else {
                db.characters.get(&p.account_id).is_some_and(|target| {
                    valid_player(state, &room, p, target)
                        && crate::ws::guild_events::event_can_support(
                            state,
                            db,
                            &room,
                            account_id,
                            p.account_id,
                            now,
                        )
                        .unwrap_or_else(|| can_support(&source_ch, target))
                })
            }
        })
        .map(|(id, p)| {
            (
                id.clone(),
                db.characters
                    .get(&p.account_id)
                    .map(|ch| number(&ch["stats"], "healPct"))
                    .unwrap_or(0.0),
            )
        })
        .collect::<HashMap<_, _>>();
    if room.map_id != super::arena::MAP {
        let source = db.characters.get_mut(&account_id).unwrap();
        source["mp"] = json!(remaining_mp);
        source["cooldowns"][skill_id] = json!(now.saturating_add(cooldown));
        source["lastCombatAt"] = json!(now);
        record_quest_event(state, source, "cast");
    }
    let p = room.players.get_mut(sid).unwrap();
    p.mp = remaining_mp;
    p.last_attack_at = now;
    p.skill_cooldowns
        .insert(skill_id.into(), now.saturating_add(cooldown));
    p.target_id = Some(target_id.clone());
    p.meditate = false;
    if is_basic {
        p.combo_step = p.combo_step.wrapping_add(1);
    }
    let combo = p.combo_step;
    send_room_msg(
        tx,
        "me",
        json!({"mp":room.players[sid].mp,"cooldowns":skill_cooldowns,"now":now}),
    );
    let dir = (cy - py).atan2(cx - px);
    let finisher = combo % def["basic"]["combo"].as_u64().unwrap_or(3).max(1) as u32 == 0;
    let event = if is_basic {
        json!({"k":"atk","from":sid,"to":target_id,"sect":room.players[sid].sect,"fin":finisher})
    } else {
        json!({"k":"cast","from":sid,"skill":skill_id,"to":target_id,"x":cx,"y":cy,"dir":dir})
    };
    broadcast_room_packet(&room, &json!({"_op":"msg","type":"fx","data":[event]}));
    combat::apply_support_skill(
        state,
        &mut room,
        sid,
        def,
        skill_lv,
        heal_out,
        effects::sinh_sinh_level(&source_ch),
        &healing,
        now,
    );
    // A mixed skill can heal or buff a third player. Persist every eligible
    // recipient before publishing the buffered support packets.
    if room.map_id != super::arena::MAP {
        for player in room.players.values() {
            let Some(character) = db.characters.get_mut(&player.account_id) else {
                continue;
            };
            if !valid_player(state, room, player, character) {
                continue;
            }
            character["hp"] = json!(player.hp);
            character["mp"] = json!(player.mp);
            character["effects"] = json!(effects::serialize(&player.effects, now)
                .as_object()
                .map(|effects| effects.values().cloned().collect::<Vec<_>>())
                .unwrap_or_default());
        }
    }
    combat::schedule_skill_zone(
        &mut room, sid, account_id, skill_id, def, skill_lv, cx, cy, now, &source_ch,
    );
    let mut payload_def = def.clone();
    payload_def["_learnedSummons"] = source_ch["skills"].clone();
    combat::schedule_skill_payloads(
        &mut room,
        sid,
        account_id,
        skill_id,
        &payload_def,
        skill_lv,
        cx,
        cy,
        now,
    );
    let hits = def["hits"].as_u64().unwrap_or(1).clamp(1, 20);
    let delay = def["hitDelayMs"].as_i64().unwrap_or(160).max(80);
    for n in 1..hits {
        room.skill_pulses.push(SkillPulse {
            definition: Some((*def).clone()),
            learned_level: Some(skill_lv),
            session_id: sid.into(),
            account_id,
            skill_id: skill_id.into(),
            target: Some(format!("pvp:{target_id}")),
            center_x: cx,
            center_y: cy,
            dir,
            execute_at: now.saturating_add(delay.saturating_mul(n as i64)),
        });
    }
    apply_pvp_hits_with_policy_in_transaction(
        state,
        &mut room,
        db,
        sid,
        account_id,
        skill_id,
        def,
        skill_lv,
        cx,
        cy,
        dir,
        combo,
        Some(&target_id),
        now,
        pvp_enabled,
    );
    true
}

pub async fn execute_pvp_pulse(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    pulse: &SkillPulse,
) -> bool {
    let pvp_enabled = state.config.read().await.combat.pvp_enabled;
    let mut room = room_arc.write().await;
    match crate::ws::commit_room_change(state, &mut room, |db, pending| {
        let handled = execute_pvp_pulse_in_db(state, pending, db, pulse, pvp_enabled);
        super::ui_spar::checkpoint_room(state, db, pending, Utc::now().timestamp_millis())?;
        super::arena::checkpoint_in_db(db, pending, Utc::now().timestamp_millis());
        Ok(handled)
    })
    .await
    {
        Ok(handled) => handled,
        Err(error) => {
            tracing::error!(%error, "Could not commit queued PvP impact");
            true
        }
    }
}

pub(crate) fn execute_pvp_pulse_in_db(
    state: &AppState,
    room: &mut MapRoom,
    db: &mut crate::state::PersistentDb,
    pulse: &SkillPulse,
    pvp_enabled: bool,
) -> bool {
    execute_pvp_pulse_in_db_at(
        state,
        room,
        db,
        pulse,
        pvp_enabled,
        Utc::now().timestamp_millis(),
    )
}

fn execute_pvp_pulse_in_db_at(
    state: &AppState,
    room: &mut MapRoom,
    db: &mut crate::state::PersistentDb,
    pulse: &SkillPulse,
    pvp_enabled: bool,
    now: i64,
) -> bool {
    let Some(target) = pulse
        .target
        .as_deref()
        .and_then(|id| id.strip_prefix("pvp:"))
    else {
        return false;
    };
    let Some(base_def) = state.skills_catalog.get(&pulse.skill_id) else {
        return true;
    };
    let Some(p) = room
        .players
        .get(&pulse.session_id)
        .filter(|p| p.account_id == pulse.account_id && p.hp > 0 && p.dead_at == 0)
    else {
        return true;
    };
    if effects::flag(state, &p.effects, "stun", now) {
        return true;
    }
    let combo = p.combo_step;
    let source_character = match super::arena::fighter_character(&room, &pulse.session_id) {
        Some(character) => character,
        None => {
            let Some(character) = db.characters.get(&pulse.account_id) else {
                return true;
            };
            character.clone()
        }
    };
    let resolved_definition = pulse.definition.clone().unwrap_or_else(|| {
        super::skill_pipeline::resolve_for_character(
            base_def,
            &source_character,
            p.effects
                .get("maThan")
                .is_some_and(|effect| effect.until > now),
        )
    });
    let def = &resolved_definition;
    let skill_lv = pulse
        .learned_level
        .unwrap_or_else(|| {
            source_character["skills"][&pulse.skill_id]
                .as_i64()
                .unwrap_or(1)
        })
        .max(1);
    apply_pvp_hits_with_policy_in_transaction(
        state,
        room,
        db,
        &pulse.session_id,
        pulse.account_id,
        &pulse.skill_id,
        def,
        skill_lv,
        pulse.center_x,
        pulse.center_y,
        pulse.dir,
        combo,
        Some(target),
        now,
        pvp_enabled,
    );
    true
}

fn sect_balance(state: &AppState, sect: &str, lv: i64) -> f64 {
    let Some(rows) = state.mechanics_raw["sectBalancePvp"][sect].as_array() else {
        return 1.0;
    };
    let mut previous: Option<(f64, f64)> = None;
    for row in rows {
        let Some(x) = row[0].as_f64() else {
            continue;
        };
        let Some(y) = row[1].as_f64() else {
            continue;
        };
        if lv as f64 <= x {
            return previous
                .map(|(px, py)| py + (y - py) * (lv as f64 - px) / (x - px).max(1.0))
                .unwrap_or(y);
        }
        previous = Some((x, y));
    }
    previous.map(|(_, y)| y).unwrap_or(1.0)
}

fn root_bonus(ch: &Value) -> f64 {
    let root = &ch["root"];
    let Some(el) = root["elements"][0].as_str() else {
        return 0.0;
    };
    0.15 * (1.0 + 0.4 * root["pure"][el].as_f64().unwrap_or(20.0) / 100.0)
}

fn mark_dead(p: &mut PlayerRoomEntity, source: &str, now: i64, events: &mut Vec<Value>) {
    if p.hp > 0 || p.dead_at != 0 {
        return;
    }
    p.hp = 0;
    p.dead_at = now;
    p.action = "dead".into();
    p.meditate = false;
    p.auto_combat = false;
    p.target_id = None;
    p.effects.clear();
    events.push(json!({"k":"death","id":p.session_id}));
    send_room_msg(&p.tx, "died", json!({"mon":source,"lost":0}));
}

#[allow(clippy::too_many_arguments)]
pub async fn apply_pvp_hits(
    state: &Arc<AppState>,
    room: &mut MapRoom,
    sid: &str,
    account_id: u64,
    _skill_id: &str,
    def: &Value,
    skill_lv: i64,
    x: f64,
    y: f64,
    dir: f64,
    combo_step: u32,
    primary: Option<&str>,
    now: i64,
) -> bool {
    let pvp_enabled = state.config.read().await.combat.pvp_enabled;
    let committed = crate::ws::commit_room_change(state, room, |db, pending| {
        let hit = apply_pvp_hits_with_policy_in_transaction(
            state,
            pending,
            db,
            sid,
            account_id,
            _skill_id,
            def,
            skill_lv,
            x,
            y,
            dir,
            combo_step,
            primary,
            now,
            pvp_enabled,
        );
        super::ui_spar::checkpoint_room(state, db, pending, now)?;
        super::arena::checkpoint_in_db(db, pending, now);
        Ok(hit)
    })
    .await;
    match committed {
        Ok(hit) => hit,
        Err(error) => {
            tracing::error!(%error, account_id, "Could not commit PvP hit");
            false
        }
    }
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn apply_pvp_hits_in_transaction(
    state: &AppState,
    room: &mut MapRoom,
    db: &mut crate::state::PersistentDb,
    sid: &str,
    account_id: u64,
    _skill_id: &str,
    def: &Value,
    skill_lv: i64,
    x: f64,
    y: f64,
    dir: f64,
    combo_step: u32,
    primary: Option<&str>,
    now: i64,
) -> bool {
    apply_pvp_hits_with_policy_in_transaction(
        state, room, db, sid, account_id, _skill_id, def, skill_lv, x, y, dir, combo_step, primary,
        now, true,
    )
}

/// Ordinary PvP needs the configured switch for every individual AoE victim;
/// an event admission grants only its own target pair, never the whole map.
#[allow(clippy::too_many_arguments)]
pub(crate) fn apply_pvp_hits_with_policy_in_transaction(
    state: &AppState,
    room: &mut MapRoom,
    db: &mut crate::state::PersistentDb,
    sid: &str,
    account_id: u64,
    _skill_id: &str,
    def: &Value,
    skill_lv: i64,
    x: f64,
    y: f64,
    dir: f64,
    combo_step: u32,
    primary: Option<&str>,
    now: i64,
    pvp_enabled: bool,
) -> bool {
    super::partner_combat::refresh_pair_effects(state, db, room, now);
    let protected = protected_map(state, room);
    let source_spar = db
        .characters
        .get(&account_id)
        .is_some_and(|ch| super::ui_spar::active(ch, now));
    if (protected && !source_spar) || !offensive(def) {
        return false;
    }
    let Some(source) = room
        .players
        .get(sid)
        .filter(|p| p.account_id == account_id && p.hp > 0 && p.dead_at == 0)
    else {
        return false;
    };
    let source_ch = super::arena::fighter_character(room, sid)
        .or_else(|| db.characters.get(&account_id).cloned());
    let Some(source_ch) = source_ch else {
        return false;
    };
    if !valid_player(state, room, source, &source_ch) {
        return false;
    }
    let (px, py, source_name, source_sect) =
        (source.x, source.y, source.name.clone(), source.sect.clone());
    let source_effects = source.effects.clone();
    let buff = |key: &str| effects::modifier(state, &source_effects, key, now);
    let stat = |key: &str| number(&source_ch["stats"], key) + buff(key);
    let patk = number(&source_ch["stats"], "patk") * (1.0 + buff("patkPct")).max(0.0);
    let matk = number(&source_ch["stats"], "matk") * (1.0 + buff("matkPct")).max(0.0);
    let magical = state
        .sects_catalog
        .get(&source_sect)
        .is_some_and(|s| s["dmgType"] == "mag");
    let attack = if magical {
        matk.max(0.85 * patk)
    } else {
        patk.max(0.85 * matk)
    };
    let element = def["variant"]
        .as_str()
        .or_else(|| def["element"].as_str())
        .or_else(|| {
            state
                .sects_catalog
                .get(&source_sect)
                .and_then(|s| s["element"].as_str())
        })
        .unwrap_or("kim");
    let is_basic = def["basic"].is_object();
    let shape = def["shape"]["kind"].as_str().unwrap_or("single");
    let finisher = combo_step % def["basic"]["combo"].as_u64().unwrap_or(3).max(1) as u32 == 0;
    let scale = effects::level_factor(
        def,
        skill_lv,
        if def["type"] == "ultimate" {
            0.2
        } else if is_basic {
            0.06
        } else {
            0.12
        },
        12.0,
    );
    let power = number(def, "power")
        * def["_petDivinePvpScale"]
            .as_f64()
            .filter(|n| n.is_finite())
            .unwrap_or(1.)
            .clamp(0., 1.)
        * scale
        * if is_basic && finisher {
            def["basic"]["finisher"].as_f64().unwrap_or(1.0)
        } else {
            1.0
        };
    let skill_pen = if is_basic {
        number(&def["basic"], "pen") * effects::level_factor(def, skill_lv, 0.2, 12.0)
    } else {
        0.0
    };
    let source_level = level(&source_ch);
    let mut eligible_targets = {
        room.players
            .iter()
            .filter_map(|(id, p)| {
                let ch = super::arena::fighter_character(room, id)
                    .or_else(|| db.characters.get(&p.account_id).cloned())?;
                if id == sid
                    || p.hp <= 0
                    || p.dead_at != 0
                    || !valid_player(state, room, p, &ch)
                    || !admitted_pair(state, db, room, sid, &source_ch, id, &ch, pvp_enabled, now)
                {
                    return None;
                }
                Some((id.clone(), ch))
            })
            .collect::<Vec<_>>()
    };
    eligible_targets.sort_by(|a, b| a.0.cmp(&b.0));
    let pet_eligible = if def["_companion"] == true {
        eligible_targets
            .iter()
            .map(|(id, _)| {
                let target = &room.players[id];
                (format!("pvp:{id}"), target.x, target.y)
            })
            .collect::<Vec<_>>()
    } else {
        Vec::new()
    };
    let targets = eligible_targets
        .into_iter()
        .filter(|(id, _)| {
            let p = &room.players[id];
            let inside = if is_basic || shape == "single" {
                primary == Some(id.as_str())
                    && (p.x - px).hypot(p.y - py) <= number(def, "range") + 0.35
            } else if matches!(shape, "circle" | "line" | "cone" | "ring") {
                let (cx, cy) = if shape == "circle" && def["shape"]["at"] != "self" {
                    (x, y)
                } else {
                    (px, py)
                };
                combat::shape_contains(&def["shape"], cx, cy, dir, p.x, p.y, 0.35)
            } else {
                false
            };
            inside
        })
        .collect::<Vec<_>>();
    let war_multipliers: HashMap<_, _> = targets
        .iter()
        .map(|(id, _)| {
            (
                id.clone(),
                super::war::damage_multiplier(
                    db,
                    room,
                    account_id,
                    room.players[id].account_id,
                    now,
                ),
            )
        })
        .collect();
    let mut events = Vec::new();
    let mut total_lost = 0i64;
    let mut reflected = 0i64;
    let mut reflection_sources = Vec::new();
    let mut reflection_killer = None;
    let mut applied_player_hits = Vec::new();
    let mut borrowed_hits = Vec::new();
    let mut changed = Vec::new();
    let mut pet_primary_landed = false;
    let mut actual_pet_drained = 0;
    // Own the caster while borrowing each defender so both sides' Jade
    // effects can change in the same combat transaction. A single mutable
    // character snapshot also keeps proc cooldowns shared across AoE hits.
    let mut source_player = room.players.remove(sid).unwrap();
    let mut source_jade_character = source_ch.clone();
    for (id, mut ch) in targets {
        let Some(p) = room.players.get_mut(&id) else {
            continue;
        };
        let before_hit = p.hp;
        let target_stat =
            |key: &str| number(&ch["stats"], key) + effects::modifier(state, &p.effects, key, now);
        let (dodged, critical, variance) = {
            let mut rng = rand::thread_rng();
            (
                rng.gen_bool(effects::dodge_chance(target_stat("dodge"), stat("hit"))),
                rng.gen_bool(effects::critical_chance(
                    stat("crit"),
                    target_stat("critRes"),
                )),
                rng.gen_range(0.92..1.08),
            )
        };
        if dodged {
            events.push(json!({"k":"hit","from":sid,"to":id,"dmg":0,"dodged":true,"dodge":true,"crit":false}));
            continue;
        }
        if primary == Some(id.as_str()) {
            pet_primary_landed = true;
        }
        let target_element = state
            .sects_catalog
            .get(&p.sect)
            .and_then(|s| s["element"].as_str())
            .unwrap_or("kim");
        let relation = combat::element_counter_relation(element, target_element);
        let element_mult = if relation > 0 {
            (1.25 + stat("elemAtk") - target_stat("elemRes")).max(1.0)
        } else if relation < 0 {
            0.8
        } else {
            1.0
        };
        let defense_key = if magical { "res" } else { "def" };
        let target_defense = number(&ch["stats"], defense_key)
            * (1.0
                + effects::modifier(
                    state,
                    &p.effects,
                    if magical { "resPct" } else { "defPct" },
                    now,
                ))
            .max(0.0);
        let defense = target_defense * (1.0 - skill_pen.clamp(0.0, 1.0));
        let crit_mult = if critical {
            effects::critical_multiplier(stat("critDmg"), target_stat("critDmgRes"))
        } else {
            1.0
        };
        let pvp = (1.0 + stat("pvpDmgPct")).max(0.0)
            * (1.0 + target_stat("pvpTakenPct")).max(0.1)
            * war_multipliers.get(&id).copied().unwrap_or(1.0);
        let balance = sect_balance(state, &source_sect, source_level)
            / sect_balance(state, &p.sect, level(&ch)).max(0.01);
        let sect_resist = if p.sect == "tinhLien"
            && combat::element_counter_relation(element, target_element) > 0
        {
            0.7
        } else {
            1.0
        };
        let damage = if power > 0.0 {
            (attack
                * power
                * effects::defense_multiplier(defense, source_level, stat("pen"))
                * element_mult
                * (1.0 + root_bonus(&source_ch))
                * (1.0 + stat("dmgPct")).max(0.1)
                * crit_mult
                * pvp
                * balance
                * sect_resist
                * variance)
                .round()
                .max(1.0) as i64
        } else {
            0
        };
        let eff_res = target_stat("effRes");
        let reflect = target_stat("reflect");
        let residual = effects::absorb_with_base(
            state,
            &mut p.effects,
            damage,
            number(&ch["stats"], "dmgTakenPct"),
            now,
        );
        let lost = residual.min(p.hp).max(0);
        let before_hp = p.hp;
        p.hp = (p.hp - residual).max(0);
        if super::ui_spar::note_hit(db, account_id, p.account_id, before_hp, p.hp, now)
            .unwrap_or_else(|error| {
                tracing::warn!(%error, "Cannot record sparring hit");
                super::ui_spar::active(&ch, now)
            })
        {
            p.hp = p.hp.max(1);
        }
        p.meditate = false;
        if lost > 0 {
            if !super::ui_spar::active(&ch, now) {
                super::soul::player_damage(db, p);
            }
            if room.map_id != super::arena::MAP {
                if let Some(character) = db.characters.get_mut(&p.account_id) {
                    character["lastHurtAt"] = json!(now);
                }
            }
        }
        total_lost = total_lost.saturating_add(lost);
        if lost > 0 {
            applied_player_hits.push((account_id, p.account_id, lost));
        }
        let mut target_reflected = effects::reflected_damage(lost, reflect, false);
        let mut pet_root_changed = false;
        if p.hp > 0 && (!is_basic || finisher) {
            for spec in def["effects"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|s| s["to"] == "target")
            {
                let spec = effects::scale_debuff_spec(state, spec, stat("effHit"), eff_res);
                if rand::thread_rng()
                    .gen_bool(spec["chance"].as_f64().unwrap_or(1.0).clamp(0.0, 1.0))
                {
                    let applied = effects::apply_from(
                        state,
                        &mut p.effects,
                        &spec,
                        skill_lv,
                        p.max_hp,
                        now,
                        Some(DotSource {
                            account_id,
                            name: source_name.clone(),
                            attack,
                            dot_pct: stat("dotPct"),
                            power: 0.0,
                            stacks: 0,
                        }),
                    );
                    if applied && spec["id"] == "stun" {
                        pet_root_changed |= super::ui_actions::divine_pet_player_landed(
                            state,
                            def,
                            &mut p.effects,
                            &mut ch,
                            now,
                        );
                    }
                }
            }
        }
        events.push(json!({"k":"hit","from":sid,"to":id,"dmg":residual,"absorbed":damage.saturating_sub(residual).max(0),
            "crit":critical,"el":combat::normalize_base_element(element),"elem":element}));
        let before_jade = ch["jadeProc"].clone();
        if damage > 0 {
            // Hurt procs protect subsequent damage; a defender killed by the
            // direct hit cannot gain protection or return to life.
            combat::jade::apply_hurt_procs(
                state,
                &mut ch,
                p,
                &mut source_player.effects,
                stat("effRes"),
                now,
            );
            let proc = combat::jade::apply_hit_procs(
                state,
                &mut source_jade_character,
                &mut source_player,
                &mut p.effects,
                combat::jade::HitContext {
                    critical,
                    attack,
                    bonus_multiplier: effects::defense_multiplier(
                        target_defense,
                        source_level,
                        stat("pen"),
                    ) * element_mult
                        * (1.0 + root_bonus(&source_ch))
                        * (1.0 + stat("dmgPct")).max(0.1)
                        * pvp
                        * balance
                        * sect_resist,
                    dot_pct: stat("dotPct"),
                    eff_hit: stat("effHit"),
                    target_eff_res: eff_res,
                    now,
                },
            );
            if proc.healed > 0 {
                events.push(json!({"k":"heal","to":sid,"amount":proc.healed,"by":"jade"}));
            }
            // Lien Kich is a leaf hit: no second skill/critical multiplier,
            // proc dispatch or damage-taken pass. Its actual lost HP enters
            // the ordinary drain, reflection and PvP death bookkeeping.
            if proc.bonus_damage > 0 && p.hp > 0 {
                let residual = effects::absorb_with_base(
                    state,
                    &mut p.effects,
                    proc.bonus_damage,
                    number(&ch["stats"], "dmgTakenPct"),
                    now,
                );
                let lost = residual.min(p.hp).max(0);
                let before_hp = p.hp;
                p.hp = p.hp.saturating_sub(lost);
                if super::ui_spar::note_hit(db, account_id, p.account_id, before_hp, p.hp, now)
                    .unwrap_or_else(|error| {
                        tracing::warn!(%error, "Cannot record sparring bonus hit");
                        super::ui_spar::active(&ch, now)
                    })
                {
                    p.hp = p.hp.max(1);
                }
                if lost > 0 {
                    if !super::ui_spar::active(&ch, now) {
                        super::soul::player_damage(db, p);
                    }
                    if room.map_id != super::arena::MAP {
                        if let Some(character) = db.characters.get_mut(&p.account_id) {
                            character["lastHurtAt"] = json!(now);
                        }
                    }
                }
                total_lost = total_lost.saturating_add(lost);
                if lost > 0 {
                    applied_player_hits.push((account_id, p.account_id, lost));
                }
                target_reflected = target_reflected
                    .saturating_add(effects::reflected_damage(lost, reflect, false));
                events.push(json!({"k":"hit","from":sid,"to":id,"dmg":lost,
                    "absorbed":proc.bonus_damage.saturating_sub(residual).max(0),
                    "crit":false,"by":"jade","proc":"lienKich",
                    "el":combat::normalize_base_element(element),"elem":element}));
            }
        }
        borrowed_hits.push((id.clone(), before_hit.saturating_sub(p.hp).max(0)));
        if !super::ui_spar::active(&ch, now) {
            mark_dead(p, &source_name, now, &mut events);
            if p.dead_at == now {
                combat::bi_ngan::record_death(db, p, "player", now);
            }
        }
        let target_account = p.account_id;
        if target_reflected > 0 {
            reflected = reflected.saturating_add(target_reflected);
            reflection_sources.push((target_account, target_reflected));
        }
        if ch["jadeProc"] != before_jade || pet_root_changed {
            let character = if room.map_id == super::arena::MAP {
                super::arena::fighter_character_mut(room, &id)
            } else {
                db.characters.get_mut(&target_account)
            };
            if let Some(character) = character {
                character["jadeProc"] = ch["jadeProc"].clone();
                if pet_root_changed {
                    character["svPetDivineRootUntil"] = ch["svPetDivineRootUntil"].clone();
                }
            }
        }
        changed.push(id);
    }
    room.players.insert(sid.into(), source_player);
    for (id, damage) in borrowed_hits {
        let borrowed = combat::bi_ngan::borrow_life(state, db, room, sid, def, damage, now)
            .unwrap_or_else(|error| {
                tracing::warn!(%error, "Cannot apply Mượn Mệnh healing");
                0
            });
        if borrowed <= 0 {
            continue;
        }
        let Some(ch) = super::arena::fighter_character(room, &id)
            .or_else(|| room.players.get(&id).and_then(|p| db.characters.get(&p.account_id).cloned()))
        else {
            continue;
        };
        let Some(p) = room.players.get_mut(&id).filter(|p| p.hp > 0 && p.dead_at == 0) else {
            continue;
        };
        let residual = effects::absorb_with_base(state, &mut p.effects, borrowed,
            number(&ch["stats"], "dmgTakenPct"), now);
        let before_hp = p.hp;
        p.hp = p.hp.saturating_sub(residual.min(p.hp).max(0));
        if super::ui_spar::note_hit(db, account_id, p.account_id, before_hp, p.hp, now)
            .unwrap_or_else(|error| {
                tracing::warn!(%error, "Cannot record Mượn Mệnh sparring hit");
                super::ui_spar::active(&ch, now)
            })
        {
            p.hp = p.hp.max(1);
        }
        let lost = before_hp.saturating_sub(p.hp).max(0);
        if lost > 0 {
            applied_player_hits.push((account_id, p.account_id, lost));
            if !super::ui_spar::active(&ch, now) {
                super::soul::player_damage(db, p);
            }
            if room.map_id != super::arena::MAP {
                if let Some(character) = db.characters.get_mut(&p.account_id) {
                    character["lastHurtAt"] = json!(now);
                }
            }
        }
        events.push(json!({"k":"hit","from":sid,"to":id,"dmg":lost,
            "absorbed":borrowed.saturating_sub(residual).max(0),"crit":false,"by":"muonMenh",
            "el":combat::normalize_base_element(element),"elem":element}));
        if !super::ui_spar::active(&ch, now) {
            mark_dead(p, &source_name, now, &mut events);
            if p.dead_at == now {
                combat::bi_ngan::record_death(db, p, "player", now);
            }
        }
    }
    if source_jade_character["jadeProc"] != source_ch["jadeProc"] {
        let character = if room.map_id == super::arena::MAP {
            super::arena::fighter_character_mut(room, sid)
        } else {
            db.characters.get_mut(&account_id)
        };
        if let Some(character) = character {
            character["jadeProc"] = source_jade_character["jadeProc"].clone();
        }
    }
    if total_lost > 0 {
        let drained = if let Some(p) = room.players.get(sid) {
            let input = super::shared_drain::Input {
                ordinary_damage: 0,
                limited_damage: total_lost,
                owner_lifesteal: stat("lifesteal"),
                heal_modifier: 1.0 + stat("healPct"),
                hp: p.hp,
                max_hp: p.max_hp,
                against_player: true,
                dot: false,
            };
            // Real owners keep this across arena entry/exit and reconnects.
            // The account-zero arena opponent uses checkpointed duel runtime.
            let owner = if account_id == 0 {
                super::arena::fighter_character_mut(room, sid)
            } else {
                db.characters.get_mut(&account_id)
            };
            owner
                .map(|owner| super::shared_drain::apply(owner, def, input, now))
                .unwrap_or_default()
        } else {
            super::shared_drain::Outcome::default()
        };
        actual_pet_drained = drained.pet_healed;
        if let Some(p) = room.players.get_mut(sid) {
            p.hp = p.hp.saturating_add(drained.healed).min(p.max_hp);
            p.effects.retain(|id, _| {
                !state.mechanics_raw["effects"][id]["consumeOnHit"]
                    .as_bool()
                    .unwrap_or(false)
            });
            if reflected > 0 {
                let residual = effects::absorb_with_base(
                    state,
                    &mut p.effects,
                    reflected,
                    number(&source_ch["stats"], "dmgTakenPct"),
                    now,
                );
                if residual >= p.hp && p.hp > 0 {
                    // Reflection stays one mitigated batch. Assign its lethal
                    // share in the same deterministic order as the real hits,
                    // after allocating the batch's absorption proportionally.
                    let lethal_share =
                        ((i128::from(p.hp) * i128::from(reflected) + i128::from(residual) - 1)
                            / i128::from(residual)) as i64;
                    let mut cumulative = 0i64;
                    for (reflector, amount) in &reflection_sources {
                        cumulative = cumulative.saturating_add(*amount);
                        if cumulative >= lethal_share {
                            reflection_killer = Some(*reflector);
                            break;
                        }
                    }
                }
                let actual_reflection = residual.min(p.hp).max(0);
                // Allocate the one mitigated batch exactly once, including
                // nonlethal reflected damage used for authoritative assists.
                let mut cumulative = 0i128;
                let mut allocated = 0i64;
                for (reflector, amount) in &reflection_sources {
                    cumulative += i128::from(*amount);
                    let next = ((cumulative * i128::from(actual_reflection))
                        / i128::from(reflected.max(1))) as i64;
                    let share = next.saturating_sub(allocated);
                    allocated = next;
                    if share > 0 {
                        applied_player_hits.push((*reflector, account_id, share));
                    }
                }
                let before_hp = p.hp;
                p.hp = p.hp.saturating_sub(actual_reflection);
                let reflector = reflection_killer
                    .or_else(|| reflection_sources.first().map(|r| r.0))
                    .unwrap_or(0);
                if super::ui_spar::note_hit(db, reflector, account_id, before_hp, p.hp, now)
                    .unwrap_or_else(|error| {
                        tracing::warn!(%error, "Cannot record sparring reflection");
                        source_spar
                    })
                {
                    p.hp = p.hp.max(1);
                    reflection_killer = None;
                }
                if residual > 0 {
                    if !source_spar {
                        super::soul::player_damage(db, p);
                    }
                    if room.map_id != super::arena::MAP {
                        if let Some(character) = db.characters.get_mut(&p.account_id) {
                            character["lastHurtAt"] = json!(now);
                        }
                    }
                }
                events.push(json!({"k":"hit","to":sid,"dmg":residual,"by":"reflect"}));
                if !source_spar {
                    mark_dead(p, "Phản đòn", now, &mut events);
                    if p.dead_at == now {
                        combat::bi_ngan::record_death(db, p, "player", now);
                    }
                }
            }
        }
    }
    if let Some(primary) = primary {
        super::ui_actions::divine_pet_after_player_attack(
            room,
            &mut source_jade_character,
            sid,
            account_id,
            def,
            &format!("pvp:{primary}"),
            &pet_eligible,
            pet_primary_landed,
            actual_pet_drained,
            now,
        );
        if source_jade_character["svPetDivineBloodAt"] != source_ch["svPetDivineBloodAt"] {
            let character = if room.map_id == super::arena::MAP {
                super::arena::fighter_character_mut(room, sid)
            } else {
                db.characters.get_mut(&account_id)
            };
            if let Some(character) = character {
                character["svPetDivineBloodAt"] =
                    source_jade_character["svPetDivineBloodAt"].clone();
            }
        }
    }
    // Support effects may have changed even if every enemy dodged.
    changed.push(sid.into());
    changed.sort();
    changed.dedup();
    let fallen: Vec<_> = room
        .players
        .iter()
        .filter(|(id, player)| player.dead_at == now && changed.contains(id))
        .map(|(id, player)| (id.clone(), player.x, player.y))
        .collect();
    for (id, x, y) in fallen {
        if let Err(error) = combat::bi_ngan::enemy_fell(state, db, room, x, y, Some(&id), now) {
            tracing::warn!(%error, "Cannot apply Vạn Hồn enemy-death healing");
        }
    }
    let mut patches = serde_json::Map::new();
    for (attacker, victim, applied) in applied_player_hits {
        if let Err(error) =
            crate::ws::guild_events::record_player_damage(db, room, attacker, victim, applied, now)
        {
            tracing::warn!("Cannot record authoritative PvP damage: {error}");
        }
        if let Some(ch) = db.characters.get_mut(&attacker) {
            super::hoang_lang_secret::end_protection(ch, now);
        }
    }
    let spar_accounts: std::collections::HashSet<_> = room
        .players
        .values()
        .filter(|p| {
            db.characters
                .get(&p.account_id)
                .is_some_and(|ch| super::ui_spar::active(ch, now))
        })
        .map(|p| p.account_id)
        .collect();
    if let Err(error) = super::ui_spar::checkpoint_room(state, db, room, now) {
        tracing::error!(%error, "Cannot settle sparring before PvP rewards");
        return false;
    }
    if room.map_id != super::arena::MAP && total_lost > 0 && !source_spar {
        if let Some(ch) = db.characters.get_mut(&account_id) {
            super::cultivation::gain_combat_energy(ch, now);
        }
        let mut kills: Vec<_> = room
            .players
            .iter()
            .filter(|(id, p)| id.as_str() != sid && p.dead_at == now && changed.contains(id))
            .map(|(_, p)| (account_id, p.account_id))
            .collect();
        if let Some(killer) = reflection_killer {
            kills.push((killer, account_id));
        }
        for (killer, victim) in kills {
            if spar_accounts.contains(&killer) || spar_accounts.contains(&victim) {
                continue;
            }
            if !crate::ws::guild_events::record_pvp_kill(state, db, room, killer, victim, now) {
                let bounty_claimed =
                    super::social_economy::record_pvp_kill(state, db, killer, victim, now);
                super::rankings::record_overworld_kill(
                    state,
                    db,
                    room,
                    killer,
                    victim,
                    now,
                    bounty_claimed,
                );
                super::soul::record_pvp_death(state, db, room, killer, victim, now);
            }
        }
    }
    for id in changed {
        let Some(p) = room.players.get(&id) else {
            continue;
        };
        if room.map_id == super::arena::MAP {
            let effects = effects::serialize(&p.effects, now)
                .as_object()
                .map(|effects| effects.values().cloned().collect::<Vec<_>>())
                .unwrap_or_default();
            send_room_msg(
                &p.tx,
                "me",
                json!({"hp":p.hp,"mp":p.mp,"effects":effects,"now":now}),
            );
            patches.insert(id, serialize_player_entity(p));
            continue;
        }
        let Some(ch) = db.characters.get_mut(&p.account_id) else {
            continue;
        };
        if !valid_player(state, room, p, ch) {
            continue;
        }
        ch["hp"] = json!(p.hp);
        ch["mp"] = json!(p.mp);
        let e = effects::serialize(&p.effects, now);
        let es = e
            .as_object()
            .map(|o| o.values().cloned().collect::<Vec<_>>())
            .unwrap_or_default();
        ch["effects"] = json!(es);
        send_room_msg(
            &p.tx,
            "me",
            json!({"hp":p.hp,"mp":p.mp,"effects":es,"now":now}),
        );
        patches.insert(id, serialize_player_entity(p));
    }
    if !patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    }
    if !events.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"msg","type":"fx","data":events}));
    }
    total_lost > 0
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    async fn fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
    ) {
        let state = test_support::state();
        let room = state.get_or_create_room("bichThao", 1).await;
        let (tx, rx) = mpsc::unbounded_channel();
        for (account, id, name, x) in [(1, "attacker", "A", 11.5), (2, "victim", "B", 12.0)] {
            let mut ch = state
                .build_new_character(account, name, "thaiHu", &json!({}), "kim")
                .await;
            ch["map"] = json!("bichThao");
            ch["realm"] = json!(1);
            ch["layer"] = json!(1);
            ch["pk"]["mode"] = json!("party");
            ch["hp"] = json!(10000);
            ch["mp"] = json!(10000);
            ch["stats"] = json!({"maxHp":10000,"maxMp":10000,"patk":100,"matk":50,"def":0,"res":0,
                "crit":0,"critDmg":1.5,"dodge":0,"aspd":1,"reflect":0,"lifesteal":0});
            ch["skills"]["th_loiDinh"] = json!(1);
            ch["skills"]["th_vanKiem"] = json!(1);
            state.db.write().await.characters.insert(account, ch);
            let mut p = test_support::player(account, tx.clone());
            p.session_id = id.into();
            p.name = name.into();
            p.realm = 1;
            p.layer = 1;
            p.x = x;
            p.hp = 10000;
            p.max_hp = 10000;
            p.mp = 10000;
            p.max_mp = 10000;
            room.write().await.players.insert(id.into(), p);
        }
        (state, room, tx, rx)
    }

    async fn equip_proc_fixture(state: &AppState) {
        let mut db = state.db.write().await;
        let source = db.characters.get_mut(&1).unwrap();
        source["equipment"]["jade"] = json!({"id":"macNgoc_3","tam":["sat"]});
        // Debuff chance scales to 100%, making this integration check
        // deterministic while exercising the production Jade dispatcher.
        source["stats"]["effHit"] = json!(100);
        let target = db.characters.get_mut(&2).unwrap();
        target["equipment"]["jade"] = json!({"id":"macNgoc_8","tam":["linh","ho"]});
        target["stats"]["effHit"] = json!(100);
    }

    fn pet_definition(state: &AppState, divine: &str) -> Value {
        json!({"id":state.find_basic_skill_for_sect("thaiHu"),"_companion":true,
            "_petDivine":{"id":divine,"rank":4,"power":0.5},
            "power":0.5,"shape":{"kind":"single"},"range":12,"element":"kim"})
    }

    #[tokio::test]
    async fn companion_player_target_requires_explicit_live_admitted_pair() {
        let (state, room, _, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        let now = 1_800_000_000_000;
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
        room.players.get_mut("attacker").unwrap().target_id = Some("victim".into());
        let selected = companion_targets(&state, &db, &room, true, now);
        assert_eq!(selected["attacker"].0, "pvp:victim");
        assert!(companion_targets(&state, &db, &room, false, now).is_empty());
        db.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("peace");
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
        db.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("party");
        db.characters.get_mut(&1).unwrap()["party"] = json!("same");
        db.characters.get_mut(&2).unwrap()["party"] = json!("same");
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
        db.characters.get_mut(&1).unwrap()["party"] = json!("");
        db.characters.get_mut(&2).unwrap()["party"] = json!("");
        room.players.get_mut("victim").unwrap().x = 23.5;
        assert!(companion_targets(&state, &db, &room, true, now).contains_key("attacker"));
        room.players.get_mut("victim").unwrap().x = 23.5001;
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
        room.players.get_mut("victim").unwrap().x = 12.;
        state.active_sessions.insert(2, "replacement".into());
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
        state.active_sessions.insert(2, "victim".into());
        db.characters.get_mut(&2).unwrap()["map"] = json!("other");
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
        room.map_id = "tongMonDia".into();
        for ch in db.characters.values_mut() {
            ch["map"] = json!("tongMonDia");
        }
        assert!(companion_targets(&state, &db, &room, true, now).is_empty());
    }

    #[test]
    fn companion_pvp_drain_shares_basis_and_halves_owner_and_pet() {
        let input = super::super::shared_drain::Input {
            limited_damage: 1_000,
            owner_lifesteal: 0.2,
            heal_modifier: 1.,
            hp: 100,
            max_hp: 10_000,
            against_player: true,
            ..Default::default()
        };
        let mut owner = json!({});
        let pet = json!({"_companion":true,"drain":0.4});
        let out = super::super::shared_drain::apply(&mut owner, &pet, input, 5_000);
        assert_eq!(
            (out.healed, out.pet_healed, out.damage_basis),
            (150, 100, 500)
        );
        let out = super::super::shared_drain::apply(&mut owner, &pet, input, 5_001);
        assert_eq!((out.healed, out.pet_healed, out.damage_basis), (0, 0, 0));
    }

    #[tokio::test]
    async fn native_player_drain_persists_one_owner_pet_basis_per_window() {
        let (state, room, _, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        let now = 1_800_000_000_000;
        let mut def = pet_definition(&state, "");
        def["drain"] = json!(0.45);
        let character = db.characters.get_mut(&1).unwrap();
        character["stats"]["patk"] = json!(1_000_000);
        character["stats"]["matk"] = json!(1_000_000);
        character["stats"]["lifesteal"] = json!(99.);
        character["stats"]["hit"] = json!(100.);
        room.players.get_mut("attacker").unwrap().hp = 1_000;
        let victim = room.players.get_mut("victim").unwrap();
        victim.hp = 100_000_000;
        victim.max_hp = 100_000_000;
        db.characters.get_mut(&2).unwrap()["stats"]["maxHp"] = json!(100_000_000);
        for at in [now, now + 1] {
            assert!(apply_pvp_hits_with_policy_in_transaction(
                &state,
                &mut room,
                &mut db,
                "attacker",
                1,
                "pet-test",
                &def,
                1,
                12.,
                16.5,
                0.,
                1,
                Some("victim"),
                at,
                true
            ));
            assert_eq!(room.players["attacker"].hp, 1_188);
            assert_eq!(
                db.characters[&1]["svDrainBudget"]["events"],
                json!([[now, 500]])
            );
        }
    }

    #[tokio::test]
    async fn companion_pvp_ice_requires_real_stun_and_persists_target_global_gate() {
        let (state, room, _, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        let now = 1_800_000_000_000;
        let mut def = pet_definition(&state, "hanBang");
        def["effects"] = json!([{"id":"stun","to":"target","durationMs":3000,"chance":0.}]);
        let hit = |room: &mut MapRoom, db: &mut crate::state::PersistentDb, def: &Value, at| {
            apply_pvp_hits_with_policy_in_transaction(
                &state,
                room,
                db,
                "attacker",
                1,
                "pet-test",
                def,
                1,
                12.,
                16.5,
                0.,
                1,
                Some("victim"),
                at,
                true,
            )
        };
        assert!(hit(&mut room, &mut db, &def, now));
        assert!(!room.players["victim"].effects.contains_key("root"));
        assert!(db.characters[&2]["svPetDivineRootUntil"].is_null());
        def["effects"][0]["chance"] = json!(1.);
        assert!(hit(&mut room, &mut db, &def, now + 1));
        assert!(room.players["victim"].effects.contains_key("stun"));
        assert_eq!(room.players["victim"].effects["root"].until, now + 351);
        assert_eq!(db.characters[&2]["svPetDivineRootUntil"], now + 10_001);
        room.players
            .get_mut("victim")
            .unwrap()
            .effects
            .remove("root");
        assert!(hit(&mut room, &mut db, &def, now + 2));
        assert!(!room.players["victim"].effects.contains_key("root"));
        assert_eq!(db.characters[&2]["svPetDivineRootUntil"], now + 10_001);
        db.characters.get_mut(&2).unwrap()["svPetDivineRootUntil"] = json!(0);
        db.characters.get_mut(&2).unwrap()["stats"]["dodge"] = json!(1000);
        assert!(!hit(&mut room, &mut db, &def, now + 3));
        assert!(!room.players["victim"].effects.contains_key("root"));
        assert_eq!(db.characters[&2]["svPetDivineRootUntil"], 0);
    }

    #[tokio::test]
    async fn companion_pvp_fire_splash_uses_admitted_targets_and_native_captured_leaves() {
        let (state, room, _, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        let now = 1_800_000_000_000;
        for (aid, sid, name, x, party) in [
            (3, "friend", "Friend", 12.1, "allies"),
            (4, "eligible", "Eligible", 13., ""),
        ] {
            let mut ch = db.characters[&2].clone();
            ch["name"] = json!(name);
            ch["party"] = json!(party);
            db.characters.insert(aid, ch);
            let mut p = room.players["victim"].clone();
            p.account_id = aid;
            p.session_id = sid.into();
            p.name = name.into();
            p.x = x;
            room.players.insert(sid.into(), p);
        }
        db.characters.get_mut(&1).unwrap()["party"] = json!("allies");
        let mut def = pet_definition(&state, "lietDiem");
        def["_petDivineFireProc"] = json!(true);
        assert!(apply_pvp_hits_with_policy_in_transaction(
            &state,
            &mut room,
            &mut db,
            "attacker",
            1,
            "pet-test",
            &def,
            1,
            12.,
            16.5,
            0.,
            1,
            Some("victim"),
            now,
            true,
        ));
        assert_eq!(room.skill_pulses.len(), 2);
        assert_eq!(room.skill_pulses[0].target.as_deref(), Some("pvp:victim"));
        assert_eq!(room.skill_pulses[1].target.as_deref(), Some("pvp:eligible"));
        for pulse in &room.skill_pulses {
            let captured = pulse.definition.as_ref().unwrap();
            assert_eq!(captured["_petDivinePvpScale"], 0.5);
            assert_eq!(captured["_petDivineSecondary"], true);
        }
        assert_eq!(room.players["friend"].hp, 10_000);
        let pulse = room.skill_pulses.remove(0);
        room.skill_pulses.clear();
        let before = room.players["victim"].hp;
        assert!(execute_pvp_pulse_in_db_at(
            &state,
            &mut room,
            &mut db,
            &pulse,
            true,
            now + 1
        ));
        assert!(room.players["victim"].hp < before);
        assert!(room.skill_pulses.is_empty(), "a divine leaf cannot recurse");
    }

    #[tokio::test]
    async fn companion_pvp_blood_requires_pet_healing_and_its_leaf_cannot_drain() {
        let (state, room, _, _rx) = fixture().await;
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        let now = 1_800_000_000_000;
        let mut def = pet_definition(&state, "hapHuyet");
        def["drain"] = json!(0.45);
        room.players.get_mut("attacker").unwrap().hp = 9999;
        db.characters.get_mut(&1).unwrap()["stats"]["lifesteal"] = json!(1.);
        let hit = |room: &mut MapRoom, db: &mut crate::state::PersistentDb, at| {
            apply_pvp_hits_with_policy_in_transaction(
                &state,
                room,
                db,
                "attacker",
                1,
                "pet-test",
                &def,
                1,
                12.,
                16.5,
                0.,
                1,
                Some("victim"),
                at,
                true,
            )
        };
        assert!(hit(&mut room, &mut db, now));
        assert!(
            room.skill_pulses.is_empty(),
            "owner-only healing does not proc blood"
        );
        db.characters.get_mut(&1).unwrap()["stats"]["lifesteal"] = json!(0.);
        room.players.get_mut("attacker").unwrap().hp = 9000;
        assert!(hit(&mut room, &mut db, now + 1));
        assert!(room.players["attacker"].hp > 9000);
        assert_eq!(room.skill_pulses.len(), 1);
        assert_eq!(db.characters[&1]["svPetDivineBloodAt"], now + 10_001);
        let pulse = room.skill_pulses.remove(0);
        assert_eq!(pulse.definition.as_ref().unwrap()["_petNoDrain"], true);
        db.characters.get_mut(&1).unwrap()["stats"]["lifesteal"] = json!(1.);
        let hp = room.players["attacker"].hp;
        assert!(execute_pvp_pulse_in_db_at(
            &state,
            &mut room,
            &mut db,
            &pulse,
            true,
            now + 2
        ));
        assert_eq!(room.players["attacker"].hp, hp);
        assert!(room.skill_pulses.is_empty());
    }

    #[tokio::test]
    async fn contest_combat_uses_live_admission_instead_of_peace_pk_and_tracks_real_hurt() {
        let (state, room, tx, _rx) = fixture().await;
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
            .unwrap()
            .timestamp_millis();
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        db.guilds = vec![
            json!({"id":"g1","name":"One","members":[{"aid":1,"since":now-172800000}]}),
            json!({"id":"g2","name":"Two","members":[{"aid":2,"since":now-172800000}]}),
        ];
        for (account, guild, sid) in [(1, "g1", "attacker"), (2, "g2", "victim")] {
            let ch = db.characters.get_mut(&account).unwrap();
            ch["realm"] = json!(3);
            ch["guild"] = json!(guild);
            ch["pk"]["mode"] = json!("peace");
            ch["stats"]["hit"] = json!(100);
            super::super::guild_contest::action(
                &state,
                &mut db,
                account,
                "contestJoin",
                &json!({"id":"tienMinh"}),
                now,
            )
            .unwrap();
            state.active_sessions.insert(account, sid.into());
        }
        room.map_id = "tienMinhDai".into();
        room.room_id = "room_tienMinhDai_t1_1".into();
        room.players.get_mut("attacker").unwrap().target_id = Some("victim".into());
        assert_eq!(
            companion_targets(&state, &db, &room, false, now)["attacker"].0,
            "pvp:victim",
            "the same event admission permits an explicitly selected pet target"
        );
        let skill = state.find_basic_skill_for_sect("thaiHu");
        let before = room.players["victim"].hp;
        assert!(execute_pvp_skill_in_db(
            &state,
            &mut room,
            &mut db,
            false,
            "attacker",
            1,
            &tx,
            &skill,
            Some("victim".into()),
            now
        ));
        assert!(room.players["victim"].hp < before);
        assert_eq!(db.characters[&2]["lastHurtAt"], now);
        assert_eq!(db.characters[&1]["pk"]["mode"], "peace");
        assert_eq!(db.characters[&2]["pk"]["mode"], "peace");
        let before = room.players["victim"].hp;
        state.active_sessions.insert(2, "replacement".into());
        assert!(companion_targets(&state, &db, &room, false, now + 2000).is_empty());
        assert!(execute_pvp_skill_in_db(
            &state,
            &mut room,
            &mut db,
            false,
            "attacker",
            1,
            &tx,
            &skill,
            Some("victim".into()),
            now + 2000
        ));
        assert_eq!(room.players["victim"].hp, before);
        state.active_sessions.insert(2, "victim".into());
        db.characters.get_mut(&2).unwrap()["guild"] = json!("g1");
        assert!(execute_pvp_skill_in_db(
            &state,
            &mut room,
            &mut db,
            false,
            "attacker",
            1,
            &tx,
            &skill,
            Some("victim".into()),
            now + 4000
        ));
        assert_eq!(room.players["victim"].hp, before);
    }

    #[tokio::test]
    async fn contest_multihit_pulses_keep_event_admission_when_global_pvp_is_disabled() {
        let (state, room, tx, _rx) = fixture().await;
        state.config.write().await.combat.pvp_enabled = false;
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
            .unwrap()
            .timestamp_millis();
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        db.guilds = vec![
            json!({"id":"g1","name":"One","members":[{"aid":1,"since":now-172800000}]}),
            json!({"id":"g2","name":"Two","members":[{"aid":2,"since":now-172800000}]}),
        ];
        for (account, guild, sid) in [(1, "g1", "attacker"), (2, "g2", "victim")] {
            let ch = db.characters.get_mut(&account).unwrap();
            ch["realm"] = json!(3);
            ch["guild"] = json!(guild);
            ch["pk"]["mode"] = json!("peace");
            ch["stats"]["hit"] = json!(100);
            super::super::guild_contest::action(
                &state,
                &mut db,
                account,
                "contestJoin",
                &json!({"id":"tienMinh"}),
                now,
            )
            .unwrap();
            state.active_sessions.insert(account, sid.into());
        }
        room.map_id = "tienMinhDai".into();
        room.room_id = "room_tienMinhDai_t1_1".into();
        assert!(execute_pvp_skill_in_db(
            &state,
            &mut room,
            &mut db,
            false,
            "attacker",
            1,
            &tx,
            "th_vanKiem",
            Some("victim".into()),
            now,
        ));
        assert_eq!(room.skill_pulses.len(), 7);
        let pulse = room.skill_pulses[0].clone();
        let mana = room.players["attacker"].mp;
        let cooldown = room.players["attacker"].skill_cooldowns["th_vanKiem"];
        let before = room.players["victim"].hp;
        let impact = |pending: &mut MapRoom, db: &mut crate::state::PersistentDb, at| {
            execute_pvp_pulse_in_db_at(&state, pending, db, &pulse, false, at)
        };
        assert!(impact(&mut room, &mut db, now + 200));
        let after = room.players["victim"].hp;
        assert!(
            after < before,
            "the event's queued strike must deal real damage"
        );

        state.active_sessions.insert(1, "replacement".into());
        assert!(impact(&mut room, &mut db, now + 300));
        assert_eq!(room.players["victim"].hp, after);
        state.active_sessions.insert(1, "attacker".into());
        state.active_sessions.insert(2, "replacement".into());
        assert!(impact(&mut room, &mut db, now + 400));
        assert_eq!(room.players["victim"].hp, after);
        state.active_sessions.insert(2, "victim".into());

        db.characters.get_mut(&2).unwrap()["guild"] = json!("g1");
        assert!(impact(&mut room, &mut db, now + 500));
        assert_eq!(room.players["victim"].hp, after);
        db.characters.get_mut(&2).unwrap()["guild"] = json!("g2");
        db.characters.get_mut(&2).unwrap()["instance"] = json!("t2");
        assert!(impact(&mut room, &mut db, now + 600));
        assert_eq!(room.players["victim"].hp, after);
        db.characters.get_mut(&2).unwrap()["instance"] = json!("t1");
        assert!(impact(&mut room, &mut db, now + 900_001));
        assert_eq!(room.players["victim"].hp, after);
        assert_eq!(room.players["attacker"].mp, mana);
        assert_eq!(
            room.players["attacker"].skill_cooldowns["th_vanKiem"],
            cooldown
        );

        room.map_id = "huyetTrach".into();
        room.room_id = "room_huyetTrach_1".into();
        for ch in db.characters.values_mut() {
            ch["map"] = json!("huyetTrach");
            ch["instance"] = json!("");
            ch["pk"]["mode"] = json!("party");
        }
        assert!(impact(&mut room, &mut db, now + 700));
        assert_eq!(
            room.players["victim"].hp, after,
            "ordinary PK remains disabled"
        );
        assert!(execute_pvp_pulse_in_db_at(
            &state,
            &mut room,
            &mut db,
            &pulse,
            true,
            now + 800
        ));
        assert!(room.players["victim"].hp < after);
        assert_eq!(room.players["attacker"].mp, mana);
    }

    #[tokio::test]
    async fn tong_van_zone_admits_only_its_own_aoe_victims_with_ordinary_pvp_disabled() {
        let (mut state, room, tx, _rx) = fixture().await;
        let probe = "__tong_van_pvp_probe";
        Arc::get_mut(&mut state).unwrap().skills_catalog.insert(
            probe.into(),
            json!({"id":probe,"name":"Cart zone probe","sect":"thaiHu","type":"active",
                "power":1.0,"mp":10,"cooldownMs":1000,"range":20,"needTarget":true,
                "shape":{"kind":"circle","at":"self","radius":30},
                "hits":2,"hitDelayMs":100,"effects":[]}),
        );
        state.config.write().await.combat.pvp_enabled = false;
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
            .unwrap()
            .timestamp_millis();
        let mut room = room.write().await;
        let mut db = state.db.write().await;
        db.guilds = vec![
            json!({"id":"g1","name":"One","members":[{"aid":1,"since":now-172800000}]}),
            json!({"id":"g2","name":"Two","members":[{"aid":2,"since":now-172800000}]}),
            json!({"id":"g3","name":"Three","members":[{"aid":3,"since":now-172800000}]}),
        ];
        let mut outside_character = db.characters[&2].clone();
        outside_character["name"] = json!("Outside");
        db.characters.insert(3, outside_character);
        room.map_id = "huyetTrach".into();
        room.room_id = "room_huyetTrach_1".into();
        for player in room.players.values_mut() {
            player.layer = 4;
        }
        for (account, guild, sid) in [
            (1, "g1", "attacker"),
            (2, "g2", "victim"),
            (3, "g3", "outside"),
        ] {
            let ch = db.characters.get_mut(&account).unwrap();
            ch["guild"] = json!(guild);
            ch["map"] = json!("huyetTrach");
            ch["instance"] = json!("");
            ch["layer"] = json!(4);
            // Ordinary flags deliberately permit hostility: the disabled
            // switch must still protect a bystander beyond the cart radius.
            ch["pk"]["mode"] = json!("party");
            ch["stats"]["hit"] = json!(100);
            ch["skills"][probe] = json!(1);
            state.active_sessions.insert(account, sid.into());
        }
        let mut outsider = test_support::player(3, tx.clone());
        outsider.session_id = "outside".into();
        outsider.name = "Outside".into();
        outsider.realm = 1;
        outsider.layer = 4;
        outsider.x = 24.5;
        outsider.y = 16.5;
        outsider.hp = 10_000;
        outsider.max_hp = 10_000;
        room.players.insert("outside".into(), outsider);
        super::super::tong_van::seed_active_cart_for_pvp_test(
            &mut db,
            1,
            "huyetTrach",
            12.0,
            16.5,
            now,
        );
        assert_eq!(
            crate::ws::guild_events::event_player_attack(&state, &db, &room, 1, 2, now),
            Some(true),
        );
        assert_ne!(
            crate::ws::guild_events::event_player_attack(&state, &db, &room, 1, 3, now),
            Some(true),
        );
        assert!(execute_pvp_skill_in_db(
            &state,
            &mut room,
            &mut db,
            false,
            "attacker",
            1,
            &tx,
            probe,
            Some("victim".into()),
            now,
        ));
        assert!(room.players["victim"].hp < 10_000);
        assert_eq!(room.players["outside"].hp, 10_000);
        assert_eq!(room.skill_pulses.len(), 1);
        let pulse = room.skill_pulses[0].clone();
        let mana = room.players["attacker"].mp;
        let cooldown = room.players["attacker"].skill_cooldowns[probe];
        let before = room.players["victim"].hp;
        let impact = |pending: &mut MapRoom, db: &mut crate::state::PersistentDb, at| {
            execute_pvp_pulse_in_db_at(&state, pending, db, &pulse, false, at)
        };
        assert!(impact(&mut room, &mut db, now + 200));
        let after = room.players["victim"].hp;
        assert!(after < before);
        assert_eq!(room.players["outside"].hp, 10_000);

        // The outside target is within the skill's cast and AoE geometry.
        // Admission must reject it before charging a new cast.
        assert!(execute_pvp_skill_in_db(
            &state,
            &mut room,
            &mut db,
            false,
            "attacker",
            1,
            &tx,
            probe,
            Some("outside".into()),
            now + 2_000,
        ));
        assert_eq!(room.players["victim"].hp, after);
        assert_eq!(room.players["outside"].hp, 10_000);
        assert_eq!(room.players["attacker"].mp, mana);
        assert_eq!(room.players["attacker"].skill_cooldowns[probe], cooldown);
        assert_eq!(room.skill_pulses.len(), 1);

        db.characters.get_mut(&2).unwrap()["guild"] = json!("g1");
        assert!(impact(&mut room, &mut db, now + 300));
        assert_eq!(room.players["victim"].hp, after);
        db.characters.get_mut(&2).unwrap()["guild"] = json!("g2");
        state.active_sessions.insert(2, "replacement".into());
        assert!(impact(&mut room, &mut db, now + 400));
        assert_eq!(room.players["victim"].hp, after);
        state.active_sessions.insert(2, "victim".into());
        room.players.get_mut("victim").unwrap().x = 25.0;
        assert!(impact(&mut room, &mut db, now + 500));
        assert_eq!(room.players["victim"].hp, after);
        room.players.get_mut("victim").unwrap().x = 12.0;
        room.players.get_mut("attacker").unwrap().x = 25.0;
        assert!(impact(&mut room, &mut db, now + 600));
        assert_eq!(room.players["victim"].hp, after);
        room.players.get_mut("attacker").unwrap().x = 11.5;
        db.liveops_state.clear();
        assert!(impact(&mut room, &mut db, now + 700));
        assert_eq!(room.players["victim"].hp, after);
        assert_eq!(room.players["outside"].hp, 10_000);
        assert_eq!(room.players["attacker"].mp, mana);
    }

    #[tokio::test]
    async fn contest_mutual_reflection_kill_commits_both_deaths_once_and_rolls_back() {
        let (state, room, _, mut rx) = fixture().await;
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
            .unwrap()
            .timestamp_millis();
        let round_key;
        {
            let mut db = state.db.write().await;
            db.guilds = vec![
                json!({"id":"g1","name":"One","members":[{"aid":1,"since":now-172800000}]}),
                json!({"id":"g2","name":"Two","members":[{"aid":2,"since":now-172800000}]}),
            ];
            for (account, guild, sid) in [(1, "g1", "attacker"), (2, "g2", "victim")] {
                let ch = db.characters.get_mut(&account).unwrap();
                ch["realm"] = json!(3);
                ch["guild"] = json!(guild);
                ch["pk"]["mode"] = json!("peace");
                ch["hp"] = json!(1);
                ch["stats"]["hit"] = json!(100);
                super::super::guild_contest::action(
                    &state,
                    &mut db,
                    account,
                    "contestJoin",
                    &json!({"id":"tienMinh"}),
                    now,
                )
                .unwrap();
                state.active_sessions.insert(account, sid.into());
            }
            db.characters.get_mut(&2).unwrap()["stats"]["reflect"] = json!(1.0);
            let (key, round) = db
                .liveops_state
                .iter_mut()
                .find(|(_, round)| round["id"] == "tienMinh" && round["members"]["1"].is_object())
                .unwrap();
            round_key = key.clone();
            round["members"]["1"]["pts"] = json!(100.0);
            round["members"]["2"]["pts"] = json!(100.0);
        }
        let mut room = room.write().await;
        room.map_id = "tienMinhDai".into();
        room.room_id = "room_tienMinhDai_t1_1".into();
        for player in room.players.values_mut() {
            player.hp = 1;
        }
        state.save_db().await.unwrap();
        let before = state.db.read().await.clone();
        let def = json!({"power":100,"shape":{"kind":"single"},"range":5,"element":"kim"});
        let hit = |db: &mut crate::state::PersistentDb, pending: &mut MapRoom| {
            Ok(apply_pvp_hits_in_transaction(
                &state,
                pending,
                db,
                "attacker",
                1,
                "reflection-regression",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now,
            ))
        };
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(crate::ws::commit_room_change(&state, &mut room, hit)
            .await
            .is_err());
        assert_eq!(*state.db.read().await, before);
        assert!(room
            .players
            .values()
            .all(|player| player.hp == 1 && player.dead_at == 0));
        assert!(
            rx.try_recv().is_err(),
            "failed save must withhold deaths and score packets"
        );
        std::fs::remove_dir(&blocked).unwrap();

        assert!(crate::ws::commit_room_change(&state, &mut room, hit)
            .await
            .unwrap());
        assert!(room
            .players
            .values()
            .all(|player| player.hp == 0 && player.dead_at == now));
        let saved = state.db.read().await.clone();
        let round = &saved.liveops_state[&round_key];
        for account in ["1", "2"] {
            assert_eq!(round["members"][account]["deaths"], 1);
        }
        assert_eq!(round["members"]["1"]["pts"].as_f64(), Some(99.0));
        assert_eq!(round["members"]["2"]["pts"].as_f64(), Some(101.0));
        for account in [1, 2] {
            assert_eq!(saved.characters[&account]["hp"], 0);
            for key in ["wallet", "inventory", "svSoul"] {
                assert_eq!(
                    saved.characters[&account][key],
                    before.characters[&account][key]
                );
            }
        }
        let mut deaths = 0;
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            deaths += usize::from(packet["type"] == "died");
        }
        assert_eq!(deaths, 2);
        assert!(!crate::ws::commit_room_change(&state, &mut room, hit)
            .await
            .unwrap());
        assert_eq!(state.db.read().await.liveops_state, saved.liveops_state);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.liveops_state[&round_key], *round);
        assert_eq!(reopened.db.read().await.characters[&1]["hp"], 0);
        assert_eq!(reopened.db.read().await.characters[&2]["hp"], 0);
    }

    #[tokio::test]
    async fn jade_pvp_hit_and_hurt_procs_commit_once_and_rollback_with_damage() {
        let (state, room, _, mut rx) = fixture().await;
        equip_proc_fixture(&state).await;
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        let now = Utc::now().timestamp_millis();
        let def = json!({"power":1,"shape":{"kind":"single"},"range":5,"element":"kim"});
        let mut room = room.write().await;
        assert!(
            !apply_pvp_hits(
                &state,
                &mut room,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now,
            )
            .await
        );
        assert_eq!(state.db.read().await.characters, before);
        assert_eq!(room.players["victim"].hp, 10000);
        assert!(room.players["victim"].effects.is_empty());
        assert!(room.players["attacker"].effects.is_empty());
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(blocked).unwrap();

        assert!(
            apply_pvp_hits(
                &state,
                &mut room,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now,
            )
            .await
        );
        assert!(room.players["victim"].hp < 10000);
        let bleed_until = room.players["victim"].effects["bleed"].until;
        let weaken_until = room.players["attacker"].effects["weaken"].until;
        let saved = state.db.read().await.characters.clone();
        assert_eq!(saved[&1]["jadeProc"]["huyetKhe"], now + 6000);
        assert_eq!(saved[&2]["jadeProc"]["phanChan"], now + 15000);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            reopened.db.read().await.characters[&1]["jadeProc"],
            saved[&1]["jadeProc"]
        );
        assert_eq!(
            reopened.db.read().await.characters[&2]["jadeProc"],
            saved[&2]["jadeProc"]
        );
        assert!(
            apply_pvp_hits(
                &state,
                &mut room,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now + 1,
            )
            .await
        );
        assert_eq!(room.players["victim"].effects["bleed"].until, bleed_until);
        assert_eq!(
            room.players["attacker"].effects["weaken"].until,
            weaken_until
        );
        assert_eq!(
            state.db.read().await.characters[&1]["jadeProc"],
            saved[&1]["jadeProc"]
        );
        assert_eq!(
            state.db.read().await.characters[&2]["jadeProc"],
            saved[&2]["jadeProc"]
        );
    }

    #[tokio::test]
    async fn jade_pvp_dodge_and_lethal_hits_do_not_dispatch_defender_procs() {
        let (state, room, _, _) = fixture().await;
        equip_proc_fixture(&state).await;
        state.db.write().await.characters.get_mut(&2).unwrap()["stats"]["dodge"] = json!(1);
        let now = Utc::now().timestamp_millis();
        let def = json!({"power":100,"shape":{"kind":"single"},"range":5,"element":"kim"});
        let mut room = room.write().await;
        assert!(
            !apply_pvp_hits(
                &state,
                &mut room,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now,
            )
            .await
        );
        assert!(state.db.read().await.characters[&1]["jadeProc"].is_null());
        assert!(state.db.read().await.characters[&2]["jadeProc"].is_null());
        assert!(room.players["victim"].effects.is_empty());
        assert!(room.players["attacker"].effects.is_empty());

        state.db.write().await.characters.get_mut(&2).unwrap()["stats"]["dodge"] = json!(0);
        room.players.get_mut("victim").unwrap().hp = 1;
        assert!(
            apply_pvp_hits(
                &state,
                &mut room,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now + 1,
            )
            .await
        );
        assert_eq!(room.players["victim"].hp, 0);
        assert_eq!(room.players["victim"].dead_at, now + 1);
        assert!(room.players["victim"].effects.is_empty());
        assert!(!room.players["attacker"].effects.contains_key("weaken"));
        let db = state.db.read().await;
        assert_eq!(db.characters[&2]["hp"], 0);
        assert!(db.characters[&2]["jadeProc"].is_null());
        assert_eq!(db.characters[&1]["jadeProc"]["huyetKhe"], now + 6001);
    }

    #[tokio::test]
    async fn pvp_storage_failure_preserves_costs_vitals_and_suppresses_hit_packets() {
        let (state, room, tx, mut rx) = fixture().await;
        state.db.write().await.characters.get_mut(&1).unwrap()["stats"]["lifesteal"] = json!(0.3);
        room.write().await.players.get_mut("attacker").unwrap().hp = 9000;
        state.save_db().await.unwrap();
        let before = serde_json::to_value(&*state.db.read().await).unwrap();
        let persisted = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        let original_mp = room.read().await.players["attacker"].mp;
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("victim".into()),
        )
        .await;
        assert_eq!(room.read().await.players["attacker"].mp, original_mp);
        assert!(room.read().await.players["attacker"]
            .skill_cooldowns
            .is_empty());
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me");
            assert_ne!(packet["type"], "fx");
        }
        let definition = state.skills_catalog["th_loiDinh"].clone();
        let mut current = room.write().await;
        assert!(
            !apply_pvp_hits(
                &state,
                &mut current,
                "attacker",
                1,
                "th_loiDinh",
                &definition,
                1,
                12.0,
                10.0,
                0.0,
                0,
                Some("victim"),
                Utc::now().timestamp_millis()
            )
            .await
        );
        assert_eq!(current.players["attacker"].mp, original_mp);
        assert_eq!(current.players["attacker"].hp, 9000);
        assert_eq!(current.players["victim"].hp, 10000);
        assert!(rx.try_recv().is_err());
        drop(current);
        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            before
        );
        assert_eq!(
            std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            persisted
        );
        std::fs::remove_dir(blocked).unwrap();
    }

    #[tokio::test]
    async fn mixed_pvp_support_commits_allies_with_attack_and_rolls_back_together() {
        let (mut state, room, tx, mut rx) = fixture().await;
        let definition = Arc::get_mut(&mut state)
            .unwrap()
            .skills_catalog
            .get_mut("th_loiDinh")
            .unwrap();
        definition["heal"] = json!(0.2);
        definition["shape"]["radius"] = json!(4.0);
        definition["effects"] = json!([
            {"id":"shield","to":"allies","durationMs":8000,"shieldPct":0.1}
        ]);
        let mut ally = state.db.read().await.characters[&1].clone();
        ally["name"] = json!("Ally");
        ally["hp"] = json!(1000);
        ally["party"] = json!("support-party");
        state.db.write().await.characters.get_mut(&1).unwrap()["party"] = json!("support-party");
        state.db.write().await.characters.insert(3, ally);
        let mut ally_player = room.read().await.players["attacker"].clone();
        ally_player.session_id = "ally".into();
        ally_player.account_id = 3;
        ally_player.name = "Ally".into();
        ally_player.hp = 1000;
        ally_player.x = 11.0;
        room.write()
            .await
            .players
            .insert("ally".into(), ally_player);
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();

        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("victim".into()),
        )
        .await;
        assert_eq!(state.db.read().await.characters, before);
        assert_eq!(room.read().await.players["ally"].hp, 1000);
        assert!(room.read().await.players["ally"].effects.is_empty());
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me");
            assert_ne!(packet["type"], "fx");
            assert_ne!(packet["_op"], "patch");
        }

        std::fs::remove_dir(&blocked).unwrap();
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("victim".into()),
        )
        .await;
        let current = room.read().await;
        assert!(current.players["ally"].hp > 1000);
        assert!(current.players["ally"].effects.contains_key("shield"));
        let db = state.db.read().await;
        assert_eq!(db.characters[&3]["hp"], current.players["ally"].hp);
        assert_eq!(db.characters[&3]["effects"][0]["id"], "shield");
        assert!(current.players["victim"].hp < 10000);
        let committed = db.characters.clone();
        drop(db);
        drop(current);
        let restarted = AppState::load_with_catalog_overrides(
            state.base_dir.clone(),
            crate::catalog::test_documents(),
        )
        .unwrap();
        assert_eq!(restarted.db.read().await.characters, committed);
    }

    #[tokio::test]
    async fn mixed_pvp_support_ignores_missing_or_stale_room_recipients() {
        for stale in ["instance", "session", "map", "missing"] {
            let (mut state, room, tx, _rx) = fixture().await;
            let definition = Arc::get_mut(&mut state)
                .unwrap()
                .skills_catalog
                .get_mut("th_loiDinh")
                .unwrap();
            definition["heal"] = json!(0.2);
            definition["shape"]["radius"] = json!(4.0);
            definition["effects"] = json!([
                {"id":"shield","to":"allies","durationMs":8000,"shieldPct":0.1}
            ]);
            let mut ally = state.db.read().await.characters[&1].clone();
            ally["name"] = json!("Ally");
            ally["hp"] = json!(2111);
            ally["mp"] = json!(2222);
            ally["party"] = json!("support-party");
            state.db.write().await.characters.get_mut(&1).unwrap()["party"] =
                json!("support-party");
            match stale {
                "instance" => ally["instance"] = json!("w-other-instance"),
                "map" => ally["map"] = json!("vanKhe"),
                "session" => {
                    state.active_sessions.insert(3, "new-session".into());
                }
                _ => {}
            }
            // Compare combat effects against an already-current quest save;
            // the shared transaction hook also normalizes periodic metadata.
            super::super::quest_progress::refresh(&state, &mut ally);
            if stale != "missing" {
                state.db.write().await.characters.insert(3, ally);
            }
            let before = state.db.read().await.characters.get(&3).cloned();
            {
                let mut current = room.write().await;
                let mut player = current.players["attacker"].clone();
                player.account_id = 3;
                player.session_id = "ally".into();
                player.name = "Ally".into();
                player.hp = 1000;
                player.mp = 1000;
                player.x = 11.0;
                current.players.insert("ally".into(), player);
            }

            execute_pvp_skill(
                &state,
                &room,
                "attacker",
                1,
                &tx,
                "th_loiDinh",
                Some("victim".into()),
            )
            .await;

            let current = room.read().await;
            assert!(
                current.players["victim"].hp < 10000,
                "attack must land: {stale}"
            );
            assert_eq!(current.players["ally"].hp, 1000, "{stale}");
            assert_eq!(current.players["ally"].mp, 1000, "{stale}");
            assert!(current.players["ally"].effects.is_empty(), "{stale}");
            assert_eq!(
                state.db.read().await.characters.get(&3),
                before.as_ref(),
                "{stale}"
            );
        }
    }

    #[test]
    fn public_pk_matrix_protects_names_novices_parties_and_partners() {
        let mut a = json!({"name":"A","realm":1,"layer":1,"pk":{"mode":"peace"}});
        let mut b = json!({"name":"B","realm":1,"layer":1,"pkColor":0});
        assert!(!can_attack(&a, &b, false, false, false));
        a["pk"]["mode"] = json!("justice");
        assert!(!can_attack(&a, &b, false, false, false));
        b["pkColor"] = json!(1);
        assert!(can_attack(&a, &b, false, false, false));
        a["pk"]["mode"] = json!("party");
        b["pkColor"] = json!(0);
        assert!(can_attack(&a, &b, false, false, false));
        a["party"] = json!("p");
        b["party"] = json!("p");
        assert!(!can_attack(&a, &b, true, true, true));
        a["party"] = Value::Null;
        a["partner"] = json!("B");
        assert!(!can_attack(&a, &b, true, false, false));
        a["partner"] = Value::Null;
        a["pk"]["mode"] = json!("guild");
        a["guild"] = json!("g");
        b["guild"] = json!("g");
        assert!(!can_attack(&a, &b, false, false, false));
        b["guild"] = json!("h");
        assert!(can_attack(&a, &b, false, false, false));
        a["pk"]["mode"] = json!("vuc");
        assert!(!can_attack(&a, &b, false, false, false));
        assert!(can_attack(&a, &b, false, false, true));
        b["realm"] = json!(0);
        b["layer"] = json!(9);
        assert!(!can_attack(&a, &b, true, true, true));
    }

    #[tokio::test]
    async fn live_arena_uses_ephemeral_opponent_and_keeps_persistent_combat_state() {
        let (state, _, tx, _rx) = fixture().await;
        let room = state.get_or_create_room(super::super::arena::MAP, 1).await;
        let now = Utc::now().timestamp_millis();
        let instance = "a1-fixture";
        let (owner, mut foe) = {
            let db = state.db.read().await;
            (db.characters[&1].clone(), db.characters[&2].clone())
        };
        foe["pk"]["mode"] = json!("peace");
        foe["name"] = json!("ArenaOpponent");
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["map"] = json!(super::super::arena::MAP);
            ch["instance"] = json!(instance);
            ch["pk"]["mode"] = json!("peace");
        }
        {
            let mut r = room.write().await;
            r.room_id = format!("room_luanKiemDai_{instance}_1");
            for (id, aid, name, x) in [
                ("attacker", 1, "A", 11.5),
                ("arena_bot_fixture", 0, "ArenaOpponent", 12.0),
            ] {
                let mut p = test_support::player(aid, tx.clone());
                p.session_id = id.into();
                p.name = name.into();
                p.x = x;
                p.hp = 10000;
                p.max_hp = 10000;
                p.mp = 10000;
                p.max_mp = 10000;
                r.players.insert(id.into(), p);
            }
            r.arena = Some(super::super::arena::ArenaBattle {
                owner: 1,
                owner_sid: "attacker".into(),
                foe_sid: "arena_bot_fixture".into(),
                instance: instance.into(),
                attacker: owner,
                foe,
                starts_at: now + 10000,
                ends_at: now + 100000,
                settled: false,
                return_at: 0,
                announced: false,
                last_ai_at: 0,
                ai_step: 0,
            });
        }
        let before = state.db.read().await.characters.clone();
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("arena_bot_fixture".into()),
        )
        .await;
        assert_eq!(room.read().await.players["arena_bot_fixture"].hp, 10000);
        room.write().await.arena.as_mut().unwrap().starts_at = now - 1000;
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("arena_bot_fixture".into()),
        )
        .await;
        assert!(room.read().await.players["arena_bot_fixture"].hp < 10000);
        assert!(room.read().await.players["attacker"].mp < 10000);
        {
            let mut r = room.write().await;
            r.players
                .get_mut("arena_bot_fixture")
                .unwrap()
                .effects
                .clear();
        }
        execute_pvp_skill(
            &state,
            &room,
            "arena_bot_fixture",
            0,
            &tx,
            "th_loiDinh",
            Some("attacker".into()),
        )
        .await;
        assert!(room.read().await.players["attacker"].hp < 10000);
        assert_eq!(state.db.read().await.characters, before);
        assert!(!state.db.read().await.characters.contains_key(&0));
    }

    #[tokio::test]
    async fn disabled_ordinary_pvp_preserves_resources_and_blocks_queued_hits() {
        let (state, room, tx, _rx) = fixture().await;
        state.config.write().await.combat.pvp_enabled = false;
        let before = state.db.read().await.characters.clone();
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("victim".into()),
        )
        .await;
        assert_eq!(room.read().await.players["victim"].hp, 10000);
        assert_eq!(state.db.read().await.characters, before);
        let def = state.skills_catalog["th_loiDinh"].clone();
        let mut r = room.write().await;
        assert!(
            !apply_pvp_hits(
                &state,
                &mut r,
                "attacker",
                1,
                "th_loiDinh",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                Utc::now().timestamp_millis()
            )
            .await
        );
        assert_eq!(r.players["victim"].hp, 10000);
    }

    #[tokio::test]
    async fn real_player_cast_charges_once_obeys_cooldown_and_uses_client_fx_schema() {
        let (state, room, tx, mut rx) = fixture().await;
        assert!(
            execute_pvp_skill(
                &state,
                &room,
                "attacker",
                1,
                &tx,
                "th_loiDinh",
                Some("victim".into())
            )
            .await
        );
        let p = room.read().await;
        let hp = p.players["victim"].hp;
        let mp = p.players["attacker"].mp;
        assert!(hp < 10000);
        assert!(mp < 10000);
        assert!(p.players["victim"].effects.contains_key("stun"));
        drop(p);
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("victim".into()),
        )
        .await;
        let p = room.read().await;
        assert_eq!(p.players["victim"].hp, hp);
        assert_eq!(p.players["attacker"].mp, mp);
        drop(p);
        assert_eq!(state.db.read().await.characters[&2]["hp"], hp);
        let mut saw_hit = false;
        while let Ok(s) = rx.try_recv() {
            let p: Value = serde_json::from_str(&s).unwrap();
            assert_ne!(p["_op"], "fx");
            if p["type"] == "fx" {
                saw_hit |= p["data"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|e| e["k"] == "hit" && e["to"] == "victim");
            }
        }
        assert!(saw_hit);
    }

    #[tokio::test]
    async fn multihits_recheck_geometry_room_and_caster_life_without_another_mana_cost() {
        let (state, room, tx, _) = fixture().await;
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_vanKiem",
            Some("victim".into()),
        )
        .await;
        let (mp, hp, pulses) = {
            let r = room.read().await;
            (
                r.players["attacker"].mp,
                r.players["victim"].hp,
                r.skill_pulses.clone(),
            )
        };
        assert_eq!(pulses.len(), 7);
        room.write().await.players.get_mut("victim").unwrap().x = 30.0;
        execute_pvp_pulse(&state, &room, &pulses[0]).await;
        assert_eq!(room.read().await.players["victim"].hp, hp);
        room.write().await.players.get_mut("victim").unwrap().x = 12.0;
        execute_pvp_pulse(&state, &room, &pulses[1]).await;
        let hp = room.read().await.players["victim"].hp;
        assert!(hp < 10000);
        assert_eq!(room.read().await.players["attacker"].mp, mp);
        state.db.write().await.characters.get_mut(&2).unwrap()["map"] = json!("vanKhe");
        execute_pvp_pulse(&state, &room, &pulses[2]).await;
        assert_eq!(room.read().await.players["victim"].hp, hp);
        state.db.write().await.characters.get_mut(&2).unwrap()["map"] = json!("bichThao");
        room.write().await.players.get_mut("attacker").unwrap().hp = 0;
        execute_pvp_pulse(&state, &room, &pulses[3]).await;
        assert_eq!(room.read().await.players["victim"].hp, hp);
        room.write().await.players.remove("victim");
        assert!(execute_pvp_pulse(&state, &room, &pulses[4]).await);
    }

    #[tokio::test]
    async fn safe_maps_and_party_rejection_preserve_mana_and_hp() {
        let (state, room, tx, _) = fixture().await;
        for map in ["vanKhe", "lacPhong"] {
            room.write().await.map_id = map.into();
            state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!(map);
            state.db.write().await.characters.get_mut(&2).unwrap()["map"] = json!(map);
            execute_pvp_skill(
                &state,
                &room,
                "attacker",
                1,
                &tx,
                "th_loiDinh",
                Some("victim".into()),
            )
            .await;
            assert_eq!(room.read().await.players["attacker"].mp, 10000);
            assert_eq!(room.read().await.players["victim"].hp, 10000);
        }
        room.write().await.map_id = "bichThao".into();
        for id in [1, 2] {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&id).unwrap();
            ch["map"] = json!("bichThao");
            ch["party"] = json!("same");
        }
        execute_pvp_skill(
            &state,
            &room,
            "attacker",
            1,
            &tx,
            "th_loiDinh",
            Some("victim".into()),
        )
        .await;
        assert_eq!(room.read().await.players["attacker"].mp, 10000);
        assert_eq!(room.read().await.players["victim"].hp, 10000);
    }

    #[tokio::test]
    async fn overworld_lethal_hit_commits_bounty_and_rank_once_and_rolls_back_together() {
        let (state, room, _tx, mut rx) = fixture().await;
        let now = Utc::now().timestamp_millis();
        let def = json!({"power":100,"shape":{"kind":"single"},"range":5,"element":"kim"});
        let before_stones;
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&2).unwrap()["pkColor"] = json!(1);
            let mut owner = db.characters[&1].clone();
            owner["name"] = json!("BountyOwner");
            owner["svBounties"] = json!([{"target":2,"total":137,"endsAt":now+60_000}]);
            db.characters.insert(3, owner);
            before_stones = db.characters[&1]["linhThach"].as_i64().unwrap_or(0);
        }
        room.write().await.players.get_mut("victim").unwrap().hp = 1;
        state.save_db().await.unwrap();
        let before = serde_json::to_value(&*state.db.read().await).unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        {
            let mut r = room.write().await;
            assert!(
                !apply_pvp_hits(
                    &state,
                    &mut r,
                    "attacker",
                    1,
                    "test",
                    &def,
                    1,
                    12.0,
                    16.5,
                    0.0,
                    1,
                    Some("victim"),
                    now
                )
                .await
            );
            assert_eq!(r.players["victim"].hp, 1);
        }
        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            before
        );
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(blocked).unwrap();
        {
            let mut r = room.write().await;
            assert!(
                apply_pvp_hits(
                    &state,
                    &mut r,
                    "attacker",
                    1,
                    "test",
                    &def,
                    1,
                    12.0,
                    16.5,
                    0.0,
                    1,
                    Some("victim"),
                    now + 80
                )
                .await
            );
            assert_eq!(r.players["victim"].hp, 0);
            assert!(
                !apply_pvp_hits(
                    &state,
                    &mut r,
                    "attacker",
                    1,
                    "test",
                    &def,
                    1,
                    12.0,
                    16.5,
                    0.0,
                    1,
                    Some("victim"),
                    now + 160
                )
                .await
            );
        }
        let committed = state.db.read().await.characters.clone();
        assert_eq!(committed[&1]["record"]["pkKills"], 1);
        assert_eq!(
            committed[&1]["record"]["hiepKills"], 1,
            "red victim plus paid bounty counts as one justice kill"
        );
        assert_eq!(committed[&1]["linhThach"], before_stones + 137);
        assert!(committed[&3]["svBounties"].as_array().unwrap().is_empty());
        let restarted = AppState::load_with_catalog_overrides(
            state.base_dir.clone(),
            crate::catalog::test_documents(),
        )
        .unwrap();
        assert_eq!(restarted.db.read().await.characters, committed);
    }

    #[tokio::test]
    async fn shields_absorb_damage_and_reflection_uses_only_lost_hp_and_can_kill() {
        let (state, room, _, mut rx) = fixture().await;
        let now = Utc::now().timestamp_millis();
        let def = json!({"power":100,"shape":{"kind":"single"},"range":5,"element":"kim"});
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("victim").unwrap();
            effects::apply(
                state.as_ref(),
                &mut p.effects,
                &json!({"id":"shield","shieldPct":1.0,"durationMs":8000}),
                1,
                100000,
                now,
            );
            apply_pvp_hits(
                &state,
                &mut r,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now,
            )
            .await;
            assert_eq!(r.players["victim"].hp, 10000);
        }
        state.db.write().await.characters.get_mut(&2).unwrap()["stats"]["reflect"] = json!(0.5);
        {
            let mut r = room.write().await;
            r.players.get_mut("victim").unwrap().effects.clear();
            r.players.get_mut("victim").unwrap().hp = 1;
            r.players.get_mut("attacker").unwrap().hp = 1;
            apply_pvp_hits(
                &state,
                &mut r,
                "attacker",
                1,
                "test",
                &def,
                1,
                12.0,
                16.5,
                0.0,
                1,
                Some("victim"),
                now,
            )
            .await;
            assert_eq!(r.players["victim"].hp, 0);
            assert_eq!(r.players["attacker"].hp, 0);
            assert_eq!(r.players["victim"].dead_at, now);
            assert_eq!(r.players["attacker"].dead_at, now);
            assert!(r.players["victim"].effects.is_empty());
        }
        let mut death = 0;
        while let Ok(s) = rx.try_recv() {
            let p: Value = serde_json::from_str(&s).unwrap();
            if p["type"] == "died" {
                death += 1;
            }
        }
        assert_eq!(death, 2);
        let db = state.db.read().await;
        assert_eq!(db.characters[&2]["hp"], 0);
        assert_eq!(db.characters[&1]["record"]["pkKills"], 1);
        assert_eq!(db.characters[&2]["record"]["pkKills"], 1);
    }

    /// Exercise committed casts and the scheduled-pulse dispatcher with an
    /// isolated catalogue probe and the existing transport/PK fixture.
    async fn pipeline_runtime_probe(offensive: bool, transformed: bool, delayed: bool) -> Value {
        let (state, room, _tx, _) = fixture().await;
        let mut pipeline_state: Arc<AppState> = state.into();
        let pipeline_room = room;
        let pipeline_sid = ("attacker").to_string();
        let skill_id = "__pipeline_runtime_probe";
        let traits = if transformed {
            if offensive {
                json!(["cuong", "toc"])
            } else {
                json!(["cuong", "truong"])
            }
        } else {
            json!([])
        };
        let raw_definition = json!({
            "id":skill_id,"name":"Pipeline probe","sect":"thaiHu","type":"active",
            "mp":10,"cooldownMs":1000,"range":20.0,"needTarget":offensive,
            "shape":if offensive {json!({"kind":"single"})} else {json!({"kind":"circle","radius":12.0,"at":"self"})},
            "power":if offensive {1.0} else {0.0},"heal":if offensive {0.0} else {0.01},
            "traits":traits,"hits":if delayed {2} else {1},"hitDelayMs":10,
            "effects":if offensive {json!([])} else {json!([{"id":"regen","to":"self","durationMs":1000,"power":0.01}])}
        });
        Arc::get_mut(&mut pipeline_state)
            .expect("isolated fixture state")
            .skills_catalog
            .insert(skill_id.to_string(), raw_definition.clone());
        let catalog_before = pipeline_state.skills_catalog.clone();
        pipeline_state.config.write().await.combat.pvp_enabled = true;
        let (account_id, target_id, tx, map) = {
            let mut room = pipeline_room.write().await;
            room.skill_pulses.clear();
            let target = room
                .players
                .keys()
                .find(|id| id.as_str() != pipeline_sid.as_str())
                .cloned()
                .expect("second player");
            let map = room.map_id.clone();
            for player in room.players.values_mut() {
                player.hp = if offensive { 1_000_000 } else { 100 };
                player.max_hp = 1_000_000;
                player.mp = 1_000_000;
                player.max_mp = 1_000_000;
                player.dead_at = 0;
                player.x = 0.0;
                player.y = 0.0;
                player.effects.clear();
                player.skill_cooldowns.clear();
                player.last_attack_at = 0;
                player.sect = "thaiHu".to_string();
                player.target_id = None;
            }
            let p = &room.players[&pipeline_sid];
            (p.account_id, target, p.tx.clone(), map)
        };
        {
            let mut db = pipeline_state.db.write().await;
            for ch in db.characters.values_mut() {
                ch["map"] = json!(map.clone());
                ch["sect"] = json!("thaiHu");
                ch["hp"] = json!(if offensive { 1_000_000 } else { 100 });
                ch["mp"] = json!(1_000_000);
                ch["skills"] = json!({});
                ch["cooldowns"] = json!({});
                ch["lastCombatAt"] = json!(0);
                ch["tamPhap"] = json!({"cur":0,"pages":[{}]});
                ch["bienThuc"] = json!({});
                ch["stats"] = json!({"atk":1000,"matk":1000,"def":0,"mdef":0,"hit":1000000000.0,"dodge":0.0,
                    "crit":0.0,"critRes":1000000.0,"evade":0.0,"block":0.0,"aspd":1.0,"cdr":0.0,
                    "healOut":0.0,"healPct":0.0,"maxHp":1_000_000,"maxMp":1_000_000});
            }
            let ch = db.characters.get_mut(&account_id).unwrap();
            ch["skills"][skill_id] = json!(15);
            if transformed {
                ch["tamPhap"] = json!({"cur":0,"pages":[{"thuatDao":1,"tuyetSat":1}]});
                if offensive {
                    ch["bienThuc"][skill_id] = json!(0);
                }
            }
        }
        let hp_before = pipeline_room.read().await.players[&pipeline_sid].hp;
        let target_before = pipeline_room.read().await.players[&target_id].hp;
        if offensive {
            assert!(
                execute_pvp_skill(
                    &pipeline_state,
                    &pipeline_room,
                    &pipeline_sid,
                    account_id,
                    &tx,
                    skill_id,
                    Some(target_id.clone())
                )
                .await
            );
        } else {
            combat::execute_skill_cast(
                &pipeline_state,
                &pipeline_room,
                &pipeline_sid,
                account_id,
                &tx,
                skill_id,
                None,
            )
            .await;
        }
        let at = pipeline_state.db.read().await.characters[&account_id]["lastCombatAt"]
            .as_i64()
            .unwrap();
        assert!(at > 0, "must commit actual cast");
        let (heal, damage, mp, cd, regen, snapshot) = {
            let room = pipeline_room.read().await;
            let p = &room.players[&pipeline_sid];
            (
                p.hp - hp_before,
                target_before - room.players[&target_id].hp,
                1_000_000 - p.mp,
                p.skill_cooldowns.get(skill_id).copied().unwrap_or(0) - at,
                p.effects
                    .get("regen")
                    .map(|effect| effect.until - at)
                    .unwrap_or(0),
                room.skill_pulses.first().cloned(),
            )
        };
        let mut pulse_damage = 0;
        if delayed {
            let pulse = snapshot.expect("real multihit pulse");
            assert_eq!(pulse.learned_level, Some(15));
            let expected = {
                let db = pipeline_state.db.read().await;
                super::super::skill_pipeline::resolve_for_character(
                    &raw_definition,
                    &db.characters[&account_id],
                    false,
                )
            };
            assert_eq!(
                pulse.definition,
                Some(expected),
                "resolved definition frozen"
            );
            {
                let mut db = pipeline_state.db.write().await;
                let ch = db.characters.get_mut(&account_id).unwrap();
                ch["skills"][skill_id] = json!(1);
                ch["tamPhap"] = json!({"cur":0,"pages":[{}]});
                ch["bienThuc"] = json!({});
            }
            let target_hp = pipeline_room.read().await.players[&target_id].hp;
            combat::execute_pending_pulses(
                &pipeline_state,
                &pipeline_room,
                Utc::now().timestamp_millis() + 1000,
            )
            .await;
            let room = pipeline_room.read().await;
            pulse_damage = target_hp - room.players[&target_id].hp;
            assert_eq!(
                1_000_000 - room.players[&pipeline_sid].mp,
                mp,
                "no second MP charge"
            );
            assert_eq!(
                room.players[&pipeline_sid].skill_cooldowns[skill_id] - at,
                cd,
                "no second cooldown charge"
            );
            assert!(room.skill_pulses.is_empty());
        }
        assert_eq!(
            pipeline_state.skills_catalog, catalog_before,
            "catalog unchanged"
        );
        json!({"heal":heal,"damage":damage,"mp":mp,"cd":cd,"regen":regen,"pulse":pulse_damage})
    }

    #[tokio::test]
    async fn pipeline_runtime_pve_heal_cost_cooldown_and_effects() {
        let base = pipeline_runtime_probe(false, false, false).await;
        let changed = pipeline_runtime_probe(false, true, false).await;
        let heal = base["heal"].as_i64().unwrap();
        let new_heal = changed["heal"].as_i64().unwrap();
        assert!(heal > 0);
        assert!(
            (new_heal as f64 - heal as f64 * 1.2).abs() <= 2.0,
            "{base} -> {changed}"
        );
        assert!(changed["mp"].as_i64().unwrap() > base["mp"].as_i64().unwrap());
        assert_eq!(base["cd"], 1000);
        assert_eq!(changed["cd"], 800);
        let base_regen = base["regen"].as_i64().unwrap();
        let changed_regen = changed["regen"].as_i64().unwrap();
        assert!(base_regen > 0);
        assert!(
            (changed_regen as f64 - base_regen as f64 * 1.4).abs() <= 1.0,
            "Trường must extend the same-level baseline duration by 40%: {base_regen} -> {changed_regen}"
        );
    }

    #[tokio::test]
    async fn pipeline_runtime_pvp_power_and_frozen_pulse() {
        let base = pipeline_runtime_probe(true, false, true).await;
        let changed = pipeline_runtime_probe(true, true, true).await;
        assert!(base["damage"].as_i64().unwrap() > 0);
        assert!(
            changed["damage"].as_i64().unwrap() > base["damage"].as_i64().unwrap(),
            "{base} -> {changed}"
        );
        assert_eq!(base["cd"], 1000);
        assert_eq!(changed["cd"], 884);
        for result in [&base, &changed] {
            let first = result["damage"].as_i64().unwrap() as f64;
            let pulse = result["pulse"].as_i64().unwrap() as f64;
            assert!(
                pulse >= first * 0.8 && pulse <= first * 1.25,
                "pulse must use frozen definition and level once: {result}"
            );
        }
    }
}
