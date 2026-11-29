//! Persistent friendship and party relationships used by combat and Gia Viên.
//! Public Friends/Invites/Side clients establish 50 friends, 5 party members,
//! 30-second party invitations, and the packet/command names below.
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use chrono::Utc;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::mpsc;

type Sender = mpsc::UnboundedSender<String>;

fn name(ch: &Value) -> &str {
    ch["name"].as_str().unwrap_or("")
}
fn party_id(ch: &Value) -> &str {
    ch["party"].as_str().unwrap_or("")
}
fn named(list: &Value, wanted: &str) -> bool {
    list.as_array().is_some_and(|a| {
        a.iter()
            .any(|v| v.as_str() == Some(wanted) || v["name"].as_str() == Some(wanted))
    })
}
fn rows(ch: &Value, key: &str) -> Vec<Value> {
    ch[key].as_array().cloned().unwrap_or_default()
}
fn account_named(db: &PersistentDb, wanted: &str) -> anyhow::Result<u64> {
    db.characters
        .iter()
        .find(|(_, ch)| name(ch) == wanted)
        .map(|(id, _)| *id)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy đạo hữu này."))
}

fn members(ch: &Value) -> Vec<u64> {
    ch["svParty"]["members"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_u64)
        .collect()
}
fn party_record(db: &PersistentDb, owner: u64) -> Value {
    db.characters
        .get(&owner)
        .filter(|ch| !party_id(ch).is_empty())
        .map(|ch| ch["svParty"].clone())
        .filter(Value::is_object)
        .unwrap_or(Value::Null)
}
fn write_party(db: &mut PersistentDb, record: &Value) {
    for id in record["members"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_u64)
    {
        if let Some(ch) = db.characters.get_mut(&id) {
            ch["party"] = record["id"].clone();
            ch["svParty"] = record.clone();
        }
    }
}
// Pending invitations belong to a particular leadership lifecycle. Solo invites
// are rebased only when that leader forms their first party, never after a swap.
fn rebase_solo_invites(db: &mut PersistentDb, leader: u64, party: &str, now: i64) {
    for ch in db.characters.values_mut() {
        let mut invites = rows(ch, "svSocialInvites");
        let mut changed = false;
        for invite in &mut invites {
            if invite["leader"].as_u64() == Some(leader)
                && invite["party"].as_str() == Some("")
                && invite["expires"].as_i64().unwrap_or(0) > now
            {
                invite["party"] = json!(party);
                changed = true;
            }
        }
        if changed {
            ch["svSocialInvites"] = json!(invites);
        }
    }
}

fn invalidate_leader_invites(db: &mut PersistentDb, leader: u64) {
    for ch in db.characters.values_mut() {
        let mut invites = rows(ch, "svSocialInvites");
        let old_len = invites.len();
        invites.retain(|invite| invite["leader"].as_u64() != Some(leader));
        if invites.len() != old_len {
            ch["svSocialInvites"] = json!(invites);
        }
    }
}

fn remove_member(db: &mut PersistentDb, member: u64) -> Vec<u64> {
    let record = party_record(db, member);
    let old = members(db.characters.get(&member).unwrap_or(&Value::Null));
    invalidate_leader_invites(db, member);
    if let Some(ch) = db.characters.get_mut(&member) {
        ch["party"] = Value::Null;
        ch["svParty"] = Value::Null;
        ch["svLfg"] = Value::Null;
    }
    let remaining = old
        .iter()
        .copied()
        .filter(|id| *id != member)
        .collect::<Vec<_>>();
    if !remaining.is_empty() {
        let mut next = record;
        next["members"] = json!(remaining);
        if next["leader"].as_u64() == Some(member) {
            next["leader"] = json!(remaining[0]);
            next["summon"] = json!(false);
        }
        write_party(db, &next);
    }
    old
}

#[derive(Default)]
struct Change {
    affected: Vec<u64>,
    invite: Option<(u64, Value)>,
}

