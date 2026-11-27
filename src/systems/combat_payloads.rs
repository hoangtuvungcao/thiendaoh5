//! Delayed payloads reuse the authoritative hit/effect/reward resolver. Summons
//! retain a frozen definition and follow their owner's current lawful target.
use super::SkillPulse;
use crate::state::MapRoom;
use serde_json::{json, Value};

fn attack_definition(def: &Value, power: f64, radius: f64) -> Value {
    let mut next = def.clone();
    let o = next.as_object_mut().unwrap();
    for key in [
        "zone", "summon", "raise", "meteors", "leap", "heal", "ally", "cleanse", "bloom", "hits",
        "drain",
    ] {
        o.remove(key);
    }
    o.insert("needTarget".into(), json!(false));
    o.insert("power".into(), json!(power));
    o.insert("effects".into(), json!([]));
    o.insert(
        "shape".into(),
        json!({"kind":"circle","at":"target","radius":radius}),
    );
    next
}

pub(crate) fn schedule(
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    skill: &str,
    def: &Value,
    learned: i64,
    x: f64,
    y: f64,
    now: i64,
) {
    let push = |room: &mut MapRoom, definition: Value, x: f64, y: f64, at: i64| {
        room.skill_pulses.push(SkillPulse {
            session_id: sid.into(),
            account_id: aid,
            skill_id: skill.into(),
            target: None,
            center_x: x,
            center_y: y,
            dir: 0.0,
            execute_at: at,
            definition: Some(definition),
            learned_level: Some(learned),
        });
    };
    if let Some(m) = def.get("meteors").filter(|m| m.is_object()) {
        let n = m["count"].as_u64().unwrap_or(1).clamp(1, 40);
        let r = m["radius"].as_f64().unwrap_or(3.0).clamp(0.0, 20.0);
        let impact = m["impact"].as_f64().unwrap_or(1.4).clamp(0.1, 10.0);
        for i in 0..n {
            // Uniform deterministic spiral avoids a client-controlled RNG/seed.
            let a = i as f64 * 2.399963229728653;
            let radius = r * ((i as f64 + 0.5) / n as f64).sqrt();
            let mut next = attack_definition(def, def["power"].as_f64().unwrap_or(1.0), impact);
            next["_fixedImpact"] = json!(true);
            push(
                room,
                next,
                x + radius * a.cos(),
                y + radius * a.sin(),
                now.saturating_add((i as i64 + 1) * m["delayMs"].as_i64().unwrap_or(250).max(80)),
            );
        }
    }
    if let Some(leap) = def.get("leap").filter(|m| m.is_object()) {
        let count = room
            .zones
            .values()
            .filter(|v| {
                v["summon"] == true && v["owner"] == sid && v["ends"].as_i64().unwrap_or(0) > now
            })
            .count();
        for _ in 0..count.min(16) {
            let mut next = attack_definition(
                def,
                leap["power"].as_f64().unwrap_or(1.0),
                leap["radius"].as_f64().unwrap_or(1.5),
            );
            next["_fixedImpact"] = json!(true);
            push(room, next, x, y, now + 120);
        }
        for value in room
            .zones
            .values_mut()
            .filter(|v| v["summon"] == true && v["owner"] == sid)
        {
            value["x"] = json!(x);
            value["y"] = json!(y);
        }
    }
    let mut spawns = Vec::new();
    if let Some(summon) = def.get("summon").filter(|m| m.is_object()) {
        if summon["all"] == true {
            for (id, kind, power) in [
                ("tc_mocHo", "ho", 1.0),
                ("tc_dongHac", "hac", 0.6),
                ("tc_kimGiap", "giap", 0.8),
            ] {
                // Only learned companion forms are supplied by the resolver.
                if def["_learnedSummons"][id].as_i64().unwrap_or(0) > 0 {
                    spawns.push((kind.to_string(), power, 10_000));
                }
            }
        } else if let Some(kind) = summon["kind"].as_str() {
            spawns.push((
                kind.into(),
                summon["power"].as_f64().unwrap_or(1.0),
                summon["durationMs"].as_i64().unwrap_or(86_400_000),
            ));
        }
    }
    if let Some(raise) = def.get("raise").filter(|m| m.is_object()) {
        let r = raise["r"].as_f64().unwrap_or(6.0);
        let source = room.players.get(sid).map(|p| (p.x, p.y)).unwrap_or((x, y));
        let corpses = room
            .monsters
            .values()
            .filter(|m| m.hp <= 0 && (m.x - source.0).hypot(m.y - source.1) <= r)
            .count();
        let count = corpses
            .min(raise["n"].as_u64().unwrap_or(2) as usize)
            .max(1)
            .min(12);
        for _ in 0..count {
            spawns.push((
                format!("thiNo:{}", uuid::Uuid::new_v4()),
                raise["power"].as_f64().unwrap_or(0.55) * if corpses == 0 { 0.65 } else { 1.0 },
                raise["durationMs"].as_i64().unwrap_or(15000),
            ));
        }
    }
    for (kind, power, duration) in spawns {
        let id = format!("skill-summon:{sid}:{kind}");
        let owner = room.players.get(sid).map(|p| (p.x, p.y)).unwrap_or((x, y));
        room.skill_pulses.retain(|p| {
            p.definition
                .as_ref()
                .is_none_or(|d| d["_summonPulse"] != id)
        });
        room.zones.insert(id.clone(),json!({"owner":sid,"summon":true,"kind":kind,"x":owner.0,"y":owner.1,"r":0.35,"fx":"puppetUp","ends":now.saturating_add(duration.max(1))}));
        let mut next = attack_definition(def, power, if kind == "hac" { 1.8 } else { 1.3 });
        next["_summonPulse"] = json!(id);
        next["_summonTickMs"] = json!(if kind == "ngu" { 2400 } else { 1500 });
        push(room, next, x, y, now + 300);
    }
}

