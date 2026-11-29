//! Pháp Tướng runtime, using public nguyenThan.js form and talent values.
//! The client does not publish the base per-hit Thần Lực acquisition rate;
//! activation uses the character's existing, server-owned `thanLuc` balance.
use super::combat::{
    credited_accounts, grant_dot_kill_with_room_credits_in_db, monster_respawn_at, DotKill,
};
use super::combat_effects::{self as effects, DotSource};
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{
    broadcast_room_packet, reject_action, send_room_msg, serialize_monster, serialize_player_entity,
};
use chrono::Utc;
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const RUNTIME: &str = "svPhapTuong";
const FORM_EFFECTS: [&str; 5] = [
    "ptThanhLong",
    "ptBachHo",
    "ptChuTuoc",
    "ptHuyenVu",
    "ptKyLan",
];

#[derive(Clone, Copy)]
struct Form {
    id: &'static str,
    effect: &'static str,
    element: &'static str,
    interval: i64,
    power: f64,
    radius: f64,
    debuff: &'static str,
    duration: i64,
    dot_power: f64,
    chance: f64,
    heal: f64,
    shield: f64,
}

fn form(id: &str) -> Option<Form> {
    let (
        effect,
        element,
        interval,
        power,
        radius,
        debuff,
        duration,
        dot_power,
        chance,
        heal,
        shield,
    ) = match id {
        "thanhLong" => (
            "ptThanhLong",
            "moc",
            1500,
            0.3,
            0.0,
            "poison",
            5000,
            0.04,
            1.0,
            0.012,
            0.0,
        ),
        "bachHo" => (
            "ptBachHo",
            "kim",
            1500,
            0.45,
            0.0,
            "armorBreak",
            3000,
            0.0,
            0.35,
            0.0,
            0.0,
        ),
        "chuTuoc" => (
            "ptChuTuoc",
            "hoa",
            2000,
            0.32,
            3.0,
            "burn",
            3000,
            0.04,
            1.0,
            0.0,
            0.0,
        ),
        "huyenVu" => (
            "ptHuyenVu",
            "thuy",
            2000,
            0.18,
            2.5,
            "slow",
            2000,
            0.0,
            1.0,
            0.0,
            0.04,
        ),
        "kyLan" => (
            "ptKyLan", "tho", 2000, 0.28, 3.0, "stun", 600, 0.0, 0.2, 0.0, 0.0,
        ),
        _ => return None,
    };
    Some(Form {
        id: match id {
            "thanhLong" => "thanhLong",
            "bachHo" => "bachHo",
            "chuTuoc" => "chuTuoc",
            "huyenVu" => "huyenVu",
            _ => "kyLan",
        },
        effect,
        element,
        interval,
        power,
        radius,
        debuff,
        duration,
        dot_power,
        chance,
        heal,
        shield,
    })
}

#[derive(Default, Clone, serde::Serialize, serde::Deserialize)]
struct Talents {
    duration: i64,
    duration_mult: f64,
    open_heal: f64,
    power: f64,
    radius: f64,
    rate: f64,
    shield: f64,
    boss: f64,
    slow: f64,
    keep: i64,
    stacks: i64,
    during: Option<String>,
    wave: bool,
}

fn talents(nt: &Value) -> Talents {
    let mut t = Talents {
        rate: 1.0,
        ..Talents::default()
    };
    let level = nt["lv"].as_i64().unwrap_or(0);
    for (tier, gate) in [1, 10, 20, 33, 45].into_iter().enumerate() {
        if level < gate {
            continue;
        }
        let key = tier.to_string();
        let choice = nt["tt"]
            .get(tier)
            .or_else(|| nt["tt"].get(key.as_str()))
            .and_then(Value::as_u64);
        match (tier, choice) {
            (0, Some(1)) => t.duration += 4000,
            (0, Some(2)) => t.open_heal += 0.12,
            (1, Some(0)) => t.power += 0.2,
            (1, Some(1)) => t.radius += 1.0,
            (1, Some(2)) => t.rate *= 0.85,
            (2, Some(0)) => t.shield += 0.08,
            (2, Some(1)) => t.boss += 0.3,
            (2, Some(2)) => t.slow += 0.2,
            (3, Some(0)) => t.keep = 30,
            (3, Some(1)) => t.during = Some("ptThanNo".into()),
            (3, Some(2)) => t.during = Some("ptHoChu".into()),
            (4, Some(0)) => t.stacks += 1,
            (4, Some(1)) => t.wave = true,
            (4, Some(2)) => {
                t.duration_mult += 0.25;
                t.power += 0.1;
            }
            _ => {}
        }
    }
    t
}

fn number(value: &Value, key: &str) -> f64 {
    value[key].as_f64().filter(|v| v.is_finite()).unwrap_or(0.0)
}

fn effect_array(player: &PlayerRoomEntity, now: i64) -> Value {
    json!(effects::serialize(&player.effects, now)
        .as_object()
        .map(|o| o.values().cloned().collect::<Vec<_>>())
        .unwrap_or_default())
}

fn persist_and_send(player: &PlayerRoomEntity, ch: &mut Value, now: i64) {
    ch["hp"] = json!(player.hp);
    ch["mp"] = json!(player.mp);
    ch["effects"] = effect_array(player, now);
    send_room_msg(
        &player.tx,
        "me",
        json!({"hp":player.hp,"mp":player.mp,"thanLuc":ch["thanLuc"],"effects":ch["effects"],"now":now}),
    );
}

fn healing(state: &AppState, p: &PlayerRoomEntity, ch: &Value, fraction: f64, now: i64) -> i64 {
    (p.max_hp.max(1) as f64
        * fraction
        * (1.0
            + number(&ch["stats"], "healPct")
            + effects::modifier(state, &p.effects, "healPct", now))
        .max(0.0)
        * (1.0
            + number(&ch["stats"], "healOut")
            + effects::modifier(state, &p.effects, "healOut", now))
        .max(0.0))
    .round()
    .max(0.0) as i64
}

fn clear_form(player: &mut PlayerRoomEntity) {
    for id in FORM_EFFECTS {
        player.effects.remove(id);
    }
    player.effects.remove("ptThanNo");
    player.effects.remove("ptHoChu");
}

fn owner_valid(state: &AppState, room: &MapRoom, p: &PlayerRoomEntity, ch: &Value) -> bool {
    super::pvp::valid_player(state, room, p, ch)
}

fn fight_live(room: &MapRoom, sid: &str, now: i64) -> bool {
    if room.map_id != super::arena::MAP {
        return true;
    }
    let Some(battle) = &room.arena else {
        return false;
    };
    let other = if sid == battle.owner_sid {
        &battle.foe_sid
    } else {
        &battle.owner_sid
    };
    super::arena::can_attack(room, sid, other, now) == Some(true)
}

fn character(db: &PersistentDb, room: &MapRoom, sid: &str) -> Option<Value> {
    if room.map_id == super::arena::MAP {
        return super::arena::fighter_character(room, sid);
    }
    let p = room.players.get(sid)?;
    db.characters.get(&p.account_id).cloned()
}

/// Only combat runtime fields can change here. Arena snapshots never write
/// through to the owner's real hp/mp/effects/charge or create account-zero jobs.
fn store_runtime(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    ch: &Value,
) -> bool {
    if room.map_id == super::arena::MAP {
        if let Some(target) = super::arena::fighter_character_mut(room, sid) {
            for key in [RUNTIME, "thanLuc"] {
                target[key] = ch[key].clone();
            }
        }
        return false;
    }
    let Some(p) = room.players.get(sid) else {
        return false;
    };
    let Some(target) = db.characters.get_mut(&p.account_id) else {
        return false;
    };
    if !owner_valid(state, room, p, target) {
        return false;
    }
    for key in [RUNTIME, "thanLuc", "hp", "mp", "effects"] {
        target[key] = ch[key].clone();
    }
    true
}

