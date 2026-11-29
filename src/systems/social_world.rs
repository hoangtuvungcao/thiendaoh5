//! Persistent guild, bounty, mentor and partner lifecycles. Undocumented server
//! balances follow GAMEPLAY_COMPLETION_LOCAL_RULES_2026-11-27.md.
use super::super::inventory_smith::{
    character_level as level, hourly_linh_thach, insert_owned_item,
};
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, bail, ensure, Result};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::mpsc;

pub(super) fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
pub(super) fn day(now: i64) -> String {
    chrono::DateTime::from_timestamp_millis(now + 25_200_000)
        .unwrap()
        .format("%Y-%m-%d")
        .to_string()
}
pub(super) fn add(ch: &mut Value, key: &str, n: i64) {
    ch[key] = json!(ch[key].as_i64().unwrap_or(0).saturating_add(n));
}
pub(super) fn charge(ch: &mut Value, key: &str, n: i64) -> Result<()> {
    ensure!(
        n >= 0 && ch[key].as_i64().unwrap_or(0) >= n,
        "Không đủ tài nguyên."
    );
    add(ch, key, -n);
    Ok(())
}
pub(super) fn reward(state: &AppState, ch: &mut Value, reward: &Value) -> Result<()> {
    for key in ["linhThach", "tuVi"] {
        if let Some(n) = reward[key].as_i64() {
            ensure!(n >= 0, "Thưởng không hợp lệ.");
            add(ch, key, n);
        }
    }
    for key in ["ngoc", "khoa"] {
        if let Some(n) = reward[key].as_i64() {
            object(&mut ch["wallet"]);
            add(&mut ch["wallet"], key, n);
        }
    }
    for item in reward["items"].as_array().into_iter().flatten() {
        insert_owned_item(state, ch, item.clone()).map_err(anyhow::Error::msg)?;
    }
    Ok(())
}
fn named(db: &PersistentDb, n: &str) -> Result<u64> {
    db.characters
        .iter()
        .find(|(_, c)| c["name"] == n)
        .map(|(id, _)| *id)
        .ok_or_else(|| anyhow!("Không tìm thấy đạo hữu."))
}
fn name(ch: &Value) -> &str {
    ch["name"].as_str().unwrap_or("")
}

/// Snapshot the map of each live character, ignoring stale room/session rows.
async fn live_character_maps(state: &AppState) -> HashMap<u64, String> {
    let rooms = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect::<Vec<_>>();
    let mut result = HashMap::new();
    for room in rooms {
        let room = room.read().await;
        for player in room.players.values() {
            if state
                .active_sessions
                .get(&player.account_id)
                .is_some_and(|session| session.value() == &player.session_id)
            {
                result.insert(player.account_id, room.map_id.clone());
            }
        }
    }
    result
}

fn bounty_board(db: &PersistentDb, who: u64, now: i64, live_maps: &HashMap<u64, String>) -> Value {
    let mut target_counts = HashMap::<u64, usize>::new();
    for row in db
        .characters
        .values()
        .flat_map(|ch| ch["svBounties"].as_array().into_iter().flatten())
    {
        if row["endsAt"].as_i64().unwrap_or(0) > now {
            if let Some(target) = row["target"].as_u64() {
                *target_counts.entry(target).or_default() += 1;
            }
        }
    }

    let mut list = db
        .characters
        .iter()
        .flat_map(|(owner, ch)| {
            ch["svBounties"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|row| row["endsAt"].as_i64().unwrap_or(0) > now)
                .map(move |row| (*owner, row))
        })
        .map(|(owner, row)| {
            let target_id = row["target"].as_u64();
            let target = target_id.and_then(|id| db.characters.get(&id));
            let mut public = row.clone();
            public["mine"] = json!(owner == who);
            public["n"] = json!(target_id
                .and_then(|id| target_counts.get(&id).copied())
                .unwrap_or(1));
            if let Some(target) = target {
                public["name"] = target["name"].clone();
                public["sect"] = target["sect"].clone();
                public["gender"] = target["appearance"]["gender"].clone();
                public["realm"] = target["realm"].clone();
                public["layer"] = target["layer"].clone();
            }
            let map = target_id.and_then(|id| live_maps.get(&id));
            public["online"] = json!(map.is_some());
            if let Some(map) = map {
                public["map"] = json!(map);
            } else {
                public.as_object_mut().unwrap().remove("map");
            }
            public
        })
        .collect::<Vec<_>>();
    list.sort_by(|a, b| {
        a["endsAt"]
            .as_i64()
            .cmp(&b["endsAt"].as_i64())
            .then_with(|| a["name"].as_str().cmp(&b["name"].as_str()))
    });
    json!({"list":list})
}

fn mentor_board(db: &PersistentDb, now: i64, live_maps: &HashMap<u64, String>) -> Value {
    let mut list = db
        .characters
        .iter()
        .filter_map(|(id, ch)| {
            let pupils = db
                .characters
                .values()
                .filter(|pupil| pupil["mentor"]["master"].as_u64() == Some(*id))
                .count();
            (ch["mentorSeek"]
                .as_bool()
                .unwrap_or(ch["mentor"]["seek"] == true)
                && live_maps.contains_key(id)
                && level(ch) >= 18
                && ch["mentor"]["master"].is_null()
                && ch["mentor"]["cd"].as_i64().unwrap_or(0) <= now
                && pupils < 3)
                .then(|| {
                    let mut entry = json!({
                        "aid":id,
                        "name":ch["name"],
                        "sect":ch["sect"],
                        "gender":ch["appearance"]["gender"],
                        "realm":ch["realm"],
                        "layer":ch["layer"],
                        "pupils":pupils,
                        "online":live_maps.contains_key(id)
                    });
                    if let Some(map) = live_maps.get(id) {
                        entry["map"] = json!(map);
                    }
                    entry
                })
        })
        .collect::<Vec<_>>();
    list.sort_by(|a, b| {
        b["online"]
            .as_bool()
            .cmp(&a["online"].as_bool())
            .then_with(|| a["name"].as_str().cmp(&b["name"].as_str()))
    });
    json!({"list":list})
}

fn partner_info(db: &PersistentDb, actor: &Value, live_maps: &HashMap<u64, String>) -> Value {
    db.characters
        .iter()
        .find_map(|(id, ch)| {
            (ch["name"] == actor["name"])
                .then(|| super::super::social_bonds::partner_snapshot(db, *id, live_maps))
        })
        .unwrap_or_else(|| json!({"partner":null}))
}

