//! Divine-pet combat additions. These hooks consume only the private definition
//! captured by the ordinary companion attack, never a client combat flag.
use super::*;
use crate::state::MonsterInstance;
use crate::systems::{combat::SkillPulse, combat_effects};

const FIRE_HIT: [f64; 5] = [1.65, 1.70, 1.75, 1.80, 1.85];
const FIRE_SPLASH: [f64; 5] = [0.20, 0.25, 0.30, 0.35, 0.40];
const ROOT_MS: [i64; 5] = [300, 400, 500, 600, 700];
const SHIELD: [f64; 5] = [0.03, 0.04, 0.05, 0.06, 0.07];
const BLOOD_HIT: [f64; 5] = [1.0, 1.25, 1.5, 1.75, 2.0];

fn captured(def: &Value) -> Option<(&str, usize, f64)> {
    if def["_companion"] != true || def["_petDivineSecondary"] == true {
        return None;
    }
    let id = def["_petDivine"]["id"].as_str()?;
    let rank = def["_petDivine"]["rank"]
        .as_u64()
        .filter(|rank| *rank < 5)? as usize;
    let power = def["_petDivine"]["power"]
        .as_f64()
        .filter(|power| power.is_finite() && *power > 0.0)?;
    Some((id, rank, power))
}

pub(super) fn prepare(ch: &Value, def: &mut Value) {
    if def["_companion"] != true || def["_petDivineSecondary"] == true {
        return;
    }
    let Some((id, rank)) = pets::active(ch) else {
        return;
    };
    let Some(power) = def
        .get("_petDivineBasePower")
        .unwrap_or(&def["power"])
        .as_f64()
        .filter(|power| power.is_finite() && *power > 0.0)
    else {
        return;
    };
    def["_petDivine"] = json!({"id":id,"rank":rank,"power":power});
}

pub(super) fn shield_bonus(ch: &Value) -> f64 {
    pets::active(ch)
        .filter(|(id, _)| *id == "hoChu")
        .map(|(_, rank)| SHIELD[rank])
        .unwrap_or(0.0)
}

/// Invoke only after a non-dodged ordinary pet impact. The reserved cooldown
/// key belongs to the target, so several owners share the ten-second gate.
pub(super) fn landed(state: &AppState, def: &Value, target: &mut MonsterInstance, now: i64) {
    let Some(("hanBang", rank, _)) = captured(def) else {
        return;
    };
    if target.hp <= 0
        || target
            .ability_cooldowns
            .get("svPetDivineRoot")
            .copied()
            .unwrap_or(0)
            > now
    {
        return;
    }
    if combat_effects::apply(
        state,
        &mut target.effects,
        &json!({"id":"root","to":"target","durationMs":ROOT_MS[rank]}),
        1,
        0,
        now,
    ) {
        target
            .ability_cooldowns
            .insert("svPetDivineRoot".into(), now.saturating_add(10_000));
    }
}

/// The caller supplies a living player after the ordinary ice stun applied.
/// Character-owned expiry keeps the target-wide gate across reconnects.
pub(super) fn player_landed(
    state: &AppState,
    def: &Value,
    target_effects: &mut combat_effects::Effects,
    target_ch: &mut Value,
    now: i64,
) -> bool {
    let Some(("hanBang", rank, _)) = captured(def) else {
        return false;
    };
    if target_ch["svPetDivineRootUntil"].as_i64().unwrap_or(0) > now {
        return false;
    }
    if combat_effects::apply(
        state,
        target_effects,
        &json!({"id":"root","to":"target","durationMs":ROOT_MS[rank]/2}),
        1,
        0,
        now,
    ) {
        target_ch["svPetDivineRootUntil"] = json!(now.saturating_add(10_000));
        return true;
    }
    false
}