pub async fn activate(
    state: &Arc<AppState>,
    room: &Arc<RwLock<MapRoom>>,
    sid: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
) {
    let now = Utc::now().timestamp_millis();
    let cfg = state.config.read().await.clone();
    let mut room = room.write().await;
    if !room
        .players
        .get(sid)
        .is_some_and(|player| player.account_id == account_id)
    {
        return;
    }
    let result = crate::ws::commit_room_change(state, &mut room, |db, next| {
        let kills = activate_in_db(state, db, next, sid, account_id, now, &cfg.combat)?;
        reward_kills(state, db, next, kills, &cfg)?;
        super::arena::checkpoint_in_db(db, next, now);
        Ok(())
    })
    .await;
    match result {
        Ok(()) => {}
        Err(error) => {
            tracing::warn!(%error, account_id, "Phap Tuong activation was not committed");
            reject_action(tx, &error.to_string());
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn activate_in_db(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    account_id: u64,
    now: i64,
    cfg: &crate::config::CombatConfig,
) -> anyhow::Result<Vec<DotKill>> {
    let Some(player) = room.players.get(sid).filter(|p| p.account_id == account_id) else {
        return Ok(Vec::new());
    };
    let Some(mut ch) = character(db, room, sid) else {
        return Ok(Vec::new());
    };
    if !owner_valid(state, room, player, &ch)
        || !fight_live(room, sid, now)
        || player.hp <= 0
        || player.dead_at != 0
        || effects::flag(state, &player.effects, "stun", now)
    {
        anyhow::bail!("Không thể giáng lâm lúc này.");
    }
    let nt = &ch["tuLuyen"]["nt"];
    let Some(f) = nt["on"].as_str().and_then(form) else {
        anyhow::bail!("Chưa chọn Pháp Tướng.");
    };
    let stars = nt["forms"][f.id].as_i64().unwrap_or(0);
    let nt_level = nt["lv"].as_i64().unwrap_or(0);
    if stars <= 0 || stars > 10 || nt_level <= 0 {
        anyhow::bail!("Chưa sở hữu Pháp Tướng này.");
    }
    if ch[RUNTIME]["until"].as_i64().unwrap_or(0) > now
        || FORM_EFFECTS
            .iter()
            .any(|id| player.effects.get(*id).is_some_and(|e| e.until > now))
    {
        anyhow::bail!("Đang hóa thân Pháp Tướng.");
    }
    if number(&ch, "thanLuc") < 100.0 {
        anyhow::bail!("Cần tích đủ 100 Thần Lực.");
    }
    let t = talents(nt);
    let duration =
        ((15000 + 1000 * stars + t.duration) as f64 * (1.0 + t.duration_mult)).round() as i64;
    let until = now.saturating_add(duration);
    let interval = (f.interval as f64 * t.rate).round() as i64;
    ch["thanLuc"] = json!(0);
    ch[RUNTIME] = json!({"form":f.id,"stars":stars,"level":nt_level,"until":until,"nextStrike":now+interval,"nextHeal":now+1000,"talents":t});
    let player = room.players.get_mut(sid).unwrap();
    clear_form(player);
    effects::apply(
        state,
        &mut player.effects,
        &json!({"id":f.effect,"durationMs":duration,"stacks":stars.min(5)+t.stacks}),
        1,
        player.max_hp,
        now,
    );
    if let Some(id) = &t.during {
        effects::apply(
            state,
            &mut player.effects,
            &json!({"id":id,"durationMs":duration}),
            1,
            player.max_hp,
            now,
        );
    }
    let heal_out =
        number(&ch["stats"], "healOut") + effects::modifier(state, &player.effects, "healOut", now);
    let shield = (f.shield * stars as f64 + t.shield) * (1.0 + heal_out).max(0.0);
    if shield > 0.0 {
        effects::apply(
            state,
            &mut player.effects,
            &json!({"id":"shield","durationMs":duration,"shieldPct":shield}),
            1,
            player.max_hp,
            now,
        );
    }
    let healed = healing(state, player, &ch, t.open_heal, now);
    player.hp = player.hp.saturating_add(healed).min(player.max_hp);
    persist_and_send(player, &mut ch, now);
    let caster = player.clone();
    let character = ch.clone();
    store_runtime(state, db, room, sid, &ch);
    let mut events = vec![json!({"k":"phap","id":sid,"form":f.id,"n":stars,"wave":t.wave})];
    let mut kills = Vec::new();
    if t.wave {
        let ids = nearby(room, caster.x, caster.y, 4.0);
        for id in ids {
            strike(
                state,
                db,
                room,
                &caster,
                &character,
                f,
                &t,
                &id,
                2.5,
                Some(json!({"id":"stun","to":"target","durationMs":800})),
                now,
                cfg.monster_respawn_multiplier,
                &mut events,
                &mut kills,
            )?;
        }
        for id in player_targets(
            state,
            db,
            room,
            &caster,
            &character,
            f,
            &t,
            Some(4.0),
            now,
            cfg.pvp_enabled,
        ) {
            strike_player(
                state,
                db,
                room,
                &caster,
                &character,
                f,
                &t,
                &id,
                2.5,
                Some(json!({"id":"stun","to":"target","durationMs":800})),
                now,
                &mut events,
                cfg.pvp_enabled,
            )?;
        }
    }
    publish(room, &caster, &events);
    Ok(kills)
}

fn nearby(room: &MapRoom, x: f64, y: f64, radius: f64) -> Vec<String> {
    if room.map_id == super::arena::MAP {
        return Vec::new();
    }
    let mut targets: Vec<_> = room
        .monsters
        .iter()
        .filter(|(_, m)| m.hp > 0 && (m.x - x).hypot(m.y - y) <= radius)
        .map(|(id, m)| (id.clone(), (m.x - x).hypot(m.y - y)))
        .collect();
    targets.sort_by(|a, b| a.1.total_cmp(&b.1).then(a.0.cmp(&b.0)));
    targets.into_iter().map(|(id, _)| id).collect()
}

fn strike_targets(
    room: &MapRoom,
    p: &PlayerRoomEntity,
    ch: &Value,
    f: Form,
    t: &Talents,
) -> Vec<String> {
    if f.radius > 0.0 {
        return nearby(room, p.x, p.y, f.radius + t.radius);
    }
    let range = number(&ch["stats"], "range").max(0.0);
    let targets = nearby(room, p.x, p.y, range);
    let primary = p
        .target_id
        .as_ref()
        .filter(|id| targets.contains(id))
        .cloned()
        .or_else(|| targets.first().cloned());
    let Some(primary) = primary else {
        return Vec::new();
    };
    let mut result = vec![primary.clone()];
    if t.radius > 0.0 {
        let m = &room.monsters[&primary];
        if let Some(extra) = nearby(room, m.x, m.y, t.radius)
            .into_iter()
            .find(|id| id != &primary)
        {
            result.push(extra);
        }
    }
    result
}

#[allow(clippy::too_many_arguments)]
fn player_targets(
    state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    p: &PlayerRoomEntity,
    ch: &Value,
    f: Form,
    t: &Talents,
    wave: Option<f64>,
    now: i64,
    pvp_enabled: bool,
) -> Vec<String> {
    if super::pvp::protected_map(state, room) || !fight_live(room, &p.session_id, now) {
        return Vec::new();
    }
    let radius = wave.unwrap_or(if f.radius > 0.0 {
        f.radius + t.radius
    } else {
        number(&ch["stats"], "range").max(0.0)
    });
    let mut candidates = Vec::new();
    for (sid, target) in &room.players {
        if sid == &p.session_id || target.hp <= 0 || target.dead_at != 0 {
            continue;
        }
        let Some(target_ch) = character(db, room, sid) else {
            continue;
        };
        let eligible = super::arena::can_attack(room, &p.session_id, sid, now)
            .or_else(|| {
                crate::ws::guild_events::event_player_attack(
                    state,
                    db,
                    room,
                    p.account_id,
                    target.account_id,
                    now,
                )
            })
            .unwrap_or_else(|| {
                pvp_enabled && super::pvp::can_attack(ch, &target_ch, false, false, false)
            });
        let distance = (target.x - p.x).hypot(target.y - p.y);
        if eligible && owner_valid(state, room, target, &target_ch) && distance <= radius {
            candidates.push((sid.clone(), distance));
        }
    }
    candidates.sort_by(|a, b| a.1.total_cmp(&b.1).then(a.0.cmp(&b.0)));
    if wave.is_some() || f.radius > 0.0 {
        return candidates.into_iter().map(|p| p.0).collect();
    }
    // One-target forms keep one primary across PvE and PvP. Do not create a
    // second independent hit when the selected target is a monster.
    let primary = p
        .target_id
        .as_ref()
        .filter(|id| candidates.iter().any(|v| &v.0 == *id))
        .cloned()
        .or_else(|| {
            if p.target_id
                .as_ref()
                .is_some_and(|id| room.monsters.get(id).is_some_and(|m| m.hp > 0))
            {
                None
            } else {
                candidates.first().map(|v| v.0.clone())
            }
        });
    let Some(primary) = primary else {
        return Vec::new();
    };
    let mut result = vec![primary.clone()];
    if t.radius > 0.0 {
        let target = &room.players[&primary];
        // Public radius talent adds one nearby victim for single-target forms.
        let mut extras = Vec::new();
        for (sid, other) in &room.players {
            if sid == &primary
                || sid == &p.session_id
                || other.hp <= 0
                || other.dead_at != 0
                || (target.x - other.x).hypot(target.y - other.y) > t.radius
            {
                continue;
            }
            let Some(other_ch) = character(db, room, sid) else {
                continue;
            };
            if owner_valid(state, room, other, &other_ch)
                && super::arena::can_attack(room, &p.session_id, sid, now)
                    .or_else(|| {
                        crate::ws::guild_events::event_player_attack(
                            state,
                            db,
                            room,
                            p.account_id,
                            other.account_id,
                            now,
                        )
                    })
                    .unwrap_or_else(|| {
                        pvp_enabled && super::pvp::can_attack(ch, &other_ch, false, false, false)
                    })
            {
                extras.push(sid.clone());
            }
        }
        extras.sort();
        if let Some(extra) = extras.first() {
            result.push(extra.clone());
        }
    }
    result
}

fn die(p: &mut PlayerRoomEntity, source: &str, now: i64, events: &mut Vec<Value>) {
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
fn strike_player(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    source: &PlayerRoomEntity,
    ch: &Value,
    f: Form,
    t: &Talents,
    id: &str,
    power: f64,
    spec_override: Option<Value>,
    now: i64,
    events: &mut Vec<Value>,
    pvp_enabled: bool,
) -> anyhow::Result<()> {
    if super::pvp::protected_map(state, room)
        || !fight_live(room, &source.session_id, now)
        || !owner_valid(state, room, source, ch)
        || room
            .players
            .get(&source.session_id)
            .is_none_or(|p| p.hp <= 0 || p.dead_at != 0)
    {
        return Ok(());
    }
    let Some(target_ch) = character(db, room, id) else {
        return Ok(());
    };
    let Some(target) = room.players.get(id).filter(|p| p.hp > 0 && p.dead_at == 0) else {
        return Ok(());
    };
    if super::hoang_lang_secret::protected(&target_ch, now)
        || !owner_valid(state, room, target, &target_ch)
        || !super::arena::can_attack(room, &source.session_id, id, now)
            .or_else(|| {
                crate::ws::guild_events::event_player_attack(
                    state,
                    db,
                    room,
                    source.account_id,
                    target.account_id,
                    now,
                )
            })
            .unwrap_or_else(|| {
                pvp_enabled && super::pvp::can_attack(ch, &target_ch, false, false, false)
            })
    {
        return Ok(());
    }
    let war_multiplier =
        super::war::damage_multiplier(db, room, source.account_id, target.account_id, now);
    let attack = (number(&ch["stats"], "patk")
        * (1.0 + effects::modifier(state, &source.effects, "patkPct", now)).max(0.0))
    .max(
        number(&ch["stats"], "matk")
            * (1.0 + effects::modifier(state, &source.effects, "matkPct", now)).max(0.0),
    );
    // The public form publishes max-attack scaling and effect values, but no
    // physical/magical/crit/PvP-specific formula. Preserve the same untyped
    // basis as PvE rather than inventing a damage type or private coefficient.
    let damage = (attack
        * power
        * (1.0
            + number(&ch["stats"], "dmgPct")
            + effects::modifier(state, &source.effects, "dmgPct", now))
        .max(0.1)
        * war_multiplier)
        .round()
        .clamp(1.0, i64::MAX as f64) as i64;
    let p = room.players.get_mut(id).unwrap();
    let target_account = p.account_id;
    let resistance =
        number(&target_ch["stats"], "effRes") + effects::modifier(state, &p.effects, "effRes", now);
    let reflect = number(&target_ch["stats"], "reflect")
        + effects::modifier(state, &p.effects, "reflect", now);
    let residual = effects::absorb_with_base(
        state,
        &mut p.effects,
        damage,
        number(&target_ch["stats"], "dmgTakenPct"),
        now,
    );
    let lost = residual.min(p.hp).max(0);
    p.hp = p.hp.saturating_sub(residual).max(0);
    p.meditate = false;
    if lost > 0 && room.map_id != super::arena::MAP {
        super::soul::player_damage(db, p);
        if let Some(ch) = db.characters.get_mut(&p.account_id) {
            ch["lastHurtAt"] = json!(now);
        }
    }
    let mut spec = spec_override.unwrap_or_else(|| {
        json!({"id":f.debuff,"to":"target","durationMs":f.duration,
        "power":f.dot_power,"stacks":1,"chance":f.chance})
    });
    spec = effects::scale_debuff_spec(
        state,
        &spec,
        number(&ch["stats"], "effHit") + effects::modifier(state, &source.effects, "effHit", now),
        resistance,
    );
    if p.hp > 0
        && rand::thread_rng().gen_bool(spec["chance"].as_f64().unwrap_or(1.0).clamp(0.0, 1.0))
    {
        effects::apply_from(
            state,
            &mut p.effects,
            &spec,
            1,
            p.max_hp,
            now,
            Some(DotSource {
                account_id: source.account_id,
                name: source.name.clone(),
                attack,
                dot_pct: number(&ch["stats"], "dotPct")
                    + effects::modifier(state, &source.effects, "dotPct", now),
                power: 0.0,
                stacks: 0,
            }),
        );
    }
    if p.hp > 0 && t.slow > 0.0 && rand::thread_rng().gen_bool(t.slow.clamp(0.0, 1.0)) {
        effects::apply(
            state,
            &mut p.effects,
            &json!({"id":"slow","to":"target","durationMs":2000}),
            1,
            p.max_hp,
            now,
        );
    }
    events.push(json!({"k":"hit","from":source.session_id,"to":id,"dmg":residual,
        "absorbed":damage.saturating_sub(residual).max(0),"crit":false,"el":f.element,"elem":f.element}));
    die(p, &source.name, now, events);
    let target_dead = p.hp == 0 && p.dead_at == now;
    let mut target_ch = target_ch;
    persist_and_send(p, &mut target_ch, now);
    store_runtime(state, db, room, id, &target_ch);
    let mut applied_hits = Vec::new();
    let mut deaths = Vec::new();
    let mut fallen = Vec::new();
    if lost > 0 {
        applied_hits.push((source.account_id, target_account, lost));
    }
    if target_dead {
        deaths.push((source.account_id, target_account));
        fallen.push(id.to_owned());
    }
    if lost > 0 {
        if let Some(p) = room
            .players
            .get_mut(&source.session_id)
            .filter(|p| p.hp > 0 && p.dead_at == 0)
        {
            let heal = (lost as f64
                * (number(&ch["stats"], "lifesteal")
                    + effects::modifier(state, &source.effects, "lifesteal", now))
                .clamp(0.0, 1.0)
                * (1.0
                    + number(&ch["stats"], "healPct")
                    + effects::modifier(state, &source.effects, "healPct", now))
                .max(0.0))
            .round() as i64;
            p.hp = p.hp.saturating_add(heal).min(p.max_hp);
            p.effects.retain(|id, _| {
                !state.mechanics_raw["effects"][id]["consumeOnHit"]
                    .as_bool()
                    .unwrap_or(false)
            });
            let reflected = effects::reflected_damage(lost, reflect, false);
            if reflected > 0 {
                let residual = effects::absorb_with_base(
                    state,
                    &mut p.effects,
                    reflected,
                    number(&ch["stats"], "dmgTakenPct"),
                    now,
                );
                let reflected_lost = residual.min(p.hp).max(0);
                p.hp = p.hp.saturating_sub(residual).max(0);
                if reflected_lost > 0 && room.map_id != super::arena::MAP {
                    applied_hits.push((target_account, source.account_id, reflected_lost));
                    super::soul::player_damage(db, p);
                    if let Some(ch) = db.characters.get_mut(&p.account_id) {
                        ch["lastHurtAt"] = json!(now);
                    }
                }
                events
                    .push(json!({"k":"hit","to":source.session_id,"dmg":residual,"by":"reflect"}));
                die(p, "Phản đòn", now, events);
            }
            let mut source_ch = ch.clone();
            let source_dead = p.hp == 0 && p.dead_at == now;
            persist_and_send(p, &mut source_ch, now);
            store_runtime(state, db, room, &source.session_id, &source_ch);
            if source_dead {
                deaths.push((target_account, source.account_id));
                fallen.push(source.session_id.clone());
            }
        }
    }
    if room.map_id != super::arena::MAP {
        // Finish runtime snapshot writes before applying authoritative receipts,
        // protection, bounty, rankings and soul changes to the live database.
        for (attacker, victim, applied) in applied_hits {
            crate::ws::guild_events::record_player_damage(
                db, room, attacker, victim, applied, now,
            )?;
            if let Some(ch) = db.characters.get_mut(&attacker) {
                super::hoang_lang_secret::end_protection(ch, now);
            }
        }
        for (killer, victim) in deaths {
            if !crate::ws::guild_events::record_pvp_kill(state, db, room, killer, victim, now) {
                let bounty = super::social_economy::record_pvp_kill(state, db, killer, victim, now);
                super::rankings::record_overworld_kill(
                    state, db, room, killer, victim, now, bounty,
                );
                super::soul::record_pvp_death(state, db, room, killer, victim, now);
            }
        }
    }
    // Record provenance after the runtime snapshots have been stored, then
    // dispatch each actual death through the same altar rules as direct PvP.
    for sid in fallen {
        let Some(player) = room.players.get(&sid) else {
            continue;
        };
        let (x, y) = (player.x, player.y);
        if room.map_id != super::arena::MAP {
            super::combat::bi_ngan::record_death(db, player, "player", now);
        }
        super::combat::bi_ngan::enemy_fell(state, db, room, x, y, Some(&sid), now)?;
    }
    Ok(())
}

#[allow(clippy::too_many_arguments)]
fn strike(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    p: &PlayerRoomEntity,
    ch: &Value,
    f: Form,
    t: &Talents,
    id: &str,
    power: f64,
    spec_override: Option<Value>,
    now: i64,
    respawn_mult: f64,
    events: &mut Vec<Value>,
    kills: &mut Vec<DotKill>,
) -> anyhow::Result<()> {
    if !crate::ws::guild_events::allow_monster_damage(state, db, room, p.account_id, id, now) {
        return Ok(());
    }
    let event = crate::ws::guild_events::is_event_map(&room.map_id);
    let map = room.map_id.clone();
    let instance = crate::ws::guild_events::room_instance(room)
        .unwrap_or("")
        .to_owned();
    let reward_presence = super::consumables::room_reward_presence(state, db, room);
    let near_partners = super::partner_combat::nearby(state, db, room, now);
    let Some(m) = room.monsters.get_mut(id).filter(|m| m.hp > 0) else {
        return Ok(());
    };
    let attack = (number(&ch["stats"], "patk")
        * (1.0 + effects::modifier(state, &p.effects, "patkPct", now)).max(0.0))
    .max(
        number(&ch["stats"], "matk")
            * (1.0 + effects::modifier(state, &p.effects, "matkPct", now)).max(0.0),
    );
    let boss = if spec_override.is_none() && (m.is_boss || m.is_elite) {
        1.0 + t.boss
    } else {
        1.0
    };
    // The public catalog defines a fraction of attack without a physical or
    // magical damage type. Keep that basis without inventing either type.
    let raw = (attack
        * power
        * boss
        * (1.0
            + number(&ch["stats"], "dmgPct")
            + effects::modifier(state, &p.effects, "dmgPct", now))
        .max(0.1))
    .round()
    .clamp(1.0, i64::MAX as f64) as i64;
    let residual = effects::absorb(state, &mut m.effects, raw, now);
    let damage = super::combat::resolve_monster_damage_with_presence(
        state,
        db,
        &map,
        &instance,
        p.account_id,
        m,
        residual,
        now,
        &reward_presence,
    )?;
    if damage > 0 {
        m.damage_contributors.insert(p.account_id, now);
    }
    m.target_session = Some(p.session_id.clone());
    events.push(json!({"k":"hit","from":p.session_id,"to":id,"dmg":damage,"crit":false,"el":f.element,"elem":f.element}));
    let mut spec=spec_override.unwrap_or_else(||json!({"id":f.debuff,"to":"target","durationMs":f.duration,"power":f.dot_power,"stacks":1,"chance":f.chance}));
    let resistance = state
        .monsters_catalog
        .get(&m.kind)
        .map(|v| number(v, "effRes"))
        .unwrap_or(0.0)
        + effects::modifier(state, &m.effects, "effRes", now);
    spec = effects::scale_debuff_spec(
        state,
        &spec,
        number(&ch["stats"], "effHit") + effects::modifier(state, &p.effects, "effHit", now),
        resistance,
    );
    if m.hp > 0
        && rand::thread_rng().gen_bool(spec["chance"].as_f64().unwrap_or(1.0).clamp(0.0, 1.0))
    {
        effects::apply_from(
            state,
            &mut m.effects,
            &spec,
            1,
            p.max_hp,
            now,
            Some(DotSource {
                account_id: p.account_id,
                name: p.name.clone(),
                attack,
                dot_pct: number(&ch["stats"], "dotPct")
                    + effects::modifier(state, &p.effects, "dotPct", now),
                power: 0.0,
                stacks: 0,
            }),
        );
    }
    if m.hp > 0 && t.slow > 0.0 && rand::thread_rng().gen_bool(t.slow.clamp(0.0, 1.0)) {
        effects::apply(
            state,
            &mut m.effects,
            &json!({"id":"slow","to":"target","durationMs":2000}),
            1,
            p.max_hp,
            now,
        );
    }
    crate::ws::guild_events::record_monster_damage(state, db, room, p.account_id, id, damage, now)?;
    let Some(m) = room.monsters.get_mut(id) else {
        return Ok(());
    };
    let fallen = if m.hp == 0 {
        let fallen = (m.x, m.y);
        let hunt_eligible =
            !crate::ws::sect_stage::is_training_dummy(id) && !super::tong_van::is_cart(&m.kind);
        m.action = "dead".into();
        if !event && !super::tong_van::is_cart(&m.kind) && !m.is_world_boss {
            m.respawn_at = monster_respawn_at(m, now, respawn_mult);
        }
        m.target_session = None;
        m.pending_telegraph = None;
        m.triggered_phases.clear();
        m.enraged = false;
        m.effects.clear();
        m.last_killer = p.name.clone();
        events.push(json!({"k":"death","id":id,"to":p.session_id}));
        if event
            || crate::ws::sect_stage::is_training_dummy(id)
            || super::tong_van::is_cart(&m.kind)
            || m.is_world_boss
            || super::tide::is_monster(id)
            || super::treasure_hunt::is_monster(id)
        {
            m.damage_contributors.clear();
        } else {
            kills.push(DotKill {
                monster_id: id.into(),
                kind: m.kind.clone(),
                is_boss: m.is_boss,
                tu_vi: m.tu_vi,
                linh_thach: m.linh_thach,
                drops: m.drops.clone(),
                gear_drop: m.gear_drop.clone(),
                killer_account_id: p.account_id,
                killer_name: p.name.clone(),
                damage_contributors: std::mem::take(&mut m.damage_contributors),
            });
        }
        Some((fallen, hunt_eligible, m.respawn_at))
    } else {
        None
    };
    if let Some(((x, y), hunt_eligible, respawn_at)) = fallen {
        super::combat::bi_ngan::enemy_fell(state, db, room, x, y, None, now)?;
        if hunt_eligible {
            let receipt = super::combat::monster_death_receipt(&room.room_id, id, respawn_at, now);
            super::partner_combat::grant_hunt_kill(
                db,
                room,
                near_partners.get(&p.account_id),
                &receipt,
                now,
            );
        }
    }
    Ok(())
}

fn publish(room: &MapRoom, p: &PlayerRoomEntity, events: &[Value]) {
    let mut players = serde_json::Map::new();
    if let Some(current) = room.players.get(&p.session_id) {
        players.insert(p.session_id.clone(), serialize_player_entity(current));
    }
    let mut monsters = serde_json::Map::new();
    let mut removed = Vec::new();
    for event in events.iter().filter(|v| v["k"] == "hit") {
        if let Some(id) = event["to"].as_str() {
            if let Some(player) = room.players.get(id) {
                players.insert(id.to_owned(), serialize_player_entity(player));
            }
            if let Some(m) = room.monsters.get(id) {
                if m.hp > 0 {
                    monsters.insert(id.into(), serialize_monster(m));
                } else if !removed.iter().any(|v: &String| v == id) {
                    removed.push(id.to_owned());
                }
            }
        }
    }
    broadcast_room_packet(
        room,
        &json!({"_op":"patch","players":players,"monsters":monsters,"removedMonsters":removed}),
    );
    if !events.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"msg","type":"fx","data":events}));
    }
}