fn transact(
    db: &mut PersistentDb,
    who: u64,
    cmd: &str,
    data: &Value,
    now: i64,
    online: &HashMap<u64, Sender>,
) -> anyhow::Result<Change> {
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    let actor_name = name(&actor).to_owned();
    let mut change = Change {
        affected: vec![who],
        ..Default::default()
    };
    match cmd {
        "friendAdd" => {
            let other = account_named(db, data["name"].as_str().unwrap_or(""))?;
            anyhow::ensure!(other != who, "Không thể kết bạn với chính mình.");
            let target = &db.characters[&other];
            anyhow::ensure!(
                rows(&actor, "friends").len() < 50 && rows(target, "friends").len() < 50,
                "Danh sách bạn bè đã đầy."
            );
            anyhow::ensure!(!named(&actor["friends"], name(target)), "Đã là bạn bè.");
            anyhow::ensure!(
                !named(&target["svFriendRequests"], &actor_name),
                "Đã gửi lời mời kết bạn."
            );
            let mut requests = rows(target, "svFriendRequests");
            anyhow::ensure!(requests.len() < 50, "Danh sách lời mời của đạo hữu đã đầy.");
            requests.push(json!({"name":actor_name,"at":now}));
            db.characters.get_mut(&other).unwrap()["svFriendRequests"] = json!(requests);
            change.affected.push(other);
            change.invite = Some((
                other,
                json!({"kind":"friend","from":actor_name,"expires":now.saturating_add(30000)}),
            ));
        }
        "friendRemove" => {
            let other = account_named(db, data["name"].as_str().unwrap_or(""))?;
            let other_name = name(&db.characters[&other]).to_owned();
            anyhow::ensure!(
                named(&actor["friends"], &other_name),
                "Đạo hữu này không có trong danh sách bạn."
            );
            for (id, wanted) in [(who, other_name.as_str()), (other, actor_name.as_str())] {
                let ch = db.characters.get_mut(&id).unwrap();
                ch["friends"] = json!(rows(ch, "friends")
                    .into_iter()
                    .filter(|v| v.as_str() != Some(wanted) && v["name"].as_str() != Some(wanted))
                    .collect::<Vec<_>>());
            }
            change.affected.push(other);
        }
        "partyInvite" | "partyAsk" | "lfgApply" => {
            let other = account_named(db, data["name"].as_str().unwrap_or(""))?;
            anyhow::ensure!(
                other != who && online.contains_key(&other),
                "Đạo hữu này không trực tuyến."
            );
            let (leader, joiner, kind) = if cmd == "partyInvite" {
                (who, other, "party")
            } else {
                (other, who, "apply")
            };
            let leader_ch = &db.characters[&leader];
            let joiner_ch = &db.characters[&joiner];
            anyhow::ensure!(party_id(joiner_ch).is_empty(), "Đạo hữu đã có tổ đội.");
            let record = party_record(db, leader);
            anyhow::ensure!(
                record.is_null() || record["leader"].as_u64() == Some(leader),
                "Chỉ đội trưởng có thể mời vào đội."
            );
            anyhow::ensure!(members(leader_ch).len() < 5, "Tổ đội đã đủ năm người.");
            let receiver = if kind == "party" { joiner } else { leader };
            let mut invites = rows(&db.characters[&receiver], "svSocialInvites");
            invites.retain(|v| {
                v["expires"].as_i64().unwrap_or(0) > now
                    && !(v["kind"] == kind && v["from"] == actor_name)
            });
            anyhow::ensure!(invites.len() < 50, "Đạo hữu đang có quá nhiều lời mời.");
            let invite = json!({"kind":kind,"from":actor_name,"expires":now.saturating_add(30000),"leader":leader,"joiner":joiner,"party":party_id(leader_ch)});
            invites.push(invite.clone());
            db.characters.get_mut(&receiver).unwrap()["svSocialInvites"] = json!(invites);
            change.affected.push(receiver);
            change.invite = Some((
                receiver,
                json!({"kind":kind,"from":actor_name,"expires":invite["expires"]}),
            ));
        }
        "inviteReply" if data["kind"] == "friend" => {
            let from = data["from"].as_str().unwrap_or("");
            let other = account_named(db, from)?;
            anyhow::ensure!(
                named(&actor["svFriendRequests"], from),
                "Không có lời mời kết bạn này."
            );
            if data["accept"] == true {
                anyhow::ensure!(
                    who != other
                        && rows(&actor, "friends").len() < 50
                        && rows(&db.characters[&other], "friends").len() < 50,
                    "Danh sách bạn bè đã đầy."
                );
                for (id, friend_id, friend_name) in
                    [(who, other, from), (other, who, actor_name.as_str())]
                {
                    let ch = db.characters.get_mut(&id).unwrap();
                    let mut friends = rows(ch, "friends");
                    if !named(&ch["friends"], friend_name) {
                        friends.push(json!({"aid":friend_id,"name":friend_name,"intimacy":0}));
                    }
                    ch["friends"] = json!(friends);
                }
            }
            let ch = db.characters.get_mut(&who).unwrap();
            ch["svFriendRequests"] = json!(rows(ch, "svFriendRequests")
                .into_iter()
                .filter(|v| v["name"] != from)
                .collect::<Vec<_>>());
            let ch = db.characters.get_mut(&other).unwrap();
            ch["svFriendRequests"] = json!(rows(ch, "svFriendRequests")
                .into_iter()
                .filter(|v| v["name"] != actor_name)
                .collect::<Vec<_>>());
            change.affected.push(other);
        }
        "inviteReply" => {
            let kind = data["kind"].as_str().unwrap_or("");
            let from = data["from"].as_str().unwrap_or("");
            let mut invites = rows(&actor, "svSocialInvites");
            let idx = invites
                .iter()
                .position(|v| {
                    v["kind"] == kind
                        && v["from"] == from
                        && v["expires"].as_i64().unwrap_or(0) > now
                })
                .ok_or_else(|| anyhow::anyhow!("Lời mời đã hết hạn hoặc không tồn tại."))?;
            let invite = invites.remove(idx);
            let mut joined = None;
            if data["accept"] == true {
                let leader = invite["leader"]
                    .as_u64()
                    .ok_or_else(|| anyhow::anyhow!("Lời mời không hợp lệ."))?;
                let joiner = invite["joiner"]
                    .as_u64()
                    .ok_or_else(|| anyhow::anyhow!("Lời mời không hợp lệ."))?;
                anyhow::ensure!(
                    online.contains_key(&leader) && online.contains_key(&joiner),
                    "Thành viên đã ngoại tuyến."
                );
                let leader_ch = db
                    .characters
                    .get(&leader)
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy đội trưởng."))?;
                let joiner_ch = db
                    .characters
                    .get(&joiner)
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy thành viên."))?;
                anyhow::ensure!(
                    party_id(joiner_ch).is_empty()
                        && party_id(leader_ch) == invite["party"].as_str().unwrap_or(""),
                    "Tổ đội đã thay đổi kể từ lúc gửi lời mời."
                );
                let mut record = party_record(db, leader);
                let mut ids = members(leader_ch);
                let formed = record.is_null();
                anyhow::ensure!(
                    record.is_null() || record["leader"].as_u64() == Some(leader),
                    "Người mời không còn là đội trưởng."
                );
                if record.is_null() {
                    record = json!({"id":uuid::Uuid::new_v4().to_string(),"leader":leader,"members":[leader],"summon":false});
                    ids.push(leader);
                }
                anyhow::ensure!(
                    ids.len() < 5 && !ids.contains(&joiner),
                    "Tổ đội đã đủ năm người."
                );
                ids.push(joiner);
                record["members"] = json!(ids);
                write_party(db, &record);
                joined = Some((
                    leader,
                    joiner,
                    formed,
                    record["id"].as_str().unwrap_or("").to_owned(),
                ));
                change.affected.extend(ids);
            }
            db.characters.get_mut(&who).unwrap()["svSocialInvites"] = json!(invites);
            if let Some((leader, joiner, formed, party)) = joined {
                if formed {
                    rebase_solo_invites(db, leader, &party, now);
                }
                // A former solo recruiter cannot revive old invitations after
                // joining another leader and subsequently leaving that party.
                invalidate_leader_invites(db, joiner);
                db.characters.get_mut(&joiner).unwrap()["svLfg"] = Value::Null;
            }
        }
        "partyLeave" => {
            anyhow::ensure!(!party_id(&actor).is_empty(), "Chưa có tổ đội.");
            change.affected.extend(remove_member(db, who));
        }
        "partySummon" => {
            let mut record = party_record(db, who);
            anyhow::ensure!(
                record["leader"].as_u64() == Some(who),
                "Chỉ đội trưởng có thể đổi triệu tập."
            );
            let on = data["on"]
                .as_bool()
                .ok_or_else(|| anyhow::anyhow!("Trạng thái triệu tập không hợp lệ."))?;
            record["summon"] = json!(on);
            write_party(db, &record);
            change.affected.extend(members(&actor));
        }
        "partyKick" | "partyLead" => {
            let other = account_named(db, data["name"].as_str().unwrap_or(""))?;
            let mut record = party_record(db, who);
            let ids = members(&actor);
            anyhow::ensure!(
                record["leader"].as_u64() == Some(who),
                "Chỉ đội trưởng có thể thực hiện."
            );
            anyhow::ensure!(
                other != who && ids.contains(&other),
                "Thành viên không hợp lệ."
            );
            if cmd == "partyKick" {
                change.affected.extend(remove_member(db, other));
            } else {
                invalidate_leader_invites(db, who);
                invalidate_leader_invites(db, other);
                for id in [who, other] {
                    db.characters.get_mut(&id).unwrap()["svLfg"] = Value::Null;
                }
                record["leader"] = json!(other);
                record["summon"] = json!(false);
                write_party(db, &record);
                change.affected.extend(ids);
            }
        }
        "lfgPost" => {
            let goal = data["goal"].as_str().unwrap_or("").trim();
            let note = data["note"]
                .as_str()
                .unwrap_or("")
                .trim()
                .chars()
                .filter(|c| !c.is_control())
                .take(100)
                .collect::<String>();
            anyhow::ensure!(
                !goal.is_empty() && goal.len() <= 80,
                "Mục tiêu tìm đội không hợp lệ."
            );
            let record = party_record(db, who);
            anyhow::ensure!(
                record.is_null() || record["leader"].as_u64() == Some(who),
                "Chỉ đội trưởng được đăng tìm đội."
            );
            db.characters.get_mut(&who).unwrap()["svLfg"] =
                json!({"goal":goal,"note":note,"at":now});
        }
        "lfgCancel" => {
            db.characters.get_mut(&who).unwrap()["svLfg"] = Value::Null;
        }
        "enemyRemove" => {
            let wanted = data["name"].as_str().unwrap_or("");
            let ch = db.characters.get_mut(&who).unwrap();
            for key in ["foes", "enemies"] {
                ch[key] = json!(rows(ch, key)
                    .into_iter()
                    .filter(|v| v.as_str() != Some(wanted) && v["name"].as_str() != Some(wanted))
                    .collect::<Vec<_>>());
            }
        }
        _ => anyhow::bail!("Lệnh quan hệ chưa được hỗ trợ."),
    }
    change.affected.sort_unstable();
    change.affected.dedup();
    Ok(change)
}

