//! Public Sư Đồ combat contracts: same-party pupil XP and thirty jointly
//! credited monsters per local day. The public daily payout is private; local
//! balance mails the pupil the XP from those thirty accepted kills and the
//! master one Sư Đức, with a durable receipt independent of deletable mail.
use crate::state::PersistentDb;
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};

const PUPIL_XP_BONUS: f64 = 0.1;
const DAILY_KILLS: i64 = 30;
const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;

fn member(ch: &Value, aid: u64) -> bool {
    ch["svParty"]["members"]
        .as_array()
        .is_some_and(|ids| ids.iter().any(|id| id.as_u64() == Some(aid)))
}

/// Presence comes from the authenticated living source room, never a cached
/// friends projection. Native party records must agree on both members.
fn master_with_pupil(
    db: &PersistentDb,
    pupil: u64,
    present: &[u64],
    graduating: bool,
) -> Option<u64> {
    if !present.contains(&pupil) {
        return None;
    }
    let ch = db.characters.get(&pupil)?;
    let master = ch["mentor"]["master"].as_u64().filter(|id| *id != pupil)?;
    let other = db.characters.get(&master)?;
    let party = ch["party"].as_str().filter(|id| !id.is_empty())?;
    let level = super::inventory_smith::character_level(ch);
    (present.contains(&master)
        && level >= 10
        && (graduating || level < 27)
        && super::inventory_smith::character_level(other) >= 18
        && ch["mentor"]["masterDone"].is_null()
        && other["mentor"]["master"].is_null()
        && other["party"] == party
        && ch["svParty"]["id"] == party
        && other["svParty"]["id"] == party
        && member(ch, pupil)
        && member(ch, master)
        && member(other, pupil)
        && member(other, master)
        && ch["map"] == other["map"]
        && ch["instance"].as_str().unwrap_or("") == other["instance"].as_str().unwrap_or("")
        && ch["line"].as_i64().unwrap_or(1) == other["line"].as_i64().unwrap_or(1))
    .then_some(master)
}

pub(crate) fn kill_bonus(db: &PersistentDb, pupil: u64, present: &[u64]) -> f64 {
    if master_with_pupil(db, pupil, present, false).is_some() {
        PUPIL_XP_BONUS
    } else {
        0.
    }
}

/// Capture eligibility before the reward spends cultivation on an automatic
/// layer increase. The opaque context is valid only for the same locked tick.
pub(crate) struct SharedKillSnapshot {
    pairs: Vec<(u64, u64)>,
    present: Vec<u64>,
    at: i64,
}

pub(crate) fn shared_kill_snapshot(
    db: &PersistentDb,
    credited: &[u64],
    present: &[u64],
    now: i64,
) -> SharedKillSnapshot {
    let mut pairs: Vec<_> = credited
        .iter()
        .copied()
        .filter_map(|pupil| {
            master_with_pupil(db, pupil, present, false)
                .filter(|master| credited.contains(master))
                .map(|master| (pupil, master))
        })
        .collect();
    pairs.sort_unstable();
    pairs.dedup();
    SharedKillSnapshot {
        pairs,
        present: present.to_vec(),
        at: now,
    }
}

/// Call once per accepted monster death, outside contributor reward loops.
/// Both mentor and pupil must actually be credited for that same monster.
/// The death receipt includes the source room, monster and respawn timestamp,
/// so reprocessing a direct/DOT/reflection death cannot advance the counter.
pub(crate) fn record_shared_kill(
    db: &mut PersistentDb,
    credited: &[u64],
    present: &[u64],
    now: i64,
    death: &str,
    awarded_xp: i64,
) -> Result<Vec<u64>> {
    let snapshot = shared_kill_snapshot(db, credited, present, now);
    record_shared_kill_snapshot(db, &snapshot, now, death, awarded_xp)
}

