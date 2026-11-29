//! Runtime for catalogue zones. Public room state contains only the visual
//! envelope; the frozen skill definition stays in the private pulse queue.
use super::SkillPulse;
use crate::state::{AppState, MapRoom};
use crate::ws::broadcast_room_packet;
use serde_json::{json, Value};
use std::collections::HashSet;
#[cfg(test)]
use std::sync::Arc;
#[cfg(test)]
use tokio::sync::RwLock;

pub(super) fn pulse_id(pulse: &SkillPulse) -> Option<&str> {
    pulse.definition.as_ref()?.get("_zonePulse")?.as_str()
}

fn update_altar(definition: &mut Value, visual: &mut Value) {
    let altar = &definition["_altarState"];
    let waters = altar["waters"].as_i64().unwrap_or(0);
    let level = altar["diaMach"].as_i64().unwrap_or(0).max(0);
    // Public biNgan.js: three/seven waters, or two/five with Địa Mạch;
    // tiers multiply healing/damage by 1, 4/3, 5/3 and add 0/.5/1 tiles.
    let (second, third) = if level > 0 { (2, 5) } else { (3, 7) };
    let tier = if waters >= third {
        3
    } else if waters >= second {
        2
    } else {
        1
    };
    let multiplier = 1.0 + (tier - 1) as f64 / 3.0;
    let radius = altar["baseRadius"].as_f64().unwrap_or(3.0)
        + if level > 0 { 0.5 } else { 0.0 }
        + (tier - 1) as f64 * 0.5;
    let power =
        altar["basePower"].as_f64().unwrap_or(0.0) * multiplier * (1.0 + 0.02 * level as f64);
    let heal = altar["baseHeal"].as_f64().unwrap_or(0.0) * multiplier;
    definition["shape"]["radius"] = json!(radius);
    definition["power"] = json!(power);
    definition["heal"] = json!(heal);
    definition["_altarState"]["tier"] = json!(tier);
    if tier == 3 && level > 0 {
        let specs = definition["effects"].as_array_mut().unwrap();
        if !specs.iter().any(|spec| spec["_altarAutoMark"] == true) {
            // Public biNgan.js exports a .34 chance for the mature Địa
            // Mạch altar; Tục Mệnh keeps its public eight-second lifetime.
            specs.push(json!({"id":"tucMenh","to":"allies","durationMs":8000,
                "stacks":1,"chance":0.34,"_altarAutoMark":true}));
        }
    }
    visual["r"] = json!(radius);
    visual["fx"] = json!(format!("bnAltar{tier}"));
}

/// An accepted healing cast waters only the caster's own live altar while
/// they stand inside it. Full-health casts count; periodic healing does not.
pub(super) fn water_owned_altar(room: &mut MapRoom, sid: &str, now: i64) {
    water_altar(room, sid, now, true);
}

pub(super) fn water_altar_on_kill(room: &mut MapRoom, sid: &str, now: i64) {
    water_altar(room, sid, now, false);
}

fn water_altar(room: &mut MapRoom, sid: &str, now: i64, require_owner_inside: bool) {
    let Some(source) = room.players.get(sid) else {
        return;
    };
    let (x, y) = (source.x, source.y);
    let mut patches = serde_json::Map::new();
    for pulse in &mut room.skill_pulses {
        if pulse.session_id != sid {
            continue;
        }
        let Some(definition) = pulse.definition.as_mut() else {
            continue;
        };
        if !definition["_altarState"].is_object() {
            continue;
        }
        let Some(id) = definition["_zonePulse"].as_str().map(str::to_owned) else {
            continue;
        };
        let Some(visual) = room
            .zones
            .get_mut(&id)
            .filter(|visual| visual["owner"] == sid && visual["ends"].as_i64().unwrap_or(0) > now)
        else {
            continue;
        };
        let Some((cx, cy, radius)) = visual["x"]
            .as_f64()
            .zip(visual["y"].as_f64())
            .zip(visual["r"].as_f64())
            .map(|((cx, cy), radius)| (cx, cy, radius))
        else {
            continue;
        };
        if ![x, y, cx, cy, radius].iter().all(|n| n.is_finite())
            || (require_owner_inside && (x - cx).hypot(y - cy) > radius)
        {
            continue;
        }
        let before = visual.clone();
        let waters = definition["_altarState"]["waters"]
            .as_i64()
            .unwrap_or(0)
            .saturating_add(1);
        definition["_altarState"]["waters"] = json!(waters);
        definition["_altarState"]["awayAt"] = Value::Null;
        update_altar(definition, visual);
        if *visual != before {
            patches.insert(id, visual.clone());
        }
    }
    if !patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","zones":patches}));
    }
}