fn person(db: &PersistentDb, ch: &Value, online: &HashMap<u64, Sender>, aid: u64) -> Value {
    let mut p = json!({"aid":aid,"name":ch["name"],"sect":ch["sect"],"realm":ch["realm"],"layer":ch["layer"],
        "gender":ch["appearance"]["gender"],"hp":ch["hp"],"maxHp":ch["stats"]["maxHp"],
        "online":online.contains_key(&aid),"party":!party_id(ch).is_empty(),"lastSeen":ch["lastSeen"]});
    if online.contains_key(&aid) {
        p["map"] = ch["map"].clone();
    }
    let _ = db;
    p
}
/// The native social window derives mentor/partner relationships from these
/// friend rows, including after other social handlers refresh the list.
pub(crate) fn friends_snapshot(db: &PersistentDb, who: u64, maps: &HashMap<u64, String>) -> Value {
    let Some(ch) = db.characters.get(&who) else {
        return json!({"list":[],"reqs":[]});
    };
    let mut list = rows(ch, "friends")
        .iter()
        .filter_map(|entry| {
            let id = entry["aid"]
                .as_u64()
                .filter(|id| db.characters.contains_key(id))
                .or_else(|| {
                    account_named(db, entry.as_str().or_else(|| entry["name"].as_str())?).ok()
                })?;
            let other = &db.characters[&id];
            let mut p = social_person(other, id, maps);
            p["intimacy"] = json!(entry["intimacy"].as_i64().unwrap_or(0));
            add_friend_roles(&mut p, ch, who, other, id);
            Some(p)
        })
        .collect::<Vec<_>>();
    list.sort_by(|a, b| {
        b["online"]
            .as_bool()
            .cmp(&a["online"].as_bool())
            .then_with(|| a["name"].as_str().cmp(&b["name"].as_str()))
    });
    let reqs = rows(ch, "svFriendRequests")
        .iter()
        .filter_map(|entry| {
            let id = account_named(db, entry["name"].as_str()?).ok()?;
            Some(social_person(&db.characters[&id], id, maps))
        })
        .collect::<Vec<_>>();
    json!({"list":list,"reqs":reqs})
}

