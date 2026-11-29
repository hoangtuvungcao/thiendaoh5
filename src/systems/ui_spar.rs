//! Consensual, nonlethal sparring. The durable round owns admission and saved
//! resources; a room only projects that round. See docs/local-sparring.md.
use crate::state::{AppState, MapRoom, PersistentDb, PlayerRoomEntity};
use anyhow::{anyhow, ensure, Context, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{collections::BTreeMap, sync::Arc};
use tokio::sync::{mpsc, RwLock};

const KEY: &str = "spar:v1";
const COUNTDOWN: i64 = 3_000;
const DURATION: i64 = 180_000;
const GRACE: i64 = 5_000;
const INVITE: i64 = 30_000;
const RADIUS: f64 = 8.;

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Invitation {
    from: u64,
    to: u64,
    from_sid: String,
    to_sid: String,
    from_name: String,
    room: String,
    expires: i64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Fighter {
    aid: u64,
    sid: String,
    name: String,
    saved: Value,
    out_at: i64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Outcome {
    reason: String,
    winner: Option<u64>,
    by: u64,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
struct Round {
    id: String,
    room: String,
    map: String,
    line: u32,
    x: f64,
    y: f64,
    r: f64,
    starts: i64,
    ends: i64,
    fighters: [Fighter; 2],
    pending: Option<Outcome>,
    settled: i64,
    /// Scheduled rounds are owned by the event ledger, not a client invitation.
    #[serde(default)]
    owner: String,
    #[serde(default)]
    end_hp: [f64; 2],
    #[serde(default)]
    damage: [i64; 2],
}

pub(crate) struct ScheduledRound<'a> {
    pub id: &'a str,
    pub owner: &'a str,
    pub fighters: [u64; 2],
    pub x: f64,
    pub y: f64,
    pub r: f64,
    pub starts: i64,
    pub ends: i64,
}
#[derive(Debug, Clone)]
pub(crate) struct ScheduledResult {
    pub winner: Option<u64>,
    pub reason: String,
    pub elapsed: i64,
    pub hp: [(u64, f64); 2],
    pub fought: [bool; 2],
}
#[derive(Default, Serialize, Deserialize)]
struct Book {
    invites: Vec<Invitation>,
    rounds: BTreeMap<String, Round>,
    asked: BTreeMap<u64, i64>,
}

fn load(db: &PersistentDb) -> Result<Book> {
    let b: Book = db.liveops_state.get(KEY).map_or_else(
        || Ok(Book::default()),
        |v| serde_json::from_value(v.clone()).context("Sổ tỉ thí không hợp lệ."),
    )?;
    ensure!(
        b.rounds.iter().all(|(id, r)| id == &r.id
            && id.starts_with("spar-")
            && r.fighters[0].aid != r.fighters[1].aid
            && r.fighters.iter().all(|f| f.aid != 0 && !f.sid.is_empty())
            && r.x.is_finite()
            && r.y.is_finite()
            && r.r.is_finite()
            && r.r > 0.
            && r.r <= 32.
            && (if r.owner.is_empty() {
                r.ends == r.starts.saturating_add(DURATION)
            } else {
                r.owner == "thiDau" && (20_000..=120_000).contains(&r.ends.saturating_sub(r.starts))
            })),
        "Sổ tỉ thí không hợp lệ."
    );
    Ok(b)
}
fn save(db: &mut PersistentDb, b: &Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(b)?);
    Ok(())
}
fn id(ch: &Value) -> Option<&str> {
    ch["svSpar"]["id"].as_str().filter(|id| !id.is_empty())
}
pub(crate) fn active(ch: &Value, _now: i64) -> bool {
    // A deadline needs settlement, not an implicit loss of death protection.
    id(ch).is_some() && ch["svSpar"]["settled"] != true
}
fn authorized<'a>(
    state: &AppState,
    db: &PersistentDb,
    room: &'a MapRoom,
    sid: &str,
    aid: u64,
) -> Result<&'a PlayerRoomEntity> {
    let p = room
        .players
        .get(sid)
        .filter(|p| p.account_id == aid && p.session_id == sid && !p.tx.is_closed())
        .context("Đạo hữu không còn ở đây.")?;
    ensure!(
        state
            .active_sessions
            .get(&aid)
            .is_some_and(|s| s.value() == sid),
        "Phiên đăng nhập đã thay đổi."
    );
    let ch = db
        .characters
        .get(&aid)
        .context("Không tìm thấy nhân vật.")?;
    ensure!(
        crate::ws::character_matches_room(ch, room)
            && ch["line"].as_u64().unwrap_or(1) == u64::from(room.line),
        "Đạo hữu đã rời bản đồ."
    );
    Ok(p)
}
fn ordinary(state: &AppState, room: &MapRoom) -> Result<()> {
    let map = state
        .maps
        .get(&room.map_id)
        .context("Bản đồ không hợp lệ.")?;
    ensure!(
        room.room_id == format!("room_{}_{}", room.map_id, room.line)
            && room.arena.is_none()
            && ["war", "contest", "duel", "vault"]
                .iter()
                .all(|k| { map[*k].is_null() || map[*k] == false }),
        "Chỉ được tỉ thí ở bản đồ thường."
    );
    Ok(())
}
fn ready(ch: &Value, p: &PlayerRoomEntity, now: i64) -> Result<()> {
    ensure!(
        super::inventory_smith::character_level(ch) >= 9,
        "Tỉ thí mở từ cấp 9."
    );
    ensure!(
        p.hp > 0
            && p.dead_at == 0
            && !p.meditate
            && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation"),
        "Hãy đứng dậy trước khi tỉ thí."
    );
    ensure!(
        !active(ch, now)
            && ch["instance"].as_str().is_none_or(str::is_empty)
            && !(ch["svActivity"].is_object()
                && ch["svActivity"]["settled"] != true
                && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now),
        "Đạo hữu đang bận."
    );
    ensure!(
        ["lastCombatAt", "lastHurtAt"].iter().all(|key| {
            let at = ch[*key].as_i64().unwrap_or(0);
            at == 0 || now.saturating_sub(at) >= 5_000
        }) && (p.last_attack_at == 0 || now.saturating_sub(p.last_attack_at) >= 5_000),
        "Vừa giao chiến, hãy chờ vài giây."
    );
    ensure!(
        p.x.is_finite() && p.y.is_finite() && p.max_hp > 0 && p.max_mp >= 0,
        "Trạng thái nhân vật không hợp lệ."
    );
    Ok(())
}
fn nearby(a: &PlayerRoomEntity, b: &PlayerRoomEntity) -> Result<()> {
    ensure!(
        a.account_id != b.account_id && (a.x - b.x).hypot(a.y - b.y) <= 6.,
        "Đạo hữu phải ở trong khoảng 6 ô."
    );
    Ok(())
}
fn snapshot(p: &PlayerRoomEntity, now: i64) -> Value {
    json!({"hp":p.hp,"mp":p.mp,"maxHp":p.max_hp,"maxMp":p.max_mp,
        "effects":super::combat_effects::serialize(&p.effects, now)})
}
fn packet(r: &Round, index: usize) -> Value {
    json!({"id":r.id,"foe":r.fighters[1-index].name,
        "startsAt":r.starts,"endsAt":r.ends,"outAt":r.fighters[index].out_at,
        "x":r.x,"y":r.y,"r":r.r,"ring":{"x":r.x,"y":r.y,"r":r.r}})
}
fn send(room: &MapRoom, aid: u64, kind: &str, data: Value) {
    for p in room.players.values().filter(|p| p.account_id == aid) {
        crate::ws::send_room_msg(&p.tx, kind, data.clone());
    }
}
fn toast(room: &MapRoom, aid: u64, key: &str, params: Value) {
    send(
        room,
        aid,
        "toast",
        json!({"kind":"info","i18n":{"k":key,"p":params}}),
    );
}
fn mirror(ch: &mut Value, r: &Round, index: usize) {
    ch["svSpar"] = packet(r, index);
    ch["svSpar"]["saved"] = r.fighters[index].saved.clone();
    if !r.owner.is_empty() {
        ch["svSpar"]["owner"] = json!(r.owner);
    }
}
fn restore_saved(state: &AppState, ch: &mut Value, saved: &Value, now: i64) {
    let base_hp = ch["stats"]["maxHp"]
        .as_i64()
        .unwrap_or_else(|| saved["maxHp"].as_i64().unwrap_or(1))
        .max(1);
    let restored = super::combat_effects::restore(state, &saved["effects"], now);
    let max_hp = super::combat_effects::effective_max_hp(state, base_hp, &restored, now);
    let max_mp = ch["stats"]["maxMp"]
        .as_i64()
        .unwrap_or_else(|| saved["maxMp"].as_i64().unwrap_or(0))
        .max(0);
    ch["hp"] = json!(saved["hp"].as_i64().unwrap_or(1).clamp(1, max_hp));
    ch["mp"] = json!(saved["mp"].as_i64().unwrap_or(0).clamp(0, max_mp));
    let effects: Vec<Value> = saved["effects"]
        .as_object()
        .into_iter()
        .flat_map(|m| m.values())
        .filter(|v| {
            v["until"]
                .as_i64()
                .or_else(|| v["ends"].as_i64())
                .unwrap_or(0)
                > now
        })
        .cloned()
        .collect();
    ch["effects"] = json!(effects);
    ch["svSpar"] = Value::Null;
}
fn settle(state: &AppState, db: &mut PersistentDb, r: &mut Round, outcome: Outcome, now: i64) {
    if r.settled != 0 {
        return;
    }
    r.settled = now.max(1);
    r.pending = Some(outcome);
    for f in &r.fighters {
        if let Some(ch) = db
            .characters
            .get_mut(&f.aid)
            .filter(|ch| id(ch) == Some(&r.id))
        {
            restore_saved(state, ch, &f.saved, now);
            ch["svSparReturn"] = json!({"id":r.id,"saved":f.saved,
                "reason":r.pending.as_ref().unwrap().reason,
                "winner":r.pending.as_ref().unwrap().winner,
                "by":r.pending.as_ref().unwrap().by,
                "foe":r.fighters.iter().find(|o|o.aid != f.aid).unwrap().name});
        }
    }
}
fn project_returns(state: &AppState, db: &mut PersistentDb, room: &mut MapRoom, now: i64) {
    let mut notices = Vec::new();
    let mut patches = serde_json::Map::new();
    for p in room.players.values_mut() {
        if !state
            .active_sessions
            .get(&p.account_id)
            .is_some_and(|s| s.value() == &p.session_id)
        {
            continue;
        }
        let Some(ch) = db.characters.get_mut(&p.account_id) else {
            continue;
        };
        let receipt = ch["svSparReturn"].clone();
        if !receipt.is_object() || active(ch, now) {
            continue;
        }
        p.effects = super::combat_effects::restore(state, &ch["effects"], now);
        super::ui_actions::sync_training_effects(ch, &mut p.effects, now);
        p.max_hp = super::combat_effects::effective_max_hp(
            state,
            ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp).max(1),
            &p.effects,
            now,
        );
        p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp).max(0);
        p.hp = ch["hp"].as_i64().unwrap_or(1).clamp(1, p.max_hp.max(1));
        p.mp = ch["mp"].as_i64().unwrap_or(0).clamp(0, p.max_mp.max(0));
        p.dead_at = 0;
        p.action.clear();
        p.target_id = None;
        p.auto_combat = false;
        p.meditate = false;
        ch["hp"] = json!(p.hp);
        ch["mp"] = json!(p.mp);
        ch["svSparReturn"] = Value::Null;
        crate::ws::send_room_msg(&p.tx, "spar", Value::Null);
        crate::ws::send_room_msg(&p.tx, "me", ch.clone());
        patches.insert(p.session_id.clone(), crate::ws::serialize_player_entity(p));
        let won = receipt["winner"].as_u64() == Some(p.account_id);
        let draw = receipt["winner"].is_null();
        let reason = receipt["reason"].as_str().unwrap_or("hit");
        let key = if draw {
            if reason == "time" {
                "msg.spar.time.draw"
            } else {
                "msg.spar.hit.draw"
            }
        } else {
            match (reason, won) {
                ("ko", true) => "msg.spar.ko.win",
                ("ko", false) => "msg.spar.ko.lose",
                ("out", true) => "msg.spar.out.win",
                ("out", false) => "msg.spar.out.lose",
                ("quit", true) => "msg.spar.quit.win",
                ("quit", false) => "msg.spar.quit.lose",
                ("gone", true) => "msg.spar.gone.win",
                ("gone", false) => "msg.spar.quit.lose",
                ("dead", true) => "msg.spar.dead.win",
                ("dead", false) => "msg.spar.dead.lose",
                ("time", true) => "msg.spar.time.win",
                _ => "msg.spar.time.lose",
            }
        };
        notices.push((p.account_id, key, json!({"name":receipt["foe"]})));
    }
    for (aid, key, params) in notices {
        toast(room, aid, key, params);
    }
    if !patches.is_empty() {
        crate::ws::broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    }
}
fn prune(b: &mut Book, now: i64) {
    b.invites.retain(|i| i.expires > now);
    b.rounds.retain(|_, r| {
        !r.owner.is_empty() || r.settled == 0 || now.saturating_sub(r.settled) < 600_000
    });
    b.asked.retain(|_, at| now.saturating_sub(*at) < INVITE);
}
fn ask(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    data: &Value,
    now: i64,
) -> Result<()> {
    ordinary(state, room)?;
    let p = authorized(state, db, room, sid, aid)?;
    ready(&db.characters[&aid], p, now)?;
    let name = data["name"]
        .as_str()
        .filter(|n| !n.is_empty())
        .context("Thiếu tên đạo hữu.")?;
    let candidates: Vec<_> = room.players.values().filter(|p| p.name == name).collect();
    ensure!(candidates.len() == 1, "Không tìm thấy đạo hữu ở gần.");
    let target = candidates[0];
    authorized(state, db, room, &target.session_id, target.account_id)?;
    ready(&db.characters[&target.account_id], target, now)?;
    nearby(p, target)?;
    let mut b = load(db)?;
    prune(&mut b, now);
    ensure!(
        b.asked
            .get(&aid)
            .is_none_or(|at| now.saturating_sub(*at) >= 5_000),
        "Vừa gửi lời mời, hãy chờ một chút."
    );
    b.invites
        .retain(|i| !(i.from == aid && i.to == target.account_id));
    let invite = Invitation {
        from: aid,
        to: target.account_id,
        from_sid: sid.into(),
        to_sid: target.session_id.clone(),
        from_name: p.name.clone(),
        room: room.room_id.clone(),
        expires: now.saturating_add(INVITE),
    };
    send(
        room,
        target.account_id,
        "invite",
        json!({"kind":"spar","from":p.name,"expires":invite.expires}),
    );
    toast(room, aid, "msg.spar.invited", json!({"name":name}));
    b.invites.push(invite);
    b.asked.insert(aid, now);
    save(db, &b)
}
fn reply(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    data: &Value,
    now: i64,
) -> Result<()> {
    authorized(state, db, room, sid, aid)?;
    let from = data["from"].as_str().context("Thiếu người mời.")?;
    let accept = data["accept"].as_bool().context("Phản hồi không hợp lệ.")?;
    let mut b = load(db)?;
    prune(&mut b, now);
    let index = b
        .invites
        .iter()
        .position(|i| {
            i.to == aid
                && i.to_sid == sid
                && i.from_name == from
                && i.room == room.room_id
                && i.expires > now
        })
        .context("Lời mời đã hết hạn hoặc phiên đăng nhập đã thay đổi.")?;
    let invite = b.invites.remove(index);
    if !accept {
        toast(
            room,
            invite.from,
            "msg.spar.declined",
            json!({"name":db.characters[&aid]["name"]}),
        );
        return save(db, &b);
    }
    ordinary(state, room)?;
    let a = authorized(state, db, room, &invite.from_sid, invite.from)?;
    let z = authorized(state, db, room, sid, aid)?;
    ready(&db.characters[&invite.from], a, now)?;
    ready(&db.characters[&aid], z, now)?;
    nearby(a, z)?;
    ensure!(
        !b.rounds.values().any(|r| r.settled == 0
            && r.fighters
                .iter()
                .any(|f| f.aid == aid || f.aid == invite.from)),
        "Đạo hữu đang trong trận tỉ thí khác."
    );
    let fighters = [a, z].map(|p| Fighter {
        aid: p.account_id,
        sid: p.session_id.clone(),
        name: p.name.clone(),
        saved: snapshot(p, now),
        out_at: 0,
    });
    let r = Round {
        id: format!("spar-{}", uuid::Uuid::new_v4()),
        room: room.room_id.clone(),
        map: room.map_id.clone(),
        line: room.line,
        x: (a.x + z.x) / 2.,
        y: (a.y + z.y) / 2.,
        r: RADIUS,
        starts: now.saturating_add(COUNTDOWN),
        ends: now.saturating_add(COUNTDOWN + DURATION),
        fighters,
        pending: None,
        settled: 0,
        owner: String::new(),
        end_hp: [0., 0.],
        damage: [0, 0],
    };
    for (index, f) in r.fighters.iter().enumerate() {
        let ch = db.characters.get_mut(&f.aid).unwrap();
        ch["hp"] = f.saved["hp"].clone();
        ch["mp"] = f.saved["mp"].clone();
        mirror(ch, &r, index);
        let p = room.players.get_mut(&f.sid).unwrap();
        p.target_id = None;
        p.auto_combat = false;
        crate::ws::send_room_msg(&p.tx, "spar", packet(&r, index));
    }
    b.invites
        .retain(|i| ![invite.from, aid].contains(&i.from) && ![invite.from, aid].contains(&i.to));
    b.rounds.insert(r.id.clone(), r);
    save(db, &b)
}
fn quit(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    sid: &str,
    aid: u64,
    now: i64,
) -> Result<()> {
    authorized(state, db, room, sid, aid)?;
    let key = id(&db.characters[&aid])
        .context("Không ở trong trận tỉ thí.")?
        .to_owned();
    let mut b = load(db)?;
    let r = b
        .rounds
        .get_mut(&key)
        .filter(|r| {
            r.settled == 0
                && r.room == room.room_id
                && r.fighters.iter().any(|f| f.aid == aid && f.sid == sid)
        })
        .context("Trận tỉ thí không còn hợp lệ.")?;
    let winner = r.fighters.iter().find(|f| f.aid != aid).map(|f| f.aid);
    let outcome = r.pending.clone().unwrap_or(Outcome {
        reason: "quit".into(),
        winner,
        by: aid,
    });
    capture_hp(r, room);
    settle(state, db, r, outcome, now);
    project_returns(state, db, room, now);
    save(db, &b)
}

