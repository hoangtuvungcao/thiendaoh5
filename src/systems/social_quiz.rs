//! Đạo Hỏa uses the active 18:30 court/quiz protocol. The distributed public
//! bundle deliberately has an empty question bank; ours is catalog-derived.
use crate::state::{AppState, MapRoom, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use rand::seq::SliceRandom;
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const CONFIG: &str = "social:quiz:config";
const PREFIX: &str = "social:quiz:round:";
const COURT: &str = "tongMonDia";
const DAY: i64 = 86_400_000;
const OFFSET: i64 = 25_200_000;
const FIRST: i64 = 180_000;
const GAP: i64 = 120_000;
const WINDOW: i64 = 30_000;
const DURATION: i64 = 900_000;
const QUESTIONS: usize = 5;
const STOKE_COST: i64 = 30;
const RING_TICK: i64 = 5_000;
const RING_RADIUS: f64 = 8.0; // local radius: the public bundle omits it

fn start_for(now: i64) -> i64 {
    (now + OFFSET).div_euclid(DAY) * DAY - OFFSET + (18 * 60 + 30) * 60_000
}
fn key(start: i64) -> String {
    format!("{PREFIX}{start}")
}
fn question_at(start: i64, i: usize) -> i64 {
    start + FIRST + i as i64 * GAP
}
fn active_index(start: i64, now: i64) -> Option<usize> {
    let elapsed = now - start - FIRST;
    (elapsed >= 0).then_some((elapsed / GAP).min(QUESTIONS as i64 - 1) as usize)
}

/// A saved guild courtyard is usable only by an actual member of that guild.
pub(super) fn valid_courtyard(db: &PersistentDb, ch: &Value, instance: &str) -> bool {
    !instance.is_empty()
        && ch["map"] == COURT
        && ch["guild"].as_str() == Some(instance)
        && db
            .characters
            .iter()
            .find(|(_, c)| std::ptr::eq(*c, ch))
            .map(|(&id, _)| id)
            .is_some_and(|aid| {
                db.guilds.iter().any(|g| {
                    g["id"] == instance
                        && g["members"]
                            .as_array()
                            .is_some_and(|m| m.iter().any(|m| m["aid"] == aid))
                })
            })
}

fn guild(db: &PersistentDb, aid: u64) -> Result<(String, String)> {
    let ch = super::allowed_actor(db, aid)?;
    let id = ch["guild"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Bạn chưa tham gia tông môn."))?;
    let guild = db
        .guilds
        .iter()
        .find(|g| {
            g["id"] == id
                && g["members"]
                    .as_array()
                    .is_some_and(|m| m.iter().any(|m| m["aid"] == aid))
        })
        .ok_or_else(|| anyhow!("Thông tin thành viên tông môn không hợp lệ."))?;
    Ok((
        id.to_owned(),
        guild["name"].as_str().unwrap_or(id).to_string(),
    ))
}

fn bank(state: &AppState, db: &PersistentDb) -> Result<Vec<Value>> {
    if let Some(configured) = db.liveops_state.get(CONFIG).and_then(|v| v.get("bank")) {
        let configured = configured
            .as_array()
            .filter(|v| (5..=200).contains(&v.len()))
            .ok_or_else(|| anyhow!("Ngân hàng câu hỏi local cần từ 5–200 câu."))?;
        let mut seen = HashSet::new();
        for q in configured {
            let text = q["text"]
                .as_str()
                .filter(|s| !s.trim().is_empty() && s.chars().count() <= 200)
                .ok_or_else(|| anyhow!("Câu hỏi local không hợp lệ."))?;
            ensure!(seen.insert(text), "Câu hỏi local bị lặp.");
            let choices = q["refs"]
                .as_array()
                .filter(|s| s.len() == 4)
                .ok_or_else(|| anyhow!("Mỗi câu hỏi cần 4 lựa chọn."))?;
            let mut unique = HashSet::new();
            for choice in choices {
                let choice = choice
                    .as_str()
                    .filter(|s| !s.trim().is_empty() && s.chars().count() <= 100)
                    .ok_or_else(|| anyhow!("Lựa chọn câu hỏi không hợp lệ."))?;
                ensure!(unique.insert(choice), "Lựa chọn câu hỏi bị lặp.");
            }
            ensure!(
                q["answer"].as_u64().is_some_and(|n| n < 4),
                "Đáp án cấu hình không hợp lệ."
            );
        }
        return Ok(configured.clone());
    }
    let mut questions = Vec::new();
    let realms: Vec<_> = state
        .realms_catalog
        .iter()
        .filter_map(|r| r["name"].as_str())
        .collect();
    for pair in realms.windows(2) {
        let mut choices = vec![pair[1].to_string()];
        for name in &realms {
            if *name != pair[1] && !choices.iter().any(|c| c == name) {
                choices.push(name.to_string());
            }
            if choices.len() == 4 {
                break;
            }
        }
        if choices.len() == 4 {
            questions.push(json!({"text":format!("Tu tới đỉnh {}, cảnh giới kế tiếp là gì?",pair[0]),"refs":choices,"answer":0}));
        }
    }
    let element_names = [
        ("kim", "Kim"),
        ("moc", "Mộc"),
        ("thuy", "Thủy"),
        ("hoa", "Hỏa"),
        ("tho", "Thổ"),
    ];
    let mut sects: Vec<_> = state.sects_catalog.iter().collect();
    sects.sort_by_key(|(id, _)| id.to_string());
    for (_, sect) in sects {
        let Some(element) = sect["element"].as_str() else {
            continue;
        };
        let Some((_, answer)) = element_names.iter().find(|(id, _)| *id == element) else {
            continue;
        };
        let name = sect["name"].as_str().unwrap_or("");
        if name.is_empty() {
            continue;
        }
        let mut choices = vec![*answer];
        choices.extend(
            element_names
                .iter()
                .filter(|(id, _)| *id != element)
                .take(3)
                .map(|(_, name)| *name),
        );
        questions.push(
            json!({"text":format!("{name} tu theo hệ ngũ hành nào?"),"refs":choices,"answer":0}),
        );
    }
    ensure!(
        questions.len() >= QUESTIONS,
        "Chưa đủ dữ liệu để lập câu hỏi Đạo Hỏa."
    );
    Ok(questions)
}

fn activity_tuvi(level: i64, minutes: f64) -> i64 {
    let level = level.clamp(0, 200) as f64;
    let points = [(0., 30.), (18., 43.), (27., 48.), (36., 62.), (45., 60.)];
    let mut rate = points[points.len() - 1].1;
    for pair in points.windows(2) {
        if level <= pair[1].0 {
            let ((x, a), (y, b)) = (pair[0], pair[1]);
            rate = a + (b - a) * (level - x).max(0.) / (y - x);
            break;
        }
    }
    (minutes * rate / 15. * (300. + 9. * level))
        .round()
        .clamp(0., 1_000_000_000.) as i64
}

fn reward_rules(db: &PersistentDb, level: i64) -> Value {
    let c = db.liveops_state.get(CONFIG).cloned().unwrap_or(Value::Null);
    let amount = |field: &str, default: i64| {
        c["rewards"][field]
            .as_i64()
            .unwrap_or(default)
            .clamp(0, 1_000_000_000)
    };
    json!({"per":amount("perTuVi",activity_tuvi(level,20.)),"all":amount("perfectTuVi",activity_tuvi(level,100.)),
        "top":[amount("rank1TuVi",activity_tuvi(level,100.)),amount("rank2TuVi",activity_tuvi(level,60.)),amount("rank3TuVi",activity_tuvi(level,40.))],
        "contrib":amount("perContribution",10).min(1000)})
}

fn ensure_round(state: &AppState, db: &mut PersistentDb, start: i64) -> Result<()> {
    let k = key(start);
    if db.liveops_state.contains_key(&k) {
        return Ok(());
    }
    let mut questions = bank(state, db)?;
    let mut rng = rand::thread_rng();
    questions.shuffle(&mut rng);
    questions.truncate(QUESTIONS);
    for q in &mut questions {
        let answer = q["answer"].as_u64().unwrap() as usize;
        let correct = q["refs"][answer].clone();
        let refs = q["refs"].as_array_mut().unwrap();
        refs.shuffle(&mut rng);
        let index = refs.iter().position(|v| v == &correct).unwrap();
        q["answer"] = json!(index);
    }
    db.liveops_state.insert(k,json!({"start":start,"end":start+DURATION,"questions":questions,"participants":{},"guilds":{},"settled":false,"rules":"catalog-local-v1"}));
    Ok(())
}

fn enroll(state: &AppState, db: &mut PersistentDb, aid: u64, start: i64, now: i64) -> Result<()> {
    let (gid, gname) = guild(db, aid)?;
    let ch = &db.characters[&aid];
    let name = ch["name"]
        .as_str()
        .ok_or_else(|| anyhow!("Tên nhân vật không hợp lệ."))?
        .to_string();
    let rules = reward_rules(db, crate::systems::inventory_smith::character_level(ch));
    ensure_round(state, db, start)?;
    let round = db.liveops_state.get_mut(&key(start)).unwrap();
    let id = aid.to_string();
    if let Some(saved) = round["participants"].get(&id) {
        ensure!(
            saved["gid"] == gid,
            "Bạn đã tham gia Đạo Hỏa cùng tông môn khác hôm nay."
        );
    } else {
        round["participants"][&id] = json!({"aid":aid,"name":name,"gid":gid,"guild":gname,"joined":now,"answers":{},"reward":rules,"gained":0,"lastRingAt":now});
    }
    if round["guilds"].get(&gid).is_none() {
        round["guilds"][&gid] = json!({"stokers":[],"bonus":0});
    }
    Ok(())
}

fn score(p: &Value) -> (i64, i64) {
    p["answers"]
        .as_object()
        .into_iter()
        .flat_map(|m| m.values())
        .fold((0i64, 0i64), |(n, ms), a| {
            if a["correct"] == true {
                (
                    n + 1,
                    ms.saturating_add(a["ms"].as_i64().unwrap_or(WINDOW).clamp(0, WINDOW)),
                )
            } else {
                (n, ms)
            }
        })
}

fn board(round: &Value, now: i64) -> Vec<Value> {
    let start = round["start"].as_i64().unwrap_or(0);
    let mut rows: Vec<_> = round["participants"]
        .as_object()
        .into_iter()
        .flat_map(|m| m.values())
        .map(|p| {
            let mut public = p.clone();
            if let Some(answers) = public["answers"].as_object_mut() {
                answers.retain(|i, _| {
                    i.parse::<usize>()
                        .is_ok_and(|i| now >= question_at(start, i) + WINDOW)
                });
            }
            let (correct, ms) = score(&public);
            json!({"aid":p["aid"],"name":p["name"],"guild":p["guild"],"correct":correct,"ms":ms})
        })
        .filter(|r| r["correct"].as_i64().unwrap_or(0) > 0)
        .collect();
    rows.sort_by(|a, b| {
        b["correct"]
            .as_i64()
            .cmp(&a["correct"].as_i64())
            .then_with(|| a["ms"].as_i64().cmp(&b["ms"].as_i64()))
            .then_with(|| a["aid"].as_u64().cmp(&b["aid"].as_u64()))
    });
    rows.truncate(100);
    rows
}

fn visible_correct(round: &Value, p: &Value, now: i64) -> i64 {
    let start = round["start"].as_i64().unwrap_or(0);
    p["answers"]
        .as_object()
        .into_iter()
        .flat_map(|m| m.iter())
        .filter(|(i, a)| {
            a["correct"] == true
                && i.parse::<usize>()
                    .is_ok_and(|i| now >= question_at(start, i) + WINDOW)
        })
        .count() as i64
}

fn quiz_view(round: &Value, aid: u64, now: i64) -> Value {
    let start = round["start"].as_i64().unwrap_or(0);
    let Some(i) = active_index(start, now) else {
        return Value::Null;
    };
    let q = &round["questions"][i];
    let p = &round["participants"][aid.to_string()];
    let end = question_at(start, i) + WINDOW;
    let mut out = json!({"idx":i,"of":QUESTIONS,"text":q["text"],"refs":q["refs"],"endsAt":end,"correct":visible_correct(round,p,now),"board":board(round,now)});
    if let Some(pick) = p["answers"][i.to_string()].get("pick") {
        out["picked"] = pick.clone();
    }
    if now >= end {
        out["answer"] = q["answer"].clone();
    }
    out
}

fn info(db: &PersistentDb, aid: u64, now: i64) -> Value {
    let today = start_for(now);
    let start = if now >= today + DURATION {
        today + DAY
    } else {
        today
    };
    let round = db.liveops_state.get(&key(today));
    let ch = db.characters.get(&aid).unwrap_or(&Value::Null);
    let gid = ch["guild"].as_str().unwrap_or("");
    let p = round.map(|r| &r["participants"][aid.to_string()]);
    let fire = round.map(|r| &r["guilds"][gid]);
    let stoked = fire
        .and_then(|f| f["stokers"].as_array())
        .is_some_and(|s| s.contains(&json!(aid)));
    let near = ch["map"] == COURT
        && ch["x"]
            .as_f64()
            .zip(ch["y"].as_f64())
            .is_some_and(|(x, y)| {
                x.is_finite()
                    && y.is_finite()
                    && (x - 24.).powi(2) + (y - 18.).powi(2) <= RING_RADIUS.powi(2)
            });
    json!({"phase":if now>=today && now<today+DURATION {"live"}else if now>=start-300_000 && now<start {"announce"}else{"idle"},
        "startsAt":start,"endsAt":start+DURATION,"stoked":stoked,"bonus":fire.map(|f|f["bonus"].clone()).unwrap_or(json!(0)),
        "stokers":fire.and_then(|f|f["stokers"].as_array()).map_or(0,Vec::len),"cost":STOKE_COST,
        "gained":p.map(|p|p["gained"].clone()).unwrap_or(json!(0)),"correct":p.zip(round).map_or(0,|(p,r)|visible_correct(r,p,now)),
        "near":near,"tcTake":p.map_or(0,|p|p["tcTake"].as_i64().unwrap_or(0)),
        "tcGive":p.map_or(0,|p|p["tcGive"].as_i64().unwrap_or(0))})
}

/// Status badges use the same living, current, physical court presence as XP.
/// Saved character coordinates can lag a movement packet and are not authority.
fn attach_live_status(
    state: &AppState,
    db: &PersistentDb,
    aid: u64,
    now: i64,
    players: &HashMap<u64, super::OnlineActor>,
    out: &mut Value,
) {
    out["near"] = json!(false);
    out["tcUp"] = json!(false);
    out["tcDown"] = json!(false);
    let Ok((gid, _)) = guild(db, aid) else {
        return;
    };
    let round = db.liveops_state.get(&key(start_for(now)));
    let valid = |id: u64, p: &super::OnlineActor| {
        p.alive
            && p.map == COURT
            && p.instance == gid
            && p.x.is_finite()
            && p.y.is_finite()
            && (p.x - 24.).powi(2) + (p.y - 18.).powi(2) <= RING_RADIUS.powi(2)
            && super::session_current(state, id, &p.sid).is_ok()
            && guild(db, id).is_ok_and(|(other, _)| other == gid)
            && db
                .characters
                .get(&id)
                .is_some_and(|ch| ch["map"] == COURT && ch["instance"] == gid)
            && round
                .and_then(|r| r["participants"].get(id.to_string()))
                .is_none_or(|p| p["gid"] == gid)
    };
    let Some(actor) = players.get(&aid).filter(|p| valid(aid, p)) else {
        return;
    };
    out["near"] = json!(true);
    let start = start_for(now);
    if now < start || now >= start + DURATION {
        return;
    }
    let level = crate::systems::inventory_smith::character_level(&db.characters[&aid]);
    let device = state
        .session_devices
        .get(&actor.sid)
        .map(|s| s.value().clone());
    let mut up = false;
    let mut down = false;
    for (&id, other) in players {
        if id == aid || !valid(id, other) {
            continue;
        }
        if device.as_ref().is_some_and(|mid| {
            !mid.is_empty()
                && state
                    .session_devices
                    .get(&other.sid)
                    .is_some_and(|s| s.value() == mid)
        }) {
            continue;
        }
        let other_level = crate::systems::inventory_smith::character_level(&db.characters[&id]);
        up |= other_level - level >= 4;
        down |= level - other_level >= 4
            && round.map_or(0, |r| {
                r["participants"][id.to_string()]["tcTake"]
                    .as_i64()
                    .unwrap_or(0)
            }) < 2;
    }
    out["tcUp"] = json!(up);
    out["tcDown"] = json!(down);
}

fn answer(db: &mut PersistentDb, aid: u64, data: &Value, start: i64, now: i64) -> Result<()> {
    let i = data["i"]
        .as_u64()
        .filter(|n| *n < QUESTIONS as u64)
        .ok_or_else(|| anyhow!("Số thứ tự câu hỏi không hợp lệ."))? as usize;
    let pick = data["pick"]
        .as_u64()
        .filter(|n| *n < 4)
        .ok_or_else(|| anyhow!("Lựa chọn trả lời không hợp lệ."))?;
    let current = active_index(start, now).ok_or_else(|| anyhow!("Đố vui chưa bắt đầu."))?;
    ensure!(i == current, "Câu hỏi đã thay đổi.");
    let begins = question_at(start, i);
    ensure!(
        now >= begins && now < begins + WINDOW,
        "Đã hết giờ trả lời câu hỏi."
    );
    let (gid, _) = guild(db, aid)?;
    let ch = &db.characters[&aid];
    ensure!(
        ch["map"] == COURT && ch["instance"] == gid,
        "Hãy trở lại sân tông môn để trả lời."
    );
    let round = db
        .liveops_state
        .get_mut(&key(start))
        .ok_or_else(|| anyhow!("Bạn chưa tham gia Đạo Hỏa."))?;
    ensure!(round["settled"] != true, "Đạo Hỏa đã kết thúc.");
    let correct = round["questions"][i]["answer"].as_u64() == Some(pick);
    let p = &mut round["participants"][aid.to_string()];
    ensure!(
        p.is_object() && p["gid"] == gid,
        "Bạn chưa tham gia Đạo Hỏa với tông môn này."
    );
    let index = i.to_string();
    if let Some(saved) = p["answers"].get(&index) {
        ensure!(saved["pick"] == pick, "Câu hỏi này đã có câu trả lời.");
        return Ok(());
    }
    p["answers"][index] =
        json!({"pick":pick,"correct":correct,"at":now,"ms":(now-begins).clamp(0,WINDOW)});
    Ok(())
}

/// Settle old rounds even if everyone logged out or the server restarted.
/// A pending experience mail and guild contribution share the round's commit.
/// Deleting/claiming a mail cannot recreate it: settlement lives in the round.
fn settle(db: &mut PersistentDb, now: i64) -> Result<Vec<u64>> {
    let pending: Vec<_> = db
        .liveops_state
        .iter()
        .filter(|(k, r)| {
            k.starts_with(PREFIX)
                && r["settled"] != true
                && r["end"].as_i64().is_some_and(|end| now >= end)
        })
        .map(|(k, r)| (k.clone(), r.clone()))
        .collect();
    let mut changed = HashSet::new();
    for (k, round) in pending {
        let ranks = board(&round, now);
        for p in round["participants"]
            .as_object()
            .into_iter()
            .flat_map(|m| m.values())
        {
            let aid = p["aid"]
                .as_u64()
                .ok_or_else(|| anyhow!("Dữ liệu tham gia Đạo Hỏa không hợp lệ."))?;
            let (correct, _) = score(p);
            let rank = ranks.iter().position(|r| r["aid"] == aid);
            let rules = &p["reward"];
            let perfect = correct == QUESTIONS as i64;
            let top = rank
                .filter(|r| *r < 3)
                .filter(|_| correct > 0)
                .and_then(|r| rules["top"][r].as_i64())
                .unwrap_or(0);
            let gain = rules["per"]
                .as_i64()
                .unwrap_or(0)
                .checked_mul(correct)
                .and_then(|n| {
                    n.checked_add(if perfect {
                        rules["all"].as_i64().unwrap_or(0)
                    } else {
                        0
                    })
                })
                .and_then(|n| n.checked_add(top))
                .filter(|n| *n >= 0)
                .ok_or_else(|| anyhow!("Thưởng Đạo Hỏa quá lớn."))?;
            let contrib = rules["contrib"]
                .as_i64()
                .unwrap_or(0)
                .checked_mul(correct + if perfect { 5 } else { 0 })
                .filter(|n| *n >= 0)
                .ok_or_else(|| anyhow!("Cống hiến Đạo Hỏa không hợp lệ."))?;
            let Some(ch) = db.characters.get_mut(&aid) else {
                continue;
            };
            if !ch["mail"].is_array() {
                ch["mail"] = json!([]);
            }
            let id = format!("daoHoa:{}:{aid}", round["start"].as_i64().unwrap());
            ch["mail"].as_array_mut().unwrap().push(json!({"id":id,"from":"Đạo Hỏa","subject":"Kết quả đố vui Đạo Hỏa",
                "body":format!("Đúng {correct}/5 câu. Nhận {gain} tu vi trong thư; {contrib} cống hiến được cộng nếu bạn còn trong tông môn tham gia."),
                "at":now,"expires":now+30*DAY,"tuVi":gain,"claimed":false,"read":false,"daoHoa":{"correct":correct,"tuVi":gain,"contribution":contrib,"rank":rank.map(|r|r+1)}}));
            if ch["guild"] == p["gid"] {
                if let Some(member) = db
                    .guilds
                    .iter_mut()
                    .find(|g| g["id"] == p["gid"])
                    .and_then(|g| g["members"].as_array_mut())
                    .and_then(|members| members.iter_mut().find(|m| m["aid"] == aid))
                {
                    for field in ["contribution", "total"] {
                        member[field] = json!(member[field]
                            .as_i64()
                            .unwrap_or(0)
                            .checked_add(contrib)
                            .ok_or_else(|| anyhow!("Cống hiến đã đầy."))?);
                    }
                }
            }
            changed.insert(aid);
        }
        db.liveops_state.get_mut(&k).unwrap()["settled"] = json!(true);
        db.liveops_state.get_mut(&k).unwrap()["settledAt"] = json!(now);
    }
    db.liveops_state.retain(|k, r| {
        !k.starts_with(PREFIX)
            || r["settled"] != true
            || r["end"].as_i64().is_none_or(|end| now - end <= 30 * DAY)
    });
    Ok(changed.into_iter().collect())
}

struct Outcome {
    info: Value,
    quiz: Value,
    me: Option<Value>,
    travel: bool,
    changed: Vec<(u64, Value)>,
}

fn perform(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<Outcome> {
    let changed = settle(db, now)?;
    let start = start_for(now);
    let mut travel = false;
    if msg != "daoHoaInfo" {
        let (gid, _) = guild(db, aid)?;
        if msg == "daoHoaJoin" {
            // The UI uses Join to travel to the court, including while idle.
            ensure!(
                state.maps.contains_key(COURT),
                "Sân tông môn chưa được cấu hình."
            );
            let ch = db.characters.get_mut(&aid).unwrap();
            ensure!(
                !ch["arena"]["_battle"].is_object(),
                "Hãy hoàn tất trận đấu hiện tại."
            );
            ensure!(!ch["svTrade"].is_object(), "Hãy kết thúc giao dịch trước.");
            ensure!(
                ch["svActivity"]["settled"] != false,
                "Hãy hoàn thành hoạt động hiện tại trước."
            );
            ch["map"] = json!(COURT);
            ch["instance"] = json!(gid);
            ch["x"] = json!(24.0);
            ch["y"] = json!(18.0);
            crate::systems::soul::cancel_character_channel(ch);
            travel = true;
            if now >= start && now < start + DURATION {
                enroll(state, db, aid, start, now)?;
            }
        } else {
            ensure!(
                now >= start && now < start + DURATION,
                "Đạo Hỏa chưa mở hoặc đã kết thúc."
            );
            let ch = &db.characters[&aid];
            ensure!(
                ch["map"] == COURT && ch["instance"] == gid,
                "Hãy trở lại sân tông môn."
            );
            if msg == "quizAnswer" {
                answer(db, aid, data, start, now)?;
            }
            if msg == "daoHoaStoke" {
                enroll(state, db, aid, start, now)?;
                let round = db.liveops_state.get_mut(&key(start)).unwrap();
                let fire = &mut round["guilds"][&gid];
                let stokers = fire["stokers"].as_array().unwrap();
                if !stokers.contains(&json!(aid)) {
                    ensure!(stokers.len() < 20, "Đạo Hỏa đã đạt mức thưởng tối đa.");
                    let ch = db.characters.get_mut(&aid).unwrap();
                    let pay = if ch["wallet"]["khoa"].as_i64().unwrap_or(0) >= STOKE_COST {
                        "khoa"
                    } else {
                        "ngoc"
                    };
                    let balance = ch["wallet"][pay]
                        .as_i64()
                        .filter(|n| *n >= STOKE_COST)
                        .ok_or_else(|| anyhow!("Không đủ 30 Tiên Ngọc hoặc Ngọc khóa."))?;
                    ch["wallet"][pay] = json!(balance - STOKE_COST);
                    if pay == "ngoc" {
                        crate::systems::liveops::record_spend(state, ch, STOKE_COST, now);
                    }
                    let stokers = fire["stokers"].as_array_mut().unwrap();
                    stokers.push(json!(aid));
                    fire["bonus"] = json!(stokers.len() as f64 * 0.05);
                }
            }
        }
    } else if guild(db, aid).is_ok()
        && db.characters[&aid]["map"] == COURT
        && now >= start
        && now < start + DURATION
    {
        enroll(state, db, aid, start, now)?;
    }
    let q = db
        .liveops_state
        .get(&key(start))
        .map(|r| quiz_view(r, aid, now))
        .unwrap_or(Value::Null);
    Ok(Outcome {
        info: info(db, aid, now),
        quiz: q,
        me: None,
        travel,
        changed: changed.into_iter().map(|id| (id, Value::Null)).collect(),
    })
}

fn finalize(db: &PersistentDb, aid: u64, out: &mut Outcome) {
    out.me = db.characters.get(&aid).cloned();
    for (id, ch) in &mut out.changed {
        *ch = db.characters.get(id).cloned().unwrap_or(Value::Null);
    }
}

fn free_to_join(ch: &Value) -> bool {
    let no_trial = match &ch["trial"] {
        Value::Null | Value::Bool(false) => true,
        Value::Number(n) => n.as_f64() == Some(0.),
        Value::String(s) => s.is_empty(),
        _ => false,
    };
    no_trial
        && ch["_sectTrial"].is_null()
        && ch["hp"].as_f64().is_none_or(|hp| hp > 0.)
        && !matches!(
            ch["action"].as_str(),
            Some("dead" | "breakthrough" | "tribulation")
        )
}

fn publish(tx: &mpsc::UnboundedSender<String>, out: Outcome) {
    send_room_msg(tx, "daoHoa", out.info);
    send_room_msg(tx, "quiz", out.quiz);
    if let Some(ch) = out.me {
        if out.travel {
            send_room_msg(
                tx,
                "travel",
                json!({"map":ch["map"],"instance":ch["instance"],"line":1}),
            );
        }
        send_room_msg(tx, "wallet", ch["wallet"].clone());
        if !out.changed.is_empty() {
            publish_mail(tx, &ch);
        }
        send_room_msg(tx, "me", ch);
    }
}

fn publish_mail(tx: &mpsc::UnboundedSender<String>, ch: &Value) {
    let list = ch["mail"].as_array().cloned().unwrap_or_default();
    let unread = list.iter().filter(|m| m["read"] != true).count();
    send_room_msg(tx, "mail", json!({"unread":unread,"list":list}));
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    handle_at(
        state,
        aid,
        tx,
        msg,
        data,
        chrono::Utc::now().timestamp_millis(),
    )
    .await
}

async fn handle_at(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
    now: i64,
) -> bool {
    if !matches!(
        msg,
        "daoHoaInfo" | "daoHoaJoin" | "daoHoaStoke" | "quizAnswer"
    ) {
        return false;
    }
    let players = super::online(state).await;
    let sid = match super::require_session(state, aid, tx, &players) {
        Ok(s) => s,
        Err(e) => {
            reject_action(tx, &e.to_string());
            return true;
        }
    };
    if matches!(msg, "quizAnswer" | "daoHoaStoke")
        && players.get(&aid).is_none_or(|p| p.map != COURT)
    {
        reject_action(tx, "Hãy trở lại sân tông môn.");
        return true;
    }
    if msg == "daoHoaJoin"
        && players
            .get(&aid)
            .is_some_and(|p| p.last_attack_at > 0 && now.saturating_sub(p.last_attack_at) < 6_000)
    {
        reject_action(tx, "Hãy rời giao tranh trước khi trở lại sân tông môn.");
        return true;
    }
    // Join is a public `free` action. Freeze the actual source room through
    // the durable travel commit so a concurrent breakthrough/trial cannot be
    // escaped between the snapshot check and its saved location change.
    let join_room = (msg == "daoHoaJoin")
        .then(|| players.get(&aid).map(|p| p.room.clone()))
        .flatten();
    let join_guard = match join_room.as_ref() {
        Some(room) => Some(room.read().await),
        None => None,
    };
    let result = state
        .mutate_persisted_finalized(
            |db| {
                super::session_current(state, aid, &sid)?;
                let ch = super::allowed_actor(db, aid)?;
                if msg == "daoHoaJoin" {
                    let room = join_guard
                        .as_ref()
                        .ok_or_else(|| anyhow!("Phiên chơi đã thay đổi."))?;
                    let live = room
                        .players
                        .get(&sid)
                        .filter(|p| {
                            p.account_id == aid
                                && p.session_id == sid
                                && p.tx.same_channel(tx)
                                && !p.tx.is_closed()
                        })
                        .ok_or_else(|| anyhow!("Phiên chơi đã thay đổi."))?;
                    ensure!(
                        live.hp > 0
                            && live.dead_at == 0
                            && !matches!(
                                live.action.as_str(),
                                "dead" | "breakthrough" | "tribulation"
                            )
                            && (live.last_attack_at <= 0
                                || now.saturating_sub(live.last_attack_at) >= 6_000)
                            && free_to_join(ch)
                            && crate::ws::character_matches_room(ch, room),
                        "Đang bận hoặc tử trận, chưa thể trở lại sân tông môn."
                    );
                }
                if matches!(msg, "quizAnswer" | "daoHoaStoke") {
                    let (gid, _) = guild(db, aid)?;
                    ensure!(
                        players.get(&aid).is_some_and(|p| p.instance == gid),
                        "Phiên sân tông môn đã thay đổi."
                    );
                }
                perform(state, db, aid, msg, data, now)
            },
            |db, out| {
                finalize(db, aid, out);
                attach_live_status(state, db, aid, now, &players, &mut out.info);
            },
        )
        .await;
    drop(join_guard);
    match result {
        Ok(out) => {
            for (id, ch) in &out.changed {
                if *id == aid {
                    continue;
                }
                if let Some(p) = players
                    .get(id)
                    .filter(|p| super::session_current(state, *id, &p.sid).is_ok())
                {
                    publish_mail(&p.tx, ch);
                    send_room_msg(&p.tx, "me", ch.clone());
                }
            }
            if super::session_current(state, aid, &sid).is_ok() {
                publish(tx, out);
            }
        }
        Err(e) => reject_action(tx, &e.to_string()),
    }
    true
}

fn ring(
    state: &AppState,
    db: &mut PersistentDb,
    aid: u64,
    sid: &str,
    x: f64,
    y: f64,
    alive: bool,
    start: i64,
    now: i64,
    wine: i64,
) -> Result<bool> {
    let (gid, _) = guild(db, aid)?;
    let k = key(start);
    let round = db
        .liveops_state
        .get_mut(&k)
        .ok_or_else(|| anyhow!("Đạo Hỏa chưa được tạo."))?;
    let bonus = round["guilds"][&gid]["bonus"]
        .as_f64()
        .unwrap_or(0.)
        .clamp(0., 1.);
    let p = &mut round["participants"][aid.to_string()];
    ensure!(
        p.is_object() && p["gid"] == gid,
        "Thông tin tham gia Đạo Hỏa đã thay đổi."
    );
    let near = alive
        && x.is_finite()
        && y.is_finite()
        && (x - 24.).powi(2) + (y - 18.).powi(2) <= RING_RADIUS.powi(2);
    let last = p["lastRingAt"].as_i64().unwrap_or(now);
    let same_session = p["ringSession"].as_str() == Some(sid);
    if same_session && now.saturating_sub(last) < RING_TICK {
        return Ok(false);
    }
    p["lastRingAt"] = json!(now);
    p["ringSession"] = json!(sid);
    if !near || !same_session {
        return Ok(false);
    }
    let ch = db.characters.get_mut(&aid).unwrap();
    let gain = (activity_tuvi(
        crate::systems::inventory_smith::character_level(ch),
        4. * RING_TICK as f64 / 60_000.,
    ) as f64
        * (1. + bonus + wine.clamp(0, 25) as f64 / 100.))
        .round() as i64;
    ensure!(gain >= 0, "Thưởng Đạo Hỏa không hợp lệ.");
    ch["tuVi"] = json!(ch["tuVi"]
        .as_i64()
        .unwrap_or(0)
        .max(0)
        .checked_add(gain)
        .ok_or_else(|| anyhow!("Tu vi đã đầy."))?);
    crate::ws::check_auto_layer_up(state, ch);
    state.recalculate_character_stats(ch);
    p["gained"] = json!(p["gained"]
        .as_i64()
        .unwrap_or(0)
        .checked_add(gain)
        .ok_or_else(|| anyhow!("Thưởng Đạo Hỏa đã đầy."))?);
    Ok(gain > 0)
}

/// Public Ao/ko rules: every two minutes pair a receiver with a member at
/// least four levels above. A member participates in one pair per pulse;
/// receivers earn twice, givers earn three times but may still help afterward.
fn transmission(
    state: &AppState,
    db: &mut PersistentDb,
    gid: &str,
    ids: &[u64],
    devices: &HashMap<u64, String>,
    start: i64,
    now: i64,
) -> Result<Vec<u64>> {
    let bucket = (now - start) / GAP;
    let k = key(start);
    let round = db
        .liveops_state
        .get_mut(&k)
        .ok_or_else(|| anyhow!("Đạo Hỏa chưa được tạo."))?;
    let saved = round["guilds"][gid]["tcAt"].as_i64().unwrap_or(0);
    if bucket <= saved {
        return Ok(Vec::new());
    }
    round["guilds"][gid]["tcAt"] = json!(bucket);
    let mut candidates = ids
        .iter()
        .filter_map(|&aid| {
            let p = &round["participants"][aid.to_string()];
            let ch = db.characters.get(&aid)?;
            (p["gid"] == gid && ch["guild"] == gid).then(|| {
                (
                    aid,
                    crate::systems::inventory_smith::character_level(ch),
                    p["tcTake"].as_i64().unwrap_or(0),
                )
            })
        })
        .collect::<Vec<_>>();
    candidates.sort_by_key(|&(id, level, take)| (take, level, id));
    let mut higher = candidates.clone();
    higher.sort_by_key(|&(id, level, _)| (level, id));
    let mut used = HashSet::new();
    let mut pairs = Vec::new();
    for &(receiver, level, take) in &candidates {
        if take >= 2 || used.contains(&receiver) {
            continue;
        }
        if let Some(&(giver, _, _)) = higher.iter().find(|&&(id, other, _)| {
            !used.contains(&id)
                && other - level >= 4
                && !devices
                    .get(&id)
                    .is_some_and(|mid| !mid.is_empty() && devices.get(&receiver) == Some(mid))
        }) {
            used.insert(receiver);
            used.insert(giver);
            pairs.push((giver, receiver));
        }
    }
    let mut changed = Vec::new();
    for (giver, receiver) in pairs {
        for (aid, field, cap, minutes) in [(receiver, "tcTake", 2, 25.), (giver, "tcGive", 3, 6.)] {
            let p = &mut round["participants"][aid.to_string()];
            let count = p[field].as_i64().unwrap_or(0);
            if count >= cap {
                continue;
            }
            let ch = db.characters.get_mut(&aid).unwrap();
            let gain = activity_tuvi(
                crate::systems::inventory_smith::character_level(ch),
                minutes,
            );
            ch["tuVi"] = json!(ch["tuVi"]
                .as_i64()
                .unwrap_or(0)
                .max(0)
                .checked_add(gain)
                .ok_or_else(|| anyhow!("Tu vi đã đầy."))?);
            crate::ws::check_auto_layer_up(state, ch);
            state.recalculate_character_stats(ch);
            p[field] = json!(count + 1);
            p["gained"] = json!(p["gained"]
                .as_i64()
                .unwrap_or(0)
                .checked_add(gain)
                .ok_or_else(|| anyhow!("Thưởng Đạo Hỏa đã đầy."))?);
            changed.push(aid);
        }
    }
    Ok(changed)
}

/// Called on the normal room tick. Readiness checks avoid database writes when
/// no enrollment/reveal/end boundary changed; packets use a room-local marker.
pub(super) async fn tick(state: &Arc<AppState>, room_arc: &Arc<RwLock<MapRoom>>, now: i64) {
    let (room_id, map, instance, players, prior, actors, wine_tokens) = {
        let room = room_arc.read().await;
        let players = room
            .players
            .iter()
            .filter(|(sid, p)| {
                !p.tx.is_closed()
                    && state
                        .active_sessions
                        .get(&p.account_id)
                        .is_some_and(|s| s.value() == *sid)
            })
            .map(|(sid, p)| {
                (
                    p.account_id,
                    sid.clone(),
                    p.tx.clone(),
                    p.x,
                    p.y,
                    p.hp > 0 && p.dead_at == 0,
                )
            })
            .collect::<Vec<_>>();
        let actors = players
            .iter()
            .filter_map(|(id, sid, _, _, _, _)| {
                room.players
                    .get(sid)
                    .map(|p| (*id, super::snapshot_actor(room_arc, &room, sid, p)))
            })
            .collect::<HashMap<_, _>>();
        let wine_tokens = players
            .iter()
            .filter_map(|(id, sid, _, _, _, _)| {
                room.players.get(sid).map(|p| (*id, p.auth_token.clone()))
            })
            .collect::<HashMap<_, _>>();
        let instance = room
            .room_id
            .strip_prefix(&format!("room_{}_", room.map_id))
            .and_then(|suffix| suffix.rsplit_once('_'))
            .map(|(instance, _)| instance)
            .unwrap_or("")
            .to_string();
        (
            room.room_id.clone(),
            room.map_id.clone(),
            instance,
            players,
            room.zones.get("quiz:view").cloned(),
            actors,
            wine_tokens,
        )
    };
    if players.is_empty() {
        return;
    }
    // The public join supplies an optional advisory machine key. Compare only
    // keys attached to these actual sessions; never treat it as authentication.
    let devices = players
        .iter()
        .filter_map(|(id, sid, _, _, _, _)| {
            state
                .session_devices
                .get(sid)
                .map(|mid| (*id, mid.value().clone()))
        })
        .collect::<HashMap<_, _>>();
    let start = start_for(now);
    let phase = if now < start {
        0
    } else if now >= start + DURATION {
        3
    } else {
        1
    };
    let index = active_index(start, now);
    let reveal = index.is_some_and(|i| now >= question_at(start, i) + WINDOW);
    let signature = json!({"start":start,"phase":phase,"index":index,"reveal":reveal,"ring":if phase==1{now/RING_TICK}else{0},"members":players.iter().map(|p|(&p.0,&p.1)).collect::<Vec<_>>()});
    let db = state.db.read().await;
    let pending = db.liveops_state.iter().any(|(k, r)| {
        k.starts_with(PREFIX)
            && r["settled"] != true
            && r["end"].as_i64().is_some_and(|end| now >= end)
    });
    let live = now >= start && now < start + DURATION;
    let valid_presence = |db: &PersistentDb, id: u64| {
        guild(db, id).is_ok_and(|(gid, _)| gid == instance)
            && db
                .characters
                .get(&id)
                .is_some_and(|ch| ch["map"] == COURT && ch["instance"] == instance)
            && db
                .liveops_state
                .get(&key(start))
                .and_then(|r| r["participants"].get(id.to_string()))
                .is_none_or(|p| p["gid"] == instance)
    };
    let enroll_due = map == COURT
        && live
        && players.iter().any(|(id, _, _, _, _, _)| {
            valid_presence(&db, *id)
                && db
                    .liveops_state
                    .get(&key(start))
                    .is_none_or(|r| r["participants"].get(id.to_string()).is_none())
        });
    drop(db);
    if !pending && !enroll_due && (map != COURT || prior.as_ref() == Some(&signature)) {
        return;
    }
    let recipients = if pending {
        super::online(state).await
    } else {
        Default::default()
    };
    let result = state
        .mutate_persisted_finalized(
            |db| {
                let mut changed = settle(db, now)?;
                if map == COURT && live {
                    let wine_live: Vec<_> = players
                        .iter()
                        .filter(|(id, sid, _, _, _, _)| {
                            super::session_current(state, *id, sid).is_ok()
                                && valid_presence(db, *id)
                                && wine_tokens.get(id).is_some_and(|token| {
                                    !token.is_empty()
                                        && db.accounts.values().any(|account| {
                                            account.id == *id
                                                && !account.banned
                                                && account.token == *token
                                        })
                                })
                        })
                        .map(|(id, _, _, _, _, _)| *id)
                        .collect();
                    for (id, sid, _, x, y, alive) in &players {
                        if super::session_current(state, *id, sid).is_ok()
                            && valid_presence(db, *id)
                        {
                            enroll(state, db, *id, start, now)?;
                            let wine = crate::systems::consumables::party_wine_pct(
                                db, *id, &wine_live, now,
                            );
                            if ring(state, db, *id, sid, *x, *y, *alive, start, now, wine)? {
                                changed.push(*id);
                            }
                        }
                    }
                    let ids = players
                        .iter()
                        .filter(|(id, sid, _, x, y, alive)| {
                            *alive
                                && super::session_current(state, *id, sid).is_ok()
                                && valid_presence(db, *id)
                                && x.is_finite()
                                && y.is_finite()
                                && (*x - 24.).powi(2) + (*y - 18.).powi(2) <= RING_RADIUS.powi(2)
                        })
                        .map(|p| p.0)
                        .collect::<Vec<_>>();
                    if db
                        .liveops_state
                        .get(&key(start))
                        .is_some_and(|r| r["guilds"].get(&instance).is_some())
                    {
                        changed.extend(transmission(
                            state, db, &instance, &ids, &devices, start, now,
                        )?);
                    }
                }
                changed.sort_unstable();
                changed.dedup();
                Ok((
                    changed
                        .into_iter()
                        .map(|id| (id, Value::Null))
                        .collect::<Vec<_>>(),
                    Vec::<(u64, String, Value, Value, Value)>::new(),
                ))
            },
            |db, (changed, views)| {
                for (id, ch) in changed {
                    *ch = db.characters.get(id).cloned().unwrap_or(Value::Null);
                }
                if map == COURT {
                    for (id, sid, _, _, _, _) in &players {
                        if !valid_presence(db, *id) {
                            continue;
                        }
                        let quiz = db
                            .liveops_state
                            .get(&key(start))
                            .map(|r| quiz_view(r, *id, now))
                            .unwrap_or(Value::Null);
                        let mut status = info(db, *id, now);
                        attach_live_status(state, db, *id, now, &actors, &mut status);
                        views.push((
                            *id,
                            sid.clone(),
                            status,
                            quiz,
                            db.characters.get(id).cloned().unwrap_or(Value::Null),
                        ));
                    }
                }
            },
        )
        .await;
    let Ok((changed, views)) = result else {
        return;
    };
    for (id, sid, info, quiz, ch) in views {
        if super::session_current(state, id, &sid).is_ok() {
            if let Some((_, _, tx, _, _, _)) = players.iter().find(|p| p.0 == id) {
                send_room_msg(tx, "daoHoa", info);
                send_room_msg(tx, "quiz", quiz);
                if changed.iter().any(|p| p.0 == id) {
                    publish_mail(tx, &ch);
                    send_room_msg(tx, "me", ch);
                }
            }
        }
    }
    for (id, ch) in changed {
        if map == COURT && players.iter().any(|p| p.0 == id) {
            continue;
        }
        if let Some(p) = recipients
            .get(&id)
            .filter(|p| super::session_current(state, id, &p.sid).is_ok())
        {
            publish_mail(&p.tx, &ch);
            send_room_msg(&p.tx, "me", ch);
        }
    }
    let mut room = room_arc.write().await;
    if room.room_id == room_id {
        room.zones.insert("quiz:view".into(), signature);
    }
}

#[cfg(test)]
#[path = "social_quiz_tests.rs"]
mod tests;
