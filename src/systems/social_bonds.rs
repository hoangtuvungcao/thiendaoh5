//! Gifts and sworn groups follow the public Friends/Sworn client. Membership
//! uses accepted party account IDs; a displayed name is never proof of a bond.
use super::inventory_smith::{character_level, hourly_linh_thach, pay_cost};
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use regex::Regex;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::{Arc, LazyLock};
use tokio::sync::mpsc;

#[path = "social_guild_travel.rs"]
mod guild_travel;

type Sender = mpsc::UnboundedSender<String>;
type Online = HashMap<u64, Live>;
// The public help requires everyone beside the leader without specifying a
// radius. Use the existing party-activity gathering radius (social_activities).
const GATHER_DISTANCE: f64 = 15.0;

#[derive(Clone)]
struct Live {
    session: String,
    room: String,
    map: String,
    x: f64,
    y: f64,
    alive: bool,
    action: String,
    tx: Sender,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Bond {
    id: String,
    name: String,
    at: i64,
    members: Vec<u64>,
}

#[derive(Default)]
struct Change {
    affected: Vec<u64>,
    friends: bool,
    partners: bool,
    sworn: bool,
    firework: Option<(String, f64, f64)>,
    packets: Vec<(u64, &'static str, Value)>,
}

fn name(ch: &Value) -> &str {
    ch["name"].as_str().unwrap_or("")
}

fn friend_index(ch: &Value, aid: u64, wanted: &str) -> Option<usize> {
    ch["friends"].as_array()?.iter().position(|entry| {
        if let Some(id) = entry["aid"].as_u64() {
            id == aid
        } else {
            entry.as_str() == Some(wanted) || entry["name"].as_str() == Some(wanted)
        }
    })
}

fn intimacy(ch: &Value, aid: u64, wanted: &str) -> Option<i64> {
    let i = friend_index(ch, aid, wanted)?;
    Some(ch["friends"][i]["intimacy"].as_i64().unwrap_or(0).max(0))
}

fn set_intimacy(ch: &mut Value, aid: u64, wanted: &str, value: i64) {
    let i = friend_index(ch, aid, wanted).expect("friendship checked before mutation");
    let entry = &mut ch["friends"][i];
    if !entry.is_object() {
        *entry = json!({});
    }
    entry["aid"] = json!(aid);
    entry["name"] = json!(wanted);
    entry["intimacy"] = json!(value);
}

fn read_bond(ch: &Value, who: u64) -> Option<Bond> {
    let bond: Bond = serde_json::from_value(ch["svSworn"].clone()).ok()?;
    (!bond.id.is_empty()
        && !bond.name.is_empty()
        && (2..=5).contains(&bond.members.len())
        && bond.members.contains(&who)
        && bond.members.iter().copied().collect::<HashSet<_>>().len() == bond.members.len())
    .then_some(bond)
}

fn mirrors(ch: &Value, who: u64, bond: &Bond) -> bool {
    read_bond(ch, who).is_some_and(|other| other.id == bond.id && other.members == bond.members)
}

fn js_trim_space(c: char) -> bool {
    matches!(c, '\u{0009}'..='\u{000d}' | ' ' | '\u{00a0}' | '\u{1680}'
        | '\u{2000}'..='\u{200a}' | '\u{2028}' | '\u{2029}' | '\u{202f}'
        | '\u{205f}' | '\u{3000}' | '\u{feff}')
}

fn normalized_name(raw: &str) -> String {
    use unicode_normalization::UnicodeNormalization;
    raw.nfc()
        .collect::<String>()
        .trim_matches(js_trim_space)
        .to_owned()
}

fn valid_name(raw: &str) -> Result<String> {
    use unicode_normalization::UnicodeNormalization;
    static ALLOWED: LazyLock<Regex> = LazyLock::new(|| {
        Regex::new(r"^[\p{Script=Latin}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー가-힣\p{Script=Thai}\p{N}_]+(?: [\p{Script=Latin}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー가-힣\p{Script=Thai}\p{N}_]+)*$").unwrap()
    });
    static INVALID: LazyLock<Regex> =
        LazyLock::new(|| Regex::new(r"(?:^| )\p{M}|\p{M}{3}|[⺀-⿿]").unwrap());
    static WIDE: LazyLock<Regex> = LazyLock::new(|| {
        Regex::new(r"[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]")
            .unwrap()
    });
    static MARK: LazyLock<Regex> = LazyLock::new(|| Regex::new(r"\p{M}").unwrap());
    ensure!(raw.len() <= 256, "Tên kết nghĩa không hợp lệ.");
    let n = normalized_name(raw);
    let width = n
        .chars()
        .map(|c| {
            let mut buf = [0; 4];
            let s = c.encode_utf8(&mut buf);
            if WIDE.is_match(s) {
                2
            } else {
                usize::from(!MARK.is_match(s))
            }
        })
        .sum::<usize>();
    let compatible = n.replace('ำ', "");
    ensure!(
        n.chars().count() >= 2
            && width <= 10
            && ALLOWED.is_match(&n)
            && !INVALID.is_match(&n)
            && compatible.nfkc().eq(compatible.chars()),
        "Tên kết nghĩa phải có 2–10 ký tự hợp lệ."
    );
    Ok(n)
}

async fn online(state: &AppState) -> Online {
    let rooms = state
        .rooms
        .iter()
        .map(|r| (r.key().clone(), r.value().clone()))
        .collect::<Vec<_>>();
    let mut result = HashMap::new();
    for (key, room) in rooms {
        let room = room.read().await;
        for p in room.players.values() {
            if state
                .active_sessions
                .get(&p.account_id)
                .is_none_or(|sid| *sid != p.session_id)
                || p.tx.is_closed()
            {
                continue;
            }
            result.insert(
                p.account_id,
                Live {
                    session: p.session_id.clone(),
                    room: key.clone(),
                    map: room.map_id.clone(),
                    x: p.x,
                    y: p.y,
                    alive: p.hp > 0 && p.dead_at == 0 && p.action != "dead",
                    action: p.action.clone(),
                    tx: p.tx.clone(),
                },
            );
        }
    }
    result
}

fn current<'a>(state: &AppState, live: &'a Online, who: u64) -> Result<&'a Live> {
    let p = live
        .get(&who)
        .ok_or_else(|| anyhow!("Cả tổ đội phải trực tuyến."))?;
    ensure!(
        state
            .active_sessions
            .get(&who)
            .is_some_and(|sid| *sid == p.session)
            && !p.tx.is_closed(),
        "Phiên đăng nhập đã thay đổi."
    );
    Ok(p)
}

