//! Durable encounters: catalog waves/bosses, authoritative kills, restartable
//! stages, entry budgets, expiry and one final reward transaction per player.
use super::super::inventory_smith::{character_level as level, hourly_linh_thach};
use super::world::{add, charge, day, object, reward};
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use crate::ws::{broadcast_room_packet, reject_action, send_room_msg, serialize_monster};
use anyhow::{anyhow, bail, ensure, Result};
use serde_json::{json, Value};
use std::{collections::HashMap, sync::Arc};
use tokio::sync::{mpsc, RwLock};

fn catalog() -> &'static Value {
    crate::catalog::document("tkl_full_maps_monsters_quests_npcs")
}
pub(crate) fn activity_instance(ch: &Value, map: &str, instance: &str, now: i64) -> bool {
    instance.starts_with('w')
        && ch["svActivity"]["id"] == instance
        && ch["svActivity"]["map"] == map
        && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now
        && ch["svActivity"]["settled"] != true
}
fn current(ch: &Value, now: i64) -> bool {
    ch["svActivity"].is_object()
        && ch["svActivity"]["settled"] != true
        && ch["svActivity"]["ends"].as_i64().unwrap_or(0) > now
}
fn runs(ch: &Value, id: &str, now: i64) -> i64 {
    if ch["svActivityDay"]["day"] == day(now) {
        ch["svActivityDay"][id].as_i64().unwrap_or(0)
    } else {
        0
    }
}
fn use_run(ch: &mut Value, id: &str, now: i64) {
    if ch["svActivityDay"]["day"] != day(now) {
        ch["svActivityDay"] = json!({"day":day(now)});
    }
    add(&mut ch["svActivityDay"], id, 1);
}
fn dungeon(id: &str) -> Result<Value> {
    catalog()["dungeons"]
        .get(id)
        .cloned()
        .ok_or_else(|| anyhow!("Bí cảnh không tồn tại."))
}
fn activity_spec(kind: &str, data: &Value, ch: &Value) -> Result<Value> {
    if kind == "vault" || kind == "gboss" {
        let mut d = dungeon(if kind == "gboss" {
            "tongMonThu"
        } else {
            data["vault"].as_str().unwrap_or("")
        })?;
        if d["tower"] == true {
            let floor = ch["tower"]["best"].as_i64().unwrap_or(0) + 1;
            d["floor"] = json!(floor);
        }
        if d.get("reward").is_none() && d["guild"] == true {
            d["reward"] = json!([{"id":"cuongHoaThach","qty":5},{"id":"taiTaoTinh","qty":5}]);
        }
        ensure!(
            d["reward"].is_array(),
            "Dữ liệu thưởng bí cảnh không hợp lệ."
        );
        return Ok(d);
    }
    let (id, map, min, minutes, boss, token) = match kind {
        "hoangLang" => (
            "hoangLang",
            match data["floor"].as_i64().unwrap_or(1) {
                2 => "hoangLang2",
                3 => "hoangLang3",
                _ => "hoangLang1",
            },
            9,
            10,
            "tuongBinhThongLinh",
            "longVanNgocBich",
        ),
        "tinhVuc" => (
            "tinhVuc",
            "tinhVucChien",
            45,
            20,
            "thanTuongThietKy",
            "tinhHuy",
        ),
        "thiDau" => (
            "thiDau",
            "dienVoTruong",
            18,
            10,
            "hoSonThuHon",
            "matTichTrang",
        ),
        "tongVan" => (
            "tongVan",
            data["map"]
                .as_str()
                .filter(|m| {
                    [
                        "huyetTrach",
                        "coMo",
                        "cuuU",
                        "bangCung",
                        "loiKiep",
                        "phiThang",
                        "honDon",
                        "coThanh",
                        "kiepHoa",
                        "thienHa",
                        "nguyetTam",
                    ]
                    .contains(m)
                })
                .unwrap_or("huyetTrach"),
            12,
            25,
            "hoSonThuHon",
            "tieuKyLenh",
        ),
        _ => bail!("Hoạt động không hợp lệ."),
    };
    let mut spec = json!({"id":id,"name":id,"map":map,"minLevel":min,"timeMs":minutes*60000,"dailyRuns":if kind=="hoangLang"{6}else{3},"maxPlayers":if kind=="tongVan"{20}else{5},"waves":[{"mobs":[{"monster":"thiQuy","count":4}]},{"mobs":[{"monster":"huyetYDo","count":3}]}],"boss":{"monster":boss},"reward":[{"id":token,"qty":if kind=="thiDau"{30}else{6}}]});
    if kind == "hoangLang" {
        let floor = data["floor"].as_i64().unwrap_or(1);
        ensure!((1..=3).contains(&floor), "Tầng Hoàng Lăng không hợp lệ.");
        spec["floor"] = json!(floor);
        // The real leader kill already grants its native catalog drops.
        // Neither the NPC preview nor the activity finish is a second payout.
        spec["reward"] = json!([]);
    }
    Ok(spec)
}
fn party_accounts(db: &PersistentDb, who: u64) -> Vec<u64> {
    let ch = &db.characters[&who];
    let mut ids = ch["svParty"]["members"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_u64)
        .collect::<Vec<_>>();
    if ids.is_empty() {
        ids.push(who);
    }
    ids
}

fn guild_boss_run(db: &PersistentDb, guild: &Value) -> Option<Value> {
    if guild["bossRun"]["kind"] == "gboss" {
        return Some(guild["bossRun"].clone());
    }
    // Adopt an encounter saved by the older party admission path. The guild
    // record becomes canonical on the next join/checkpoint, without resetting
    // its boss, clock or daily entitlement.
    db.characters
        .values()
        .filter_map(|ch| {
            let run = &ch["svActivity"];
            (run["kind"] == "gboss" && run["guild"] == guild["id"]).then_some(run)
        })
        .max_by_key(|run| run["started"].as_i64().unwrap_or(0))
        .cloned()
}

pub(super) fn guild_boss_status(db: &PersistentDb, guild: &Value, now: i64) -> Value {
    let run = guild_boss_run(db, guild);
    let live = run
        .as_ref()
        .is_some_and(|run| run["settled"] != true && run["ends"].as_i64().unwrap_or(0) > now);
    let today = guild["bossDay"] == day(now)
        || run
            .as_ref()
            .and_then(|run| run["started"].as_i64())
            .is_some_and(|started| day(started) == day(now));
    json!({"live":live,"today":today})
}

fn guild_boss_member(db: &PersistentDb, guild: &str, who: u64) -> bool {
    db.characters
        .get(&who)
        .is_some_and(|ch| ch["guild"] == guild)
        && db.guilds.iter().any(|g| {
            g["id"] == guild
                && g["members"]
                    .as_array()
                    .is_some_and(|members| members.iter().any(|m| m["aid"].as_u64() == Some(who)))
        })
}

fn close_empty_guild_boss(db: &mut PersistentDb, run: &Value, now: i64) {
    if run["kind"] != "gboss"
        || db
            .characters
            .values()
            .any(|ch| ch["svActivity"]["id"] == run["id"] && ch["svActivity"]["settled"] != true)
    {
        return;
    }
    if let Some(guild) = db.guilds.iter_mut().find(|g| g["id"] == run["guild"]) {
        if guild["bossRun"]["id"] == run["id"] && guild["bossRun"]["settled"] != true {
            guild["bossRun"]["settled"] = json!(true);
            guild["bossRun"]["finished"] = json!(now);
            guild["bossRun"]["result"] = json!("quit");
        }
    }
}