fn strings(v: &Value) -> Vec<String> {
    v.as_array()
        .into_iter()
        .flatten()
        .filter_map(|v| v.as_str().or_else(|| v["name"].as_str()))
        .map(str::to_owned)
        .collect()
}
fn friend(ch: &Value, n: &str) -> bool {
    strings(&ch["friends"]).iter().any(|s| s == n)
}
fn guild_index(db: &PersistentDb, ch: &Value) -> Result<usize> {
    db.guilds
        .iter()
        .position(|g| g["id"] == ch["guild"] && g["id"].is_string())
        .ok_or_else(|| anyhow!("Chưa gia nhập tông môn."))
}
fn member_index(g: &Value, aid: u64) -> Result<usize> {
    g["members"]
        .as_array()
        .and_then(|a| a.iter().position(|m| m["aid"] == aid))
        .ok_or_else(|| anyhow!("Không phải thành viên tông môn."))
}
fn recalc(g: &mut Value) {
    let exp = g["exp"].as_i64().unwrap_or(0);
    g["level"] = json!((1 + (exp / 2000 + 1).ilog2() as i64).clamp(1, 10));
    g["cap"] = json!(20 + g["level"].as_i64().unwrap_or(1) * 5);
}
fn daily_member(m: &mut Value, today: &str) {
    if m["day"] != today {
        m["day"] = json!(today);
        m["signedToday"] = json!(false);
        m["ngocToday"] = json!(false);
        m["donated"] = json!(0);
        m["claims"] = json!([]);
    }
}
fn add_member(db: &mut PersistentDb, gi: usize, aid: u64, now: i64) -> Result<()> {
    let ch = &db.characters[&aid];
    ensure!(
        ch["guild"].as_str().is_none_or(str::is_empty),
        "Đạo hữu đã có tông môn."
    );
    ensure!(
        db.guilds[gi]["members"].as_array().unwrap().len()
            < (db.guilds[gi]["cap"].as_u64().unwrap_or(25) as usize),
        "Tông môn đã đủ người."
    );
    let row = json!({"aid":aid,"name":ch["name"],"rank":4,"since":now,"contribution":0,"total":0,"donated":0,"donateCap":100000,"signedToday":false,"ngocToday":false,"claims":[]});
    db.characters.get_mut(&aid).unwrap()["guild"] = db.guilds[gi]["id"].clone();
    db.guilds[gi]["members"].as_array_mut().unwrap().push(row);
    Ok(())
}
pub(super) fn guild_view(db: &PersistentDb, who: u64) -> Value {
    let Some(ch) = db.characters.get(&who) else {
        return Value::Null;
    };
    let Ok(gi) = guild_index(db, ch) else {
        return Value::Null;
    };
    let mut g = db.guilds[gi].clone();
    let Ok(mi) = member_index(&g, who) else {
        return Value::Null;
    };
    let today = day(chrono::Utc::now().timestamp_millis());
    for member in g["members"].as_array_mut().into_iter().flatten() {
        daily_member(member, &today);
    }
    g["me"] = g["members"][mi].clone();
    g["me"]["donateCap"] = json!(100000);
    g["boss"] = super::activities::guild_boss_status(db, &g, chrono::Utc::now().timestamp_millis());
    g["tasks"] = json!([]);
    g
}
pub(super) async fn publish(state: &Arc<AppState>, ids: &[u64]) {
    let targets: Vec<_> = state.rooms.iter().map(|r| r.value().clone()).collect();
    let db = state.db.read().await;
    let snapshots: Vec<_> = ids
        .iter()
        .filter_map(|id| {
            db.characters.get(id).map(|c| {
                (
                    *id,
                    super::super::social_bonds::public_character(
                        c,
                        chrono::Utc::now().timestamp_millis(),
                    ),
                    guild_view(&db, *id),
                )
            })
        })
        .collect();
    drop(db);
    for room in targets {
        let mut room = room.write().await;
        for (id, ch, guild) in &snapshots {
            for p in room.players.values_mut().filter(|p| p.account_id == *id) {
                p.guild = ch["guild"].as_str().unwrap_or("").into();
                p.ally = ch["ally"]["name"].as_str().unwrap_or("").into();
                send_room_msg(&p.tx, "me", ch.clone());
                send_room_msg(&p.tx, "wallet", ch["wallet"].clone());
                send_room_msg(&p.tx, "guild", guild.clone());
            }
        }
    }
}

/// Emit the native views only after mutate_persisted has committed both sides.
async fn publish_advanced(state: &Arc<AppState>, ids: &[u64], cmd: &str, now: i64) {
    let maps = live_character_maps(state).await;
    let db = state.db.read().await;
    let packets = ids
        .iter()
        .map(|id| {
            let mut packets = Vec::new();
            if cmd == "bountyPost" {
                packets.push(("bounties", bounty_board(&db, *id, now, &maps)));
            }
            if cmd.starts_with("mentor") || cmd.starts_with("partner") || cmd == "inviteReply" {
                packets.push((
                    "friends",
                    super::super::social_relationships::friends_snapshot(&db, *id, &maps),
                ));
            }
            if cmd.starts_with("partner") || cmd == "inviteReply" || cmd == "ringUp" {
                packets.push((
                    "partner",
                    super::super::social_bonds::partner_snapshot(&db, *id, &maps),
                ));
            }
            (*id, packets)
        })
        .collect::<Vec<_>>();
    drop(db);
    let rooms = state
        .rooms
        .iter()
        .map(|r| r.value().clone())
        .collect::<Vec<_>>();
    for room in rooms {
        let room = room.read().await;
        for (id, packets) in &packets {
            for player in room.players.values().filter(|p| {
                p.account_id == *id
                    && state
                        .active_sessions
                        .get(id)
                        .is_some_and(|session| session.value() == &p.session_id)
            }) {
                for (kind, data) in packets {
                    send_room_msg(&player.tx, kind, data.clone());
                }
            }
        }
    }
}