/// Called only by the authoritative event ledger inside its room transaction.
/// The event chooses the roster, ring and deadlines; no client can create one.
pub(crate) fn start_scheduled(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    spec: ScheduledRound<'_>,
    now: i64,
) -> Result<()> {
    ensure!(
        spec.owner == "thiDau" && spec.id.starts_with("spar-td-"),
        "Chủ trận đấu không hợp lệ."
    );
    ensure!(
        room.map_id == "dienVoTruong" && spec.fighters[0] != spec.fighters[1],
        "Phòng thi đấu không hợp lệ."
    );
    ensure!(
        spec.x.is_finite()
            && spec.y.is_finite()
            && spec.r.is_finite()
            && spec.r > 0.
            && spec.r <= 32.
            && spec.starts >= now
            && (20_000..=120_000).contains(&spec.ends.saturating_sub(spec.starts)),
        "Lịch trận đấu không hợp lệ."
    );
    let mut b = load(db)?;
    if let Some(r) = b.rounds.get(spec.id) {
        ensure!(
            r.owner == spec.owner
                && r.room == room.room_id
                && r.fighters.each_ref().map(|f| f.aid) == spec.fighters,
            "Mã trận đấu đã sử dụng."
        );
        return Ok(());
    }
    ensure!(
        !b.rounds
            .values()
            .any(|r| r.settled == 0 && r.fighters.iter().any(|f| spec.fighters.contains(&f.aid))),
        "Đạo hữu đang trong trận đấu khác."
    );
    let mut fighters = Vec::new();
    for aid in spec.fighters {
        let p = room
            .players
            .values()
            .find(|p| p.account_id == aid)
            .context("Đối thủ đã rời phòng.")?;
        authorized(state, db, room, &p.session_id, aid)?;
        let ch = &db.characters[&aid];
        ensure!(
            !active(ch, now)
                && p.hp > 0
                && p.dead_at == 0
                && !p.meditate
                && !matches!(p.action.as_str(), "dead" | "breakthrough" | "tribulation"),
            "Đạo hữu chưa sẵn sàng."
        );
        ensure!(
            p.max_hp > 0 && p.max_mp >= 0,
            "Trạng thái nhân vật không hợp lệ."
        );
        fighters.push(Fighter {
            aid,
            sid: p.session_id.clone(),
            name: p.name.clone(),
            saved: snapshot(p, now),
            out_at: 0,
        });
    }
    let r = Round {
        id: spec.id.into(),
        owner: spec.owner.into(),
        room: room.room_id.clone(),
        map: room.map_id.clone(),
        line: room.line,
        x: spec.x,
        y: spec.y,
        r: spec.r,
        starts: spec.starts,
        ends: spec.ends,
        fighters: fighters.try_into().map_err(|_| anyhow!("Thiếu đấu thủ."))?,
        pending: None,
        settled: 0,
        end_hp: [1., 1.],
        damage: [0, 0],
    };
    let mut patches = serde_json::Map::new();
    for (index, f) in r.fighters.iter().enumerate() {
        let p = room.players.get_mut(&f.sid).unwrap();
        p.x = r.x + if index == 0 { -r.r * 0.6 } else { r.r * 0.6 };
        p.y = r.y;
        p.hp = p.max_hp;
        p.mp = p.max_mp;
        p.target_id = None;
        p.auto_combat = false;
        p.action.clear();
        let ch = db.characters.get_mut(&f.aid).unwrap();
        ch["x"] = json!(p.x);
        ch["y"] = json!(p.y);
        ch["hp"] = json!(p.hp);
        ch["mp"] = json!(p.mp);
        mirror(ch, &r, index);
        crate::ws::send_room_msg(&p.tx, "spar", packet(&r, index));
        crate::ws::send_room_msg(&p.tx, "me", ch.clone());
        patches.insert(p.session_id.clone(), crate::ws::serialize_player_entity(p));
    }
    crate::ws::broadcast_room_packet(room, &json!({"_op":"patch","players":patches}));
    b.invites
        .retain(|i| !spec.fighters.contains(&i.from) && !spec.fighters.contains(&i.to));
    b.rounds.insert(r.id.clone(), r);
    save(db, &b)
}

