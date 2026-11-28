use crate::state::{AppState, MapRoom};
use crate::ws::{broadcast_room_packet, reject_action, send_room_msg, serialize_player_entity};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

#[path = "garden.rs"]
mod garden;
#[path = "companion_lifecycle.rs"]
mod lifecycle;

pub fn garden_modifiers(ch: &Value) -> std::collections::HashMap<String, f64> {
    let mut sum = garden::modifiers(ch);
    for (key, value) in lifecycle::modifiers(ch) {
        *sum.entry(key).or_default() += value;
    }
    sum
}

pub(crate) fn use_companion_item(
    state: &AppState,
    ch: &mut Value,
    id: &str,
    n: i64,
    now: i64,
) -> anyhow::Result<bool> {
    lifecycle::use_item(state, ch, id, n, now)
}

pub(crate) fn tick_companions(
    state: &AppState,
    room: &mut MapRoom,
    characters: &mut std::collections::HashMap<u64, Value>,
    now: i64,
) {
    lifecycle::tick(state, room, characters, now);
}

/// Extra meditation rate from personal Linh Uẩn, the garden's Tĩnh Thất
/// and other meditators on its bát quái plate. All positions and instance
/// membership come from authoritative room entities and character saves.
pub(crate) fn garden_meditation_bonuses(
    room: &MapRoom,
    characters: &std::collections::HashMap<u64, Value>,
) -> std::collections::HashMap<u64, f64> {
    let owner = room_garden_owner(room).and_then(|aid| {
        characters
            .get(&aid)
            .filter(|ch| {
                ch["realm"].as_i64().unwrap_or(0) >= 3
                    && ch["gv"]["lv"].is_object()
                    && garden::map_id(&ch["gv"]) == room.map_id
            })
            .map(|ch| (aid, ch))
    });
    let meditators: Vec<_> = room
        .players
        .values()
        .filter(|p| p.account_id > 0 && p.hp > 0 && p.dead_at == 0 && p.meditate)
        .filter_map(|p| {
            let ch = characters.get(&p.account_id)?;
            if ch["map"].as_str() != Some(room.map_id.as_str()) {
                return None;
            }
            if let Some((aid, _)) = owner {
                if ch["instance"] != format!("g{aid}") {
                    return None;
                }
            }
            Some((p, ch))
        })
        .collect();
    let plate_count = owner
        .map(|(_, ch)| {
            meditators
                .iter()
                .filter(|(p, _)| garden::on_meditation_plate(&ch["gv"], p.x, p.y))
                .count()
        })
        .unwrap_or(0);
    meditators
        .into_iter()
        .map(|(p, ch)| {
            let mut bonus = garden::permanent_meditation_bonus(ch);
            if let Some((aid, owner)) = owner {
                bonus += garden::tinh_that_meditation_bonus(&owner["gv"], p.account_id != aid);
                if garden::on_meditation_plate(&owner["gv"], p.x, p.y) {
                    bonus += (0.05 * plate_count.saturating_sub(1) as f64).min(0.15);
                }
            }
            (p.account_id, bonus)
        })
        .collect()
}

pub(crate) fn use_garden_item(ch: &mut Value, id: &str, n: i64, now: i64) -> anyhow::Result<bool> {
    garden::use_item(ch, id, n, now)
}

pub(crate) fn own_garden_packet(aid: u64, ch: &Value, now: i64) -> Value {
    let mut packet = garden::envelope(aid, ch, now, true);
    packet["home"] = json!(
        ch["instance"] == format!("g{aid}")
            && garden::map_id(&ch["gv"]) == ch["map"].as_str().unwrap_or("")
    );
    packet
}

pub(crate) fn garden_packet(
    owner_aid: u64,
    owner: &Value,
    viewer_aid: u64,
    viewer: &Value,
    now: i64,
    owner_present: bool,
    guests: usize,
) -> Value {
    let mut packet = garden::envelope(owner_aid, owner, now, viewer_aid == owner_aid);
    packet["home"] = json!(owner_present);
    packet["guests"] = json!(guests);
    if viewer_aid != owner_aid {
        let (relation, close) = garden_relation(viewer, owner, owner_aid);
        packet["guest"] = json!({"close":close,"clone":false,"ownerRealm":owner["realm"],"tour":relation.is_empty()});
    }
    packet
}

fn list_member(list: &Value, name: &str, aid: u64) -> Option<Value> {
    list.as_array()
        .and_then(|rows| {
            rows.iter().find(|row| {
                row.as_str() == Some(name)
                    || row["name"].as_str() == Some(name)
                    || row["aid"].as_u64() == Some(aid)
                    || row["aid"].as_str() == Some(&aid.to_string())
            })
        })
        .cloned()
}

