//! Local Soul rules for the public banner/window interaction. Only a server
//! PvP death creates a marker; channels and releases share the durable room
//! transaction with combat. No client-supplied victim/location is trusted.
use super::combat_effects;
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use crate::ws::{
    broadcast_room_packet, character_matches_room, commit_room_change, reject_action,
    send_room_msg, serialize_player_entity,
};
use anyhow::{ensure, Context};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const BANNER: &str = "soulBanner";
const BANNER_MS: i64 = 600_000;
const WAIT_MS: i64 = 30_000;
const JAIL_MS: i64 = 120_000;
const RADIUS: f64 = 4.;

fn active(soul: &Value, now: i64) -> bool {
    matches!(soul["status"].as_str(), Some("waiting" | "jailed"))
        && soul["until"].as_i64().unwrap_or(0) > now
}

pub(crate) fn held(ch: &Value, now: i64) -> bool {
    active(&ch["soul"], now)
}

fn banner(p: &PlayerRoomEntity, now: i64) -> bool {
    p.hp > 0 && p.dead_at == 0 && p.effects.get(BANNER).is_some_and(|e| e.until > now)
}

fn save_effects(ch: &mut Value, p: &PlayerRoomEntity, now: i64) {
    ch["effects"] = json!(combat_effects::serialize(&p.effects, now)
        .as_object()
        .map(|effects| effects.values().cloned().collect::<Vec<_>>())
        .unwrap_or_default());
}

fn allies(aid: u64, a: &Value, bid: u64, b: &Value) -> bool {
    if aid == bid {
        return false;
    }
    let guild = a["guild"].as_str().filter(|id| !id.is_empty());
    if guild.is_some() && guild == b["guild"].as_str() {
        return true;
    }
    let party = a["party"].as_str().filter(|id| !id.is_empty());
    party.is_some()
        && party == b["party"].as_str()
        && a["svParty"]["members"]
            .as_array()
            .is_some_and(|members| members.contains(&json!(bid)))
        && b["svParty"]["members"]
            .as_array()
            .is_some_and(|members| members.contains(&json!(aid)))
}

fn near(room: &MapRoom, p: &PlayerRoomEntity, ch: &Value, soul: &Value) -> bool {
    let loc = &soul["location"];
    loc["map"].as_str() == Some(room.map_id.as_str())
        && loc["line"].as_u64() == Some(u64::from(room.line))
        && loc["instance"].as_str().unwrap_or("") == ch["instance"].as_str().unwrap_or("")
        && loc["x"]
            .as_f64()
            .zip(loc["y"].as_f64())
            .is_some_and(|(x, y)| (p.x - x).hypot(p.y - y) <= RADIUS)
}

fn town(state: &AppState, ch: &mut Value, alive: bool) {
    let spawn = &state.maps["lacPhong"]["spawn"];
    ch["map"] = json!("lacPhong");
    ch["instance"] = json!("");
    ch["x"] = json!(spawn[0].as_f64().unwrap_or(32.5));
    ch["y"] = json!(spawn[1].as_f64().unwrap_or(27.5));
    ch["hp"] = json!(if alive {
        ch["stats"]["maxHp"].as_i64().unwrap_or(1).max(1)
    } else {
        0
    });
    ch["mp"] = json!(ch["stats"]["maxMp"].as_i64().unwrap_or(0).max(0));
    ch["auto"] = json!(false);
    ch["effects"] = json!([]);
}

/// Login cannot restart a hold/channel or evade an offline deadline.
pub(crate) fn prepare_join(state: &AppState, ch: &mut Value, now: i64) {
    cancel_character_channel(ch);
    if ch["soul"].is_object() && !active(&ch["soul"], now) {
        town(state, ch, true);
        ch["soul"] = Value::Null;
    } else if ch["soul"]["status"] == "jailed" {
        town(state, ch, false);
    } else if held(ch, now) {
        ch["hp"] = json!(0);
        ch["auto"] = json!(false);
        ch["effects"] = json!([]);
    }
}

