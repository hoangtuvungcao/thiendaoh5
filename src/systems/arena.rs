//! Luận Kiếm Đài: private live duels, public Elo, rewards and season rules.
//! The legacy public Tc simulation remains as an independent test oracle.
use super::combat;
use super::inventory_smith::{character_level, insert_owned_item, pay_cost};
use crate::state::{AppState, MapRoom, PersistentDb};
use crate::ws::{
    broadcast_room_packet, check_auto_layer_up, record_quest_event, reject_action, send_room_msg,
    serialize_player_entity,
};
use chrono::{Datelike, Duration, TimeZone, Utc};
use serde_json::{json, Value};
#[cfg(test)]
use std::collections::HashMap;
use std::collections::{BTreeMap, HashSet};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const DAY_MS: i64 = 86_400_000;
const TIER_POINTS: [i64; 5] = [0, 1050, 1150, 1300, 1500];
pub(crate) const MAP: &str = "luanKiemDai";
const PREP_MS: i64 = 3_000;
const FIGHT_MS: i64 = 90_000;
const FORFEIT_REWARD_MS: i64 = 20_000;

/// A room owns one live duel. Snapshots contain combat fields only; a defending
/// player's wallet, inventory and other private character data never enter it.
#[derive(Debug, Clone)]
pub struct ArenaBattle {
    pub owner: u64,
    pub owner_sid: String,
    pub foe_sid: String,
    pub instance: String,
    pub attacker: Value,
    pub foe: Value,
    pub starts_at: i64,
    pub ends_at: i64,
    pub settled: bool,
    pub return_at: i64,
    pub announced: bool,
    pub last_ai_at: i64,
    pub ai_step: usize,
}

pub(crate) fn valid_instance(ch: &Value, instance: &str) -> bool {
    !instance.is_empty()
        && ch["map"] == MAP
        && ch["instance"].as_str() == Some(instance)
        && ch["arena"]["_battle"]["id"].as_str() == Some(instance)
}

/// The sect tournament shares the same live skill/effect duel engine. Its
/// progress/rewards are separate from arena Elo and purchased fight budgets.
pub(crate) fn start_tournament(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    opponent: &Value,
    now: i64,
) -> anyhow::Result<Value> {
    let ch = db
        .characters
        .get_mut(&aid)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
    anyhow::ensure!(
        !ch["arena"]["_battle"].is_object(),
        "Hãy hoàn tất trận đấu hiện tại."
    );
    anyhow::ensure!(
        ch["hp"].as_i64().unwrap_or(1) > 0 && ch["instance"].as_str().is_none_or(str::is_empty),
        "Hãy rời hoạt động hiện tại trước khi thi đấu."
    );
    normalize(ch, now);
    let a = fighter(state, ch);
    let mut b = fighter(state, opponent);
    b["bot"] = json!(true);
    let mut back = json!({});
    for key in [
        "map",
        "instance",
        "line",
        "x",
        "y",
        "hp",
        "mp",
        "effects",
        "cooldowns",
        "lastCombatAt",
    ] {
        back[key] = ch[key].clone();
    }
    let id = format!("a{aid}-{}", uuid::Uuid::new_v4().simple());
    ch["arena"]["_battle"] = json!({"id":id,"mode":"thiDau","a":a,"b":b,"createdAt":now,"startsAt":0,"back":back,"done":false,"seed":rand::random::<u32>()});
    ch["map"] = json!(MAP);
    ch["instance"] = json!(id);
    ch["line"] = json!(1);
    ch["x"] = json!(8.5);
    ch["y"] = json!(11.5);
    ch["hp"] = a["stats"]["maxHp"].clone();
    ch["mp"] = a["stats"]["maxMp"].clone();
    ch["effects"] = json!([]);
    ch["cooldowns"] = json!({});
    ch["lastCombatAt"] = json!(0);
    Ok(json!({"me":ch,"travel":{"map":MAP,"instance":id,"line":1}}))
}

/// Called by the PvP path before looking in the persistent character table.
/// account_id=0 is an ephemeral opponent and is never inserted into that table.
pub(crate) fn fighter_character(room: &MapRoom, sid: &str) -> Option<Value> {
    let battle = room.arena.as_ref()?;
    let mut ch = if sid == battle.owner_sid {
        battle.attacker.clone()
    } else if sid == battle.foe_sid {
        battle.foe.clone()
    } else {
        return None;
    };
    let player = room.players.get(sid)?;
    ch["map"] = json!(MAP);
    ch["instance"] = json!(battle.instance);
    ch["hp"] = json!(player.hp);
    ch["mp"] = json!(player.mp);
    ch["cooldowns"] = json!(player.skill_cooldowns);
    ch["lastCombatAt"] = json!(player.last_attack_at);
    Some(ch)
}

/// Update duel-only resources such as Thần Lực and active Pháp Tướng state.
/// Callers must enforce the same preparation/settlement gate as attacks.
pub(crate) fn fighter_character_mut<'a>(room: &'a mut MapRoom, sid: &str) -> Option<&'a mut Value> {
    let battle = room.arena.as_mut()?;
    if sid == battle.owner_sid {
        Some(&mut battle.attacker)
    } else if sid == battle.foe_sid {
        Some(&mut battle.foe)
    } else {
        None
    }
}

/// Some(false) also protects preparation, settled rooms and stray players.
pub(crate) fn can_attack(room: &MapRoom, source: &str, target: &str, now: i64) -> Option<bool> {
    if room.map_id != MAP {
        return None;
    }
    Some(room.arena.as_ref().is_some_and(|battle| {
        !battle.settled
            && now >= battle.starts_at
            && now < battle.ends_at
            && ((source == battle.owner_sid && target == battle.foe_sid)
                || (source == battle.foe_sid && target == battle.owner_sid))
    }))
}

/// Save duel-only resources alongside the combat mutation that produced them.
pub(crate) fn checkpoint_in_db(db: &mut PersistentDb, room: &MapRoom, now: i64) {
    let Some(battle) = room.arena.as_ref().filter(|b| !b.settled) else {
        return;
    };
    let mut live = Vec::new();
    for (sid, ch) in [
        (&battle.owner_sid, &battle.attacker),
        (&battle.foe_sid, &battle.foe),
    ] {
        let Some(p) = room.players.get(sid) else {
            return;
        };
        live.push(json!({"hp":p.hp,"mp":p.mp,"x":p.x,"y":p.y,
            "cooldowns":p.skill_cooldowns,"effects":super::combat_effects::serialize(&p.effects,now),
            "lastAttackAt":p.last_attack_at,"combo":p.combo_step,
            "runtime":{"thanLuc":ch["thanLuc"],"svPhapTuong":ch["svPhapTuong"],"jadeProc":ch["jadeProc"],"svDrainBudget":ch["svDrainBudget"]}}));
    }
    if let Some(ch) = db.characters.get_mut(&battle.owner).filter(|ch| {
        ch["arena"]["_battle"]["id"] == battle.instance && ch["arena"]["_battle"]["done"] != true
    }) {
        ch["arena"]["_battle"]["live"] = json!(live);
    }
}

/// Preserve the live encounter across a socket reconnect and process restart.
pub async fn checkpoint(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) {
    // Keep the room locked through the commit so a delayed checkpoint cannot
    // overwrite a newer attack or effect tick that already committed.
    let room = room_arc.read().await;
    if room.arena.as_ref().is_none_or(|b| b.settled) {
        return;
    }
    if let Err(error) = state
        .mutate_persisted(|db| {
            checkpoint_in_db(db, &room, now);
            Ok(())
        })
        .await
    {
        tracing::error!(%error, "Could not commit arena checkpoint");
    }
}

fn restore_live(state: &AppState, p: &mut crate::state::PlayerRoomEntity, live: &Value, now: i64) {
    if !live.is_object() {
        return;
    }
    p.hp = live["hp"].as_i64().unwrap_or(p.hp).clamp(0, p.max_hp);
    p.mp = live["mp"].as_i64().unwrap_or(p.mp).clamp(0, p.max_mp);
    p.x = live["x"]
        .as_f64()
        .filter(|v| v.is_finite() && *v >= 0. && *v < 30.)
        .unwrap_or(p.x);
    p.y = live["y"]
        .as_f64()
        .filter(|v| v.is_finite() && *v >= 0. && *v < 22.)
        .unwrap_or(p.y);
    p.skill_cooldowns = serde_json::from_value(live["cooldowns"].clone()).unwrap_or_default();
    p.effects = super::combat_effects::restore(state, &live["effects"], now);
    p.last_attack_at = live["lastAttackAt"].as_i64().unwrap_or(0);
    p.combo_step = live["combo"].as_u64().unwrap_or(0) as u32;
    p.dead_at = if p.hp <= 0 { now } else { 0 };
    if p.hp <= 0 {
        p.action = "dead".into();
    }
}

