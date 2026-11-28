//! Server-owned Tranh Đoạt Địa Mạch. Protocol, schedule, declaration ladder,
//! winners and kit limits follow tongVan.js. Public code does not include its
//! server combat scaling: this implementation uses the canonical catalog HP
//! and records actual damage, rather than accepting client scores/completions.
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb, PlayerRoomEntity};
use crate::systems::inventory_smith::character_level;
use crate::ws::{broadcast_room_packet, reject_action, send_room_msg};
use anyhow::{anyhow, bail, ensure, Result};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

type Sender = mpsc::UnboundedSender<String>;
const BOARD: &str = "guild:siege:v1";
const DAY: i64 = 86_400_000;
const OFFSET: i64 = 25_200_000;
const ANNOUNCE: i64 = 300_000;
const DURATION: i64 = 1_800_000;
const PRODUCTION_TIME: i64 = (19 * 60 + 10) * 60_000;
const TERRS: [&str; 7] = [
    "thanhLong",
    "bachHo",
    "chuTuoc",
    "huyenVu",
    "thanhKhau",
    "xichHa",
    "toLong",
];
const HIGH_FIRST: [&str; 7] = [
    "toLong",
    "thanhKhau",
    "xichHa",
    "thanhLong",
    "bachHo",
    "chuTuoc",
    "huyenVu",
];

pub(crate) fn is_map(map: &str) -> bool {
    matches!(map, "siegeCamp" | "siegeTown" | "siegeCity")
}
fn tier(terr: &str) -> Option<usize> {
    TERRS.iter().position(|id| *id == terr).map(|i| {
        if i < 4 {
            0
        } else if i < 6 {
            1
        } else {
            2
        }
    })
}
pub(crate) fn territory_map(terr: &str) -> Option<&'static str> {
    Some(["siegeCamp", "siegeTown", "siegeCity"][tier(terr)?])
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn add(v: &mut Value, key: &str, n: i64) {
    v[key] = json!(v[key].as_i64().unwrap_or(0).saturating_add(n));
}
fn truthy(v: &Value) -> bool {
    match v {
        Value::Null => false,
        Value::Bool(v) => *v,
        Value::Number(v) => v.as_f64().is_some_and(|n| n != 0.),
        Value::String(v) => !v.is_empty(),
        _ => true,
    }
}
fn gid(v: &Value) -> Option<&str> {
    v.as_str().filter(|s| !s.is_empty())
}
fn owner(v: &Value) -> Value {
    gid(v).map_or(json!(0), |s| json!(s))
}
fn same_owner(v: &Value, id: &str) -> bool {
    v.as_str() == Some(id)
}
fn squared(x: f64, y: f64, a: f64, b: f64) -> f64 {
    (x - a) * (x - a) + (y - b) * (y - b)
}

#[derive(Clone, Copy, Debug, PartialEq)]
struct Schedule {
    start: i64,
    end: i64,
    phase: &'static str,
}
fn schedule(now: i64) -> Schedule {
    let day = (now + OFFSET).div_euclid(DAY);
    for delta in 0..=7 {
        let d = day + delta;
        if !matches!((d + 4).rem_euclid(7), 2 | 4 | 6) {
            continue;
        }
        let start = d * DAY - OFFSET + 21 * 3_600_000;
        if now >= start + DURATION {
            continue;
        }
        return Schedule {
            start,
            end: start + DURATION,
            phase: if now >= start {
                "live"
            } else if now >= start - ANNOUNCE {
                "announce"
            } else {
                "idle"
            },
        };
    }
    unreachable!()
}

fn guild<'a>(db: &'a PersistentDb, aid: u64) -> Result<(&'a Value, &'a Value)> {
    let ch = db
        .characters
        .get(&aid)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    ensure!(
        !db.accounts.values().any(|a| a.id == aid && a.banned),
        "Tài khoản đã bị khóa."
    );
    let id = gid(&ch["guild"]).ok_or_else(|| anyhow!("Bạn chưa tham gia tông môn."))?;
    let g = db
        .guilds
        .iter()
        .find(|g| g["id"] == id)
        .ok_or_else(|| anyhow!("Tông môn không tồn tại."))?;
    let member = g["members"]
        .as_array()
        .and_then(|m| m.iter().find(|m| m["aid"] == aid))
        .ok_or_else(|| anyhow!("Bạn không còn là thành viên tông môn."))?;
    Ok((g, member))
}
fn guild_level(g: &Value) -> i64 {
    // The source derives level from guild experience, never a client field.
    [
        0, 2_000, 6_000, 14_000, 30_000, 60_000, 110_000, 190_000, 320_000, 520_000,
    ]
    .iter()
    .filter(|n| g["exp"].as_i64().unwrap_or(0) >= **n)
    .count() as i64
}
fn guild_view(db: &PersistentDb, id: &Value) -> Value {
    let Some(id) = gid(id) else {
        return Value::Null;
    };
    db.guilds
        .iter()
        .find(|g| g["id"] == id)
        .map(|g| {
            let leader = g["members"]
                .as_array()
                .and_then(|m| m.iter().find(|m| m["rank"] == 0))
                .and_then(|m| m["aid"].as_u64())
                .and_then(|a| db.characters.get(&a))
                .map(|c| c["name"].clone())
                .unwrap_or(Value::Null);
            json!({"gid":id,"name":g["name"],"emblem":g["emblem"],"leader":leader})
        })
        .unwrap_or(Value::Null)
}
fn locked_until(board: &Value) -> i64 {
    // This local server has no global open-date setting. Operators may supply
    // the actual launch date here; absent means the public no-date behavior.
    board["openAt"].as_i64().filter(|n| *n > 0).map_or(0, |n| {
        (n + OFFSET).div_euclid(DAY) * DAY - OFFSET + 14 * DAY
    })
}
fn fresh_board() -> Value {
    json!({"owners":{},"attackers":{},"lost":{},"active":null,"last":null})
}
fn board(db: &PersistentDb) -> Value {
    db.liveops_state
        .get(BOARD)
        .cloned()
        .unwrap_or_else(fresh_board)
}
fn active_battle<'a>(b: &'a Value, terr: &str, now: i64) -> Option<&'a Value> {
    let a = &b["active"];
    (now >= a["id"].as_i64()? && now < a["end"].as_i64()? && a["settled"] != true)
        .then(|| &a["battles"][terr])
        .filter(|v| v.is_object())
}

fn structure(
    state: &AppState,
    terr: &str,
    kind: &str,
    key: &str,
    mob: &str,
    x: f64,
    y: f64,
    prev: &Value,
) -> Result<Value> {
    ensure!(
        x.is_finite() && y.is_finite(),
        "Vị trí công trình không hợp lệ."
    );
    let def = state
        .monsters_catalog
        .get(mob)
        .ok_or_else(|| anyhow!("Thiếu dữ liệu công trình {mob}."))?;
    let hp = def["hp"]
        .as_i64()
        .filter(|n| *n > 0)
        .ok_or_else(|| anyhow!("Sinh lực công trình không hợp lệ."))?;
    Ok(
        json!({"id":format!("siege:{terr}:{kind}:{key}"),"kind":kind,"key":key,"mob":mob,"x":x,"y":y,"owner":owner(prev),"hp":hp,"maxHp":hp,"damage":{},"openUntil":0,"attackAt":0}),
    )
}
fn make_battle(state: &AppState, b: &Value, terr: &str) -> Result<Value> {
    let map = territory_map(terr).ok_or_else(|| anyhow!("Địa mạch không hợp lệ."))?;
    let cfg = &state
        .maps
        .get(map)
        .ok_or_else(|| anyhow!("Thiếu bản đồ địa mạch."))?["siege"];
    let prev = b["owners"][terr].clone();
    let mut structs = Vec::new();
    for v in cfg["gates"].as_array().into_iter().flatten() {
        let key = v["key"]
            .as_str()
            .ok_or_else(|| anyhow!("Thiếu mã trận môn."))?;
        structs.push(structure(
            state,
            terr,
            "gate",
            key,
            "siegeGate",
            v["x"].as_f64().unwrap_or(f64::NAN),
            v["y"].as_f64().unwrap_or(f64::NAN),
            &prev,
        )?);
    }
    for v in cfg["pillars"].as_array().into_iter().flatten() {
        let key = v["id"]
            .as_str()
            .ok_or_else(|| anyhow!("Thiếu mã trận nhãn."))?;
        let mob = match key {
            "thien" => "siegeThien",
            "dia" => "siegeDia",
            "nhan" => "siegeNhan",
            _ => bail!("Trận nhãn không hợp lệ."),
        };
        structs.push(structure(
            state,
            terr,
            "pillar",
            key,
            mob,
            v["x"].as_f64().unwrap_or(f64::NAN),
            v["y"].as_f64().unwrap_or(f64::NAN),
            &prev,
        )?);
    }
    for (i, v) in cfg["towers"].as_array().into_iter().flatten().enumerate() {
        structs.push(structure(
            state,
            terr,
            "tower",
            &i.to_string(),
            "siegeTower",
            v["x"].as_f64().unwrap_or(f64::NAN),
            v["y"].as_f64().unwrap_or(f64::NAN),
            &prev,
        )?);
    }
    for (i, v) in cfg["guards"].as_array().into_iter().flatten().enumerate() {
        structs.push(structure(
            state,
            terr,
            "guard",
            &i.to_string(),
            "siegeGuard",
            v[0].as_f64().unwrap_or(f64::NAN),
            v[1].as_f64().unwrap_or(f64::NAN),
            &prev,
        )?);
    }
    ensure!(
        structs.iter().any(|s| s["kind"] == "pillar"),
        "Địa mạch chưa có trận nhãn."
    );
    Ok(
        json!({"terr":terr,"prev":prev,"attackers":b["attackers"][terr].as_array().cloned().unwrap_or_default(),"structs":structs,"gateBlocks":cfg["gates"],"dmg":{},"members":{},"sallyAt":0}),
    )
}