fn garden_relation(actor: &Value, owner: &Value, owner_id: u64) -> (&'static str, bool) {
    let name = owner["name"].as_str().unwrap_or("");
    let same_guild = actor["guild"]
        .as_str()
        .is_some_and(|s| !s.is_empty() && owner["guild"] == s);
    let partner = actor["partner"].as_str() == Some(name);
    let friend = list_member(&actor["friends"], name, owner_id);
    if same_guild {
        ("guild", true)
    } else if partner {
        ("friend", true)
    } else if let Some(friend) = friend {
        ("friend", friend["intimacy"].as_i64().unwrap_or(0) >= 20)
    } else if list_member(&actor["enemies"], name, owner_id).is_some() {
        ("enemy", false)
    } else {
        ("", false)
    }
}

fn room_garden_owner(room: &MapRoom) -> Option<u64> {
    let prefix = format!("room_{}_", room.map_id);
    let suffix = format!("_{}", room.line);
    let instance = room.room_id.strip_prefix(&prefix)?.strip_suffix(&suffix)?;
    let digits = instance.strip_prefix('g')?;
    if digits.is_empty()
        || digits.len() > 10
        || digits.starts_with('0')
        || !digits.bytes().all(|b| b.is_ascii_digit())
    {
        return None;
    }
    digits.parse().ok()
}

async fn refresh_garden_guests(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    skip: &str,
    now: i64,
) {
    let (owner_id, map, home, guests, targets) = {
        let room = room_arc.read().await;
        let Some(owner_id) = room_garden_owner(&room) else {
            return;
        };
        let home = room.players.values().any(|p| p.account_id == owner_id);
        let guests = room
            .players
            .values()
            .filter(|p| p.account_id != owner_id)
            .count();
        let targets: Vec<_> = room
            .players
            .iter()
            .filter(|(sid, _)| *sid != skip)
            .map(|(_, p)| (p.account_id, p.tx.clone()))
            .collect();
        (owner_id, room.map_id.clone(), home, guests, targets)
    };
    let db = state.db.read().await;
    let Some(owner) = db
        .characters
        .get(&owner_id)
        .filter(|ch| garden::map_id(&ch["gv"]) == map)
    else {
        return;
    };
    for (aid, target) in targets {
        let Some(actor) = db
            .characters
            .get(&aid)
            .filter(|ch| ch["map"] == map && ch["instance"] == format!("g{owner_id}"))
        else {
            continue;
        };
        let mut packet = garden::envelope(owner_id, owner, now, aid == owner_id);
        packet["home"] = json!(home);
        packet["guests"] = json!(guests);
        if aid != owner_id {
            let (rel, close) = garden_relation(actor, owner, owner_id);
            packet["guest"] = json!({"close":close,"clone":false,"ownerRealm":owner["realm"],"tour":rel.is_empty()});
        }
        send_room_msg(&target, "garden", packet);
    }
}