fn reward_kills(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    kills: Vec<DotKill>,
    cfg: &crate::config::ServerConfig,
) -> anyhow::Result<()> {
    for kill in kills {
        let credited = credited_accounts(state, db, room, &kill.damage_contributors);
        if let Some(reward) =
            grant_dot_kill_with_room_credits_in_db(state, db, room, kill, cfg, &credited)?
        {
            for p in room
                .players
                .values()
                .filter(|p| p.account_id == reward.account_id)
            {
                if !state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|id| id.value() != &p.session_id)
                {
                    send_room_msg(&p.tx, "me", reward.character.clone());
                }
            }
        }
    }
    Ok(())
}

pub async fn tick(state: &Arc<AppState>, room: &Arc<RwLock<MapRoom>>, now: i64) {
    let cfg = state.config.read().await.clone();
    let mut room = room.write().await;
    let active = if room.map_id == super::arena::MAP {
        room.arena.as_ref().is_some_and(|battle| {
            battle.attacker[RUNTIME].is_object() || battle.foe[RUNTIME].is_object()
        })
    } else {
        let db = state.db.read().await;
        room.players.values().any(|p| {
            db.characters
                .get(&p.account_id)
                .is_some_and(|ch| ch[RUNTIME].is_object())
        })
    };
    if !active {
        return;
    }
    if let Err(error) = crate::ws::commit_room_change(state, &mut room, |db, next| {
        let kills = tick_in_db(state, db, next, now, &cfg.combat)?;
        reward_kills(state, db, next, kills, &cfg)?;
        super::arena::checkpoint_in_db(db, next, now);
        Ok(())
    })
    .await
    {
        tracing::error!(%error, room_id = %room.room_id, "Phap Tuong tick was not committed");
    }
}

