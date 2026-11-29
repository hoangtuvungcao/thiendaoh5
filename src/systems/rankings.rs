//! Native public rank window. Scores only use committed database state.
use crate::state::{AppState, MapRoom, PersistentDb};
use serde_json::{json, Value};
use std::collections::HashSet;

fn n(v: &Value) -> i64 {
    v.as_i64().unwrap_or(0).max(0)
}
fn sum(v: &Value) -> i64 {
    match v {
        Value::Array(a) => a.iter().fold(0_i64, |s, v| s.saturating_add(n(v))),
        Value::Object(a) => a.values().fold(0_i64, |s, v| s.saturating_add(n(v))),
        _ => 0,
    }
}
fn week_matches(v: &Value, week: &str) -> bool {
    v.as_str()
        .is_some_and(|v| v == week || v == week.trim_start_matches('W'))
}

fn lightning(ch: &Value, week: &str) -> i64 {
    let entry = [&ch["lk"]["best"], &ch["lk"]["last"]]
        .into_iter()
        .find(|entry| week_matches(&entry["wk"], week));
    let Some(entry) = entry else { return 0 };
    let k = n(&entry["k"]).min(81);
    if k == 0 {
        0
    } else {
        k * 100_000 + 99_999 - n(&entry["ms"]).min(99_999)
    }
}

fn wheel(ch: &Value) -> i64 {
    let ml = &ch["ml"];
    let Some(on) = ml["on"].as_str().filter(|id| !id.is_empty()) else {
        return 0;
    };
    let Some(item) = ml["list"]
        .as_array()
        .and_then(|a| a.iter().find(|v| v["uid"] == on))
    else {
        return 0;
    };
    let Some(base) = [0_i64, 100, 250, 600, 1500, 4000]
        .get(n(&item["q"]) as usize)
        .copied()
    else {
        return 0;
    };
    let quality = item["lines"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|v| n(&v["r"]).min(100) as f64 * base as f64 / 500.)
        .sum::<f64>()
        .round() as i64;
    base.saturating_add(quality)
        .saturating_add(n(&ml["lv"]).saturating_mul(20))
        .saturating_add(n(&ml["nurture"]).saturating_mul(5))
}

fn metric(state: &AppState, ch: &Value, kind: &str, week: &str) -> i64 {
    match kind {
        "power" | "sect" => ch["power"].as_i64().unwrap_or(0),
        // Retain the existing native rank packet's realm representation.
        "realm" => ch["realm"]
            .as_i64()
            .unwrap_or(0)
            .saturating_mul(10)
            .saturating_add(ch["layer"].as_i64().unwrap_or(1).clamp(1, 9)),
        "topup" => n(&ch["wallet"]["topupVnd"]),
        "sword" | "pet" => super::liveops::ranking_metric(ch, kind),
        "cos" => super::liveops::ranking_cosmetic_score(state, ch),
        "root" => {
            let root = &ch["root"];
            let purity = root["elements"][0]
                .as_str()
                .map(|el| root["pure"][el].as_i64().unwrap_or(20).clamp(20, 100))
                .unwrap_or(0);
            n(&root["awake"])
                .saturating_mul(1000)
                .saturating_add(purity)
        }
        "luyenThe" => {
            let lt = &ch["tuLuyen"]["lt"];
            let quality = lt["ph"]
                .as_object()
                .into_iter()
                .flat_map(|a| a.values())
                .filter_map(Value::as_array)
                .flatten()
                .fold(0_i64, |s, v| {
                    s.saturating_add(
                        v["q"]
                            .as_u64()
                            .filter(|q| *q <= 6)
                            .map(|q| 1_i64 << q)
                            .unwrap_or(0),
                    )
                });
            n(&lt["s"]).saturating_mul(10).saturating_add(quality)
        }
        "kinhMach" => sum(&ch["tuLuyen"]["km"]["n"])
            .saturating_mul(10)
            .saturating_add(sum(&ch["tuLuyen"]["km"]["c"]).saturating_mul(40)),
        "nguyenThan" => sum(&ch["tuLuyen"]["nt"]["forms"])
            .saturating_mul(100)
            .saturating_add(n(&ch["tuLuyen"]["nt"]["lv"]).saturating_mul(10)),
        "menhLuan" => wheel(ch),
        "loiKiep" => lightning(ch, week),
        "tinhTu" => super::liveops::ranking_metric(ch, "ttSao")
            .saturating_mul(1000)
            .saturating_add(n(&ch["tt"]["luc"])),
        "alchemy" => n(&ch["record"]["alchemyBatches"]),
        "smith" => n(&ch["smithCrafted"]),
        "pk" => n(&ch["record"]["pkKills"]),
        "hiep" => n(&ch["record"]["hiepKills"]),
        "thiDau" => n(&ch["record"]["act"]["thiDau"]["sum"]),
        "war" => {
            if week_matches(&ch["warWk"]["wk"], week) {
                n(&ch["warWk"]["pts"])
            } else if week_matches(&ch["warWk"]["last"]["wk"], week) {
                n(&ch["warWk"]["last"]["pts"])
            } else {
                0
            }
        }
        _ => 0,
    }
}