fn begin_guild_boss(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    now: i64,
) -> Result<Vec<u64>> {
    let actor = db
        .characters
        .get(&who)
        .cloned()
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let guild = actor["guild"]
        .as_str()
        .filter(|guild| !guild.is_empty())
        .ok_or_else(|| anyhow!("Cần gia nhập tông môn."))?;
    let gi = db
        .guilds
        .iter()
        .position(|g| g["id"] == guild)
        .ok_or_else(|| anyhow!("Tông môn không còn tồn tại."))?;
    ensure!(
        guild_boss_member(db, guild, who),
        "Không còn là thành viên tông môn."
    );
    let existing = guild_boss_run(db, &db.guilds[gi]);
    let live = existing
        .as_ref()
        .filter(|run| run["settled"] != true && run["ends"].as_i64().unwrap_or(0) > now);
    if let Some(run) = live {
        if current(&actor, now) && actor["svActivity"]["id"] == run["id"] {
            return Ok(vec![who]);
        }
        ensure!(!current(&actor, now), "Đang ở một hoạt động khác.");
        ensure!(
            actor["instance"].as_str().is_none_or(str::is_empty),
            "Hãy rời hoạt động hiện tại trước khi vào Yêu Vương tông môn."
        );
        ensure!(
            level(&actor) >= run["spec"]["minLevel"].as_i64().unwrap_or(9)
                && actor["hp"].as_i64().unwrap_or(0) > 0,
            "Chưa đủ cấp hoặc đã tử trận."
        );
        let aid = run["vault"].as_str().unwrap_or("tongMonThu");
        ensure!(
            runs(&actor, aid, now) == 0,
            "Đã sử dụng lượt Yêu Vương tông môn hôm nay."
        );
        let mut shared = run.clone();
        let roster = shared["members"]
            .as_array_mut()
            .ok_or_else(|| anyhow!("Danh sách hoạt động không hợp lệ."))?;
        ensure!(
            !roster.contains(&json!(who))
                && roster.len() < run["spec"]["maxPlayers"].as_u64().unwrap_or(20) as usize,
            "Đã tham gia hoặc Yêu Vương tông môn đã đủ người."
        );
        roster.push(json!(who));
        let roster = shared["members"].clone();
        for ch in db.characters.values_mut().filter(|ch| {
            ch["svActivity"]["id"] == shared["id"] && ch["svActivity"]["settled"] != true
        }) {
            ch["svActivity"]["members"] = roster.clone();
        }
        let ch = db.characters.get_mut(&who).unwrap();
        shared["back"] = json!({"map":ch["map"],"x":ch["x"],"y":ch["y"]});
        ch["svActivity"] = shared.clone();
        ch["map"] = shared["map"].clone();
        ch["instance"] = shared["id"].clone();
        ch["line"] = json!(1);
        let map = ch["map"].as_str().unwrap_or("");
        let spawn = state
            .maps
            .get(map)
            .ok_or_else(|| anyhow!("Bản đồ không tồn tại."))?;
        ch["x"] = spawn["spawn"][0].clone();
        ch["y"] = spawn["spawn"][1].clone();
        use_run(ch, aid, now);
        shared.as_object_mut().unwrap().remove("back");
        db.guilds[gi]["bossRun"] = shared;
        return Ok(vec![who]);
    }
    ensure!(
        guild_boss_status(db, &db.guilds[gi], now)["today"] != true,
        "Hôm nay tông môn đã mở Yêu Vương."
    );
    ensure!(
        db.guilds[gi]["members"]
            .as_array()
            .is_some_and(
                |members| members.iter().any(|m| m["aid"].as_u64() == Some(who)
                    && m["rank"]
                        .as_i64()
                        .is_some_and(|rank| (0..=2).contains(&rank)))
            ),
        "Trưởng lão trở lên mới được mở Yêu Vương tông môn."
    );
    // Reuse catalog entry, party proximity, level and entry-budget validation.
    let group = begin_party(state, db, who, "gboss", &json!({}), now)?;
    let mut run = db.characters[&who]["svActivity"].clone();
    run.as_object_mut().unwrap().remove("back");
    db.guilds[gi]["bossRun"] = run;
    db.guilds[gi]["bossDay"] = json!(day(now));
    Ok(group)
}

fn begin(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    kind: &str,
    data: &Value,
    now: i64,
) -> Result<Vec<u64>> {
    if kind == "gboss" {
        return begin_guild_boss(state, db, who, now);
    }
    begin_party(state, db, who, kind, data, now)
}