async fn handle_garden(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) {
    let now = chrono::Utc::now().timestamp_millis();
    let day = (chrono::Utc::now() + chrono::Duration::hours(7))
        .format("%Y-%m-%d")
        .to_string();
    let (room_map, room_owner, position, owner_home, guests) = {
        let room = room_arc.read().await;
        let Some(player) = room
            .players
            .get(session_id)
            .filter(|p| p.account_id == account_id && p.hp > 0 && p.dead_at == 0)
        else {
            reject_action(tx, "Không thể dùng Gia Viên khi đã tử trận.");
            return;
        };
        let owner = room_garden_owner(&room);
        let home = owner.is_some_and(|aid| room.players.values().any(|p| p.account_id == aid));
        let guests: Vec<Value> = room
            .players
            .values()
            .filter(|p| Some(p.account_id) != owner)
            .map(|p| json!({"aid":p.account_id.to_string(),"name":p.name}))
            .collect();
        (
            room.map_id.clone(),
            owner,
            (player.x, player.y),
            home,
            guests,
        )
    };
    // Release DashMap's iterator guards before awaiting any room lock.
    let garden_rooms = if matches!(msg, "gvHome" | "gvVisit") {
        let rooms: Vec<_> = state
            .rooms
            .iter()
            .map(|entry| entry.value().clone())
            .collect();
        let mut visits = std::collections::HashMap::<
            (u64, String),
            (bool, std::collections::HashSet<u64>),
        >::new();
        for room in rooms {
            let room = room.read().await;
            let Some(owner) = room_garden_owner(&room) else {
                continue;
            };
            let (home, guests) = visits.entry((owner, room.map_id.clone())).or_default();
            for player in room.players.values() {
                if player.account_id == owner {
                    *home = true;
                } else if player.account_id != account_id {
                    guests.insert(player.account_id);
                }
            }
        }
        visits
    } else {
        std::collections::HashMap::new()
    };
    let result=state.mutate_persisted(|db| {
        let mut actor=db.characters.get(&account_id).cloned().ok_or_else(||anyhow::anyhow!("Không tìm thấy nhân vật."))?;
        garden::normalize(&mut actor,now,&day)?;
        if matches!(msg,"gvHome"|"gvVisit") {
            anyhow::ensure!(!actor["trial"].as_bool().unwrap_or(false),"Chưa thể rời khỏi thí luyện.");
            let owner_id=if msg=="gvHome" {account_id}else {
                let name=data["name"].as_str().unwrap_or("").trim();
                anyhow::ensure!(!name.is_empty(),"Cần tên chủ Động Phủ.");
                *db.characters.iter().find(|(_,ch)|ch["name"].as_str()==Some(name)).map(|(id,_)|id).ok_or_else(||anyhow::anyhow!("Không tìm thấy chủ Động Phủ."))?
            };
            let mut owner=if owner_id==account_id {actor.clone()}else{db.characters.get(&owner_id).cloned().unwrap()};
            garden::normalize(&mut owner,now,&day)?;
            let (relation,close)=garden_relation(&actor,&owner,owner_id);
            anyhow::ensure!(owner_id==account_id || !relation.is_empty() || owner["gv"]["open"]=="all","Động Phủ chỉ mở cho bạn bè, đồng môn và kẻ thù.");
            let map=garden::map_id(&owner["gv"]);
            let presence=garden_rooms.get(&(owner_id,map.to_owned()));
            anyhow::ensure!(owner_id==account_id || presence.is_none_or(|(_,guests)|guests.len()<8),"Động Phủ đang đủ 8 khách — chờ chút rồi ghé.");
            let instance=format!("g{owner_id}");
            let (x,y)=garden::spawn(&owner["gv"]);
            actor["map"]=json!(map);actor["instance"]=json!(instance);actor["x"]=json!(x);actor["y"]=json!(y);
            let mut envelope=garden::envelope(owner_id,&owner,now,owner_id==account_id);
            envelope["home"]=json!(owner_id==account_id || presence.is_some_and(|(home,_)|*home));
            envelope["guests"]=json!(presence.map_or(0,|(_,guests)|guests.len()));
            if owner_id!=account_id {envelope["guest"]=json!({"close":close,"clone":false,"ownerRealm":owner["realm"],"tour":relation.is_empty()});db.characters.insert(owner_id,owner);}
            state.recalculate_character_stats(&mut actor);
            db.characters.insert(account_id,actor.clone());
            return Ok((actor,envelope,Some(json!({"map":map,"instance":instance,"line":1}))));
        }
        anyhow::ensure!(actor["map"].as_str().unwrap_or("")==room_map,"Bản đồ vừa thay đổi, hãy vào lại Động Phủ.");
        if let Some(owner_id)=room_owner {
            anyhow::ensure!(actor["instance"]==format!("g{owner_id}"),"Động Phủ vừa thay đổi, hãy vào lại.");
            if owner_id!=account_id {
                let mut owner=db.characters.get(&owner_id).cloned().ok_or_else(||anyhow::anyhow!("Động Phủ không còn tồn tại."))?;
                garden::normalize(&mut owner,now,&day)?;
                anyhow::ensure!(garden::map_id(&owner["gv"])==room_map,"Phong cảnh Động Phủ vừa thay đổi.");
                let (relation,close)=garden_relation(&actor,&owner,owner_id);
                anyhow::ensure!(!relation.is_empty() || owner["gv"]["open"]=="all","Động Phủ đã đóng cửa tham quan.");
                if msg!="gvOpen" {
                    anyhow::ensure!(!relation.is_empty() || matches!(msg,"gvLike"|"gvBook"),"Đang tham quan Động Phủ này, hãy kết bạn với chủ để chăm hộ.");
                    garden::foreign_action(state,&mut actor,&mut owner,account_id,owner_id,msg,data,now,&day,position,owner_home,close,&mut rand::random::<f64>)?;
                }
                let mut envelope=garden::envelope(owner_id,&owner,now,false);
                envelope["home"]=json!(owner_home);envelope["guests"]=json!(guests.len());
                envelope["guest"]=json!({"close":close,"clone":false,"ownerRealm":owner["realm"],"tour":relation.is_empty()});
                db.characters.insert(owner_id,owner);
                state.recalculate_character_stats(&mut actor);
                db.characters.insert(account_id,actor.clone());
                return Ok((actor,envelope,None));
            }
        }
        if matches!(msg,"gvFish"|"gvWood"|"gvCare") {
            anyhow::ensure!(room_owner==Some(account_id),"Hãy về Động Phủ để thực hiện thao tác này.");
            garden::check_position(&actor["gv"],msg,data,position)?;
        }
        if msg=="gvEvent" {
            anyhow::ensure!(room_owner==Some(account_id),"Hãy về Động Phủ để gặp vị khách này.");
            anyhow::ensure!(garden::map_id(&actor["gv"])==room_map,"Phong cảnh Động Phủ vừa thay đổi.");
            garden::claim_visitor(&mut actor,account_id,data,now,&day,position)?;
        } else {
            garden::action(state,&mut actor,msg,data,now,&day,&mut rand::random::<f64>)?;
        }
        let travel=if room_owner==Some(account_id) && garden::map_id(&actor["gv"])!=room_map {
            let map=garden::map_id(&actor["gv"]);let (x,y)=garden::spawn(&actor["gv"]);
            actor["map"]=json!(map);actor["x"]=json!(x);actor["y"]=json!(y);
            Some(json!({"map":map,"instance":format!("g{account_id}"),"line":1}))
        }else{None};
        state.recalculate_character_stats(&mut actor);
        let mut envelope=garden::envelope(account_id,&actor,now,true);
        envelope["home"]=json!(room_owner==Some(account_id));envelope["guests"]=json!(guests.len());
        db.characters.insert(account_id,actor.clone());
        Ok((actor,envelope,travel))
    }).await;
    match result {
        Ok((snapshot, envelope, travel)) => {
            let visitor_gift = snapshot["gv"]["day"]["visitorGift"]
                .as_str()
                .unwrap_or("Đã nhận quà khách ghé thăm.")
                .to_owned();
            send_room_msg(tx, "me", snapshot);
            send_room_msg(tx, "garden", envelope);
            if msg == "gvEvent" {
                send_room_msg(tx, "toast", json!({"kind":"success","text":visitor_gift}));
            }
            if let Some(travel) = travel {
                send_room_msg(tx, "travel", travel);
            } else {
                refresh_garden_guests(state, room_arc, session_id, now).await;
            }
        }
        Err(e) => reject_action(tx, &e.to_string()),
    }
}

