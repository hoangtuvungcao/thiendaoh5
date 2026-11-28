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
    if room.map_id == super::arena::MAP {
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
fn execute_pvp_skill_in_db(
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
    let Some(p) = room.players.get(sid).filter(|p| p.account_id == account_id) else {
        return true;
    };
    let target_id = target_arg.or_else(|| p.target_id.clone());
    let Some(target_id) = target_id.filter(|id| room.players.contains_key(id)) else {
        return false;
    };
    if room.map_id != super::arena::MAP && !pvp_enabled {
        return true;
    }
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
        || protected_map(state, &room)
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
    let eligible = super::arena::can_attack(&room, sid, &target_id, now)
        .unwrap_or_else(|| can_attack(&source_ch, &target_ch, false, false, false));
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
    let cdr = (number(&source_ch["stats"], "cdr")
        + effects::modifier(state, &p.effects, "cdr", now))
    .clamp(0.0, 0.9);
    let cooldown = ((number(def, "cooldownMs") * (1.0 - cdr)).round() as i64).max(global);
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
                db.characters
                    .get(&p.account_id)
                    .is_none_or(|target| can_support(&source_ch, target))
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
        &mut room, sid, account_id, skill_id, def, skill_lv, cx, cy, now,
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
    apply_pvp_hits_in_transaction(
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
    let Some(target) = pulse
        .target
        .as_deref()
        .and_then(|id| id.strip_prefix("pvp:"))
    else {
        return false;
    };
    if room.map_id != super::arena::MAP && !pvp_enabled {
        return true;
    }
    let now = Utc::now().timestamp_millis();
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
    apply_pvp_hits_in_transaction(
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
    if room.map_id != super::arena::MAP && !state.config.read().await.combat.pvp_enabled {
        return false;
    }
    let committed = crate::ws::commit_room_change(state, room, |db, pending| {
        let hit = apply_pvp_hits_in_transaction(
            state, pending, db, sid, account_id, _skill_id, def, skill_lv, x, y, dir, combo_step,
            primary, now,
        );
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
    if protected_map(state, room) || !offensive(def) {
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
    let mut targets = {
        room.players
            .iter()
            .filter_map(|(id, p)| {
                let ch = super::arena::fighter_character(room, id)
                    .or_else(|| db.characters.get(&p.account_id).cloned())?;
                let eligible = super::arena::can_attack(room, sid, id, now)
                    .unwrap_or_else(|| can_attack(&source_ch, &ch, false, false, false));
                if id == sid
                    || p.hp <= 0
                    || p.dead_at != 0
                    || !valid_player(state, room, p, &ch)
                    || !eligible
                {
                    return None;
                }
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
                inside.then(|| (id.clone(), ch))
            })
            .collect::<Vec<_>>()
    };
    targets.sort_by(|a, b| a.0.cmp(&b.0));
    let mut events = Vec::new();
    let mut total_lost = 0i64;
    let mut reflected = 0i64;
    let mut changed = Vec::new();
    for (id, ch) in targets {
        let Some(p) = room.players.get_mut(&id) else {
            continue;
        };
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
        let defense = number(&ch["stats"], defense_key)
            * (1.0
                + effects::modifier(
                    state,
                    &p.effects,
                    if magical { "resPct" } else { "defPct" },
                    now,
                ))
            .max(0.0)
            * (1.0 - skill_pen.clamp(0.0, 1.0));
        let crit_mult = if critical {
            effects::critical_multiplier(stat("critDmg"), target_stat("critDmgRes"))
        } else {
            1.0
        };
        let pvp = (1.0 + stat("pvpDmgPct")).max(0.0) * (1.0 + target_stat("pvpTakenPct")).max(0.1);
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
        p.hp = (p.hp - residual).max(0);
        p.meditate = false;
        total_lost = total_lost.saturating_add(lost);
        reflected = reflected.saturating_add(effects::reflected_damage(lost, reflect, false));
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
                    effects::apply_from(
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
                }
            }
        }
        events.push(json!({"k":"hit","from":sid,"to":id,"dmg":residual,"absorbed":damage.saturating_sub(residual).max(0),
            "crit":critical,"el":combat::normalize_base_element(element),"elem":element}));
        mark_dead(p, &source_name, now, &mut events);
        changed.push(id);
    }
    if total_lost > 0 {
        if let Some(p) = room.players.get_mut(sid) {
            let heal = ((total_lost as f64)
                * (stat("lifesteal") + number(def, "drain")).clamp(0.0, 1.0)
                * (1.0 + stat("healPct")).max(0.0))
            .round() as i64;
            p.hp = p.hp.saturating_add(heal).min(p.max_hp);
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
                p.hp = p.hp.saturating_sub(residual).max(0);
                events.push(json!({"k":"hit","to":sid,"dmg":residual,"by":"reflect"}));
                mark_dead(p, "Phản đòn", now, &mut events);
            }
        }
    }
    // Support effects may have changed even if every enemy dodged.
    changed.push(sid.into());
    changed.sort();
    changed.dedup();
    let mut patches = serde_json::Map::new();
    if room.map_id != super::arena::MAP && total_lost > 0 {
        if let Some(ch) = db.characters.get_mut(&account_id) {
            super::cultivation::gain_combat_energy(ch, now);
        }
        let victims: Vec<_> = room
            .players
            .iter()
            .filter(|(id, p)| id.as_str() != sid && p.dead_at == now && changed.contains(id))
            .map(|(_, p)| p.account_id)
            .collect();
        for victim in victims {
            super::social_economy::record_pvp_kill(state, db, account_id, victim, now);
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

    #[tokio::test]
    async fn pvp_storage_failure_preserves_costs_vitals_and_suppresses_hit_packets() {
        let (state, room, tx, mut rx) = fixture().await;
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
        assert_eq!(current.players["attacker"].hp, 10000);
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
        assert_eq!(state.db.read().await.characters[&2]["hp"], 0);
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