fn guild_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    cmd: &str,
    data: &Value,
    now: i64,
) -> Result<Vec<u64>> {
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    let today = day(now);
    if cmd == "guildCreate" {
        ensure!(
            actor["guild"].as_str().is_none_or(str::is_empty) && level(&actor) >= 9,
            "Cần Trúc Cơ và chưa có tông môn."
        );
        let n = data["name"].as_str().unwrap_or("").trim();
        ensure!(
            (2..=16).contains(&n.chars().count()) && !n.chars().any(char::is_control),
            "Tên tông môn không hợp lệ."
        );
        ensure!(
            !db.guilds.iter().any(|g| g["name"]
                .as_str()
                .is_some_and(|s| s.to_lowercase() == n.to_lowercase())),
            "Tên tông môn đã được dùng."
        );
        charge(db.characters.get_mut(&who).unwrap(), "linhThach", 5000)?;
        let id = uuid::Uuid::new_v4().to_string();
        db.characters.get_mut(&who).unwrap()["guild"] = json!(id);
        db.guilds.push(json!({"id":id,"name":n,"emblem":data["emblem"].as_str().unwrap_or("long"),"level":1,"exp":0,"cap":25,"notice":"","auto":null,"wars":[],"applicants":[],"members":[{"aid":who,"name":actor["name"],"rank":0,"since":now,"contribution":0,"total":0,"donated":0,"donateCap":100000,"signedToday":false,"ngocToday":false,"claims":[]}]}));
        return Ok(vec![who]);
    }
    if cmd == "guildApply" {
        ensure!(
            actor["guild"].as_str().is_none_or(str::is_empty),
            "Đã có tông môn."
        );
        let gi = db
            .guilds
            .iter()
            .position(|g| g["id"] == data["id"])
            .ok_or_else(|| anyhow!("Tông môn không tồn tại."))?;
        if db.guilds[gi]["auto"].is_object()
            && actor["realm"].as_i64().unwrap_or(0)
                >= db.guilds[gi]["auto"]["realm"].as_i64().unwrap_or(0)
            && actor["power"].as_i64().unwrap_or(0)
                >= db.guilds[gi]["auto"]["power"].as_i64().unwrap_or(0)
        {
            add_member(db, gi, who, now)?;
        } else {
            let rows = db.guilds[gi]["applicants"].as_array_mut().unwrap();
            ensure!(!rows.contains(&actor["name"]), "Đã gửi đơn.");
            ensure!(rows.len() < 100, "Danh sách đơn đã đầy.");
            rows.push(actor["name"].clone());
        }
        return Ok(db.guilds[gi]["members"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|m| m["aid"].as_u64())
            .chain([who])
            .collect());
    }
    let gi = guild_index(db, &actor)?;
    let mi = member_index(&db.guilds[gi], who)?;
    daily_member(&mut db.guilds[gi]["members"][mi], &today);
    let rank = db.guilds[gi]["members"][mi]["rank"].as_i64().unwrap_or(4);
    let mut ids = db.guilds[gi]["members"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|m| m["aid"].as_u64())
        .collect::<Vec<_>>();
    match cmd {
        "guildSign" => {
            let m = &mut db.guilds[gi]["members"][mi];
            ensure!(m["signedToday"] != true, "Hôm nay đã điểm danh.");
            m["signedToday"] = json!(true);
            add(m, "contribution", 30);
            add(m, "total", 30);
            add(&mut db.guilds[gi], "exp", 50);
            crate::ws::record_quest_event(state, db.characters.get_mut(&who).unwrap(), "guildSign");
            crate::systems::liveops::record_progress(
                state,
                db.characters.get_mut(&who).unwrap(),
                "guildSign",
                1,
                now,
            );
        }
        "guildDonate" | "guildDonateNgoc" => {
            let amount = if cmd == "guildDonateNgoc" {
                100
            } else {
                data["amount"]
                    .as_i64()
                    .filter(|n| *n > 0)
                    .ok_or_else(|| anyhow!("Số cống hiến không hợp lệ."))?
            };
            let m = &db.guilds[gi]["members"][mi];
            if cmd == "guildDonateNgoc" {
                ensure!(m["ngocToday"] != true, "Hôm nay đã cống hiến ngọc.");
                let ch = db.characters.get_mut(&who).unwrap();
                let pay = if ch["wallet"]["khoa"].as_i64().unwrap_or(0) >= 100 {
                    "khoa"
                } else {
                    "ngoc"
                };
                charge(&mut ch["wallet"], pay, 100)?;
                if pay == "ngoc" {
                    crate::systems::liveops::record_spend(state, ch, 100, now);
                }
            } else {
                ensure!(
                    amount + m["donated"].as_i64().unwrap_or(0) <= 100000,
                    "Vượt giới hạn cống hiến hôm nay."
                );
                charge(db.characters.get_mut(&who).unwrap(), "linhThach", amount)?;
            }
            let points = if cmd == "guildDonateNgoc" {
                150
            } else {
                (amount / 100).max(1)
            };
            let m = &mut db.guilds[gi]["members"][mi];
            add(m, "contribution", points);
            add(m, "total", points);
            if cmd == "guildDonateNgoc" {
                m["ngocToday"] = json!(true);
            } else {
                add(m, "donated", amount);
            }
            add(
                &mut db.guilds[gi],
                "exp",
                if cmd == "guildDonateNgoc" {
                    3000
                } else {
                    points
                },
            );
        }
        "guildNotice" => {
            ensure!(rank <= 1, "Không đủ quyền.");
            let text = data["text"].as_str().unwrap_or("");
            ensure!(text.chars().count() <= 120, "Thông báo tối đa 120 ký tự.");
            db.guilds[gi]["notice"] = json!(text);
        }
        "guildAuto" => {
            ensure!(rank <= 1, "Không đủ quyền.");
            ensure!(
                data["auto"].is_null() || data["auto"].is_object(),
                "Điều kiện không hợp lệ."
            );
            db.guilds[gi]["auto"] = data["auto"].clone();
        }
        "guildEmblem" => {
            ensure!(rank == 0, "Chỉ tông chủ được đổi huy hiệu.");
            let emblem = data["emblem"]
                .as_str()
                .filter(|s| s.len() <= 48)
                .ok_or_else(|| anyhow!("Huy hiệu không hợp lệ."))?;
            db.guilds[gi]["emblem"] = json!(emblem);
        }
        "guildInvite" | "guildDecide" => {
            ensure!(rank <= 2, "Không đủ quyền thu nhận thành viên.");
            let n = data["name"].as_str().unwrap_or("");
            let target = named(db, n)?;
            if cmd == "guildInvite" {
                object(&mut db.characters.get_mut(&target).unwrap()["svGuildInvite"]);
                db.characters.get_mut(&target).unwrap()["svGuildInvite"] =
                    json!({"id":db.guilds[gi]["id"],"by":actor["name"],"expires":now+30000});
            } else {
                ensure!(
                    strings(&db.guilds[gi]["applicants"]).contains(&n.to_owned()),
                    "Đơn đã hết hạn."
                );
                db.guilds[gi]["applicants"]
                    .as_array_mut()
                    .unwrap()
                    .retain(|v| v != n);
                if data["accept"] == true {
                    add_member(db, gi, target, now)?;
                }
            }
            ids.push(target);
        }
        "guildRank" | "guildKick" => {
            let target = named(db, data["name"].as_str().unwrap_or(""))?;
            let ti = member_index(&db.guilds[gi], target)?;
            let old = db.guilds[gi]["members"][ti]["rank"].as_i64().unwrap_or(4);
            ensure!(
                who != target && rank < old,
                "Không đủ quyền với thành viên này."
            );
            if cmd == "guildKick" {
                db.guilds[gi]["members"].as_array_mut().unwrap().remove(ti);
                db.characters.get_mut(&target).unwrap()["guild"] = Value::Null;
            } else {
                let new = data["rank"]
                    .as_i64()
                    .filter(|r| (0..=4).contains(r))
                    .ok_or_else(|| anyhow!("Chức vụ không hợp lệ."))?;
                ensure!(rank == 0 || new > rank, "Không đủ quyền bổ nhiệm.");
                if new == 0 {
                    db.guilds[gi]["members"][mi]["rank"] = json!(1);
                }
                db.guilds[gi]["members"][ti]["rank"] = json!(new);
            }
            ids.push(target);
        }
        "guildLeave" | "guildDisband" => {
            if rank == 0 {
                ensure!(
                    cmd == "guildDisband"
                        || db.guilds[gi]["members"].as_array().unwrap().len() == 1,
                    "Hãy chuyển tông chủ trước khi rời tông."
                );
                for aid in &ids {
                    if let Some(c) = db.characters.get_mut(aid) {
                        c["guild"] = Value::Null;
                    }
                }
                db.guilds.remove(gi);
                return Ok(ids);
            }
            ensure!(cmd != "guildDisband", "Chỉ tông chủ được giải tán.");
            db.guilds[gi]["members"].as_array_mut().unwrap().remove(mi);
            db.characters.get_mut(&who).unwrap()["guild"] = Value::Null;
        }
        "guildArt" => {
            let id = data["id"].as_str().unwrap_or("");
            ensure!(
                ["kimCuong", "lietDuong", "huyenGiap", "linhXu"].contains(&id),
                "Tông môn công pháp không hợp lệ."
            );
            let ch = db.characters.get_mut(&who).unwrap();
            object(&mut ch["guildArts"]);
            let lv = ch["guildArts"][id].as_i64().unwrap_or(0);
            ensure!(
                lv < 20 && lv < db.guilds[gi]["level"].as_i64().unwrap_or(1) * 2,
                "Đã đạt giới hạn công pháp."
            );
            charge(
                &mut db.guilds[gi]["members"][mi],
                "contribution",
                100 * (lv + 1),
            )?;
            ch["guildArts"][id] = json!(lv + 1);
            state.recalculate_character_stats(ch);
        }
        "guildBuy" => {
            let id = data["item"].as_str().unwrap_or("");
            ensure!(
                [
                    "hoiKhiDan",
                    "ngungThanDan",
                    "cuongHoaThach",
                    "taiTaoTinh",
                    "hoPhuThach",
                    "tuLinhDan",
                    "yeuHuyet"
                ]
                .contains(&id),
                "Vật phẩm không có ở kho tông."
            );
            let qty = data["qty"]
                .as_i64()
                .filter(|n| (1..=99).contains(n))
                .ok_or_else(|| anyhow!("Số lượng không hợp lệ."))?;
            let unit = if id == "hoPhuThach" || id == "tuLinhDan" {
                100
            } else {
                20
            };
            charge(
                &mut db.guilds[gi]["members"][mi],
                "contribution",
                qty * unit,
            )?;
            insert_owned_item(
                state,
                db.characters.get_mut(&who).unwrap(),
                json!({"id":id,"qty":qty,"bound":true}),
            )
            .map_err(anyhow::Error::msg)?;
        }
        "guildTaskClaim" => {
            let i = data["i"]
                .as_u64()
                .filter(|i| *i < 4)
                .ok_or_else(|| anyhow!("Nhiệm vụ không hợp lệ."))?;
            let ch = db.characters.get_mut(&who).unwrap();
            let mut task = crate::systems::liveops::guild_task(ch, &today);
            let done = |index: usize| {
                let key = task["keys"][index].as_str().unwrap_or("");
                task["n"][index].as_i64().unwrap_or(0)
                    >= crate::systems::liveops::guild_task_need(key)
            };
            ensure!(
                if i == 3 {
                    (0..3).all(done)
                } else {
                    done(i as usize)
                },
                "Nhiệm vụ chưa hoàn thành."
            );
            let got = task["got"].as_i64().unwrap_or(0);
            ensure!(got & (1_i64 << i) == 0, "Đã nhận thưởng nhiệm vụ.");
            task["got"] = json!(got | (1_i64 << i));
            ch["guildTask"] = task;
            if i == 3 {
                insert_owned_item(state, ch, json!({"id":"daiHoanDan","qty":10}))
                    .map_err(anyhow::Error::msg)?;
            } else {
                let m = &mut db.guilds[gi]["members"][mi];
                add(m, "contribution", 30);
                add(m, "total", 30);
                add(&mut db.guilds[gi], "exp", 50);
            }
        }
        "guildWar" => {
            ensure!(
                rank <= 1 && db.guilds[gi]["level"].as_i64().unwrap_or(1) >= 2,
                "Cần quyền quản lý và tông môn cấp 2."
            );
            let enemy = data["id"].as_str().unwrap_or("");
            ensure!(
                db.guilds.iter().any(|g| g["id"] == enemy) && db.guilds[gi]["id"] != enemy,
                "Tông môn địch không hợp lệ."
            );
            let start = data["at"].as_i64().unwrap_or(now + 60000).max(now + 60000);
            ensure!(start <= now + 86_400_000, "Chỉ hẹn chiến trong 24 giờ.");
            ensure!(
                !db.guilds[gi]["wars"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|w| w["enemyId"] == enemy && w["endsAt"].as_i64().unwrap_or(0) > now),
                "Đã tuyên chiến."
            );
            db.guilds[gi]["wars"]
                .as_array_mut()
                .unwrap()
                .push(json!({"enemyId":enemy,"startsAt":start,"endsAt":start+900000,"score":0}));
        }
        "guildOpen" => {}
        _ => bail!("Lệnh tông môn không hợp lệ."),
    }
    recalc(&mut db.guilds[gi]);
    Ok(ids)
}