fn candidates(battle: &Value) -> Vec<String> {
    let mut counts = HashMap::<String, i64>::new();
    let mut thien = None;
    for p in battle["structs"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|p| p["kind"] == "pillar")
    {
        if let Some(g) = gid(&p["owner"]) {
            *counts.entry(g.to_owned()).or_default() += 1;
            if p["key"] == "thien" {
                thien = Some(g.to_owned());
            }
        }
    }
    let mut ids = counts.keys().cloned().collect::<Vec<_>>();
    ids.sort_by(|a, b| {
        counts[b]
            .cmp(&counts[a])
            .then_with(|| {
                (thien.as_deref() == Some(b.as_str())).cmp(&(thien.as_deref() == Some(a.as_str())))
            })
            .then_with(|| same_owner(&battle["prev"], b).cmp(&same_owner(&battle["prev"], a)))
            .then_with(|| {
                battle["dmg"][b]
                    .as_i64()
                    .unwrap_or(0)
                    .cmp(&battle["dmg"][a].as_i64().unwrap_or(0))
            })
            .then_with(|| a.cmp(b))
    });
    ids
}
fn resolve_owners(old: &Value, battles: &Value) -> Value {
    let mut owners = json!({});
    let mut n = HashMap::<String, usize>::new();
    let old_top = battles["toLong"].get("prev").unwrap_or(&old["toLong"]);
    for terr in HIGH_FIRST {
        let order = if battles[terr].is_object() {
            candidates(&battles[terr])
        } else {
            gid(&old[terr])
                .map(|s| vec![s.to_owned()])
                .unwrap_or_default()
        };
        for id in order {
            let cap = if same_owner(&owners["toLong"], &id) && same_owner(old_top, &id) {
                2
            } else {
                1
            };
            if n.get(&id).copied().unwrap_or(0) < cap {
                owners[terr] = json!(id);
                *n.entry(id).or_default() += 1;
                break;
            }
        }
    }
    owners
}

fn player_ranks(battle: &Value, g: &str) -> Vec<(u64, i64)> {
    let mut rows = battle["members"]
        .as_object()
        .into_iter()
        .flat_map(|m| m.iter())
        .filter_map(|(aid, p)| {
            (p["gid"] == g)
                .then(|| Some((aid.parse::<u64>().ok()?, p["pts"].as_i64().unwrap_or(0))))
                .flatten()
        })
        .collect::<Vec<_>>();
    rows.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
    rows
}
fn rank_for(battle: &Value, g: &str, aid: u64) -> usize {
    player_ranks(battle, g)
        .iter()
        .position(|(a, _)| *a == aid)
        .map_or(0, |i| i + 1)
}
fn rank_multiplier(rank: usize) -> f64 {
    if rank == 1 {
        1.5
    } else if (2..=3).contains(&rank) {
        1.35
    } else if (4..=10).contains(&rank) {
        1.2
    } else {
        1.
    }
}

fn round_affiliation<'a>(round: &'a Value, aid: &str) -> Option<&'a str> {
    gid(&round["members"][aid]["gid"]).or_else(|| {
        TERRS
            .iter()
            .filter_map(|terr| {
                let p = &round["battles"][*terr]["members"][aid];
                Some((p["joined"].as_i64().unwrap_or(i64::MAX), gid(&p["gid"])?))
            })
            .min_by_key(|(joined, _)| *joined)
            .map(|(_, g)| g)
    })
}

/// A character has one affiliation, score, rank and reward for the entire
/// round, even when moving between their defense and their declared target.
fn round_members(round: &Value) -> Value {
    let mut members = json!({});
    for terr in TERRS {
        for (aid, p) in round["battles"][terr]["members"]
            .as_object()
            .into_iter()
            .flat_map(|m| m.iter())
        {
            if round_affiliation(round, aid) != gid(&p["gid"]) || gid(&p["gid"]).is_none() {
                continue;
            }
            if !members[aid].is_object() {
                members[aid] = json!({"aid":p["aid"],"gid":p["gid"],"name":p["name"],"pts":0,"presentMs":0,"kills":0,"deaths":0});
            }
            for key in ["pts", "presentMs", "kills", "deaths"] {
                add(&mut members[aid], key, p[key].as_i64().unwrap_or(0).max(0));
            }
        }
    }
    members
}

fn round_kit(round: &Value, aid: &str, id: &str) -> Value {
    let saved = &round["members"][aid]["kit"][id];
    if saved.is_object() {
        return saved.clone();
    }
    // Preserve limits for persisted rounds created before the shared ledger.
    let mut used = 0u64;
    let mut ready_at = 0;
    for terr in TERRS {
        let p = &round["battles"][terr]["members"][aid];
        if gid(&p["gid"]) != round_affiliation(round, aid) {
            continue;
        }
        used = used.saturating_add(p["kit"][id]["used"].as_u64().unwrap_or(0));
        ready_at = ready_at.max(p["kit"][id]["readyAt"].as_i64().unwrap_or(0));
    }
    json!({"used":used,"readyAt":ready_at})
}

/// Exact base siege `activityDrops.gl/xl` rows. Verified against every public
/// level 0..250 and all five elements: m=1, no wildcard or bound split.
/// 900 abstract kills occurs 3/7 times per day; source daily rates are .2
/// Thần Tướng Hồn from36 and .07 of each gem from50. Rounding is stochastic
/// per item, including integral expectations consuming one RNG draw.
pub(crate) fn siege_drops<F: FnMut() -> f64>(level: i64, kills: i64, random: F) -> Vec<Value> {
    super::activity_rewards::items("siege", level, kills.max(0) as f64, None, random)
        .expect("known siege reward contract")
}
fn seeded_drops(
    state: &AppState,
    level: i64,
    kills: f64,
    round: &Value,
    aid: u64,
) -> Result<Vec<Value>> {
    // One persisted random battle salt makes save retries deterministic while
    // preventing a client from supplying or rerolling its reward seed.
    let salt = round["salt"].as_str().unwrap_or("legacy-siege");
    let mut seed = 0xcbf29ce484222325u64;
    for byte in salt.bytes().chain(aid.to_le_bytes()) {
        seed = (seed ^ byte as u64).wrapping_mul(0x100000001b3);
    }
    super::activity_rewards::items_at(
        state,
        "siege",
        level,
        kills,
        None,
        round["end"].as_i64().unwrap_or(0),
        || {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            (seed >> 11) as f64 / ((1u64 << 53) as f64)
        },
    )
}
fn mail_reward(ch: &mut Value, id: &str, items: &[Value], now: i64) -> Result<()> {
    ensure!(
        ch["mail"].is_null() || ch["mail"].is_array(),
        "Hộp thư không hợp lệ."
    );
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    let mail = ch["mail"].as_array_mut().unwrap();
    if !mail.iter().any(|m| m["id"] == id) {
        mail.push(json!({"id":id,"from":"Tranh Đoạt Địa Mạch","subject":"Kết quả Tranh Đoạt Địa Mạch","body":"Công huân và vật phẩm tham chiến đã được kết toán.","at":now,"expires":now.saturating_add(30*DAY),"claimed":false,"read":false,"items":items}));
    }
    Ok(())
}