fn catalog() -> &'static Value {
    crate::catalog::document("tkl_arena_public")
}
fn number(v: &Value, key: &str) -> f64 {
    v[key].as_f64().filter(|v| v.is_finite()).unwrap_or(0.)
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn round(v: f64) -> i64 {
    (v + 0.5).floor() as i64
}
fn seeded(seed: u32) -> impl FnMut() -> f64 {
    let mut state = seed;
    move || {
        state = state.wrapping_add(0x6d2b79f5);
        let mut t = (state ^ (state >> 15)).wrapping_mul(state | 1);
        t ^= t.wrapping_add((t ^ (t >> 7)).wrapping_mul(t | 61));
        ((t ^ (t >> 14)) as f64) / 4294967296.
    }
}
fn dates(now: i64) -> (String, String) {
    let local = Utc.timestamp_millis_opt(now).single().unwrap() + Duration::hours(7);
    let monday = local - Duration::days(local.weekday().num_days_from_monday() as i64);
    (
        local.format("%Y-%m-%d").to_string(),
        format!("W{}", monday.format("%Y-%m-%d")),
    )
}
fn season(week: &str) -> (String, i64) {
    let date = chrono::NaiveDate::parse_from_str(week.trim_start_matches('W'), "%Y-%m-%d").unwrap();
    let base = chrono::NaiveDate::from_ymd_opt(2026, 1, 5).unwrap();
    let weeks = (date - base).num_days().div_euclid(7);
    (format!("S{}", weeks.div_euclid(4)), weeks.rem_euclid(4) + 1)
}
fn tier(pts: i64) -> usize {
    TIER_POINTS.iter().rposition(|p| pts >= *p).unwrap_or(0)
}
fn bought(ch: &Value, day: &str) -> i64 {
    if ch["uses"]["day"] == day {
        ch["uses"]["n"]["arena"].as_i64().unwrap_or(0).max(0)
    } else {
        0
    }
}

#[cfg(test)]
fn root_elements(root: &Value) -> (&str, Option<&str>) {
    (
        root["elements"][0].as_str().unwrap_or("kim"),
        root["elements"][1].as_str(),
    )
}
#[cfg(test)]
fn root_pure(root: &Value, el: &str) -> i64 {
    if root["elements"]
        .as_array()
        .is_some_and(|a| a.iter().any(|e| e == el))
    {
        root["pure"][el].as_i64().unwrap_or(20)
    } else {
        0
    }
}
#[cfg(test)]
fn generates(el: &str) -> &str {
    match el {
        "kim" => "thuy",
        "thuy" => "moc",
        "moc" => "hoa",
        "hoa" => "tho",
        _ => "kim",
    }
}
#[cfg(test)]
fn root_sub_scale(main: &str, sub: &str) -> f64 {
    if generates(sub) == main {
        0.8
    } else if generates(main) == sub || combat::element_counter_relation(main, sub) > 0 {
        0.7
    } else {
        0.6
    }
}
#[cfg(test)]
fn root_factor(root: &Value) -> f64 {
    if !root.is_object() {
        return 1.;
    }
    let (main, sub) = root_elements(root);
    let factor = |el: &str| {
        let p = root_pure(root, el);
        let tiers = [30, 60, 90].iter().filter(|n| p >= **n).count() as f64;
        let k = match el {
            "kim" => -0.008,
            "moc" => 0.005,
            "thuy" => 0.026,
            "tho" => -0.018,
            _ => 0.,
        };
        k * (tiers - 1.).max(0.) / 2.
    };
    1. + factor(main) + sub.map_or(0., |s| factor(s) * root_sub_scale(main, s))
}
#[cfg(test)]
fn root_pvp(root: &Value) -> f64 {
    let (main, _) = root_elements(root);
    if main == "kim" && root["variant"] == "loi" {
        return 0.;
    }
    let values = match main {
        "kim" => [0.06, 0., 0.04],
        "moc" => [0., 0., 0.05],
        "thuy" => [0.06, 0., 0.08],
        "hoa" => [0.02, 0., 0.05],
        "tho" => [0.02, 0., 0.],
        _ => [0.; 3],
    };
    [30, 60, 90]
        .iter()
        .enumerate()
        .filter(|(_, n)| root_pure(root, main) >= **n)
        .map(|(i, _)| values[i])
        .sum()
}
#[cfg(test)]
fn balance(state: &AppState, sect: &str, level: f64) -> f64 {
    let Some(rows) = state.mechanics_raw["sectBalancePvp"][sect].as_array() else {
        return 1.;
    };
    let mut previous = None;
    for row in rows {
        let (Some(x), Some(y)) = (row[0].as_f64(), row[1].as_f64()) else {
            continue;
        };
        if level <= x {
            return previous.map_or(y, |(px, py): (f64, f64)| {
                py + (y - py) * (level - px) / (x - px)
            });
        }
        previous = Some((x, y));
    }
    previous.map_or(1., |(_, y)| y)
}

// Public Dao Quả correction Fr: arena uses full-health snapshots and halves
// these passive advantages to match the public simulated encounter.
#[cfg(test)]
fn dq_mods(dq: &Value) -> HashMap<&'static str, f64> {
    let mut out = HashMap::new();
    let Some(picks) = dq["pick"].as_array().filter(|a| !a.is_empty()) else {
        return out;
    };
    let stages = [1., 1., 1.5, 1., 1., 1.5, 1., 1., 2.];
    let mut add = |key, amount| *out.entry(key).or_default() += amount;
    for (i, pick) in picks.iter().enumerate() {
        let scale = stages.get(i).copied().unwrap_or(1.);
        match pick.as_str().unwrap_or("") {
            "sat" => {
                add("atk", 0.0028 * scale);
                add("critDmg", 0.0026 * scale);
            }
            "ho" => {
                add("hp", 0.009 * scale);
                add("def", 0.006 * scale);
            }
            "hoa" => {
                add("atk", 0.0015 * scale);
                add("hp", 0.003 * scale);
            }
            _ => {}
        }
        if matches!(i, 2 | 5 | 8) && pick == "sat" {
            add("dmgPct", 0.0035);
        }
    }
    let vi = number(dq, "vi").max(0.);
    for (id, k, values) in [
        ("sat", "atk", 0.00019),
        ("sat", "dmgPct", 0.00006),
        ("ho", "hp", 0.00086),
        ("ho", "def", 0.00046),
        ("hoa", "atk", 0.0001),
        ("hoa", "hp", 0.0004),
    ] {
        let n = picks.iter().filter(|p| *p == id).count() as f64;
        add(k, vi * n / picks.len() as f64 * values);
    }
    out
}
#[cfg(test)]
fn dq_factor(a: &Value, b: &Value, defense: f64, crit: f64) -> f64 {
    let am = dq_mods(&a["dq"]);
    let bm = dq_mods(&b["dq"]);
    let get = |m: &HashMap<&str, f64>, k: &str| m.get(k).copied().unwrap_or(0.);
    let at = get(&am, "atk");
    let ac = get(&am, "critDmg");
    let ad = get(&am, "dmgPct");
    let bd = get(&bm, "def");
    let bh = get(&bm, "hp");
    let stats = &a["stats"];
    let level = number(a, "level");
    let critical = |value| 1. + crit.max(0.) * (value - 1.);
    let mitigation = |value: f64| 1. - value / (value + 60. + 12. * level);
    (1. + at / 2.) / (1. + at) * critical(number(stats, "critDmg") - ac / 2.)
        / critical(number(stats, "critDmg"))
        * (1. + number(stats, "dmgPct") - ad / 2.).max(0.1)
        / (1. + number(stats, "dmgPct")).max(0.1)
        * mitigation(defense * (1. + bd / 2.) / (1. + bd))
        / mitigation(defense)
        * (1. + bh)
        / (1. + bh / 2.)
}

#[cfg(test)]
fn simulate(state: &AppState, a: &Value, b: &Value, seed: u32) -> Value {
    let mut rng = seeded(seed);
    let actors = [a, b];
    let max = [
        round(number(&a["stats"], "maxHp")).max(1),
        round(number(&b["stats"], "maxHp")).max(1),
    ];
    let mut hp = max;
    let interval = |ch: &Value| round(1100. / number(&ch["stats"], "aspd").max(0.01));
    let mut next = [
        round(rng() * interval(a) as f64),
        round(rng() * interval(b) as f64),
    ];
    let mut log = Vec::new();
    for _ in 0..60 {
        if hp[0] <= 0 || hp[1] <= 0 {
            break;
        }
        let by = usize::from(next[0] > next[1]);
        let to = 1 - by;
        let source = actors[by];
        let target = actors[to];
        let ss = &source["stats"];
        let ts = &target["stats"];
        let sect = source["sect"].as_str().unwrap_or("thaiHu");
        let t_sect = target["sect"].as_str().unwrap_or("thaiHu");
        let school = state.sects_catalog.get(sect).unwrap_or(&Value::Null);
        let target_school = state.sects_catalog.get(t_sect).unwrap_or(&Value::Null);
        let mag = school["dmgType"] == "mag";
        let el = school["element"].as_str().unwrap_or("kim");
        let tel = target_school["element"].as_str().unwrap_or("kim");
        let skill = rng() < 0.3;
        let dodged = rng() < (number(ts, "dodge") - number(ss, "hit")).max(0.);
        let mut crit = false;
        let mut damage = 0;
        if !dodged {
            let relation = combat::element_counter_relation(el, tel);
            let element = if relation > 0 {
                (1.25 + number(ss, "elemAtk") - number(ts, "elemRes")).max(1.)
            } else if relation < 0 {
                0.8
            } else {
                1.
            };
            let chance = (number(ss, "crit") - number(ts, "critRes")).clamp(0., 0.75);
            crit = rng() < chance;
            let defense = number(ts, if mag { "res" } else { "def" });
            let effective = defense * (1. - number(ss, "pen"));
            let level = number(source, "level");
            let root = if source["root"].is_object() {
                let (main, _) = root_elements(&source["root"]);
                0.15 * (1. + 0.4 * root_pure(&source["root"], main) as f64 / 100.)
            } else {
                0.
            };
            let base = round(
                number(ss, if mag { "matk" } else { "patk" })
                    * if skill { 2.2 } else { 1. }
                    * (1. - effective / (effective + 60. + 12. * level))
                    * element
                    * (1. + root)
                    * (1. + number(ss, "dmgPct")).max(0.1)
                    * (1. + number(ts, "dmgTakenPct")).max(0.1)
                    * if crit {
                        1. + (number(ss, "critDmg") - 1.) * (1. - number(ts, "critDmgRes"))
                    } else {
                        1.
                    }
                    * (0.92 + 0.16 * rng()),
            )
            .max(1);
            let pvp = (1. + number(ss, "pvpDmgPct") - root_pvp(&source["root"])).max(0.)
                * (1. + number(ts, "pvpTakenPct")).max(0.1);
            let resist = if t_sect == "tinhLien" && relation > 0 {
                0.7
            } else {
                1.
            };
            damage = round(
                base as f64
                    * dq_factor(source, target, defense, chance)
                    * pvp
                    * balance(state, sect, level)
                    / balance(state, t_sect, number(target, "level"))
                    * root_factor(&source["root"])
                    / root_factor(&target["root"])
                    * resist,
            )
            .max(1);
        }
        hp[to] = (hp[to] - damage).max(0);
        if damage > 0 && number(ss, "lifesteal") > 0. {
            hp[by] = (hp[by] + round(damage as f64 * number(ss, "lifesteal"))).min(max[by]);
        }
        if damage > 0 && number(ts, "reflect") > 0. {
            hp[by] = (hp[by] - round(damage as f64 * number(ts, "reflect"))).max(1);
        }
        log.push(json!({"t":next[by],"by":by,"dmg":damage,"crit":crit,"dodged":dodged,"skill":skill,"hp":hp}));
        next[by] += round(interval(source) as f64 * if skill { 1.4 } else { 1. });
    }
    json!({"win":hp[1]<=0 || hp[0]>0 && hp[0] as f64/max[0] as f64>=hp[1] as f64/max[1] as f64,"log":log,"hp":hp,"max":max})
}