fn tick_in_db(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
    cfg: &crate::config::CombatConfig,
) -> anyhow::Result<Vec<DotKill>> {
    let mut kills = Vec::new();
    let mut ids: Vec<_> = room.players.keys().cloned().collect();
    ids.sort();
    for sid in ids {
        let p = room.players[&sid].clone();
        let Some(mut ch) = character(db, room, &sid) else {
            continue;
        };
        if !ch[RUNTIME].is_object() || !owner_valid(state, room, &p, &ch) {
            continue;
        }
        let runtime = ch[RUNTIME].clone();
        let Some(f) = runtime["form"].as_str().and_then(form) else {
            ch[RUNTIME] = Value::Null;
            store_runtime(state, db, room, &sid, &ch);
            continue;
        };
        let t: Talents =
            serde_json::from_value(runtime["talents"].clone()).unwrap_or_else(|_| Talents {
                rate: 1.0,
                ..Talents::default()
            });
        let until = runtime["until"].as_i64().unwrap_or(0);
        let form_live = p.effects.get(f.effect).is_some_and(|e| e.until > now);
        if now >= until || p.hp <= 0 || p.dead_at != 0 || !form_live || !fight_live(room, &sid, now)
        {
            let p = room.players.get_mut(&sid).unwrap();
            clear_form(p);
            if now >= until && p.hp > 0 && p.dead_at == 0 {
                ch["thanLuc"] = json!(number(&ch, "thanLuc").max(t.keep as f64).min(100.0));
            }
            ch[RUNTIME] = Value::Null;
            persist_and_send(p, &mut ch, now);
            let p = p.clone();
            store_runtime(state, db, room, &sid, &ch);
            publish(room, &p, &[]);
            continue;
        }
        let mut changed = false;
        let mut events = Vec::new();
        if f.heal > 0.0 && runtime["nextHeal"].as_i64().unwrap_or(i64::MAX) <= now {
            ch[RUNTIME]["nextHeal"] = json!(now + 1000);
            let p = room.players.get_mut(&sid).unwrap();
            let before = p.hp;
            p.hp =
                p.hp.saturating_add(healing(state, p, &ch, f.heal, now))
                    .min(p.max_hp);
            if p.hp > before {
                events.push(json!({"k":"heal","to":sid,"amount":p.hp-before}));
            }
            changed = true;
        }
        let due = runtime["nextStrike"].as_i64().unwrap_or(i64::MAX) <= now;
        if due {
            ch[RUNTIME]["nextStrike"] =
                json!(now + (f.interval as f64 * t.rate.max(0.1)).round() as i64);
            changed = true;
        }
        let character = ch.clone();
        let caster = room.players[&sid].clone();
        if changed {
            persist_and_send(&caster, &mut ch, now);
            store_runtime(state, db, room, &sid, &ch);
        }
        if due {
            let player_targets = player_targets(
                state,
                db,
                room,
                &caster,
                &character,
                f,
                &t,
                None,
                now,
                cfg.pvp_enabled,
            );
            let targets = if f.radius <= 0.0 && !player_targets.is_empty() {
                Vec::new()
            } else {
                strike_targets(room, &caster, &character, f, &t)
            };
            if let Some(primary) = targets.first() {
                events.push(json!({"k":"phap","id":sid,"form":f.id,"hit":true,"to":primary,"n":runtime["stars"],"r":f.radius+t.radius}));
            }
            let power = f.power
                * (1.0 + 0.1 * (number(&runtime, "stars") - 1.0))
                * (1.0 + number(&runtime, "level") / 100.0)
                * (1.0 + t.power);
            for target in targets {
                strike(
                    state,
                    db,
                    room,
                    &caster,
                    &character,
                    f,
                    &t,
                    &target,
                    power,
                    None,
                    now,
                    cfg.monster_respawn_multiplier,
                    &mut events,
                    &mut kills,
                )?;
            }
            for target in player_targets {
                strike_player(
                    state,
                    db,
                    room,
                    &caster,
                    &character,
                    f,
                    &t,
                    &target,
                    power,
                    None,
                    now,
                    &mut events,
                    cfg.pvp_enabled,
                )?;
            }
        }
        if changed {
            publish(room, &caster, &events);
        }
    }
    Ok(kills)
}

