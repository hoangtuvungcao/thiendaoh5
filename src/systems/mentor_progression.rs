//! Automatic Sư Đồ milestones from public data/mentor.js. Both sides' mail,
//! the pupil receipt and graduation are committed in the same database draft.
use super::inventory_smith::character_level;
use crate::state::{AppState, MapRoom, PersistentDb};
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::{collections::HashMap, sync::Arc};
use tokio::sync::RwLock;

const MILESTONES: [i64; 3] = [18, 22, 27];

fn reward(index: usize, master: bool) -> Value {
    match (index, master) {
        (0, false) => {
            json!({"khoa":30,"items":[{"id":"tuLinhDan","qty":2},{"id":"cuongHoaThach","qty":30}]})
        }
        (0, true) => {
            json!({"khoa":20,"items":[{"id":"cuongHoaThach","qty":20},{"id":"suDuc","qty":20}]})
        }
        (1, false) => json!({"khoa":40,"items":[{"id":"taiTaoTinh","qty":30}]}),
        (1, true) => {
            json!({"khoa":30,"items":[{"id":"taiTaoTinh","qty":20},{"id":"suDuc","qty":30}]})
        }
        (2, false) => {
            json!({"khoa":60,"items":[{"id":"tuLinhDan","qty":3},{"id":"cuongHoaThach","qty":50}]})
        }
        (2, true) => {
            json!({"khoa":60,"items":[{"id":"chieuTaiDan","qty":2},{"id":"suDuc","qty":60}]})
        }
        _ => unreachable!("fixed public milestone"),
    }
}

fn same_device(state: &AppState, master: u64, pupil: u64) -> bool {
    let device = |id| {
        let sid = state.active_sessions.get(&id)?;
        state
            .session_devices
            .get(sid.value())
            .map(|hint| hint.value().clone())
    };
    match (device(master), device(pupil)) {
        (Some(a), Some(b)) => !a.is_empty() && a == b,
        _ => false,
    }
}

fn milestone_mail(
    state: &AppState,
    ch: &mut Value,
    master: u64,
    pupil: u64,
    index: usize,
    is_master: bool,
    now: i64,
) -> Result<()> {
    let prize = reward(index, is_master);
    for item in prize["items"].as_array().unwrap() {
        ensure!(
            state
                .items_catalog
                .contains_key(item["id"].as_str().unwrap()),
            "Thiếu vật phẩm thưởng Sư Đồ."
        );
    }
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    let mail = ch["mail"]
        .as_array_mut()
        .context("Hòm thư Sư Đồ không hợp lệ.")?;
    let id = format!(
        "mentor:{master}:{pupil}:{}:{}",
        MILESTONES[index],
        if is_master { "master" } else { "pupil" }
    );
    if !mail.iter().any(|entry| entry["id"] == id) {
        mail.push(json!({"id":id,"from":"Danh Sư","subject":if index == 2 {"Sư Đồ — xuất sư"} else {"Sư Đồ — mốc cảnh giới"},
            "body":"Phần thưởng tự động khi đệ tử đạt mốc cảnh giới.","at":now,"expires":now.saturating_add(30*86_400_000),
            "khoa":prize["khoa"],"items":prize["items"],"claimed":false,"read":false}));
    }
    Ok(())
}

fn graduate(master: &mut Value, pupil: u64) -> Result<()> {
    if master["mentor"].is_null() {
        master["mentor"] = json!({});
    }
    ensure!(master["mentor"].is_object(), "Hồ sơ sư phụ không hợp lệ.");
    if master["mentor"]["pupilsDone"].is_null() {
        master["mentor"]["pupilsDone"] = json!([]);
    }
    let alumni = master["mentor"]["pupilsDone"]
        .as_array_mut()
        .context("Danh sách xuất sư không hợp lệ.")?;
    ensure!(
        alumni.iter().all(|id| id.as_u64().is_some()),
        "Danh sách xuất sư không hợp lệ."
    );
    if !alumni.iter().any(|id| id.as_u64() == Some(pupil)) {
        alumni.push(json!(pupil));
    }
    let n = alumni.len();
    if master["titles"].is_null() {
        master["titles"] = json!({"own":[],"on":""});
    }
    ensure!(
        master["titles"].is_object(),
        "Hồ sơ danh hiệu không hợp lệ."
    );
    if master["titles"]["own"].is_null() {
        master["titles"]["own"] = json!([]);
    }
    let titles = master["titles"]["own"]
        .as_array_mut()
        .context("Danh hiệu không hợp lệ.")?;
    for (at, title) in [(1, "suDo1"), (3, "suDo3"), (10, "suDo10")] {
        if n >= at && !titles.iter().any(|id| id == title) {
            titles.push(json!(title));
        }
    }
    Ok(())
}