fn settle(state: &AppState, db: &mut PersistentDb, b: &mut Value, now: i64) -> Result<()> {
    let mut round = b["active"].clone();
    if !round.is_object()
        || round["settled"] == true
        || now < round["end"].as_i64().unwrap_or(i64::MAX)
    {
        return Ok(());
    }
    let owners = resolve_owners(&round["owners"], &round["battles"]);
    let mut results = Vec::new();
    let mut lost = json!({});
    let members = round_members(&round);
    let ranking = json!({"members":members});
    let mut totals = HashMap::<String, i64>::new();
    for terr in TERRS {
        let prev = &round["owners"][terr];
        let winner = &owners[terr];
        if let Some(old) =
            gid(prev).filter(|old| gid(winner).is_some() && gid(winner) != Some(*old))
        {
            if !lost[old].is_array() {
                lost[old] = json!([]);
            }
            lost[old].as_array_mut().unwrap().push(json!(terr));
        }
        results.push(json!({"terr":terr,"changed":prev!=winner,"winner":guild_view(db,winner),"prev":guild_view(db,prev)}));
    }
    for p in members.as_object().into_iter().flat_map(|m| m.values()) {
        if let Some(g) = gid(&p["gid"]) {
            *totals.entry(g.to_owned()).or_default() += p["pts"].as_i64().unwrap_or(0);
        }
    }
    let mut guilds = totals.into_iter().collect::<Vec<_>>();
    guilds.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
    let mut guild_report = Vec::new();
    let mut mine = json!({});
    for (i, (id, pts)) in guilds.iter().enumerate() {
        let held = HIGH_FIRST
            .iter()
            .find(|t| same_owner(&owners[**t], id))
            .and_then(|t| tier(t));
        let eyes = round["battles"]
            .as_object()
            .into_iter()
            .flat_map(|b| b.values())
            .flat_map(|b| b["structs"].as_array().into_iter().flatten())
            .filter(|s| s["kind"] == "pillar" && same_owner(&s["owner"], id))
            .count();
        let gates = round["battles"]
            .as_object()
            .into_iter()
            .flat_map(|b| b.values())
            .flat_map(|b| b["structs"].as_array().into_iter().flatten())
            .filter(|s| {
                s["kind"] == "gate"
                    && s["hp"] == 0
                    && s["destroyedBy"].as_str() == Some(id.as_str())
            })
            .count()
            .min(2);
        let mut parts = Vec::new();
        if let Some(t) = held {
            parts.push(json!({"k":"held","n":([1,2,4][t])}));
        }
        if eyes > 0 {
            parts.push(json!({"k":"eyes","n":eyes}));
        }
        if gates > 0 {
            parts.push(json!({"k":"gates","n":gates}));
        }
        if i < 3 {
            parts.push(json!({"k":"rank","n":([2,1,1][i])}));
        }
        let lots = parts
            .iter()
            .filter_map(|p| p["n"].as_u64())
            .sum::<u64>()
            .min(8);
        let mut public = guild_view(db, &json!(id));
        public["pts"] = json!(pts);
        public["lots"] = json!(lots);
        public["parts"] = json!(parts);
        guild_report.push(public);
        if let Some(g) = db.guilds.iter_mut().find(|g| g["id"] == *id) {
            let win = held.is_some();
            add(
                g,
                "exp",
                if win {
                    [1500, 3000, 5000][held.unwrap()]
                } else {
                    400
                },
            );
            // Preserve the public settlement ledger alongside actual lots.
            object(&mut g["siegeLots"]);
            g["siegeLots"][round["id"].to_string()] = json!(lots);
            g["level"] = json!(guild_level(g));
        }
        let participants = members
            .as_object()
            .into_iter()
            .flat_map(|m| m.iter())
            .filter(|(_, p)| {
                p["gid"] == *id
                    && (p["pts"].as_i64().unwrap_or(0) >= 10
                        || p["presentMs"].as_i64().unwrap_or(0) >= 180_000)
            })
            .filter_map(|(aid, _)| aid.parse::<u64>().ok())
            .collect::<Vec<_>>();
        let lot_ids = crate::systems::guild_auction::create_from_event_in_db(
            state,
            db,
            &format!("siege:{}", round["id"]),
            "siege",
            id,
            &participants,
            lots as usize,
            round["id"].as_i64().unwrap_or(now),
            now,
        )?;
        if let Some(g) = db.guilds.iter_mut().find(|g| g["id"] == *id) {
            object(&mut g["siegeLotIds"]);
            g["siegeLotIds"][round["id"].to_string()] = json!(lot_ids);
        }
    }
    for (aid, p) in members.as_object().into_iter().flat_map(|m| m.iter()) {
        let Some(aid) = aid.parse::<u64>().ok() else {
            continue;
        };
        let Some(g) = gid(&p["gid"]) else {
            continue;
        };
        let rank = rank_for(&ranking, g, aid);
        let held = HIGH_FIRST
            .iter()
            .find(|terr| same_owner(&owners[**terr], g))
            .copied();
        let won = held.is_some();
        let qualified =
            p["pts"].as_i64().unwrap_or(0) >= 10 || p["presentMs"].as_i64().unwrap_or(0) >= 180_000;
        let kills = (if won { 900. } else { 650. })
            * (if won {
                [1., 1.2, 1.5][tier(held.unwrap()).unwrap()]
            } else {
                1.
            })
            * rank_multiplier(rank);
        let contribution = if (1..=3).contains(&rank) {
            150
        } else if (4..=10).contains(&rank) {
            100
        } else {
            60
        };
        mine[aid.to_string()] =
            json!({"pts":p["pts"],"rank":rank,"won":won,"qualified":qualified,"kills":kills});
        if qualified {
            if let Some(guild) = db.guilds.iter_mut().find(|v| v["id"] == g) {
                if let Some(member) = guild["members"]
                    .as_array_mut()
                    .and_then(|m| m.iter_mut().find(|m| m["aid"] == aid))
                {
                    add(member, "contribution", contribution);
                    add(member, "total", contribution);
                }
            }
            if let Some(ch) = db.characters.get_mut(&aid) {
                let items = seeded_drops(state, character_level(ch), kills, &round, aid)?;
                for item in &items {
                    ensure!(
                        state
                            .items_catalog
                            .contains_key(item["id"].as_str().unwrap()),
                        "Thiếu vật phẩm thưởng công thành."
                    );
                }
                let mail_id = format!("siege:{}:{aid}", round["id"].as_i64().unwrap());
                mail_reward(ch, &mail_id, &items, round["end"].as_i64().unwrap_or(now))?;
                object(&mut ch["siegeRewards"]);
                ch["siegeRewards"][round["id"].to_string()] = json!({"battleId":round["id"],"terr":held,"kills":kills,"won":won,"rank":rank,"at":round["end"],"items":items,"mail":mail_id,"delivered":true});
                crate::systems::liveops::record_progress(
                    state,
                    ch,
                    "siege",
                    1,
                    round["end"].as_i64().unwrap_or(now),
                );
            }
        }
    }
    round["settled"] = json!(true);
    round["results"] = json!(results);
    round["guilds"] = json!(guild_report);
    round["mine"] = mine;
    b["owners"] = owners;
    b["lost"] = lost;
    b["attackers"] = json!({});
    b["last"] = round;
    b["active"] = Value::Null;
    Ok(())
}

fn production_day(now: i64) -> Option<i64> {
    let local = now + OFFSET;
    (local.rem_euclid(DAY) >= PRODUCTION_TIME).then_some(local.div_euclid(DAY))
}

/// The daily ownership benefit is an actual server-owned auction event. Its
/// roster is the canonical guild membership at production, and the auction
/// producer independently enforces the source's 24-hour membership tenure.
fn produce(state: &AppState, db: &mut PersistentDb, b: &mut Value, now: i64) -> Result<()> {
    let Some(day) = production_day(now) else {
        return Ok(());
    };
    if b["productionDay"]
        .as_i64()
        .is_some_and(|saved| saved >= day)
    {
        return Ok(());
    }
    let at = day * DAY - OFFSET + PRODUCTION_TIME;
    let mut counts = HashMap::<String, usize>::new();
    for terr in ["thanhKhau", "xichHa", "toLong"] {
        if let Some(id) = gid(&b["owners"][terr]) {
            *counts.entry(id.to_owned()).or_default() += if terr == "toLong" { 3 } else { 1 };
        }
    }
    let mut grants = counts.into_iter().collect::<Vec<_>>();
    grants.sort_by(|a, b| a.0.cmp(&b.0));
    let mut receipt = json!({});
    for (id, count) in grants {
        let members = db
            .guilds
            .iter()
            .find(|g| g["id"] == id)
            .and_then(|g| g["members"].as_array())
            .into_iter()
            .flatten()
            .filter_map(|m| m["aid"].as_u64())
            .filter(|aid| db.characters.get(aid).is_some_and(|ch| ch["guild"] == id))
            .collect::<Vec<_>>();
        let ids = crate::systems::guild_auction::create_from_event_in_db(
            state,
            db,
            &format!("siege-production:{day}"),
            "siege",
            &id,
            &members,
            count,
            at,
            now,
        )?;
        receipt[&id] = json!({"lots":count,"ids":ids,"at":at});
    }
    object(&mut b["production"]);
    b["production"][day.to_string()] = receipt;
    b["productionDay"] = json!(day);
    Ok(())
}

/// Cheap gate for the shared auction timer, including rounds whose last
/// participant disconnected before settlement. No client window is needed.
pub(crate) fn due(db: &PersistentDb, now: i64) -> bool {
    let Some(b) = db.liveops_state.get(BOARD) else {
        return false;
    };
    b["active"]["end"].as_i64().is_some_and(|end| end <= now)
        || production_day(now)
            .is_some_and(|day| b["productionDay"].as_i64().is_none_or(|saved| saved < day))
        || (schedule(now).phase != "idle"
            && b["active"]["id"].as_i64() != Some(schedule(now).start)
            && b["attackers"].as_object().is_some_and(|all| {
                all.values()
                    .any(|v| v.as_array().is_some_and(|a| !a.is_empty()))
            }))
}