fn advanced_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    cmd: &str,
    data: &Value,
    now: i64,
) -> Result<Vec<u64>> {
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    let today = day(now);
    if cmd == "bountyPost" {
        let target = named(db, data["name"].as_str().unwrap_or(""))?;
        ensure!(target != who, "Không thể truy nã chính mình.");
        let tier = data["tier"]
            .as_u64()
            .filter(|n| *n < 3)
            .ok_or_else(|| anyhow!("Bậc truy nã không hợp lệ."))?;
        let ch = db.characters.get_mut(&who).unwrap();
        let mut rows = ch["svBounties"].as_array().cloned().unwrap_or_default();
        rows.retain(|r| r["endsAt"].as_i64().unwrap_or(0) > now);
        ensure!(
            rows.len() < 3 && !rows.iter().any(|r| r["target"] == target),
            "Tối đa ba lệnh truy nã và không trùng mục tiêu."
        );
        let cost = ((hourly_linh_thach(level(ch)) * [0.5, 1.0, 3.0][tier as usize]).round() as i64)
            .max(5000);
        charge(ch, "linhThach", cost)?;
        rows.push(json!({"id":uuid::Uuid::new_v4().to_string(),"target":target,"name":data["name"],"total":cost-cost*3/10,"endsAt":now+172800000,"mine":true,"at":now}));
        ch["svBounties"] = json!(rows);
        return Ok(vec![who, target]);
    }
    if cmd == "mentorSeek" {
        let ch = db.characters.get_mut(&who).unwrap();
        ensure!(level(ch) >= 18, "Cần Kim Đan để thu đồ đệ.");
        object(&mut ch["mentor"]);
        ch["mentor"]["seek"] = json!(data["on"] == true);
        ch["mentorSeek"] = json!(data["on"] == true);
        return Ok(vec![who]);
    }
    let target = if let Some(n) = data["name"].as_str().or_else(|| data["from"].as_str()) {
        named(db, n)?
    } else if let Some(n) = actor["partner"].as_str() {
        named(db, n)?
    } else {
        bail!("Cần chọn đạo hữu.")
    };
    ensure!(target != who, "Không thể chọn chính mình.");
    let other = db.characters[&target].clone();
    match cmd {
        "mentorAsk" | "mentorInvite" | "mentorRequest" | "partnerAsk" => {
            ensure!(friend(&actor, name(&other)), "Hãy kết bạn trước.");
            let kind = if cmd == "partnerAsk" {
                "partner"
            } else {
                "mentor"
            };
            if kind == "partner" {
                ensure!(
                    actor["partner"].as_str().is_none_or(str::is_empty)
                        && other["partner"].as_str().is_none_or(str::is_empty),
                    "Một người đã có đạo lữ."
                );
                let intimacy = actor["friends"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .find(|r| r["name"] == other["name"])
                    .and_then(|r| r["intimacy"].as_i64())
                    .unwrap_or(0);
                ensure!(intimacy >= 520, "Cần thân mật 520 để kết duyên.");
            } else {
                let (master, pupil) = if level(&actor) > level(&other) {
                    (&actor, &other)
                } else {
                    (&other, &actor)
                };
                ensure!(
                    level(master) >= 18
                        && (10..=17).contains(&level(pupil))
                        && level(master) - level(pupil) >= 9,
                    "Cấp độ chưa đủ điều kiện sư đồ."
                );
                ensure!(
                    master["mentor"]["master"].is_null(),
                    "Sư phụ còn đang theo học."
                );
                ensure!(
                    pupil["mentor"]["master"].is_null() && pupil["mentor"]["masterDone"].is_null(),
                    "Đạo hữu đã có sư phụ hoặc đã xuất sư."
                );
                ensure!(
                    master["mentor"]["cd"].as_i64().unwrap_or(0) <= now
                        && pupil["mentor"]["cd"].as_i64().unwrap_or(0) <= now,
                    "Chưa hết thời gian rời sư môn."
                );
            }
            db.characters.get_mut(&target).unwrap()["svAdvancedInvite"] = json!({"from":name(&actor),"aid":who,"kind":kind,"ring":data["ring"],"expires":now+30000});
        }
        "inviteReply" | "partnerAccept" | "mentorAccept" => {
            let inv = actor["svAdvancedInvite"].clone();
            ensure!(
                inv["aid"] == target && inv["expires"].as_i64().unwrap_or(0) > now,
                "Lời mời đã hết hạn."
            );
            db.characters.get_mut(&who).unwrap()["svAdvancedInvite"] = Value::Null;
            if data["accept"] != json!(false) {
                if inv["kind"] == "partner" {
                    ensure!(
                        actor["partner"].as_str().is_none_or(str::is_empty)
                            && other["partner"].as_str().is_none_or(str::is_empty),
                        "Một người đã có đạo lữ."
                    );
                    let uid = inv["ring"].as_str().unwrap_or("");
                    ensure!(!uid.is_empty(), "Cần tín vật cầu duyên.");
                    let ch = db.characters.get_mut(&target).unwrap();
                    let inv = ch["inventory"]
                        .as_array_mut()
                        .ok_or_else(|| anyhow!("Túi đồ không hợp lệ."))?;
                    let pos = inv
                        .iter()
                        .position(|s| {
                            s["uid"] == uid
                                && matches!(
                                    s["id"].as_str(),
                                    Some("nhanDongTam" | "nhanKimDuyen" | "nhanThienDuyen")
                                )
                                && s["qty"].as_i64().unwrap_or(1) > 0
                        })
                        .ok_or_else(|| anyhow!("Không sở hữu tín vật cầu duyên."))?;
                    let tier = match inv[pos]["id"].as_str() {
                        Some("nhanKimDuyen") => 2,
                        Some("nhanThienDuyen") => 3,
                        _ => 1,
                    };
                    let qty = inv[pos]["qty"].as_i64().unwrap_or(1);
                    if qty > 1 {
                        inv[pos]["qty"] = json!(qty - 1);
                    } else {
                        inv.remove(pos);
                    }
                    for (id, n) in [(who, name(&other)), (target, name(&actor))] {
                        let ch = db.characters.get_mut(&id).unwrap();
                        ch["partner"] = json!(n);
                        ch["svPartner"] = json!({"since":now,"love":0,"wedding":0,"milestones":0,"day":today,"daily":false,"gift":false});
                        ch["partnerDay"] = json!({"day":today,"kills":0,"gift":false,"done":false});
                        ch["partnerMs"] = json!({"got":0});
                        ch["ring"] = json!({"lv":1,"tier":tier});
                    }
                } else {
                    let (master, pupil) = if level(&actor) > level(&other) {
                        (who, target)
                    } else {
                        (target, who)
                    };
                    ensure!(
                        level(&db.characters[&master]) >= 18
                            && (10..=17).contains(&level(&db.characters[&pupil]))
                            && level(&db.characters[&master]) - level(&db.characters[&pupil]) >= 9,
                        "Cấp độ đã đổi, không còn đủ điều kiện."
                    );
                    ensure!(
                        db.characters[&pupil]["mentor"]["master"].is_null(),
                        "Đã có sư phụ."
                    );
                    ensure!(
                        db.characters[&master]["mentor"]["master"].is_null(),
                        "Sư phụ còn đang theo học."
                    );
                    ensure!(
                        db.characters[&pupil]["mentor"]["masterDone"].is_null(),
                        "Đạo hữu đã xuất sư."
                    );
                    let count = db
                        .characters
                        .values()
                        .filter(|c| c["mentor"]["master"] == master)
                        .count();
                    ensure!(count < 3, "Sư phụ đã đủ ba đồ đệ.");
                    object(&mut db.characters.get_mut(&pupil).unwrap()["mentor"]);
                    db.characters.get_mut(&pupil).unwrap()["mentor"]["master"] = json!(master);
                }
            }
        }
        "mentorLeave" => {
            ensure!(
                actor["mentor"]["master"].as_u64() == Some(target)
                    || other["mentor"]["master"].as_u64() == Some(who),
                "Không có quan hệ sư đồ này."
            );
            let master = actor["mentor"]["master"]
                .as_u64()
                .or_else(|| (other["mentor"]["master"] == who).then_some(who))
                .ok_or_else(|| anyhow!("Không có quan hệ sư đồ này."))?;
            let pupil = if master == who { target } else { who };
            db.characters.get_mut(&pupil).unwrap()["mentor"]["master"] = Value::Null;
            db.characters.get_mut(&pupil).unwrap()["mentor"]["cd"] = json!(now + 86400000);
        }
        "partnerLeave" => {
            ensure!(
                actor["partner"] == other["name"] && other["partner"] == actor["name"],
                "Không phải đạo lữ."
            );
            for id in [who, target] {
                let ch = db.characters.get_mut(&id).unwrap();
                ch["partner"] = Value::Null;
                ch["svPartner"] = Value::Null;
                ch["partnerDay"] = Value::Null;
                ch["partnerMs"] = Value::Null;
                ch["ring"] = Value::Null;
            }
        }
        "partnerGift" | "partnerDaily" | "ringUp" | "partnerMilestone" | "partnerTp" => {
            ensure!(
                actor["partner"] == other["name"] && other["partner"] == actor["name"],
                "Không có đạo lữ."
            );
            let ch = db.characters.get_mut(&who).unwrap();
            object(&mut ch["svPartner"]);
            ch["partnerDay"] = super::super::social_relationships::partner_day(ch, now);
            ch["svPartner"]["day"] = json!(today);
            ch["svPartner"]["daily"] = ch["partnerDay"]["done"].clone();
            ch["svPartner"]["gift"] = ch["partnerDay"]["gift"].clone();
            ch["partnerMs"] = json!({"got":ch["partnerMs"]["got"].as_u64()
                .unwrap_or(ch["svPartner"]["milestones"].as_u64().unwrap_or(0))});
            match cmd {
                "partnerGift" => {
                    ensure!(ch["svPartner"]["gift"] != true, "Hôm nay đã tặng lễ.");
                    charge(ch, "linhThach", 1000)?;
                    ch["svPartner"]["gift"] = json!(true);
                    ch["partnerDay"]["gift"] = json!(true);
                    add(&mut ch["svPartner"], "love", 10);
                    add(
                        &mut db.characters.get_mut(&target).unwrap()["svPartner"],
                        "love",
                        10,
                    );
                }
                "partnerDaily" => {
                    ensure!(
                        ch["svPartner"]["daily"] != true,
                        "Đã nhận thưởng đạo lữ hôm nay."
                    );
                    ensure!(
                        ch["partnerDay"]["kills"].as_i64().unwrap_or(0) >= 30,
                        "Cần hoàn thành 30 lượt hạ quái hộ đạo."
                    );
                    ch["svPartner"]["daily"] = json!(true);
                    ch["partnerDay"]["done"] = json!(true);
                    add(&mut ch["svPartner"], "love", 30);
                    reward(
                        state,
                        ch,
                        &json!({"items":[{"id":"duyenThach","qty":2,"bound":true}]}),
                    )?;
                }
                "ringUp" => {
                    let lv = ch["ring"]["lv"].as_i64().unwrap_or(1);
                    ensure!(lv < 10, "Duyên giới đã tối đa.");
                    super::super::inventory_smith::pay_cost(ch, 0, &[("duyenThach", lv)])?;
                    ch["ring"]["lv"] = json!(lv + 1);
                }
                "partnerMilestone" => {
                    let i = data["i"]
                        .as_u64()
                        .filter(|n| *n < 4)
                        .ok_or_else(|| anyhow!("Mốc không hợp lệ."))?;
                    ensure!(
                        now - ch["svPartner"]["since"].as_i64().unwrap_or(now)
                            >= [7, 30, 100, 365][i as usize] * 86400000,
                        "Chưa đến ngày kỷ niệm."
                    );
                    let got = ch["partnerMs"]["got"].as_u64().unwrap_or(0);
                    ensure!(got & (1 << i) == 0, "Đã nhận quà kỷ niệm.");
                    reward(
                        state,
                        ch,
                        &json!({"linhThach":([20000,50000,100000,300000][i as usize]),"items":[{"id":"duyenThach","qty":([3,8,15,30][i as usize])}]}),
                    )?;
                    if i >= 2 {
                        reward(
                            state,
                            ch,
                            &json!({"items":[{"id":"cuuCuuHong","qty":if i == 2 {1} else {3}}]}),
                        )?;
                    }
                    ch["svPartner"]["milestones"] = json!(got | (1 << i));
                    ch["partnerMs"]["got"] = json!(got | (1 << i));
                }
                "partnerTp" => {
                    ensure!(
                        !other["instance"].as_str().is_some_and(|s| !s.is_empty())
                            && state
                                .maps
                                .get(other["map"].as_str().unwrap_or(""))
                                .is_some_and(|m| m["instanced"] != true),
                        "Không thể truyền tống vào phụ bản."
                    );
                    ensure!(
                        ch["svPartner"]["tpAt"].as_i64().unwrap_or(0) <= now,
                        "Truyền tống đang hồi phục."
                    );
                    ch["svPartner"]["tpAt"] = json!(now + 600000);
                    ch["map"] = other["map"].clone();
                    ch["x"] = other["x"].clone();
                    ch["y"] = other["y"].clone();
                    ch["instance"] = json!("");
                }
                _ => {}
            }
        }
        _ => bail!("Lệnh quan hệ không hợp lệ."),
    }
    Ok(vec![who, target])
}

pub(super) fn bounty_kill(
    state: &AppState,
    db: &mut PersistentDb,
    killer: u64,
    victim: u64,
    now: i64,
) -> Result<()> {
    if killer == 0 || killer == victim {
        return Ok(());
    }
    let Some(source) = db.characters.get(&killer).cloned() else {
        return Ok(());
    };
    let Some(target) = db.characters.get(&victim) else {
        return Ok(());
    };
    if source["guild"]
        .as_str()
        .is_some_and(|s| !s.is_empty() && target["guild"] == s)
        || source["partner"] == target["name"]
    {
        return Ok(());
    }
    let last = source["svBountyKills"][victim.to_string()]
        .as_i64()
        .unwrap_or(0);
    if now - last < 3600000 {
        return Ok(());
    }
    let mut total = 0;
    for (owner, ch) in db.characters.iter_mut() {
        if *owner == killer || *owner == victim {
            continue;
        }
        if let Some(rows) = ch["svBounties"].as_array_mut() {
            rows.retain(|r| {
                let claim = r["target"] == victim && r["endsAt"].as_i64().unwrap_or(0) > now;
                if claim {
                    total += r["total"].as_i64().unwrap_or(0);
                }
                !claim
            });
        }
    }
    if total > 0 {
        let ch = db.characters.get_mut(&killer).unwrap();
        add(ch, "linhThach", total);
        object(&mut ch["svBountyKills"]);
        ch["svBountyKills"][victim.to_string()] = json!(now);
        crate::ws::record_quest_event(state, ch, "daily");
    }
    Ok(())
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if cmd == "partnerSkill" {
        if let Err(error) = super::super::partner_combat::activate(state, who, tx).await {
            reject_action(tx, &error.to_string());
        }
        return true;
    }
    let guild = matches!(
        cmd,
        "guildCreate"
            | "guildApply"
            | "guildSign"
            | "guildDonate"
            | "guildDonateNgoc"
            | "guildNotice"
            | "guildAuto"
            | "guildEmblem"
            | "guildInvite"
            | "guildDecide"
            | "guildRank"
            | "guildKick"
            | "guildLeave"
            | "guildDisband"
            | "guildArt"
            | "guildBuy"
            | "guildTaskClaim"
            | "guildWar"
            | "guildOpen"
    );
    let advanced = matches!(
        cmd,
        "bountyPost"
            | "mentorSeek"
            | "mentorAsk"
            | "mentorInvite"
            | "mentorRequest"
            | "mentorLeave"
            | "mentorAccept"
            | "partnerAsk"
            | "partnerAccept"
            | "partnerLeave"
            | "partnerGift"
            | "partnerDaily"
            | "ringUp"
            | "partnerMilestone"
            | "partnerTp"
    ) || (cmd == "inviteReply"
        && matches!(data["kind"].as_str(), Some("mentor" | "partner" | "guild")));
    if guild || advanced {
        let now = chrono::Utc::now().timestamp_millis();
        let result = state
            .mutate_persisted(|db| {
                if cmd == "inviteReply" && data["kind"] == "guild" {
                    let inv = db
                        .characters
                        .get(&who)
                        .map(|c| c["svGuildInvite"].clone())
                        .unwrap_or(Value::Null);
                    ensure!(
                        inv["expires"].as_i64().unwrap_or(0) > now,
                        "Lời mời tông môn hết hạn."
                    );
                    if data["accept"] == true {
                        let gi = db
                            .guilds
                            .iter()
                            .position(|g| g["id"] == inv["id"])
                            .ok_or_else(|| anyhow!("Tông môn đã giải tán."))?;
                        add_member(db, gi, who, now)?;
                    }
                    db.characters.get_mut(&who).unwrap()["svGuildInvite"] = Value::Null;
                    return Ok(vec![who]);
                }
                if guild {
                    guild_transaction(state, db, who, cmd, data, now)
                } else {
                    advanced_transaction(state, db, who, cmd, data, now)
                }
            })
            .await;
        match result {
            Ok(ids) => {
                publish(state, &ids).await;
                if advanced {
                    publish_advanced(state, &ids, cmd, now).await;
                }
                if matches!(
                    cmd,
                    "guildInvite" | "mentorAsk" | "mentorInvite" | "mentorRequest" | "partnerAsk"
                ) {
                    if let Some(target) = ids.last() {
                        let db = state.db.read().await;
                        let actor = db.characters.get(&who).cloned().unwrap_or(Value::Null);
                        drop(db);
                        let kind = if cmd == "guildInvite" {
                            "guild"
                        } else if cmd == "partnerAsk" {
                            "partner"
                        } else {
                            "mentor"
                        };
                        for r in state.rooms.iter() {
                            let room = r.value().read().await;
                            for p in room.players.values().filter(|p| p.account_id == *target) {
                                send_room_msg(
                                    &p.tx,
                                    "invite",
                                    json!({"kind":kind,"from":actor["name"],"name":actor["name"],"expires":now+30000}),
                                );
                            }
                        }
                    }
                }
                if cmd == "partnerTp" {
                    let db = state.db.read().await;
                    if let Some(ch) = db.characters.get(&who) {
                        send_room_msg(
                            tx,
                            "travel",
                            json!({"map":ch["map"],"instance":"","line":1}),
                        );
                    }
                }
            }
            Err(e) => reject_action(tx, &e.to_string()),
        }
        return true;
    }
    let live_maps = if matches!(cmd, "bountyList" | "mentorBoard" | "partnerInfo") {
        live_character_maps(state).await
    } else {
        HashMap::new()
    };
    let db = state.db.read().await;
    let Some(actor) = db.characters.get(&who) else {
        return false;
    };
    let now = chrono::Utc::now().timestamp_millis();
    match cmd {
        "guildList" => {
            let list:Vec<_>=db.guilds.iter().map(|g|json!({"id":g["id"],"name":g["name"],"emblem":g["emblem"],"level":g["level"],"exp":g["exp"],"members":g["members"].as_array().map_or(0,Vec::len),"cap":g["cap"],"auto":g["auto"]})).collect();
            send_room_msg(tx, "guilds", json!({"list":list}));
        }
        "bountyList" => {
            send_room_msg(tx, "bounties", bounty_board(&db, who, now, &live_maps));
        }
        "mentorBoard" => {
            send_room_msg(
                tx,
                "me",
                json!({"mentorSeek":actor["mentorSeek"].as_bool().unwrap_or(actor["mentor"]["seek"] == true)}),
            );
            send_room_msg(tx, "mentorBoard", mentor_board(&db, now, &live_maps));
        }
        "partnerInfo" => {
            send_room_msg(
                tx,
                "me",
                super::super::social_bonds::public_character(actor, now),
            );
            send_room_msg(tx, "partner", partner_info(&db, actor, &live_maps));
        }
        _ => return false,
    }
    true
}

#[cfg(test)]
mod social_views_tests {
    use super::*;

    fn character(name: &str, realm: i64, layer: i64) -> Value {
        json!({
            "name":name,
            "sect":"thaiHu",
            "realm":realm,
            "layer":layer,
            "appearance":{"gender":"nam"},
            "friends":[],
            "inventory":[],
            "linhThach":1_000_000,
            "mentor":{"seek":false,"master":null,"cd":0}
        })
    }

    #[tokio::test]
    async fn public_guild_tasks_use_three_daily_server_progress_rows_and_bonus_once() {
        let state = crate::state::test_support::state();
        let now = 1_800_000_000_000_i64;
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character("Đạo Hữu", 2, 3));
                guild_transaction(
                    &state,
                    db,
                    1,
                    "guildCreate",
                    &json!({"name":"TestGuild"}),
                    now,
                )?;
                let ch = db.characters.get_mut(&1).unwrap();
                // Old daily snapshot counters cannot authorize a public task claim.
                ch["daily"] = json!({"kill":9999,"arena":9999,"enhance":9999});
                Ok(())
            })
            .await
            .unwrap();
        assert!(state
            .mutate_persisted(|db| guild_transaction(
                &state,
                db,
                1,
                "guildTaskClaim",
                &json!({"i":0}),
                now
            ))
            .await
            .is_err());
        state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&1).unwrap();
                let task = crate::systems::liveops::guild_task(ch, &day(now));
                for key in task["keys"].as_array().unwrap() {
                    crate::systems::liveops::record_progress(
                        &state,
                        ch,
                        key.as_str().unwrap(),
                        999,
                        now,
                    );
                }
                Ok(())
            })
            .await
            .unwrap();
        let before = state.db.read().await.clone();
        let tmp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&tmp).await.unwrap();
        assert!(state
            .mutate_persisted(|db| guild_transaction(
                &state,
                db,
                1,
                "guildTaskClaim",
                &json!({"i":0}),
                now
            ))
            .await
            .is_err());
        assert_eq!(state.db.read().await.characters, before.characters);
        assert_eq!(state.db.read().await.guilds, before.guilds);
        tokio::fs::remove_dir(&tmp).await.unwrap();
        for i in 0..4 {
            state
                .mutate_persisted(|db| {
                    guild_transaction(&state, db, 1, "guildTaskClaim", &json!({"i":i}), now)
                })
                .await
                .unwrap();
            assert!(state
                .mutate_persisted(|db| guild_transaction(
                    &state,
                    db,
                    1,
                    "guildTaskClaim",
                    &json!({"i":i}),
                    now
                ))
                .await
                .is_err());
        }
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        let db = restored.db.read().await;
        assert_eq!(db.characters[&1]["guildTask"]["got"], 15);
        assert_eq!(db.guilds[0]["exp"], 150);
        assert_eq!(db.guilds[0]["members"][0]["contribution"], 90);
        assert_eq!(db.characters[&1]["inventory"][0]["id"], "daiHoanDan");
        assert_eq!(db.characters[&1]["inventory"][0]["qty"], 10);
        drop(db);
        assert!(state
            .mutate_persisted(|db| guild_transaction(
                &state,
                db,
                1,
                "guildTaskClaim",
                &json!({"i":0}),
                now + 86_400_000
            ))
            .await
            .is_err());
    }

    #[test]
    fn bounty_board_uses_canonical_target_presence_and_counts_live_contracts() {
        let mut db = PersistentDb::default();
        let mut poster = character("Poster", 0, 1);
        poster["svBounties"] = json!([
            {"id":"b1","target":3,"name":"stale name","total":5000,"endsAt":200,"at":1},
            {"id":"b2","target":3,"name":"stale name","total":8000,"endsAt":300,"at":2},
            {"id":"expired","target":3,"name":"Target","total":9000,"endsAt":99,"at":0}
        ]);
        db.characters.insert(1, poster);
        db.characters.insert(2, character("Other", 0, 1));
        db.characters.insert(3, character("Target", 2, 4));
        let live = HashMap::from([(3, "vanKhe".to_owned())]);

        let packet = bounty_board(&db, 1, 100, &live);
        let rows = packet["list"].as_array().unwrap();
        assert_eq!(rows.len(), 2);
        assert_eq!(rows[0]["name"], "Target");
        assert_eq!(rows[0]["n"], 2);
        assert_eq!(rows[0]["mine"], true);
        assert_eq!(rows[0]["online"], true);
        assert_eq!(rows[0]["map"], "vanKhe");
        assert_eq!(rows[0]["realm"], 2);
        assert_eq!(rows[1]["n"], 2);
        assert_eq!(rows[1]["endsAt"], 300);
    }

    #[test]
    fn mentor_board_filters_unavailable_masters_and_returns_client_fields() {
        let mut db = PersistentDb::default();
        let mut master = character("Master", 2, 1);
        master["mentor"]["seek"] = json!(true);
        db.characters.insert(1, master);
        let mut full = character("Full", 2, 1);
        full["mentor"]["seek"] = json!(true);
        db.characters.insert(2, full);
        for id in 10..13 {
            let mut pupil = character("Pupil", 1, 1);
            pupil["mentor"]["master"] = json!(2);
            db.characters.insert(id, pupil);
        }
        let mut blocked = character("Blocked", 2, 1);
        blocked["mentor"]["seek"] = json!(true);
        blocked["mentor"]["cd"] = json!(101);
        db.characters.insert(4, blocked);
        let mut learning = character("Learning", 2, 1);
        learning["mentor"]["seek"] = json!(true);
        learning["mentor"]["master"] = json!(1);
        db.characters.insert(5, learning);
        let live = HashMap::from([(1, "vanKhe".to_owned())]);

        let packet = mentor_board(&db, 100, &live);
        let rows = packet["list"].as_array().unwrap();
        assert_eq!(rows.len(), 1);
        assert_eq!(rows[0]["name"], "Master");
        assert_eq!(rows[0]["pupils"], 1);
        assert_eq!(rows[0]["online"], true);
        assert_eq!(rows[0]["map"], "vanKhe");
        assert_eq!(rows[0]["gender"], "nam");
    }

    #[test]
    fn partner_info_includes_anniversary_state_without_faking_online_presence() {
        let mut db = PersistentDb::default();
        let mut actor = character("Alpha", 0, 1);
        actor["partner"] = json!("Beta");
        actor["svPartner"] = json!({
            "since":1_000,
            "wedding":2,
            "love":250,
            "daily":true,
            "gift":false,
            "milestones":3
        });
        actor["partnerDay"] = json!({"day":"2026-11-27","kills":8,"gift":true,"done":false});
        db.characters.insert(1, actor.clone());
        let mut beta = character("Beta", 1, 3);
        beta["partner"] = json!("Alpha");
        db.characters.insert(2, beta);

        let packet = partner_info(&db, &actor, &HashMap::new());
        assert_eq!(packet["partner"]["name"], "Beta");
        assert_eq!(packet["partner"]["online"], false);
        assert_eq!(packet["partner"]["since"], 1_000);
        assert_eq!(packet["wedding"], 2);
        assert_eq!(packet["loveLv"], 2);
        assert!(packet["day"]["day"].is_string());

        let connected = partner_info(&db, &actor, &HashMap::from([(2, "vanKhe".to_owned())]));
        assert_eq!(connected["partner"]["online"], true);
        assert_eq!(connected["partner"]["map"], "vanKhe");
    }
}