fn elo(win: bool, own: i64, opp: i64) -> i64 {
    let expected = 1. / (1. + 10_f64.powf((opp - own) as f64 / 400.));
    let delta = round(32. * (f64::from(win) - expected));
    if win {
        delta.max(1)
    } else {
        delta.min(-1)
    }
}
fn normalize(ch: &mut Value, now: i64) {
    let (day, week) = dates(now);
    let (ss, _) = season(&week);
    if !ch["arena"].is_object() {
        ch["arena"] =
            json!({"wk":week,"pts":1000,"day":day,"used":0,"win":0,"lose":0,"ss":ss,"tier":0});
    }
    let arena = &mut ch["arena"];
    if arena["wk"] != week {
        let keep = if arena["ss"] == ss {
            (arena["sb"].as_u64().unwrap_or(0).min(4) as usize).saturating_sub(1)
        } else {
            0
        };
        arena["last"] =
            json!({"wk":arena["wk"],"pts":arena["pts"],"lost":arena["lost"],"won":arena["won"]});
        if arena["ss"] != ss {
            if arena["ss"].is_string() && arena["sb"].as_i64().unwrap_or(0) > 0 {
                arena["sp"] = json!({"s":arena["ss"],"t":arena["sb"]});
            }
            arena["ss"] = json!(ss);
            arena["sb"] = json!(0);
        }
        arena["wk"] = json!(week);
        arena["pts"] = json!(1000.max(TIER_POINTS[keep]));
        arena["tier"] = json!(keep);
        arena["win"] = json!(0);
        arena["lose"] = json!(0);
        for key in ["lost", "won", "_opps"] {
            arena.as_object_mut().unwrap().remove(key);
        }
    }
    if arena["ss"].is_null() {
        arena["ss"] = json!(ss);
    }
    if arena["day"] != day {
        arena["day"] = json!(day);
        arena["used"] = json!(0);
    }
}
fn add_mail(ch: &mut Value, id: &str, title: &str, items: Value, now: i64) {
    if !ch["mail"].is_array() {
        ch["mail"] = json!([]);
    }
    if !ch["mail"].as_array().unwrap().iter().any(|v| v["id"] == id) {
        ch["mail"].as_array_mut().unwrap().push(json!({"id":id,"from":"Luận Kiếm Đài","subject":title,"body":title,"at":now,"expires":now+30*DAY_MS,"items":items,"claimed":false}));
    }
}
fn settle(db: &mut PersistentDb, now: i64) {
    let (_, week) = dates(now);
    let mut old = BTreeMap::<String, Vec<(u64, i64)>>::new();
    for (aid, ch) in &db.characters {
        let arena = &ch["arena"];
        if let Some(w) = arena["wk"].as_str().filter(|w| *w < week.as_str()) {
            if arena["win"].as_i64().unwrap_or(0) + arena["lose"].as_i64().unwrap_or(0) > 0 {
                old.entry(w.into())
                    .or_default()
                    .push((*aid, arena["pts"].as_i64().unwrap_or(1000)));
            }
        }
    }
    for (week, mut rows) in old {
        rows.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
        for (i, (aid, _)) in rows.into_iter().enumerate() {
            let ch = db.characters.get_mut(&aid).unwrap();
            if ch["arena"]["_paidWeek"] == week {
                continue;
            }
            if let Some(reward) = catalog()["weeklyRewards"]
                .as_array()
                .unwrap()
                .iter()
                .find(|r| (i + 1) as u64 <= r["top"].as_u64().unwrap_or(0))
            {
                add_mail(
                    ch,
                    &format!("arena:week:{week}"),
                    &format!("Luận Kiếm Đài: hạng {} tuần {week}", i + 1),
                    reward["items"].clone(),
                    now,
                );
            }
            ch["arena"]["_paidWeek"] = json!(week);
        }
    }
    for ch in db.characters.values_mut() {
        if !ch["arena"].is_object() {
            continue;
        }
        normalize(ch, now);
        let arena = &ch["arena"];
        if let (Some(ss), Some(t)) = (
            arena["sp"]["s"].as_str(),
            arena["sp"]["t"].as_u64().filter(|t| *t > 0 && *t < 5),
        ) {
            let ss = ss.to_owned();
            if arena["_paidSeason"] != ss {
                let reward = &catalog()["seasonRewards"][t as usize];
                add_mail(
                    ch,
                    &format!("arena:season:{ss}"),
                    &format!("Luận Kiếm Đài: thưởng mùa {ss}"),
                    json!([{"id":"kiemDaiNgocPhu","qty":reward["qty"]}]),
                    now,
                );
                if let Some(title) = reward["title"].as_str() {
                    object(&mut ch["titles"]);
                    if !ch["titles"]["own"].is_array() {
                        ch["titles"]["own"] = json!([]);
                    }
                    if !ch["titles"]["own"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .any(|v| v == title)
                    {
                        ch["titles"]["own"]
                            .as_array_mut()
                            .unwrap()
                            .push(json!(title));
                    }
                }
                ch["arena"]["_paidSeason"] = json!(ss);
            }
        }
    }
}

fn fighter(state: &AppState, ch: &Value) -> Value {
    let mut ch = ch.clone();
    state.recalculate_character_stats(&mut ch);
    json!({"name":ch["name"],"sect":ch["sect"],"gender":ch["appearance"]["gender"],"appearance":ch["appearance"],"realm":ch["realm"],"layer":ch["layer"],"level":character_level(&ch),"power":ch["power"],"stats":ch["stats"],"root":ch["root"],"dq":ch["dq"],"skills":ch["skills"],"equippedSkills":ch["equippedSkills"],"equipment":ch["equipment"],"jadeProc":ch["jadeProc"],"tuLuyen":{"nt":ch["tuLuyen"]["nt"]},"thanLuc":ch["thanLuc"],"avatar":ch["avatar"],"titles":ch["titles"],"cos":ch["cos"]})
}
fn opponents(state: &AppState, db: &PersistentDb, aid: u64, ch: &Value, seed: u32) -> Value {
    let own = fighter(state, ch);
    let pts = ch["arena"]["pts"].as_i64().unwrap_or(1000);
    let mut candidates: Vec<_> = db
        .characters
        .iter()
        .filter(|(id, c)| **id != aid && character_level(c) >= 9)
        .map(|(id, c)| (*id, c.clone()))
        .collect();
    let mut rng = seeded(seed);
    let mut used = HashSet::new();
    let mut out = Vec::new();
    for (i, (mult, offset)) in [(0.85, -60), (1., 0), (1.15, 60)].into_iter().enumerate() {
        candidates.sort_by_key(|(id, c)| {
            (
                (c["arena"]["pts"].as_i64().unwrap_or(1000) - pts - offset).abs(),
                *id,
            )
        });
        let choice: Vec<_> = candidates
            .iter()
            .filter(|(id, _)| !used.contains(id))
            .take(5)
            .collect();
        if !choice.is_empty() {
            let (id, other) = choice[(rng() * choice.len() as f64).floor() as usize];
            used.insert(*id);
            let mut f = fighter(state, other);
            f["aid"] = json!(id.to_string());
            f["pts"] = json!(other["arena"]["pts"].as_i64().unwrap_or(1000));
            out.push(f);
        } else {
            let mut f = own.clone();
            f["name"] = json!("");
            f["bot"] = json!(true);
            f.as_object_mut().unwrap().remove("dq");
            // Synthetic fighters have scaled stats, without a real character's
            // equipment, item proc cooldowns or public form loadout.
            f.as_object_mut().unwrap().remove("equipment");
            f.as_object_mut().unwrap().remove("jadeProc");
            f.as_object_mut().unwrap().remove("tuLuyen");
            f["thanLuc"] = json!(0);
            f["gender"] = json!(if i % 2 == 0 { "nam" } else { "nu" });
            f["pts"] = json!(pts + offset);
            f["power"] = json!(round(number(&own, "power") * mult));
            for key in ["maxHp", "patk", "matk", "def", "res"] {
                f["stats"][key] = json!(round(number(&own["stats"], key) * mult));
            }
            out.push(f);
        }
    }
    json!(out)
}
fn info(ch: &Value, now: i64) -> Value {
    let (day, week) = dates(now);
    let (_, season_week) = season(&week);
    let a = &ch["arena"];
    let mut opps = a["_opps"].as_array().cloned().unwrap_or_default();
    for opp in &mut opps {
        if let Some(o) = opp.as_object_mut() {
            o.remove("stats");
            o.remove("root");
            o.remove("dq");
            o.remove("aid");
            o.remove("skills");
            o.remove("equippedSkills");
            o.remove("equipment");
            o.remove("jadeProc");
            o.remove("tuLuyen");
            o.remove("thanLuc");
        }
    }
    json!({"pts":a["pts"],"used":a["used"],"left":(5+bought(ch,&day)-a["used"].as_i64().unwrap_or(0)).max(0),"win":a["win"],"lose":a["lose"],"tier":a["tier"].as_i64().unwrap_or(0),"season":{"week":season_week,"best":a["sb"].as_i64().unwrap_or(0)},"opps":opps,"def":a["def"].as_array().cloned().unwrap_or_default()})
}
fn rank(db: &PersistentDb, aid: u64) -> Value {
    let mut entries: Vec<_> = db
        .characters
        .iter()
        .filter(|(_, c)| {
            c["arena"]["win"].as_i64().unwrap_or(0) + c["arena"]["lose"].as_i64().unwrap_or(0) > 0
        })
        .collect();
    entries.sort_by(|(ia, a), (ib, b)| {
        b["arena"]["pts"]
            .as_i64()
            .cmp(&a["arena"]["pts"].as_i64())
            .then_with(|| ia.cmp(ib))
    });
    let mut me = Value::Null;
    let rows:Vec<_>=entries.iter().enumerate().map(|(i,(id,c))|{let pts=c["arena"]["pts"].clone();if **id==aid{me=json!({"pos":i+1,"value":pts});}json!({"rank":i+1,"name":c["name"],"sect":c["sect"],"gender":c["appearance"]["gender"],"realm":c["realm"],"layer":c["layer"],"value":pts})}).collect();
    json!({"kind":"arena","x":false,"open":true,"total":rows.len(),"rows":rows,"me":me})
}
fn defense(ch: &mut Value, delta: i64, attacker: &Value, now: i64, paid: bool, win: bool) {
    let (day, _) = dates(now);
    let a = &mut ch["arena"];
    let mut change = delta;
    let why = if paid {
        Some("buy")
    } else if delta < 0 && (a["win"].as_i64().unwrap_or(0) + a["lose"].as_i64().unwrap_or(0) == 0) {
        Some("idle")
    } else if delta < 0
        && a["def"]
            .as_array()
            .into_iter()
            .flatten()
            .filter(|r| {
                r["n"].as_i64().unwrap_or(0) > 0 && dates(r["at"].as_i64().unwrap_or(0)).0 == day
            })
            .count()
            >= 2
    {
        Some("cap")
    } else {
        None
    };
    if why.is_some() {
        change = 0;
    }
    a["pts"] = json!(a["pts"].as_i64().unwrap_or(1000) - change);
    if change > 0 {
        a["lost"] = json!(a["lost"].as_i64().unwrap_or(0) + change);
    } else if change < 0 {
        a["won"] = json!(a["won"].as_i64().unwrap_or(0) - change);
    }
    let mut row = json!({"name":attacker["name"],"sect":attacker["sect"],"power":attacker["power"],"at":now,"n":-change,"win":!win});
    if let Some(why) = why {
        row["why"] = json!(why);
    }
    let mut log = a["def"].as_array().cloned().unwrap_or_default();
    log.insert(0, row);
    a["def"] = json!(log
        .into_iter()
        .enumerate()
        .filter(|(i, r)| *i < 20
            || r["n"].as_i64().unwrap_or(0) > 0 && dates(r["at"].as_i64().unwrap_or(0)).0 == day)
        .map(|(_, r)| r)
        .collect::<Vec<_>>());
}
fn fight_rewards(
    state: &AppState,
    ch: &mut Value,
    win: bool,
    now: i64,
    seed: u32,
) -> anyhow::Result<(Vec<Value>, i64)> {
    let lv = character_level(ch).clamp(0, 98) as usize;
    let row = &catalog()["levels"][lv][if win { "40" } else { "20" }];
    let mut items = vec![json!({"id":"kiemDaiNgocPhu","qty":if win{3}else{1}})];
    if win {
        items.push(json!({"id":"honAnTuyetKy","qty":1}));
    }
    let mut rng = seeded(seed);
    let stochastic =
        |n: f64, r: &mut dyn FnMut() -> f64| n.floor() as i64 + i64::from(r() < n.fract());
    let boost = number(row, "m").max(1.);
    for drop in row["drops"].as_array().unwrap() {
        let qty = stochastic(drop[1].as_f64().unwrap_or(0.), &mut rng);
        if qty <= 0 {
            continue;
        }
        let bound = if boost > 1. {
            qty - stochastic(qty as f64 / boost, &mut rng).min(qty)
        } else {
            0
        };
        if qty > bound {
            items.push(json!({"id":drop[0],"qty":qty-bound}));
        }
        if bound > 0 {
            items.push(json!({"id":drop[0],"qty":bound,"bound":true}));
        }
    }
    let current = tier(ch["arena"]["pts"].as_i64().unwrap_or(1000));
    let prior = ch["arena"]["tier"].as_u64().unwrap_or(0).min(4) as usize;
    for t in prior + 1..=current {
        items.push(json!({"id":"kiemDaiNgocPhu","qty":catalog()["tierRewards"][t]}));
    }
    ch["arena"]["tier"] = json!(prior.max(current));
    ch["arena"]["sb"] = json!(ch["arena"]["sb"].as_u64().unwrap_or(0).max(current as u64));
    let inventory = ch["inventory"].clone();
    for item in &items {
        match insert_owned_item(state, ch, item.clone()) {
            Ok(_) => {}
            Err("Túi đồ đã đầy.") => {
                // A live battle cannot be undone when its winner is known.
                // Keep the entire receipt together and recoverable in mail.
                ch["inventory"] = inventory;
                let id = format!(
                    "arena:fight:{}",
                    ch["arena"]["_battle"]["id"].as_str().unwrap_or("")
                );
                add_mail(ch, &id, "Luận Kiếm Đài — thưởng trận", json!(items), now);
                break;
            }
            Err(error) => return Err(anyhow::anyhow!(error)),
        }
    }
    let xp = row["xp"].as_i64().unwrap_or(0);
    ch["tuVi"] = json!(ch["tuVi"].as_i64().unwrap_or(0).saturating_add(xp));
    record_quest_event(state, ch, "arena");
    super::liveops::record_progress(state, ch, "arena", 1, now);
    if win {
        record_quest_event(state, ch, "arenaWin");
        super::liveops::record_progress(state, ch, "arenaWin", 1, now);
    }
    let _ = now;
    check_auto_layer_up(state, ch);
    Ok((items, xp))
}

fn finish_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    id: &str,
    win: bool,
    hp: [i64; 2],
    max: [i64; 2],
    forfeit: bool,
    now: i64,
    seed: u32,
) -> anyhow::Result<Value> {
    let mut ch = db
        .characters
        .get(&aid)
        .cloned()
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
    let battle = ch["arena"]["_battle"].clone();
    anyhow::ensure!(
        battle["id"] == id && battle["done"] != true,
        "Trận Luận Kiếm đã kết thúc."
    );
    if battle["mode"] == "thiDau" {
        let result =
            super::social_economy::finish_tournament_round(state, &mut ch, win && !forfeit, now)?;
        ch["arena"]["_battle"]["done"] = json!(true);
        ch["arena"]["_battle"]["returnAt"] = json!(now);
        ch["arena"]["_battle"]["result"] = result.clone();
        state.recalculate_character_stats(&mut ch);
        db.characters.insert(aid, ch.clone());
        return Ok(
            json!({"me":ch,"thiDauResult":result,"arenaResult":{"a":battle["a"],"b":battle["b"],"win":win&&!forfeit,"hp":hp,"max":max,"pts":0,"delta":0,"items":[],"log":[]}}),
        );
    }
    let a = battle["a"].clone();
    let opp = battle["b"].clone();
    let old = ch["arena"]["pts"].as_i64().unwrap_or(1000);
    let win = win && !forfeit;
    let delta = elo(win, old, opp["pts"].as_i64().unwrap_or(1000));
    ch["arena"]["pts"] = json!(old + delta);
    let key = if win { "win" } else { "lose" };
    ch["arena"][key] = json!(ch["arena"][key].as_i64().unwrap_or(0) + 1);
    let target = opp["aid"].as_str().and_then(|id| id.parse::<u64>().ok());
    let mut defender = Value::Null;
    if let Some(other) = target.and_then(|id| db.characters.get_mut(&id)) {
        normalize(other, now);
        defense(other, delta, &a, now, battle["paid"] == true, win);
        defender = json!({"aid":target,"me":other,"arena":info(other,now)});
    }
    let fought = battle["startsAt"]
        .as_i64()
        .filter(|v| *v > 0)
        .map_or(0, |started| now.saturating_sub(started).max(0));
    let (items, xp) = if !forfeit || fought >= FORFEIT_REWARD_MS {
        fight_rewards(state, &mut ch, win, now, seed ^ 0x9e3779b9)?
    } else {
        (Vec::new(), 0)
    };
    let mail_id = format!("arena:fight:{id}");
    let mailed = ch["mail"]
        .as_array()
        .is_some_and(|rows| rows.iter().any(|row| row["id"] == mail_id));
    let result = json!({"a":a,"b":opp,"win":win,"log":[],"hp":hp,"max":max,
        "pts":old+delta,"delta":delta,"items":items,"tuVi":xp,"mail":mailed});
    ch["arena"]["_battle"]["done"] = json!(true);
    ch["arena"]["_battle"]["returnAt"] = json!(now);
    ch["arena"]["_battle"]["result"] = result.clone();
    ch["arena"]["_opps"] = opponents(state, db, aid, &ch, seed.wrapping_add(1));
    state.recalculate_character_stats(&mut ch);
    let packet = info(&ch, now);
    db.characters.insert(aid, ch.clone());
    Ok(json!({"me":ch,"arena":packet,"arenaResult":result,"defender":defender}))
}