pub(crate) fn cancel_character_channel(ch: &mut Value) -> bool {
    if ch["soulChannel"].is_object() {
        ch["soulChannel"] = Value::Null;
        true
    } else {
        false
    }
}

/// Monster hits do not call this. Direct player hits, reflected player hits
/// and attributed player DOT all interrupt the same persisted channel.
pub(crate) fn player_damage(db: &mut PersistentDb, p: &PlayerRoomEntity) {
    if db
        .characters
        .get_mut(&p.account_id)
        .is_some_and(cancel_character_channel)
    {
        send_room_msg(
            &p.tx,
            "toast",
            json!({"kind":"error","text":"Vận công hồn phách bị ngắt bởi công kích của người chơi."}),
        );
    }
}

pub(crate) fn record_pvp_death(
    state: &AppState,
    db: &mut PersistentDb,
    room: &MapRoom,
    killer: u64,
    victim: u64,
    now: i64,
) {
    if killer == victim
        || super::pvp::protected_map(state, room)
        || room.map_id == super::arena::MAP
        || room.arena.is_some()
    {
        return;
    }
    let Some(source) = room
        .players
        .values()
        .find(|p| p.account_id == killer && banner(p, now))
    else {
        return;
    };
    let Some(target) = room
        .players
        .values()
        .find(|p| p.account_id == victim && p.hp == 0 && p.dead_at == now)
    else {
        return;
    };
    let Some(ch) = db.characters.get_mut(&victim) else {
        return;
    };
    let location = json!({"map":room.map_id,"name":state.maps[&room.map_id]["name"],
        "line":room.line,"instance":ch["instance"].as_str().unwrap_or(""),"x":target.x,"y":target.y});
    ch["soul"] = json!({"id":format!("{victim}:{}",uuid::Uuid::new_v4().simple()),
        "status":"waiting","killer":killer,"keeperName":source.name,"victimName":target.name,
        "until":now.saturating_add(WAIT_MS),"location":location});
    cancel_character_channel(ch);
    send_room_msg(
        &target.tx,
        "toast",
        json!({"kind":"error","text":"Hồn phách chờ thu nhận tối đa 30 giây. Đồng đội hoặc người cùng tông có thể Chiêu Hồn."}),
    );
    publish(state, db, room, now);
}

fn target<'a>(db: &'a PersistentDb, id: &str, now: i64) -> anyhow::Result<(u64, &'a Value)> {
    let account = id
        .split_once(':')
        .and_then(|(account, _)| account.parse::<u64>().ok())
        .context("Dấu hồn không hợp lệ.")?;
    let ch = db
        .characters
        .get(&account)
        .context("Dấu hồn không còn tồn tại.")?;
    ensure!(
        ch["soul"]["id"] == id && held(ch, now),
        "Dấu hồn đã kết thúc."
    );
    Ok((account, ch))
}

fn eligible(
    room: &MapRoom,
    actor: &PlayerRoomEntity,
    actor_ch: &Value,
    victim: u64,
    victim_ch: &Value,
    kind: &str,
    now: i64,
) -> bool {
    let soul = &victim_ch["soul"];
    actor.hp > 0
        && actor.dead_at == 0
        && !held(actor_ch, now)
        && character_matches_room(actor_ch, room)
        && near(room, actor, actor_ch, soul)
        && if kind == "capture" {
            soul["status"] == "waiting"
                && soul["killer"].as_u64() == Some(actor.account_id)
                && banner(actor, now)
        } else {
            kind == "rescue" && allies(actor.account_id, actor_ch, victim, victim_ch)
        }
}