fn social_person(ch: &Value, aid: u64, maps: &HashMap<u64, String>) -> Value {
    let mut p = json!({"aid":aid,"name":ch["name"],"sect":ch["sect"],"realm":ch["realm"],"layer":ch["layer"],
        "gender":ch["appearance"]["gender"],"hp":ch["hp"],"maxHp":ch["stats"]["maxHp"],
        "online":maps.contains_key(&aid),"party":!party_id(ch).is_empty(),"lastSeen":ch["lastSeen"]});
    if let Some(map) = maps.get(&aid) {
        p["map"] = json!(map);
    }
    p
}

pub(crate) fn add_friend_roles(p: &mut Value, ch: &Value, who: u64, other: &Value, id: u64) {
    if ch["mentor"]["master"].as_u64() == Some(id) {
        p["mentor"] = json!("master");
    } else if other["mentor"]["master"].as_u64() == Some(who) {
        p["mentor"] = json!("pupil");
    } else if ch["mentor"]["masterDone"].as_u64() == Some(id) {
        p["mentor"] = json!("masterDone");
    } else if ch["mentor"]["pupilsDone"].as_array().is_some_and(|ids| ids.iter().any(|v| v.as_u64() == Some(id))) {
        p["mentor"] = json!("pupilDone");
    }
    p["bond"] = json!(
        ch["partner"].as_str() == Some(name(other)) && other["partner"].as_str() == Some(name(ch))
    );
}