fn secondary(def: &Value, power: f64, element: &str, no_drain: bool) -> Value {
    let mut next = def.clone();
    next["power"] = json!(power);
    next["shape"] = json!({"kind":"single"});
    next["needTarget"] = json!(true);
    next["range"] = json!(12.0);
    next["effects"] = json!([]);
    if no_drain {
        next["drain"] = json!(0.0);
        next["_petNoDrain"] = json!(true);
    }
    next["_petDivineSecondary"] = json!(true);
    next["_petDivinePvpScale"] = json!(0.5);
    next["element"] = json!(element);
    next
}

/// Called once after the original impact and its actual capped healing. Fire
/// selects one additional live enemy; blood requires positive HP restoration
/// from the base drain and cannot recurse or heal from its follow-up.
#[allow(clippy::too_many_arguments)]
pub(super) fn after_attack(
    room: &mut MapRoom,
    ch: &mut Value,
    sid: &str,
    aid: u64,
    def: &Value,
    primary: &str,
    landed: bool,
    actual_healed: i64,
    now: i64,
) {
    if !landed {
        return;
    }
    let Some((id, rank, power)) = captured(def) else {
        return;
    };
    let Some(first) = room.monsters.get(primary) else {
        return;
    };
    let (x, y) = (first.x, first.y);
    let mut candidates = Vec::new();
    match id {
        "lietDiem" if def["_petDivineFireProc"] == true => {
            // The public base attack emits an additional fire hit. Divine
            // replaces its 1.5 coefficient, retaining the ordinary proc roll;
            // it never multiplies the ordinary pet hit or a legacy 2.5 sum.
            if first.hp > 0 {
                candidates.push((
                    primary.to_owned(),
                    x,
                    y,
                    secondary(def, power * FIRE_HIT[rank], "hoa", false),
                ));
            }
            if let Some((key, monster)) = room
                .monsters
                .iter()
                .filter(|(key, monster)| {
                    key.as_str() != primary
                        && monster.hp > 0
                        && (monster.x - x).hypot(monster.y - y) <= 2.0
                })
                .min_by(|(ak, a), (bk, b)| {
                    (a.x - x)
                        .hypot(a.y - y)
                        .total_cmp(&(b.x - x).hypot(b.y - y))
                        .then_with(|| ak.cmp(bk))
                })
            {
                candidates.push((
                    key.clone(),
                    monster.x,
                    monster.y,
                    secondary(
                        def,
                        power * FIRE_HIT[rank] * FIRE_SPLASH[rank],
                        "hoa",
                        false,
                    ),
                ));
            }
        }
        "hapHuyet"
            if actual_healed > 0
                && def["drain"].as_f64().unwrap_or(0.0) > 0.0
                && ch["svPetDivineBloodAt"].as_i64().unwrap_or(0) <= now
                && first.hp > 0 =>
        {
            ch["svPetDivineBloodAt"] = json!(now.saturating_add(10_000));
            candidates.push((
                primary.to_owned(),
                x,
                y,
                secondary(def, power * BLOOD_HIT[rank], "moc", true),
            ));
        }
        _ => {}
    }
    enqueue(room, sid, aid, candidates, now);
}