fn return_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    id: &str,
) -> anyhow::Result<Value> {
    let ch = db
        .characters
        .get_mut(&aid)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
    anyhow::ensure!(
        ch["arena"]["_battle"]["id"] == id,
        "Trận Luận Kiếm không còn tồn tại."
    );
    let back = ch["arena"]["_battle"]["back"].clone();
    for key in [
        "map",
        "instance",
        "line",
        "x",
        "y",
        "hp",
        "mp",
        "effects",
        "cooldowns",
        "lastCombatAt",
    ] {
        ch[key] = back[key].clone();
    }
    if !state.maps.contains_key(ch["map"].as_str().unwrap_or("")) || ch["map"] == MAP {
        ch["map"] = json!("vanKhe");
        ch["instance"] = json!("");
        ch["x"] = json!(11.5);
        ch["y"] = json!(16.5);
    }
    ch["arena"].as_object_mut().unwrap().remove("_battle");
    state.recalculate_character_stats(ch);
    Ok(
        json!({"me":ch,"travel":{"map":ch["map"],"instance":ch["instance"].as_str().unwrap_or(""),"line":ch["line"].as_u64().unwrap_or(1)}}),
    )
}

fn transaction(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    msg: &str,
    data: &Value,
    now: i64,
    seed: u32,
) -> anyhow::Result<Value> {
    let mut ch = db
        .characters
        .get(&aid)
        .cloned()
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
    anyhow::ensure!(character_level(&ch) >= 9, "Luận Kiếm Đài mở từ cấp 9.");
    settle(db, now);
    ch = db.characters[&aid].clone();
    normalize(&mut ch, now);
    let (day, week) = dates(now);
    if msg == "rank" {
        return Ok(json!({"rank":rank(db,aid)}));
    }
    let result = Value::Null;
    let defender = Value::Null;
    let mut extra = Value::Null;
    let mut travel = Value::Null;
    match msg {
        "arenaInfo" => {
            if data["refresh"] == true || !ch["arena"]["_opps"].is_array() {
                ch["arena"]["_opps"] = opponents(state, db, aid, &ch, seed);
            }
        }
        "arenaFight" => {
            anyhow::ensure!(
                !ch["arena"]["_battle"].is_object(),
                "Hãy hoàn tất trận Luận Kiếm hiện tại."
            );
            let current_map = ch["map"].as_str().unwrap_or("vanKhe");
            let map = state.maps.get(current_map).unwrap_or(&Value::Null);
            anyhow::ensure!(
                map["war"] != true
                    && map["duel"] != true
                    && !(map["instanced"] == true && map["home"] != true),
                "Hãy rời hoạt động đang tham gia trước khi lên Luận Kiếm Đài."
            );
            anyhow::ensure!(
                ch["hp"].as_i64().unwrap_or(1) > 0,
                "Không thể luận kiếm khi đã tử trận."
            );
            anyhow::ensure!(
                5 + bought(&ch, &day) > ch["arena"]["used"].as_i64().unwrap_or(0),
                "Đã hết lượt Luận Kiếm Đài hôm nay."
            );
            let i = data["i"]
                .as_u64()
                .filter(|i| *i < 3)
                .ok_or_else(|| anyhow::anyhow!("Đối thủ không hợp lệ."))?
                as usize;
            let mut opp = ch["arena"]["_opps"][i].clone();
            anyhow::ensure!(opp.is_object(), "Hãy làm mới danh sách đối thủ.");
            let a = fighter(state, &ch);
            let target = opp["aid"].as_str().and_then(|s| s.parse::<u64>().ok());
            if let Some(target) = target {
                let current = db
                    .characters
                    .get(&target)
                    .filter(|_| target != aid)
                    .ok_or_else(|| anyhow::anyhow!("Đối thủ không còn tồn tại."))?;
                // Resolve current server equipment and rating at commit time.
                opp = fighter(state, current);
                opp["aid"] = json!(target.to_string());
                opp["pts"] = current["arena"]["pts"].clone();
            }
            let used = ch["arena"]["used"].as_i64().unwrap_or(0);
            ch["arena"]["used"] = json!(used + 1);
            let mut back = json!({});
            for key in [
                "map",
                "instance",
                "line",
                "x",
                "y",
                "hp",
                "mp",
                "effects",
                "cooldowns",
                "lastCombatAt",
            ] {
                back[key] = ch[key].clone();
            }
            let id = format!("a{aid}-{}", uuid::Uuid::new_v4().simple());
            ch["arena"]["_battle"] = json!({"id":id,"a":a,"b":opp,"paid":used>=5,
                "createdAt":now,"startsAt":0,"back":back,"done":false,"seed":seed});
            ch["map"] = json!(MAP);
            ch["instance"] = json!(id);
            ch["line"] = json!(1);
            ch["x"] = json!(8.5);
            ch["y"] = json!(11.5);
            ch["hp"] = a["stats"]["maxHp"].clone();
            ch["mp"] = a["stats"]["maxMp"].clone();
            ch["effects"] = json!([]);
            ch["cooldowns"] = json!({});
            ch["lastCombatAt"] = json!(0);
            travel = json!({"map":MAP,"instance":id,"line":1});
        }
        "buyUse" => {
            let n = bought(&ch, &day);
            anyhow::ensure!(
                ch["arena"]["used"].as_i64().unwrap_or(0) >= 5 + n,
                "Hôm nay vẫn còn lượt — dùng hết rồi hãy thêm."
            );
            let price = (20 * (n + 1)).min(100);
            let pay = data["pay"].as_str().unwrap_or("");
            anyhow::ensure!(
                pay == "ngoc" || pay == "khoa" && n == 0,
                "Chỉ lượt mua đầu tiên được dùng Tiên Ngọc Khóa."
            );
            let balance = ch["wallet"][pay].as_i64().unwrap_or(0);
            anyhow::ensure!(balance >= price, "Không đủ Tiên Ngọc.");
            ch["wallet"][pay] = json!(balance - price);
            if pay == "ngoc" {
                super::liveops::record_spend(state, &mut ch, price, now);
            }
            if ch["uses"]["day"] != day {
                ch["uses"] = json!({"day":day,"n":{}});
            }
            object(&mut ch["uses"]["n"]);
            ch["uses"]["n"]["arena"] = json!(n + 1);
        }
        "exInfo" | "actExchange" => {
            let ex = data["ex"].as_str().unwrap_or("arena");
            let definition = &catalog()["exchanges"][ex];
            anyhow::ensure!(definition.is_object(), "Cửa hàng không hợp lệ.");
            if ch["exBought"][ex]["week"] != week {
                ch["exBought"][ex] = json!({"week":week,"n":{}});
            }
            if msg == "actExchange" {
                let i = data["i"]
                    .as_u64()
                    .ok_or_else(|| anyhow::anyhow!("Vật phẩm không hợp lệ."))?
                    as usize;
                let offer = &definition["offers"][i];
                anyhow::ensure!(offer.is_object(), "Vật phẩm không hợp lệ.");
                let n = data["qty"].as_i64().unwrap_or(1);
                anyhow::ensure!((1..=999).contains(&n), "Số lượng không hợp lệ.");
                let id = offer["id"].as_str().unwrap_or("");
                let bought = ch["exBought"][ex]["n"][id].as_i64().unwrap_or(0);
                if let Some(limit) = offer["limit"]["n"].as_i64() {
                    anyhow::ensure!(bought + n <= limit, "Đã hết lượt đổi trong tuần.");
                }
                let token = definition["token"].as_str().unwrap();
                pay_cost(
                    &mut ch,
                    0,
                    &[(
                        token,
                        offer["cost"]
                            .as_i64()
                            .unwrap_or(0)
                            .checked_mul(n)
                            .ok_or_else(|| anyhow::anyhow!("Chi phí không hợp lệ."))?,
                    )],
                )?;
                insert_owned_item(
                    state,
                    &mut ch,
                    json!({"id":id,"qty":offer["qty"].as_i64().unwrap_or(1)*n}),
                )
                .map_err(anyhow::Error::msg)?;
                ch["exBought"][ex]["n"][id] = json!(bought + n);
            }
            extra = json!({"exBought":{"ex":ex,"bought":ch["exBought"][ex]["n"]}});
        }
        _ => unreachable!(),
    }
    state.recalculate_character_stats(&mut ch);
    let packet = info(&ch, now);
    db.characters.insert(aid, ch.clone());
    Ok(
        json!({"me":ch,"arena":packet,"arenaResult":result,"defender":defender,"extra":extra,"travel":travel}),
    )
}