fn friends_packet(db: &PersistentDb, who: u64, online: &HashMap<u64, Sender>) -> Value {
    let maps = online
        .keys()
        .filter_map(|id| {
            db.characters
                .get(id)
                .map(|ch| (*id, ch["map"].as_str().unwrap_or("").to_owned()))
        })
        .collect();
    friends_snapshot(db, who, &maps)
}

pub(crate) fn partner_day(ch: &Value, now: i64) -> Value {
    let today = chrono::DateTime::from_timestamp_millis(now + 25_200_000)
        .unwrap()
        .format("%Y-%m-%d")
        .to_string();
    if ch["partnerDay"]["day"] == today {
        return ch["partnerDay"].clone();
    }
    let old = &ch["svPartner"];
    json!({"day":today,"kills":0,
        "gift":old["day"] == today && old["gift"] == true,
        "done":old["day"] == today && old["daily"] == true})
}

/// Called only from the authoritative credited monster reward path.
pub(crate) fn record_partner_kill(ch: &mut Value, now: i64) {
    let near_at = ch["svPartnerDailyNearAt"].as_i64().unwrap_or(0);
    if ch["partner"].as_str().is_none_or(str::is_empty)
        || near_at <= 0
        || now < near_at
        || now - near_at > 2_000
    {
        return;
    }
    let mut progress = partner_day(ch, now);
    progress["kills"] = json!((progress["kills"].as_i64().unwrap_or(0).max(0) + 1).min(30));
    ch["partnerDay"] = progress;
}
fn party_packet(db: &PersistentDb, who: u64, online: &HashMap<u64, Sender>) -> Value {
    let record = party_record(db, who);
    if record.is_null() {
        return Value::Null;
    }
    let ids = members(&db.characters[&who]);
    json!({"id":record["id"],"leader":record["leader"].as_u64().and_then(|id|db.characters.get(&id)).map(name),
        "summon":record["summon"].as_bool().unwrap_or(false),"members":ids.iter().filter_map(|id|db.characters.get(id).map(|ch|person(db,ch,online,*id))).collect::<Vec<_>>()})
}

async fn online(state: &AppState) -> HashMap<u64, Sender> {
    let mut result = HashMap::new();
    let rooms = state
        .rooms
        .iter()
        .map(|r| r.value().clone())
        .collect::<Vec<_>>();
    for room in rooms {
        let r = room.read().await;
        for p in r.players.values() {
            if state
                .active_sessions
                .get(&p.account_id)
                .is_some_and(|s| s.value() == &p.session_id)
            {
                result.insert(p.account_id, p.tx.clone());
            }
        }
    }
    result
}

pub async fn handle(state: &Arc<AppState>, who: u64, tx: &Sender, cmd: &str, data: &Value) -> bool {
    if !matches!(
        cmd,
        "friendList"
            | "friendAdd"
            | "friendRemove"
            | "partyInvite"
            | "partyAsk"
            | "partyLeave"
            | "partySummon"
            | "partyKick"
            | "partyLead"
            | "inviteReply"
            | "lfgList"
            | "lfgPost"
            | "lfgCancel"
            | "lfgApply"
            | "enemyRemove"
    ) || (cmd == "inviteReply"
        && !matches!(data["kind"].as_str(), Some("friend" | "party" | "apply")))
    {
        return false;
    }
    let online = online(state).await;
    if cmd == "friendList" {
        let db = state.db.read().await;
        send_room_msg(tx, "friends", friends_packet(&db, who, &online));
        return true;
    }
    if cmd == "lfgList" {
        let db = state.db.read().await;
        send_lfg(&db, who, tx, &online);
        return true;
    }
    let outcome = state
        .mutate_persisted(|db| transact(db, who, cmd, data, Utc::now().timestamp_millis(), &online))
        .await;
    match outcome {
        Ok(change) => {
            let db = state.db.read().await;
            for id in change.affected {
                let target = if id == who { Some(tx) } else { online.get(&id) };
                if let Some(target) = target {
                    send_room_msg(target, "friends", friends_packet(&db, id, &online));
                    send_room_msg(target, "party", party_packet(&db, id, &online));
                    if let Some(ch) = db.characters.get(&id) {
                        send_room_msg(target, "me", json!({"party":ch["party"]}));
                    }
                }
            }
            if let Some((id, invite)) = change.invite {
                if let Some(target) = online.get(&id) {
                    send_room_msg(target, "invite", invite);
                }
            }
            if cmd.starts_with("lfg") {
                send_lfg(&db, who, tx, &online);
            }
        }
        Err(e) => reject_action(tx, &e.to_string()),
    }
    true
}