/// Eligible triples are selected by the central PvP policy. Recheck their
/// presence/aliveness locally and queue native PvP leaves; never scan players
/// without the policy's admission or acquire an autonomous player target.
#[allow(clippy::too_many_arguments)]
pub(super) fn after_player_attack(
    room: &mut MapRoom,
    ch: &mut Value,
    sid: &str,
    aid: u64,
    def: &Value,
    primary: &str,
    eligible: &[(String, f64, f64)],
    landed: bool,
    actual_pet_drained: i64,
    now: i64,
) {
    if !landed {
        return;
    }
    let Some((id, rank, power)) = captured(def) else {
        return;
    };
    let Some(target_sid) = primary.strip_prefix("pvp:") else {
        return;
    };
    let Some(first) = room.players.get(target_sid) else {
        return;
    };
    let (x, y) = (first.x, first.y);
    let mut candidates = Vec::new();
    match id {
        "lietDiem" if def["_petDivineFireProc"] == true => {
            if first.hp > 0 && first.dead_at == 0 {
                candidates.push((
                    primary.to_owned(),
                    x,
                    y,
                    secondary(def, power * FIRE_HIT[rank], "hoa", false),
                ));
            }
            if let Some((other, px, py)) = eligible
                .iter()
                .filter(|(other, px, py)| {
                    other.as_str() != primary
                        && other.strip_prefix("pvp:").is_some_and(|target| {
                            target != sid
                                && room
                                    .players
                                    .get(target)
                                    .is_some_and(|player| player.hp > 0 && player.dead_at == 0)
                        })
                        && (px - x).hypot(py - y) <= 2.0
                })
                .min_by(|(ak, ax, ay), (bk, bx, by)| {
                    (ax - x)
                        .hypot(ay - y)
                        .total_cmp(&(bx - x).hypot(by - y))
                        .then_with(|| ak.cmp(bk))
                })
            {
                candidates.push((
                    other.clone(),
                    *px,
                    *py,
                    secondary(
                        def,
                        power * FIRE_HIT[rank] * FIRE_SPLASH[rank],
                        "hoa",
                        false,
                    ),
                ));
            }
        }
        "hapHuyet"
            if actual_pet_drained > 0
                && def["drain"].as_f64().unwrap_or(0.0) > 0.0
                && ch["svPetDivineBloodAt"].as_i64().unwrap_or(0) <= now
                && first.hp > 0
                && first.dead_at == 0 =>
        {
            ch["svPetDivineBloodAt"] = json!(now.saturating_add(10_000));
            candidates.push((
                primary.to_owned(),
                x,
                y,
                secondary(def, power * BLOOD_HIT[rank], "moc", true),
            ));
        }
        _ => {}
    }
    enqueue(room, sid, aid, candidates, now);
}