pub(crate) fn advance_due(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<()> {
    advance(state, db, now)
}

fn advance(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<()> {
    let mut b = board(db);
    // When waking up after a round ended, issue any same-day production to
    // the old owners before transferring ownership, then advance today's due.
    let cutoff = b["active"]["end"]
        .as_i64()
        .map_or(now, |end| now.min(end.saturating_sub(1)));
    produce(state, db, &mut b, cutoff)?;
    settle(state, db, &mut b, now)?;
    produce(state, db, &mut b, now)?;
    let s = schedule(now);
    if s.phase != "idle" && locked_until(&b) <= now && b["active"]["id"].as_i64() != Some(s.start) {
        let mut battles = json!({});
        for terr in TERRS {
            if b["attackers"][terr]
                .as_array()
                .is_some_and(|a| !a.is_empty())
            {
                battles[terr] = make_battle(state, &b, terr)?;
            }
        }
        b["active"] = json!({"id":s.start,"end":s.end,"salt":uuid::Uuid::new_v4().to_string(),"owners":b["owners"],"attackers":b["attackers"],"battles":battles,"settled":false});
    }
    db.liveops_state.insert(BOARD.to_owned(), b);
    Ok(())
}

fn side(battle: &Value, g: &str) -> Option<&'static str> {
    if same_owner(&battle["prev"], g)
        && battle["attackers"]
            .as_array()
            .is_some_and(|a| !a.is_empty())
    {
        Some("def")
    } else if battle["attackers"]
        .as_array()
        .is_some_and(|a| a.iter().any(|v| v == g))
    {
        Some("atk")
    } else {
        None
    }
}
pub(crate) fn participant(db: &PersistentDb, ch: &Value, terr: &str, now: i64) -> Option<Value> {
    let aid = ch["id"]
        .as_str()
        .and_then(|id| id.strip_prefix("r-"))
        .and_then(|id| id.parse::<u64>().ok())
        .filter(|aid| {
            db.characters
                .get(aid)
                .is_some_and(|canonical| canonical == ch)
        })
        .or_else(|| {
            db.characters
                .iter()
                .find_map(|(aid, c)| std::ptr::eq(c, ch).then_some(*aid))
        })?;
    let (g, _) = guild(db, aid).ok()?;
    let g = gid(&g["id"])?;
    let b = db.liveops_state.get(BOARD)?;
    let active = &b["active"];
    let saved = &ch["svSiege"];
    if now < active["id"].as_i64()? - ANNOUNCE
        || now >= active["end"].as_i64()?
        || active["settled"] == true
        || saved["terr"] != terr
        || saved["gid"] != g
        || saved["battleId"] != active["id"]
    {
        return None;
    }
    let battle = &active["battles"][terr];
    let expected = side(battle, g)?;
    if saved["side"] != expected
        || battle["members"][aid.to_string()]["gid"] != g
        || round_affiliation(active, &aid.to_string()) != Some(g)
    {
        return None;
    }
    Some(saved.clone())
}
pub(crate) fn valid_instance(
    _state: &AppState,
    db: &PersistentDb,
    ch: &Value,
    map: &str,
    instance: &str,
    now: i64,
) -> bool {
    territory_map(instance) == Some(map)
        && ch["map"] == map
        && ch["instance"] == instance
        && participant(db, ch, instance, now).is_some()
}
fn terr_for(room: &MapRoom) -> Option<&'static str> {
    TERRS.into_iter().find(|t| {
        territory_map(t) == Some(room.map_id.as_str())
            && room.room_id == format!("room_{}_{}_1", room.map_id, t)
            && room.line == 1
    })
}
fn member_live<'a>(
    db: &'a PersistentDb,
    room: &MapRoom,
    aid: u64,
    now: i64,
) -> Option<(&'a Value, Value)> {
    let terr = terr_for(room)?;
    let ch = db.characters.get(&aid)?;
    let p = participant(db, ch, terr, now)?;
    (ch["map"] == room.map_id && ch["instance"] == terr).then_some((ch, p))
}

pub(crate) fn hold(db: &PersistentDb) -> Value {
    let b = board(db);
    let mut tags = Vec::new();
    for g in &db.guilds {
        let holds = HIGH_FIRST
            .iter()
            .filter(|t| same_owner(&b["owners"][**t], g["id"].as_str().unwrap_or("")))
            .copied()
            .collect::<Vec<_>>();
        if let Some(terr) = holds.first() {
            tags.push(json!({"guild":g["name"],"terr":terr,"tier":tier(terr),"name":match tier(terr).unwrap(){2=>"Tổ Long",1=>"Linh Mạch",_=>"Linh Tuyền"}}));
        }
    }
    let top = guild_view(db, &b["owners"]["toLong"]);
    json!({"lord":top["leader"],"tags":tags})
}
fn item_count(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|v| v["id"] == id && v["locked"] != true)
        .map(|v| v["qty"].as_i64().unwrap_or(1).max(0))
        .sum()
}
fn kit_spec(id: &str) -> Option<(&'static str, u64, i64)> {
    match id {
        "phaTranLoi" => Some(("atk", 3, 20_000)),
        "hoMachPhu" => Some(("def", 3, 20_000)),
        "chienKy" => Some(("both", 2, 60_000)),
        _ => None,
    }
}
fn room_view(db: &PersistentDb, aid: u64, terr: &str, now: i64) -> Option<Value> {
    let ch = db.characters.get(&aid)?;
    let part = participant(db, ch, terr, now)?;
    let b = board(db);
    let battle = &b["active"]["battles"][terr];
    let g = part["gid"].as_str()?;
    let members = round_members(&b["active"]);
    let ranking = json!({"members":members});
    let me = &members[aid.to_string()];
    let mut kit = json!({});
    for id in ["phaTranLoi", "hoMachPhu", "chienKy"] {
        let (s, cap, _) = kit_spec(id).unwrap();
        if s == "both" || part["side"] == s {
            let saved = round_kit(&b["active"], &aid.to_string(), id);
            kit[id] = json!({"have":item_count(ch,id),"left":cap.saturating_sub(saved["used"].as_u64().unwrap_or(0)),"readyAt":saved["readyAt"].as_i64().unwrap_or(0)});
        }
    }
    let mut ids = HashSet::new();
    if let Some(g) = gid(&battle["prev"]) {
        ids.insert(g.to_owned());
    }
    for id in battle["attackers"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_str)
    {
        ids.insert(id.to_owned());
    }
    let mut guilds = ids
        .into_iter()
        .map(|id| {
            let mut v = guild_view(db, &json!(id));
            v["pillars"] = json!(battle["structs"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|s| s["kind"] == "pillar" && s["owner"] == id)
                .count());
            v
        })
        .collect::<Vec<_>>();
    guilds.sort_by(|a, b| a["gid"].as_str().cmp(&b["gid"].as_str()));
    let structs=battle["structs"].as_array().into_iter().flatten().filter(|s|s["kind"]!="guard").map(|s|json!({"id":s["id"],"kind":s["kind"],"key":s["key"],"owner":s["owner"],"hp":s["hp"].as_f64().unwrap_or(0.)/s["maxHp"].as_f64().unwrap_or(1.).max(1.),"open":s["openUntil"].as_i64().unwrap_or(0)>now})).collect::<Vec<_>>();
    let mut out = json!({"terr":terr,"defending":part["side"]=="def","structs":structs,"guilds":guilds,"me":{"pts":me["pts"],"rank":rank_for(&ranking,g,aid),"kills":me["kills"],"deaths":me["deaths"]},"kit":kit});
    if part["side"] == "def" && guild(db, aid).ok().is_some_and(|(_, m)| m["rank"] == 0) {
        out["sallyAt"] = json!(battle["sallyAt"].as_i64().unwrap_or(0));
    }
    Some(out)
}
pub(crate) fn info(db: &PersistentDb, aid: u64, now: i64) -> Value {
    let b = board(db);
    let s = schedule(now);
    let lock = locked_until(&b);
    let active = &b["active"];
    let owners = if active.is_object() {
        &active["owners"]
    } else {
        &b["owners"]
    };
    let attackers = if active.is_object() {
        &active["attackers"]
    } else {
        &b["attackers"]
    };
    let terrs=TERRS.iter().map(|t|json!({"id":t,"owner":guild_view(db,&owners[*t]),"attackers":attackers[*t].as_array().into_iter().flatten().map(|g|guild_view(db,g)).filter(|g|!g.is_null()).collect::<Vec<_>>(),"live":s.phase=="live"&&active["battles"][*t].is_object()})).collect::<Vec<_>>();
    let mine=guild(db,aid).ok().map(|(g,m)| {let id=g["id"].as_str().unwrap_or("");json!({"gid":id,"level":guild_level(g),"rank":m["rank"],"target":TERRS.iter().find(|t|attackers[**t].as_array().is_some_and(|a|a.iter().any(|v|v==id))),"holds":HIGH_FIRST.iter().find(|t|owners[**t]==id),"lost":b["lost"][id].as_array().cloned().unwrap_or_default()})});
    let mut last = b["last"].clone();
    if last.is_object() {
        last = json!({"id":last["id"],"results":last["results"],"guilds":last["guilds"],"mine":last["mine"][aid.to_string()]});
    }
    let mut out = json!({"phase":if lock>now {"idle"} else {s.phase},"startsAt":s.start,"endsAt":s.end,"terrs":terrs,"mine":mine,"last":last});
    if lock > now {
        out["lockedUntil"] = json!(lock);
    }
    if let Some(ch) = db.characters.get(&aid) {
        if let Some(terr) = ch["svSiege"]["terr"].as_str() {
            if let Some(v) = room_view(db, aid, terr, now) {
                out["room"] = v;
            }
        }
    }
    out
}