fn send_lfg(db: &PersistentDb, who: u64, tx: &Sender, online: &HashMap<u64, Sender>) {
    let mut list = db
        .characters
        .iter()
        .filter(|(id, ch)| {
            online.contains_key(id)
                && ch["svLfg"].is_object()
                && members(ch).len() < 5
                && (party_id(ch).is_empty() || ch["svParty"]["leader"].as_u64() == Some(**id))
        })
        .map(|(id, ch)| {
            let mut p = person(db, ch, online, *id);
            for key in ["goal", "note", "at"] {
                p[key] = ch["svLfg"][key].clone();
            }
            p["n"] = json!(members(ch).len().max(1));
            p
        })
        .collect::<Vec<_>>();
    list.sort_by(|a, b| {
        b["at"]
            .as_i64()
            .cmp(&a["at"].as_i64())
            .then_with(|| a["name"].as_str().cmp(&b["name"].as_str()))
    });
    send_room_msg(
        tx,
        "lfg",
        json!({"list":list,"mine":db.characters.get(&who).is_some_and(|ch|ch["svLfg"].is_object())}),
    );
}

/// Restore the social views after reconnect, without replaying old invites.
pub async fn restore(state: &Arc<AppState>, who: u64, tx: &Sender) {
    let online = online(state).await;
    let db = state.db.read().await;
    send_room_msg(tx, "friends", friends_packet(&db, who, &online));
    send_room_msg(tx, "party", party_packet(&db, who, &online));
}

/// Resolve authoritative party identity for support/PvP; room membership is
/// checked separately so stale entries cannot grant cross-instance effects.
pub(crate) fn same_party(a: &Value, b: &Value) -> bool {
    let id = party_id(a);
    !id.is_empty() && id == party_id(b)
}

#[cfg(test)]
mod lifecycle_regression_tests {
    use super::*;

    fn fixture() -> (PersistentDb, HashMap<u64, Sender>) {
        let mut db = PersistentDb::default();
        let mut online = HashMap::new();
        for (id, name) in [(1, "Alpha"), (2, "Beta"), (3, "Gamma")] {
            db.characters.insert(
                id,
                json!({"name":name,"friends":[],"party":null,"svParty":null}),
            );
            let (tx, _rx) = mpsc::unbounded_channel();
            online.insert(id, tx);
        }
        (db, online)
    }

    fn act(
        db: &mut PersistentDb,
        online: &HashMap<u64, Sender>,
        who: u64,
        cmd: &str,
        data: Value,
    ) -> anyhow::Result<Change> {
        transact(db, who, cmd, &data, 1_000, online)
    }

    fn invite(db: &mut PersistentDb, online: &HashMap<u64, Sender>, name: &str) {
        act(db, online, 1, "partyInvite", json!({"name":name})).unwrap();
    }

    fn accept(
        db: &mut PersistentDb,
        online: &HashMap<u64, Sender>,
        who: u64,
        from: &str,
        kind: &str,
    ) -> anyhow::Result<Change> {
        act(
            db,
            online,
            who,
            "inviteReply",
            json!({"kind":kind,"from":from,"accept":true}),
        )
    }

    fn form_two_with_standing_invite(db: &mut PersistentDb, online: &HashMap<u64, Sender>) {
        invite(db, online, "Beta");
        invite(db, online, "Gamma");
        accept(db, online, 2, "Alpha", "party").unwrap();
    }

    #[test]
    fn multiple_solo_invitations_join_the_same_party() {
        let (mut db, online) = fixture();
        form_two_with_standing_invite(&mut db, &online);
        let first_party = party_id(&db.characters[&1]).to_owned();
        accept(&mut db, &online, 3, "Alpha", "party").unwrap();
        assert!(!first_party.is_empty());
        for id in [1, 2, 3] {
            assert_eq!(party_id(&db.characters[&id]), first_party);
            assert_eq!(members(&db.characters[&id]), vec![1, 2, 3]);
        }
    }

    #[test]
    fn multiple_solo_applications_join_the_same_party() {
        let (mut db, online) = fixture();
        for who in [2, 3] {
            act(&mut db, &online, who, "partyAsk", json!({"name":"Alpha"})).unwrap();
        }
        accept(&mut db, &online, 1, "Beta", "apply").unwrap();
        accept(&mut db, &online, 1, "Gamma", "apply").unwrap();
        assert_eq!(members(&db.characters[&1]), vec![1, 2, 3]);
    }