/// Called before queue partitioning; dead/missing owners and expired summons
/// remove both their visual envelope and their future damage work.
pub(super) fn advance(room: &mut MapRoom, now: i64) {
    let valid: std::collections::HashSet<_> = room
        .players
        .iter()
        .filter(|(_, p)| p.hp > 0 && p.dead_at == 0)
        .map(|(s, _)| s.clone())
        .collect();
    room.zones.retain(|_, v| {
        v["summon"] != true
            || (v["ends"].as_i64().unwrap_or(0) > now
                && v["owner"].as_str().is_some_and(|s| valid.contains(s)))
    });
    let pending = std::mem::take(&mut room.skill_pulses);
    for mut pulse in pending {
        let Some(id) = pulse
            .definition
            .as_ref()
            .and_then(|d| d["_summonPulse"].as_str())
            .map(str::to_owned)
        else {
            room.skill_pulses.push(pulse);
            continue;
        };
        if !room.zones.contains_key(&id) {
            continue;
        }
        if pulse.execute_at <= now {
            let owner = &room.players[&pulse.session_id];
            let wanted = owner.target_id.clone();
            let target = wanted
                .and_then(|id| {
                    if let Some(m) = room.monsters.get(&id).filter(|m| m.hp > 0) {
                        Some((id, m.x, m.y, false))
                    } else {
                        room.players
                            .get(&id)
                            .filter(|p| p.hp > 0 && p.dead_at == 0)
                            .map(|p| (id, p.x, p.y, true))
                    }
                })
                .or_else(|| {
                    room.monsters
                        .iter()
                        .filter(|(_, m)| m.hp > 0 && (m.x - owner.x).hypot(m.y - owner.y) <= 12.0)
                        .min_by(|(_, a), (_, b)| {
                            (a.x - owner.x)
                                .hypot(a.y - owner.y)
                                .total_cmp(&(b.x - owner.x).hypot(b.y - owner.y))
                        })
                        .map(|(id, m)| (id.clone(), m.x, m.y, false))
                });
            let mut next = pulse.clone();
            next.execute_at = now
                + pulse.definition.as_ref().unwrap()["_summonTickMs"]
                    .as_i64()
                    .unwrap_or(1500);
            room.skill_pulses.push(next);
            if let Some((target, x, y, pvp)) = target {
                pulse.target = Some(if pvp { format!("pvp:{target}") } else { target });
                pulse.center_x = x;
                pulse.center_y = y;
                room.zones.get_mut(&id).unwrap()["x"] = json!(x);
                room.zones.get_mut(&id).unwrap()["y"] = json!(y);
            } else {
                continue;
            }
        }
        room.skill_pulses.push(pulse);
    }
}