/// Called after every authoritative mutation, so meditation, quests, combat and
/// breakthroughs share the same milestone behavior. No client claim exists.
pub(crate) fn settle(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<Vec<u64>> {
    let pairs = db
        .characters
        .iter()
        .filter_map(|(&pupil, ch)| {
            let master = ch["mentor"]["master"].as_u64()?;
            let level = character_level(ch);
            let got = ch["mentor"]["got"].as_u64().unwrap_or(0);
            (master != pupil
                && db.characters.contains_key(&master)
                && (level >= 27
                    || MILESTONES
                        .iter()
                        .enumerate()
                        .any(|(i, at)| level >= *at && got & (1 << i) == 0)))
            .then_some((master, pupil, level, got))
        })
        .collect::<Vec<_>>();
    let mut affected = vec![];
    for (master, pupil, level, mut got) in pairs {
        let blocked = same_device(state, master, pupil);
        for (i, at) in MILESTONES.iter().enumerate() {
            if level < *at || got & (1 << i) != 0 {
                continue;
            }
            if !blocked {
                milestone_mail(
                    state,
                    db.characters.get_mut(&pupil).unwrap(),
                    master,
                    pupil,
                    i,
                    false,
                    now,
                )?;
                milestone_mail(
                    state,
                    db.characters.get_mut(&master).unwrap(),
                    master,
                    pupil,
                    i,
                    true,
                    now,
                )?;
            }
            got |= 1 << i;
            let ch = db.characters.get_mut(&pupil).unwrap();
            ch["mentor"]["got"] = json!(got);
        }
        if level >= 27 {
            let ch = db.characters.get_mut(&pupil).unwrap();
            ch["mentor"]["masterDone"] = json!(master);
            ch["mentor"]["master"] = Value::Null;
            graduate(db.characters.get_mut(&master).unwrap(), pupil)?;
        }
        affected.extend([master, pupil]);
    }
    affected.sort_unstable();
    affected.dedup();
    Ok(affected)
}

pub(crate) fn queue(state: &AppState, affected: Vec<u64>) {
    for id in affected {
        state.mentor_notifications.insert(id, ());
    }
}

/// Publish only after the durable commit. The tick reads current canonical
/// state, avoiding stale action-specific clones or packets on a failed save.
pub(crate) async fn publish(state: &AppState, room: &Arc<RwLock<MapRoom>>) {
    let recipients = {
        let room = room.read().await;
        room.players
            .values()
            .filter_map(|p| {
                state
                    .mentor_notifications
                    .remove(&p.account_id)
                    .map(|_| (p.account_id, p.tx.clone()))
            })
            .collect::<Vec<_>>()
    };
    if recipients.is_empty() {
        return;
    }
    let db = state.db.read().await;
    let maps: HashMap<u64, String> = state
        .active_sessions
        .iter()
        .filter_map(|sid| {
            db.characters
                .get(sid.key())
                .map(|ch| (*sid.key(), ch["map"].as_str().unwrap_or("").to_owned()))
        })
        .collect();
    for (id, tx) in recipients {
        let Some(ch) = db.characters.get(&id) else {
            continue;
        };
        crate::ws::send_room_msg(
            &tx,
            "me",
            json!({"mentor":ch["mentor"],"titles":ch["titles"],"mail":ch["mail"]}),
        );
        crate::ws::send_room_msg(
            &tx,
            "friends",
            super::social_relationships::friends_snapshot(&db, id, &maps),
        );
        let mail = ch["mail"].as_array().cloned().unwrap_or_default();
        let unread = mail.iter().filter(|m| m["read"] != true).count();
        crate::ws::send_room_msg(&tx, "mail", json!({"list":mail,"unread":unread}));
    }
}

#[cfg(test)]
#[path = "mentor_progression_tests.rs"]
mod tests;