fn view(
    _state: &AppState,
    db: &PersistentDb,
    room: &MapRoom,
    p: &PlayerRoomEntity,
    now: i64,
) -> Value {
    let ch = &db.characters[&p.account_id];
    let mut markers = Vec::new();
    for (&victim, victim_ch) in &db.characters {
        let soul = &victim_ch["soul"];
        if !held(victim_ch, now) || !near(room, p, ch, soul) {
            continue;
        }
        let capture = eligible(room, p, ch, victim, victim_ch, "capture", now);
        let rescue = eligible(room, p, ch, victim, victim_ch, "rescue", now);
        if !capture && !rescue {
            continue;
        }
        markers.push(json!({"id":soul["id"],"victimName":soul["victimName"],
            "status":soul["status"],"until":soul["until"],"near":true,
            "canCapture":capture,"canRescue":rescue}));
    }
    markers.sort_by(|a, b| a["id"].as_str().cmp(&b["id"].as_str()));
    let mut result = json!({"enabled":true,"at":now,"karma":ch["pk"]["karma"].as_i64().unwrap_or(0),
        "markers":markers,"bannerUntil":p.effects.get(BANNER).filter(|e|e.until>now).map(|e|e.until),
        "rules":{"waitMs":WAIT_MS,"jailMs":JAIL_MS,"captureMs":5000,"rescueMs":10000,"radius":RADIUS}});
    if held(ch, now) {
        result[if ch["soul"]["status"] == "waiting" {
            "wait"
        } else {
            "jail"
        }] = ch["soul"].clone();
    }
    if ch["soulChannel"].is_object() && ch["soulChannel"]["session"] == p.session_id {
        result["channel"] = ch["soulChannel"].clone();
    }
    result
}

fn publish(state: &AppState, db: &PersistentDb, room: &MapRoom, now: i64) {
    for p in room
        .players
        .values()
        .filter(|p| db.characters.contains_key(&p.account_id))
    {
        send_room_msg(&p.tx, "soulInfo", view(state, db, room, p, now));
    }
}