    #[test]
    fn solo_invitation_does_not_revive_after_joining_and_leaving_another_party() {
        let (mut db, online) = fixture();
        invite(&mut db, &online, "Gamma");
        act(&mut db, &online, 2, "partyInvite", json!({"name":"Alpha"})).unwrap();
        accept(&mut db, &online, 1, "Beta", "party").unwrap();
        act(&mut db, &online, 1, "partyLeave", json!({})).unwrap();
        assert!(accept(&mut db, &online, 3, "Alpha", "party").is_err());
        assert!(party_id(&db.characters[&3]).is_empty());
    }

    #[test]
    fn standing_invitation_is_invalid_after_leader_leaves() {
        let (mut db, online) = fixture();
        form_two_with_standing_invite(&mut db, &online);
        act(&mut db, &online, 1, "partyLeave", json!({})).unwrap();
        assert!(accept(&mut db, &online, 3, "Alpha", "party").is_err());
        assert_eq!(members(&db.characters[&2]), vec![2]);
    }

    #[test]
    fn standing_invitation_does_not_revive_when_leadership_returns() {
        let (mut db, online) = fixture();
        form_two_with_standing_invite(&mut db, &online);
        act(&mut db, &online, 1, "partyLead", json!({"name":"Beta"})).unwrap();
        act(&mut db, &online, 2, "partyLead", json!({"name":"Alpha"})).unwrap();
        assert!(accept(&mut db, &online, 3, "Alpha", "party").is_err());
        assert_eq!(members(&db.characters[&1]), vec![1, 2]);
    }

    #[test]
    fn standing_invitation_is_invalid_after_disband_and_recreate() {
        let (mut db, online) = fixture();
        form_two_with_standing_invite(&mut db, &online);
        let old_party = party_id(&db.characters[&1]).to_owned();
        act(&mut db, &online, 2, "partyLeave", json!({})).unwrap();
        act(&mut db, &online, 1, "partyLeave", json!({})).unwrap();
        invite(&mut db, &online, "Beta");
        accept(&mut db, &online, 2, "Alpha", "party").unwrap();
        assert_ne!(party_id(&db.characters[&1]), old_party);
        assert!(accept(&mut db, &online, 3, "Alpha", "party").is_err());
    }

    #[test]
    fn recruitment_is_cleared_on_join_and_leadership_transfer() {
        let (mut db, online) = fixture();
        for who in [1, 2] {
            act(
                &mut db,
                &online,
                who,
                "lfgPost",
                json!({"goal":"daily","note":"three players"}),
            )
            .unwrap();
        }
        invite(&mut db, &online, "Beta");
        accept(&mut db, &online, 2, "Alpha", "party").unwrap();
        assert!(db.characters[&2]["svLfg"].is_null());
        assert!(db.characters[&1]["svLfg"].is_object());
        act(&mut db, &online, 1, "partyLead", json!({"name":"Beta"})).unwrap();
        assert!(db.characters[&1]["svLfg"].is_null());
        assert!(db.characters[&2]["svLfg"].is_null());
    }