fn begin_party(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    kind: &str,
    data: &Value,
    now: i64,
) -> Result<Vec<u64>> {
    ensure!(
        kind != "tongVan",
        "Tông Vận sử dụng tiêu xa trên bản đồ công cộng."
    );
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    ensure!(!current(&actor, now), "Đang ở một hoạt động khác.");
    let hoang_slot = if kind == "hoangLang" {
        let slot = window_for(now, &[(0, 630), (0, 1350)], 3_600_000);
        ensure!(slot.0, "Hoàng Lăng chưa đến giờ mở cửa.");
        Some(slot)
    } else {
        None
    };
    let spec = activity_spec(kind, data, &actor)?;
    let aid = spec["id"].as_str().unwrap();
    let map = spec["map"].as_str().unwrap();
    ensure!(
        state.maps.contains_key(map),
        "Bản đồ hoạt động không tồn tại."
    );
    let group = party_accounts(db, who);
    ensure!(
        group.len() <= spec["maxPlayers"].as_u64().unwrap_or(5) as usize,
        "Tổ đội quá đông."
    );
    ensure!(
        actor["svParty"]["leader"]
            .as_u64()
            .is_none_or(|id| id == who),
        "Chỉ đội trưởng được mở bí cảnh."
    );
    if kind == "gboss" || kind == "tongVan" {
        ensure!(actor["guild"].is_string(), "Cần gia nhập tông môn.");
    }
    if kind == "gboss" {
        let guild = db
            .guilds
            .iter()
            .find(|g| g["id"] == actor["guild"])
            .ok_or_else(|| anyhow!("Tông môn không còn tồn tại."))?;
        ensure!(group.contains(&who), "Đội trưởng không thuộc tổ đội.");
        ensure!(
            guild["members"]
                .as_array()
                .is_some_and(
                    |members| members.iter().any(|m| m["aid"].as_u64() == Some(who)
                        && m["rank"]
                            .as_i64()
                            .is_some_and(|rank| (0..=2).contains(&rank)))
                ),
            "Trưởng lão trở lên mới được mở Yêu Vương tông môn."
        );
        for member in &group {
            ensure!(
                db.characters
                    .get(member)
                    .is_some_and(|ch| ch["guild"] == actor["guild"])
                    && guild["members"].as_array().is_some_and(|members| members
                        .iter()
                        .any(|m| m["aid"].as_u64() == Some(*member))),
                "Yêu Vương tông môn chỉ nhận đồng môn trong danh sách tông."
            );
            ensure!(
                db.characters[member]["instance"]
                    .as_str()
                    .is_none_or(str::is_empty),
                "Có thành viên đang ở một hoạt động khác."
            );
        }
    }
    if kind == "tongVan" {
        let tier = data["tier"].as_i64().unwrap_or(1);
        ensure!((1..=3).contains(&tier), "Bậc tiêu xa không hợp lệ.");
        if tier > 1 {
            charge(
                db.characters.get_mut(&who).unwrap(),
                "linhThach",
                (hourly_linh_thach(level(&actor)) * (tier - 1) as f64).round() as i64,
            )?;
        }
    }
    let id = format!("w{}", uuid::Uuid::new_v4().simple());
    for member in &group {
        let ch = db
            .characters
            .get(member)
            .ok_or_else(|| anyhow!("Không tìm thấy thành viên tổ đội."))?;
        ensure!(
            level(ch) >= spec["minLevel"].as_i64().unwrap_or(0),
            "Có thành viên chưa đủ cấp."
        );
        if kind == "hoangLang" {
            let floor = spec["floor"].as_i64().unwrap_or(1) as usize;
            ensure!(
                level(ch) % 9 + 1 >= [1, 4, 7][floor - 1],
                "Có thành viên chưa đủ tầng tu vi để vào tầng Hoàng Lăng này."
            );
        }
        ensure!(
            ch["map"] == actor["map"] && ch["instance"] == actor["instance"],
            "Thành viên phải cùng bản đồ và khu vực."
        );
        ensure!(
            (ch["x"].as_f64().unwrap_or(0.0) - actor["x"].as_f64().unwrap_or(0.0))
                .hypot(ch["y"].as_f64().unwrap_or(0.0) - actor["y"].as_f64().unwrap_or(0.0))
                <= 15.0,
            "Thành viên tổ đội đang ở quá xa."
        );
        ensure!(
            ch["hp"].as_i64().unwrap_or(1) > 0 && !current(ch, now),
            "Có thành viên đang bận hoặc đã tử trận."
        );
        let cap = spec["dailyRuns"].as_i64().unwrap_or(3);
        ensure!(
            cap == 0 || runs(ch, aid, now) < cap,
            "Đã hết lượt hoạt động hôm nay."
        );
    }
    for member in &group {
        let ch = db.characters.get_mut(member).unwrap();
        use_run(ch, aid, now);
        let back = json!({"map":ch["map"],"x":ch["x"],"y":ch["y"]});
        let spawn = &state.maps[map]["spawn"];
        ch["svActivity"] = json!({"id":id,"kind":kind,"vault":aid,"map":map,"stage":0,"spec":spec,"members":group,"leader":who,"guild":actor["guild"],"started":now,"ends":now+spec["timeMs"].as_i64().unwrap_or(900000),"back":back,"settled":false,"hp":{},"score":0});
        if let Some((_, _, slot_end)) = hoang_slot {
            ch["svActivity"]["floor"] = spec["floor"].clone();
            ch["svActivity"]["sessionEnds"] = json!(slot_end);
            ch["svActivity"]["ends"] =
                json!((now + spec["timeMs"].as_i64().unwrap_or(600_000)).min(slot_end));
        }
        ch["map"] = json!(map);
        ch["instance"] = json!(id);
        ch["line"] = json!(1);
        ch["x"] = spawn[0].clone();
        ch["y"] = spawn[1].clone();
    }
    Ok(group)
}
fn guild_boss_reward(
    state: &AppState,
    ch: &mut Value,
    run: &Value,
    gifts: &Value,
    now: i64,
) -> Result<bool> {
    let mut candidate = ch.clone();
    match reward(state, &mut candidate, gifts) {
        Ok(()) => {
            *ch = candidate;
            Ok(false)
        }
        Err(error) if error.to_string() == "Túi đồ đã đầy." => {
            // A resolved shared boss cannot wait for everyone to free slots.
            // Keep the entire item receipt together, without retaining any
            // partial stack or currency writes from the failed bag attempt.
            let mut currency = gifts.clone();
            currency["items"] = json!([]);
            reward(state, ch, &currency)?;
            if ch["mail"].is_null() {
                ch["mail"] = json!([]);
            }
            let receipt = format!("guildBoss:{}:clear", run["id"].as_str().unwrap_or(""));
            let mails = ch["mail"]
                .as_array_mut()
                .ok_or_else(|| anyhow!("Hộp thư không hợp lệ."))?;
            if !mails.iter().any(|mail| mail["id"] == receipt) {
                mails.push(json!({"id":receipt,"from":"Tông môn","subject":"Yêu Vương tông môn — thưởng trận",
                    "body":"Túi đồ đầy, chiến lợi phẩm được giữ trong thư.","at":now,
                    "expires":now.saturating_add(30*86_400_000),"items":gifts["items"],
                    "claimed":false,"read":false}));
            }
            Ok(true)
        }
        Err(error) => Err(error),
    }
}

fn finish(state: &AppState, ch: &mut Value, win: bool, reason: &str, now: i64) -> Result<Value> {
    let run = ch["svActivity"].clone();
    ensure!(
        run.is_object() && run["settled"] != true,
        "Hoạt động đã kết thúc."
    );
    let kind = run["kind"].as_str().unwrap_or("vault");
    let mut gifts = json!({"items":[]});
    let mut mailed = false;
    if win && crate::systems::hoang_lang_secret::floor_reward_due(&run) {
        gifts["items"] = run["spec"]["reward"].clone();
        if kind != "hoangLang" {
            gifts["linhThach"] = json!((hourly_linh_thach(level(ch)) * 0.1).round() as i64);
        }
        if kind == "gboss" {
            mailed = guild_boss_reward(state, ch, &run, &gifts, now)?;
        } else {
            reward(state, ch, &gifts)?;
        }
        object(&mut ch["svActivityDone"]);
        ch["svActivityDone"][run["vault"].as_str().unwrap_or(kind)] = json!(true);
        crate::ws::record_quest_event(state, ch, kind);
        crate::systems::liveops::record_progress(state, ch, kind, 1, now);
        if run["spec"]["tower"] == true {
            object(&mut ch["tower"]);
            ch["tower"]["best"] = run["spec"]["floor"].clone();
            crate::systems::liveops::record_progress(state, ch, "tower", 1, now);
        }
    }
    if win && crate::systems::hoang_lang_secret::on_floor_clear(state, ch, &run, now)? {
        return Ok(json!({"act":kind,"id":run["vault"],"win":true,"ok":true,
            "reason":reason,"reward":gifts,"gatePending":true,
            "ms":now-run["started"].as_i64().unwrap_or(now),"score":run["score"]}));
    }
    ch["svActivity"]["settled"] = json!(true);
    ch["svActivity"]["result"] = json!(reason);
    ch["svActivity"]["finished"] = json!(now);
    if kind == "gboss" {
        ch["svActivity"]["rewardMail"] = json!(mailed);
    }
    ch["map"] = run["back"]["map"].clone();
    ch["x"] = run["back"]["x"].clone();
    ch["y"] = run["back"]["y"].clone();
    ch["instance"] = json!("");
    if kind == "gboss" {
        // Guild bosses share the public vault HUD and result window. Internal
        // activity names and nested reward objects are not that wire protocol.
        let steps = run["spec"]["waves"]
            .as_array()
            .map_or(1, |waves| waves.len() + 1);
        return Ok(json!({"act":"vault","vault":run["vault"],"id":run["id"],
            "won":win,"win":win,"ok":win,"reason":reason,
            "step":run["stage"].as_u64().unwrap_or(0)+1,"steps":steps,
            "sec":now.saturating_sub(run["started"].as_i64().unwrap_or(now)).max(0)/1000,
            "dmg":run["damageFraction"].as_f64().unwrap_or(0.0),
            "items":gifts["items"],"linhThach":gifts["linhThach"],
            "reward":gifts,"left":0,"mail":mailed}));
    }
    Ok(
        json!({"act":kind,"id":run["vault"],"win":win,"ok":win,"reason":reason,"reward":gifts,"ms":now-run["started"].as_i64().unwrap_or(now),"score":run["score"]}),
    )
}

fn encounter_packet(run: &Value, left: usize) -> Value {
    let step = run["stage"].as_u64().unwrap_or(0) + 1;
    let steps = run["spec"]["waves"]
        .as_array()
        .map_or(1, |waves| waves.len() + 1);
    json!({"id":run["id"],"vault":run["vault"],
        "phase":if step as usize >= steps {"boss"} else {"wave"},
        "step":step,"steps":steps,"left":left,
        "startsAt":run["started"],"endsAt":run["ends"],
        "members":run["members"].as_array().map_or(0,Vec::len),
        "level":run["spec"]["minLevel"],"open":true})
}