fn declare(db: &mut PersistentDb, aid: u64, target: Option<&str>, now: i64) -> Result<()> {
    let (g, m) = guild(db, aid)?;
    let id = g["id"].as_str().unwrap().to_owned();
    let rank = m["rank"].as_i64().unwrap_or(99);
    let level = guild_level(g);
    ensure!(
        rank <= 1,
        "Chỉ Tông chủ hoặc Phó tông chủ được tuyên chiến."
    );
    let mut b = board(db);
    ensure!(
        schedule(now).phase == "idle" && locked_until(&b) <= now,
        "Đã khóa sổ tuyên chiến."
    );
    if let Some(t) = target {
        let t_level = tier(t).ok_or_else(|| anyhow!("Địa mạch không hợp lệ."))?;
        ensure!(level >= 3, "Tông môn phải đạt cấp 3.");
        ensure!(b["owners"][t] != id, "Tông môn đang giữ địa mạch này.");
        let held = HIGH_FIRST.iter().find(|t| b["owners"][**t] == id).copied();
        let top_double = gid(&b["owners"]["toLong"]).is_some_and(|top| {
            ["thanhKhau", "xichHa"]
                .iter()
                .any(|t| b["owners"][*t] == top)
        });
        if held == Some("toLong") {
            ensure!(
                !TERRS
                    .iter()
                    .any(|t| *t != "toLong" && b["owners"][*t] == id),
                "Tông môn đã giữ đủ địa mạch."
            );
        } else {
            ensure!(
                t_level == held.and_then(tier).map_or(0, |n| n + 1)
                    || (t == "toLong" && held.is_some() && top_double),
                "Phải tranh đoạt địa mạch theo từng bậc."
            );
        }
        ensure!(
            !b["lost"][&id]
                .as_array()
                .is_some_and(|a| a.iter().any(|v| v == t)),
            "Chưa thể đánh lại địa mạch vừa mất."
        );
        let attackers = b["attackers"][t].as_array().cloned().unwrap_or_default();
        ensure!(
            attackers.iter().any(|v| v == &id) || attackers.len() < 3,
            "Địa mạch đã đủ ba tông môn tuyên chiến."
        );
    }
    object(&mut b["attackers"]);
    for terr in TERRS {
        let mut v = b["attackers"][terr].as_array().cloned().unwrap_or_default();
        v.retain(|v| v != &id);
        if target == Some(terr) {
            v.push(json!(id));
        }
        b["attackers"][terr] = json!(v);
    }
    db.liveops_state.insert(BOARD.to_owned(), b);
    Ok(())
}
fn join(state: &AppState, db: &mut PersistentDb, aid: u64, terr: &str, now: i64) -> Result<Value> {
    let map = territory_map(terr).ok_or_else(|| anyhow!("Địa mạch không hợp lệ."))?;
    let (g, _) = guild(db, aid)?;
    let id = g["id"].as_str().unwrap().to_owned();
    let ch = &db.characters[&aid];
    ensure!(character_level(ch) >= 20, "Cần đạt cấp 20 để tham chiến.");
    let mut b = board(db);
    let a = &b["active"];
    ensure!(
        a.is_object()
            && now >= a["id"].as_i64().unwrap_or(i64::MAX) - ANNOUNCE
            && now < a["end"].as_i64().unwrap_or(0),
        "Chưa đến giờ công thành."
    );
    let battle = &a["battles"][terr];
    let side =
        side(battle, &id).ok_or_else(|| anyhow!("Tông môn không tham chiến tại địa mạch này."))?;
    let saved = &ch["svSiege"];
    ensure!(
        round_affiliation(a, &aid.to_string()).is_none_or(|g| g == id),
        "Không thể đổi tông môn trong cùng trận công thành."
    );
    let pos = if side == "def" {
        state.maps[map]["siege"]["keep"].clone()
    } else {
        let camp = battle["attackers"]
            .as_array()
            .unwrap()
            .iter()
            .position(|g| g == &id)
            .unwrap();
        state.maps[map]["siege"]["camps"][camp].clone()
    };
    let (x, y) = (
        pos[0].as_f64().filter(|n| n.is_finite()),
        pos[1].as_f64().filter(|n| n.is_finite()),
    );
    ensure!(x.is_some() && y.is_some(), "Thiếu vị trí xuất quân.");
    let battle_id = a["id"].clone();
    let return_to = if is_map(ch["map"].as_str().unwrap_or("")) {
        saved["return"].clone()
    } else {
        json!({"map":ch["map"],"line":ch["line"],"x":ch["x"],"y":ch["y"]})
    };
    let mut kit = json!({});
    for id in ["phaTranLoi", "hoMachPhu", "chienKy"] {
        kit[id] = round_kit(a, &aid.to_string(), id);
    }
    object(&mut b["active"]["members"]);
    if !b["active"]["members"][aid.to_string()].is_object() {
        b["active"]["members"][aid.to_string()] = json!({"gid":id,"joined":now,"kit":kit});
    }
    let p = &mut b["active"]["battles"][terr]["members"];
    if !p[aid.to_string()].is_object() {
        p[aid.to_string()] = json!({"aid":aid,"gid":id,"name":ch["name"],"joined":now,"presentMs":0,"lastSeen":now,"pts":0,"kills":0,"deaths":0,"kit":{}});
    }
    p[aid.to_string()]["lastSeen"] = json!(now);
    let ch = db.characters.get_mut(&aid).unwrap();
    ch["svSiege"] = json!({"terr":terr,"gid":id,"side":side,"battleId":battle_id,"joined":now,"return":return_to});
    ch["map"] = json!(map);
    ch["instance"] = json!(terr);
    ch["line"] = json!(1);
    ch["x"] = json!(x.unwrap());
    ch["y"] = json!(y.unwrap());
    ch["targetId"] = Value::Null;
    ch["autoCombat"] = json!(false);
    db.liveops_state.insert(BOARD.to_owned(), b);
    Ok(json!({"map":map,"instance":terr,"line":1,"x":x,"y":y}))
}