fn truthy(v: &Value) -> bool {
    match v {
        Value::Null => false,
        Value::Bool(v) => *v,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.0),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

fn transact(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    cmd: &str,
    data: &Value,
    now: i64,
    live: &Online,
) -> Result<Change> {
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    let player = current(state, live, who)?;
    ensure!(
        player.alive
            && !matches!(player.action.as_str(), "breakthrough" | "tribulation")
            && !truthy(&actor["trial"]),
        "Đang bận hoặc tử trận, chưa thể thực hiện thao tác này."
    );
    match cmd {
        "friendGift" => {
            let wanted = data["name"]
                .as_str()
                .ok_or_else(|| anyhow!("Tên đạo hữu không hợp lệ."))?;
            let other = db
                .characters
                .iter()
                .find_map(|(id, ch)| (name(ch) == wanted).then_some(*id))
                .ok_or_else(|| anyhow!("Không tìm thấy đạo hữu này."))?;
            ensure!(other != who, "Không thể tặng quà cho chính mình.");
            let target = &db.characters[&other];
            let a = intimacy(&actor, other, name(target))
                .ok_or_else(|| anyhow!("Chỉ tặng quà cho bạn bè."))?;
            let b = intimacy(target, who, name(&actor))
                .ok_or_else(|| anyhow!("Hai người chưa là bạn bè."))?;
            let item = data["item"].as_str().unwrap_or("");
            let value = match item {
                "hoaHong" => 1_i64,
                "cuuCuuHong" => 99_i64,
                _ => return Err(anyhow!("Vật phẩm này không phải quà tặng bạn bè.")),
            };
            let qty = data["qty"]
                .as_i64()
                .filter(|n| (1..=99).contains(n))
                .ok_or_else(|| anyhow!("Chỉ được tặng 1–99 quà mỗi lần."))?;
            let gain = value * qty;
            let next = a.min(b).saturating_add(gain);
            let other_name = name(target).to_owned();
            let partners = actor["partner"].as_str() == Some(other_name.as_str())
                && target["partner"].as_str() == Some(name(&actor));
            pay_cost(db.characters.get_mut(&who).unwrap(), 0, &[(item, qty)])?;
            for (id, friend, friend_name) in [
                (who, other, other_name.as_str()),
                (other, who, name(&actor)),
            ] {
                let ch = db.characters.get_mut(&id).unwrap();
                // Legacy one-sided counters converge to their common earned
                // floor before adding the same authoritative gift to both.
                set_intimacy(ch, friend, friend_name, next);
                if partners {
                    if !ch["svPartner"].is_object() {
                        ch["svPartner"] = json!({});
                    }
                    ch["svPartner"]["love"] = json!(ch["svPartner"]["love"]
                        .as_i64()
                        .unwrap_or(0)
                        .max(0)
                        .saturating_add(gain));
                }
            }
            Ok(Change {
                affected: vec![who, other],
                friends: true,
                partners,
                firework: (item == "cuuCuuHong")
                    .then(|| live.get(&who))
                    .flatten()
                    .filter(|p| p.x.is_finite() && p.y.is_finite())
                    .map(|p| (p.room.clone(), p.x, p.y)),
                ..Default::default()
            })
        }
        "swornCreate" => {
            let n = valid_name(data["name"].as_str().unwrap_or(""))?;
            let key = n.to_lowercase();
            ensure!(
                !db.characters.iter().any(|(id, ch)| read_bond(ch, *id)
                    .is_some_and(|b| normalized_name(&b.name).to_lowercase() == key)),
                "Tên kết nghĩa đã có người sử dụng."
            );
            let party = &actor["svParty"];
            let pid = actor["party"]
                .as_str()
                .filter(|s| !s.is_empty())
                .ok_or_else(|| anyhow!("Cần tổ đội 2–5 người để kết nghĩa."))?;
            ensure!(
                party["id"] == pid && party["leader"].as_u64() == Some(who),
                "Chỉ đội trưởng được lập nhóm kết nghĩa."
            );
            let ids = party["members"]
                .as_array()
                .and_then(|a| a.iter().map(Value::as_u64).collect::<Option<Vec<_>>>())
                .ok_or_else(|| anyhow!("Tổ đội không hợp lệ."))?;
            ensure!(
                (2..=5).contains(&ids.len())
                    && ids.contains(&who)
                    && ids.iter().copied().collect::<HashSet<_>>().len() == ids.len(),
                "Cần tổ đội 2–5 người để kết nghĩa."
            );
            let leader = current(state, live, who)?;
            for id in &ids {
                let ch = db
                    .characters
                    .get(id)
                    .ok_or_else(|| anyhow!("Không tìm thấy thành viên tổ đội."))?;
                ensure!(
                    ch["party"] == pid
                        && ch["svParty"]["id"] == pid
                        && ch["svParty"]["leader"].as_u64() == Some(who)
                        && ch["svParty"]["members"] == party["members"],
                    "Thành viên đã rời hoặc thay đổi tổ đội."
                );
                ensure!(ch["svSworn"].is_null(), "Có thành viên đã kết nghĩa.");
                let p = current(state, live, *id)?;
                ensure!(
                    p.alive
                        && leader.alive
                        && p.room == leader.room
                        && p.x.is_finite()
                        && p.y.is_finite()
                        && leader.x.is_finite()
                        && leader.y.is_finite()
                        && (p.x - leader.x).hypot(p.y - leader.y) <= GATHER_DISTANCE,
                    "Cả tổ đội phải đứng cạnh đội trưởng trong cùng khu vực."
                );
                if *id != who {
                    ensure!(
                        intimacy(&actor, *id, name(ch)).is_some_and(|n| n >= 300)
                            && intimacy(ch, who, name(&actor)).is_some_and(|n| n >= 300),
                        "Mọi thành viên phải là bạn của đội trưởng, thân mật từ 300."
                    );
                }
            }
            let fee = ((hourly_linh_thach(character_level(&actor)) / 1_000.0).round() * 1_000.0)
                .max(10_000.0) as i64;
            pay_cost(db.characters.get_mut(&who).unwrap(), fee, &[])?;
            let bond = serde_json::to_value(Bond {
                id: format!("sworn_{}", uuid::Uuid::new_v4().simple()),
                name: n,
                at: now,
                members: ids.clone(),
            })?;
            for id in &ids {
                db.characters.get_mut(id).unwrap()["svSworn"] = bond.clone();
            }
            Ok(Change {
                affected: ids,
                sworn: true,
                ..Default::default()
            })
        }
        "swornLeave" => {
            let bond = read_bond(&actor, who).ok_or_else(|| anyhow!("Chưa có nhóm kết nghĩa."))?;
            let remaining = bond
                .members
                .iter()
                .copied()
                .filter(|id| *id != who)
                .filter(|id| {
                    db.characters
                        .get(id)
                        .is_some_and(|ch| mirrors(ch, *id, &bond))
                })
                .collect::<Vec<_>>();
            db.characters.get_mut(&who).unwrap()["svSworn"] = Value::Null;
            let next = if remaining.len() >= 2 {
                serde_json::to_value(Bond {
                    members: remaining.clone(),
                    ..bond
                })?
            } else {
                Value::Null
            };
            for id in &remaining {
                db.characters.get_mut(id).unwrap()["svSworn"] = next.clone();
            }
            Ok(Change {
                affected: std::iter::once(who).chain(remaining).collect(),
                sworn: true,
                ..Default::default()
            })
        }
        _ => Err(anyhow!("Lệnh quan hệ không hợp lệ.")),
    }
}

fn friend_packet(db: &PersistentDb, who: u64, live: &Online) -> Value {
    let Some(ch) = db.characters.get(&who) else {
        return json!({"list":[],"reqs":[]});
    };
    let person = |aid: u64, ch: &Value| {
        let mut p = json!({"aid":aid,"name":ch["name"],"sect":ch["sect"],"realm":ch["realm"],"layer":ch["layer"],
            "gender":ch["appearance"]["gender"],"hp":ch["hp"],"maxHp":ch["stats"]["maxHp"],
            "online":live.contains_key(&aid),"party":ch["party"].as_str().is_some_and(|s|!s.is_empty()),"lastSeen":ch["lastSeen"]});
        if let Some(l) = live.get(&aid) {
            p["map"] = json!(l.map);
        }
        p
    };
    let resolve = |entry: &Value| {
        entry["aid"]
            .as_u64()
            .filter(|id| db.characters.contains_key(id))
            .or_else(|| {
                let n = entry.as_str().or_else(|| entry["name"].as_str())?;
                db.characters
                    .iter()
                    .find_map(|(id, c)| (name(c) == n).then_some(*id))
            })
    };
    let mut list = ch["friends"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|entry| {
            let id = resolve(entry)?;
            let mut p = person(id, &db.characters[&id]);
            p["intimacy"] = json!(entry["intimacy"].as_i64().unwrap_or(0).max(0));
            super::social_relationships::add_friend_roles(&mut p, ch, who, &db.characters[&id], id);
            Some(p)
        })
        .collect::<Vec<_>>();
    list.sort_by(|a, b| {
        b["online"]
            .as_bool()
            .cmp(&a["online"].as_bool())
            .then_with(|| a["name"].as_str().cmp(&b["name"].as_str()))
    });
    let reqs = ch["svFriendRequests"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|entry| resolve(entry).map(|id| person(id, &db.characters[&id])))
        .collect::<Vec<_>>();
    json!({"list":list,"reqs":reqs})
}

fn sworn_packet(db: &PersistentDb, who: u64, live: &Online) -> Value {
    let group = db
        .characters
        .get(&who)
        .and_then(|ch| read_bond(ch, who))
        .and_then(|bond| {
            let members = bond
                .members
                .iter()
                .filter_map(|id| {
                    let ch = db.characters.get(id).filter(|ch| mirrors(ch, *id, &bond))?;
                    let mut p = json!({"name":ch["name"],"online":live.contains_key(id)});
                    if let Some(l) = live.get(id) {
                        p["map"] = json!(l.map);
                    }
                    Some(p)
                })
                .collect::<Vec<_>>();
            (members.len() >= 2).then(|| json!({"name":bond.name,"at":bond.at,"members":members}))
        });
    json!({"group":group})
}

pub(crate) fn partner_snapshot(db: &PersistentDb, who: u64, maps: &HashMap<u64, String>) -> Value {
    let Some(actor) = db.characters.get(&who) else {
        return json!({"partner":null});
    };
    let Some((id, partner)) = db.characters.iter().find(|(_, ch)| {
        actor["partner"].as_str() == Some(name(ch)) && ch["partner"] == actor["name"]
    }) else {
        return json!({"partner":null});
    };
    let mut p = json!({"name":partner["name"],"sect":partner["sect"],"gender":partner["appearance"]["gender"],
        "realm":partner["realm"],"layer":partner["layer"],"online":maps.contains_key(id),"since":actor["svPartner"]["since"]});
    if let Some(map) = maps.get(id) {
        p["map"] = json!(map);
    }
    let love = actor["svPartner"]["love"].as_i64().unwrap_or(0).max(0);
    let love_lv = [0, 100, 300, 700, 1500, 3000, 6000, 10000, 16000, 25000]
        .iter()
        .filter(|threshold| love >= **threshold)
        .count();
    json!({"partner":p,"love":love,"loveLv":love_lv,"wedding":actor["svPartner"]["wedding"].as_i64().unwrap_or(0),
        "tpAt":actor["svPartner"]["tpAt"],"daily":actor["svPartner"]["daily"],"gift":actor["svPartner"]["gift"],
        "milestones":actor["svPartner"]["milestones"],"day":super::social_relationships::partner_day(actor, chrono::Utc::now().timestamp_millis())})
}

fn partner_packet(db: &PersistentDb, who: u64, live: &Online) -> Value {
    let maps = live.iter().map(|(id, p)| (*id, p.map.clone())).collect();
    partner_snapshot(db, who, &maps)
}

/// Keep old saved characters compatible with the native character schema.
pub(crate) fn public_character(ch: &Value, now: i64) -> Value {
    let mut result = ch.clone();
    result["mentorSeek"] = json!(ch["mentorSeek"]
        .as_bool()
        .unwrap_or(ch["mentor"]["seek"] == true));
    if ch["partner"].as_str().is_some_and(|s| !s.is_empty()) {
        result["partnerDay"] = super::social_relationships::partner_day(ch, now);
        result["partnerMs"] = json!({"got":ch["partnerMs"]["got"].as_u64()
            .unwrap_or(ch["svPartner"]["milestones"].as_u64().unwrap_or(0))});
    }
    result
}

fn finalize(db: &PersistentDb, change: &mut Change, live: &Online) {
    for id in &change.affected {
        if let Some(ch) = db.characters.get(id) {
            change.packets.push((*id, "me", ch.clone()));
        }
        if change.friends {
            change
                .packets
                .push((*id, "friends", friend_packet(db, *id, live)));
        }
        if change.partners {
            change
                .packets
                .push((*id, "partner", partner_packet(db, *id, live)));
        }
        if change.sworn {
            change
                .packets
                .push((*id, "sworn", sworn_packet(db, *id, live)));
        }
    }
    if let Some((room, x, y)) = &change.firework {
        let fx = json!([{"k":"firework","x":x,"y":y,"big":true}]);
        for (id, _) in live.iter().filter(|(_, p)| p.room == *room) {
            change.packets.push((*id, "fx", fx.clone()));
        }
    }
}

pub async fn handle(state: &Arc<AppState>, who: u64, tx: &Sender, cmd: &str, data: &Value) -> bool {
    if guild_travel::handle(state, who, tx, cmd, data).await {
        return true;
    }
    if !matches!(
        cmd,
        "friendGift" | "swornOpen" | "swornCreate" | "swornLeave"
    ) {
        return false;
    }
    let live = online(state).await;
    if cmd == "swornOpen" {
        let db = state.db.read().await;
        send_room_msg(tx, "sworn", sworn_packet(&db, who, &live));
        return true;
    }
    let result = state
        .mutate_persisted_finalized(
            |db| {
                transact(
                    state,
                    db,
                    who,
                    cmd,
                    data,
                    chrono::Utc::now().timestamp_millis(),
                    &live,
                )
            },
            |db, change| finalize(db, change, &live),
        )
        .await;
    match result {
        Ok(change) => {
            for (id, kind, data) in change.packets {
                if id == who {
                    send_room_msg(tx, kind, data);
                } else if let Some(p) = live.get(&id).filter(|p| {
                    state
                        .active_sessions
                        .get(&id)
                        .is_some_and(|s| *s == p.session)
                }) {
                    send_room_msg(&p.tx, kind, data);
                }
            }
        }
        Err(e) => reject_action(tx, &e.to_string()),
    }
    true
}

/// Restore the public group view after reconnect without changing membership.
pub async fn restore(state: &Arc<AppState>, who: u64, tx: &Sender) {
    let live = online(state).await;
    let db = state.db.read().await;
    send_room_msg(tx, "sworn", sworn_packet(&db, who, &live));
}

/// `credited` must contain only server-validated account IDs credited for this
/// same monster. The caller checks room, proximity and damage/assist credit.
/// Several sworn allies still give a single 2% bonus, never a stacking bonus.
pub(crate) fn shared_kill_bonus(db: &PersistentDb, who: u64, credited: &[u64]) -> f64 {
    if !credited.contains(&who) {
        return 0.0;
    }
    let Some(bond) = db.characters.get(&who).and_then(|ch| read_bond(ch, who)) else {
        return 0.0;
    };
    if credited.iter().any(|id| {
        *id != who
            && bond.members.contains(id)
            && db
                .characters
                .get(id)
                .is_some_and(|ch| mirrors(ch, *id, &bond))
    }) {
        0.02
    } else {
        0.0
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn fixture() -> (
        Arc<AppState>,
        PersistentDb,
        Online,
        Vec<mpsc::UnboundedReceiver<String>>,
    ) {
        let state = crate::state::test_support::state();
        let mut db = PersistentDb::default();
        let mut live = HashMap::new();
        let mut receivers = vec![];
        for (id, n) in [(1, "Alpha"), (2, "Beta"), (3, "Gamma")] {
            let (tx, rx) = mpsc::unbounded_channel();
            receivers.push(rx);
            state.active_sessions.insert(id, format!("session{id}"));
            live.insert(
                id,
                Live {
                    session: format!("session{id}"),
                    room: "vanKhe:1".into(),
                    map: "vanKhe".into(),
                    x: id as f64,
                    y: 0.0,
                    alive: true,
                    action: String::new(),
                    tx,
                },
            );
            db.characters.insert(id,json!({"name":n,"realm":0,"layer":1,"linhThach":50000,"inventory":[],
                "friends":[],"party":"party1","svParty":{"id":"party1","leader":1,"members":[1,2,3]}}));
        }
        for (other, n) in [(2, "Beta"), (3, "Gamma")] {
            db.characters.get_mut(&1).unwrap()["friends"]
                .as_array_mut()
                .unwrap()
                .push(json!({"aid":other,"name":n,"intimacy":300}));
            db.characters.get_mut(&other).unwrap()["friends"] =
                json!([{"aid":1,"name":"Alpha","intimacy":300}]);
        }
        (state, db, live, receivers)
    }

    fn act(
        state: &AppState,
        db: &mut PersistentDb,
        live: &Online,
        who: u64,
        cmd: &str,
        data: Value,
    ) -> Result<Change> {
        transact(state, db, who, cmd, &data, 1000, live)
    }

    #[test]
    fn gifts_consume_unlocked_stacks_and_raise_both_sides_and_partner_love() {
        let (state, mut db, live, _rx) = fixture();
        db.characters.get_mut(&1).unwrap()["inventory"] = json!([
            {"uid":"locked","id":"cuuCuuHong","qty":9,"locked":true},
            {"uid":"a","id":"cuuCuuHong","qty":1},{"uid":"b","id":"cuuCuuHong","qty":2}]);
        db.characters.get_mut(&1).unwrap()["partner"] = json!("Beta");
        db.characters.get_mut(&2).unwrap()["partner"] = json!("Alpha");
        let mut change = act(
            &state,
            &mut db,
            &live,
            1,
            "friendGift",
            json!({"name":"Beta","item":"cuuCuuHong","qty":3}),
        )
        .unwrap();
        assert_eq!(
            db.characters[&1]["inventory"],
            json!([{"uid":"locked","id":"cuuCuuHong","qty":9,"locked":true}])
        );
        assert_eq!(intimacy(&db.characters[&1], 2, "Beta"), Some(597));
        assert_eq!(intimacy(&db.characters[&2], 1, "Alpha"), Some(597));
        assert_eq!(db.characters[&1]["svPartner"]["love"], 297);
        assert_eq!(db.characters[&2]["svPartner"]["love"], 297);
        finalize(&db, &mut change, &live);
        assert_eq!(
            change.packets.iter().filter(|(_, k, _)| *k == "fx").count(),
            3
        );
        assert!(change
            .packets
            .iter()
            .any(|(id, k, p)| *id == 2 && *k == "friends" && p["list"][0]["intimacy"] == 597));
    }

    #[test]
    fn invalid_gifts_leave_inventory_and_relationships_unchanged() {
        let (state, mut db, live, _rx) = fixture();
        db.characters.get_mut(&1).unwrap()["inventory"] =
            json!([{"id":"hoaHong","qty":3},{"id":"cuuCuuHong","qty":3,"locked":true}]);
        for data in [
            json!({"name":"Beta","item":"hoaHong","qty":0}),
            json!({"name":"Beta","item":"hoaHong","qty":1.5}),
            json!({"name":"Beta","item":"hoaHong","qty":100}),
            json!({"name":"Beta","item":"hoaHong","qty":4}),
            json!({"name":"Beta","item":"cuuCuuHong","qty":1}),
            json!({"name":"Beta","item":"linhThach","qty":1}),
            json!({"name":"Alpha","item":"hoaHong","qty":1}),
        ] {
            let before = db.characters.clone();
            assert!(act(&state, &mut db, &live, 1, "friendGift", data).is_err());
            assert_eq!(db.characters, before);
        }
        db.characters.get_mut(&2).unwrap()["friends"] = json!([]);
        let before = db.characters.clone();
        assert!(act(
            &state,
            &mut db,
            &live,
            1,
            "friendGift",
            json!({"name":"Beta","item":"hoaHong","qty":1})
        )
        .is_err());
        assert_eq!(db.characters, before);
    }

    #[test]
    fn public_free_action_gate_rejects_busy_dead_and_trial_without_spending() {
        let (state, mut db, live, _rx) = fixture();
        db.characters.get_mut(&1).unwrap()["inventory"] = json!([{"id":"hoaHong","qty":1}]);
        for case in 0..4 {
            let mut db = db.clone();
            let mut live = live.clone();
            match case {
                0 => live.get_mut(&1).unwrap().alive = false,
                1 => live.get_mut(&1).unwrap().action = "breakthrough".into(),
                2 => live.get_mut(&1).unwrap().action = "tribulation".into(),
                _ => db.characters.get_mut(&1).unwrap()["trial"] = json!({"id":"active"}),
            }
            for (cmd, data) in [
                (
                    "friendGift",
                    json!({"name":"Beta","item":"hoaHong","qty":1}),
                ),
                ("swornCreate", json!({"name":"Test"})),
            ] {
                let before = db.characters.clone();
                assert!(act(&state, &mut db, &live, 1, cmd, data).is_err());
                assert_eq!(db.characters, before);
            }
        }
    }

    #[test]
    fn legacy_friend_names_upgrade_to_ids_without_client_supplied_intimacy() {
        let (state, mut db, live, _rx) = fixture();
        db.characters.get_mut(&1).unwrap()["friends"] = json!(["Beta"]);
        db.characters.get_mut(&2).unwrap()["friends"] = json!(["Alpha"]);
        db.characters.get_mut(&1).unwrap()["inventory"] = json!([{"id":"hoaHong","qty":1}]);
        act(
            &state,
            &mut db,
            &live,
            1,
            "friendGift",
            json!({"name":"Beta","item":"hoaHong","qty":1,"intimacy":999999}),
        )
        .unwrap();
        assert_eq!(
            db.characters[&1]["friends"][0],
            json!({"aid":2,"name":"Beta","intimacy":1})
        );
        assert_eq!(
            db.characters[&2]["friends"][0],
            json!({"aid":1,"name":"Alpha","intimacy":1})
        );
    }

    #[test]
    fn public_name_normalization_and_display_width_are_enforced() {
        assert_eq!(valid_name("  Thie\u{0302}n Đạo  ").unwrap(), "Thiên Đạo");
        assert!(valid_name("天地玄黄宇").is_ok());
        assert!(valid_name("天地玄黄宇宙").is_err());
        for n in [
            "A",
            "abcdefghijk",
            "A  B",
            "<Ab>",
            "ＡＢ",
            "①②",
            "A\nB",
            "👑AB",
            "АБ",
            "⺀天",
        ] {
            assert!(valid_name(n).is_err(), "accepted {n}");
        }
    }

    #[test]
    fn creating_and_leaving_groups_charge_once_and_dissolve_at_one_member() {
        let (state, mut db, live, _rx) = fixture();
        act(
            &state,
            &mut db,
            &live,
            1,
            "swornCreate",
            json!({"name":"Thiên Đạo","members":[999]}),
        )
        .unwrap();
        assert_eq!(db.characters[&1]["linhThach"], 40000);
        assert_eq!(db.characters[&2]["linhThach"], 50000);
        assert_eq!(db.characters[&1]["svSworn"]["members"], json!([1, 2, 3]));
        let before = db.characters.clone();
        assert!(act(
            &state,
            &mut db,
            &live,
            1,
            "swornCreate",
            json!({"name":"Thiên Đạo"})
        )
        .is_err());
        assert_eq!(db.characters, before);
        act(&state, &mut db, &live, 2, "swornLeave", json!({})).unwrap();
        assert!(db.characters[&2]["svSworn"].is_null());
        assert_eq!(db.characters[&1]["svSworn"]["members"], json!([1, 3]));
        let packet = sworn_packet(&db, 1, &live);
        assert_eq!(packet["group"]["name"], "Thiên Đạo");
        assert_eq!(packet["group"]["members"].as_array().unwrap().len(), 2);
        act(&state, &mut db, &live, 1, "swornLeave", json!({})).unwrap();
        assert!(db.characters[&3]["svSworn"].is_null());
        assert_eq!(sworn_packet(&db, 3, &live), json!({"group":null}));
    }

    #[test]
    fn sworn_creation_checks_leader_reciprocal_friendship_party_sessions_and_range() {
        let (state, base, live, _rx) = fixture();
        let mut db = base.clone();
        assert!(act(
            &state,
            &mut db,
            &live,
            2,
            "swornCreate",
            json!({"name":"Test"})
        )
        .is_err());
        assert_eq!(db.characters, base.characters);
        for case in 0..8 {
            let mut db = base.clone();
            let mut online = live.clone();
            match case {
                0 => db.characters.get_mut(&2).unwrap()["friends"] = json!([]),
                1 => db.characters.get_mut(&2).unwrap()["friends"][0]["intimacy"] = json!(299),
                2 => db.characters.get_mut(&2).unwrap()["svParty"]["members"] = json!([1, 2]),
                3 => {
                    online.remove(&2);
                }
                4 => online.get_mut(&2).unwrap().room = "vanKhe:2".into(),
                5 => online.get_mut(&2).unwrap().x = 100.0,
                6 => online.get_mut(&2).unwrap().session = "expired".into(),
                _ => db.characters.get_mut(&1).unwrap()["linhThach"] = json!(9999),
            }
            let before = db.characters.clone();
            assert!(
                act(
                    &state,
                    &mut db,
                    &online,
                    1,
                    "swornCreate",
                    json!({"name":"Test"})
                )
                .is_err(),
                "case {case}"
            );
            assert_eq!(db.characters, before, "case {case}");
        }
    }

    #[test]
    fn sworn_name_uniqueness_is_case_insensitive_and_normalized() {
        let (state, mut db, live, _rx) = fixture();
        let n = "Thiên Đạo";
        db.characters.insert(
            9,
            json!({"name":"Other","svSworn":{"id":"old","name":n,"at":0,"members":[9,10]}}),
        );
        let before = db.characters.clone();
        assert!(act(
            &state,
            &mut db,
            &live,
            1,
            "swornCreate",
            json!({"name":"THIE\u{0302}N ĐẠO"})
        )
        .is_err());
        assert_eq!(db.characters, before);
    }

    #[test]
    fn shared_monster_bonus_needs_both_actual_credits_and_reciprocal_group_ids() {
        let (state, mut db, live, _rx) = fixture();
        act(
            &state,
            &mut db,
            &live,
            1,
            "swornCreate",
            json!({"name":"Test"}),
        )
        .unwrap();
        assert_eq!(shared_kill_bonus(&db, 1, &[1, 2, 3]), 0.02);
        assert_eq!(shared_kill_bonus(&db, 1, &[1, 1]), 0.0);
        assert_eq!(shared_kill_bonus(&db, 1, &[2, 3]), 0.0);
        assert_eq!(shared_kill_bonus(&db, 1, &[1, 99]), 0.0);
        db.characters.get_mut(&2).unwrap()["svSworn"]["id"] = json!("other");
        assert_eq!(shared_kill_bonus(&db, 1, &[1, 2]), 0.0);
        assert_eq!(shared_kill_bonus(&db, 1, &[1, 3]), 0.02);
        act(&state, &mut db, &live, 3, "swornLeave", json!({})).unwrap();
        assert_eq!(shared_kill_bonus(&db, 1, &[1, 3]), 0.0);
    }

    #[tokio::test]
    async fn gift_transaction_persists_both_sides_and_publishes_only_final_characters() {
        let (state, mut db, live, _rx) = fixture();
        db.characters.get_mut(&1).unwrap()["inventory"] =
            json!([{"uid":"rose","id":"hoaHong","qty":2}]);
        *state.db.write().await = db;
        let change = state
            .mutate_persisted_finalized(
                |db| {
                    transact(
                        &state,
                        db,
                        1,
                        "friendGift",
                        &json!({"name":"Beta","item":"hoaHong","qty":2}),
                        1000,
                        &live,
                    )
                },
                |db, change| finalize(db, change, &live),
            )
            .await
            .unwrap();
        let persisted: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(intimacy(&persisted.characters[&1], 2, "Beta"), Some(302));
        assert_eq!(intimacy(&persisted.characters[&2], 1, "Alpha"), Some(302));
        for id in [1, 2] {
            let me = &change
                .packets
                .iter()
                .find(|(who, k, _)| *who == id && *k == "me")
                .unwrap()
                .2;
            assert_eq!(me, &persisted.characters[&id]);
        }
    }

    #[tokio::test]
    async fn public_dispatch_and_reconnect_restore_the_committed_group_packet() {
        let (state, db, live, mut receivers) = fixture();
        let room = state.get_or_create_room("vanKhe", 1).await;
        {
            let mut room = room.write().await;
            for (id, p) in &live {
                let mut player = crate::state::test_support::player(*id, p.tx.clone());
                player.session_id = p.session.clone();
                player.name = name(&db.characters[id]).to_owned();
                player.x = p.x;
                player.y = p.y;
                room.players.insert(player.session_id.clone(), player);
            }
        }
        *state.db.write().await = db;
        assert!(
            handle(
                &state,
                1,
                &live[&1].tx,
                "swornCreate",
                &json!({"name":"Test"})
            )
            .await
        );
        for receiver in &mut receivers {
            let mut packets = vec![];
            while let Ok(raw) = receiver.try_recv() {
                packets.push(serde_json::from_str::<Value>(&raw).unwrap());
            }
            assert!(packets
                .iter()
                .any(|p| p["type"] == "sworn" && p["data"]["group"]["name"] == "Test"));
        }
        let saved: PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(saved.characters[&1]["linhThach"], 40000);
        assert_eq!(
            saved.characters[&1]["svSworn"],
            saved.characters[&2]["svSworn"]
        );
        *state.db.write().await = saved;
        state.active_sessions.remove(&2);
        restore(&state, 1, &live[&1].tx).await;
        let restored: Value = serde_json::from_str(&receivers[0].try_recv().unwrap()).unwrap();
        assert_eq!(restored["type"], "sworn");
        let members = restored["data"]["group"]["members"].as_array().unwrap();
        assert_eq!(members.len(), 3);
        let offline = members.iter().find(|p| p["name"] == "Beta").unwrap();
        assert_eq!(offline["online"], false);
        assert!(offline["map"].is_null());
        assert!(!handle(&state, 1, &live[&1].tx, "unknown", &json!({})).await);
    }
}
