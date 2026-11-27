//! Durable encounters: catalog waves/bosses, authoritative kills, restartable
//! stages, entry budgets, expiry and one final reward transaction per player.
use super::super::inventory_smith::{character_level as level, hourly_linh_thach};
use super::world::{add, charge, day, object, reward};
use crate::state::{AppState, MapRoom, MonsterInstance, PersistentDb};
use crate::ws::{broadcast_room_packet, reject_action, send_room_msg, serialize_monster};
use anyhow::{anyhow, bail, ensure, Result};
use serde_json::{json, Value};
use std::{
    collections::HashMap,
    sync::{Arc, OnceLock},
};
use tokio::sync::{mpsc, RwLock};

fn catalog() -> &'static Value {
    static C: OnceLock<Value> = OnceLock::new();
    C.get_or_init(|| {
        serde_json::from_str(include_str!(
            "../../data/tkl_full_maps_monsters_quests_npcs.json"
        ))
        .unwrap()
    })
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
            d["reward"] = json!([{"id":"thanTuongHon","qty":1}]);
        }
        if d["reward"].as_array().is_none_or(Vec::is_empty) {
            d["reward"] = json!([{"id":"cuongHoaThach","qty":5},{"id":"taiTaoTinh","qty":5}]);
        }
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
    Ok(
        json!({"id":id,"name":id,"map":map,"minLevel":min,"timeMs":minutes*60000,"dailyRuns":if kind=="hoangLang"{6}else{3},"maxPlayers":if kind=="tongVan"{20}else{5},"waves":[{"mobs":[{"monster":"thiQuy","count":4}]},{"mobs":[{"monster":"huyetYDo","count":3}]}],"boss":{"monster":boss},"reward":[{"id":token,"qty":if kind=="thiDau"{30}else{6}}]}),
    )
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
fn begin(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    kind: &str,
    data: &Value,
    now: i64,
) -> Result<Vec<u64>> {
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?
        .clone();
    ensure!(!current(&actor, now), "Đang ở một hoạt động khác.");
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
        ch["svActivity"] = json!({"id":id,"kind":kind,"vault":aid,"map":map,"stage":0,"spec":spec,"members":group,"leader":who,"started":now,"ends":now+spec["timeMs"].as_i64().unwrap_or(900000),"back":back,"settled":false,"hp":{},"score":0});
        ch["map"] = json!(map);
        ch["instance"] = json!(id);
        ch["line"] = json!(1);
        ch["x"] = spawn[0].clone();
        ch["y"] = spawn[1].clone();
    }
    Ok(group)
}
fn finish(state: &AppState, ch: &mut Value, win: bool, reason: &str, now: i64) -> Result<Value> {
    let run = ch["svActivity"].clone();
    ensure!(
        run.is_object() && run["settled"] != true,
        "Hoạt động đã kết thúc."
    );
    let kind = run["kind"].as_str().unwrap_or("vault");
    let mut gifts = json!({"items":[]});
    if win {
        gifts["items"] = run["spec"]["reward"].clone();
        gifts["linhThach"] = json!((hourly_linh_thach(level(ch)) * 0.1).round() as i64);
        reward(state, ch, &gifts)?;
        object(&mut ch["svActivityDone"]);
        ch["svActivityDone"][run["vault"].as_str().unwrap_or(kind)] = json!(true);
        crate::ws::record_quest_event(state, ch, kind);
        if run["spec"]["tower"] == true {
            object(&mut ch["tower"]);
            ch["tower"]["best"] = run["spec"]["floor"].clone();
        }
    }
    ch["svActivity"]["settled"] = json!(true);
    ch["svActivity"]["result"] = json!(reason);
    ch["svActivity"]["finished"] = json!(now);
    ch["map"] = run["back"]["map"].clone();
    ch["x"] = run["back"]["x"].clone();
    ch["y"] = run["back"]["y"].clone();
    ch["instance"] = json!("");
    Ok(
        json!({"act":kind,"id":run["vault"],"win":win,"ok":win,"reason":reason,"reward":gifts,"ms":now-run["started"].as_i64().unwrap_or(now),"score":run["score"]}),
    )
}
fn vaults(state: &AppState, ch: &Value, now: i64) -> Value {
    let list:Vec<_>=catalog()["dungeons"].as_object().unwrap().values().filter(|d|d["guild"]!=true).map(|d|json!({"id":d["id"],"left":(d["dailyRuns"].as_i64().unwrap_or(3)-runs(ch,d["id"].as_str().unwrap_or(""),now)).max(0),"done":ch["svActivityDone"][d["id"].as_str().unwrap_or("")]==true,"free":1,"sweep":1,"minLevel":d["minLevel"]})).collect();
    let _ = state;
    json!({"list":list,"done":ch["svActivityDone"],"open":true})
}
fn window(now: i64, slots: &[(i64, i64)]) -> (bool, i64, i64) {
    let base = (now + 25200000).div_euclid(86400000) * 86400000 - 25200000;
    for (day, hour) in slots {
        let start = base + day * 86400000 + hour * 60000;
        if now >= start && now < start + 1200000 {
            return (true, start, start + 1200000);
        }
    }
    let start = slots
        .iter()
        .map(|(d, m)| base + d * 86400000 + m * 60000)
        .find(|t| *t > now)
        .unwrap_or(base + 86400000 + slots[0].1 * 60000);
    (false, start, start + 1200000)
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
    if cmd == "thiDauJoin" {
        let output=state.mutate_persisted(|db|{
            let mut ch=db.characters.get(&who).cloned().ok_or_else(||anyhow!("Không tìm thấy nhân vật."))?;
            ensure!(level(&ch)>=18,"Giải đấu mở từ cấp 18.");let old=ch["svTournament"].clone();
            ensure!(old["status"]!="live","Đang trong một vòng đấu.");ensure!(old["status"]!="done"||old["day"]!=day(now),"Đã hoàn thành giải đấu hôm nay.");
            let mut run=if old["day"]==day(now)&&old["status"]=="ready"{old}else{json!({"status":"ready","day":day(now),"phase":"qual","wins":0,"losses":0,"bestOf":3,"round":1,"fought":0,"pts":0})};
            let sects=["thaiHu","tinhLien","viemHoang","uMinh","vanCo","miAnh","thienCo","tuLa","bangTam","biNgan","batCuc","nguThi"];
            let own=ch["sect"].as_str().unwrap_or("thaiHu");let enemy=sects.iter().copied().find(|s|*s!=own&&state.mechanics_raw["sects"][s].is_object()).unwrap_or("thaiHu");
            ch["name"]=json!(format!("Đối thủ {}",run["round"].as_i64().unwrap_or(1)));ch["sect"]=json!(enemy);ch["realm"]=db.characters[&who]["realm"].clone();ch["layer"]=db.characters[&who]["layer"].clone();ch["skills"]=json!({state.find_basic_skill_for_sect(enemy):1});ch["equippedSkills"]=json!([state.find_basic_skill_for_sect(enemy)]);state.recalculate_character_stats(&mut ch);
            run["status"]=json!("live");run["opponent"]=ch["name"].clone();db.characters.get_mut(&who).unwrap()["svTournament"]=run;
            crate::systems::arena::start_tournament(state,db,who,&ch,now)
        }).await;
        match output {
            Ok(out) => {
                send_room_msg(tx, "me", out["me"].clone());
                send_room_msg(tx, "travel", out["travel"].clone());
            }
            Err(e) => reject_action(tx, &e.to_string()),
        }
        return true;
    }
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
                super::world::publish(state, &ids).await;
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
            | "thiDauLeave"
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
                Ok((ch.clone(), result))
            })
            .await;
        match result {
            Ok((c, result)) => {
                send_room_msg(tx, "me", c.clone());
                send_room_msg(tx, "activityResult", result);
                send_room_msg(tx, "travel", json!({"map":c["map"],"instance":"","line":1}));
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
            let (open, starts, ends) = window(now, &[(0, 630), (0, 1350)]);
            send_room_msg(
                tx,
                "hoangLang",
                json!({"open":open,"phase":if open{"live"}else{"idle"},"startsAt":starts,"endsAt":ends,"floor":1,"level":level(ch),"leftMs":(3600000-runs(ch,"hoangLang",now)*600000).max(0),"ms":runs(ch,"hoangLang",now)*600000}),
            );
        }
        "thiDauInfo" => {
            let (open, starts, ends) = window(now, &[(0, 1130)]);
            let mut board:Vec<_>=db.characters.values().filter(|c|c["svTournament"]["day"]==day(now)||c["record"]["thiDau"].is_object()).map(|c|json!({"name":c["name"],"sect":c["sect"],"realm":c["realm"],"win":c["svTournament"]["wins"].as_i64().unwrap_or(0),"lose":c["svTournament"]["losses"].as_i64().unwrap_or(0),"pts":c["record"]["thiDau"]["sum"].as_i64().unwrap_or(0)})).collect();
            board.sort_by_key(|r| std::cmp::Reverse(r["pts"].as_i64().unwrap_or(0)));
            send_room_msg(
                tx,
                "thiDau",
                json!({"open":open,"phase":if open{"live"}else{"idle"},"stage":ch["svTournament"]["phase"].as_str().unwrap_or("qual"),"startsAt":starts,"endsAt":ends,"board":board,"me":{"win":ch["svTournament"]["wins"].as_i64().unwrap_or(0),"lose":ch["svTournament"]["losses"].as_i64().unwrap_or(0),"pts":ch["record"]["thiDau"]["sum"].as_i64().unwrap_or(0),"fought":ch["svTournament"]["fought"].as_i64().unwrap_or(0),"bye":0,"rank":0},"room":{"n":board.len()}}),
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
    let Some(run) = db
        .characters
        .values()
        .find(|c| c["svActivity"]["id"] == instance && c["svActivity"]["settled"] != true)
        .map(|c| c["svActivity"].clone())
    else {
        return;
    };
    let stage = run["stage"].as_u64().unwrap_or(0) as usize;
    let spec = run["spec"].clone();
    drop(db);
    let expired = now >= run["ends"].as_i64().unwrap_or(0);
    let alive = room.players.values().any(|p| p.hp > 0 && p.dead_at == 0);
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
            &json!({"_op":"msg","type":"vault","data":{"id":run["vault"],"wave":stage+1,"total":waves.len()+1,"endsAt":run["ends"],"level":spec["minLevel"],"open":true}}),
        );
        return;
    }
    let cleared =
        initialized && !room.monsters.is_empty() && room.monsters.values().all(|m| m.hp <= 0);
    let final_stage = stage >= spec["waves"].as_array().map_or(0, Vec::len);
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
    let ids = run["members"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_u64)
        .collect::<Vec<_>>();
    let outcome = state
        .mutate_persisted(|db| {
            let mut results = Vec::new();
            for id in &ids {
                let Some(ch) = db.characters.get_mut(id).filter(|c| {
                    c["svActivity"]["id"] == instance && c["svActivity"]["settled"] != true
                }) else {
                    continue;
                };
                if expired || !alive || (cleared && final_stage) {
                    let result = finish(
                        state,
                        ch,
                        cleared && final_stage && !expired,
                        if expired {
                            "time"
                        } else if !alive {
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
                    add(&mut ch["svActivity"], "score", room.monsters.len() as i64);
                } else {
                    ch["svActivity"]["hp"] = json!(hp);
                }
            }
            Ok(results)
        })
        .await;
    match outcome {
        Ok(results) => {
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
                    send_room_msg(
                        &p.tx,
                        "travel",
                        json!({"map":ch["map"],"instance":"","line":1}),
                    );
                }
            }
        }
        Err(e) => {
            tracing::error!("activity snapshot failed: {e}");
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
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