/// Finalized once per authoritative shared encounter, in the same transaction
/// as the final clear. Neither client result fields nor merely opening the
/// guild window can create auction inventory.
fn guild_boss_auction(
    state: &AppState,
    db: &mut PersistentDb,
    run: &Value,
    now: i64,
) -> Result<()> {
    if run["kind"] != "gboss" {
        return Ok(());
    }
    let (Some(id), Some(guild), Some(started)) = (
        run["id"].as_str(),
        run["guild"].as_str(),
        run["started"].as_i64(),
    ) else {
        return Ok(());
    };
    let participants = run["members"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_u64)
        .filter(|aid| {
            db.characters.get(aid).is_some_and(|ch| {
                let saved = &ch["svActivity"];
                saved["id"] == id
                    && saved["guild"] == guild
                    && saved["kind"] == "gboss"
                    && saved["settled"] == true
                    && saved["result"] == "win"
                    && saved["finished"].as_i64() == Some(now)
            })
        })
        .collect::<Vec<_>>();
    if !participants.is_empty() {
        crate::systems::guild_auction::create_from_event_in_db(
            state,
            db,
            &format!("guildBoss:{}", day(started)),
            "guildBoss",
            guild,
            &participants,
            1,
            started,
            now,
        )?;
    }
    Ok(())
}
fn vaults(state: &AppState, ch: &Value, now: i64) -> Value {
    let list:Vec<_>=catalog()["dungeons"].as_object().unwrap().values().filter(|d|d["guild"]!=true).map(|d|json!({"id":d["id"],"left":(d["dailyRuns"].as_i64().unwrap_or(3)-runs(ch,d["id"].as_str().unwrap_or(""),now)).max(0),"done":ch["svActivityDone"][d["id"].as_str().unwrap_or("")]==true,"free":1,"sweep":1,"minLevel":d["minLevel"]})).collect();
    let _ = state;
    json!({"list":list,"done":ch["svActivityDone"],"open":true})
}
fn window(now: i64, slots: &[(i64, i64)]) -> (bool, i64, i64) {
    window_for(now, slots, 1_200_000)
}
fn window_for(now: i64, slots: &[(i64, i64)], duration: i64) -> (bool, i64, i64) {
    let base = (now + 25200000).div_euclid(86400000) * 86400000 - 25200000;
    for (day, hour) in slots {
        let start = base + day * 86400000 + hour * 60000;
        if now >= start && now < start + duration {
            return (true, start, start + duration);
        }
    }
    let start = slots
        .iter()
        .map(|(d, m)| base + d * 86400000 + m * 60000)
        .find(|t| *t > now)
        .unwrap_or(base + 86400000 + slots[0].1 * 60000);
    (false, start, start + duration)
}

pub(crate) fn record_pvp_kill(db: &mut PersistentDb, killer: u64, victim: u64, now: i64) {
    if killer == victim || killer == 0 || victim == 0 {
        return;
    }
    let Some(a) = db.characters.get(&killer).cloned() else {
        return;
    };
    let Some(b) = db.characters.get(&victim).cloned() else {
        return;
    };
    if !current(&a, now) || a["svActivity"]["id"] != b["svActivity"]["id"] {
        return;
    }
    if let Some(ch) = db.characters.get_mut(&killer) {
        add(&mut ch["svActivity"], "score", 10);
    }
}