/// Runs inside the world's existing transaction, before ordinary respawn.
/// It touches only players in this room, and resolves a channel target by its
/// server-issued account prefix rather than scanning the character database.
pub(crate) fn tick(state: &AppState, db: &mut PersistentDb, room: &mut MapRoom, now: i64) {
    let mut changed = false;
    let sessions: Vec<_> = room.players.keys().cloned().collect();
    for sid in &sessions {
        let p = &room.players[sid];
        let Some(ch) = db.characters.get(&p.account_id) else {
            continue;
        };
        if !character_matches_room(ch, room) {
            continue;
        }
        let channel = ch["soulChannel"].clone();
        if !channel.is_object() {
            continue;
        }
        let kind = channel["kind"].as_str().unwrap_or("");
        let valid_actor = p.hp > 0
            && p.dead_at == 0
            && channel["session"] == p.session_id
            && channel["map"] == room.map_id
            && channel["line"] == room.line
            && channel["instance"].as_str().unwrap_or("") == ch["instance"].as_str().unwrap_or("")
            && channel["x"].as_f64() == Some(p.x)
            && channel["y"].as_f64() == Some(p.y);
        let victim = channel["id"]
            .as_str()
            .and_then(|id| target(db, id, now).ok())
            .filter(|(id, target)| eligible(room, p, ch, *id, target, kind, now))
            .map(|(id, _)| id);
        if !valid_actor || victim.is_none() {
            cancel_character_channel(db.characters.get_mut(&p.account_id).unwrap());
            send_room_msg(
                &p.tx,
                "toast",
                json!({"kind":"error","text":"Vận công bị ngắt hoặc dấu hồn không còn hợp lệ."}),
            );
            changed = true;
            continue;
        }
        if channel["until"].as_i64().unwrap_or(0) > now {
            continue;
        }
        let (actor, victim) = (p.account_id, victim.unwrap());
        if kind == "capture" {
            let name = p.name.clone();
            let p = room.players.get_mut(sid).unwrap();
            p.effects.remove(BANNER);
            let ch = db.characters.get_mut(&actor).unwrap();
            save_effects(ch, p, now);
            let soul = &mut db.characters.get_mut(&victim).unwrap()["soul"];
            soul["status"] = json!("jailed");
            soul["until"] = json!(now.saturating_add(JAIL_MS));
            soul["keeperName"] = json!(name);
            broadcast_room_packet(
                room,
                &json!({"_op":"patch","players":{sid:serialize_player_entity(&room.players[sid])}}),
            );
        } else {
            db.characters.get_mut(&victim).unwrap()["soul"]["status"] = json!("released");
        }
        cancel_character_channel(db.characters.get_mut(&actor).unwrap());
        let p = &room.players[sid];
        send_room_msg(
            &p.tx,
            "me",
            json!({"effects":db.characters[&actor]["effects"],"now":now}),
        );
        send_room_msg(
            &p.tx,
            "toast",
            json!({"kind":"info","text":if kind=="capture" {"Đoạt Hồn thành công. Hiệu lực phiên đã tiêu hao."} else {"Chiêu Hồn thành công. Hồn phách đã được giải thoát."}}),
        );
        changed = true;
    }
    let mut patches = serde_json::Map::new();
    for sid in sessions {
        let p = room.players.get_mut(&sid).unwrap();
        let Some(ch) = db.characters.get_mut(&p.account_id) else {
            continue;
        };
        if ch["soul"].is_object() {
            let release = !held(ch, now);
            let jailed = ch["soul"]["status"] == "jailed";
            if release || jailed && (ch["map"] != "lacPhong" || room.line != 1) {
                town(state, ch, release);
                if release {
                    ch["soul"] = Value::Null;
                }
                p.hp = ch["hp"].as_i64().unwrap_or(0);
                p.mp = ch["mp"].as_i64().unwrap_or(0);
                p.effects.clear();
                p.auto_combat = false;
                p.meditate = false;
                p.target_id = None;
                p.dead_at = if release { 0 } else { now };
                p.action = if release {
                    String::new()
                } else {
                    "dead".into()
                };
                send_room_msg(
                    &p.tx,
                    "me",
                    json!({"hp":p.hp,"mp":p.mp,"effects":[],"now":now}),
                );
                if room.map_id != "lacPhong" || room.line != 1 {
                    send_room_msg(
                        &p.tx,
                        "travel",
                        json!({"map":"lacPhong","instance":"","line":1}),
                    );
                } else {
                    p.x = ch["x"].as_f64().unwrap();
                    p.y = ch["y"].as_f64().unwrap();
                    send_room_msg(&p.tx, "correct", json!({"x":p.x,"y":p.y,"teleport":true}));
                }
                patches.insert(sid.clone(), serialize_player_entity(p));
                changed = true;
            }
        }
        if p.hp <= 0 {
            let removed = p.effects.remove(BANNER).is_some();
            if removed {
                save_effects(ch, p, now);
                changed = true;
            }
            changed |= cancel_character_channel(ch);
        }
    }
    if !patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    }
    if changed {
        publish(state, db, room, now);
    }
}