fn owns(list: &Value, id: &str) -> bool {
    id.is_empty()
        || list
            .as_array()
            .map(|a| {
                a.iter().any(|v| {
                    v.as_str() == Some(id)
                        || v["id"].as_str() == Some(id)
                        || v["uid"].as_str() == Some(id)
                })
            })
            .unwrap_or(false)
}

pub async fn handle_companion_home_message(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    session_id: &str,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    if lifecycle::handle(state, room_arc, session_id, account_id, tx, msg_type, data).await {
        return true;
    }
    if garden::handles(msg_type) {
        handle_garden(state, room_arc, session_id, account_id, tx, msg_type, data).await;
        return true;
    }
    match msg_type {
        "allyList" => {
            send_room_msg(tx, "allies", json!({"list":[],"active":""}));
            true
        }
        "gvFriends" => {
            let db = state.db.read().await;
            let mut list = Vec::new();
            if let Some(actor) = db.characters.get(&account_id) {
                for (aid, owner) in &db.characters {
                    if *aid == account_id
                        || owner["realm"].as_i64().unwrap_or(0) < 3
                        || !owner["gv"]["lv"].is_object()
                    {
                        continue;
                    }
                    let (rel, close) = garden_relation(actor, owner, *aid);
                    if rel.is_empty() {
                        continue;
                    }
                    let plots = owner["gv"]["plots"].as_array();
                    let steal = plots
                        .into_iter()
                        .flatten()
                        .filter(|p| {
                            p.is_object()
                                && p["stolen"].is_null()
                                && p["tien"].as_i64().unwrap_or(0) == 0
                                && !p["tien"].as_bool().unwrap_or(false)
                        })
                        .filter_map(|p| p["ripe"].as_i64().map(|t| t + 1_800_000))
                        .min()
                        .unwrap_or(0);
                    let care = if close {
                        plots
                            .into_iter()
                            .flatten()
                            .filter(|p| p.is_object() && p["helped"].as_i64().unwrap_or(0) == 0)
                            .filter_map(|p| p["ripe"].as_i64())
                            .max()
                            .unwrap_or(0)
                    } else {
                        0
                    };
                    list.push(json!({"aid":aid.to_string(),"name":owner["name"],"rel":rel,"close":close,"stealAt":steal,"careTo":care}));
                }
            }
            list.sort_by(|a, b| a["name"].as_str().cmp(&b["name"].as_str()));
            send_room_msg(tx, "gvFriends", json!({"list":list}));
            true
        }
        "gvTop" => {
            let day = (chrono::Utc::now() + chrono::Duration::hours(7))
                .format("%Y-%m-%d")
                .to_string();
            let week = garden::week_key(&day).unwrap_or_default();
            let db = state.db.read().await;
            let mut list:Vec<Value>=db.characters.iter().filter(|(_,ch)|ch["gv"]["nk"]["w"]==week && ch["gv"]["nk"]["n"].as_i64().unwrap_or(0)>0).map(|(aid,ch)|json!({"aid":aid.to_string(),"name":ch["name"],"n":ch["gv"]["nk"]["n"]})).collect();
            list.sort_by(|a, b| {
                b["n"]
                    .as_i64()
                    .cmp(&a["n"].as_i64())
                    .then(a["name"].as_str().cmp(&b["name"].as_str()))
            });
            send_room_msg(tx, "gvTop", json!({"list":list}));
            true
        }
        "title" | "avatar" | "cos" | "swordSkin" | "ride" | "petOut" => {
            let id = data
                .get("id")
                .or_else(|| data.get("uid"))
                .or_else(|| data.get("skin"))
                .and_then(Value::as_str)
                .unwrap_or("");
            let mut room = room_arc.write().await;
            let Some(snapshot) = crate::ws::commit_character(state, account_id, tx, |ch| {
                let valid = match msg_type {
                    "title" => owns(&ch["titles"]["own"], id),
                    "avatar" => owns(&ch["avatar"]["own"], id),
                    "cos" => {
                        let slot = data["slot"].as_str().unwrap_or("outfit");
                        ["outfit", "back", "spirit", "fxs", "bg", "frame"].contains(&slot)
                            && owns(&ch["cos"]["own"], id)
                    }
                    "swordSkin" => owns(&ch["sword"]["skins"], id),
                    "petOut" => owns(&ch["pets"]["list"], id),
                    "ride" => {
                        owns(
                            &ch["sword"]["skins"],
                            ch["sword"]["skin"].as_str().unwrap_or(""),
                        ) && ch["sword"].is_object()
                    }
                    _ => false,
                };
                if !valid {
                    anyhow::bail!("Chưa sở hữu ngoại trang hoặc linh thú này.");
                }
                match msg_type {
                    "title" => ch["titles"]["on"] = json!(id),
                    "avatar" => ch["avatar"]["on"] = json!(id),
                    "cos" => ch["cos"]["on"][data["slot"].as_str().unwrap_or("outfit")] = json!(id),
                    "swordSkin" => {
                        if ch["sword"].is_object() {
                            ch["sword"]["skin"] = json!(id);
                        }
                    }
                    "petOut" => {
                        if ch["pets"].is_object() {
                            ch["pets"]["out"] = json!(id);
                        }
                    }
                    _ => {}
                }
                Ok(ch.clone())
            })
            .await
            else {
                return true;
            };
            if let Some(p) = room.players.get_mut(session_id) {
                match msg_type {
                    "title" => p.title = id.to_string(),
                    "avatar" => p.avatar = id.to_string(),
                    "petOut" => p.pet = id.to_string(),
                    "ride" => {
                        p.ride = if data["on"].as_bool().unwrap_or(true) {
                            snapshot["sword"]["skin"].as_str().unwrap_or("").to_string()
                        } else {
                            String::new()
                        }
                    }
                    "cos" => match data["slot"].as_str().unwrap_or("outfit") {
                        "outfit" => p.outfit = id.to_string(),
                        "back" => p.back = id.to_string(),
                        "spirit" => p.spirit = id.to_string(),
                        "fxs" => p.fxs = id.to_string(),
                        "bg" => p.bg = id.to_string(),
                        "frame" => p.frame = id.to_string(),
                        _ => {}
                    },
                    _ => {}
                }
                let pv = serialize_player_entity(p);
                broadcast_room_packet(&room, &json!({"_op":"patch","players":{session_id:pv}}));
            }
            drop(room);
            send_room_msg(tx, "me", snapshot);
            true
        }
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn garden_meditation_counts_personal_linh_uan_host_building_and_only_live_plate_guests() {
        let state = crate::state::test_support::state();
        let room = state.get_or_create_room("dongPhuTinh", 1).await;
        let mut room = room.write().await;
        room.room_id = "room_dongPhuTinh_g1_1".into();
        let mut chars = std::collections::HashMap::new();
        let (tx, _) = mpsc::unbounded_channel();
        for aid in 1..=8 {
            let mut p = crate::state::test_support::player(aid, tx.clone());
            p.session_id = format!("p{aid}");
            p.x = 20.;
            p.y = 7.;
            p.meditate = true;
            room.players.insert(p.session_id.clone(), p);
            chars.insert(aid, json!({"realm":3,"map":"dongPhuTinh","instance":"g1","gv":{"theme":"tinhHa","lv":{"linhDien":10,"danPhong":10,"ngocTuyen":10,"tinhThat":10,"hoVien":10}}}));
        }
        room.players.get_mut("p6").unwrap().x = 25.;
        room.players.get_mut("p7").unwrap().hp = 0;
        chars.get_mut(&8).unwrap()["instance"] = json!("g9");
        let bonuses = garden_meditation_bonuses(&room, &chars);
        // 500 Linh Uẩn=.05, host Tĩnh Thất10=.15; four other
        // meditators on the actual theme plate cap Đàm Đạo at .15.
        assert!((bonuses[&1] - 0.35).abs() < 1e-12);
        // Guests receive max(0, level-5)*.015 from the host building.
        assert!((bonuses[&2] - 0.275).abs() < 1e-12);
        assert!((bonuses[&6] - 0.125).abs() < 1e-12);
        assert!(!bonuses.contains_key(&7));
        assert!(!bonuses.contains_key(&8));

        for (sid, p) in room.players.iter_mut() {
            p.meditate = sid == "p1";
        }
        let bonuses = garden_meditation_bonuses(&room, &chars);
        assert!((bonuses[&1] - 0.2).abs() < 1e-12);
        chars.get_mut(&1).unwrap()["gv"]["theme"] = json!("thanhSon");
        let bonuses = garden_meditation_bonuses(&room, &chars);
        assert!((bonuses[&1] - 0.05).abs() < 1e-12);

        // Personal Linh Uẩn continues to work while meditating outdoors.
        room.map_id = "vanKhe".into();
        room.room_id = "room_vanKhe_1".into();
        chars.get_mut(&1).unwrap()["map"] = json!("vanKhe");
        chars.get_mut(&1).unwrap()["instance"] = json!("");
        let bonuses = garden_meditation_bonuses(&room, &chars);
        assert!((bonuses[&1] - 0.05).abs() < 1e-12);
    }

    #[test]
    fn old_keyed_plot_saves_are_normalized_without_losing_holes_or_fields() {
        let mut garden = json!({
            "lv": {"linhDien": 3},
            "plots": {"0": {"herb": "x", "ripe": 42}, "2": null},
            "decor": [{"id":"d1"}]
        });
        if let Some(object) = garden.get("plots").and_then(Value::as_object) {
            let mut plots = Vec::new();
            let max = object
                .keys()
                .filter_map(|key| key.parse::<usize>().ok())
                .max()
                .unwrap();
            for index in 0..=max {
                plots.push(
                    object
                        .get(&index.to_string())
                        .cloned()
                        .unwrap_or(Value::Null),
                );
            }
            garden["plots"] = Value::Array(plots);
        }
        assert_eq!(garden["plots"].as_array().unwrap().len(), 3);
        assert_eq!(garden["plots"][0]["herb"], "x");
        assert!(garden["plots"][1].is_null());
        assert_eq!(garden["lv"]["linhDien"], 3);
        assert_eq!(garden["decor"][0]["id"], "d1");
    }

    #[test]
    fn appearances_require_ownership() {
        assert!(!owns(&json!([]), "admin"));
        assert!(owns(&json!(["owned"]), "owned"));
        assert!(owns(&json!([{"uid":"pet_1"}]), "pet_1"));
        assert!(owns(&json!([]), ""));
    }

    fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
        std::iter::from_fn(|| rx.try_recv().ok())
            .map(|raw| serde_json::from_str(&raw).unwrap())
            .collect()
    }

    #[tokio::test]
    async fn garden_foreign_care_commits_both_characters_and_rolls_back_failed_save() {
        let state = crate::state::test_support::state();
        let now = chrono::Utc::now().timestamp_millis();
        let day = (chrono::Utc::now() + chrono::Duration::hours(7))
            .format("%Y-%m-%d")
            .to_string();
        let mut actor = state.initial_char_template.clone();
        actor["id"] = json!("r-1");
        actor["name"] = json!("Guest");
        actor["realm"] = json!(3);
        actor["map"] = json!("dongPhu");
        actor["instance"] = json!("g2");
        actor["inventory"] = json!([]);
        actor["friends"] = json!([{"name":"Host","intimacy":20}]);
        garden::normalize(&mut actor, now, &day).unwrap();
        let mut owner = actor.clone();
        owner["id"] = json!("r-2");
        owner["name"] = json!("Host");
        owner["friends"] = json!([]);
        owner["gv"]["plots"][0] =
            json!({"herb":"huyetLinhChi","ripe":now+3_600_000,"y":5,"seed":1,"mc":0.});
        {
            let mut db = state.db.write().await;
            db.characters.insert(1, actor);
            db.characters.insert(2, owner);
        }
        let (tx, mut rx) = mpsc::unbounded_channel();
        let room = state.get_or_create_room("dongPhu", 1).await;
        let catalog: Value = crate::catalog::document("tkl_garden_public").clone();
        let spot = &catalog["layouts"]["dongPhu"]["spots"]["plots"][0];
        let mut player = crate::state::test_support::player(1, tx.clone());
        player.x = spot[0].as_f64().unwrap();
        player.y = spot[1].as_f64().unwrap();
        {
            let mut room = room.write().await;
            room.room_id = "room_dongPhu_g2_1".into();
            room.players.insert("test".into(), player);
        }

        let file = state.data_dir.join("runtime_db.json");
        std::fs::create_dir(&file).unwrap();
        let before = state.db.read().await.characters.clone();
        handle_garden(&state, &room, "test", 1, &tx, "gvCare", &json!({"plot":0})).await;
        assert_eq!(state.db.read().await.characters, before);
        assert!(drain(&mut rx)
            .iter()
            .all(|packet| packet["type"] != "me" && packet["type"] != "garden"));
        std::fs::remove_dir(&file).unwrap();

        handle_garden(&state, &room, "test", 1, &tx, "gvCare", &json!({"plot":0})).await;
        let committed = state.db.read().await.characters.clone();
        assert_eq!(committed[&1]["gv"]["day"]["care"], 1);
        assert_eq!(committed[&1]["inventory"][0]["id"], "huyetLinhChi");
        assert_eq!(committed[&1]["inventory"][0]["qty"], 1);
        assert_eq!(committed[&2]["gv"]["plots"][0]["helped"], 1);
        assert_eq!(committed[&2]["gv"]["recv"]["n"], 1);
        let bytes = std::fs::read(&file).unwrap();
        let persisted: crate::state::PersistentDb = serde_json::from_slice(&bytes).unwrap();
        for aid in [1, 2] {
            assert_eq!(persisted.characters[&aid]["gv"], committed[&aid]["gv"]);
            assert_eq!(
                persisted.characters[&aid]["inventory"],
                committed[&aid]["inventory"]
            );
        }
        let packets = drain(&mut rx);
        assert!(packets.iter().any(|packet| packet["type"] == "me"));
        assert!(packets.iter().any(|packet| packet["type"] == "garden"));

        handle_garden(&state, &room, "test", 1, &tx, "gvCare", &json!({"plot":0})).await;
        assert_eq!(state.db.read().await.characters, committed);
        assert_eq!(std::fs::read(&file).unwrap(), bytes);
        assert!(drain(&mut rx)
            .iter()
            .all(|packet| packet["type"] != "me" && packet["type"] != "garden"));
    }

    #[tokio::test]
    async fn garden_travel_is_persisted_isolated_and_broadcasts_private_views() {
        let state = crate::state::test_support::state();
        let now = chrono::Utc::now().timestamp_millis();
        let day = (chrono::Utc::now() + chrono::Duration::hours(7))
            .format("%Y-%m-%d")
            .to_string();
        let mut actor = state.initial_char_template.clone();
        actor["id"] = json!("r-1");
        actor["name"] = json!("Guest");
        actor["realm"] = json!(3);
        actor["map"] = json!("vanKhe");
        actor["instance"] = json!("");
        let mut owner = actor.clone();
        owner["id"] = json!("r-2");
        owner["name"] = json!("Host");
        garden::normalize(&mut owner, now, &day).unwrap();
        owner["gv"]["theme"] = json!("tinhHa");
        owner["gv"]["th"] = json!(["tinhHa"]);
        owner["gv"]["log"] = json!([{"k":"steal","name":"Private","aid":"9","at":now-1,"plot":0,"herb":"huyetLinhChi","qty":1}]);
        owner["gv"]["plots"][0] =
            json!({"herb":"huyetLinhChi","ripe":now+3_600_000,"y":5,"seed":1,"mc":0.});
        state.db.write().await.characters.insert(1, actor.clone());
        state.db.write().await.characters.insert(2, owner);
        let (tx, mut rx) = mpsc::unbounded_channel();
        let world = state.get_or_create_room("vanKhe", 1).await;
        world.write().await.players.insert(
            "test".into(),
            crate::state::test_support::player(1, tx.clone()),
        );

        // A failed disk replacement cannot move the actor or send travel.
        let blocked = state.data_dir.join("runtime_db.json");
        std::fs::create_dir(&blocked).unwrap();
        handle_garden(&state, &world, "test", 1, &tx, "gvHome", &json!({})).await;
        assert_eq!(state.db.read().await.characters[&1], actor);
        assert!(drain(&mut rx).iter().all(|p| p["type"] != "travel"));
        std::fs::remove_dir(&blocked).unwrap();

        handle_garden(
            &state,
            &world,
            "test",
            1,
            &tx,
            "gvVisit",
            &json!({"name":"Host"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1]["map"], "vanKhe");
        assert!(drain(&mut rx).iter().all(|p| p["type"] != "travel"));
        state.db.write().await.characters.get_mut(&2).unwrap()["gv"]["open"] = json!("all");
        let full_room = state.get_or_create_room("dongPhuTinh", 1).await;
        full_room.write().await.room_id = "room_dongPhuTinh_g2_1".into();
        for aid in 3..11 {
            let (guest_tx, _) = mpsc::unbounded_channel();
            full_room.write().await.players.insert(
                format!("guest-{aid}"),
                crate::state::test_support::player(aid, guest_tx),
            );
        }
        handle_garden(
            &state,
            &world,
            "test",
            1,
            &tx,
            "gvVisit",
            &json!({"name":"Host"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1]["map"], "vanKhe");
        assert!(drain(&mut rx).iter().all(|p| p["type"] != "travel"));
        full_room.write().await.players.clear();
        handle_garden(
            &state,
            &world,
            "test",
            1,
            &tx,
            "gvVisit",
            &json!({"name":"Host"}),
        )
        .await;
        let packets = drain(&mut rx);
        let travel = packets.iter().find(|p| p["type"] == "travel").unwrap();
        assert_eq!(
            travel["data"],
            json!({"map":"dongPhuTinh","instance":"g2","line":1})
        );
        let view = &packets.iter().find(|p| p["type"] == "garden").unwrap()["data"];
        assert_eq!(view["guest"]["tour"], true);
        assert_eq!(view["guests"], 0);
        assert_eq!(view["g"]["log"], json!([]));
        assert!(view["g"]["plots"][0]["seed"].is_null());
        let persisted: crate::state::PersistentDb =
            serde_json::from_slice(&std::fs::read(&blocked).unwrap()).unwrap();
        assert_eq!(persisted.characters[&1]["instance"], "g2");
        let before = state.db.read().await.characters[&1].clone();
        handle_garden(
            &state,
            &world,
            "test",
            1,
            &tx,
            "gvUp",
            &json!({"b":"linhDien"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before);
        drain(&mut rx);

        let room = state.get_or_create_room("dongPhuTinh", 1).await;
        room.write().await.room_id = "room_dongPhuTinh_g2_1".into();
        let mut player = world.write().await.players.remove("test").unwrap();
        player.x = 0.;
        player.y = 0.;
        room.write().await.players.insert("test".into(), player);
        let (host_tx, mut host_rx) = mpsc::unbounded_channel();
        let mut host = crate::state::test_support::player(2, host_tx);
        host.session_id = "host".into();
        room.write().await.players.insert("host".into(), host);
        state.db.write().await.characters.get_mut(&2).unwrap()["map"] = json!("dongPhuTinh");
        state.db.write().await.characters.get_mut(&2).unwrap()["instance"] = json!("g2");
        handle_garden(&state, &room, "test", 1, &tx, "gvLike", &json!({})).await;
        let host_packets = drain(&mut host_rx);
        let private = &host_packets.iter().find(|p| p["type"] == "garden").unwrap()["data"];
        assert_eq!(private["home"], true);
        assert_eq!(private["guests"], 1);
        assert_eq!(private["g"]["log"].as_array().unwrap().len(), 1);
        assert_eq!(private["g"]["nk"]["n"], 1);
        drain(&mut rx);
        let before = state.db.read().await.characters.clone();
        handle_garden(&state, &room, "test", 1, &tx, "gvCare", &json!({"plot":0})).await;
        assert_eq!(state.db.read().await.characters, before);
        state.db.write().await.characters.get_mut(&1).unwrap()["friends"] =
            json!([{"name":"Host","intimacy":20}]);
        handle_garden(&state, &room, "test", 1, &tx, "gvCare", &json!({"plot":0})).await;
        assert!(state.db.read().await.characters[&2]["gv"]["plots"][0]["helped"].is_null());
        let catalog: Value = crate::catalog::document("tkl_garden_public").clone();
        let pos = &catalog["layouts"]["dongPhuTinh"]["spots"]["plots"][0];
        {
            let mut r = room.write().await;
            let p = r.players.get_mut("test").unwrap();
            p.x = pos[0].as_f64().unwrap();
            p.y = pos[1].as_f64().unwrap();
        }
        handle_garden(&state, &room, "test", 1, &tx, "gvCare", &json!({"plot":0})).await;
        assert_eq!(
            state.db.read().await.characters[&2]["gv"]["plots"][0]["helped"],
            1
        );
    }
}