/// Pure transaction API. Callers hold the authenticated live source room.
pub(crate) fn transaction(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<Value> {
    advance(state, db, now)?;
    let mut travel = None;
    match msg {
        "siegeInfo" => {}
        "siegeDeclare" => {
            let target = if data["terr"].is_null() {
                None
            } else {
                Some(
                    data["terr"]
                        .as_str()
                        .ok_or_else(|| anyhow!("Địa mạch không hợp lệ."))?,
                )
            };
            declare(db, aid, target, now)?;
        }
        "siegeJoin" => {
            travel = Some(join(
                state,
                db,
                aid,
                data["terr"]
                    .as_str()
                    .ok_or_else(|| anyhow!("Địa mạch không hợp lệ."))?,
                now,
            )?);
        }
        _ => bail!("Lệnh công thành không hợp lệ."),
    }
    let mut out = json!({"siege":info(db,aid,now),"siegeHold":hold(db)});
    if let Some(t) = travel {
        out["travel"] = t;
    }
    Ok(out)
}

pub(crate) fn leave(state: &AppState, db: &mut PersistentDb, aid: u64, _now: i64) -> Result<bool> {
    let Some(ch) = db.characters.get_mut(&aid) else {
        return Ok(false);
    };
    if !is_map(ch["map"].as_str().unwrap_or("")) {
        return Ok(false);
    }
    let r = ch["svSiege"]["return"].clone();
    let map = r["map"]
        .as_str()
        .filter(|m| {
            state
                .maps
                .get(*m)
                .is_some_and(|v| v["hidden"] != true && v["instanced"] != true)
                && !is_map(m)
        })
        .unwrap_or("lacPhong");
    let cfg = &state.maps[map];
    let x = r["x"]
        .as_f64()
        .filter(|n| n.is_finite() && *n >= 0. && *n < cfg["w"].as_f64().unwrap_or(0.))
        .or_else(|| cfg["spawn"][0].as_f64())
        .unwrap_or(32.5);
    let y = r["y"]
        .as_f64()
        .filter(|n| n.is_finite() && *n >= 0. && *n < cfg["h"].as_f64().unwrap_or(0.))
        .or_else(|| cfg["spawn"][1].as_f64())
        .unwrap_or(23.5);
    ch["map"] = json!(map);
    ch["instance"] = json!("");
    ch["line"] = json!(r["line"]
        .as_u64()
        .filter(|n| *n >= 1 && *n <= 100)
        .unwrap_or(1));
    ch["x"] = json!(x);
    ch["y"] = json!(y);
    ch["svSiege"] = Value::Null;
    ch["targetId"] = Value::Null;
    ch["autoCombat"] = json!(false);
    Ok(true)
}

fn monster(state: &AppState, s: &Value) -> Result<MonsterInstance> {
    let kind = s["mob"]
        .as_str()
        .ok_or_else(|| anyhow!("Thiếu loại công trình."))?;
    let d = &state.monsters_catalog[kind];
    let x = s["x"].as_f64().unwrap();
    let y = s["y"].as_f64().unwrap();
    Ok(MonsterInstance {
        id: s["id"].as_str().unwrap().into(),
        kind: kind.into(),
        element: d["element"].as_str().unwrap_or("kim").into(),
        behavior: "passive".into(),
        is_boss: false,
        is_world_boss: false,
        is_elite: false,
        x,
        y,
        spawn_x: x,
        spawn_y: y,
        spawn_w: 0.,
        spawn_h: 0.,
        patrol_x: x,
        patrol_y: y,
        next_patrol_at: i64::MAX,
        hp: s["hp"].as_i64().unwrap_or(0),
        max_hp: s["maxHp"].as_i64().unwrap_or(1),
        atk: 0,
        def: d["def"].as_i64().unwrap_or(0),
        speed: 0.,
        range: 0.5,
        aggro_range: 0.,
        attack_ms: i64::MAX,
        respawn_ms: i64::MAX,
        tu_vi: 0,
        linh_thach: (0, 0),
        drops: Vec::new(),
        gear_drop: None,
        loot_drop: None,
        abilities: Vec::new(),
        boss_phases: Vec::new(),
        triggered_phases: Vec::new(),
        ability_cooldowns: HashMap::new(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: false,
        action: if s["hp"].as_i64().unwrap_or(0) > 0 {
            "idle"
        } else {
            "dead"
        }
        .into(),
        target_session: None,
        last_attack_at: 0,
        respawn_at: if s["hp"].as_i64().unwrap_or(0) > 0 {
            0
        } else {
            i64::MAX
        },
        last_killer: String::new(),
        effects: HashMap::new(),
    })
}
pub(crate) fn sync_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    terr: &str,
    now: i64,
) -> Result<()> {
    ensure!(terr_for(room) == Some(terr), "Phòng địa mạch không hợp lệ.");
    advance(state, db, now)?;
    let b = board(db);
    let battle = &b["active"]["battles"][terr];
    if !battle.is_object() {
        room.monsters.clear();
        return Ok(());
    }
    let structs = battle["structs"]
        .as_array()
        .ok_or_else(|| anyhow!("Thiếu công trình địa mạch."))?;
    let ids = structs
        .iter()
        .filter_map(|s| s["id"].as_str())
        .collect::<HashSet<_>>();
    room.monsters.retain(|id, _| ids.contains(id.as_str()));
    for s in structs {
        let id = s["id"].as_str().unwrap();
        if let Some(m) = room.monsters.get_mut(id) {
            m.hp = s["hp"].as_i64().unwrap_or(0);
            m.max_hp = s["maxHp"].as_i64().unwrap_or(1);
            m.respawn_at = if m.hp > 0 { 0 } else { i64::MAX };
            m.action = if m.hp > 0 { "idle" } else { "dead" }.into();
        } else {
            room.monsters.insert(id.to_owned(), monster(state, s)?);
        }
    }
    room.zones.insert(
        "siege:round".into(),
        json!({"id":b["active"]["id"],"terr":terr}),
    );
    let cfg = &state.maps[&room.map_id]["siege"];
    let mut zones = vec![cfg["keep"].clone()];
    zones.extend(cfg["camps"].as_array().cloned().unwrap_or_default());
    room.zones.insert("siege:safe".into(), json!(zones));
    room.zones.insert(
        "siege:spawns".into(),
        json!({"keep":cfg["keep"],"camps":cfg["camps"]}),
    );
    room.zones
        .insert("siege:gates".into(), cfg["gates"].clone());
    Ok(())
}
fn live<'a>(room: &'a MapRoom, aid: u64) -> Option<&'a PlayerRoomEntity> {
    room.players
        .values()
        .find(|p| p.account_id == aid && p.hp > 0 && p.dead_at == 0 && p.action != "dead")
}
fn safe(state: &AppState, room: &MapRoom, p: &PlayerRoomEntity) -> bool {
    let c = &state.maps[&room.map_id]["siege"];
    let in_pos = |v: &Value| {
        v[0].as_f64()
            .zip(v[1].as_f64())
            .is_some_and(|(x, y)| squared(x, y, p.x, p.y) <= 3.5 * 3.5)
    };
    in_pos(&c["keep"]) || c["camps"].as_array().is_some_and(|a| a.iter().any(in_pos))
}
fn segment_hits_box(x: f64, y: f64, tx: f64, ty: f64, r: &Value) -> bool {
    let Some((left, top)) = r["x"].as_f64().zip(r["y"].as_f64()) else {
        return true;
    };
    let Some((w, h)) = r["w"].as_f64().zip(r["h"].as_f64()) else {
        return true;
    };
    let inside = |a: f64, b: f64| a >= left && a <= left + w && b >= top && b <= top + h;
    if inside(x, y) && !inside(tx, ty) {
        return false;
    }
    let (mut a, mut b) = (0f64, 1f64);
    for (p, q) in [
        (-(tx - x), x - left),
        (tx - x, left + w - x),
        (-(ty - y), y - top),
        (ty - y, top + h - y),
    ] {
        if p.abs() < 1e-12 {
            if q < 0. {
                return false;
            }
        } else {
            let z = q / p;
            if p < 0. {
                a = a.max(z);
            } else {
                b = b.min(z);
            }
            if a > b {
                return false;
            }
        }
    }
    a <= b
}
fn path_clear(
    db: &PersistentDb,
    room: &MapRoom,
    x: f64,
    y: f64,
    tx: f64,
    ty: f64,
    except: Option<&str>,
    now: i64,
) -> bool {
    if ![x, y, tx, ty].iter().all(|n| n.is_finite()) {
        return false;
    }
    let Some(terr) = terr_for(room) else {
        return false;
    };
    let Some(gates) = room.zones.get("siege:gates").and_then(Value::as_array) else {
        return false;
    };
    let b = board(db);
    let structs = &b["active"]["battles"][terr]["structs"];
    for gate in gates {
        let Some(s) = structs.as_array().and_then(|a| {
            a.iter()
                .find(|s| s["kind"] == "gate" && s["key"] == gate["key"])
        }) else {
            return false;
        };
        if s["id"].as_str() == except
            || s["hp"].as_i64().unwrap_or(0) <= 0
            || s["openUntil"].as_i64().unwrap_or(0) > now
        {
            continue;
        }
        if segment_hits_box(x, y, tx, ty, &gate["block"]) {
            return false;
        }
    }
    true
}
/// Gate geometry is enforced against the locked source position, including
/// high-speed moves spanning the complete gate rectangle.
pub(crate) fn allow_move(
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    to_x: f64,
    to_y: f64,
    now: i64,
) -> bool {
    if member_live(db, room, aid, now).is_none() {
        return false;
    }
    let Some(p) = room.players.values().find(|p| p.account_id == aid) else {
        return false;
    };
    let Some(terr) = terr_for(room) else {
        return false;
    };
    allow_move_from(db, &room.map_id, terr, aid, p.x, p.y, to_x, to_y, now)
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn allow_move_from(
    db: &PersistentDb,
    map: &str,
    instance: &str,
    aid: u64,
    from_x: f64,
    from_y: f64,
    to_x: f64,
    to_y: f64,
    now: i64,
) -> bool {
    if territory_map(instance) != Some(map)
        || ![from_x, from_y, to_x, to_y].iter().all(|n| n.is_finite())
    {
        return false;
    }
    let Some(ch) = db.characters.get(&aid) else {
        return false;
    };
    if ch["map"] != map
        || ch["instance"] != instance
        || participant(db, ch, instance, now).is_none()
    {
        return false;
    }
    let b = board(db);
    let battle = &b["active"]["battles"][instance];
    let Some(gates) = battle["gateBlocks"].as_array() else {
        return false;
    };
    for gate in gates {
        let Some(s) = battle["structs"].as_array().and_then(|a| {
            a.iter()
                .find(|s| s["kind"] == "gate" && s["key"] == gate["key"])
        }) else {
            return false;
        };
        if s["hp"].as_i64().unwrap_or(0) <= 0 || s["openUntil"].as_i64().unwrap_or(0) > now {
            continue;
        }
        if segment_hits_box(from_x, from_y, to_x, to_y, &gate["block"]) {
            return false;
        }
    }
    true
}
pub(crate) fn allow_player_damage(
    db: &PersistentDb,
    room: &MapRoom,
    attacker: u64,
    target: u64,
    now: i64,
) -> bool {
    if !is_map(&room.map_id) || schedule(now).phase != "live" || attacker == target {
        return false;
    }
    let Some((a, ap)) = member_live(db, room, attacker, now) else {
        return false;
    };
    let Some((b, bp)) = member_live(db, room, target, now) else {
        return false;
    };
    let (Some(a_live), Some(b_live)) = (live(room, attacker), live(room, target)) else {
        return false;
    };
    let state_cfg = room.zones.get("siege:safe");
    let protected = |p: &PlayerRoomEntity| {
        state_cfg.and_then(Value::as_array).is_none_or(|a| {
            a.iter().any(|v| {
                v[0].as_f64()
                    .zip(v[1].as_f64())
                    .is_some_and(|(x, y)| squared(x, y, p.x, p.y) <= 12.25)
            })
        })
    };
    ap["gid"] != bp["gid"]
        && !(gid(&a["party"]).is_some() && a["party"] == b["party"])
        && !protected(a_live)
        && !protected(b_live)
        && path_clear(db, room, a_live.x, a_live.y, b_live.x, b_live.y, None, now)
}
pub(crate) fn allow_monster_damage(
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    id: &str,
    now: i64,
) -> bool {
    if schedule(now).phase != "live" || live(room, aid).is_none() {
        return false;
    }
    let Some((_, p)) = member_live(db, room, aid, now) else {
        return false;
    };
    let b = board(db);
    let Some(battle) = active_battle(&b, p["terr"].as_str().unwrap_or(""), now) else {
        return false;
    };
    let Some(actor) = live(room, aid) else {
        return false;
    };
    battle["structs"].as_array().is_some_and(|a| {
        a.iter().any(|s| {
            s["id"] == id
                && s["hp"].as_i64().unwrap_or(0) > 0
                && s["owner"] != p["gid"]
                && (s["kind"] != "gate" || p["side"] == "atk")
                && s["x"].as_f64().zip(s["y"].as_f64()).is_some_and(|(x, y)| {
                    path_clear(db, room, actor.x, actor.y, x, y, Some(id), now)
                })
        })
    })
}
fn damage(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    aid: u64,
    id: &str,
    amount: i64,
    now: i64,
) -> Result<()> {
    ensure!(amount > 0, "Sát thương không hợp lệ.");
    let (_, p) = member_live(db, room, aid, now).ok_or_else(|| anyhow!("Không còn tham chiến."))?;
    let g = p["gid"].as_str().unwrap().to_owned();
    let terr = p["terr"].as_str().unwrap();
    let mut b = board(db);
    let battle = &mut b["active"]["battles"][terr];
    let structs = battle["structs"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Thiếu công trình."))?;
    let s = structs
        .iter_mut()
        .find(|s| s["id"] == id)
        .ok_or_else(|| anyhow!("Công trình không tồn tại."))?;
    let old = s["hp"].as_i64().unwrap_or(0);
    let applied = amount.min(old).max(0);
    ensure!(applied > 0, "Công trình đã bị phá.");
    add(&mut s["damage"], &g, applied);
    s["hp"] = json!(old - applied);
    let kind = s["kind"].as_str().unwrap().to_owned();
    if old == applied {
        if kind == "pillar" {
            let winner = s["damage"]
                .as_object()
                .into_iter()
                .flat_map(|m| m.iter())
                .max_by(|(a, x), (b, y)| {
                    x.as_i64()
                        .unwrap_or(0)
                        .cmp(&y.as_i64().unwrap_or(0))
                        .then_with(|| b.cmp(a))
                })
                .map(|(id, _)| id.clone())
                .unwrap_or(g.clone());
            s["owner"] = json!(winner);
            s["hp"] = s["maxHp"].clone();
            s["damage"] = json!({});
        } else {
            s["destroyedBy"] = json!(g);
        }
    }
    let hp = s["hp"].as_i64().unwrap_or(0);
    let max = s["maxHp"].as_i64().unwrap_or(1);
    add(&mut battle["dmg"], &g, applied);
    let member = &mut battle["members"][aid.to_string()];
    // Local integer merit accounting: actual HP damage normalized by catalog
    // structure life, plus one point per legitimate hit; no client merit field.
    add(
        member,
        "pts",
        ((applied as f64 / max.max(1) as f64) * 100.).floor() as i64 + 1,
    );
    if let Some(m) = room.monsters.get_mut(id) {
        m.hp = hp;
        m.action = if hp > 0 { "idle" } else { "dead" }.into();
        m.respawn_at = if hp > 0 { 0 } else { i64::MAX };
    }
    db.liveops_state.insert(BOARD.to_owned(), b);
    let _ = state;
    Ok(())
}
pub(crate) fn record_structure_damage(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    aid: u64,
    id: &str,
    applied: i64,
    now: i64,
) -> Result<()> {
    ensure!(
        allow_monster_damage(db, room, aid, id, now),
        "Không thể đánh công trình này."
    );
    damage(state, db, room, aid, id, applied, now)
}
pub(crate) fn record_pvp_kill(
    db: &mut PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
) {
    let (Some((_, a)), Some((_, v))) = (
        member_live(db, room, killer, now),
        member_live(db, room, victim, now),
    ) else {
        return;
    };
    if a["gid"] == v["gid"] {
        return;
    }
    let terr = a["terr"].as_str().unwrap();
    let mut b = board(db);
    let battle = &mut b["active"]["battles"][terr];
    add(&mut battle["members"][killer.to_string()], "kills", 1);
    add(&mut battle["members"][killer.to_string()], "pts", 5);
    add(&mut battle["members"][victim.to_string()], "deaths", 1);
    db.liveops_state.insert(BOARD.into(), b);
}
pub(crate) fn respawn_position(
    db: &PersistentDb,
    room: &MapRoom,
    aid: u64,
    now: i64,
) -> Option<(f64, f64)> {
    let (_, p) = member_live(db, room, aid, now)?;
    let points = room.zones.get("siege:spawns")?;
    let b = board(db);
    let battle = &b["active"]["battles"][p["terr"].as_str()?];
    let pos = battle["structs"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|s| {
            s["kind"] == "flag"
                && s["owner"] == p["gid"]
                && s["hp"].as_i64().unwrap_or(0) > 0
                && s["expires"].as_i64().unwrap_or(0) > now
        })
        .map(|s| json!([s["x"], s["y"]]))
        .unwrap_or_else(|| {
            if p["side"] == "def" {
                points["keep"].clone()
            } else {
                let i = battle["attackers"]
                    .as_array()
                    .and_then(|a| a.iter().position(|g| g == &p["gid"]))
                    .unwrap_or(0);
                points["camps"][i].clone()
            }
        });
    pos[0].as_f64().zip(pos[1].as_f64())
}

pub(crate) fn tick(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    terr: &str,
    now: i64,
) -> Result<bool> {
    let before = board(db);
    sync_room(state, db, room, terr, now)?;
    let cfg = &state.maps[&room.map_id]["siege"];
    let mut zones = vec![cfg["keep"].clone()];
    zones.extend(cfg["camps"].as_array().cloned().unwrap_or_default());
    room.zones.insert("siege:safe".into(), json!(zones));
    room.zones.insert(
        "siege:spawns".into(),
        json!({"keep":cfg["keep"],"camps":cfg["camps"]}),
    );
    let mut b = board(db);
    if !b["active"]["battles"][terr].is_object() {
        return Ok(before != b);
    }
    let members = room
        .players
        .values()
        .filter(|p| {
            state
                .active_sessions
                .get(&p.account_id)
                .is_some_and(|sid| sid.value() == &p.session_id)
                && !p.tx.is_closed()
        })
        .filter_map(|p| member_live(db, room, p.account_id, now).map(|(_, v)| (p.account_id, v)))
        .collect::<Vec<_>>();
    let started = now >= b["active"]["id"].as_i64().unwrap_or(i64::MAX);
    let battle = &mut b["active"]["battles"][terr];
    for (aid, _) in &members {
        let p = &mut battle["members"][aid.to_string()];
        let last = p["lastSeen"].as_i64().unwrap_or(now);
        if now > last {
            if started {
                add(p, "presentMs", (now - last).min(1_500));
            }
            p["lastSeen"] = json!(now);
        }
    }
    let battle = &mut b["active"]["battles"][terr];
    let mut attacks = Vec::new();
    if schedule(now).phase == "live" {
        for s in battle["structs"].as_array_mut().into_iter().flatten() {
            if s["kind"] == "flag" && s["expires"].as_i64().unwrap_or(0) <= now {
                s["hp"] = json!(0);
            }
            let kind = s["kind"].as_str().unwrap_or("");
            if !matches!(kind, "tower" | "guard")
                || s["hp"].as_i64().unwrap_or(0) <= 0
                || s["attackAt"].as_i64().unwrap_or(0) > now
            {
                continue;
            }
            let x = s["x"].as_f64().unwrap();
            let y = s["y"].as_f64().unwrap();
            let r = if kind == "tower" { 8. } else { 1.6 };
            if let Some(p) = room
                .players
                .values()
                .filter(|p| p.hp > 0 && p.dead_at == 0 && !safe(state, room, p))
                .filter(|p| {
                    members
                        .iter()
                        .any(|(aid, m)| *aid == p.account_id && m["gid"] != s["owner"])
                })
                .filter(|p| squared(x, y, p.x, p.y) <= r * r)
                .min_by_key(|p| p.account_id)
            {
                attacks.push((
                    p.session_id.clone(),
                    if kind == "tower" { 40 } else { 30 },
                    s["id"].clone(),
                    s["mob"].clone(),
                ));
                s["attackAt"] = json!(now + if kind == "tower" { 2000 } else { 1400 });
            }
        }
    }
    let mut effects = Vec::new();
    for (session, divisor, source, kind) in attacks {
        if let Some(p) = room.players.get_mut(&session) {
            if p.hp <= 0 || p.dead_at != 0 {
                continue;
            }
            let n = (p.max_hp / divisor).max(1).min(p.hp);
            p.hp -= n;
            effects.push(json!({"k":"hit","from":source,"to":session,"dmg":n}));
            if let Some(ch) = db.characters.get_mut(&p.account_id) {
                ch["hp"] = json!(p.hp);
            }
            if p.hp == 0 {
                p.dead_at = now;
                p.action = "dead".into();
                p.auto_combat = false;
                p.meditate = false;
                p.target_id = None;
                p.effects.clear();
                if let Some(ch) = db.characters.get_mut(&p.account_id) {
                    ch["autoCombat"] = json!(false);
                    ch["targetId"] = Value::Null;
                    ch["effects"] = json!({});
                }
                add(
                    &mut battle["members"][p.account_id.to_string()],
                    "deaths",
                    1,
                );
                // The event runtime calls tick through commit_room_change;
                // its private senders release packets only after COMMIT.
                send_room_msg(&p.tx, "died", json!({"mon":kind,"lost":0}));
                effects.push(json!({"k":"death","id":session}));
            }
        }
    }
    db.liveops_state.insert(BOARD.into(), b);
    sync_room(state, db, room, terr, now)?;
    if !effects.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"msg","type":"fx","data":effects}));
    }
    Ok(before != board(db))
}