#[cfg(test)]
#[path = "phap_tuong_activity_tests.rs"]
mod activity_tests;

#[cfg(test)]
#[path = "phap_tuong_death_tests.rs"]
mod death_tests;

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    async fn fixture(
        form: &str,
        stars: i64,
        level: i64,
        tt: Value,
    ) -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        String,
    ) {
        let state = test_support::state();
        let mut ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["map"] = json!("vanKhe");
        ch["thanLuc"] = json!(100);
        ch["tuLuyen"]["nt"] = json!({"lv":level,"on":form,"forms":{form:stars},"tt":tt});
        ch["stats"] = json!({"patk":100,"matk":100,"range":6});
        state.db.write().await.characters.insert(1, ch);
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut p = test_support::player(1, tx.clone());
        p.hp = 100;
        let id;
        {
            let mut r = room.write().await;
            let mut monster = r.monsters.values().next().unwrap().clone();
            r.monsters.clear();
            id = monster.id.clone();
            monster.kind = "pt-test".into();
            monster.x = p.x + 1.0;
            monster.y = p.y;
            monster.hp = 1000;
            monster.max_hp = 1000;
            monster.is_boss = false;
            monster.is_world_boss = false;
            monster.is_elite = false;
            monster.effects.clear();
            monster.drops.clear();
            monster.gear_drop = None;
            r.monsters.insert(id.clone(), monster);
            p.target_id = Some(id.clone());
            r.players.insert(p.session_id.clone(), p);
        }
        (state, room, tx, id)
    }

    #[tokio::test]
    async fn activation_uses_owned_form_and_talents_without_charging_twice() {
        let (state, room, tx, _) = fixture("huyenVu", 10, 45, json!([2, 0, 0, 1, 0])).await;
        activate(&state, &room, "test", 1, &tx).await;
        let until;
        {
            let r = room.read().await;
            let p = &r.players["test"];
            assert_eq!(p.hp, 160);
            assert_eq!(p.effects["ptHuyenVu"].stacks, 6);
            assert!((p.effects["shield"].shield - 240.0).abs() < 0.000001);
            assert_eq!(p.effects["ptThanNo"].stacks, 1);
            until = p.effects["ptHuyenVu"].until;
        }
        let before = state.db.read().await.characters[&1][RUNTIME].clone();
        assert_eq!(
            before["until"].as_i64().unwrap() - before["nextHeal"].as_i64().unwrap(),
            24000
        );
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 0);
        state.db.write().await.characters.get_mut(&1).unwrap()["thanLuc"] = json!(100);
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(state.db.read().await.characters[&1][RUNTIME], before);
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 100);
        assert_eq!(
            room.read().await.players["test"].effects["ptHuyenVu"].until,
            until
        );
        activate(&state, &room, "test", 999, &tx).await;
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 100);
    }

    #[tokio::test]
    async fn activation_applies_outgoing_healing_to_heal_and_shield() {
        let (state, room, tx, _) = fixture("huyenVu", 10, 45, json!([2, 0, 0, 1, 0])).await;
        {
            let mut r = room.write().await;
            let player = r.players.get_mut("test").unwrap();
            assert!(effects::apply(
                &state,
                &mut player.effects,
                &json!({"id":"hoiXuan","durationMs":60_000}),
                1,
                player.max_hp,
                Utc::now().timestamp_millis(),
            ));
        }

        activate(&state, &room, "test", 1, &tx).await;

        let r = room.read().await;
        let player = &r.players["test"];
        assert_eq!(player.hp, 166);
        assert!((player.effects["shield"].shield - 264.0).abs() < 0.000001);
    }

    #[tokio::test]
    async fn failed_activation_rolls_back_charge_wave_rewards_and_packets_then_retries_once() {
        let (state, room, _, monster) =
            fixture("bachHo", 1, 45, json!([null, null, null, null, 1])).await;
        let (tx, mut packets) = mpsc::unbounded_channel();
        {
            let mut room = room.write().await;
            room.players.get_mut("test").unwrap().tx = tx.clone();
            let target = room.monsters.get_mut(&monster).unwrap();
            target.hp = 1;
            target.tu_vi = 50;
            target.linh_thach = (2, 2);
        }
        state.save_db().await.unwrap();
        let before_db = serde_json::to_value(&*state.db.read().await).unwrap();
        let before_room = crate::ws::serialize_room_state(&*room.read().await);
        let before_file = tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();

        activate(&state, &room, "test", 1, &tx).await;

        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            before_db
        );
        assert_eq!(
            crate::ws::serialize_room_state(&*room.read().await),
            before_room
        );
        assert_eq!(
            tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
            before_file
        );
        let rejected: Value = serde_json::from_str(&packets.try_recv().unwrap()).unwrap();
        assert_eq!(rejected["type"], "toast");
        assert_eq!(rejected["data"]["kind"], "error");
        assert!(packets.try_recv().is_err());

        tokio::fs::remove_dir(blocked).await.unwrap();
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(room.read().await.monsters[&monster].hp, 0);
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["thanLuc"], 0);
        assert!(committed[RUNTIME].is_object());
        assert!(
            committed["tuVi"].as_i64().unwrap()
                >= before_db["characters"]["1"]["tuVi"].as_i64().unwrap() + 50
        );
        let persisted: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(persisted.characters[&1], committed);
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(state.db.read().await.characters[&1], committed);
    }

    #[tokio::test]
    async fn failed_periodic_strike_rolls_back_pvp_death_monster_reward_and_packets() {
        let (state, room, _, monster) = fixture("chuTuoc", 1, 1, json!([])).await;
        let (tx, mut packets) = mpsc::unbounded_channel();
        {
            let mut room = room.write().await;
            room.map_id = "bichThao".into();
            room.room_id = "room_bichThao_1".into();
            room.players.get_mut("test").unwrap().tx = tx.clone();
        }
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["map"] = json!("bichThao");
            ch["realm"] = json!(1);
            ch["pk"]["mode"] = json!("party");
        }
        add_player(&state, &room, 2, "enemy", 1.0).await;
        add_player(&state, &room, 3, "bounty-poster", 20.0).await;
        {
            let mut room = room.write().await;
            room.players.get_mut("enemy").unwrap().hp = 1;
            let target = room.monsters.get_mut(&monster).unwrap();
            target.hp = 1;
            target.tu_vi = 50;
            target.linh_thach = (2, 2);
        }
        state.db.write().await.characters.get_mut(&2).unwrap()["hp"] = json!(1);
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["linhThach"] = json!(0);
            db.characters.get_mut(&2).unwrap()["soulChannel"] = json!({"kind":"rescue"});
            db.characters.get_mut(&3).unwrap()["svBounties"] = json!([{
                "target":2,"total":250,"endsAt":Utc::now().timestamp_millis()+60_000
            }]);
        }
        activate(&state, &room, "test", 1, &tx).await;
        {
            let mut current = room.write().await;
            let source = current.players.get_mut("test").unwrap();
            assert!(effects::apply(
                &state,
                &mut source.effects,
                &json!({"id":"soulBanner","durationMs":600_000}),
                1,
                source.max_hp,
                Utc::now().timestamp_millis(),
            ));
        }
        while packets.try_recv().is_ok() {}
        state.save_db().await.unwrap();
        let due = state.db.read().await.characters[&1][RUNTIME]["nextStrike"]
            .as_i64()
            .unwrap();
        let before_db = serde_json::to_value(&*state.db.read().await).unwrap();
        let before_room = crate::ws::serialize_room_state(&*room.read().await);
        let before_file = tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();

        tick(&state, &room, due).await;

        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            before_db
        );
        assert_eq!(
            crate::ws::serialize_room_state(&*room.read().await),
            before_room
        );
        assert_eq!(room.read().await.players["enemy"].dead_at, 0);
        assert_eq!(
            tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
            before_file
        );
        assert!(packets.try_recv().is_err());

        tokio::fs::remove_dir(blocked).await.unwrap();
        tick(&state, &room, due).await;
        {
            let room = room.read().await;
            assert_eq!(room.monsters[&monster].hp, 0);
            assert_eq!(room.players["enemy"].hp, 0);
            assert_eq!(room.players["enemy"].dead_at, due);
        }
        let committed = serde_json::to_value(&*state.db.read().await).unwrap();
        assert_eq!(committed["characters"]["2"]["hp"], 0);
        assert_eq!(committed["characters"]["1"]["record"]["pkKills"], 1);
        assert_eq!(committed["characters"]["1"]["record"]["hiepKills"], 1);
        assert_eq!(committed["characters"]["1"]["svBountyKills"]["2"], due);
        assert_eq!(committed["characters"]["2"]["svRankDeathAt"], due);
        assert_eq!(committed["characters"]["2"]["soul"]["status"], "waiting");
        assert_eq!(committed["characters"]["2"]["soul"]["killer"], 1);
        assert!(committed["characters"]["2"]["soulChannel"].is_null());
        assert!(committed["characters"]["3"]["svBounties"]
            .as_array()
            .unwrap()
            .is_empty());
        assert!(committed["characters"]["1"]["linhThach"].as_i64().unwrap() >= 250);
        assert!(
            committed["characters"]["1"]["tuVi"].as_i64().unwrap()
                > before_db["characters"]["1"]["tuVi"].as_i64().unwrap()
        );
        tick(&state, &room, due).await;
        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            committed
        );
    }

    #[tokio::test]
    async fn activation_rejects_locked_forms_insufficient_charge_and_dead_players() {
        let (state, room, tx, _) = fixture("thanhLong", 0, 1, json!([])).await;
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 100);
        assert!(room.read().await.players["test"].effects.is_empty());
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["tuLuyen"]["nt"]["forms"]["thanhLong"] = json!(1);
            ch["thanLuc"] = json!(99);
        }
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 99);
        state.db.write().await.characters.get_mut(&1).unwrap()["thanLuc"] = json!(100);
        room.write().await.players.get_mut("test").unwrap().hp = 0;
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 100);
        assert!(!state.db.read().await.characters[&1][RUNTIME].is_object());
    }

    #[tokio::test]
    async fn dragon_heals_each_second_and_periodic_strikes_create_attributed_poison() {
        let (state, room, tx, id) = fixture("thanhLong", 1, 1, json!([])).await;
        activate(&state, &room, "test", 1, &tx).await;
        let now = state.db.read().await.characters[&1][RUNTIME]["nextHeal"]
            .as_i64()
            .unwrap()
            - 1000;
        tick(&state, &room, now + 999).await;
        assert_eq!(room.read().await.players["test"].hp, 100);
        tick(&state, &room, now + 1000).await;
        assert_eq!(room.read().await.players["test"].hp, 106);
        tick(&state, &room, now + 1499).await;
        assert_eq!(room.read().await.monsters[&id].hp, 1000);
        tick(&state, &room, now + 1500).await;
        {
            let mut r = room.write().await;
            let m = r.monsters.get_mut(&id).unwrap();
            assert_eq!(m.hp, 970);
            let dot = &m.effects["poison"].dot_sources[0];
            assert_eq!(dot.account_id, 1);
            assert_eq!(dot.attack, 100.0);
            assert_eq!(dot.power, 0.04);
            effects::tick(&state, &mut m.effects, &mut m.hp, m.max_hp, now + 2500);
            assert_eq!(m.hp, 966);
        }
        tick(&state, &room, now + 1500).await;
        assert_eq!(room.read().await.monsters[&id].hp, 966);
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 0);
    }

    #[tokio::test]
    async fn area_strikes_use_current_positions_and_public_radius_talent() {
        let (state, room, tx, id) = fixture("chuTuoc", 1, 10, json!([null, 1])).await;
        {
            let mut r = room.write().await;
            let p = r.players["test"].clone();
            for (id, dx) in [("inside", 3.8), ("outside", 4.1)] {
                let mut extra = r.monsters.values().next().unwrap().clone();
                extra.id = id.into();
                extra.x = p.x + dx;
                r.monsters.insert(id.into(), extra);
            }
        }
        activate(&state, &room, "test", 1, &tx).await;
        let due = state.db.read().await.characters[&1][RUNTIME]["nextStrike"]
            .as_i64()
            .unwrap();
        {
            let mut r = room.write().await;
            r.monsters.get_mut(&id).unwrap().x += 10.0;
        }
        tick(&state, &room, due).await;
        let r = room.read().await;
        assert_eq!(r.monsters[&id].hp, 1000);
        assert_eq!(r.monsters["inside"].hp, 964);
        assert!(r.monsters["inside"].effects.contains_key("burn"));
        assert_eq!(r.monsters["outside"].hp, 1000);
    }

    #[tokio::test]
    async fn arrival_wave_stuns_and_kills_reward_once_while_summons_stay_dead() {
        let (state, room, tx, id) =
            fixture("bachHo", 1, 45, json!([null, null, null, null, 1])).await;
        let before = state.db.read().await.characters[&1]["tuVi"]
            .as_i64()
            .unwrap_or(0);
        {
            let mut r = room.write().await;
            let mut survivor = r.monsters[&id].clone();
            survivor.id = "survivor".into();
            survivor.x += 1.0;
            r.monsters.insert("survivor".into(), survivor);
            let m = r.monsters.get_mut(&id).unwrap();
            m.hp = 1;
            m.tu_vi = 50;
            m.linh_thach = (2, 2);
            m.respawn_ms = -1;
        }
        activate(&state, &room, "test", 1, &tx).await;
        {
            let r = room.read().await;
            assert_eq!(r.monsters[&id].hp, 0);
            assert_eq!(r.monsters[&id].respawn_at, 0);
            assert_eq!(r.monsters["survivor"].hp, 750);
            assert!(r.monsters["survivor"].effects.contains_key("stun"));
        }
        let earned = state.db.read().await.characters[&1]["tuVi"]
            .as_i64()
            .unwrap();
        assert!(earned >= before + 50);
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(state.db.read().await.characters[&1]["tuVi"], earned);
    }

    #[tokio::test]
    async fn sworn_summon_bonus_requires_ally_hp_damage_and_clears_life_credits() {
        for (shielded, expected) in [(false, 102), (true, 100)] {
            let (state, room, tx, id) =
                fixture("bachHo", 1, 45, json!([null, null, null, null, 1])).await;
            add_player(&state, &room, 2, "ally", 0.0).await;
            let bond = json!({"id":"sworn_test","name":"Test","at":0,"members":[1,2]});
            let ally_character = {
                let mut db = state.db.write().await;
                db.tu_vi_rate = 1.0;
                for aid in [1, 2] {
                    let ch = db.characters.get_mut(&aid).unwrap();
                    ch["svSworn"] = bond.clone();
                    ch["tuVi"] = json!(0);
                    ch["linhThach"] = json!(0);
                }
                db.characters[&2].clone()
            };
            {
                let mut cfg = state.config.write().await;
                cfg.rates.tu_vi_kill_multiplier = 1.0;
                cfg.rates.linh_thach_drop_multiplier = 1.0;
            }
            {
                let mut r = room.write().await;
                let ally = r.players["ally"].clone();
                let monster = r.monsters.get_mut(&id).unwrap();
                monster.tu_vi = 100;
                monster.linh_thach = (100, 100);
                if shielded {
                    assert!(effects::apply(
                        &state,
                        &mut monster.effects,
                        &json!({"id":"shield","durationMs":60000,"shieldPct":2.0}),
                        1,
                        monster.max_hp,
                        1000,
                    ));
                }
                let mut events = Vec::new();
                let mut kills = Vec::new();
                let mut db = state.db.write().await;
                strike(
                    &state,
                    &mut db,
                    &mut r,
                    &ally,
                    &ally_character,
                    form("bachHo").unwrap(),
                    &Talents::default(),
                    &id,
                    0.3,
                    None,
                    1000,
                    1.0,
                    &mut events,
                    &mut kills,
                )
                .unwrap();
                assert!(kills.is_empty());
                let monster = r.monsters.get_mut(&id).unwrap();
                assert_eq!(monster.damage_contributors.contains_key(&2), !shielded);
                monster.effects.clear();
                monster.hp = 1;
            }

            activate(&state, &room, "test", 1, &tx).await;

            let r = room.read().await;
            assert_eq!(r.monsters[&id].hp, 0);
            assert!(r.monsters[&id].damage_contributors.is_empty());
            let db = state.db.read().await;
            assert_eq!(db.characters[&1]["tuVi"], expected);
            assert_eq!(db.characters[&1]["linhThach"], 100);
            assert_eq!(db.characters[&2]["tuVi"], 0);
        }
    }

    #[tokio::test]
    async fn event_summon_damage_scores_once_persists_hp_and_never_mints_ordinary_rewards() {
        let (state, room, _tx, _) = fixture("bachHo", 1, 45, json!([])).await;
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
            .unwrap()
            .timestamp_millis();
        let (event_tx, _event_rx) = mpsc::unbounded_channel();
        state.active_sessions.insert(1, "test".into());
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["realm"] = json!(2);
        ch["layer"] = json!(3);
        ch["guild"] = json!("event-guild");
        db.guilds
            .push(json!({"id":"event-guild","name":"Event","members":[
            {"aid":1,"since":now-2*86_400_000_i64}]}));
        super::super::guild_contest::action(
            &state,
            &mut db,
            1,
            "contestJoin",
            &json!({"id":"tienMinh"}),
            now,
        )
        .unwrap();
        let ch = db.characters[&1].clone();
        let mut r = room.write().await;
        r.map_id = "tienMinhDai".into();
        r.room_id = "room_tienMinhDai_t1_1".into();
        r.players.get_mut("test").unwrap().tx = event_tx;
        super::super::guild_contest::sync_room(&state, &mut db, &mut r, now).unwrap();
        let caster = r.players["test"].clone();
        let mid = "minhChuLangTieu";
        let hp = r.monsters[mid].hp;
        let before = db.characters[&1].clone();
        let mut events = Vec::new();
        let mut kills = Vec::new();
        strike(
            &state,
            &mut db,
            &mut r,
            &caster,
            &ch,
            form("bachHo").unwrap(),
            &Talents::default(),
            mid,
            50.0,
            None,
            now + 1000,
            1.0,
            &mut events,
            &mut kills,
        )
        .unwrap();
        assert_eq!(r.monsters[mid].hp, hp - 5000);
        assert!(kills.is_empty());
        assert_eq!(db.characters[&1], before);
        assert!(
            super::super::guild_contest::view(&state, &db, 1, "tienMinh", now + 1000).unwrap()
                ["me"]["pts"]
                .as_i64()
                .unwrap()
                >= 1
        );
        r.monsters.clear();
        r.zones.clear();
        super::super::guild_contest::sync_room(&state, &mut db, &mut r, now + 1001).unwrap();
        assert_eq!(r.monsters[mid].hp, hp - 5000);

        // A changed/expired entitlement must not fall through to normal PvE.
        db.characters.get_mut(&1).unwrap()["guild"] = json!("forged-guild");
        events.clear();
        strike(
            &state,
            &mut db,
            &mut r,
            &caster,
            &ch,
            form("bachHo").unwrap(),
            &Talents::default(),
            mid,
            50.0,
            None,
            now + 1002,
            1.0,
            &mut events,
            &mut kills,
        )
        .unwrap();
        assert_eq!(r.monsters[mid].hp, hp - 5000);
        assert!(events.is_empty() && kills.is_empty());
    }

    #[tokio::test]
    async fn expiry_keeps_public_thirty_charge_once_and_old_room_cannot_strike() {
        let (state, room, tx, id) = fixture("bachHo", 1, 33, json!([null, null, null, 0])).await;
        activate(&state, &room, "test", 1, &tx).await;
        let runtime = state.db.read().await.characters[&1][RUNTIME].clone();
        let due = runtime["nextStrike"].as_i64().unwrap();
        state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!("other-map");
        tick(&state, &room, due).await;
        assert_eq!(room.read().await.monsters[&id].hp, 1000);
        state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!("vanKhe");
        let until = runtime["until"].as_i64().unwrap();
        room.write()
            .await
            .players
            .get_mut("test")
            .unwrap()
            .effects
            .clear();
        tick(&state, &room, until).await;
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 30.0);
        assert_eq!(state.db.read().await.characters[&1][RUNTIME], Value::Null);
        tick(&state, &room, until + 5000).await;
        assert_eq!(state.db.read().await.characters[&1]["thanLuc"], 30.0);
    }

    async fn add_player(
        state: &Arc<AppState>,
        room: &Arc<RwLock<MapRoom>>,
        aid: u64,
        sid: &str,
        dx: f64,
    ) {
        let mut ch = state
            .build_new_character(aid, &format!("Player{aid}"), "thaiHu", &json!({}), "kim")
            .await;
        ch["map"] = json!(room.read().await.map_id);
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        ch["hp"] = json!(1000);
        ch["stats"] =
            json!({"maxHp":1000,"maxMp":100,"patk":100,"matk":100,"range":6,"dmgTakenPct":0});
        state.db.write().await.characters.insert(aid, ch);
        let mut p = room.read().await.players["test"].clone();
        p.account_id = aid;
        p.session_id = sid.into();
        p.name = format!("Player{aid}");
        p.x += dx;
        p.hp = 1000;
        p.max_hp = 1000;
        p.effects.clear();
        p.target_id = None;
        room.write().await.players.insert(sid.into(), p);
    }

    #[tokio::test]
    async fn pvp_forms_respect_pk_party_safe_range_and_owned_instance() {
        let (state, room, tx, _) = fixture("chuTuoc", 1, 10, json!([null, 1])).await;
        {
            let mut r = room.write().await;
            r.map_id = "bichThao".into();
            r.room_id = "room_bichThao_1".into();
            r.monsters.clear();
        }
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["map"] = json!("bichThao");
            ch["realm"] = json!(1);
            ch["layer"] = json!(1);
            ch["pk"]["mode"] = json!("party");
            ch["party"] = json!("friends");
        }
        for (aid, sid, dx) in [
            (2, "enemy", 2.0),
            (3, "party", 1.0),
            (4, "outside", 4.1),
            (5, "novice", 1.5),
            (6, "stale", 2.5),
        ] {
            add_player(&state, &room, aid, sid, dx).await;
        }
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&3).unwrap()["party"] = json!("friends");
            db.characters.get_mut(&5).unwrap()["realm"] = json!(0);
            db.characters.get_mut(&6).unwrap()["map"] = json!("elsewhere");
        }
        activate(&state, &room, "test", 1, &tx).await;
        let due = state.db.read().await.characters[&1][RUNTIME]["nextStrike"]
            .as_i64()
            .unwrap();
        tick(&state, &room, due).await;
        {
            let r = room.read().await;
            assert_eq!(r.players["enemy"].hp, 964);
            assert!(r.players["enemy"].effects.contains_key("burn"));
            for sid in ["party", "outside", "novice", "stale"] {
                assert_eq!(r.players[sid].hp, 1000, "{sid}");
            }
        }
        assert_eq!(state.db.read().await.characters[&2]["hp"], 964);
        state.config.write().await.combat.pvp_enabled = false;
        tick(&state, &room, due + 2000).await;
        assert_eq!(room.read().await.players["enemy"].hp, 964);
        state.config.write().await.combat.pvp_enabled = true;
        state.db.write().await.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("peace");
        tick(&state, &room, due + 4000).await;
        assert_eq!(room.read().await.players["enemy"].hp, 964);
        state.db.write().await.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("party");
        {
            let mut r = room.write().await;
            r.map_id = "vanKhe".into();
            r.room_id = "room_vanKhe_1".into();
        }
        for aid in [1, 2, 3, 4, 5] {
            state.db.write().await.characters.get_mut(&aid).unwrap()["map"] = json!("vanKhe");
        }
        tick(&state, &room, due + 6000).await;
        assert_eq!(room.read().await.players["enemy"].hp, 964);
    }

    #[tokio::test]
    async fn single_target_form_prefers_selected_player_without_hitting_a_monster_too() {
        let (state, room, tx, monster) = fixture("thanhLong", 1, 1, json!([])).await;
        {
            let mut r = room.write().await;
            r.map_id = "bichThao".into();
            r.room_id = "room_bichThao_1".into();
        }
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["map"] = json!("bichThao");
            ch["realm"] = json!(1);
            ch["pk"]["mode"] = json!("party");
        }
        add_player(&state, &room, 2, "enemy", 1.0).await;
        room.write()
            .await
            .players
            .get_mut("test")
            .unwrap()
            .target_id = Some("enemy".into());
        activate(&state, &room, "test", 1, &tx).await;
        let due = state.db.read().await.characters[&1][RUNTIME]["nextStrike"]
            .as_i64()
            .unwrap();
        tick(&state, &room, due).await;
        let r = room.read().await;
        assert_eq!(r.players["enemy"].hp, 970);
        assert_eq!(r.monsters[&monster].hp, 1000);
        let dot = &r.players["enemy"].effects["poison"].dot_sources[0];
        assert_eq!(dot.account_id, 1);
        assert_eq!(dot.attack, 100.0);
    }

    async fn arena_fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        String,
        Value,
    ) {
        let (state, room, tx, monster) =
            fixture("thanhLong", 1, 33, json!([2, null, null, 0])).await;
        let original = state.db.read().await.characters[&1].clone();
        let now = Utc::now().timestamp_millis();
        let mut snapshot = original.clone();
        snapshot["hp"] = json!(500);
        snapshot["stats"]["maxHp"] = json!(500);
        snapshot["stats"]["maxMp"] = json!(100);
        let mut foe = snapshot.clone();
        foe["name"] = json!("ArenaFoe");
        foe["thanLuc"] = json!(100);
        {
            let mut r = room.write().await;
            r.map_id = super::super::arena::MAP.into();
            r.room_id = "room_luanKiemDai_a-pt_1".into();
            let mut p = r.players["test"].clone();
            p.account_id = 0;
            p.session_id = "arena-foe".into();
            p.name = "ArenaFoe".into();
            p.x += 1.0;
            p.hp = 500;
            p.max_hp = 500;
            p.target_id = Some("test".into());
            r.players.insert("arena-foe".into(), p);
            let owner = r.players.get_mut("test").unwrap();
            owner.target_id = Some("arena-foe".into());
            r.arena = Some(super::super::arena::ArenaBattle {
                owner: 1,
                owner_sid: "test".into(),
                foe_sid: "arena-foe".into(),
                instance: "a-pt".into(),
                attacker: snapshot,
                foe,
                starts_at: now + 3000,
                ends_at: now + 93000,
                settled: false,
                return_at: 0,
                announced: true,
                last_ai_at: now,
                ai_step: 0,
            });
        }
        (state, room, tx, monster, original)
    }

    #[tokio::test]
    async fn arena_form_checkpoints_commit_with_room_and_preserve_real_character_resources() {
        let (state, room, _, _, original) = arena_fixture().await;
        let (tx, mut packets) = mpsc::unbounded_channel();
        {
            let mut room = room.write().await;
            room.arena.as_mut().unwrap().starts_at = 0;
            room.players.get_mut("test").unwrap().tx = tx.clone();
        }
        state.db.write().await.characters.get_mut(&1).unwrap()["arena"]["_battle"] =
            json!({"id":"a-pt","done":false});
        state.save_db().await.unwrap();
        let before_db = serde_json::to_value(&*state.db.read().await).unwrap();
        let before_room = crate::ws::serialize_room_state(&*room.read().await);
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();

        activate(&state, &room, "test", 1, &tx).await;

        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            before_db
        );
        assert_eq!(
            crate::ws::serialize_room_state(&*room.read().await),
            before_room
        );
        let rejected: Value = serde_json::from_str(&packets.try_recv().unwrap()).unwrap();
        assert_eq!(rejected["data"]["kind"], "error");
        assert!(packets.try_recv().is_err());

        tokio::fs::remove_dir(&blocked).await.unwrap();
        activate(&state, &room, "test", 1, &tx).await;
        let committed = state.db.read().await.characters[&1].clone();
        let checkpoint = &committed["arena"]["_battle"]["live"][0];
        assert_eq!(checkpoint["hp"], 162);
        assert_eq!(checkpoint["runtime"]["thanLuc"], 0);
        assert!(checkpoint["runtime"][RUNTIME].is_object());
        assert_eq!(committed["thanLuc"], original["thanLuc"]);
        assert_eq!(committed["hp"], original["hp"]);
        let due = checkpoint["runtime"][RUNTIME]["nextStrike"]
            .as_i64()
            .unwrap();
        let before_room = crate::ws::serialize_room_state(&*room.read().await);
        let before_file = tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap();
        while packets.try_recv().is_ok() {}
        tokio::fs::create_dir(&blocked).await.unwrap();

        tick(&state, &room, due).await;

        assert_eq!(state.db.read().await.characters[&1], committed);
        assert_eq!(
            crate::ws::serialize_room_state(&*room.read().await),
            before_room
        );
        assert_eq!(
            tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
            before_file
        );
        assert!(packets.try_recv().is_err());

        tokio::fs::remove_dir(&blocked).await.unwrap();
        tick(&state, &room, due).await;
        let persisted: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        let ch = &persisted.characters[&1];
        assert_eq!(ch["arena"]["_battle"]["live"][1]["hp"], 460);
        assert_eq!(ch["arena"]["_battle"]["live"][0]["hp"], 168);
        assert_eq!(ch["thanLuc"], original["thanLuc"]);
        assert_eq!(ch["hp"], original["hp"]);
        assert_eq!(state.db.read().await.characters[&1], *ch);
        assert!(!persisted.characters.contains_key(&0));
    }

    #[tokio::test]
    async fn arena_activation_strikes_expiry_and_settlement_use_only_runtime_snapshots() {
        let (state, room, tx, monster, original) = arena_fixture().await;
        state.config.write().await.combat.pvp_enabled = false;
        activate(&state, &room, "test", 1, &tx).await;
        assert!(room.read().await.players["test"].effects.is_empty()); // countdown
        assert_eq!(
            room.read().await.arena.as_ref().unwrap().attacker["thanLuc"],
            100
        );
        room.write().await.arena.as_mut().unwrap().starts_at = 0;
        activate(&state, &room, "test", 1, &tx).await;
        let runtime = room.read().await.arena.as_ref().unwrap().attacker[RUNTIME].clone();
        let due = runtime["nextStrike"].as_i64().unwrap();
        assert!(runtime.is_object());
        assert_eq!(
            room.read().await.arena.as_ref().unwrap().attacker["thanLuc"],
            0
        );
        assert_eq!(room.read().await.players["test"].hp, 162);
        tick(&state, &room, due).await;
        assert_eq!(room.read().await.players["arena-foe"].hp, 460);
        assert!(room.read().await.players["arena-foe"]
            .effects
            .contains_key("poison"));
        assert_eq!(room.read().await.monsters[&monster].hp, 1000); // no arena PvE leaks
        assert_eq!(state.db.read().await.characters[&1], original);
        assert!(!state.db.read().await.characters.contains_key(&0));
        activate(&state, &room, "arena-foe", 0, &tx).await;
        assert_eq!(room.read().await.arena.as_ref().unwrap().foe["thanLuc"], 0);
        let until = runtime["until"].as_i64().unwrap();
        tick(&state, &room, until).await;
        assert_eq!(
            room.read().await.arena.as_ref().unwrap().attacker["thanLuc"],
            30.0
        );
        assert_eq!(state.db.read().await.characters[&1], original);
        assert!(!state.db.read().await.characters.contains_key(&0));
        // A fresh activation is forbidden once the arena settles.
        {
            let mut r = room.write().await;
            let battle = r.arena.as_mut().unwrap();
            battle.attacker["thanLuc"] = json!(100);
            battle.settled = true;
        }
        activate(&state, &room, "test", 1, &tx).await;
        assert_eq!(
            room.read().await.arena.as_ref().unwrap().attacker["thanLuc"],
            100
        );
        assert!(!room.read().await.arena.as_ref().unwrap().attacker[RUNTIME].is_object());
    }

    #[tokio::test]
    async fn arena_stray_players_and_stale_jobs_cannot_gain_charge_or_hit_anyone() {
        let (state, room, tx, _, original) = arena_fixture().await;
        {
            let mut r = room.write().await;
            r.arena.as_mut().unwrap().starts_at = 0;
            let mut stray = r.players["test"].clone();
            stray.session_id = "stray".into();
            stray.account_id = 7;
            r.players.insert("stray".into(), stray);
        }
        state
            .db
            .write()
            .await
            .characters
            .insert(7, original.clone());
        activate(&state, &room, "stray", 7, &tx).await;
        assert!(room.read().await.players["stray"].effects.is_empty());
        activate(&state, &room, "test", 1, &tx).await;
        let due = room.read().await.arena.as_ref().unwrap().attacker[RUNTIME]["nextStrike"]
            .as_i64()
            .unwrap();
        room.write().await.arena.as_mut().unwrap().settled = true;
        tick(&state, &room, due).await;
        let r = room.read().await;
        assert_eq!(r.players["arena-foe"].hp, 500);
        assert!(r.players["test"].effects.is_empty());
        assert!(!r.arena.as_ref().unwrap().attacker[RUNTIME].is_object());
        drop(r);
        let db = state.db.read().await;
        assert_eq!(db.characters[&1], original);
        assert_eq!(db.characters[&7], original);
        assert!(!db.characters.contains_key(&0));
    }
}