fn advance_altars(room: &mut MapRoom, now: i64) {
    for pulse in &mut room.skill_pulses {
        let Some(definition) = pulse.definition.as_mut() else {
            continue;
        };
        if !definition["_altarState"].is_object() {
            continue;
        }
        let Some(id) = definition["_zonePulse"].as_str() else {
            continue;
        };
        let (Some(visual), Some(owner)) =
            (room.zones.get_mut(id), room.players.get(&pulse.session_id))
        else {
            continue;
        };
        let (Some(x), Some(y), Some(radius)) = (
            visual["x"].as_f64(),
            visual["y"].as_f64(),
            visual["r"].as_f64(),
        ) else {
            continue;
        };
        let inside = [x, y, radius, owner.x, owner.y]
            .iter()
            .all(|n| n.is_finite())
            && (owner.x - x).hypot(owner.y - y) <= radius;
        if inside {
            definition["_altarState"]["awayAt"] = Value::Null;
        } else if let Some(away) = definition["_altarState"]["awayAt"].as_i64() {
            // Public biNgan.js gives the owner five seconds to return.
            if now.saturating_sub(away) >= 5000 {
                visual["ends"] = json!(now);
            }
        } else {
            definition["_altarState"]["awayAt"] = json!(now);
        }
    }
}

pub(crate) fn schedule_skill_zone(
    room: &mut MapRoom,
    sid: &str,
    account_id: u64,
    skill_id: &str,
    def: &Value,
    learned_level: i64,
    target_x: f64,
    target_y: f64,
    now: i64,
    source_character: &Value,
) {
    let Some(zone) = def.get("zone").filter(|zone| zone.is_object()) else {
        return;
    };
    let duration = zone["durationMs"].as_i64().unwrap_or(0);
    let tick = zone["tickMs"].as_i64().unwrap_or(0);
    let radius = zone["radius"].as_f64().unwrap_or(0.0);
    if duration <= 0 || tick <= 0 || !radius.is_finite() || radius <= 0.0 {
        return;
    }
    let Some(source) = room.players.get(sid) else {
        return;
    };
    let (x, y) = if def["shape"]["at"] == "self" {
        (source.x, source.y)
    } else {
        (target_x, target_y)
    };
    if !x.is_finite() || !y.is_finite() {
        return;
    }
    // The public altar description explicitly permits one altar per owner.
    let mut removed = Vec::new();
    if def["altar"] == true {
        room.zones.retain(|id, existing| {
            let replace = id.starts_with("skill-zone:")
                && existing["owner"] == sid
                && existing["fx"]
                    .as_str()
                    .is_some_and(|fx| fx.starts_with("bnAltar"));
            if replace {
                removed.push(id.clone());
            }
            !replace
        });
    }
    let id = format!("skill-zone:{}", uuid::Uuid::new_v4());
    let ends = now.saturating_add(duration);
    let mut visual = json!({"owner":sid,"x":x,"y":y,"r":radius,"fx":zone["fx"],"ends":ends});
    let mut definition = def.clone();
    let object = definition.as_object_mut().unwrap();
    // Never replay direct-cast payloads from a periodic zone pulse.
    for key in [
        "basic",
        "zone",
        "summon",
        "raise",
        "meteors",
        "leap",
        "bloom",
        "cleanse",
        "ally",
        "heal",
        "drain",
        "hits",
        "hitDelayMs",
    ] {
        object.remove(key);
    }
    let mut specs = zone["effects"].as_array().cloned().unwrap_or_default();
    specs.extend(zone["allies"].as_array().cloned().unwrap_or_default());
    object.insert("needTarget".into(), json!(false));
    object.insert(
        "shape".into(),
        json!({"kind":"circle","at":"target","radius":radius}),
    );
    object.insert("power".into(), json!(zone["power"].as_f64().unwrap_or(0.0)));
    object.insert("heal".into(), json!(zone["heal"].as_f64().unwrap_or(0.0)));
    object.insert("effects".into(), json!(specs));
    object.insert("_zonePulse".into(), json!(id));
    if zone["dv"].is_number() {
        object.insert("_zoneBossK".into(), zone["bossK"].clone());
    }
    object.insert("_zoneTickMs".into(), json!(tick));
    object.insert("_zoneX".into(), json!(x));
    object.insert("_zoneY".into(), json!(y));
    if def["altar"] == true {
        let level = if source_character["sect"] == "biNgan" {
            source_character["skills"]["bn_diaMach"]
                .as_i64()
                .unwrap_or(0)
                .max(0)
        } else {
            0
        };
        object.insert(
            "_altarState".into(),
            json!({"waters":0,"tier":1,"diaMach":level,"awayAt":null,
                "baseRadius":radius,"basePower":zone["power"],"baseHeal":zone["heal"]}),
        );
        update_altar(&mut definition, &mut visual);
    }
    room.zones.insert(id.clone(), visual.clone());
    room.skill_pulses.push(SkillPulse {
        session_id: sid.into(),
        account_id,
        skill_id: skill_id.into(),
        target: None,
        center_x: x,
        center_y: y,
        dir: 0.0,
        execute_at: now,
        definition: Some(definition),
        learned_level: Some(learned_level),
    });
    broadcast_room_packet(
        room,
        &json!({"_op":"patch","zones":{id:visual},"removedZones":removed}),
    );
}