    #[test]
    fn legacy_nonleader_recruitment_is_hidden_from_the_board() {
        let (mut db, online) = fixture();
        form_two_with_standing_invite(&mut db, &online);
        for who in [1, 2] {
            db.characters.get_mut(&who).unwrap()["svLfg"] =
                json!({"goal":"daily","note":"legacy","at":1000});
        }
        let (tx, mut rx) = mpsc::unbounded_channel();
        send_lfg(&db, 3, &tx, &online);
        let packet = rx.try_recv().unwrap();
        assert!(
            packet.contains("Alpha"),
            "the actual leader remains listed: {packet}"
        );
        assert!(
            !packet.contains("Beta"),
            "a nonleader must not remain listed: {packet}"
        );
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;
    async fn fixture() -> (Arc<AppState>, HashMap<u64, Sender>) {
        let s = test_support::state();
        let mut on = HashMap::new();
        for id in 1..=7 {
            let ch = s
                .build_new_character(id, &format!("P{id}"), "thaiHu", &json!({}), "kim")
                .await;
            s.db.write().await.characters.insert(id, ch);
            let (tx, _) = mpsc::unbounded_channel();
            on.insert(id, tx);
        }
        (s, on)
    }
    #[tokio::test]
    async fn friendship_requires_real_request_is_mutual_and_survives_reload() {
        let (s, on) = fixture().await;
        let now = 1000;
        assert!(s
            .mutate_persisted(|db| transact(
                db,
                2,
                "inviteReply",
                &json!({"kind":"friend","from":"P1","accept":true}),
                now,
                &on
            ))
            .await
            .is_err());
        s.mutate_persisted(|db| transact(db, 1, "friendAdd", &json!({"name":"P2"}), now, &on))
            .await
            .unwrap();
        s.mutate_persisted(|db| {
            transact(
                db,
                2,
                "inviteReply",
                &json!({"kind":"friend","from":"P1","accept":true}),
                now + 60000,
                &on,
            )
        })
        .await
        .unwrap();
        let db = s.db.read().await;
        assert!(named(&db.characters[&1]["friends"], "P2"));
        assert!(named(&db.characters[&2]["friends"], "P1"));
        drop(db);
        let reloaded = AppState::load(s.base_dir.clone()).unwrap();
        assert!(named(
            &reloaded.db.read().await.characters[&2]["friends"],
            "P1"
        ));
        s.mutate_persisted(|db| transact(db, 1, "friendRemove", &json!({"name":"P2"}), now, &on))
            .await
            .unwrap();
        assert!(!named(&s.db.read().await.characters[&2]["friends"], "P1"));
    }
    #[tokio::test]
    async fn party_invites_expire_cap_at_five_and_reject_member_privilege_escalation() {
        let (s, on) = fixture().await;
        let mut db = s.db.write().await;
        transact(&mut db, 1, "partyInvite", &json!({"name":"P2"}), 1000, &on).unwrap();
        assert!(transact(
            &mut db,
            2,
            "inviteReply",
            &json!({"kind":"party","from":"P1","accept":true}),
            31000,
            &on
        )
        .is_err());
        for id in 2..=5 {
            transact(
                &mut db,
                1,
                "partyInvite",
                &json!({"name":format!("P{id}")}),
                40000,
                &on,
            )
            .unwrap();
            transact(
                &mut db,
                id,
                "inviteReply",
                &json!({"kind":"party","from":"P1","accept":true}),
                40001,
                &on,
            )
            .unwrap();
        }
        assert_eq!(members(&db.characters[&1]).len(), 5);
        assert!(same_party(&db.characters[&1], &db.characters[&5]));
        assert!(transact(&mut db, 1, "partyInvite", &json!({"name":"P6"}), 40002, &on).is_err());
        assert!(transact(&mut db, 2, "partyKick", &json!({"name":"P1"}), 40002, &on).is_err());
        assert!(transact(&mut db, 2, "partySummon", &json!({"on":true}), 40002, &on).is_err());
        transact(&mut db, 1, "partySummon", &json!({"on":true}), 40002, &on).unwrap();
        assert!(db
            .characters
            .values()
            .filter(|ch| !party_id(ch).is_empty())
            .all(|ch| ch["svParty"]["summon"] == true));
        transact(&mut db, 1, "partyLead", &json!({"name":"P2"}), 40002, &on).unwrap();
        assert_eq!(party_record(&db, 1)["summon"], false);
        assert!(transact(&mut db, 1, "partyKick", &json!({"name":"P3"}), 40002, &on).is_err());
        transact(&mut db, 2, "partyKick", &json!({"name":"P3"}), 40002, &on).unwrap();
        assert!(party_id(&db.characters[&3]).is_empty());
        transact(&mut db, 2, "partyLeave", &json!({}), 40002, &on).unwrap();
        assert_eq!(party_record(&db, 1)["leader"], 1);
        let packet = party_packet(&db, 1, &on);
        assert_eq!(packet["leader"], "P1");
        assert_eq!(packet["members"].as_array().unwrap().len(), 3);
    }
    #[tokio::test]
    async fn stale_acceptance_and_failed_persistence_leave_relationships_unchanged() {
        let (s, on) = fixture().await;
        let mut db = s.db.write().await;
        transact(&mut db, 1, "partyInvite", &json!({"name":"P2"}), 1000, &on).unwrap();
        transact(&mut db, 3, "partyInvite", &json!({"name":"P1"}), 1000, &on).unwrap();
        transact(
            &mut db,
            1,
            "inviteReply",
            &json!({"kind":"party","from":"P3","accept":true}),
            1001,
            &on,
        )
        .unwrap();
        assert!(transact(
            &mut db,
            2,
            "inviteReply",
            &json!({"kind":"party","from":"P1","accept":true}),
            1002,
            &on
        )
        .is_err());
        assert!(party_id(&db.characters[&2]).is_empty());
        let before = db.characters.clone();
        drop(db);
        std::fs::create_dir(s.data_dir.join("runtime_db.json.tmp")).unwrap();
        assert!(s
            .mutate_persisted(|db| transact(db, 4, "friendAdd", &json!({"name":"P5"}), 1000, &on))
            .await
            .is_err());
        assert_eq!(s.db.read().await.characters, before);
    }
}