fn consume(ch: &mut Value, id: &str) -> Result<()> {
    let slots = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Túi đồ không hợp lệ."))?;
    let s = slots
        .iter_mut()
        .find(|s| s["id"] == id && s["locked"] != true && s["qty"].as_i64().unwrap_or(1) > 0)
        .ok_or_else(|| anyhow!("Không có vật phẩm công thành."))?;
    s["qty"] = json!(s["qty"].as_i64().unwrap_or(1) - 1);
    slots.retain(|s| s["qty"].as_i64().unwrap_or(1) > 0);
    Ok(())
}
pub(crate) fn room_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    aid: u64,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<Value> {
    advance(state, db, now)?;
    let (ch, p) =
        member_live(db, room, aid, now).ok_or_else(|| anyhow!("Không còn tham chiến."))?;
    ensure!(schedule(now).phase == "live", "Trận chiến chưa bắt đầu.");
    let player = live(room, aid).ok_or_else(|| anyhow!("Đang tử trận."))?;
    let (x, y) = (player.x, player.y);
    ensure!(x.is_finite() && y.is_finite(), "Vị trí không hợp lệ.");
    let rank = guild(db, aid)?.1["rank"].as_i64().unwrap_or(99);
    let terr = p["terr"].as_str().unwrap();
    let mut b = board(db);
    if msg == "siegeGate" {
        ensure!(
            p["side"] == "def" && rank == 0,
            "Chỉ Tông chủ phòng thủ được mở trận môn."
        );
        let battle = &mut b["active"]["battles"][terr];
        ensure!(
            battle["sallyAt"].as_i64().unwrap_or(0) <= now,
            "Trận môn chưa sẵn sàng xuất kích."
        );
        let key = data["key"]
            .as_str()
            .ok_or_else(|| anyhow!("Trận môn không hợp lệ."))?;
        let s = battle["structs"]
            .as_array_mut()
            .unwrap()
            .iter_mut()
            .find(|s| s["kind"] == "gate" && s["key"] == key && s["hp"].as_i64().unwrap_or(0) > 0)
            .ok_or_else(|| anyhow!("Trận môn đã bị phá."))?;
        s["openUntil"] = json!(now + 30_000);
        battle["sallyAt"] = json!(now + 180_000);
        db.liveops_state.insert(BOARD.into(), b);
    } else if msg == "siegeUse" {
        let id = data["id"]
            .as_str()
            .ok_or_else(|| anyhow!("Vật phẩm không hợp lệ."))?;
        let (side, cap, cd) = kit_spec(id).ok_or_else(|| anyhow!("Vật phẩm không hợp lệ."))?;
        ensure!(
            side == "both" || p["side"] == side,
            "Không dùng được vật phẩm ở phe này."
        );
        ensure!(
            id != "chienKy" || rank <= 2,
            "Chỉ Trưởng lão trở lên được cắm cờ."
        );
        let saved = round_kit(&b["active"], &aid.to_string(), id);
        ensure!(
            saved["used"].as_u64().unwrap_or(0) < cap
                && saved["readyAt"].as_i64().unwrap_or(0) <= now,
            "Đã hết lượt hoặc vật phẩm chưa hồi."
        );
        ensure!(item_count(ch, id) > 0, "Không có vật phẩm công thành.");
        if id == "chienKy" {
            ensure!(
                !safe(state, room, player),
                "Không thể cắm cờ trong khu xuất quân."
            );
            let mut flag = structure(
                state,
                terr,
                "flag",
                p["gid"].as_str().unwrap(),
                "siegeFlag",
                x,
                y,
                &p["gid"],
            )?;
            flag["expires"] = json!(now + 90_000);
            let structs = b["active"]["battles"][terr]["structs"]
                .as_array_mut()
                .unwrap();
            structs.retain(|s| !(s["kind"] == "flag" && s["owner"] == p["gid"]));
            structs.push(flag);
        } else {
            let targets = b["active"]["battles"][terr]["structs"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|s| {
                    s["hp"].as_i64().unwrap_or(0) > 0
                        && s["kind"] != "guard"
                        && squared(x, y, s["x"].as_f64().unwrap(), s["y"].as_f64().unwrap()) <= 36.
                        && (if id == "phaTranLoi" {
                            s["owner"] != p["gid"]
                        } else {
                            s["owner"] == p["gid"] && s["hp"] != s["maxHp"]
                        })
                })
                .map(|s| {
                    (
                        s["id"].as_str().unwrap().to_string(),
                        s["maxHp"].as_i64().unwrap(),
                    )
                })
                .collect::<Vec<_>>();
            ensure!(
                !targets.is_empty(),
                "Không có công trình thích hợp trong sáu ô."
            );
            if id == "phaTranLoi" {
                db.liveops_state.insert(BOARD.into(), b);
                for (id, max) in targets {
                    damage(state, db, room, aid, &id, (max / 20).max(1), now)?;
                }
                b = board(db);
            } else {
                for (id, max) in targets {
                    let s = b["active"]["battles"][terr]["structs"]
                        .as_array_mut()
                        .unwrap()
                        .iter_mut()
                        .find(|s| s["id"] == id)
                        .unwrap();
                    s["hp"] = json!((s["hp"].as_i64().unwrap() + max / 5).min(max));
                }
            }
        }
        consume(db.characters.get_mut(&aid).unwrap(), id)?;
        object(&mut b["active"]["members"]);
        if !b["active"]["members"][aid.to_string()].is_object() {
            let mut kit = json!({});
            for key in ["phaTranLoi", "hoMachPhu", "chienKy"] {
                kit[key] = round_kit(&b["active"], &aid.to_string(), key);
            }
            b["active"]["members"][aid.to_string()] =
                json!({"gid":p["gid"],"joined":p["joined"],"kit":kit});
        }
        let saved = &mut b["active"]["members"][aid.to_string()]["kit"];
        object(saved);
        let used = saved[id]["used"].as_u64().unwrap_or(0);
        saved[id] = json!({"used":used+1,"readyAt":now+cd});
        db.liveops_state.insert(BOARD.into(), b);
    } else {
        bail!("Lệnh công thành không hợp lệ.");
    }
    sync_room(state, db, room, terr, now)?;
    Ok(json!({"siege":info(db,aid,now),"siegeHold":hold(db)}))
}

