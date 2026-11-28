//! Runtime for catalogue zones. Public room state contains only the visual
//! envelope; the frozen skill definition stays in the private pulse queue.
use super::SkillPulse;
use crate::state::{AppState, MapRoom};
use crate::ws::broadcast_room_packet;
use serde_json::{json, Value};
use std::{collections::HashSet, sync::Arc};
use tokio::sync::RwLock;

pub(super) fn pulse_id(pulse: &SkillPulse) -> Option<&str> {
    pulse.definition.as_ref()?.get("_zonePulse")?.as_str()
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
    // Growth/watering/distance rules remain documented separately.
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
    let visual = json!({"owner":sid,"x":x,"y":y,"r":radius,"fx":zone["fx"],"ends":ends});
    room.zones.insert(id.clone(), visual.clone());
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
            schedule_skill_zone(&mut r, "caster", 1, "bn_duongHon", &def, 1, 0., 0., now + 1);
            assert_eq!(r.zones.len(), 1);
            assert!(!r.zones.contains_key(&old_id));
            assert_eq!(r.zones.values().next().unwrap()["x"], 14.);
        }
        let ready = take_ready(&state, &room, now + 2).await;
        assert_eq!(ready.len(), 1);
        assert_ne!(pulse_id(&ready[0]), Some(old_id.as_str()));
    }
}