async fn send_output(state: &AppState, tx: &mpsc::UnboundedSender<String>, out: &Value) {
    for key in [
        "me",
        "arena",
        "rank",
        "arenaResult",
        "thiDauResult",
        "travel",
    ] {
        if !out[key].is_null() {
            send_room_msg(tx, key, out[key].clone());
        }
    }
    if !out["extra"]["exBought"].is_null() {
        send_room_msg(tx, "exBought", out["extra"]["exBought"].clone());
    }
    if out["arenaResult"]["mail"] == true {
        send_room_msg(
            tx,
            "toast",
            json!({"kind":"info","text":"Túi đầy — phần thưởng Luận Kiếm đã được gửi qua thư."}),
        );
    }
    if let Some(target) = out["defender"]["aid"].as_u64() {
        let rooms: Vec<_> = state.rooms.iter().map(|r| r.value().clone()).collect();
        for room in rooms {
            let room = room.read().await;
            for p in room.players.values().filter(|p| p.account_id == target) {
                send_room_msg(&p.tx, "me", out["defender"]["me"].clone());
                send_room_msg(&p.tx, "arena", out["defender"]["arena"].clone());
            }
        }
    }
}

pub async fn ready(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
) {
    ready_at(state, room_arc, sid, aid, tx, Utc::now().timestamp_millis()).await;
}

async fn ready_at(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    now: i64,
) {
    {
        let room = room_arc.read().await;
        if room.map_id != MAP || !room.players.get(sid).is_some_and(|p| p.account_id == aid) {
            return;
        }
        if room
            .arena
            .as_ref()
            .is_some_and(|battle| battle.owner_sid == sid)
        {
            return;
        }
    }
    let result = state
        .mutate_persisted(|db| {
            let ch = db
                .characters
                .get_mut(&aid)
                .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
            let id = ch["instance"].as_str().unwrap_or("").to_owned();
            anyhow::ensure!(valid_instance(ch, &id), "Trận Luận Kiếm không còn tồn tại.");
            if ch["arena"]["_battle"]["done"] == true {
                let result = ch["arena"]["_battle"]["result"].clone();
                let mut out = return_transaction(state, db, aid, &id)?;
                out["arenaResult"] = result;
                return Ok(out);
            }
            if ch["arena"]["_battle"]["startsAt"].as_i64().unwrap_or(0) <= 0 {
                ch["arena"]["_battle"]["startsAt"] = json!(now + PREP_MS);
            }
            Ok(json!({"pending":ch["arena"]["_battle"]}))
        })
        .await;
    let out = match result {
        Ok(out) => out,
        Err(error) => {
            reject_action(tx, &error.to_string());
            return;
        }
    };
    if out["pending"].is_null() {
        send_output(state, tx, &out).await;
        return;
    }
    let pending = &out["pending"];
    let id = pending["id"].as_str().unwrap().to_owned();
    let mut room = room_arc.write().await;
    if room.map_id != MAP
        || room
            .arena
            .as_ref()
            .is_some_and(|b| b.owner != aid || b.owner_sid == sid)
    {
        return;
    }
    let Some(owner) = room
        .players
        .get(sid)
        .filter(|p| p.account_id == aid)
        .cloned()
    else {
        return;
    };
    let mut foe = owner.clone();
    let is_bot = pending["b"]["bot"] == true;
    let foe_sid = format!("arena_{}_{id}", if is_bot { "bot" } else { "clone" });
    foe.session_id = foe_sid.clone();
    foe.account_id = 0;
    foe.auth_token.clear();
    foe.short_n = room.next_short_n;
    room.next_short_n = room.next_short_n.saturating_add(1);
    foe.name = pending["b"]["name"]
        .as_str()
        .filter(|s| !s.is_empty())
        .unwrap_or("Đồng Nhân")
        .into();
    foe.sect = pending["b"]["sect"].as_str().unwrap_or("thaiHu").into();
    foe.realm = pending["b"]["realm"].as_i64().unwrap_or(1);
    foe.layer = pending["b"]["layer"].as_i64().unwrap_or(1);
    foe.gender = pending["b"]["gender"].as_str().unwrap_or("nam").into();
    foe.x = 21.5;
    foe.y = 11.5;
    foe.max_hp = round(number(&pending["b"]["stats"], "maxHp")).max(1);
    foe.hp = foe.max_hp;
    foe.max_mp = round(number(&pending["b"]["stats"], "maxMp")).max(1);
    foe.mp = foe.max_mp;
    foe.guild.clear();
    foe.color = 0;
    foe.pk = 0;
    foe.dead_at = 0;
    foe.vip = 0;
    foe.title.clear();
    foe.look = pending["b"]["appearance"]["look"]
        .as_str()
        .unwrap_or("")
        .into();
    foe.avatar = pending["b"]["avatar"].as_str().unwrap_or("").into();
    for (key, slot) in [
        ("frame", &mut foe.frame),
        ("outfit", &mut foe.outfit),
        ("bg", &mut foe.bg),
        ("back", &mut foe.back),
        ("spirit", &mut foe.spirit),
    ] {
        *slot = pending["b"]["cos"][key].as_str().unwrap_or("").into();
    }
    foe.fxs.clear();
    foe.ride.clear();
    foe.pet.clear();
    foe.ally.clear();
    foe.puppets.clear();
    foe.effects.clear();
    foe.skill_cooldowns.clear();
    foe.last_attack_at = 0;
    foe.last_move_at = now;
    foe.auto_combat = false;
    foe.meditate = false;
    foe.action.clear();
    foe.target_id = Some(sid.into());
    let (dummy_tx, _) = mpsc::unbounded_channel();
    foe.tx = dummy_tx;
    restore_live(state, &mut foe, &pending["live"][1], now);
    let starts_at = pending["startsAt"].as_i64().unwrap_or(now + PREP_MS);
    let mut attacker_snapshot = pending["a"].clone();
    let mut foe_snapshot = pending["b"].clone();
    for (i, snapshot) in [&mut attacker_snapshot, &mut foe_snapshot]
        .into_iter()
        .enumerate()
    {
        if let Some(runtime) = pending["live"][i]["runtime"].as_object() {
            for key in ["thanLuc", "svPhapTuong", "jadeProc", "svDrainBudget"] {
                if let Some(value) = runtime.get(key) {
                    snapshot[key] = value.clone();
                }
            }
        }
    }
    room.arena = Some(ArenaBattle {
        owner: aid,
        owner_sid: sid.into(),
        foe_sid: foe_sid.clone(),
        instance: id,
        attacker: attacker_snapshot,
        foe: foe_snapshot,
        starts_at,
        ends_at: starts_at + FIGHT_MS,
        settled: false,
        return_at: 0,
        announced: false,
        last_ai_at: now,
        ai_step: 0,
    });
    // A reconnect reuses the reserved encounter and never grants another turn.
    room.players
        .retain(|id, p| p.account_id != 0 || id == &foe_sid);
    room.players.insert(foe_sid.clone(), foe);
    if let Some(p) = room.players.get_mut(sid) {
        p.target_id = Some(foe_sid.clone());
        p.hp = pending["hp"][0]
            .as_i64()
            .unwrap_or(p.max_hp)
            .clamp(0, p.max_hp);
        p.mp = pending["mp"][0]
            .as_i64()
            .unwrap_or(p.max_mp)
            .clamp(0, p.max_mp);
        p.effects.clear();
        p.skill_cooldowns.clear();
        restore_live(state, p, &pending["live"][0], now);
    }
    let patch = serialize_player_entity(&room.players[&foe_sid]);
    broadcast_room_packet(
        &room,
        &json!({"_op":"patch","players":{foe_sid.clone():patch}}),
    );
    send_room_msg(
        tx,
        "toast",
        json!({"kind":"info","text":format!("Lên đài với {} — {} giây nữa bắt đầu",room.players[&foe_sid].name,(starts_at-now).max(0).div_euclid(1000))}),
    );
}