pub(crate) fn handles(msg: &str) -> bool {
    matches!(
        msg,
        "siegeInfo" | "siegeDeclare" | "siegeJoin" | "siegeUse" | "siegeGate"
    )
}
pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    aid: u64,
    tx: &Sender,
    msg: &str,
    data: &Value,
) -> bool {
    if !handles(msg) {
        return false;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let mut room = room_arc.write().await;
    let Some(actor) = room
        .players
        .values()
        .find(|p| {
            p.account_id == aid
                && p.tx.same_channel(tx)
                && !tx.is_closed()
                && state
                    .active_sessions
                    .get(&aid)
                    .is_some_and(|sid| sid.value() == &p.session_id)
        })
        .cloned()
    else {
        reject_action(tx, "Phiên đăng nhập đã thay đổi.");
        return true;
    };
    if matches!(msg, "siegeJoin" | "siegeUse" | "siegeGate")
        && (actor.hp <= 0
            || actor.dead_at != 0
            || matches!(
                actor.action.as_str(),
                "dead" | "breakthrough" | "tribulation"
            ))
    {
        reject_action(tx, "Đang bận hoặc tử trận.");
        return true;
    }
    // Stage a room clone through the common persistence boundary. No room,
    // packets or consumed items escape a failed save.
    let mut staged = MapRoom {
        room_id: room.room_id.clone(),
        map_id: room.map_id.clone(),
        line: room.line,
        players: room.players.clone(),
        monsters: room.monsters.clone(),
        zones: room.zones.clone(),
        next_short_n: room.next_short_n,
        skill_pulses: room.skill_pulses.clone(),
        arena: room.arena.clone(),
    };
    let result = state
        .mutate_persisted_finalized(
            |db| {
                ensure!(
                    !tx.is_closed()
                        && actor.tx.same_channel(tx)
                        && state
                            .active_sessions
                            .get(&aid)
                            .is_some_and(|sid| sid.value() == &actor.session_id),
                    "Phiên đăng nhập đã thay đổi."
                );
                let ch = db
                    .characters
                    .get(&aid)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(
                    crate::ws::character_matches_room(ch, &room),
                    "Nhân vật đã chuyển bản đồ."
                );
                if msg == "siegeJoin" {
                    ensure!(
                        !truthy(&ch["trial"])
                            && !(ch["svActivity"].is_object()
                                && ch["svActivity"]["settled"] != true
                                && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now),
                        "Đang tham gia hoạt động khác."
                    );
                }
                if matches!(msg, "siegeUse" | "siegeGate") {
                    room_transaction(state, db, &mut staged, aid, msg, data, now)
                } else {
                    transaction(state, db, aid, msg, data, now)
                }
            },
            |db, out| {
                out["me"] = db.characters.get(&aid).cloned().unwrap_or(Value::Null);
                out["siege"] = info(db, aid, now);
                out["siegeHold"] = hold(db);
                if matches!(msg, "siegeUse" | "siegeGate") {
                    out["others"] = Value::Object(
                        room.players
                            .values()
                            .filter(|p| p.account_id != aid)
                            .map(|p| (p.session_id.clone(), info(db, p.account_id, now)))
                            .collect(),
                    );
                }
            },
        )
        .await;
    match result {
        Err(e) => reject_action(tx, &e.to_string()),
        Ok(out) => {
            if !out["travel"].is_null() {
                room.players.remove(&actor.session_id);
                broadcast_room_packet(
                    &room,
                    &json!({"_op":"patch","removedPlayers":[actor.session_id]}),
                );
            } else if matches!(msg, "siegeUse" | "siegeGate") {
                room.monsters = staged.monsters;
                room.zones = staged.zones;
            }
            send_room_msg(tx, "me", out["me"].clone());
            send_room_msg(tx, "siege", out["siege"].clone());
            send_room_msg(tx, "siegeHold", out["siegeHold"].clone());
            if !out["travel"].is_null() {
                send_room_msg(tx, "travel", out["travel"].clone());
            }
            if matches!(msg, "siegeUse" | "siegeGate") {
                for p in room.players.values().filter(|p| p.account_id != aid) {
                    send_room_msg(&p.tx, "siege", out["others"][&p.session_id].clone());
                }
            }
        }
    }
    true
}

#[cfg(test)]
#[path = "guild_siege_tests.rs"]
mod tests;