pub(crate) fn record_shared_kill_snapshot(
    db: &mut PersistentDb,
    snapshot: &SharedKillSnapshot,
    now: i64,
    death: &str,
    awarded_xp: i64,
) -> Result<Vec<u64>> {
    if death.is_empty() || snapshot.at != now {
        return Ok(vec![]);
    }
    let mut ready = vec![];
    let day = (now.saturating_add(7 * 3_600_000)).div_euclid(86_400_000);
    for &(pupil, master) in &snapshot.pairs {
        // A level change may consume XP; losing the relationship or native
        // party may not turn this old context into a fresh entitlement.
        if master_with_pupil(db, pupil, &snapshot.present, true) != Some(master) {
            continue;
        }
        let receipt = format!("{day}:{master}:{pupil}");
        let ch = db.characters.get_mut(&pupil).unwrap();
        if ch["svMentorTransmissionReceipts"][&receipt].is_object() {
            continue;
        }
        let (count, xp) = {
            let daily = &mut ch["svMentorDaily"];
            if daily["day"].as_i64() != Some(day) || daily["master"].as_u64() != Some(master) {
                *daily = json!({"day":day,"master":master,"kills":0,"xp":0,"deaths":[]});
            }
            let count = daily["kills"].as_i64().unwrap_or(0).clamp(0, DAILY_KILLS);
            if count >= DAILY_KILLS {
                continue;
            }
            let deaths = daily["deaths"]
                .as_array_mut()
                .context("Biên nhận Truyền Công không hợp lệ.")?;
            if deaths.iter().any(|id| id.as_str() == Some(death)) {
                continue;
            }
            deaths.push(json!(death));
            let xp = daily["xp"]
                .as_i64()
                .unwrap_or(0)
                .max(0)
                .saturating_add(awarded_xp.max(0))
                .min(MAX_SAFE_INTEGER);
            daily["xp"] = json!(xp);
            daily["kills"] = json!(count + 1);
            (count + 1, xp)
        };
        if count == DAILY_KILLS {
            let pupil_mail = json!({"id":format!("mentor-daily:{receipt}:pupil"),"from":"Danh Sư",
                "subject":"Truyền Công — cân bằng cục bộ","body":"Quy tắc máy chủ cục bộ: đủ 30 quái cùng hạ, đệ tử nhận thêm tổng tu vi của 30 lượt hạ quái đã được máy chủ xác nhận; sư phụ nhận 1 Sư Đức. Đây không phải lượng thưởng gốc đã được công bố.",
                "at":now,"expires":now.saturating_add(30*86_400_000),"tuVi":xp,"items":[],"claimed":false,"read":false});
            let master_mail = json!({"id":format!("mentor-daily:{receipt}:master"),"from":"Danh Sư",
                "subject":"Truyền Công — cân bằng cục bộ","body":"Quy tắc máy chủ cục bộ: đủ 30 quái cùng hạ với đệ tử, sư phụ nhận 1 Sư Đức. Chỉ nhận một lần mỗi cặp mỗi ngày; lượng thưởng gốc không có trong nguồn public.",
                "at":now,"expires":now.saturating_add(30*86_400_000),"items":[{"id":"suDuc","qty":1,"bound":true}],"claimed":false,"read":false});
            for (aid, mail) in [(pupil, pupil_mail), (master, master_mail)] {
                let ch = db.characters.get_mut(&aid).unwrap();
                if ch["mail"].is_null() {
                    ch["mail"] = json!([]);
                }
                ch["mail"]
                    .as_array_mut()
                    .context("Hòm thư Truyền Công không hợp lệ.")?
                    .push(mail);
            }
            let ch = db.characters.get_mut(&pupil).unwrap();
            if ch["svMentorTransmissionReceipts"].is_null() {
                ch["svMentorTransmissionReceipts"] = json!({});
            }
            ensure!(
                ch["svMentorTransmissionReceipts"].is_object(),
                "Biên nhận Truyền Công không hợp lệ."
            );
            ch["svMentorTransmissionReceipts"][&receipt] =
                json!({"at":now,"xp":xp,"master":master,"kills":DAILY_KILLS});
            ch["svMentorDaily"]["readyAt"] = json!(now);
            ch["svMentorDaily"]["paid"] = json!(true);
            ready.extend([master, pupil]);
        }
    }
    ready.sort_unstable();
    ready.dedup();
    Ok(ready)
}

/// The caller's room transaction buffers these packets until its save commits.
pub(crate) fn notify_transmission(
    state: &crate::state::AppState,
    db: &PersistentDb,
    room: &crate::state::MapRoom,
    ready: &[u64],
) {
    for p in room
        .players
        .values()
        .filter(|p| ready.contains(&p.account_id))
    {
        if !state
            .active_sessions
            .get(&p.account_id)
            .is_some_and(|sid| sid.value() == &p.session_id)
        {
            continue;
        }
        let Some(ch) = db.characters.get(&p.account_id) else {
            continue;
        };
        let mail = ch["mail"].as_array().cloned().unwrap_or_default();
        let unread = mail.iter().filter(|m| m["read"] != true).count();
        crate::ws::send_room_msg(&p.tx, "me", json!({"mail":mail}));
        crate::ws::send_room_msg(&p.tx, "mail", json!({"list":mail,"unread":unread}));
    }
}

#[cfg(test)]
#[path = "mentor_combat_tests.rs"]
mod tests;