pub(crate) fn finish_tournament_round(
    state: &AppState,
    ch: &mut Value,
    win: bool,
    now: i64,
) -> Result<Value> {
    let run = ch["svTournament"].clone();
    ensure!(
        run.is_object() && run["status"] == "live",
        "Giải đấu không còn hiệu lực."
    );
    let wins = run["wins"].as_i64().unwrap_or(0) + i64::from(win);
    let losses = run["losses"].as_i64().unwrap_or(0) + i64::from(!win);
    ch["record"]["thiDau"][if win { "w" } else { "l" }] = json!(
        ch["record"]["thiDau"][if win { "w" } else { "l" }]
            .as_i64()
            .unwrap_or(0)
            + 1
    );
    add(&mut ch["record"]["thiDau"], "sum", if win { 30 } else { 8 });
    let mut done = false;
    let mut reward_json = json!({});
    let best = run["bestOf"].as_i64().unwrap_or(1).clamp(1, 5);
    let threshold = best / 2 + 1;
    if wins >= threshold || losses >= threshold {
        done = true;
        let champion = wins >= threshold;
        ch["svTournament"]["wins"] = json!(wins);
        ch["svTournament"]["losses"] = json!(losses);
        ch["svTournament"]["status"] = json!("done");
        ch["svTournament"]["finished"] = json!(now);
        reward_json = json!({"items":[{"id":"matTichTrang","qty":if champion{30}else{10}},{"id":"cuongHoaThach","qty":if champion{20}else{8}}],"linhThach":(hourly_linh_thach(level(ch))*if champion{0.15}else{0.05}).round()as i64});
        reward(state, ch, &reward_json)?;
        crate::ws::record_quest_event(state, ch, "arena");
        if champion {
            crate::ws::record_quest_event(state, ch, "arenaWin");
        }
    } else {
        ch["svTournament"]["status"] = json!("ready");
        ch["svTournament"]["wins"] = json!(wins);
        ch["svTournament"]["losses"] = json!(losses);
        add(&mut ch["svTournament"], "round", 1);
        add(&mut ch["svTournament"], "fought", 1);
        add(&mut ch["svTournament"], "pts", if win { 3 } else { 1 });
    }
    Ok(
        json!({"roundWin":win,"wins":wins,"losses":losses,"bestOf":best,"done":done,"champion":done&&win,"reward":reward_json,"phase":run["phase"],"stage":run["stage"],"round":run["round"]}),
    )
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    let now = chrono::Utc::now().timestamp_millis();
    if matches!(
        cmd,
        "vaultEnter"
            | "hoangLangJoin"
            | "tinhVucJoin"
            | "tinhVucEnter"
            | "tongVanOpen"
            | "guildBoss"
    ) {
        let kind = match cmd {
            "vaultEnter" => "vault",
            "hoangLangJoin" => "hoangLang",
            "tinhVucJoin" | "tinhVucEnter" => "tinhVuc",
            "guildBoss" => "gboss",
            _ => "tongVan",
        };
        let result = state
            .mutate_persisted(|db| begin(state, db, who, kind, data, now))
            .await;
        match result {
            Ok(ids) => {
                let viewers = if kind == "gboss" {
                    let db = state.db.read().await;
                    db.guilds
                        .iter()
                        .find(|g| g["id"] == db.characters[&who]["guild"])
                        .and_then(|g| g["members"].as_array())
                        .map(|members| members.iter().filter_map(|m| m["aid"].as_u64()).collect())
                        .unwrap_or_else(|| ids.clone())
                } else {
                    ids.clone()
                };
                super::world::publish(state, &viewers).await;
                let db = state.db.read().await;
                let snapshots = ids
                    .iter()
                    .filter_map(|id| db.characters.get(id).map(|c| (*id, c.clone())))
                    .collect::<Vec<_>>();
                drop(db);
                for (id, c) in snapshots {
                    for r in state.rooms.iter() {
                        let room = r.value().read().await;
                        for p in room.players.values().filter(|p| p.account_id == id) {
                            send_room_msg(
                                &p.tx,
                                "travel",
                                json!({"map":c["map"],"instance":c["instance"],"line":1}),
                            );
                        }
                    }
                }
            }
            Err(e) => reject_action(tx, &e.to_string()),
        }
        return true;
    }
    if matches!(
        cmd,
        "vaultLeave"
            | "hoangLangLeave"
            | "tinhVucLeave"
            | "tongVanLeave"
            | "activityLeave"
    ) {
        let result = state
            .mutate_persisted(|db| {
                let ch = db
                    .characters
                    .get_mut(&who)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                let result = finish(state, ch, false, "quit", now)?;
                let snapshot = ch.clone();
                close_empty_guild_boss(db, &snapshot["svActivity"], now);
                Ok((snapshot, result))
            })
            .await;
        match result {
            Ok((c, result)) => {
                send_room_msg(tx, "me", c.clone());
                send_room_msg(tx, "activityResult", result.clone());
                if c["svActivity"]["kind"] == "gboss" {
                    send_room_msg(tx, "actResult", result.clone());
                    send_room_msg(tx, "result", result);
                }
                send_room_msg(tx, "travel", json!({"map":c["map"],"instance":"","line":1}));
                if c["svActivity"]["kind"] == "gboss" {
                    let db = state.db.read().await;
                    let viewers = db
                        .guilds
                        .iter()
                        .find(|g| g["id"] == c["svActivity"]["guild"])
                        .and_then(|g| g["members"].as_array())
                        .map(|members| {
                            members
                                .iter()
                                .filter_map(|m| m["aid"].as_u64())
                                .collect::<Vec<_>>()
                        })
                        .unwrap_or_default();
                    drop(db);
                    super::world::publish(state, &viewers).await;
                }
            }
            Err(e) => reject_action(tx, &e.to_string()),
        }
        return true;
    }
    if cmd == "vaultSweep" {
        let result = state
            .mutate_persisted(|db| {
                let ch = db
                    .characters
                    .get_mut(&who)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(!current(ch, now), "Đang trong hoạt động.");
                let id = data["vault"].as_str().unwrap_or("");
                let spec = dungeon(id)?;
                ensure!(
                    ch["svActivityDone"][id] == true,
                    "Cần vượt bí cảnh trước khi càn quét."
                );
                let n = data["n"]
                    .as_i64()
                    .filter(|n| (1..=10).contains(n))
                    .ok_or_else(|| anyhow!("Số lượt không hợp lệ."))?;
                ensure!(
                    runs(ch, id, now) + n <= spec["dailyRuns"].as_i64().unwrap_or(0),
                    "Không đủ lượt bí cảnh."
                );
                if data["pay"] != "free" {
                    charge(
                        &mut ch["wallet"],
                        if data["pay"] == "khoa" {
                            "khoa"
                        } else {
                            "ngoc"
                        },
                        n * 10,
                    )?;
                } else {
                    let key = format!("free:{id}");
                    ensure!(
                        runs(ch, &key, now) == 0 && n == 1,
                        "Mỗi ngày một lượt càn quét miễn phí."
                    );
                    use_run(ch, &key, now);
                }
                for _ in 0..n {
                    reward(state, ch, &json!({"items":spec["reward"]}))?;
                    use_run(ch, id, now);
                }
                Ok(ch.clone())
            })
            .await;
        match result {
            Ok(ch) => {
                send_room_msg(tx, "me", ch.clone());
                send_room_msg(tx, "wallet", ch["wallet"].clone());
                send_room_msg(tx, "vaults", vaults(state, &ch, now));
            }
            Err(e) => reject_action(tx, &e.to_string()),
        }
        return true;
    }
    if cmd == "tinhVucSign" || cmd == "tinhVucPick" {
        let result = state
            .mutate_persisted(|db| {
                let ch = db
                    .characters
                    .get_mut(&who)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(level(ch) >= 45, "Tinh Vực mở từ cấp 45.");
                object(&mut ch["tinhVuc"]);
                if cmd == "tinhVucSign" {
                    ch["tinhVuc"]["signed"] = json!(day(now));
                } else {
                    let v = data["v"]
                        .as_str()
                        .filter(|s| {
                            [
                                "thienKhu",
                                "thienTuyen",
                                "thienQuyen",
                                "ngocHanh",
                                "khaiDuong",
                                "daoQuang",
                                "dongMinh",
                            ]
                            .contains(s)
                        })
                        .ok_or_else(|| anyhow!("Tinh Vực không hợp lệ."))?;
                    ch["tinhVuc"]["v"] = json!(v);
                }
                Ok(ch.clone())
            })
            .await;
        match result {
            Ok(ch) => send_room_msg(tx, "me", ch),
            Err(e) => reject_action(tx, &e.to_string()),
        }
        return true;
    }
    let db = state.db.read().await;
    let Some(ch) = db.characters.get(&who) else {
        return false;
    };
    match cmd {
        "vaultInfo" => send_room_msg(tx, "vaults", vaults(state, ch, now)),
        "hoangLangInfo" => {
            let (open, starts, ends) = window_for(now, &[(0, 630), (0, 1350)], 3_600_000);
            send_room_msg(
                tx,
                "hoangLang",
                json!({"open":open,"phase":if open{"live"}else{"idle"},"startsAt":starts,"endsAt":ends,"floor":1,"level":level(ch),"leftMs":(3600000-runs(ch,"hoangLang",now)*600000).max(0),"ms":runs(ch,"hoangLang",now)*600000}),
            );
        }
        "tinhVucInfo" | "tinhVucHall" => {
            let (open, starts, ends) = window(now, &[(0, 960)]);
            send_room_msg(
                tx,
                if cmd == "tinhVucHall" {
                    "tinhVucHall"
                } else {
                    "tinhVuc"
                },
                json!({"open":open,"phase":if open{"live"}else{"idle"},"signed":ch["tinhVuc"]["signed"]==day(now),"v":ch["tinhVuc"]["v"].as_str().unwrap_or("daoQuang"),"startsAt":starts,"endsAt":ends,"board":[],"members":[]}),
            );
        }
        "tongVanList" => {
            let mut seen = std::collections::HashSet::new();
            let runs:Vec<_>=db.characters.values().filter(|c|current(c,now)&&c["svActivity"]["kind"]=="tongVan").filter(|c|seen.insert(c["svActivity"]["id"].clone().to_string())).map(|c|json!({"id":c["svActivity"]["id"],"gid":c["guild"],"map":c["map"],"x":c["x"],"y":c["y"],"tier":1,"phase":"escort","endsAt":c["svActivity"]["ends"],"hp":100,"maxHp":100})).collect();
            send_room_msg(
                tx,
                "tongVanList",
                json!({"runs":runs,"list":runs,"open":true}),
            );
        }
        _ => return false,
    }
    true
}

fn spawn(state: &AppState, kind: &str, id: String, x: f64, y: f64, scale: f64) -> MonsterInstance {
    let def = state
        .monsters_catalog
        .get(kind)
        .or_else(|| state.monsters_catalog.get("thiQuy"))
        .cloned()
        .unwrap_or(json!({}));
    let hp = (def["hp"].as_f64().unwrap_or(300.0) * scale)
        .round()
        .max(1.0) as i64;
    MonsterInstance {
        id,
        kind: kind.into(),
        element: def["element"].as_str().unwrap_or("kim").into(),
        behavior: "aggressive".into(),
        is_boss: def["boss"].is_object(),
        is_world_boss: false,
        is_elite: false,
        x,
        y,
        spawn_x: x - 2.0,
        spawn_y: y - 2.0,
        spawn_w: 4.0,
        spawn_h: 4.0,
        patrol_x: x,
        patrol_y: y,
        next_patrol_at: 0,
        hp,
        max_hp: hp,
        atk: (def["atk"].as_f64().unwrap_or(20.0) * scale.sqrt()).round() as i64,
        def: def["def"].as_i64().unwrap_or(0),
        speed: def["speed"].as_f64().unwrap_or(2.0),
        range: def["range"].as_f64().unwrap_or(1.9),
        aggro_range: 30.0,
        attack_ms: def["attackMs"].as_i64().unwrap_or(1800),
        respawn_ms: 86_400_000,
        tu_vi: def["tuVi"].as_i64().unwrap_or(10),
        linh_thach: (1, 3),
        drops: Vec::new(),
        gear_drop: None,
        loot_drop: None,
        abilities: def["abilities"].as_array().cloned().unwrap_or_default(),
        boss_phases: Vec::new(),
        triggered_phases: Vec::new(),
        ability_cooldowns: HashMap::new(),
        damage_contributors: HashMap::new(),
        pending_telegraph: None,
        enraged: false,
        action: "idle".into(),
        target_session: None,
        last_attack_at: 0,
        respawn_at: 0,
        last_killer: String::new(),
        effects: HashMap::new(),
    }
}