#[cfg(test)]
pub(super) async fn take_ready(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    now: i64,
) -> Vec<SkillPulse> {
    let mut room = room_arc.write().await;
    let db = state.db.read().await;
    take_ready_in_db(state, &db, &mut room, now)
}

pub(super) fn take_ready_in_db(
    state: &AppState,
    db: &crate::state::PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Vec<SkillPulse> {
    super::payloads::advance(room, now);
    advance_altars(room, now);
    let owners = room
        .zones
        .iter()
        .filter(|(id, _)| id.starts_with("skill-zone:"))
        .filter_map(|(_, zone)| zone["owner"].as_str().map(str::to_owned))
        .collect::<HashSet<_>>();
    let valid_owners = if owners.is_empty() {
        HashSet::new()
    } else {
        room.players
            .iter()
            .filter(|(sid, _)| owners.contains(*sid))
            .filter_map(|(sid, player)| {
                let ch = super::super::arena::fighter_character(&room, sid)
                    .or_else(|| db.characters.get(&player.account_id).cloned())?;
                let arena_live = room.map_id != super::super::arena::MAP
                    || room
                        .arena
                        .as_ref()
                        .is_some_and(|battle| !battle.settled && now < battle.ends_at);
                (player.hp > 0
                    && player.dead_at == 0
                    && arena_live
                    && super::super::pvp::valid_player(state, &room, player, &ch))
                .then(|| sid.clone())
            })
            .collect::<HashSet<_>>()
    };
    let mut removed = Vec::new();
    room.zones.retain(|id, zone| {
        let keep = !id.starts_with("skill-zone:")
            || (zone["ends"].as_i64().unwrap_or(0) > now
                && zone["owner"]
                    .as_str()
                    .is_some_and(|sid| valid_owners.contains(sid)));
        if !keep {
            removed.push(id.clone());
        }
        keep
    });
    if !removed.is_empty() {
        broadcast_room_packet(&room, &json!({"_op":"patch","removedZones":removed}));
    }
    let pending = std::mem::take(&mut room.skill_pulses);
    let pending = pending.into_iter().filter(|pulse| {
        pulse_id(pulse).is_none_or(|id| {
            room.zones
                .get(id)
                .is_some_and(|zone| zone["owner"] == pulse.session_id)
        })
    });
    let (ready, later): (Vec<_>, Vec<_>) = pending.partition(|pulse| pulse.execute_at <= now);
    room.skill_pulses = later;
    // One live pulse after a delayed tick, then resume the original cadence.
    // Never replay a burst of missed/offline ticks or execute an expired zone.
    for pulse in &ready {
        let Some(id) = pulse_id(pulse) else {
            continue;
        };
        let tick = pulse.definition.as_ref().unwrap()["_zoneTickMs"]
            .as_i64()
            .unwrap_or(0);
        let ends = room.zones[id]["ends"].as_i64().unwrap_or(0);
        if tick > 0 {
            let steps = now
                .saturating_sub(pulse.execute_at)
                .saturating_div(tick)
                .saturating_add(1);
            let next_at = pulse.execute_at.saturating_add(tick.saturating_mul(steps));
            if next_at < ends {
                let mut next = pulse.clone();
                next.execute_at = next_at;
                room.skill_pulses.push(next);
            }
        }
    }
    ready
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;
    use tokio::sync::mpsc;

    async fn fixture(
        sect: &str,
        skill: &str,
    ) -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
    ) {
        let state = test_support::state();
        let mut ch = state
            .build_new_character(1, "Caster", sect, &json!({}), "kim")
            .await;
        ch["map"] = json!("bichThao");
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        ch["skills"][skill] = json!(1);
        ch["stats"] = json!({"maxHp":1000,"maxMp":1000,"patk":1000,"matk":1000,"crit":0,"critDmg":1.5,"hit":1,"aspd":1});
        ch["root"] = json!({});
        ch["lastCombatAt"] = json!(0);
        ch["cooldowns"] = json!({});
        state.db.write().await.characters.insert(1, ch);
        let room = state.get_or_create_room("bichThao", 1).await;
        let (tx, rx) = mpsc::unbounded_channel();
        let mut player = test_support::player(1, tx.clone());
        player.session_id = "caster".into();
        player.name = "Caster".into();
        player.sect = sect.into();
        player.realm = 1;
        player.hp = 1000;
        player.max_hp = 1000;
        player.mp = 1000;
        player.max_mp = 1000;
        {
            let mut r = room.write().await;
            let monster = r.monsters.values().next().unwrap().clone();
            r.monsters.clear();
            for (id, x) in [("inside", 12.), ("outside", 30.)] {
                let mut monster = monster.clone();
                monster.id = id.into();
                monster.x = x;
                monster.y = 16.5;
                monster.hp = 100000;
                monster.max_hp = 100000;
                monster.def = 0;
                monster.element = "hoa".into();
                monster.effects.clear();
                r.monsters.insert(id.into(), monster);
            }
            r.players.insert("caster".into(), player);
        }
        (state, room, tx, rx)
    }

    async fn cast(
        state: &Arc<AppState>,
        room: &Arc<RwLock<MapRoom>>,
        tx: &mpsc::UnboundedSender<String>,
        skill: &str,
    ) {
        super::super::execute_skill_cast(
            state,
            room,
            "caster",
            1,
            tx,
            skill,
            Some("inside".into()),
        )
        .await;
    }

    async fn add_player(
        state: &Arc<AppState>,
        room: &Arc<RwLock<MapRoom>>,
        tx: &mpsc::UnboundedSender<String>,
        aid: u64,
        sid: &str,
        x: f64,
        hostile: bool,
    ) {
        let mut ch = state
            .build_new_character(aid, sid, "thaiHu", &json!({}), "kim")
            .await;
        ch["map"] = json!("bichThao");
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        ch["stats"] = json!({"maxHp":1000,"def":0,"res":0,"crit":0,"dodge":0});
        ch["pk"]["mode"] = json!(if hostile { "party" } else { "peace" });
        let mut p = test_support::player(aid, tx.clone());
        p.session_id = sid.into();
        p.name = sid.into();
        p.realm = 1;
        p.x = x;
        p.hp = 100;
        p.max_hp = 1000;
        ch["hp"] = json!(p.hp);
        state.db.write().await.characters.insert(aid, ch);
        room.write().await.players.insert(sid.into(), p);
    }

    #[tokio::test]
    async fn zone_cast_ticks_at_fixed_ground_center_with_one_payment() {
        let (state, room, tx, _rx) = fixture("viemHoang", "vh_hoaLien").await;
        cast(&state, &room, &tx, "vh_hoaLien").await;
        let (now, paid_mp) = {
            let r = room.read().await;
            assert_eq!(r.zones.len(), 1);
            let visual = r.zones.values().next().unwrap();
            assert_eq!(visual["fx"], "fireLotus");
            assert_eq!(visual["owner"], "caster");
            assert_eq!(visual["x"], 12.);
            assert_eq!(visual["r"], 2.2);
            assert_eq!(
                visual.as_object().unwrap().len(),
                6,
                "private skill data must never enter room state"
            );
            assert_eq!(
                r.monsters["inside"].hp, 100000,
                "a zone-only cast cannot cause a fabricated direct hit"
            );
            assert!(r.players["caster"].mp < 1000);
            (r.skill_pulses[0].execute_at, r.players["caster"].mp)
        };
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        let hp = room.read().await.monsters["inside"].hp;
        assert!(hp < 100000);
        assert!(room.read().await.monsters["inside"]
            .effects
            .contains_key("burn"));
        let next = {
            let mut r = room.write().await;
            r.players.get_mut("caster").unwrap().x = 30.;
            r.players.get_mut("caster").unwrap().target_id = Some("inside".into());
            r.monsters.get_mut("inside").unwrap().x = 30.;
            r.monsters.get_mut("outside").unwrap().x = 12.;
            r.skill_pulses[0].execute_at
        };
        super::super::execute_pending_pulses(&state, &room, next + 1).await;
        let r = room.read().await;
        assert_eq!(
            r.monsters["inside"].hp, hp,
            "zone must not follow the selected monster or caster"
        );
        assert!(
            r.monsters["outside"].hp < 100000,
            "entering targets must be evaluated at each pulse"
        );
        assert_eq!(r.players["caster"].mp, paid_mp);
        assert_eq!(state.db.read().await.characters[&1]["mp"], paid_mp);
    }

    #[tokio::test]
    async fn zone_uses_frozen_transformed_definition_without_mutating_catalog() {
        let (state, room, tx, _rx) = fixture("viemHoang", "vh_hoaLien").await;
        let original = state.skills_catalog["vh_hoaLien"].clone();
        let expected = {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["skills"]["vh_hoaLien"] = json!(15);
            ch["bienThuc"]["vh_hoaLien"] = json!(1);
            crate::systems::skill_pipeline::resolve_for_character(&original, ch, false)
        };
        cast(&state, &room, &tx, "vh_hoaLien").await;
        let (now, frozen) = {
            let r = room.read().await;
            let pulse = &r.skill_pulses[0];
            let def = pulse.definition.as_ref().unwrap();
            assert_eq!(
                r.zones.values().next().unwrap()["r"],
                expected["zone"]["radius"]
            );
            assert_eq!(def["power"], expected["zone"]["power"]);
            assert_eq!(pulse.learned_level, Some(15));
            (pulse.execute_at, def.clone())
        };
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["skills"]["vh_hoaLien"] = json!(1);
            ch["bienThuc"]["vh_hoaLien"] = json!(0);
        }
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        let r = room.read().await;
        assert_eq!(r.skill_pulses[0].definition.as_ref(), Some(&frozen));
        assert_eq!(r.skill_pulses[0].learned_level, Some(15));
        assert!(r.monsters["inside"].hp < 100000);
        assert_eq!(state.skills_catalog["vh_hoaLien"], original);
    }

    #[tokio::test]
    async fn zone_cancellation_checks_death_room_session_disconnect_and_expiry() {
        for cause in [
            "death",
            "travel",
            "session",
            "disconnect",
            "expiry",
            "cancel",
        ] {
            let (state, room, tx, mut rx) = fixture("viemHoang", "vh_hoaLien").await;
            cast(&state, &room, &tx, "vh_hoaLien").await;
            let mut now = room.read().await.skill_pulses[0].execute_at + 1;
            room.write()
                .await
                .zones
                .insert("unrelated".into(), json!({"fx":"bonfire"}));
            match cause {
                "death" => room.write().await.players.get_mut("caster").unwrap().hp = 0,
                "travel" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!("vanKhe")
                }
                "session" => {
                    state.active_sessions.insert(1, "new-session".into());
                }
                "disconnect" => {
                    room.write().await.players.remove("caster");
                }
                "expiry" => now += 10000,
                "cancel" => room.write().await.zones.retain(|id, _| id == "unrelated"),
                _ => unreachable!(),
            }
            super::super::execute_pending_pulses(&state, &room, now).await;
            let r = room.read().await;
            assert_eq!(r.monsters["inside"].hp, 100000, "{cause}");
            assert!(r.skill_pulses.is_empty(), "{cause}");
            assert_eq!(r.zones.len(), 1, "{cause}");
            assert!(r.zones.contains_key("unrelated"));
            if !matches!(cause, "disconnect" | "cancel") {
                assert!(
                    std::iter::from_fn(|| rx.try_recv().ok())
                        .filter_map(|s| serde_json::from_str::<Value>(&s).ok())
                        .any(|v| v["removedZones"]
                            .as_array()
                            .is_some_and(|ids| !ids.is_empty())),
                    "{cause}: client must remove the expired visual"
                );
            }
        }
    }

    #[tokio::test]
    async fn zone_heal_and_ally_effects_use_ground_radius_without_direct_heal_passive() {
        let (state, room, tx, _rx) = fixture("biNgan", "bn_hoaHai").await;
        state.config.write().await.combat.pvp_enabled = true;
        room.write().await.monsters.get_mut("inside").unwrap().x = 16.5;
        room.write().await.players.get_mut("caster").unwrap().hp = 100;
        state.db.write().await.characters.get_mut(&1).unwrap()["skills"]["bn_sinhSinh"] = json!(20);
        add_player(&state, &room, &tx, 2, "ally", 16.5, false).await;
        add_player(&state, &room, &tx, 3, "far", 30., false).await;
        add_player(&state, &room, &tx, 4, "enemy", 16.5, true).await;
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("party");
            for aid in [1, 2, 3] {
                db.characters.get_mut(&aid).unwrap()["party"] = json!({"id":"friendly"});
            }
        }
        room.write().await.players.get_mut("enemy").unwrap().hp = 10000;
        cast(&state, &room, &tx, "bn_hoaHai").await;
        let now = room.read().await.skill_pulses[0].execute_at;
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        let r = room.read().await;
        assert_eq!(
            r.players["caster"].hp, 100,
            "caster outside the ground zone must not be healed"
        );
        assert_eq!(
            r.players["ally"].hp, 118,
            "periodic 1.8% heal is not a direct-heal passive trigger"
        );
        assert!(r.players["ally"].effects.contains_key("tinhTroc"));
        assert_eq!(r.players["far"].hp, 100);
        assert!(r.players["far"].effects.is_empty());
        assert!(!r.players["enemy"].effects.contains_key("tinhTroc"));
        assert!(r.players["enemy"].hp < 10000);
        assert_eq!(state.db.read().await.characters[&2]["hp"], 118);
    }

    #[tokio::test]
    async fn zone_only_pvp_cast_targets_players_and_rechecks_live_pk_policy() {
        let (state, room, tx, _rx) = fixture("viemHoang", "vh_hoaLien").await;
        state.config.write().await.combat.pvp_enabled = true;
        add_player(&state, &room, &tx, 2, "enemy", 16.5, true).await;
        room.write().await.players.get_mut("enemy").unwrap().hp = 10000;
        state.db.write().await.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("party");
        super::super::execute_skill_cast(
            &state,
            &room,
            "caster",
            1,
            &tx,
            "vh_hoaLien",
            Some("enemy".into()),
        )
        .await;
        let (now, mp) = {
            let r = room.read().await;
            assert_eq!(r.zones.values().next().unwrap()["x"], 16.5);
            assert_eq!(r.players["enemy"].hp, 10000);
            (r.skill_pulses[0].execute_at, r.players["caster"].mp)
        };
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        let hp = room.read().await.players["enemy"].hp;
        assert!(hp < 10000);
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["party"] = json!({"id":"same"});
            db.characters.get_mut(&2).unwrap()["party"] = json!({"id":"same"});
        }
        super::super::execute_pending_pulses(&state, &room, now + 501).await;
        assert_eq!(
            room.read().await.players["enemy"].hp,
            hp,
            "party membership is checked again at pulse time"
        );
        state.config.write().await.combat.pvp_enabled = false;
        super::super::execute_pending_pulses(&state, &room, now + 1001).await;
        assert_eq!(room.read().await.players["enemy"].hp, hp);
        assert_eq!(room.read().await.players["caster"].mp, mp);
    }

    #[tokio::test]
    async fn delayed_world_tick_applies_one_live_pulse_and_stun_does_not_move_or_cancel_ground_zone(
    ) {
        let (state, room, tx, mut rx) = fixture("viemHoang", "vh_hoaLien").await;
        cast(&state, &room, &tx, "vh_hoaLien").await;
        let now = room.read().await.skill_pulses[0].execute_at;
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("caster").unwrap();
            super::super::effects::apply(
                &state,
                &mut p.effects,
                &json!({"id":"stun","durationMs":5000}),
                1,
                1000,
                now,
            );
        }
        while rx.try_recv().is_ok() {}
        super::super::execute_pending_pulses(&state, &room, now + 3001).await;
        let r = room.read().await;
        assert!(r.monsters["inside"].hp < 100000);
        assert_eq!(r.skill_pulses.len(), 1);
        assert_eq!(r.skill_pulses[0].execute_at, now + 3500);
        let hits = std::iter::from_fn(|| rx.try_recv().ok())
            .filter_map(|s| serde_json::from_str::<Value>(&s).ok())
            .filter(|v| v["type"] == "fx")
            .flat_map(|v| v["data"].as_array().cloned().unwrap_or_default())
            .filter(|e| e["k"] == "hit" && e["to"] == "inside")
            .count();
        assert_eq!(hits, 1, "a late tick cannot create catch-up burst damage");
    }

    #[tokio::test]
    async fn failed_impact_keeps_paid_zone_pulse_for_retry_without_duplicate_damage() {
        let (state, room, tx, mut rx) = fixture("viemHoang", "vh_hoaLien").await;
        cast(&state, &room, &tx, "vh_hoaLien").await;
        let (now, before_hp, paid_mp) = {
            let current = room.read().await;
            (
                current.skill_pulses[0].execute_at,
                current.monsters["inside"].hp,
                current.players["caster"].mp,
            )
        };
        while rx.try_recv().is_ok() {}
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        {
            let current = room.read().await;
            assert_eq!(current.monsters["inside"].hp, before_hp);
            assert_eq!(current.players["caster"].mp, paid_mp);
            assert_eq!(current.skill_pulses[0].execute_at, now);
        }
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(&blocked).unwrap();
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        let committed_hp = room.read().await.monsters["inside"].hp;
        assert!(committed_hp < before_hp);
        assert_eq!(room.read().await.players["caster"].mp, paid_mp);
        assert_eq!(room.read().await.skill_pulses[0].execute_at, now + 500);
        super::super::execute_pending_pulses(&state, &room, now + 1).await;
        assert_eq!(room.read().await.monsters["inside"].hp, committed_hp);
    }

    #[tokio::test]
    async fn replacing_owned_altar_cancels_its_old_private_pulse() {
        let (state, room, tx, _rx) = fixture("biNgan", "bn_duongHon").await;
        cast(&state, &room, &tx, "bn_duongHon").await;
        let (now, old_id, def) = {
            let r = room.read().await;
            (
                r.skill_pulses[0].execute_at,
                r.zones.keys().next().unwrap().clone(),
                state.skills_catalog["bn_duongHon"].clone(),
            )
        };
        {
            let mut r = room.write().await;
            r.players.get_mut("caster").unwrap().x = 14.;
            schedule_skill_zone(
                &mut r,
                "caster",
                1,
                "bn_duongHon",
                &def,
                1,
                0.,
                0.,
                now + 1,
                &json!({"sect":"biNgan","skills":{}}),
            );
            assert_eq!(r.zones.len(), 1);
            assert!(!r.zones.contains_key(&old_id));
            assert_eq!(r.zones.values().next().unwrap()["x"], 14.);
        }
        let ready = take_ready(&state, &room, now + 2).await;
        assert_eq!(ready.len(), 1);
        assert_ne!(pulse_id(&ready[0]), Some(old_id.as_str()));
    }

    #[tokio::test]
    async fn altar_waters_grow_radius_healing_and_damage_from_frozen_base_values() {
        for level in [0, 1, 20] {
            let (state, room, tx, _rx) = fixture("biNgan", "bn_duongHon").await;
            state.db.write().await.characters.get_mut(&1).unwrap()["skills"]["bn_diaMach"] =
                json!(level);
            cast(&state, &room, &tx, "bn_duongHon").await;
            let (now, id, base_radius, base_power, base_heal) = {
                let room = room.read().await;
                let pulse = &room.skill_pulses[0];
                let def = pulse.definition.as_ref().unwrap();
                (
                    pulse.execute_at,
                    pulse_id(pulse).unwrap().to_owned(),
                    def["_altarState"]["baseRadius"].as_f64().unwrap(),
                    def["_altarState"]["basePower"].as_f64().unwrap(),
                    def["_altarState"]["baseHeal"].as_f64().unwrap(),
                )
            };
            // A running altar retains the character/skill transformation from
            // its cast; subsequent skill changes cannot rewrite its basis.
            state.db.write().await.characters.get_mut(&1).unwrap()["skills"]["bn_diaMach"] =
                json!(if level == 0 { 20 } else { 0 });
            let (second, third) = if level > 0 { (2, 5) } else { (3, 7) };
            for waters in 0..=third + 2 {
                let mut room = room.write().await;
                if waters > 0 {
                    water_owned_altar(&mut room, "caster", now + waters);
                }
                let tier = if waters >= third {
                    3
                } else if waters >= second {
                    2
                } else {
                    1
                };
                let radius =
                    base_radius + if level > 0 { 0.5 } else { 0.0 } + (tier - 1) as f64 * 0.5;
                let multiplier = 1.0 + (tier - 1) as f64 / 3.0;
                let def = room.skill_pulses[0].definition.as_ref().unwrap();
                assert_eq!(def["_altarState"]["waters"], waters);
                assert_eq!(def["_altarState"]["tier"], tier);
                assert_eq!(def["shape"]["radius"], radius);
                assert_eq!(room.zones[&id]["r"], radius);
                assert_eq!(room.zones[&id]["fx"], format!("bnAltar{tier}"));
                assert_eq!(room.zones[&id].as_object().unwrap().len(), 6);
                assert!(
                    (def["power"].as_f64().unwrap()
                        - base_power * multiplier * (1.0 + 0.02 * level as f64))
                        .abs()
                        < 1e-9
                );
                assert!((def["heal"].as_f64().unwrap() - base_heal * multiplier).abs() < 1e-9);
            }
            let expected_heal = {
                let mut room = room.write().await;
                let def = room.skill_pulses[0].definition.as_ref().unwrap();
                let heal = def["heal"].as_f64().unwrap();
                let radius = def["shape"]["radius"].as_f64().unwrap();
                let caster = room.players.get_mut("caster").unwrap();
                caster.hp = 100;
                let (x, y) = (caster.x, caster.y);
                let inside = room.monsters.get_mut("inside").unwrap();
                inside.x = x + radius - 0.1;
                inside.y = y;
                let outside = room.monsters.get_mut("outside").unwrap();
                outside.x = x + radius + 1.0;
                outside.y = y;
                (heal * 1000.0).round() as i64
            };
            super::super::execute_pending_pulses(&state, &room, now + 20).await;
            let room = room.read().await;
            assert_eq!(room.players["caster"].hp, 100 + expected_heal);
            assert!(room.monsters["inside"].hp < 100000);
            assert_eq!(room.monsters["outside"].hp, 100000);
            assert_eq!(
                room.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
                third + 2,
                "an altar's own healing tick must never water it"
            );
        }
    }

    async fn allow_healing_cast(state: &Arc<AppState>, room: &Arc<RwLock<MapRoom>>) {
        {
            let mut db = state.db.write().await;
            let character = db.characters.get_mut(&1).unwrap();
            character["skills"]["bn_tucMenh"] = json!(1);
            character["cooldowns"]["bn_tucMenh"] = json!(0);
            character["lastCombatAt"] = json!(0);
        }
        let mut room = room.write().await;
        let player = room.players.get_mut("caster").unwrap();
        player.last_attack_at = 0;
        player.skill_cooldowns.remove("bn_tucMenh");
    }

    #[tokio::test]
    async fn accepted_direct_healing_cast_waters_only_its_owners_in_range_altar_once() {
        let (state, room, tx, _rx) = fixture("biNgan", "bn_duongHon").await;
        cast(&state, &room, &tx, "bn_duongHon").await;
        add_player(&state, &room, &tx, 2, "other", 12., false).await;
        let (now, own_id) = {
            let mut room = room.write().await;
            let pulse = &room.skill_pulses[0];
            let now = pulse.execute_at;
            let own_id = pulse_id(pulse).unwrap().to_owned();
            let (x, y) = (room.players["caster"].x, room.players["caster"].y);
            let other = room.players.get_mut("other").unwrap();
            other.x = x;
            other.y = y;
            schedule_skill_zone(
                &mut room,
                "other",
                2,
                "bn_duongHon",
                &state.skills_catalog["bn_duongHon"],
                1,
                x,
                y,
                now,
                &json!({"sect":"biNgan","skills":{}}),
            );
            (now, own_id)
        };
        allow_healing_cast(&state, &room).await;
        cast(&state, &room, &tx, "bn_tucMenh").await;
        let paid_mp = room.read().await.players["caster"].mp;
        // The identical request is rejected by cooldown/global recovery.
        cast(&state, &room, &tx, "bn_tucMenh").await;
        {
            let room = room.read().await;
            assert_eq!(room.players["caster"].mp, paid_mp);
            for pulse in &room.skill_pulses {
                let def = pulse.definition.as_ref().unwrap();
                assert_eq!(
                    def["_altarState"]["waters"],
                    if pulse.session_id == "caster" { 1 } else { 0 }
                );
            }
        }
        allow_healing_cast(&state, &room).await;
        {
            let mut room = room.write().await;
            let radius = room.zones[&own_id]["r"].as_f64().unwrap();
            room.players.get_mut("caster").unwrap().x += radius + 0.01;
        }
        cast(&state, &room, &tx, "bn_tucMenh").await;
        let room = room.read().await;
        assert!(room.players["caster"].mp < paid_mp);
        assert_eq!(
            room.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
            1,
            "a cast outside the owner's altar cannot water it"
        );
        assert_eq!(room.zones[&own_id]["ends"].as_i64().unwrap(), now + 30000);
    }

    #[tokio::test]
    async fn altar_owner_has_five_seconds_to_return_before_visual_and_pulses_expire() {
        let (state, room, tx, mut rx) = fixture("biNgan", "bn_duongHon").await;
        cast(&state, &room, &tx, "bn_duongHon").await;
        let now = room.read().await.skill_pulses[0].execute_at;
        let origin = {
            let mut room = room.write().await;
            let player = room.players.get_mut("caster").unwrap();
            let origin = player.x;
            player.x += 20.0;
            origin
        };
        take_ready(&state, &room, now + 1).await;
        take_ready(&state, &room, now + 5000).await;
        assert_eq!(room.read().await.zones.len(), 1);
        room.write().await.players.get_mut("caster").unwrap().x = origin;
        take_ready(&state, &room, now + 5000).await;
        room.write().await.players.get_mut("caster").unwrap().x += 20.0;
        take_ready(&state, &room, now + 5001).await;
        take_ready(&state, &room, now + 10000).await;
        assert_eq!(room.read().await.zones.len(), 1);
        while rx.try_recv().is_ok() {}
        let ready = take_ready(&state, &room, now + 10001).await;
        assert!(ready.is_empty());
        let room = room.read().await;
        assert!(room.zones.is_empty());
        assert!(room.skill_pulses.is_empty());
        assert!(std::iter::from_fn(|| rx.try_recv().ok())
            .filter_map(|packet| serde_json::from_str::<Value>(&packet).ok())
            .any(|packet| packet["removedZones"]
                .as_array()
                .is_some_and(|ids| ids.len() == 1)));
    }

    #[tokio::test]
    async fn failed_healing_cast_rolls_back_altar_growth_and_mp_before_retry() {
        let (state, room, tx, mut rx) = fixture("biNgan", "bn_duongHon").await;
        cast(&state, &room, &tx, "bn_duongHon").await;
        let now = room.read().await.skill_pulses[0].execute_at;
        {
            let mut room = room.write().await;
            for _ in 0..2 {
                water_owned_altar(&mut room, "caster", now);
            }
        }
        allow_healing_cast(&state, &room).await;
        state.save_db().await.unwrap();
        let before_character = state.db.read().await.characters[&1].clone();
        let (before_zones, before_definition, before_mp) = {
            let room = room.read().await;
            (
                room.zones.clone(),
                room.skill_pulses[0].definition.clone(),
                room.players["caster"].mp,
            )
        };
        while rx.try_recv().is_ok() {}
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        cast(&state, &room, &tx, "bn_tucMenh").await;
        assert_eq!(state.db.read().await.characters[&1], before_character);
        {
            let room = room.read().await;
            assert_eq!(room.zones, before_zones);
            assert_eq!(room.skill_pulses[0].definition, before_definition);
            assert_eq!(room.players["caster"].mp, before_mp);
        }
        assert!(!std::iter::from_fn(|| rx.try_recv().ok())
            .filter_map(|packet| serde_json::from_str::<Value>(&packet).ok())
            .any(|packet| packet["zones"].is_object()));
        tokio::fs::remove_dir(&blocked).await.unwrap();
        cast(&state, &room, &tx, "bn_tucMenh").await;
        let room = room.read().await;
        assert!(room.players["caster"].mp < before_mp);
        assert_eq!(room.zones.values().next().unwrap()["fx"], "bnAltar2");
        assert_eq!(
            room.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
            3
        );
    }
}