pub(crate) async fn handle(
    state: &Arc<AppState>,
    source: &Arc<RwLock<MapRoom>>,
    session: &str,
    account: u64,
    tx: &mpsc::UnboundedSender<String>,
    command: &str,
    data: &Value,
) -> bool {
    if !matches!(
        command,
        "soulInfo" | "soulCapture" | "soulRescue" | "soulShare" | "useItem"
    ) {
        return false;
    }
    if command == "useItem" {
        let db = state.db.read().await;
        if !db.characters.get(&account).is_some_and(|ch| {
            ch["inventory"].as_array().is_some_and(|items| {
                items
                    .iter()
                    .any(|item| item["uid"] == data["uid"] && item["id"] == "doatHonPhien")
            })
        }) {
            return false;
        }
    }
    let now = chrono::Utc::now().timestamp_millis();
    if command == "soulInfo" {
        let room = source.read().await;
        let db = state.db.read().await;
        if let Some(p) = room
            .players
            .get(session)
            .filter(|p| p.account_id == account && db.characters.contains_key(&account))
        {
            send_room_msg(tx, "soulInfo", view(state, &db, &room, p, now));
        }
        return true;
    }
    let mut room = source.write().await;
    let result = commit_room_change(state, &mut room, |db, room| {
        tick(state, db, room, now);
        let p = room.players.get(session).filter(|p|p.account_id==account).context("Phiên chơi đã thay đổi.")?;
        let ch = db.characters.get(&account).context("Không tìm thấy nhân vật.")?;
        ensure!(character_matches_room(ch,room),"Phiên chơi đã đổi bản đồ.");
        if command == "soulShare" {
            let channel = data["ch"].as_str().filter(|ch| matches!(*ch,"party"|"guild")).context("Kênh chia sẻ không hợp lệ.")?;
            ensure!(held(ch,now),"Không có dấu hồn cần chia sẻ.");
            ensure!(now.saturating_sub(ch["soulSharedAt"].as_i64().unwrap_or(0))>=3000,"Hãy chờ trước khi chia sẻ tiếp.");
            let loc = &ch["soul"]["location"];
            let text = format!("Chiêu Hồn: {} · Tuyến {} · ({}, {}). Hãy đến trong 4 ô quanh dấu hồn.",
                loc["name"].as_str().unwrap_or(""),loc["line"].as_u64().unwrap_or(1),
                loc["x"].as_f64().unwrap_or(0.).floor(),loc["y"].as_f64().unwrap_or(0.).floor());
            db.characters.get_mut(&account).unwrap()["soulSharedAt"] = json!(now);
            return Ok(Some(json!({"ch":channel,"text":text})));
        }
        ensure!(p.hp>0 && p.dead_at==0 && !held(ch,now),"Không thể vận công khi tử trận hoặc bị giữ hồn.");
        if command == "useItem" {
            ensure!(state.items_catalog.get("doatHonPhien").is_some_and(|d|d["use"]["soulBanner"]==true),"Vật phẩm Đoạt Hồn không được cấu hình.");
            ensure!(!banner(p,now),"Phiên hiện tại vẫn còn hiệu lực.");
            let index = ch["inventory"].as_array().and_then(|inv|inv.iter().position(|it|it["uid"]==data["uid"] && it["id"]=="doatHonPhien")).context("Không sở hữu Đoạt Hồn Phiên.")?;
            let item = &ch["inventory"][index];
            ensure!(item["locked"]!=true && item["qty"].as_i64().unwrap_or(1)>0,"Vật phẩm đang khóa hoặc đã hết.");
            let qty = item["qty"].as_i64().unwrap_or(1);
            let ch = db.characters.get_mut(&account).unwrap();
            if qty==1 { ch["inventory"].as_array_mut().unwrap().remove(index); }
            else { ch["inventory"][index]["qty"]=json!(qty-1); }
            let p = room.players.get_mut(session).unwrap();
            ensure!(combat_effects::apply(state,&mut p.effects,&json!({"id":BANNER,"durationMs":BANNER_MS}),1,p.max_hp,now),"Hiệu ứng Đoạt Hồn không được cấu hình.");
            save_effects(ch,p,now);
            send_room_msg(&p.tx,"me",ch.clone());
            broadcast_room_packet(room,&json!({"_op":"patch","players":{session:serialize_player_entity(&room.players[session])}}));
        } else {
            ensure!(!ch["soulChannel"].is_object(),"Đang vận công hồn phách.");
            ensure!(now>=ch["soulNextChannelAt"].as_i64().unwrap_or(0),"Hãy chờ trước khi vận công tiếp.");
            let id = data["id"].as_str().filter(|id|id.len()<=128).context("Dấu hồn không hợp lệ.")?;
            let (victim, victim_ch) = target(db,id,now)?;
            let kind = if command=="soulCapture" {"capture"} else {"rescue"};
            ensure!(eligible(room,p,ch,victim,victim_ch,kind,now),"Cần đúng quan hệ, hiệu lực phiên, bản đồ, tuyến và cách dấu hồn tối đa 4 ô.");
            let channel=json!({"kind":kind,"id":id,"until":now+if kind=="capture"{5000}else{10000},
                "session":session,"map":room.map_id,"line":room.line,"instance":ch["instance"].as_str().unwrap_or(""),"x":p.x,"y":p.y});
            let ch=db.characters.get_mut(&account).unwrap();
            ch["soulChannel"]=channel;
            ch["soulNextChannelAt"]=json!(now+1000);
            let p=room.players.get_mut(session).unwrap();
            p.auto_combat=false;
            p.meditate=false;
            p.target_id=None;
            ch["auto"]=json!(false);
        }
        publish(state,db,room,now);
        Ok(None)
    }).await;
    drop(room);
    match result {
        Ok(Some(chat)) => super::chat::send(state, source, session, account, tx, &chat).await,
        Ok(None) => {}
        Err(error) => reject_action(tx, &error.to_string()),
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    async fn fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
    ) {
        let state = test_support::state();
        state.config.write().await.combat.pvp_enabled = true;
        let room = state.get_or_create_room("bichThao", 1).await;
        let (tx, rx) = mpsc::unbounded_channel();
        for (id, sid, name, x, guild) in [
            (1, "killer", "Keeper", 10., "red"),
            (2, "victim", "Victim", 10.2, "blue"),
            (3, "rescuer", "Ally", 10.5, "blue"),
        ] {
            let mut ch = state
                .build_new_character(id, name, "thaiHu", &json!({}), "kim")
                .await;
            ch["map"] = json!("bichThao");
            ch["instance"] = json!("");
            ch["realm"] = json!(1);
            ch["layer"] = json!(1);
            ch["guild"] = json!(guild);
            ch["pk"]["mode"] = json!("party");
            ch["x"] = json!(x);
            ch["y"] = json!(10.);
            ch["hp"] = json!(if id == 2 { 1 } else { 1000 });
            ch["mp"] = json!(1000);
            ch["stats"] = json!({"maxHp":1000,"maxMp":1000,"patk":1000000,"matk":1000000,"def":0,"res":0,
                "crit":0,"critDmg":1.5,"dodge":0,"aspd":1,"reflect":0,"lifesteal":0});
            if id == 1 {
                ch["inventory"] =
                    json!([{"uid":"banner","id":"doatHonPhien","qty":2,"bound":true}]);
            }
            let mut p = test_support::player(id, tx.clone());
            p.session_id = sid.into();
            p.name = name.into();
            p.x = x;
            p.y = 10.;
            p.realm = 1;
            p.layer = 1;
            p.hp = ch["hp"].as_i64().unwrap();
            p.max_hp = 1000;
            p.mp = 1000;
            p.max_mp = 1000;
            room.write().await.players.insert(sid.into(), p);
            state.active_sessions.insert(id, sid.into());
            state.db.write().await.characters.insert(id, ch);
        }
        (state, room, tx, rx)
    }

    async fn kill(
        state: &Arc<AppState>,
        room: &Arc<RwLock<MapRoom>>,
        tx: &mpsc::UnboundedSender<String>,
    ) -> String {
        assert!(
            handle(
                state,
                room,
                "killer",
                1,
                tx,
                "useItem",
                &json!({"uid":"banner","n":1})
            )
            .await
        );
        assert!(room.read().await.players["killer"]
            .effects
            .contains_key(BANNER));
        super::super::pvp::execute_pvp_skill(
            state,
            room,
            "killer",
            1,
            tx,
            "",
            Some("victim".into()),
        )
        .await;
        assert_eq!(room.read().await.players["victim"].hp, 0);
        let db = state.db.read().await;
        assert_eq!(db.characters[&2]["soul"]["status"], "waiting");
        db.characters[&2]["soul"]["id"].as_str().unwrap().to_owned()
    }

    async fn run_tick(
        state: &AppState,
        source: &Arc<RwLock<MapRoom>>,
        now: i64,
    ) -> anyhow::Result<()> {
        let mut room = source.write().await;
        commit_room_change(state, &mut room, |db, room| {
            tick(state, db, room, now);
            Ok(())
        })
        .await
    }

    #[tokio::test]
    async fn real_pvp_banner_kill_capture_and_remote_ally_rescue_follow_durable_deadlines() {
        let (state, room, tx, _rx) = fixture().await;
        let id = kill(&state, &room, &tx).await;
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"][0]["qty"],
            1
        );
        assert!(held(
            &state.db.read().await.characters[&2],
            chrono::Utc::now().timestamp_millis()
        ));
        handle(
            &state,
            &room,
            "killer",
            1,
            &tx,
            "soulCapture",
            &json!({"id":id}),
        )
        .await;
        let until = state.db.read().await.characters[&1]["soulChannel"]["until"]
            .as_i64()
            .unwrap();
        run_tick(&state, &room, until - 1).await.unwrap();
        assert_eq!(
            state.db.read().await.characters[&2]["soul"]["status"],
            "waiting"
        );
        run_tick(&state, &room, until).await.unwrap();
        {
            let db = state.db.read().await;
            assert_eq!(db.characters[&2]["soul"]["status"], "jailed");
            assert_eq!(db.characters[&2]["map"], "lacPhong");
            assert_eq!(db.characters[&2]["soul"]["location"]["map"], "bichThao");
            assert_eq!(db.characters[&2]["soul"]["until"], until + JAIL_MS);
            assert!(db.characters[&1]["soulChannel"].is_null());
        }
        assert!(!room.read().await.players["killer"]
            .effects
            .contains_key(BANNER));
        handle(
            &state,
            &room,
            "rescuer",
            3,
            &tx,
            "soulRescue",
            &json!({"id":id}),
        )
        .await;
        let until = state.db.read().await.characters[&3]["soulChannel"]["until"]
            .as_i64()
            .unwrap();
        run_tick(&state, &room, until).await.unwrap();
        let db = state.db.read().await;
        assert!(db.characters[&2]["soul"].is_null());
        assert_eq!(db.characters[&2]["hp"], 1000);
        assert_eq!(db.characters[&2]["map"], "lacPhong");
        assert!(db.characters[&3]["soulChannel"].is_null());
    }

    #[tokio::test]
    async fn banner_use_and_channel_completion_rollback_all_state_and_packets_on_failed_save() {
        let (state, room, tx, mut rx) = fixture().await;
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        handle(
            &state,
            &room,
            "killer",
            1,
            &tx,
            "useItem",
            &json!({"uid":"banner"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before);
        assert!(!room.read().await.players["killer"]
            .effects
            .contains_key(BANNER));
        assert_eq!(
            serde_json::from_str::<Value>(&rx.try_recv().unwrap()).unwrap()["type"],
            "toast"
        );
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(&blocked).unwrap();
        let id = kill(&state, &room, &tx).await;
        handle(
            &state,
            &room,
            "killer",
            1,
            &tx,
            "soulCapture",
            &json!({"id":id}),
        )
        .await;
        while rx.try_recv().is_ok() {}
        let before = serde_json::to_value(&*state.db.read().await).unwrap();
        let until = state.db.read().await.characters[&1]["soulChannel"]["until"]
            .as_i64()
            .unwrap();
        std::fs::create_dir(&blocked).unwrap();
        assert!(run_tick(&state, &room, until).await.is_err());
        assert_eq!(
            serde_json::to_value(&*state.db.read().await).unwrap(),
            before
        );
        assert!(room.read().await.players["killer"]
            .effects
            .contains_key(BANNER));
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(&blocked).unwrap();
        run_tick(&state, &room, until).await.unwrap();
        assert_eq!(
            state.db.read().await.characters[&2]["soul"]["status"],
            "jailed"
        );
    }

    #[tokio::test]
    async fn movement_player_damage_and_reconnect_cancel_channels_without_spending_banner() {
        let (state, room, tx, _rx) = fixture().await;
        let id = kill(&state, &room, &tx).await;
        handle(
            &state,
            &room,
            "killer",
            1,
            &tx,
            "soulCapture",
            &json!({"id":id}),
        )
        .await;
        let until = state.db.read().await.characters[&1]["soulChannel"]["until"]
            .as_i64()
            .unwrap();
        state.commit_player_position(1, 10.1, 10.).await.unwrap();
        assert!(state.db.read().await.characters[&1]["soulChannel"].is_null());
        room.write().await.players.get_mut("killer").unwrap().x = 10.1;
        run_tick(&state, &room, until).await.unwrap();
        assert!(room.read().await.players["killer"]
            .effects
            .contains_key(BANNER));
        assert_eq!(
            state.db.read().await.characters[&2]["soul"]["status"],
            "waiting"
        );
        let p = room.read().await.players["killer"].clone();
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["soulChannel"] = json!({"kind":"capture","until":until});
        player_damage(&mut db, &p);
        assert!(db.characters[&1]["soulChannel"].is_null());
        db.characters.get_mut(&1).unwrap()["soulChannel"] = json!({"kind":"capture","until":until});
        prepare_join(&state, db.characters.get_mut(&1).unwrap(), until);
        assert!(db.characters[&1]["soulChannel"].is_null());
    }

    #[tokio::test]
    async fn stale_wrong_line_range_and_membership_requests_cannot_hold_or_free_a_victim() {
        let (state, room, tx, _rx) = fixture().await;
        let id = kill(&state, &room, &tx).await;
        for (sid, account, command, data) in [
            ("victim", 2, "soulRescue", json!({"id":id})),
            ("rescuer", 3, "soulCapture", json!({"id":id})),
            ("killer", 1, "soulCapture", json!({"id":"2:forged"})),
        ] {
            handle(&state, &room, sid, account, &tx, command, &data).await;
        }
        assert!(state.db.read().await.characters[&1]["soulChannel"].is_null());
        assert!(state.db.read().await.characters[&3]["soulChannel"].is_null());
        room.write().await.line = 2;
        handle(
            &state,
            &room,
            "killer",
            1,
            &tx,
            "soulCapture",
            &json!({"id":id}),
        )
        .await;
        assert!(state.db.read().await.characters[&1]["soulChannel"].is_null());
        room.write().await.line = 1;
        room.write().await.players.get_mut("killer").unwrap().x = 20.;
        handle(
            &state,
            &room,
            "killer",
            1,
            &tx,
            "soulCapture",
            &json!({"id":id}),
        )
        .await;
        assert!(state.db.read().await.characters[&1]["soulChannel"].is_null());
        state.db.write().await.characters.get_mut(&3).unwrap()["guild"] = json!("other");
        handle(
            &state,
            &room,
            "rescuer",
            3,
            &tx,
            "soulRescue",
            &json!({"id":id}),
        )
        .await;
        assert!(state.db.read().await.characters[&3]["soulChannel"].is_null());
        let expires = state.db.read().await.characters[&2]["soul"]["until"]
            .as_i64()
            .unwrap();
        run_tick(&state, &room, expires).await.unwrap();
        assert!(state.db.read().await.characters[&2]["soul"].is_null());
        assert_eq!(state.db.read().await.characters[&2]["map"], "lacPhong");
        assert_eq!(state.db.read().await.characters[&2]["hp"], 1000);
    }

    #[tokio::test]
    async fn offline_deadlines_and_death_remove_holds_and_banner_without_resetting_timers() {
        let (state, room, tx, _rx) = fixture().await;
        let _id = kill(&state, &room, &tx).await;
        let expires = state.db.read().await.characters[&2]["soul"]["until"]
            .as_i64()
            .unwrap();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&2).unwrap();
            prepare_join(&state, ch, expires - 1);
            assert_eq!(ch["soul"]["until"], expires);
            assert_eq!(ch["hp"], 0);
            prepare_join(&state, ch, expires);
            assert!(ch["soul"].is_null());
            assert_eq!(ch["hp"], 1000);
            assert_eq!(ch["map"], "lacPhong");
        }
        {
            let mut room = room.write().await;
            let p = room.players.get_mut("killer").unwrap();
            p.hp = 0;
            p.dead_at = expires - 1;
        }
        run_tick(&state, &room, expires - 1).await.unwrap();
        assert!(!room.read().await.players["killer"]
            .effects
            .contains_key(BANNER));
        assert!(state.db.read().await.characters[&1]["effects"]
            .as_array()
            .unwrap()
            .iter()
            .all(|e| e["id"] != BANNER));
    }
}