#[cfg(test)]
#[path = "social_world_contract_tests.rs"]
mod native_contract_tests;

#[cfg(test)]
mod advanced_lifecycle_tests {
    use super::*;

    #[tokio::test]
    async fn bounty_mentor_seek_and_partner_pairing_commit_and_restore() {
        let state = crate::state::test_support::state();
        let master = json!({
            "name":"Master",
            "sect":"thaiHu",
            "realm":2,
            "layer":1,
            "appearance":{"gender":"nam"},
            "partner":null,
            "friends":[{"name":"Beta","intimacy":520}],
            "mentor":{"master":null,"seek":false,"cd":0},
            "linhThach":1_000_000,
            "inventory":[{"id":"nhanDongTam","uid":"ring-1","qty":1}]
        });
        let beta = json!({
            "name":"Beta",
            "sect":"thaiHu",
            "realm":1,
            "layer":1,
            "appearance":{"gender":"nu"},
            "partner":null,
            "friends":["Master"],
            "mentor":{"master":null,"seek":false,"cd":0},
            "linhThach":1_000_000,
            "inventory":[]
        });
        {
            let mut db = state.db.write().await;
            db.characters.insert(1, master);
            db.characters.insert(2, beta);
        }
        state.save_db().await.unwrap();
        let now = 1_800_000_000_000_i64;
        state
            .mutate_persisted(|db| {
                advanced_transaction(
                    &state,
                    db,
                    1,
                    "bountyPost",
                    &json!({"name":"Beta","tier":0}),
                    now,
                )
            })
            .await
            .unwrap();
        state
            .mutate_persisted(|db| {
                advanced_transaction(&state, db, 1, "mentorSeek", &json!({"on":true}), now)
            })
            .await
            .unwrap();
        state
            .mutate_persisted(|db| {
                advanced_transaction(
                    &state,
                    db,
                    1,
                    "partnerAsk",
                    &json!({"name":"Beta","ring":"ring-1"}),
                    now,
                )
            })
            .await
            .unwrap();
        state
            .mutate_persisted(|db| {
                advanced_transaction(
                    &state,
                    db,
                    2,
                    "inviteReply",
                    &json!({"kind":"partner","from":"Master","accept":true}),
                    now,
                )
            })
            .await
            .unwrap();

        let restored = AppState::load(state.base_dir.clone()).unwrap();
        let db = restored.db.read().await;
        assert_eq!(db.characters[&1]["svBounties"].as_array().unwrap().len(), 1);
        assert_eq!(db.characters[&1]["svBounties"][0]["target"], 2);
        assert_eq!(db.characters[&1]["mentor"]["seek"], true);
        assert_eq!(db.characters[&1]["partner"], "Beta");
        assert_eq!(db.characters[&2]["partner"], "Master");
        assert_eq!(db.characters[&1]["inventory"].as_array().unwrap().len(), 0);
        assert!(db.characters[&2]["svPartner"]["since"].as_i64().unwrap() > 0);
    }
}