fn enqueue(
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    candidates: Vec<(String, f64, f64, Value)>,
    now: i64,
) {
    for (target, x, y, definition) in candidates {
        let skill_id = definition["id"].as_str().unwrap_or("").to_owned();
        room.skill_pulses.push(SkillPulse {
            session_id: sid.into(),
            account_id: aid,
            skill_id,
            target: Some(target),
            center_x: x,
            center_y: y,
            dir: 0.0,
            execute_at: now,
            definition: Some(definition),
            learned_level: Some(1),
        });
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn owner(id: &str) -> Value {
        json!({"pets":{"out":"p","divine":{(id):5},"list":[{"uid":"p","evo":true,
        "divineOn":id,"skills":[id],"skillLv":{(id):3}}]}})
    }

    #[test]
    fn only_valid_equipped_research_changes_an_owned_companion_definition() {
        let mut def = json!({"_companion":true,"power":0.5});
        prepare(&owner("lietDiem"), &mut def);
        assert_eq!(def["power"], json!(0.5));
        assert_eq!(captured(&def), Some(("lietDiem", 4, 0.5)));
        let mut forged = json!({"power":0.5});
        prepare(&owner("lietDiem"), &mut forged);
        assert!(forged["_petDivine"].is_null());
        assert_eq!(shield_bonus(&owner("hoChu")), 0.07);
        assert_eq!(shield_bonus(&owner("hanBang")), 0.0);
        let leaf = secondary(&def, 0.25, "moc", true);
        assert!(captured(&leaf).is_none());
        assert_eq!(leaf["drain"], 0.0);
        assert_eq!(leaf["_petNoDrain"], true);
    }

    #[tokio::test]
    async fn fire_uses_the_base_power_and_one_nearest_splash_only_after_a_real_proc() {
        let state = crate::state::test_support::state();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let mut room = room.write().await;
        let template = room.monsters.values().next().unwrap().clone();
        room.monsters.clear();
        for (id, x, y, hp) in [
            ("primary", 0.0, 0.0, 100),
            ("near-a", 1.0, 0.0, 100),
            ("near-b", -1.0, 0.0, 100),
            ("dead", 0.1, 0.0, 0),
            ("far", 2.1, 0.0, 100),
        ] {
            let mut monster = template.clone();
            monster.id = id.into();
            monster.x = x;
            monster.y = y;
            monster.hp = hp;
            room.monsters.insert(id.into(), monster);
        }
        room.skill_pulses.clear();
        let mut ch = owner("lietDiem");
        let mut def = json!({"_companion":true,"id":"thaiHuBasic","power":1.25,
            "_petDivineBasePower":0.5,"drain":0.45});
        prepare(&ch, &mut def);
        after_attack(
            &mut room, &mut ch, "sid", 1, &def, "primary", true, 10, 1000,
        );
        assert!(room.skill_pulses.is_empty());
        def["_petDivineFireProc"] = json!(true);
        after_attack(
            &mut room, &mut ch, "sid", 1, &def, "primary", false, 10, 1000,
        );
        assert!(room.skill_pulses.is_empty());
        after_attack(
            &mut room, &mut ch, "sid", 1, &def, "primary", true, 10, 1000,
        );
        assert_eq!(room.skill_pulses.len(), 2);
        for (pulse, target, expected_power) in [
            (&room.skill_pulses[0], "primary", 0.5 * 1.85),
            (&room.skill_pulses[1], "near-a", 0.5 * 1.85 * 0.4),
        ] {
            assert_eq!(pulse.target.as_deref(), Some(target));
            let follow = pulse.definition.as_ref().unwrap();
            assert!((follow["power"].as_f64().unwrap() - expected_power).abs() < 1e-12);
            assert_eq!(follow["element"], "hoa");
            assert_eq!(follow["drain"], 0.45);
            assert_eq!(follow["_petDivinePvpScale"], 0.5);
            assert!(captured(follow).is_none());
        }
    }

    #[tokio::test]
    async fn target_global_root_gate_and_real_heal_blood_gate_are_authoritative() {
        let state = crate::state::test_support::state();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let mut room = room.write().await;
        let target = room
            .monsters
            .values_mut()
            .find(|monster| monster.hp > 0)
            .unwrap();
        let mut def = json!({"_companion":true,"id":"thaiHuBasic","power":0.5});
        prepare(&owner("hanBang"), &mut def);
        landed(&state, &def, target, 1000);
        assert_eq!(target.effects["root"].until, 1700);
        landed(&state, &def, target, 2000);
        assert_eq!(target.effects["root"].until, 1700);
        landed(&state, &def, target, 11000);
        assert_eq!(target.effects["root"].until, 11700);
        let key = target.id.clone();
        let mut ch = owner("hapHuyet");
        let mut def = json!({"_companion":true,"id":"thaiHuBasic","power":0.5,"drain":0.45});
        prepare(&ch, &mut def);
        let before = room.skill_pulses.len();
        after_attack(&mut room, &mut ch, "sid", 1, &def, &key, true, 0, 1000);
        assert_eq!(room.skill_pulses.len(), before);
        after_attack(&mut room, &mut ch, "sid", 1, &def, &key, true, 10, 1000);
        assert_eq!(room.skill_pulses.len(), before + 1);
        assert_eq!(
            room.skill_pulses
                .last()
                .unwrap()
                .definition
                .as_ref()
                .unwrap()["element"],
            "moc"
        );
        after_attack(&mut room, &mut ch, "sid", 1, &def, &key, true, 10, 1001);
        assert_eq!(room.skill_pulses.len(), before + 1);
    }

    #[test]
    fn player_ice_root_is_halved_and_its_shared_gate_survives_reconnect() {
        let state = crate::state::test_support::state();
        let mut def = json!({"_companion":true,"power":0.5});
        prepare(&owner("hanBang"), &mut def);
        let mut ch = json!({});
        let mut effects = combat_effects::Effects::new();
        assert!(player_landed(&state, &def, &mut effects, &mut ch, 1000));
        assert_eq!(effects["root"].until, 1350);
        let mut reconnected: Value = serde_json::from_str(&ch.to_string()).unwrap();
        effects.clear();
        assert!(!player_landed(
            &state,
            &def,
            &mut effects,
            &mut reconnected,
            2000
        ));
        assert!(effects.is_empty());
        assert!(player_landed(
            &state,
            &def,
            &mut effects,
            &mut reconnected,
            11000
        ));
        assert_eq!(effects["root"].until, 11350);
        assert!(!player_landed(
            &state,
            &secondary(&def, 1.0, "thuy", false),
            &mut effects,
            &mut json!({}),
            12000
        ));
    }

    #[tokio::test]
    async fn player_followups_only_use_admitted_targets_and_actual_pet_healing() {
        let state = crate::state::test_support::state();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let mut room = room.write().await;
        for (index, (id, x, hp)) in [
            ("primary", 0.0, 100),
            ("near-a", 1.0, 100),
            ("near-b", -1.0, 100),
            ("forbidden", 0.1, 100),
            ("dead", 0.05, 0),
        ]
        .into_iter()
        .enumerate()
        {
            let (tx, _rx) = mpsc::unbounded_channel();
            let mut player = crate::state::test_support::player(index as u64 + 2, tx);
            player.session_id = id.into();
            player.x = x;
            player.y = 0.0;
            player.hp = hp;
            room.players.insert(id.into(), player);
        }
        let eligible = vec![
            ("pvp:primary".into(), 0.0, 0.0),
            ("pvp:near-a".into(), 1.0, 0.0),
            ("pvp:near-b".into(), -1.0, 0.0),
            ("pvp:dead".into(), 0.05, 0.0),
        ];
        let mut ch = owner("lietDiem");
        let mut def = json!({"_companion":true,"id":"thaiHuBasic","power":0.5,
            "drain":0.45,"_petDivineFireProc":true});
        prepare(&ch, &mut def);
        after_player_attack(
            &mut room,
            &mut ch,
            "owner",
            1,
            &def,
            "pvp:primary",
            &eligible,
            false,
            10,
            1000,
        );
        assert!(room.skill_pulses.is_empty());
        after_player_attack(
            &mut room,
            &mut ch,
            "owner",
            1,
            &def,
            "pvp:primary",
            &eligible,
            true,
            10,
            1000,
        );
        assert_eq!(room.skill_pulses.len(), 2);
        assert_eq!(room.skill_pulses[0].target.as_deref(), Some("pvp:primary"));
        assert_eq!(room.skill_pulses[1].target.as_deref(), Some("pvp:near-a"));
        assert_eq!(
            room.skill_pulses[0].definition.as_ref().unwrap()["_petDivinePvpScale"],
            0.5
        );
        room.skill_pulses.clear();
        ch = owner("hapHuyet");
        let mut def = json!({"_companion":true,"id":"thaiHuBasic","power":0.5,"drain":0.45});
        prepare(&ch, &mut def);
        after_player_attack(
            &mut room,
            &mut ch,
            "owner",
            1,
            &def,
            "pvp:primary",
            &eligible,
            true,
            0,
            1000,
        );
        assert!(room.skill_pulses.is_empty());
        after_player_attack(
            &mut room,
            &mut ch,
            "owner",
            1,
            &def,
            "pvp:primary",
            &eligible,
            true,
            10,
            1000,
        );
        assert_eq!(room.skill_pulses.len(), 1);
        let follow = room.skill_pulses[0].definition.as_ref().unwrap().clone();
        assert_eq!(follow["power"], 1.0);
        assert_eq!(follow["_petNoDrain"], true);
        after_player_attack(
            &mut room,
            &mut ch,
            "owner",
            1,
            &follow,
            "pvp:primary",
            &eligible,
            true,
            10,
            11001,
        );
        assert_eq!(room.skill_pulses.len(), 1);
    }
}