pub(crate) async fn tick_activities(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    now: i64,
) {
    if crate::systems::vault::tick(state, room_arc, now).await {
        return;
    }
    let mut room = room_arc.write().await;
    let Some(instance) = room
        .room_id
        .strip_prefix(&format!("room_{}_", room.map_id))
        .and_then(|s| s.split('_').next())
        .filter(|s| s.starts_with('w'))
        .map(str::to_owned)
    else {
        return;
    };
    let db = state.db.read().await;
    let Some(mut run) = db
        .characters
        .values()
        .find(|c| c["svActivity"]["id"] == instance && c["svActivity"]["settled"] != true)
        .map(|c| c["svActivity"].clone())
    else {
        return;
    };
    if run["kind"] == "gboss" {
        if let Some(shared) = db
            .guilds
            .iter()
            .find(|g| g["id"] == run["guild"])
            .and_then(|g| guild_boss_run(&db, g))
            .filter(|shared| shared["id"] == run["id"])
        {
            run = shared;
        }
    }
    if crate::systems::hoang_lang_secret::holds_main_activity(&run) {
        return;
    }
    let stage = run["stage"].as_u64().unwrap_or(0) as usize;
    let spec = run["spec"].clone();
    drop(db);
    // Retire the old private-wave implementation without allowing its generic
    // kill path to mint escort rewards. Its saved return location is retained.
    let legacy_convoy = run["kind"] == "tongVan";
    // Old ordinary snapshots cannot manufacture generic fallback rewards or
    // compete with the new authoritative catalog lifecycle. Keep their return
    // location and retire them through the existing loss/return transaction.
    let legacy_vault = run["kind"] == "vault" && run["nativeVault"] != true;
    let expired = legacy_convoy || legacy_vault || now >= run["ends"].as_i64().unwrap_or(0);
    let alive = room.players.values().any(|p| p.hp > 0 && p.dead_at == 0);
    let defeated_party = !alive && !room.players.is_empty();
    let initialized = room
        .zones
        .get("activity:stage")
        .is_some_and(|z| z["stage"].as_u64() == Some(stage as u64));
    if !initialized && !expired && alive {
        room.monsters.clear();
        let waves = spec["waves"].as_array().cloned().unwrap_or_default();
        let mobs = if stage < waves.len() {
            waves[stage]["mobs"].as_array().cloned().unwrap_or_default()
        } else {
            vec![json!({"monster":spec["boss"]["monster"],"count":1})]
        };
        let map = state.maps.get(&room.map_id).unwrap();
        let w = map["w"].as_f64().unwrap_or(48.0);
        let h = map["h"].as_f64().unwrap_or(36.0);
        let mut index = 0;
        for entry in mobs {
            let kind = entry["monster"].as_str().unwrap_or("thiQuy");
            for _ in 0..entry["count"].as_u64().unwrap_or(1).clamp(1, 30) {
                let id = format!("wave{stage}m{index}");
                let mut mon = spawn(
                    state,
                    kind,
                    id.clone(),
                    (w * 0.4 + (index % 5) as f64 * 2.0).min(w - 2.0),
                    (h * 0.4 + (index / 5) as f64 * 2.0).min(h - 2.0),
                    1.0 + spec["floor"].as_f64().unwrap_or(0.0) * 0.1,
                );
                if let Some(hp) = run["hp"][&id].as_i64() {
                    mon.hp = hp.clamp(0, mon.max_hp);
                    if mon.hp == 0 {
                        mon.respawn_at = now + 86400000;
                    }
                }
                if let Ok(damage) =
                    serde_json::from_value::<HashMap<u64, i64>>(run["damage"][&id].clone())
                {
                    mon.damage_contributors = damage
                        .into_iter()
                        .filter(|(_, damage)| *damage > 0)
                        .collect();
                }
                room.monsters.insert(id, mon);
                index += 1;
            }
        }
        room.zones.insert(
            "activity:stage".into(),
            json!({"stage":stage,"saved":now,"x":0,"y":0,"r":0,"ends":run["ends"]}),
        );
        let monsters: serde_json::Map<_, _> = room
            .monsters
            .iter()
            .filter(|(_, m)| m.hp > 0)
            .map(|(id, m)| (id.clone(), serialize_monster(m)))
            .collect();
        broadcast_room_packet(&room, &json!({"_op":"patch","monsters":monsters}));
        broadcast_room_packet(
            &room,
            &json!({"_op":"msg","type":"vault","data":encounter_packet(&run, room.monsters.values().filter(|m|m.hp>0).count())}),
        );
        return;
    }
    let cleared =
        initialized && !room.monsters.is_empty() && room.monsters.values().all(|m| m.hp <= 0);
    let final_stage = stage >= spec["waves"].as_array().map_or(0, Vec::len);
    // A disconnected guild can resume its existing room before the deadline.
    // Never write an empty uninitialized room over its durable boss HP.
    if run["kind"] == "gboss" && !expired && !initialized && !alive {
        return;
    }
    let saved = room
        .zones
        .get("activity:stage")
        .and_then(|z| z["saved"].as_i64())
        .unwrap_or(0);
    if !expired && alive && !cleared && now - saved < 5000 {
        return;
    }
    let hp: serde_json::Map<_, _> = room
        .monsters
        .iter()
        .map(|(id, m)| (id.clone(), json!(m.hp)))
        .collect();
    let damage: serde_json::Map<_, _> = room
        .monsters
        .iter()
        .map(|(id, m)| (id.clone(), json!(m.damage_contributors)))
        .collect();
    let suspended_guild = run["kind"] == "gboss" && !alive && !defeated_party;
    let won = cleared && final_stage && !expired && (alive || suspended_guild);
    let finished = expired || (!alive && !suspended_guild) || won;
    let outcome = state
        .mutate_persisted_finalized(
            |db| {
                // A guildmate can finish admission while this tick waits for
                // persistence. Read the canonical roster under the save lock.
                let shared = if run["kind"] == "gboss" {
                    db.guilds
                        .iter()
                        .find(|g| g["id"] == run["guild"])
                        .and_then(|g| guild_boss_run(db, g))
                        .filter(|saved| saved["id"] == run["id"])
                        .unwrap_or_else(|| run.clone())
                } else {
                    run.clone()
                };
                let ids = shared["members"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .filter_map(Value::as_u64)
                    .collect::<Vec<_>>();
                let mut results = Vec::new();
                for id in &ids {
                    let membership = run["kind"] != "gboss"
                        || run["guild"]
                            .as_str()
                            .is_some_and(|g| guild_boss_member(db, g, *id));
                    let Some(ch) = db.characters.get_mut(id).filter(|c| {
                        c["svActivity"]["id"] == instance && c["svActivity"]["settled"] != true
                    }) else {
                        continue;
                    };
                    if finished || !membership {
                        if run["kind"] == "gboss" {
                            let total: i64 = room.monsters.values().map(|m| m.max_hp.max(0)).sum();
                            let dealt: i64 = room
                                .monsters
                                .values()
                                .map(|m| m.damage_contributors.get(id).copied().unwrap_or(0).max(0))
                                .sum();
                            ch["svActivity"]["damageFraction"] = json!(if total > 0 {
                                (dealt as f64 / total as f64).clamp(0.0, 1.0)
                            } else {
                                0.0
                            });
                        }
                        let result = finish(
                            state,
                            ch,
                            won && membership,
                            if !membership {
                                "guild"
                            } else if expired {
                                "time"
                            } else if defeated_party {
                                "dead"
                            } else {
                                "win"
                            },
                            now,
                        )?;
                        results.push((*id, ch.clone(), result));
                    } else if cleared {
                        ch["svActivity"]["stage"] = json!(stage + 1);
                        ch["svActivity"]["hp"] = json!({});
                        ch["svActivity"]["damage"] = json!({});
                        add(&mut ch["svActivity"], "score", room.monsters.len() as i64);
                    } else {
                        ch["svActivity"]["hp"] = json!(hp);
                        ch["svActivity"]["damage"] = json!(damage);
                    }
                }
                if run["kind"] == "gboss" {
                    let mut checkpoint = shared.clone();
                    checkpoint.as_object_mut().unwrap().remove("back");
                    checkpoint["hp"] = if cleared { json!({}) } else { json!(hp) };
                    checkpoint["damage"] = if cleared { json!({}) } else { json!(damage) };
                    if finished {
                        checkpoint["settled"] = json!(true);
                        checkpoint["finished"] = json!(now);
                        checkpoint["result"] = json!(if won {
                            "win"
                        } else if expired {
                            "time"
                        } else {
                            "dead"
                        });
                    } else if cleared {
                        checkpoint["stage"] = json!(stage + 1);
                    }
                    if let Some(guild) = db.guilds.iter_mut().find(|g| g["id"] == run["guild"]) {
                        guild["bossRun"] = checkpoint;
                    }
                    close_empty_guild_boss(db, &run, now);
                }
                if won {
                    guild_boss_auction(state, db, &shared, now)?;
                }
                Ok(results)
            },
            |db, results| {
                for (id, character, _) in results {
                    if let Some(saved) = db.characters.get(id) {
                        *character = saved.clone();
                    }
                }
            },
        )
        .await;
    match outcome {
        Ok(results) => {
            if run["kind"] == "gboss" && !finished && !cleared {
                broadcast_room_packet(
                    &room,
                    &json!({"_op":"msg","type":"vault",
                    "data":encounter_packet(&run,room.monsters.values().filter(|m|m.hp>0).count())}),
                );
            }
            if cleared {
                room.zones.remove("activity:stage");
                room.monsters.clear();
                room.skill_pulses.clear();
            }
            if let Some(z) = room.zones.get_mut("activity:stage") {
                z["saved"] = json!(now);
            }
            for (id, ch, result) in results {
                for p in room.players.values().filter(|p| p.account_id == id) {
                    send_room_msg(&p.tx, "me", ch.clone());
                    send_room_msg(&p.tx, "activityResult", result.clone());
                    send_room_msg(&p.tx, "vaultResult", result.clone());
                    send_room_msg(&p.tx, "result", result.clone());
                    if ch["svActivity"]["kind"] == "gboss" {
                        send_room_msg(&p.tx, "actResult", result.clone());
                    }
                    if result["mail"] == true {
                        let list = ch["mail"].as_array().cloned().unwrap_or_default();
                        let unread = list.iter().filter(|mail| mail["read"] != true).count();
                        send_room_msg(&p.tx, "mail", json!({"list":list,"unread":unread}));
                    }
                    if !crate::ws::character_matches_room(&ch, &room) {
                        send_room_msg(
                            &p.tx,
                            "travel",
                            json!({"map":ch["map"],"instance":ch["instance"],"line":1}),
                        );
                    }
                }
            }
            if run["kind"] == "gboss" && finished {
                let db = state.db.read().await;
                let viewers = db
                    .guilds
                    .iter()
                    .find(|g| g["id"] == run["guild"])
                    .and_then(|g| g["members"].as_array())
                    .map(|members| {
                        members
                            .iter()
                            .filter_map(|m| m["aid"].as_u64())
                            .collect::<Vec<_>>()
                    })
                    .unwrap_or_default();
                drop(db);
                drop(room);
                super::world::publish(state, &viewers).await;
            }
        }
        Err(e) => {
            tracing::error!("activity snapshot failed: {e}");
        }
    }
}

#[cfg(test)]
#[path = "social_guild_boss_tests.rs"]
mod guild_boss_tests;

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn hoang_lang_actual_floor_clear_opens_gate_once_without_restarting_waves() {
        let state = crate::state::test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T10:31:00+07:00")
            .unwrap()
            .timestamp_millis();
        let mut ch = state
            .build_new_character(1, "GateRunner", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        ch["map"] = json!("hoangLang1");
        ch["hp"] = json!(500);
        let base_run = json!({"kind":"hoangLang","vault":"hoangLang","map":"hoangLang1",
            "floor":1,"stage":0,"spec":{"waves":[],"boss":{"monster":"tuongBinhThongLinh"},
                "reward":[{"id":"longVanNgocBich","qty":6}]},"members":[1],"leader":1,
            "started":now-60_000,"ends":now+540_000,"sessionEnds":now+3_540_000,
            "back":{"map":"vanKhe","x":11.5,"y":16.5},"settled":false,"hp":{},"score":0});
        let run = (0..1000)
            .find_map(|n| {
                let mut run = base_run.clone();
                run["id"] = json!(format!("wgateintegration{n}"));
                let mut candidate = ch.clone();
                candidate["svActivity"] = run.clone();
                crate::systems::hoang_lang_secret::on_floor_clear(&state, &mut candidate, &run, now)
                    .unwrap()
                    .then_some(run)
            })
            .expect("deterministic gate-producing encounter fixture");
        let id = run["id"].as_str().unwrap();
        ch["instance"] = json!(id);
        ch["svActivity"] = run.clone();
        let quantity = |ch: &Value| {
            ch["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|item| item["id"] == "longVanNgocBich")
                .map(|item| item["qty"].as_i64().unwrap_or(0))
                .sum::<i64>()
        };
        let before_qty = quantity(&ch);
        state.db.write().await.characters.insert(1, ch);
        let (tx, mut rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx);
        player.hp = 500;
        let mut monster = spawn(&state, "tuongBinhThongLinh", "wave0m0".into(), 20., 20., 1.);
        monster.hp = 0;
        let room = Arc::new(RwLock::new(MapRoom {
            room_id: format!("room_hoangLang1_{id}_1"),
            map_id: "hoangLang1".into(),
            line: 1,
            players: HashMap::from([("test".into(), player)]),
            monsters: HashMap::from([("wave0m0".into(), monster)]),
            zones: HashMap::from([("activity:stage".into(), json!({"stage":0,"saved":now}))]),
            next_short_n: 2,
            skill_pulses: vec![],
            arena: None,
        }));
        state.save_db().await.unwrap();
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        tick_activities(&state, &room, now).await;
        assert_eq!(*state.db.read().await, before);
        assert_eq!(room.read().await.monsters.len(), 1);
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(&blocked).unwrap();
        tick_activities(&state, &room, now).await;
        let cleared = state.db.read().await.characters[&1].clone();
        assert_eq!(quantity(&cleared), before_qty + 6);
        assert_eq!(cleared["svActivity"]["floorRewardPaid"], true);
        assert_eq!(cleared["svActivity"]["hoangLangGate"]["phase"], "waiting");
        assert_eq!(cleared["map"], "hoangLang1");
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "travel");
        }
        tick_activities(&state, &room, now + 1).await;
        assert!(
            room.read().await.monsters.is_empty(),
            "gate wait cannot regenerate ordinary waves"
        );
        state
            .mutate_persisted(|db| {
                finish(
                    &state,
                    db.characters.get_mut(&1).unwrap(),
                    true,
                    "win",
                    now + 2,
                )?;
                Ok(())
            })
            .await
            .unwrap();
        assert_eq!(
            quantity(&state.db.read().await.characters[&1]),
            before_qty + 6
        );
        {
            let mut room = room.write().await;
            crate::ws::commit_room_change(&state, &mut room, |db, pending| {
                crate::systems::hoang_lang_secret::sync_room(&state, db, pending, now + 60_001)?;
                Ok(())
            })
            .await
            .unwrap();
        }
        assert_eq!(state.db.read().await.characters[&1]["map"], "vanKhe");
        assert!(room.read().await.players.is_empty());
    }

    #[test]
    fn hoang_lang_public_hour_slots_and_floor_gates_are_exact() {
        let at = |text: &str| {
            chrono::DateTime::parse_from_rfc3339(text)
                .unwrap()
                .timestamp_millis()
        };
        for (time, open) in [
            ("2026-11-29T10:29:59+07:00", false),
            ("2026-11-29T10:30:00+07:00", true),
            ("2026-11-29T11:29:59+07:00", true),
            ("2026-11-29T11:30:00+07:00", false),
            ("2026-11-29T22:30:00+07:00", true),
            ("2026-11-29T23:30:00+07:00", false),
        ] {
            assert_eq!(
                window_for(at(time), &[(0, 630), (0, 1350)], 3_600_000).0,
                open
            );
        }
        assert!(activity_spec("hoangLang", &json!({"floor":4}), &json!({})).is_err());
        assert_eq!(
            activity_spec("hoangLang", &json!({"floor":3}), &json!({})).unwrap()["floor"],
            3
        );
    }

    #[tokio::test]
    async fn guild_boss_final_clear_creates_one_actual_auction_for_eligible_joiners() {
        let state = crate::state::test_support::state();
        let started = 3 * 86_400_000;
        for aid in 1..=6 {
            let mut ch = state
                .build_new_character(
                    aid,
                    &format!("GuildRunner{aid}"),
                    "thaiHu",
                    &json!({}),
                    "kim",
                )
                .await;
            ch["realm"] = json!(3);
            ch["layer"] = json!(1);
            ch["map"] = json!("lacPhong");
            ch["instance"] = json!("");
            ch["x"] = json!(20.);
            ch["y"] = json!(20.);
            ch["hp"] = json!(100);
            ch["guild"] = json!("auction-guild");
            if aid == 1 {
                ch["svParty"] = json!({"leader":1,"members":[1,2,3,4,5,6]});
            }
            state.db.write().await.characters.insert(aid, ch);
        }
        state.db.write().await.guilds.push(json!({"id":"auction-guild","members":
            (1..=6).map(|aid|json!({"aid":aid,"rank":if aid==1{0}else{4},"since":if aid==6{started-1}else{started-2*86_400_000}})).collect::<Vec<_>>()
        }));
        // A persisted character guild string alone cannot enlist a nonmember.
        let mut forged = state.db.read().await.clone();
        forged.guilds[0]["members"]
            .as_array_mut()
            .unwrap()
            .retain(|m| m["aid"] != 2);
        assert!(begin(&state, &mut forged, 1, "gboss", &json!({}), started).is_err());
        let mut unauthorized = state.db.read().await.clone();
        assert!(begin(&state, &mut unauthorized, 2, "gboss", &json!({}), started).is_err());
        state
            .mutate_persisted(|db| begin(&state, db, 1, "gboss", &json!({}), started))
            .await
            .unwrap();
        let run = state.db.read().await.characters[&1]["svActivity"].clone();
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx);
        player.hp = 100;
        let room = Arc::new(RwLock::new(MapRoom {
            room_id: format!(
                "room_{}_{}_1",
                run["map"].as_str().unwrap(),
                run["id"].as_str().unwrap()
            ),
            map_id: run["map"].as_str().unwrap().into(),
            line: 1,
            players: HashMap::from([(player.session_id.clone(), player)]),
            monsters: HashMap::new(),
            zones: HashMap::new(),
            next_short_n: 1,
            skill_pulses: Vec::new(),
            arena: None,
        }));
        tick_activities(&state, &room, started).await;
        assert!(!room.read().await.monsters.is_empty());
        assert!(!state
            .db
            .read()
            .await
            .liveops_state
            .contains_key("guild:auction:v1"));
        state
            .mutate_persisted(|db| {
                finish(
                    &state,
                    db.characters.get_mut(&5).unwrap(),
                    false,
                    "quit",
                    started + 500,
                )?;
                Ok(())
            })
            .await
            .unwrap();
        for monster in room.write().await.monsters.values_mut() {
            monster.hp = 0;
        }
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        tick_activities(&state, &room, started + 1000).await;
        assert_eq!(*state.db.read().await, before);
        assert!(!room.read().await.monsters.is_empty());
        tokio::fs::remove_dir(&blocked).await.unwrap();
        tick_activities(&state, &room, started + 1000).await;
        let saved = state.db.read().await.clone();
        let lots = saved.liveops_state["guild:auction:v1"]["lots"]
            .as_array()
            .unwrap();
        assert_eq!(lots.len(), 1);
        assert_eq!(lots[0]["source"], "guildBoss");
        assert_eq!(lots[0]["eligible"], json!([1, 2, 3, 4]));
        assert_eq!(lots[0]["world"], true);
        // A repeated event callback and another timer pass cannot mint a lot.
        state
            .mutate_persisted(|db| guild_boss_auction(&state, db, &run, started + 1000))
            .await
            .unwrap();
        tick_activities(&state, &room, started + 2000).await;
        assert_eq!(
            state.db.read().await.liveops_state["guild:auction:v1"],
            saved.liveops_state["guild:auction:v1"]
        );
        // Separate party instances cannot duplicate the public guild/day lot.
        let mut another = saved.clone();
        let mut other_run = run.clone();
        other_run["id"] = json!("w-other-guild-boss-instance");
        for ch in another.characters.values_mut() {
            ch["svActivity"]["id"] = other_run["id"].clone();
        }
        guild_boss_auction(&state, &mut another, &other_run, started + 1000).unwrap();
        assert_eq!(
            another.liveops_state["guild:auction:v1"],
            saved.liveops_state["guild:auction:v1"]
        );
    }

    #[tokio::test]
    async fn entry_budget_wave_completion_and_reward_are_durable() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Runner", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["map"] = json!("lacPhong");
        ch["hp"] = json!(100);
        ch["inventory"] = json!([]);
        state.db.write().await.characters.insert(1, ch);
        let now = chrono::Utc::now().timestamp_millis();
        let ids = state
            .mutate_persisted(|db| {
                begin(
                    &state,
                    db,
                    1,
                    "vault",
                    &json!({"vault":"huyetYMatThat"}),
                    now,
                )
            })
            .await
            .unwrap();
        assert_eq!(ids, vec![1]);
        let run = state.db.read().await.characters[&1]["svActivity"].clone();
        assert!(activity_instance(
            &state.db.read().await.characters[&1],
            "matThat",
            run["id"].as_str().unwrap(),
            now
        ));
        assert!(state
            .mutate_persisted(|db| begin(
                &state,
                db,
                1,
                "vault",
                &json!({"vault":"huyetYMatThat"}),
                now
            ))
            .await
            .is_err());
        state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&1).unwrap();
                finish(&state, ch, true, "win", now + 1000)?;
                Ok(())
            })
            .await
            .unwrap();
        let db = state.db.read().await;
        assert_eq!(runs(&db.characters[&1], "huyetYMatThat", now), 1);
        assert_eq!(db.characters[&1]["map"], "lacPhong");
        assert_eq!(db.characters[&1]["svActivityDone"]["huyetYMatThat"], true);
        drop(db);
        assert!(state
            .mutate_persisted(|db| finish(
                &state,
                db.characters.get_mut(&1).unwrap(),
                true,
                "win",
                now + 2000
            ))
            .await
            .is_err());
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            reopened.db.read().await.characters[&1]["svActivity"]["settled"],
            true
        );
    }
}