/// Called after the shared combat tick so deaths, damage over time and skills
/// all resolve through the ordinary server combat path before settlement.
pub async fn tick(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) {
    checkpoint(state, room_arc, now).await;
    let battle = {
        let room = room_arc.read().await;
        let Some(battle) = room.arena.as_ref() else {
            return;
        };
        battle.clone()
    };
    if battle.settled {
        if now >= battle.return_at {
            let out = state
                .mutate_persisted(|db| {
                    return_transaction(state, db, battle.owner, &battle.instance)
                })
                .await;
            if let Ok(out) = out {
                let mut room = room_arc.write().await;
                if let Some(owner) = room.players.get(&battle.owner_sid) {
                    for key in ["me", "travel"] {
                        send_room_msg(&owner.tx, key, out[key].clone());
                    }
                }
                room.arena = None;
                room.players.retain(|_, p| p.account_id != 0);
            }
        }
        return;
    }
    let (hp, max, tx, forfeit) = {
        let room = room_arc.read().await;
        let owner = room.players.get(&battle.owner_sid);
        let foe = room.players.get(&battle.foe_sid);
        let max = [
            owner.map_or(round(number(&battle.attacker["stats"], "maxHp")), |p| {
                p.max_hp
            }),
            foe.map_or(round(number(&battle.foe["stats"], "maxHp")), |p| p.max_hp),
        ];
        (
            [owner.map_or(0, |p| p.hp), foe.map_or(0, |p| p.hp)],
            max,
            owner.map(|p| p.tx.clone()),
            owner.is_none(),
        )
    };
    let located = state
        .db
        .read()
        .await
        .characters
        .get(&battle.owner)
        .is_some_and(|ch| valid_instance(ch, &battle.instance));
    let forfeit = forfeit || !located;
    if forfeit || hp[0] <= 0 || hp[1] <= 0 || now >= battle.ends_at {
        let win = !forfeit
            && (hp[1] <= 0
                || hp[0] > 0
                    && hp[0] as f64 / max[0].max(1) as f64 >= hp[1] as f64 / max[1].max(1) as f64);
        let output = state
            .mutate_persisted(|db| {
                finish_transaction(
                    state,
                    db,
                    battle.owner,
                    &battle.instance,
                    win,
                    hp,
                    max,
                    forfeit,
                    now,
                    rand::random(),
                )
            })
            .await;
        if let Ok(out) = output {
            {
                let mut room = room_arc.write().await;
                if let Some(live) = room.arena.as_mut() {
                    live.settled = true;
                    live.return_at = now;
                }
                for player in room.players.values_mut() {
                    player.target_id = None;
                    player.auto_combat = false;
                    player.effects.clear();
                }
                room.skill_pulses.clear();
            }
            if let Some(tx) = tx {
                if now >= battle.ends_at {
                    send_room_msg(
                        &tx,
                        "toast",
                        json!({"kind":"info","text":"Hết giờ — phân thắng thua theo khí huyết còn lại"}),
                    );
                }
                if forfeit && now.saturating_sub(battle.starts_at) < FORFEIT_REWARD_MS {
                    send_room_msg(
                        &tx,
                        "toast",
                        json!({"kind":"info","text":"Rời đài trước 20 giây giao đấu — tính thua, không có thưởng trận"}),
                    );
                }
                send_output(state, &tx, &out).await;
            }
        }
        return;
    }
    if now < battle.starts_at {
        return;
    }
    let cast = {
        let mut room = room_arc.write().await;
        if !room.arena.as_ref().is_some_and(|b| !b.settled) {
            return;
        }
        if !battle.announced {
            if let Some(owner) = room.players.get(&battle.owner_sid) {
                send_room_msg(
                    &owner.tx,
                    "toast",
                    json!({"kind":"info","text":"Luận kiếm bắt đầu!"}),
                );
            }
            room.arena.as_mut().unwrap().announced = true;
        }
        let elapsed = (now - battle.last_ai_at).clamp(0, 500) as f64 / 1000.;
        room.arena.as_mut().unwrap().last_ai_at = now;
        let Some(owner) = room.players.get(&battle.owner_sid) else {
            return;
        };
        let (ox, oy) = (owner.x, owner.y);
        let mut available = battle.foe["skills"]
            .as_object()
            .into_iter()
            .flatten()
            .filter_map(|(id, lv)| {
                let def = state.skills_catalog.get(id)?;
                (lv.as_i64().unwrap_or(0) > 0
                    && def["sect"] == battle.foe["sect"]
                    && def["type"] != "passive"
                    && !def["basic"].is_object())
                .then(|| id.clone())
            })
            .collect::<Vec<_>>();
        available.sort();
        let basic =
            state.find_basic_skill_for_sect(battle.foe["sect"].as_str().unwrap_or("thaiHu"));
        available.push(basic.clone());
        let rotation = battle.ai_step % available.len();
        available.rotate_left(rotation);
        let Some(foe) = room.players.get_mut(&battle.foe_sid) else {
            return;
        };
        if super::combat_effects::flag(state, &foe.effects, "stun", now) {
            return;
        }
        let distance = (ox - foe.x).hypot(oy - foe.y);
        let def = state.skills_catalog.get(&basic).unwrap_or(&Value::Null);
        let range = number(def, "range").max(1.);
        if distance > range * 0.9 && !super::combat_effects::flag(state, &foe.effects, "root", now)
        {
            let speed = (number(&battle.foe["stats"], "speed")
                * (1. + super::combat_effects::modifier(state, &foe.effects, "speedPct", now)))
            .clamp(0., 30.);
            let step = (speed * elapsed).min((distance - range * 0.85).max(0.));
            if distance > 0. && step > 0. {
                foe.x += (ox - foe.x) / distance * step;
                foe.y += (oy - foe.y) / distance * step;
                foe.action = "walk".into();
            }
        } else {
            foe.action.clear();
        }
        let selected = available
            .iter()
            .find(|id| {
                let def = state.skills_catalog.get(*id).unwrap_or(&Value::Null);
                let skill_level = battle.foe["skills"][*id].as_i64().unwrap_or(1).max(1);
                let cost = round(
                    number(def, "mp")
                        * super::combat_effects::level_factor(
                            def,
                            skill_level.min(if def["type"] == "ultimate" { 5 } else { 10 }),
                            0.06,
                            12.,
                        )
                        * combat::mp_level_multiplier(state, character_level(&battle.foe)),
                );
                foe.skill_cooldowns.get(*id).copied().unwrap_or(0) <= now
                    && foe.mp >= cost
                    && distance <= number(def, "range").max(range) + 0.35
                    && (def["basic"].is_object()
                        || !super::combat_effects::flag(state, &foe.effects, "silence", now))
            })
            .cloned();
        let ptx = foe.tx.clone();
        let patch = serialize_player_entity(foe);
        broadcast_room_packet(
            &room,
            &json!({"_op":"patch","players":{battle.foe_sid.clone():patch}}),
        );
        if selected.is_some() {
            room.arena.as_mut().unwrap().ai_step = battle.ai_step.wrapping_add(1);
        }
        selected.map(|skill| (skill, ptx))
    };
    if let Some((skill, tx)) = cast {
        combat::execute_skill_cast(
            state,
            room_arc,
            &battle.foe_sid,
            0,
            &tx,
            &skill,
            Some(battle.owner_sid),
        )
        .await;
    }
}