struct Entry {
    key: String,
    members: Vec<u64>,
    value: i64,
    fine: i64,
    at: i64,
    row: Value,
}

fn character(aid: u64, ch: &Value, value: i64, legacy: bool) -> Entry {
    let fine = ch["tuVi"].as_i64().unwrap_or(0);
    let mut row = json!({"name":ch["name"].as_str().unwrap_or("Đạo Hữu"),
        "sect":ch["sect"].as_str().unwrap_or("thaiHu"),"realm":ch["realm"].as_i64().unwrap_or(0),
        "layer":ch["layer"].as_i64().unwrap_or(1),"power":ch["power"].as_i64().unwrap_or(0),
        "value":value,"fine":fine,"dq":0});
    if !legacy {
        row["gender"] = ch["appearance"]["gender"].clone();
    }
    Entry {
        key: format!("{aid:020}"),
        members: vec![aid],
        value,
        fine,
        at: ch["tt"]["at"]
            .as_i64()
            .filter(|at| *at > 0)
            .unwrap_or(i64::MAX),
        row,
    }
}

/// Pure read: does not reset, reward, mutate or accept a client-supplied score.
pub(crate) fn view(
    state: &AppState,
    db: &PersistentDb,
    account: u64,
    data: &Value,
    now: i64,
) -> Value {
    let kind = data["kind"].as_str().unwrap_or("power");
    let sect = data["sect"].as_str();
    let legacy = matches!(kind, "power" | "realm" | "sect");
    let supported = legacy
        || matches!(
            kind,
            "topup"
                | "sword"
                | "root"
                | "luyenThe"
                | "kinhMach"
                | "nguyenThan"
                | "menhLuan"
                | "loiKiep"
                | "tinhTu"
                | "alchemy"
                | "smith"
                | "pk"
                | "hiep"
                | "thiDau"
                | "pet"
                | "love"
                | "cos"
                | "guild"
                | "war"
        );
    // No server-to-server authority exists for xwar or other cross boards.
    let supported = supported && (legacy || data["x"] != true);
    let week = super::quest_progress::periods(now).1;
    let mut entries = Vec::<Entry>::new();
    if supported && kind == "guild" {
        let mut seen = HashSet::new();
        for guild in &db.guilds {
            let Some(id) = guild["id"].as_str().filter(|id| !id.is_empty()) else {
                continue;
            };
            if !seen.insert(id.to_owned()) {
                continue;
            }
            let mut members: Vec<u64> = guild["members"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(|v| v["aid"].as_u64())
                .filter(|aid| db.characters.get(aid).is_some_and(|ch| ch["guild"] == id))
                .collect();
            members.sort_unstable();
            members.dedup();
            if members.is_empty() {
                continue;
            }
            let leader = guild["members"]
                .as_array()
                .into_iter()
                .flatten()
                .find(|m| {
                    m["rank"] == 0 && m["aid"].as_u64().is_some_and(|aid| members.contains(&aid))
                })
                .and_then(|m| m["aid"].as_u64())
                .and_then(|aid| db.characters.get(&aid))
                .and_then(|ch| ch["name"].as_str())
                .unwrap_or("");
            let value = n(&guild["exp"]);
            entries.push(Entry { key:id.to_owned(), members:members.clone(),value,fine:0,at:i64::MAX,
                row:json!({"name":guild["name"],"value":value,"emblem":guild["emblem"],"sub":leader,
                    "leader":leader,"members":members.len(),"level":guild["level"]}) });
        }
    } else if supported && kind == "love" {
        for (aid, ch) in &db.characters {
            let Some(partner) = ch["partner"].as_str().filter(|name| !name.is_empty()) else {
                continue;
            };
            let Some((other, pair)) = db.characters.iter().find(|(id, other)| {
                **id > *aid && other["name"] == partner && other["partner"] == ch["name"]
            }) else {
                continue;
            };
            // Both saves advance together. A damaged/asymmetric save cannot inflate a couple.
            let value = n(&ch["svPartner"]["love"]).min(n(&pair["svPartner"]["love"]));
            if value == 0 {
                continue;
            }
            let mut entry = character(*aid, ch, value, false);
            entry.members.push(*other);
            entry.row["sub"] = pair["name"].clone();
            entries.push(entry);
        }
    } else if supported {
        for (aid, ch) in &db.characters {
            if kind == "sect" && sect.is_some_and(|s| ch["sect"].as_str().unwrap_or("thaiHu") != s)
            {
                continue;
            }
            let value = metric(state, ch, kind, &week);
            if !legacy && value <= 0 {
                continue;
            }
            entries.push(character(*aid, ch, value, legacy));
        }
    }
    entries.sort_by(|a, b| {
        b.value
            .cmp(&a.value)
            .then_with(|| {
                if kind == "realm" {
                    b.fine.cmp(&a.fine)
                } else {
                    std::cmp::Ordering::Equal
                }
            })
            .then_with(|| {
                if kind == "tinhTu" {
                    a.at.cmp(&b.at)
                } else {
                    std::cmp::Ordering::Equal
                }
            })
            .then_with(|| a.key.cmp(&b.key))
    });
    let mut mine = Value::Null;
    for (index, entry) in entries.iter_mut().enumerate() {
        entry.row["rank"] = json!(index + 1);
        if entry.members.contains(&account) {
            mine = if legacy {
                json!({"pos":index+1,"value":entry.value,"fine":entry.fine,"dq":0})
            } else {
                json!({"pos":index+1,"value":entry.value})
            };
        }
    }
    let total = entries.len();
    let paginated = data.get("page").is_some() || data.get("per").is_some();
    let per = data["per"].as_u64().unwrap_or(50).clamp(1, 100) as usize;
    let start = if paginated {
        data["page"]
            .as_u64()
            .unwrap_or(1)
            .max(1)
            .saturating_sub(1)
            .saturating_mul(per as u64)
            .min(usize::MAX as u64) as usize
    } else {
        0
    };
    let take = if paginated {
        per
    } else if legacy {
        total
    } else {
        50
    };
    let rows: Vec<_> = entries
        .into_iter()
        .skip(start)
        .take(take)
        .map(|e| e.row)
        .collect();
    json!({"kind":kind,"sect":sect,"x":false,"open":supported,"rows":rows,"total":total,"me":mine})
}

/// Called only for a server-resolved death, before soul PK penalties change
/// the victim's red-name state. No historical kill totals are inferred.
pub(crate) fn record_overworld_kill(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
    bounty_claimed: bool,
) -> bool {
    if killer == 0
        || victim == 0
        || killer == victim
        || now <= 0
        || room.room_id != format!("room_{}_{}", room.map_id, room.line)
        || room.arena.is_some()
        || room.map_id == super::arena::MAP
        || crate::ws::guild_events::is_event_map(&room.map_id)
        || crate::ws::guild_events::room_instance(room).is_some()
        || state
            .maps
            .get(&room.map_id)
            .is_none_or(|map| map["instanced"] == true)
        || super::pvp::protected_map(state, room)
    {
        return false;
    }
    let Some(source) = db.characters.get(&killer).filter(|ch| ch.is_object()) else {
        return false;
    };
    let Some(target) = db.characters.get(&victim).filter(|ch| ch.is_object()) else {
        return false;
    };
    let public_character = |ch: &Value| {
        (ch["instance"].is_null() || ch["instance"].as_str() == Some(""))
            && crate::ws::character_matches_room(ch, room)
    };
    if !public_character(source)
        || !public_character(target)
        || !room
            .players
            .values()
            .any(|p| p.account_id == killer && super::pvp::valid_player(state, room, p, source))
        || !room.players.values().any(|p| {
            p.account_id == victim
                && p.hp == 0
                && p.dead_at == now
                && super::pvp::valid_player(state, room, p, target)
        })
        || target["svRankDeathAt"].as_i64().is_some_and(|at| at >= now)
    {
        return false;
    }
    let justice = target["pkColor"].as_i64().unwrap_or(0) > 0 || bounty_claimed;
    // A victim-owned receipt prevents another source or damage path from
    // claiming the same corpse, and survives database serialization/restart.
    db.characters.get_mut(&victim).unwrap()["svRankDeathAt"] = json!(now);
    let source = db.characters.get_mut(&killer).unwrap();
    if !source["record"].is_object() {
        source["record"] = json!({});
    }
    source["record"]["pkKills"] = json!(n(&source["record"]["pkKills"]).saturating_add(1));
    if justice {
        source["record"]["hiepKills"] = json!(n(&source["record"]["hiepKills"]).saturating_add(1));
    }
    true
}

#[cfg(test)]
#[path = "rankings_tests.rs"]
mod tests;