pub(crate) fn finish_scheduled(
    state: &AppState,
    db: &mut PersistentDb,
    id: &str,
    winner: Option<u64>,
    reason: &str,
    now: i64,
) -> Result<()> {
    let mut b = load(db)?;
    if let Some(r) = b
        .rounds
        .get_mut(id)
        .filter(|r| r.owner == "thiDau" && r.settled == 0)
    {
        ensure!(
            winner.is_none_or(|aid| r.fighters.iter().any(|f| f.aid == aid)),
            "Người thắng không hợp lệ."
        );
        let outcome = r.pending.clone().unwrap_or(Outcome {
            reason: reason.into(),
            winner,
            by: 0,
        });
        settle(state, db, r, outcome, now);
        save(db, &b)?;
    }
    Ok(())
}

/// Consuming this receipt and scoring the match share the event transaction.
/// Scheduled receipts are retained across restarts until this acknowledgment.
pub(crate) fn take_scheduled_result(
    db: &mut PersistentDb,
    id: &str,
) -> Result<Option<ScheduledResult>> {
    let mut b = load(db)?;
    let Some(r) = b
        .rounds
        .get(id)
        .filter(|r| r.owner == "thiDau" && r.settled != 0)
    else {
        return Ok(None);
    };
    let outcome = r.pending.as_ref().context("Thiếu kết quả trận đấu.")?;
    let result = ScheduledResult {
        winner: outcome.winner,
        reason: outcome.reason.clone(),
        elapsed: r.settled.saturating_sub(r.starts).max(0),
        hp: [
            (r.fighters[0].aid, r.end_hp[0]),
            (r.fighters[1].aid, r.end_hp[1]),
        ],
        fought: [0, 1].map(|i| {
            r.damage[i] as f64
                >= r.fighters[1 - i].saved["maxHp"]
                    .as_i64()
                    .unwrap_or(1)
                    .max(1) as f64
                    * 0.02
        }),
    };
    b.rounds.remove(id);
    save(db, &b)?;
    Ok(Some(result))
}
pub(crate) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if !matches!(cmd, "sparAsk" | "sparQuit") && !(cmd == "inviteReply" && data["kind"] == "spar") {
        return false;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let mut room = room_arc.write().await;
    let result = crate::ws::commit_room_change(state, &mut room, |db, room| {
        authorized(state, db, room, sid, aid)?;
        checkpoint_room(state, db, room, now)?;
        match cmd {
            "sparAsk" => ask(state, db, room, sid, aid, data, now),
            "inviteReply" => reply(state, db, room, sid, aid, data, now),
            _ => quit(state, db, room, sid, aid, now),
        }
    })
    .await;
    if let Err(e) = result {
        crate::ws::reject_action(tx, &e.to_string());
    }
    true
}
/// Participants may attack only their accepted opponent after the countdown.
/// Outsiders retain ordinary PK admission; an actual outsider hit interrupts.
pub(crate) fn can_attack(
    db: &PersistentDb,
    room: &MapRoom,
    source: u64,
    target: u64,
    now: i64,
) -> Option<bool> {
    let ch = db.characters.get(&source)?;
    if !active(ch, now) {
        if db
            .characters
            .get(&target)
            .is_some_and(|target| active(target, now) && target["svSpar"]["owner"] == "thiDau")
        {
            return Some(false);
        }
        return None;
    }
    let Ok(b) = load(db) else {
        return Some(false);
    };
    let Some(r) = id(ch).and_then(|id| b.rounds.get(id)) else {
        return Some(false);
    };
    Some(
        r.settled == 0
            && r.pending.is_none()
            && now >= r.starts
            && now < r.ends
            && r.room == room.room_id
            && r.map == room.map_id
            && r.line == room.line
            && r.fighters.iter().any(|f| f.aid == source)
            && r.fighters.iter().any(|f| f.aid == target)
            && source != target
            && r.fighters.iter().all(|f| {
                db.characters.get(&f.aid).is_some_and(|c| {
                    id(c) == Some(&r.id) && crate::ws::character_matches_room(c, room)
                }) && room.players.get(&f.sid).is_some_and(|p| {
                    p.account_id == f.aid
                        && p.session_id == f.sid
                        && p.hp > 0
                        && p.dead_at == 0
                        && !p.tx.is_closed()
                })
            }),
    )
}
/// Called after every real HP subtraction, including DOT and reflection. True
/// means a spar opponent hit: keep the victim at one HP and skip real deaths.
pub(crate) fn note_hit(
    db: &mut PersistentDb,
    source: u64,
    target: u64,
    before: i64,
    after: i64,
    now: i64,
) -> Result<bool> {
    let Some(key) = db
        .characters
        .get(&target)
        .filter(|ch| active(ch, now))
        .and_then(id)
        .map(str::to_owned)
    else {
        return Ok(false);
    };
    let mut b = load(db)?;
    let Some(r) = b.rounds.get_mut(&key).filter(|r| r.settled == 0) else {
        return Ok(false);
    };
    let pair = source != target
        && r.fighters.iter().any(|f| f.aid == source)
        && r.fighters.iter().any(|f| f.aid == target);
    if pair && now >= r.starts && now < r.ends && r.pending.is_none() {
        let index = usize::from(r.fighters[1].aid == source);
        r.damage[index] =
            r.damage[index].saturating_add(before.max(0).saturating_sub(after.max(0)).max(0));
    }
    if before > after && r.pending.is_none() {
        if pair && after <= 0 {
            r.pending = Some(Outcome {
                reason: "ko".into(),
                winner: Some(source),
                by: source,
            });
        } else if !pair && source != target && (source != 0 || after > 0) {
            r.pending = Some(Outcome {
                reason: "hit".into(),
                winner: None,
                by: source,
            });
        } else if after <= 0 {
            r.pending = Some(Outcome {
                reason: "dead".into(),
                winner: r.fighters.iter().find(|f| f.aid != target).map(|f| f.aid),
                by: source,
            });
        }
    }
    save(db, &b)?;
    Ok(pair)
}
fn live<'a>(
    state: &AppState,
    db: &PersistentDb,
    room: &'a MapRoom,
    f: &Fighter,
) -> Option<&'a PlayerRoomEntity> {
    authorized(state, db, room, &f.sid, f.aid).ok()
}
fn timeout(a: &PlayerRoomEntity, b: &PlayerRoomEntity) -> Option<u64> {
    timeout_margin(a, b, 0.01)
}
fn capture_hp(r: &mut Round, room: &MapRoom) {
    for (index, f) in r.fighters.iter().enumerate() {
        if let Some(p) = room.players.get(&f.sid).filter(|p| p.account_id == f.aid) {
            r.end_hp[index] = (p.hp.max(0) as f64 / p.max_hp.max(1) as f64).clamp(0., 1.);
        }
    }
}
fn timeout_margin(a: &PlayerRoomEntity, b: &PlayerRoomEntity, margin: f64) -> Option<u64> {
    let delta =
        a.hp.max(0) as f64 / a.max_hp.max(1) as f64 - b.hp.max(0) as f64 / b.max_hp.max(1) as f64;
    if delta.abs() < margin {
        None
    } else if delta > 0. {
        Some(a.account_id)
    } else {
        Some(b.account_id)
    }
}
pub(crate) fn checkpoint_room(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    now: i64,
) -> Result<()> {
    if !room.players.values().any(|p| {
        db.characters
            .get(&p.account_id)
            .is_some_and(|ch| active(ch, now) || ch["svSparReturn"].is_object())
    }) {
        return Ok(());
    }
    let mut b = load(db)?;
    let orphaned: Vec<_> = room
        .players
        .values()
        .filter_map(|p| {
            let ch = db.characters.get(&p.account_id)?;
            let key = id(ch)?;
            (!b.rounds.get(key).is_some_and(|r| {
                r.settled == 0 && r.fighters.iter().any(|f| f.aid == p.account_id)
            }))
            .then_some(p.account_id)
        })
        .collect();
    for aid in orphaned {
        let ch = db.characters.get_mut(&aid).unwrap();
        let saved = ch["svSpar"]["saved"].clone();
        let old = ch["svSpar"].clone();
        restore_saved(state, ch, &saved, now);
        ch["svSparReturn"] = json!({"id":old["id"],"foe":old["foe"],"reason":"hit","winner":null});
    }
    let present: std::collections::HashSet<_> =
        room.players.values().map(|p| p.account_id).collect();
    for r in b.rounds.values_mut().filter(|r| {
        r.settled == 0
            && (r.room == room.room_id || r.fighters.iter().any(|f| present.contains(&f.aid)))
    }) {
        let players = r.fighters.each_ref().map(|f| live(state, db, room, f));
        let mut outcome = r.pending.clone();
        if outcome.is_none() && r.room != room.room_id {
            let remaining: Vec<_> = r
                .fighters
                .iter()
                .filter(|f| !present.contains(&f.aid))
                .collect();
            outcome = Some(Outcome {
                reason: "gone".into(),
                winner: if remaining.len() == 1 {
                    Some(remaining[0].aid)
                } else {
                    None
                },
                by: 0,
            });
        }
        if outcome.is_none() && players.iter().any(Option::is_none) {
            outcome = Some(Outcome {
                reason: "gone".into(),
                winner: match (&players[0], &players[1]) {
                    (Some(p), None) | (None, Some(p)) => Some(p.account_id),
                    _ => None,
                },
                by: 0,
            });
        }
        if outcome.is_none() {
            let a = players[0].unwrap();
            let z = players[1].unwrap();
            if a.hp <= 0 || a.dead_at != 0 || z.hp <= 0 || z.dead_at != 0 {
                let alive = [a, z]
                    .into_iter()
                    .filter(|p| p.hp > 0 && p.dead_at == 0)
                    .collect::<Vec<_>>();
                outcome = Some(Outcome {
                    reason: "dead".into(),
                    winner: if alive.len() == 1 {
                        Some(alive[0].account_id)
                    } else {
                        None
                    },
                    by: 0,
                });
            } else if now >= r.starts {
                for (i, p) in [a, z].into_iter().enumerate() {
                    let inside = p.x.is_finite()
                        && p.y.is_finite()
                        && (p.x - r.x).hypot(p.y - r.y) <= r.r + 0.35;
                    let old = r.fighters[i].out_at;
                    r.fighters[i].out_at = if inside {
                        0
                    } else if old == 0 {
                        now.saturating_add(GRACE)
                    } else {
                        old
                    };
                    if old != r.fighters[i].out_at {
                        send(room, p.account_id, "spar", packet(r, i));
                    }
                }
                let outside = r
                    .fighters
                    .each_ref()
                    .map(|f| f.out_at > 0 && now >= f.out_at);
                if outside[0] || outside[1] {
                    outcome = Some(Outcome {
                        reason: "out".into(),
                        winner: match outside {
                            [true, false] => Some(z.account_id),
                            [false, true] => Some(a.account_id),
                            _ => None,
                        },
                        by: 0,
                    });
                } else if now >= r.ends {
                    outcome = Some(Outcome {
                        reason: "time".into(),
                        winner: if r.owner.is_empty() {
                            timeout(a, z)
                        } else {
                            timeout_margin(a, z, 0.02)
                        },
                        by: 0,
                    });
                }
            }
        }
        if let Some(outcome) = outcome {
            capture_hp(r, room);
            settle(state, db, r, outcome, now);
        }
    }
    prune(&mut b, now);
    save(db, &b)?;
    project_returns(state, db, room, now);
    Ok(())
}
/// Login invalidates the old live session and restores its opponent as well.
/// A return receipt lets the opponent's existing room projection catch up.
pub(crate) fn restore_character(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    now: i64,
) -> Result<bool> {
    let Some(ch) = db.characters.get(&aid) else {
        return Ok(false);
    };
    let key = id(ch).map(str::to_owned);
    if key.is_none() {
        if ch["svSparReturn"].is_object() {
            db.characters.get_mut(&aid).unwrap()["svSparReturn"] = Value::Null;
            return Ok(true);
        }
        return Ok(false);
    }
    let mut b = load(db)?;
    if let Some(r) = b
        .rounds
        .get_mut(key.as_deref().unwrap())
        .filter(|r| r.settled == 0)
    {
        let outcome = r.pending.clone().unwrap_or(Outcome {
            reason: "gone".into(),
            winner: r.fighters.iter().find(|f| f.aid != aid).map(|f| f.aid),
            by: aid,
        });
        settle(state, db, r, outcome, now);
    } else {
        let ch = db.characters.get_mut(&aid).unwrap();
        let saved = ch["svSpar"]["saved"].clone();
        restore_saved(state, ch, &saved, now);
    }
    db.characters.get_mut(&aid).unwrap()["svSparReturn"] = Value::Null;
    save(db, &b)?;
    Ok(true)
}

#[cfg(test)]
#[path = "ui_spar_tests.rs"]
mod tests;