pub async fn handle(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    if msg == "eventLeave" {
        let pending = state
            .db
            .read()
            .await
            .characters
            .get(&aid)
            .map(|ch| ch["arena"]["_battle"].clone())
            .unwrap_or(Value::Null);
        if !pending.is_object() {
            return false;
        }
        let rooms: Vec<_> = state.rooms.iter().map(|r| r.value().clone()).collect();
        let mut live_rooms = Vec::new();
        for room in rooms {
            if room.read().await.arena.as_ref().is_some_and(|b| {
                b.owner == aid && pending["id"].as_str() == Some(b.instance.as_str())
            }) {
                checkpoint(state, &room, Utc::now().timestamp_millis()).await;
                live_rooms.push(room);
            }
        }
        let now = Utc::now().timestamp_millis();
        let output = state
            .mutate_persisted(|db| {
                let battle = db
                    .characters
                    .get(&aid)
                    .map(|ch| ch["arena"]["_battle"].clone())
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                let id = battle["id"]
                    .as_str()
                    .ok_or_else(|| anyhow::anyhow!("Trận Luận Kiếm đã kết thúc."))?;
                let mut out = if battle["done"] == true {
                    json!({})
                } else {
                    let max = [
                        round(number(&battle["a"]["stats"], "maxHp")),
                        round(number(&battle["b"]["stats"], "maxHp")),
                    ];
                    let hp = [
                        battle["live"][0]["hp"].as_i64().unwrap_or(max[0]),
                        battle["live"][1]["hp"].as_i64().unwrap_or(max[1]),
                    ];
                    finish_transaction(
                        state,
                        db,
                        aid,
                        id,
                        false,
                        hp,
                        max,
                        true,
                        now,
                        rand::random(),
                    )?
                };
                let returned = return_transaction(state, db, aid, id)?;
                out["me"] = returned["me"].clone();
                out["travel"] = returned["travel"].clone();
                Ok(out)
            })
            .await;
        match output {
            Ok(out) => {
                for room in live_rooms {
                    let mut room = room.write().await;
                    room.arena = None;
                    room.players.retain(|_, p| p.account_id != 0);
                    room.skill_pulses.clear();
                }
                send_output(state, tx, &out).await;
            }
            Err(error) => reject_action(tx, &error.to_string()),
        }
        return true;
    }
    if !matches!(msg, "arenaInfo" | "arenaFight")
        && !(msg == "buyUse" && data["k"] == "arena")
        && !(msg == "rank" && data["kind"] == "arena")
        && !(matches!(msg, "exInfo" | "actExchange")
            && matches!(data["ex"].as_str(), Some("arena" | "tuyetKy")))
    {
        return false;
    }
    let now = Utc::now().timestamp_millis();
    let seed = rand::random::<u32>();
    match state
        .mutate_persisted(|db| transaction(state, db, aid, msg, data, now, seed))
        .await
    {
        Ok(out) => send_output(state, tx, &out).await,
        Err(error) => reject_action(tx, &error.to_string()),
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    fn test_character(state: &AppState, name: &str) -> Value {
        let mut ch = state.initial_char_template.clone();
        ch["name"] = json!(name);
        ch["realm"] = json!(3);
        ch["layer"] = json!(1);
        ch["hp"] = json!(100_000);
        ch["inventory"] = json!([]);
        ch["wallet"]["ngoc"] = json!(1000);
        ch["wallet"]["khoa"] = json!(1000);
        ch["arena"] = Value::Null;
        state.recalculate_character_stats(&mut ch);
        ch
    }
    async fn run(
        state: &Arc<AppState>,
        aid: u64,
        msg: &str,
        data: Value,
        now: i64,
    ) -> anyhow::Result<Value> {
        state
            .mutate_persisted(|db| {
                let mut out = transaction(state, db, aid, msg, &data, now, 20261127)?;
                if msg == "arenaFight" {
                    // Economic tests use an independently verified oracle to
                    // drive the server-owned settlement, without a live room.
                    let pending = out["me"]["arena"]["_battle"].clone();
                    let result = simulate(state, &pending["a"], &pending["b"], 20261127);
                    let pair = |key| {
                        [
                            result[key][0].as_i64().unwrap(),
                            result[key][1].as_i64().unwrap(),
                        ]
                    };
                    let id = pending["id"].as_str().unwrap();
                    out = finish_transaction(
                        state,
                        db,
                        aid,
                        id,
                        result["win"] == true,
                        pair("hp"),
                        pair("max"),
                        false,
                        now,
                        20261127,
                    )?;
                    let back = return_transaction(state, db, aid, id)?;
                    out["me"] = back["me"].clone();
                }
                Ok(out)
            })
            .await
    }

    async fn live_fixture(
        state: &Arc<AppState>,
        now: i64,
    ) -> (
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
        Value,
    ) {
        run(state, 1, "arenaInfo", json!({}), now).await.unwrap();
        let original = state.db.read().await.characters[&1].clone();
        let out = state
            .mutate_persisted(|db| {
                transaction(
                    state,
                    db,
                    1,
                    "arenaFight",
                    &json!({"i":0,"win":true,"hp":[999999,0]}),
                    now,
                    20261127,
                )
            })
            .await
            .unwrap();
        assert!(out["arenaResult"].is_null());
        assert_eq!(out["arena"]["used"], 1);
        assert_eq!(out["travel"]["map"], MAP);
        let ch = out["me"].clone();
        let id = ch["instance"].as_str().unwrap();
        let (tx, rx) = mpsc::unbounded_channel();
        let room = state.get_or_create_room(MAP, 1).await;
        {
            let mut room = room.write().await;
            room.room_id = format!("room_{MAP}_{id}_1");
            room.arena = None;
            room.players.clear();
            let mut player = crate::state::test_support::player(1, tx.clone());
            player.session_id = "owner".into();
            player.name = ch["name"].as_str().unwrap().into();
            player.sect = ch["sect"].as_str().unwrap().into();
            player.realm = ch["realm"].as_i64().unwrap();
            player.layer = ch["layer"].as_i64().unwrap();
            player.max_hp = number(&ch["stats"], "maxHp") as i64;
            player.hp = player.max_hp;
            player.max_mp = number(&ch["stats"], "maxMp") as i64;
            player.mp = player.max_mp;
            room.players.insert("owner".into(), player);
        }
        ready_at(state, &room, "owner", 1, &tx, now).await;
        (room, tx, rx, original)
    }

    #[tokio::test]
    async fn live_timeout_is_once_atomic_and_restores_character_after_overflow_mail() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = test_character(&state, "LiveArena");
        ch["map"] = json!("vanKhe");
        ch["instance"] = json!("");
        ch["hp"] = json!(73);
        ch["mp"] = json!(29);
        ch["cooldowns"] = json!({"held":now+100_000});
        let gear = state
            .items_catalog
            .iter()
            .find(|(_, def)| def["kind"] == "gear")
            .unwrap()
            .0;
        ch["inventory"] = json!((0..64)
            .map(|i| json!({"id":gear,"qty":1,"uid":format!("full-{i}")}))
            .collect::<Vec<_>>());
        state.db.write().await.characters.insert(1, ch);
        let (room, tx, mut rx, original) = live_fixture(&state, now).await;
        let battle = room.read().await.arena.clone().unwrap();
        assert_eq!(battle.starts_at, now + 3_000);
        assert_eq!(
            can_attack(&*room.read().await, "owner", &battle.foe_sid, now),
            Some(false)
        );
        assert_eq!(
            can_attack(&*room.read().await, "owner", &battle.foe_sid, now + 3_001),
            Some(true)
        );
        ready_at(&state, &room, "owner", 1, &tx, now + 100).await;
        assert_eq!(room.read().await.players.len(), 2);
        assert_eq!(state.db.read().await.characters[&1]["arena"]["used"], 1);
        {
            let mut room = room.write().await;
            let owner = room.players.get_mut("owner").unwrap();
            owner.hp = owner.max_hp / 2;
            let foe = room.players.get_mut(&battle.foe_sid).unwrap();
            foe.hp = foe.max_hp / 4;
        }
        let blocked = state.data_dir.join("runtime_db.json");
        std::fs::remove_file(&blocked).unwrap();
        std::fs::create_dir(&blocked).unwrap();
        tick(&state, &room, battle.ends_at).await;
        assert!(!room.read().await.arena.as_ref().unwrap().settled);
        assert_eq!(state.db.read().await.characters[&1]["arena"]["win"], 0);
        std::fs::remove_dir(&blocked).unwrap();
        tick(&state, &room, battle.ends_at).await;
        assert!(room.read().await.arena.as_ref().unwrap().settled);
        let settled = state.db.read().await.characters[&1].clone();
        assert_eq!(settled["arena"]["win"], 1);
        assert_eq!(settled["arena"]["used"], 1);
        assert_eq!(settled["inventory"], original["inventory"]);
        let reward = &settled["arena"]["_battle"]["result"];
        assert_eq!(reward["win"], true);
        assert_eq!(reward["mail"], true);
        assert!(reward["log"].as_array().unwrap().is_empty());
        let receipts = settled["mail"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|row| row["id"] == format!("arena:fight:{}", battle.instance))
            .collect::<Vec<_>>();
        assert_eq!(receipts.len(), 1);
        assert_eq!(receipts[0]["items"], reward["items"]);
        tick(&state, &room, battle.ends_at + 1).await;
        tick(&state, &room, battle.ends_at + 2).await;
        let restored = state.db.read().await.characters[&1].clone();
        assert_eq!(restored["arena"]["win"], 1);
        assert!(restored["arena"]["_battle"].is_null());
        for key in [
            "map",
            "instance",
            "hp",
            "mp",
            "cooldowns",
            "effects",
            "inventory",
        ] {
            assert_eq!(restored[key], original[key], "restore {key}");
        }
        let mut result_count = 0;
        let mut travel_count = 0;
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            result_count += usize::from(packet["type"] == "arenaResult");
            travel_count += usize::from(packet["type"] == "travel");
        }
        assert_eq!(result_count, 1);
        assert_eq!(travel_count, 1);
        assert!(!state.db.read().await.characters.contains_key(&0));
    }

    #[tokio::test]
    async fn leaving_before_twenty_seconds_loses_without_fight_rewards() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = test_character(&state, "EarlyExit");
        ch["map"] = json!("vanKhe");
        state.db.write().await.characters.insert(1, ch);
        let (room, _, _, original) = live_fixture(&state, now).await;
        let battle = room.read().await.arena.clone().unwrap();
        room.write().await.players.remove("owner");
        tick(&state, &room, battle.starts_at + 500).await;
        let ch = state.db.read().await.characters[&1].clone();
        assert_eq!(ch["arena"]["lose"], 1);
        assert_eq!(ch["arena"]["_battle"]["result"]["tuVi"], 0);
        assert_eq!(ch["arena"]["_battle"]["result"]["items"], json!([]));
        assert_eq!(ch["inventory"], original["inventory"]);
        assert_eq!(ch["tuVi"], original["tuVi"]);
        tick(&state, &room, battle.starts_at + 501).await;
        assert_eq!(state.db.read().await.characters[&1]["map"], "vanKhe");
        assert!(room.read().await.arena.is_none());
    }

    #[tokio::test]
    async fn reconnect_preserves_hp_effects_cooldowns_and_original_fight_deadline() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = test_character(&state, "Reconnect");
        ch["map"] = json!("vanKhe");
        ch["equipment"]["jade"] =
            json!({"id":"macNgoc_11","uid":"owner-jade","tam":["ho","linh","sat"]});
        ch["jadeProc"] = json!({"hoThe":now+45_000});
        ch["svDrainBudget"] = json!({"v":1,"events":[[now,77]]});
        state.recalculate_character_stats(&mut ch);
        let mut defender = test_character(&state, "ReconnectDefender");
        defender["equipment"]["jade"] =
            json!({"id":"macNgoc_11","uid":"defender-jade","tam":["sat","ho","linh"]});
        defender["jadeProc"] = json!({"huyetKhe":now+35_000});
        state.recalculate_character_stats(&mut defender);
        state
            .db
            .write()
            .await
            .characters
            .insert(2, defender.clone());
        state.db.write().await.characters.insert(1, ch);
        let (room, tx, _, original) = live_fixture(&state, now).await;
        let battle = room.read().await.arena.clone().unwrap();
        assert_eq!(battle.attacker["equipment"], original["equipment"]);
        assert_eq!(battle.foe["equipment"], defender["equipment"]);
        assert_eq!(battle.attacker["jadeProc"], original["jadeProc"]);
        assert_eq!(battle.foe["jadeProc"], defender["jadeProc"]);
        for snapshot in [&battle.attacker, &battle.foe] {
            for key in ["wallet", "inventory", "mail", "auth_token", "password"] {
                assert!(snapshot.get(key).is_none(), "private fighter field {key}");
            }
        }
        // The remaining generated opponents have no authoritative item loadout.
        for generated in original["arena"]["_opps"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|opponent| opponent["bot"] == true)
        {
            assert!(generated.get("equipment").is_none());
            assert!(generated.get("jadeProc").is_none());
        }
        for opponent in info(&original, now)["opps"].as_array().unwrap() {
            assert!(opponent.get("equipment").is_none());
            assert!(opponent.get("jadeProc").is_none());
        }
        {
            let mut room = room.write().await;
            let owner = room.players.get_mut("owner").unwrap();
            owner.hp = 137;
            owner.mp = 19;
            owner.x = 10.5;
            owner.skill_cooldowns.insert("held".into(), now + 60_000);
            super::super::combat_effects::apply(
                &state,
                &mut owner.effects,
                &json!({"id":"shield","durationMs":30_000,"shieldPct":0.1}),
                1,
                owner.max_hp,
                now,
            );
            room.players.get_mut(&battle.foe_sid).unwrap().hp = 211;
            let snapshot = fighter_character_mut(&mut room, "owner").unwrap();
            snapshot["thanLuc"] = json!(23);
            snapshot["svPhapTuong"] = json!({"form":"chuTuoc","until":now+30_000,"next":now+2_000});
            snapshot["jadeProc"]["hoThe"] = json!(now + 65_000);
            let foe_snapshot = fighter_character_mut(&mut room, &battle.foe_sid).unwrap();
            foe_snapshot["thanLuc"] = json!(41);
            foe_snapshot["jadeProc"]["huyetKhe"] = json!(now + 55_000);
            foe_snapshot["svDrainBudget"] = json!({"v":1,"events":[[now,100]]});
        }
        let before = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        checkpoint(&state, &room, now + 100).await;
        assert_eq!(state.db.read().await.characters[&1], before);
        tokio::fs::remove_dir(&blocked).await.unwrap();
        checkpoint(&state, &room, now + 100).await;
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            reopened.db.read().await.characters[&1]["arena"]["_battle"]["live"][0]["hp"],
            137
        );
        assert_eq!(
            reopened.db.read().await.characters[&1]["arena"]["_battle"]["live"][0]["runtime"]
                ["jadeProc"]["hoThe"],
            now + 65_000
        );
        assert_eq!(
            reopened.db.read().await.characters[&1]["jadeProc"],
            original["jadeProc"]
        );
        assert_eq!(
            reopened.db.read().await.characters[&2]["jadeProc"],
            defender["jadeProc"]
        );
        {
            let mut room = room.write().await;
            room.arena = None;
            room.players.remove(&battle.foe_sid);
            let mut owner = room.players.remove("owner").unwrap();
            owner.session_id = "reconnected".into();
            owner.hp = owner.max_hp;
            owner.mp = owner.max_mp;
            owner.effects.clear();
            owner.skill_cooldowns.clear();
            room.players.insert("reconnected".into(), owner);
        }
        ready_at(&reopened, &room, "reconnected", 1, &tx, now + 10_000).await;
        let resumed_room = room.read().await;
        let resumed = resumed_room.arena.as_ref().unwrap();
        assert_eq!(resumed.starts_at, battle.starts_at);
        assert_eq!(resumed.ends_at, battle.ends_at);
        assert_eq!(resumed_room.players["reconnected"].hp, 137);
        assert_eq!(resumed_room.players["reconnected"].mp, 19);
        assert_eq!(resumed_room.players["reconnected"].x, 10.5);
        assert!(resumed_room.players["reconnected"]
            .effects
            .contains_key("shield"));
        assert_eq!(
            resumed_room.players["reconnected"].skill_cooldowns["held"],
            now + 60_000
        );
        assert_eq!(resumed_room.players[&resumed.foe_sid].hp, 211);
        assert_eq!(resumed.attacker["thanLuc"], 23);
        assert_eq!(resumed.attacker["svPhapTuong"]["form"], "chuTuoc");
        assert_eq!(resumed.attacker["svPhapTuong"]["until"], now + 30_000);
        assert_eq!(resumed.foe["thanLuc"], 41);
        assert_eq!(resumed.attacker["equipment"], original["equipment"]);
        assert_eq!(resumed.foe["equipment"], defender["equipment"]);
        assert_eq!(resumed.attacker["jadeProc"]["hoThe"], now + 65_000);
        assert_eq!(resumed.foe["jadeProc"]["huyetKhe"], now + 55_000);
        assert_eq!(resumed.foe["svDrainBudget"]["events"], json!([[now, 100]]));
        assert_eq!(
            reopened.db.read().await.characters[&1]["svDrainBudget"]["events"],
            json!([[now, 77]])
        );
        assert_eq!(reopened.db.read().await.characters[&1]["arena"]["used"], 1);
        drop(resumed_room);
        tick(&reopened, &room, battle.ends_at).await;
        tick(&reopened, &room, battle.ends_at + 1).await;
        assert!(reopened.db.read().await.characters[&1]["arena"]["_battle"].is_null());
        assert_eq!(
            reopened.db.read().await.characters[&1]["jadeProc"],
            original["jadeProc"]
        );
        assert_eq!(
            reopened.db.read().await.characters[&2]["jadeProc"],
            defender["jadeProc"]
        );
    }

    #[tokio::test]
    async fn public_event_leave_settles_and_returns_without_duplicate_rewards() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let mut ch = test_character(&state, "LeaveButton");
        ch["map"] = json!("vanKhe");
        state.db.write().await.characters.insert(1, ch);
        let (room, tx, mut rx, _) = live_fixture(&state, now).await;
        assert!(
            handle(
                &state,
                1,
                &tx,
                "eventLeave",
                &json!({"win":true,"items":[{}]})
            )
            .await
        );
        let ch = state.db.read().await.characters[&1].clone();
        assert_eq!(ch["map"], "vanKhe");
        assert_eq!(ch["arena"]["lose"], 1);
        assert!(ch["arena"]["_battle"].is_null());
        assert!(room.read().await.arena.is_none());
        assert!(!handle(&state, 1, &tx, "eventLeave", &json!({})).await);
        let mut results = Vec::new();
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            if packet["type"] == "arenaResult" {
                results.push(packet["data"].clone());
            }
        }
        assert_eq!(results.len(), 1);
        assert_eq!(results[0]["win"], false);
        assert_eq!(results[0]["items"], json!([]));
    }
    #[test]
    fn simulation_matches_complete_public_node_oracles() {
        let state = crate::state::test_support::state();
        for fixture in catalog()["fixtures"].as_array().unwrap() {
            let actual = simulate(
                &state,
                &fixture["a"],
                &fixture["b"],
                fixture["seed"].as_u64().unwrap() as u32,
            );
            assert_eq!(actual, fixture["result"]);
        }
        assert_eq!(elo(true, 1000, 1000), 16);
        assert_eq!(elo(false, 1000, 1060), -13);
        assert_eq!(elo(true, 2000, 500), 1);
    }

    #[tokio::test]
    async fn daily_fights_buys_and_exchanges_are_atomic_and_ignore_forged_outcomes() {
        let state = crate::state::test_support::state();
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 12, 0, 0)
            .unwrap()
            .timestamp_millis();
        state
            .db
            .write()
            .await
            .characters
            .insert(1, test_character(&state, "ArenaA"));
        let info = run(&state, 1, "arenaInfo", json!({}), now).await.unwrap();
        assert_eq!(info["arena"]["left"], 5);
        assert_eq!(info["arena"]["pts"], 1000);
        assert_eq!(info["arena"]["opps"].as_array().unwrap().len(), 3);
        assert!(info["arena"]["opps"][0]["stats"].is_null());
        assert!(
            run(&state, 1, "buyUse", json!({"k":"arena","pay":"khoa"}), now)
                .await
                .is_err()
        );
        let blocked = state.data_dir.join("runtime_db.json");
        std::fs::remove_file(&blocked).unwrap();
        std::fs::create_dir(&blocked).unwrap();
        let before = state.db.read().await.clone();
        assert!(run(
            &state,
            1,
            "arenaFight",
            json!({"i":0,"win":true,"pts":999999,"items":[{"id":"kiemDaiNgocPhu","qty":9999}]}),
            now
        )
        .await
        .is_err());
        assert_eq!(state.db.read().await.characters, before.characters);
        std::fs::remove_dir(&blocked).unwrap();
        for n in 0..5 {
            let out = run(
                &state,
                1,
                "arenaFight",
                json!({"i":n%3,"win":true,"pts":999999,"hp":[999999,0]}),
                now,
            )
            .await
            .unwrap();
            let result = &out["arenaResult"];
            assert_eq!(out["arena"]["left"], 4 - n);
            assert_ne!(result["pts"], 999999);
            assert_eq!(out["me"]["arena"]["used"], n + 1);
            assert!(result["log"].as_array().unwrap().is_empty());
            assert_eq!(
                result["items"][0]["qty"],
                if result["win"] == true { 3 } else { 1 }
            );
            assert_eq!(
                result["delta"],
                elo(
                    result["win"] == true,
                    result["pts"].as_i64().unwrap() - result["delta"].as_i64().unwrap(),
                    result["b"]["pts"].as_i64().unwrap()
                )
            );
        }
        let exhausted = state.db.read().await.characters[&1].clone();
        assert!(run(&state, 1, "arenaFight", json!({"i":0}), now)
            .await
            .is_err());
        assert_eq!(state.db.read().await.characters[&1], exhausted);
        let bought = run(&state, 1, "buyUse", json!({"k":"arena","pay":"khoa"}), now)
            .await
            .unwrap();
        assert_eq!(bought["me"]["wallet"]["khoa"], 980);
        assert_eq!(bought["arena"]["left"], 1);
        run(&state, 1, "arenaFight", json!({"i":0}), now)
            .await
            .unwrap();
        assert!(
            run(&state, 1, "buyUse", json!({"k":"arena","pay":"khoa"}), now)
                .await
                .is_err()
        );
        let bought = run(&state, 1, "buyUse", json!({"k":"arena","pay":"ngoc"}), now)
            .await
            .unwrap();
        assert_eq!(bought["me"]["wallet"]["ngoc"], 960);
        {
            let mut db = state.db.write().await;
            insert_owned_item(
                &state,
                db.characters.get_mut(&1).unwrap(),
                json!({"id":"kiemDaiNgocPhu","qty":200}),
            )
            .unwrap();
        }
        let offers = catalog()["exchanges"]["arena"]["offers"]
            .as_array()
            .unwrap();
        let i = offers
            .iter()
            .position(|v| v["id"] == "honAnTuyetKy")
            .unwrap();
        let exchange = run(
            &state,
            1,
            "actExchange",
            json!({"ex":"arena","i":i,"qty":5}),
            now,
        )
        .await
        .unwrap();
        assert_eq!(exchange["extra"]["exBought"]["bought"]["honAnTuyetKy"], 5);
        let before = state.db.read().await.characters[&1].clone();
        assert!(run(
            &state,
            1,
            "actExchange",
            json!({"ex":"arena","i":i,"qty":1}),
            now
        )
        .await
        .is_err());
        assert_eq!(state.db.read().await.characters[&1], before);
        let saved: PersistentDb = serde_json::from_slice(&std::fs::read(blocked).unwrap()).unwrap();
        for key in ["wallet", "inventory", "tuVi", "exBought", "uses"] {
            assert_eq!(saved.characters[&1][key], before[key]);
        }
        assert_eq!(saved.characters[&1]["arena"]["pts"], before["arena"]["pts"]);
        assert_eq!(
            saved.characters[&1]["arena"]["used"],
            before["arena"]["used"]
        );
    }

    #[tokio::test]
    async fn concurrent_fights_cannot_exceed_cap_and_defense_gains_stop_after_two() {
        let state = crate::state::test_support::state();
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 12, 0, 0)
            .unwrap()
            .timestamp_millis();
        let mut a = test_character(&state, "ArenaA");
        normalize(&mut a, now);
        a["arena"]["used"] = json!(4);
        state.db.write().await.characters.insert(1, a);
        run(&state, 1, "arenaInfo", json!({}), now).await.unwrap();
        let (a, b) = tokio::join!(
            run(&state, 1, "arenaFight", json!({"i":0}), now),
            run(&state, 1, "arenaFight", json!({"i":0}), now)
        );
        assert_eq!(usize::from(a.is_ok()) + usize::from(b.is_ok()), 1);
        assert_eq!(state.db.read().await.characters[&1]["arena"]["used"], 5);
        let attacker = json!({"name":"Attacker","sect":"thaiHu","power":1000});
        let mut target = test_character(&state, "Defender");
        normalize(&mut target, now);
        defense(&mut target, -16, &attacker, now, false, false);
        assert_eq!(target["arena"]["pts"], 1000);
        assert_eq!(target["arena"]["def"][0]["why"], "idle");
        target["arena"]["win"] = json!(1);
        for _ in 0..3 {
            defense(&mut target, -16, &attacker, now, false, false);
        }
        assert_eq!(target["arena"]["pts"], 1032);
        assert_eq!(target["arena"]["def"][0]["why"], "cap");
        defense(&mut target, 16, &attacker, now, true, true);
        assert_eq!(target["arena"]["pts"], 1032);
        assert_eq!(target["arena"]["def"][0]["why"], "buy");
        defense(&mut target, 16, &attacker, now, false, true);
        assert_eq!(target["arena"]["pts"], 1016);
    }

    #[tokio::test]
    async fn weekly_and_season_rollover_awards_mail_once_with_public_carry() {
        let state = crate::state::test_support::state();
        let sunday = Utc
            .with_ymd_and_hms(2026, 11, 29, 12, 0, 0)
            .unwrap()
            .timestamp_millis();
        let monday = sunday + DAY_MS;
        let mut a = test_character(&state, "Top");
        let mut b = test_character(&state, "Second");
        for (ch, pts) in [(&mut a, 1600), (&mut b, 1300)] {
            normalize(ch, sunday);
            ch["arena"]["pts"] = json!(pts);
            ch["arena"]["win"] = json!(2);
            ch["arena"]["sb"] = json!(tier(pts));
            ch["arena"]["tier"] = json!(tier(pts));
        }
        state.db.write().await.characters.insert(1, a);
        state.db.write().await.characters.insert(2, b);
        run(&state, 1, "arenaInfo", json!({}), monday)
            .await
            .unwrap();
        let top = state.db.read().await.characters[&1].clone();
        assert_eq!(top["arena"]["pts"], 1300);
        assert_eq!(top["arena"]["tier"], 3);
        assert_eq!(top["arena"]["win"], 0);
        let week_mail: Vec<_> = top["mail"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|v| {
                v["id"]
                    .as_str()
                    .is_some_and(|s| s.starts_with("arena:week:"))
            })
            .collect();
        assert_eq!(week_mail.len(), 1);
        assert_eq!(week_mail[0]["items"][0]["id"], "lenhKiemTon");
        let season_boundary = Utc
            .with_ymd_and_hms(2026, 12, 7, 12, 0, 0)
            .unwrap()
            .timestamp_millis();
        run(&state, 1, "arenaInfo", json!({}), season_boundary)
            .await
            .unwrap();
        run(&state, 1, "arenaInfo", json!({}), season_boundary)
            .await
            .unwrap();
        let top = state.db.read().await.characters[&1].clone();
        assert_eq!(top["arena"]["pts"], 1000);
        assert!(top["titles"]["own"]
            .as_array()
            .unwrap()
            .iter()
            .any(|v| v == "thienBangKiem"));
        assert_eq!(
            top["mail"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|v| v["id"]
                    .as_str()
                    .is_some_and(|s| s.starts_with("arena:season:")))
                .count(),
            1
        );
    }
}
