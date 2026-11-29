//! Late progression. Public client numbers are kept verbatim; server-only
//! acquisition/trial policies are documented in COMPLETION_LOCAL_RULES.
use super::{add_modifiers, owned_material};
use crate::state::{AppState, MapRoom, PlayerRoomEntity};
use crate::systems::inventory_smith::{
    character_level, hourly_linh_thach, insert_owned_item, pay_cost,
};
use crate::ws::{broadcast_room_packet, send_room_msg};
use anyhow::{ensure, Context};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::HashMap;

#[cfg(test)]
#[path = "progression_lightning_tests.rs"]
mod lightning_tests;
#[cfg(test)]
#[path = "progression_liveops_progress_tests.rs"]
mod liveops_progress_tests;

const FORMS: [&str; 4] = ["thanhLong", "huyenVu", "bachHo", "chuTuoc"];
const LEGENDS: [(&str, &str, i64); 4] = [
    ("lg_lyMoUyen", "honAnLyMoUyen", 2),
    ("lg_tuyetKy", "honAnTuyetKy", 3),
    ("lg_tieuPham", "honAnTieuPham", 4),
    ("lg_vuongLam", "honAnVuongLam", 5),
];

pub(super) fn handles(msg: &str) -> bool {
    matches!(
        msg,
        "lkStart"
            | "lkQuit"
            | "lkTemper"
            | "ttDraw"
            | "ttLight"
            | "ttLuc"
            | "ttMelt"
            | "dqPick"
            | "dqSwap"
            | "dqUp"
            | "legendPick"
            | "legendUp"
            | "tpApply"
            | "tpBuyPage"
            | "tpPage"
            | "tpRefund"
            | "tpReset"
    )
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn n(data: &Value, key: &str, max: i64) -> anyhow::Result<i64> {
    let value = data
        .get(key)
        .map_or(Some(1), Value::as_i64)
        .context("Số lượng không hợp lệ.")?;
    ensure!((1..=max).contains(&value), "Số lượng không hợp lệ.");
    Ok(value)
}
fn grant(state: &AppState, ch: &mut Value, id: &str, qty: i64) -> anyhow::Result<()> {
    if qty > 0 {
        insert_owned_item(state, ch, json!({"id":id,"qty":qty,"bound":true}))
            .map_err(anyhow::Error::msg)?;
    }
    Ok(())
}
fn wallet(ch: &mut Value, amount: i64) -> anyhow::Result<()> {
    ensure!(
        amount >= 0 && ch["wallet"]["ngoc"].as_i64().unwrap_or(0) >= amount,
        "Không đủ Tiên Ngọc."
    );
    ch["wallet"]["ngoc"] = json!(ch["wallet"]["ngoc"].as_i64().unwrap_or(0) - amount);
    Ok(())
}
fn fee(level: i64, rank: i64) -> i64 {
    (0.02 * hourly_linh_thach(level) * (1. + rank as f64 / 30.) / 100.).round() as i64 * 100
}
fn checked(draw: &mut dyn FnMut() -> f64) -> anyhow::Result<f64> {
    let v = draw();
    ensure!(
        v.is_finite() && (0.0..1.0).contains(&v),
        "Kết quả ngẫu nhiên không hợp lệ."
    );
    Ok(v)
}
pub(super) fn nodes() -> &'static Value {
    crate::catalog::document("progression_tam_phap_data")
}
fn node(id: &str) -> Option<&'static Value> {
    nodes().as_array()?.iter().find(|v| v["id"] == id)
}
fn points(id: &str, lv: i64) -> i64 {
    if id.starts_with("core") {
        [0, 1, 4, 5, 10, 10]
            .iter()
            .take(lv.clamp(0, 5) as usize + 1)
            .sum()
    } else {
        lv
    }
}
/// Keep the server's passive-skill cap in lockstep with the public client.
///
/// The client raises ordinary skills to level 10 through the first three
/// realms, then adds two levels per realm.  Tâm Pháp cores use that skill cap
/// (rather than a separate `1 + realm * 2` cap), so a character in an early
/// realm can still train the first three core ranks when the passive skill is
/// unlocked.
fn core_skill_cap(skill: &Value, realm: i64) -> i64 {
    let realm_cap = 10 + 2 * (realm - 3).max(0);
    skill["maxLevel"].as_i64().unwrap_or(20).min(realm_cap)
}
fn passive_ids(state: &AppState, ch: &Value) -> Vec<String> {
    let mut skills: Vec<_> = state
        .skills_catalog
        .values()
        .filter(|s| {
            s["sect"] == ch["sect"]
                && s["type"] == "passive"
                && !s["basic"].is_object()
                && s["basic"] != true
        })
        .collect();
    skills.sort_by_key(|s| s["unlock"].as_i64().unwrap_or(0));
    skills
        .iter()
        .filter_map(|s| s["id"].as_str().map(str::to_owned))
        .collect()
}
fn validate_page(state: &AppState, ch: &Value, page: &Value) -> anyhow::Result<()> {
    let page = page.as_object().context("Trang Tâm Pháp không hợp lệ.")?;
    let total: i64 = page
        .iter()
        .map(|(id, v)| points(id, v.as_i64().unwrap_or(0)))
        .sum();
    ensure!(total <= character_level(ch) + 1, "Không đủ điểm Tâm Pháp.");
    let ids = passive_ids(state, ch);
    let positive = |id: &str| id == "root" || page.get(id).and_then(Value::as_i64).unwrap_or(0) > 0;
    let mut keys = 0;
    for (id, value) in page {
        let def = node(id).context("Nút Tâm Pháp không hợp lệ.")?;
        let lv = value.as_i64().context("Điểm Tâm Pháp phải là số nguyên.")?;
        ensure!(
            id != "root" && lv > 0 && lv <= def["max"].as_i64().unwrap_or(0),
            "Nút Tâm Pháp vượt giới hạn."
        );
        let ring = def["ring"].as_u64().unwrap_or(0) as usize;
        let before: i64 = page
            .iter()
            .filter(|(k, _)| {
                node(k).is_some_and(|d| d["ring"].as_u64().unwrap_or(99) < ring as u64)
            })
            .map(|(k, v)| points(k, v.as_i64().unwrap_or(0)))
            .sum();
        ensure!(
            before >= [0, 0, 5, 15, 30, 45][ring.min(5)],
            "Chưa đủ điểm vòng Tâm Pháp trước."
        );
        if let Some(req) = def["req"].as_array() {
            ensure!(
                req.iter().all(|v| v.as_str().is_some_and(&positive)),
                "Thiếu nút Tâm Pháp tiên quyết."
            );
        }
        if let Some(any) = def["any"].as_array() {
            ensure!(
                any.iter().any(|v| v.as_str().is_some_and(&positive)),
                "Thiếu nhánh Tâm Pháp tiên quyết."
            );
        }
        if let Some(bridge) = def["bridge"].as_array() {
            for branch in bridge {
                let spent: i64 = page
                    .iter()
                    .filter(|(k, _)| node(k).is_some_and(|v| v["branch"] == *branch))
                    .map(|(k, v)| points(k, v.as_i64().unwrap_or(0)))
                    .sum();
                ensure!(spent >= 12, "Cầu nối cần 12 điểm ở mỗi nhánh.");
            }
        }
        if def["kind"] == "key" {
            keys += 1;
        }
        if def["kind"] == "core" {
            let i = id
                .strip_prefix("core")
                .and_then(|s| s.parse::<usize>().ok())
                .context("Lõi Tâm Pháp không hợp lệ.")?;
            let skill = ids
                .get(i)
                .and_then(|id| state.skills_catalog.get(id))
                .context("Phái chưa có lõi kỹ năng này.")?;
            let required = [0, 1, 5, 10, 15, 20][lv as usize];
            let cap = core_skill_cap(skill, ch["realm"].as_i64().unwrap_or(0));
            ensure!(
                character_level(ch) >= skill["unlock"].as_i64().unwrap_or(0) && required <= cap,
                "Chưa đủ cấp/cảnh giới để luyện lõi."
            );
        }
    }
    ensure!(keys <= 1, "Chỉ được chọn một Đạo Tâm Pháp.");
    Ok(())
}
fn sync_passives(state: &AppState, ch: &mut Value) {
    let i = ch["tamPhap"]["cur"].as_u64().unwrap_or(0) as usize;
    let page = ch["tamPhap"]["pages"][i].clone();
    object(&mut ch["skills"]);
    for (i, id) in passive_ids(state, ch).into_iter().enumerate() {
        let lv = page[format!("core{i}")].as_u64().unwrap_or(0).min(5) as usize;
        if lv > 0 {
            ch["skills"][&id] = json!([0, 1, 5, 10, 15, 20][lv]);
        } else {
            ch["skills"].as_object_mut().unwrap().remove(&id);
        }
    }
}
fn tp(state: &AppState, ch: &mut Value, msg: &str, data: &Value, now: i64) -> anyhow::Result<()> {
    if !ch["tamPhap"].is_object() {
        ch["tamPhap"] = json!({"pages":[{}],"cur":0,"free":true});
    }
    let mut tp = ch["tamPhap"].clone();
    let cur = tp["cur"].as_u64().unwrap_or(0) as usize;
    ensure!(
        tp["pages"]
            .as_array()
            .is_some_and(|v| !v.is_empty() && v.len() <= 3)
            && tp["pages"].get(cur).is_some(),
        "Dữ liệu trang Tâm Pháp không hợp lệ."
    );
    let mut page = tp["pages"][cur].clone();
    match msg {
        "tpApply" => {
            let add = data["add"]
                .as_object()
                .filter(|v| !v.is_empty() && v.len() <= 43)
                .context("Điểm Tâm Pháp không hợp lệ.")?;
            for (id, value) in add {
                let amount = value
                    .as_i64()
                    .filter(|n| (1..=40).contains(n))
                    .context("Điểm Tâm Pháp không hợp lệ.")?;
                ensure!(node(id).is_some(), "Nút Tâm Pháp không hợp lệ.");
                page[id] = json!(page[id].as_i64().unwrap_or(0) + amount);
            }
            validate_page(state, ch, &page)?;
            tp["pages"][cur] = page;
        }
        "tpRefund" => {
            let id = data["id"].as_str().context("Nút Tâm Pháp không hợp lệ.")?;
            let lv = page[id]
                .as_i64()
                .filter(|n| *n > 0)
                .context("Chưa học nút Tâm Pháp này.")?;
            if lv == 1 {
                page.as_object_mut().unwrap().remove(id);
            } else {
                page[id] = json!(lv - 1);
            }
            validate_page(state, ch, &page)?;
            pay_cost(ch, 5_000, &[])?;
            tp["pages"][cur] = page;
        }
        "tpReset" => {
            ensure!(
                page.as_object().is_some_and(|p| !p.is_empty()),
                "Trang Tâm Pháp đang trống."
            );
            if tp["free"] == true {
                tp["free"] = json!(false);
            } else {
                pay_cost(ch, 0, &[("tayTamDan", 1)])?;
            }
            tp["pages"][cur] = json!({});
        }
        "tpBuyPage" => {
            let count = tp["pages"].as_array().unwrap().len();
            ensure!(count < 3, "Đã mở đủ ba trang Tâm Pháp.");
            wallet(ch, [0, 300, 600][count])?;
            tp["pages"].as_array_mut().unwrap().push(json!({}));
        }
        "tpPage" => {
            let i = data["i"].as_u64().context("Trang Tâm Pháp không hợp lệ.")? as usize;
            ensure!(
                tp["pages"].get(i).is_some() && i != cur,
                "Trang Tâm Pháp không hợp lệ."
            );
            ensure!(
                now >= tp["swapAt"].as_i64().unwrap_or(0) + 30_000,
                "Hãy chờ 30 giây để đổi trang Tâm Pháp."
            );
            validate_page(state, ch, &tp["pages"][i])?;
            tp["cur"] = json!(i);
            tp["swapAt"] = json!(now);
        }
        _ => unreachable!(),
    }
    ch["tamPhap"] = tp;
    sync_passives(state, ch);
    Ok(())
}

pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    now: i64,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<bool> {
    if !handles(msg) {
        return Ok(false);
    }
    // All callers mutate an isolated persisted candidate. Keep direct helpers atomic too.
    let mut next = ch.clone();
    action_inner(state, &mut next, msg, data, day, now, draw)?;
    sync_progression_milestones(&mut next);
    *ch = next;
    Ok(true)
}
fn action_inner(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    now: i64,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<()> {
    let level = character_level(ch);
    if msg.starts_with("tp") {
        return tp(state, ch, msg, data, now);
    }
    match msg {
        "lkStart" => {
            ensure!(level >= 72, "Lôi Kiếp mở từ cấp 72.");
            ensure!(ch["trial"].is_null(), "Đang ở một thử luyện.");
            object(&mut ch["lk"]);
            if ch["lk"]["free"] != day {
                ch["lk"]["free"] = json!(day);
            } else {
                pay_cost(ch, 0, &[("danLoiPhu", 1)])?;
            }
            let cleared = ch["lk"]["n"].as_i64().unwrap_or(0).clamp(0, 81);
            let cap = [8, 8, 8, 9, 9, 9, 10, 10, 10]
                .iter()
                .filter(|r| ch["realm"].as_i64().unwrap_or(0) >= **r)
                .count() as i64
                * 9;
            let k = if cleared >= 81 || cleared >= cap {
                (cleared - 1).max(0)
            } else {
                cleared
            };
            let secs = [60, 64, 68, 72, 76, 80, 84, 88, 96][(k % 9) as usize];
            ch["trial"] = json!({"lk":{"k":k},"k":k,"at":now,"ends":now+secs*1000,"next":now+3000,"map":ch["map"],"lastTick":now,"practice":cleared>=81||cleared>=cap,"maxHp":ch["stats"]["maxHp"]});
            ch["action"] = json!("tribulation");
        }
        "lkQuit" => {
            ensure!(is_lightning_trial(&ch["trial"]), "Không ở trong Lôi Kiếp.");
            ch["trial"] = Value::Null;
            ch["action"] = json!("");
        }
        "lkTemper" => {
            ensure!(level >= 72, "Lôi Kiếp mở từ cấp 72.");
            let amount = n(data, "n", 100)?;
            let old = ch["lk"]["tl"].as_i64().unwrap_or(0);
            ensure!((0..=100_000).contains(&old), "Cấp Lôi Thể không hợp lệ.");
            let tuy = (old..old + amount).map(|r| 5 + r / 4).sum();
            let money = (old..old + amount).map(|r| fee(level, r)).sum();
            pay_cost(ch, money, &[("loiTuy", tuy)])?;
            object(&mut ch["lk"]);
            ch["lk"]["tl"] = json!(old + amount);
            crate::systems::liveops::record_progress(state, ch, "lkTuy", tuy, now);
        }
        "ttDraw" | "ttLight" | "ttLuc" | "ttMelt" => {
            ensure!(level >= 81, "Tinh Tú Đồ mở từ cấp 81.");
            object(&mut ch["tt"]);
            object(&mut ch["tt"]["n"]);
            let total: i64 = FORMS
                .iter()
                .map(|id| ch["tt"]["n"][*id].as_i64().unwrap_or(0).clamp(0, 28))
                .sum();
            match msg {
                "ttDraw" => {
                    let amount = n(data, "n", 100)?;
                    let free = data["free"] == true;
                    if free {
                        ensure!(
                            amount == 1 && ch["tt"]["free"] != day,
                            "Đã dùng lượt Quan Tinh miễn phí hôm nay."
                        );
                        ch["tt"]["free"] = json!(day);
                    } else {
                        pay_cost(ch, 0, &[("quanTinhLenh", amount)])?;
                    }
                    let mut pity = ch["tt"]["wp"].as_i64().unwrap_or(0).clamp(0, 39);
                    let mut got = Vec::new();
                    for _ in 0..amount {
                        let r = checked(draw)? * 100.;
                        let i = if pity >= 39 || r >= 97. {
                            3
                        } else if r >= 87. {
                            2
                        } else if r >= 62. {
                            1
                        } else {
                            0
                        };
                        pity = if i == 3 { 0 } else { pity + 1 };
                        let (dang, tuy) = [(2, 0), (5, 0), (0, 10), (30, 30)][i];
                        grant(state, ch, "tinhDang", dang)?;
                        grant(state, ch, "tinhTuy", tuy)?;
                        got.push(json!(i));
                    }
                    ch["tt"]["wp"] = json!(pity);
                    ch["tt"]["lastDraw"] = json!(got);
                }
                "ttLight" => {
                    let ph = data["ph"]
                        .as_str()
                        .filter(|p| FORMS.contains(p))
                        .context("Tinh tượng không hợp lệ.")?;
                    let amount = n(data, "k", 28)?;
                    let old = ch["tt"]["n"][ph].as_i64().unwrap_or(0);
                    ensure!(
                        old >= 0 && old + amount <= 28,
                        "Tinh tượng đã thắp đủ 28 sao."
                    );
                    let cost = (total..total + amount).map(|v| 3 + v / 8).sum();
                    pay_cost(ch, 0, &[("tinhDang", cost)])?;
                    ch["tt"]["n"][ph] = json!(old + amount);
                    ch["tt"]["at"] = json!(now);
                }
                "ttLuc" => {
                    let amount = n(data, "n", 100)?;
                    let old = ch["tt"]["luc"].as_i64().unwrap_or(0);
                    ensure!((0..=100_000).contains(&old), "Tinh Lực không hợp lệ.");
                    let gate = if total >= 112 {
                        i64::MAX
                    } else {
                        10 * FORMS
                            .iter()
                            .map(|id| ch["tt"]["n"][*id].as_i64().unwrap_or(0) / 4)
                            .sum::<i64>()
                    };
                    ensure!(
                        old + amount <= gate,
                        "Hãy hoàn thành thêm tú tinh để tăng Tinh Lực."
                    );
                    let tuy = (old..old + amount).map(|r| 4 + r / 4).sum();
                    pay_cost(
                        ch,
                        (old..old + amount).map(|r| fee(level, r)).sum(),
                        &[("tinhTuy", tuy)],
                    )?;
                    ch["tt"]["luc"] = json!(old + amount);
                    ch["tt"]["at"] = json!(now);
                    crate::systems::liveops::record_progress(state, ch, "ttTuy", tuy, now);
                }
                "ttMelt" => {
                    ensure!(total == 112, "Cần thắp đủ 112 sao trước khi Hóa Tủy.");
                    let amount = n(data, "n", 9999)?;
                    pay_cost(ch, 0, &[("tinhDang", 3 * amount)])?;
                    grant(state, ch, "tinhTuy", amount)?;
                }
                _ => unreachable!(),
            }
        }
        "dqPick" | "dqSwap" | "dqUp" => {
            ensure!(level >= 90, "Đạo Quả mở từ cấp 90.");
            object(&mut ch["dq"]);
            if !ch["dq"]["pick"].is_array() {
                ch["dq"]["pick"] = json!([]);
            }
            match msg {
                "dqPick" => {
                    let i = data["i"].as_u64().context("Quả Đạo không hợp lệ.")? as usize;
                    let branch = data["b"]
                        .as_str()
                        .filter(|s| ["sat", "ho", "hoa"].contains(s))
                        .context("Nhánh Đạo Quả không hợp lệ.")?;
                    ensure!(
                        i == ch["dq"]["pick"].as_array().unwrap().len()
                            && i < ((level - 89).clamp(0, 9) as usize),
                        "Hãy chọn Đạo Quả theo thứ tự mở khóa."
                    );
                    ch["dq"]["pick"].as_array_mut().unwrap().push(json!(branch));
                }
                "dqSwap" => {
                    let picks = data["picks"]
                        .as_array()
                        .context("Nhánh Đạo Quả không hợp lệ.")?;
                    ensure!(
                        !picks.is_empty()
                            && picks.len() == ch["dq"]["pick"].as_array().unwrap().len()
                            && picks.iter().all(|s| s
                                .as_str()
                                .is_some_and(|s| ["sat", "ho", "hoa"].contains(&s)))
                            && *picks != *ch["dq"]["pick"].as_array().unwrap(),
                        "Nhánh Đạo Quả không hợp lệ."
                    );
                    if ch["dq"]["free"] != day {
                        ch["dq"]["free"] = json!(day);
                    } else {
                        pay_cost(ch, 0, &[("hoanQuaDan", 1)])?;
                    }
                    ch["dq"]["pick"] = json!(picks);
                }
                "dqUp" => {
                    ensure!(
                        !ch["dq"]["pick"].as_array().unwrap().is_empty(),
                        "Hãy chọn Đạo Quả trước."
                    );
                    let amount = n(data, "n", 100)?;
                    let old = ch["dq"]["vi"].as_i64().unwrap_or(0);
                    ensure!((0..=100_000).contains(&old), "Quả Vị không hợp lệ.");
                    let need = (old..old + amount).map(|r| 4 + r / 4).sum::<i64>();
                    let owned = ch["dq"]["dn"].as_i64().unwrap_or(0).max(0);
                    let used = owned.min(need);
                    pay_cost(
                        ch,
                        (old..old + amount).map(|r| fee(level, r)).sum(),
                        &[("daoNguyenDan", need - used)],
                    )?;
                    ch["dq"]["dn"] = json!(owned - used);
                    ch["dq"]["vi"] = json!(old + amount);
                }
                _ => unreachable!(),
            }
        }
        "legendPick" | "legendUp" => {
            ensure!(level >= 18, "Truyền Thuyết mở từ cấp 18.");
            let id = if msg == "legendPick" {
                data["id"].as_str().unwrap_or("")
            } else {
                ch["legend"]["pick"].as_str().unwrap_or("")
            }
            .to_owned();
            let (_, token, realm) = LEGENDS
                .iter()
                .find(|row| row.0 == id)
                .context("Truyền Thuyết không hợp lệ.")?;
            ensure!(
                ch["realm"].as_i64().unwrap_or(0) >= *realm,
                "Chưa đủ cảnh giới lĩnh ngộ Truyền Thuyết."
            );
            let old = ch["legend"]["lv"][&id].as_i64().unwrap_or(0);
            if msg == "legendPick" {
                ensure!(ch["legend"]["pick"] != id, "Đang dùng Truyền Thuyết này.");
                ensure!(
                    ch["legend"]["pick"].is_null()
                        || now >= ch["legend"]["at"].as_i64().unwrap_or(0) + 86_400_000,
                    "Chỉ đổi Truyền Thuyết sau 24 giờ."
                );
                object(&mut ch["legend"]);
                object(&mut ch["legend"]["lv"]);
                ch["legend"]["pick"] = json!(id);
                ch["legend"]["at"] = json!(now);
                ch["legend"]["lv"][&id] = json!(old.max(1));
            } else {
                let cap = [2, 3, 4, 5]
                    .iter()
                    .filter(|r| ch["realm"].as_i64().unwrap_or(0) >= **r)
                    .count() as i64;
                ensure!(
                    old >= 1 && old < cap.min(4),
                    "Truyền Thuyết đạt giới hạn cảnh giới."
                );
                let mut remaining = [0, 30, 60, 100][old as usize];
                let exact = owned_material(ch, token).min(remaining);
                pay_cost(ch, 0, &[(token, exact)])?;
                remaining -= exact;
                let mut other: Vec<_> = LEGENDS.iter().filter(|r| r.1 != *token).collect();
                other.sort_by_key(|r| std::cmp::Reverse(owned_material(ch, r.1)));
                for row in other {
                    let take = (owned_material(ch, row.1) / 2).min(remaining);
                    if take > 0 {
                        pay_cost(ch, 0, &[(row.1, take * 2)])?;
                        remaining -= take;
                    }
                }
                ensure!(remaining == 0, "Không đủ Hồn Ấn Truyền Thuyết.");
                ch["legend"]["lv"][&id] = json!(old + 1);
            }
            object(&mut ch["skills"]);
            for (skill, _, _) in LEGENDS {
                ch["skills"].as_object_mut().unwrap().remove(skill);
            }
            ch["skills"][&id] = ch["legend"]["lv"][&id].clone();
        }
        _ => unreachable!(),
    }
    Ok(())
}

pub(super) fn modifiers(ch: &Value) -> HashMap<String, f64> {
    let mut sum = HashMap::new();
    let cleared = ch["lk"]["n"].as_i64().unwrap_or(0).clamp(0, 81) as f64;
    add_modifiers(
        &mut sum,
        &json!({"maxHpPct":0.0019,"effRes":0.0007,"critDmgRes":0.0007}),
        cleared,
    );
    add_modifiers(
        &mut sum,
        &json!({"maxHpPct":0.0039,"effRes":0.0014,"critDmgRes":0.0024}),
        (cleared / 9.).floor(),
    );
    add_modifiers(
        &mut sum,
        &json!({"maxHpPct":0.00072,"effRes":0.00027,"critDmgRes":0.00027}),
        ch["lk"]["tl"].as_i64().unwrap_or(0).clamp(0, 100_000) as f64,
    );
    let mut full = 0;
    for (id, per, bonus) in [
        (
            "thanhLong",
            json!({"patkPct":0.00045,"matkPct":0.00045}),
            json!({"patkPct":0.007,"matkPct":0.007}),
        ),
        (
            "huyenVu",
            json!({"maxHpPct":0.0015,"defPct":0.0009,"resPct":0.0009}),
            json!({"maxHpPct":0.009,"dmgTakenPct":-0.009}),
        ),
        ("bachHo", json!({"critDmg":0.00125}), json!({"crit":0.009})),
        ("chuTuoc", json!({"dmgPct":0.0004}), json!({"pen":0.013})),
    ] {
        let n = ch["tt"]["n"][id].as_i64().unwrap_or(0).clamp(0, 28);
        add_modifiers(&mut sum, &per, n as f64);
        if n == 28 {
            full += 1;
            add_modifiers(&mut sum, &bonus, 1.);
        }
    }
    let luc = ch["tt"]["luc"].as_i64().unwrap_or(0).clamp(0, 100_000) as f64;
    add_modifiers(
        &mut sum,
        &json!({"maxHpPct":0.00025,"patkPct":0.00025,"matkPct":0.00025,"defPct":0.00025,"resPct":0.00025}),
        luc + if full == 4 { 10. } else { 0. },
    );
    let picks = ch["dq"]["pick"].as_array().cloned().unwrap_or_default();
    let vi = ch["dq"]["vi"].as_i64().unwrap_or(0).clamp(0, 100_000) as f64;
    for (i, branch) in picks.iter().take(9).enumerate() {
        let (base, per) = match branch.as_str().unwrap_or("") {
            "sat" => (
                json!({"patkPct":0.0028,"matkPct":0.0028,"critDmg":0.0026}),
                json!({"patkPct":0.00019,"matkPct":0.00019,"dmgPct":0.00006}),
            ),
            "ho" => (
                json!({"maxHpPct":0.009,"defPct":0.006,"resPct":0.006,"critRes":0.002}),
                json!({"maxHpPct":0.00086,"defPct":0.00046,"resPct":0.00046}),
            ),
            "hoa" => (
                json!({"cdr":0.002,"healPct":0.006,"patkPct":0.0015,"matkPct":0.0015,"maxHpPct":0.003}),
                json!({"patkPct":0.0001,"matkPct":0.0001,"maxHpPct":0.0004,"healPct":0.00025}),
            ),
            _ => continue,
        };
        add_modifiers(&mut sum, &base, [1., 1., 1.5, 1., 1., 1.5, 1., 1., 2.][i]);
        add_modifiers(&mut sum, &per, vi / picks.len().max(1) as f64);
        let hp =
            ch["hp"].as_f64().unwrap_or(1.) / ch["stats"]["maxHp"].as_f64().unwrap_or(1.).max(1.);
        if [2, 5, 8].contains(&i) {
            match branch.as_str().unwrap_or("") {
                "sat" if hp >= 0.9 => add_modifiers(&mut sum, &json!({"dmgPct":0.0035}), 1.),
                "ho" if hp < 0.5 => add_modifiers(&mut sum, &json!({"dmgTakenPct":-0.01}), 1.),
                "hoa" => add_modifiers(&mut sum, &json!({"speedPct":0.01,"healOut":0.01}), 1.),
                _ => {}
            }
        }
    }
    let cur = ch["tamPhap"]["cur"].as_u64().unwrap_or(0) as usize;
    if let Some(page) = ch["tamPhap"]["pages"][cur].as_object() {
        for (id, value) in page {
            if let Some(def) = node(id) {
                let lv = value
                    .as_i64()
                    .unwrap_or(0)
                    .clamp(0, def["max"].as_i64().unwrap_or(0));
                if lv <= 0 {
                    continue;
                }
                add_modifiers(&mut sum, &def["per"], lv as f64);
                if def["lowHp"] != true
                    || ch["hp"].as_f64().unwrap_or(1.)
                        < ch["stats"]["maxHp"].as_f64().unwrap_or(1.) * 0.5
                {
                    add_modifiers(&mut sum, &def["mods"], 1.);
                }
            }
        }
    }
    if let Some(atk) = sum.remove("atkPct") {
        *sum.entry("patkPct".into()).or_default() += atk;
        *sum.entry("matkPct".into()).or_default() += atk;
    }
    sum
}

/// Only real hits call this helper. A one-second server cooldown blocks
/// multi-hit / target-count farming; no energy is banked during a form.
pub(crate) fn gain_combat_energy(ch: &mut Value, now: i64) {
    if now < ch["svEnergyHitAt"].as_i64().unwrap_or(0) + 1000
        || ch["svPhapTuong"]["until"].as_i64().unwrap_or(0) > now
    {
        return;
    }
    ch["svEnergyHitAt"] = json!(now);
    object(&mut ch["tuLuyen"]);
    if character_level(ch) >= 18 {
        ch["tuLuyen"]["cn"] = json!((ch["tuLuyen"]["cn"].as_i64().unwrap_or(0) + 1).min(100_000));
    }
    if ch["tuLuyen"]["nt"]["lv"].as_i64().unwrap_or(0) > 0 {
        ch["thanLuc"] = json!((ch["thanLuc"].as_i64().unwrap_or(0) + 4).min(100));
    }
}

fn own_permanent(ch: &mut Value, category: &str, id: &str) {
    object(&mut ch[category]);
    if !ch[category]["own"].is_array() {
        ch[category]["own"] = json!([]);
    }
    let owned = ch[category]["own"].as_array_mut().unwrap();
    if !owned.iter().any(|v| v == id) {
        owned.push(json!(id));
    }
    if category == "titles" {
        if let Some(expiry) = ch[category]["exp"].as_object_mut() {
            expiry.remove(id);
        }
    }
}

/// activityDrops.ea/jr and maps.Xc: these are earned milestones, with no
/// client claim command. Frames are also owned explicitly for collection UI.
fn sync_progression_milestones(ch: &mut Value) {
    let cleared = ch["lk"]["n"].as_i64().unwrap_or(0);
    for (at, title, frame) in [
        (9, "lkDanLoi", "khungLk9"),
        (27, "lkTieuThanh", "khungLk27"),
        (54, "lkDaiThanh", "khungLk54"),
        (81, "lkLoiTon", "khungLk81"),
    ] {
        if cleared >= at {
            own_permanent(ch, "titles", title);
            own_permanent(ch, "cos", frame);
        }
    }
    if FORMS
        .iter()
        .all(|id| ch["tt"]["n"][*id].as_i64().unwrap_or(0) >= 28)
    {
        own_permanent(ch, "titles", "ttTuTuong");
    }
    for (at, title) in [(10, "dao10"), (50, "dao50"), (100, "dao100")] {
        if ch["dq"]["vi"].as_i64().unwrap_or(0) >= at {
            own_permanent(ch, "titles", title);
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
enum LightningKind {
    Xich,
    Mua,
    Duoi,
}
impl LightningKind {
    fn name(self) -> &'static str {
        match self {
            Self::Xich => "xich",
            Self::Mua => "mua",
            Self::Duoi => "duoi",
        }
    }
    fn every(self) -> i64 {
        match self {
            Self::Xich => 7000,
            Self::Mua => 8000,
            Self::Duoi => 9000,
        }
    }
    fn windup(self) -> i64 {
        match self {
            Self::Xich => 1300,
            Self::Mua => 1200,
            Self::Duoi => 1100,
        }
    }
    fn radius(self) -> f64 {
        match self {
            Self::Xich => 1.1,
            Self::Mua => 1.0,
            Self::Duoi => 1.3,
        }
    }
}

fn lightning_pattern(stage: usize) -> (&'static [LightningKind], f64) {
    use LightningKind::*;
    match (stage / 9).min(8) {
        0 => (&[Xich], 1.0),
        1 => (&[Mua], 1.0),
        2 => (&[Duoi], 1.0),
        3 => (&[Xich, Mua], 1.1),
        4 => (&[Mua, Duoi], 1.1),
        5 => (&[Xich, Duoi], 1.05),
        6 => (&[Xich, Mua, Duoi], 1.25),
        7 => (&[Xich, Mua, Duoi], 1.15),
        _ => (&[Xich, Mua, Duoi], 1.05),
    }
}

fn is_lightning_trial(trial: &Value) -> bool {
    // Older local trials used a boolean; the public renderer reads lk.k.
    trial["lk"] == true || trial["lk"]["k"].as_u64().is_some_and(|k| k < 81)
}

pub(super) fn lightning_result(
    ch: &Value,
    trial: &Value,
    now: i64,
    won: bool,
    left: bool,
) -> Value {
    let k = trial["lk"]["k"]
        .as_i64()
        .or_else(|| trial["k"].as_i64())
        .unwrap_or(0)
        .clamp(0, 80)
        + 1;
    let elapsed = now
        .saturating_sub(trial["at"].as_i64().unwrap_or(now))
        .max(0);
    let practice = trial["practice"] == true;
    let previous = &ch["lk"]["best"];
    let week = crate::systems::quest_progress::periods(now).1;
    let same_week = previous["wk"]
        .as_str()
        .is_some_and(|saved| saved == week || saved == week.trim_start_matches('W'));
    let record = won
        && (!same_week
            || k > previous["k"].as_i64().unwrap_or(0)
            || (k == previous["k"].as_i64().unwrap_or(0)
                && elapsed < previous["ms"].as_i64().unwrap_or(i64::MAX)));
    let mark = if won && !practice {
        match k {
            9 => Some("lkDanLoi"),
            27 => Some("lkTieuThanh"),
            54 => Some("lkDaiThanh"),
            81 => Some("lkLoiTon"),
            _ => None,
        }
    } else {
        None
    };
    let max_hp = ch["stats"]["maxHp"].as_f64().unwrap_or(1.).max(1.);
    json!({"act":"loiKiep","won":won,"left":left,"k":k,"luyen":practice,
        "ms":elapsed,"hp":(ch["hp"].as_f64().unwrap_or(0.)/max_hp).clamp(0.,1.),
        "res":(ch["lk"]["tl"].as_i64().unwrap_or(0).max(0) as f64*0.0015).min(0.4),
        "rec":record,"tier":if won&&!practice&&k%9==0 {k/9}else{0},"mark":mark,
        "items":if won {json!([{"id":"loiTuy","qty":if practice {6}else{10},"bound":true}])}else{json!([])}})
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct LightningStrike {
    kind: LightningKind,
    warn_at: i64,
    #[serde(default)]
    hit_at: Option<i64>,
    #[serde(default)]
    x: Option<f64>,
    #[serde(default)]
    y: Option<f64>,
}

/// The public catalog supplies counts, radii, spacing and cadence. The
/// server chooses chain direction and uniform rain positions; chasing bolts
/// capture the actual room position only when their own warning begins.
fn lightning_wave(
    kind: LightningKind,
    x: f64,
    y: f64,
    now: i64,
    draw: &mut dyn FnMut() -> f64,
) -> Vec<LightningStrike> {
    let amount = match kind {
        LightningKind::Xich => 5,
        LightningKind::Mua => 7,
        LightningKind::Duoi => 3,
    };
    let angle = draw().clamp(0.0, 1.0) * std::f64::consts::TAU;
    (0..amount)
        .map(|i| {
            let (warn_at, position) = match kind {
                LightningKind::Xich => {
                    let distance = (i as f64 - 2.0) * 1.5;
                    (
                        now,
                        Some((x + angle.cos() * distance, y + angle.sin() * distance)),
                    )
                }
                LightningKind::Mua => {
                    let direction = draw().clamp(0.0, 1.0) * std::f64::consts::TAU;
                    let distance = draw().clamp(0.0, 1.0).sqrt() * 5.0;
                    (
                        now + i * 250,
                        Some((
                            x + direction.cos() * distance,
                            y + direction.sin() * distance,
                        )),
                    )
                }
                LightningKind::Duoi => (now + i * 800, None),
            };
            LightningStrike {
                kind,
                warn_at,
                hit_at: None,
                x: position.map(|p| p.0),
                y: position.map(|p| p.1),
            }
        })
        .collect()
}

fn lightning_guardians(
    ch: &Value,
    player: &PlayerRoomEntity,
    presence: &[(u64, String, f64, f64)],
    characters: &HashMap<u64, Value>,
) -> usize {
    let mut seen = std::collections::HashSet::new();
    presence
        .iter()
        .filter(|(aid, name, x, y)| {
            if *aid == player.account_id
                || !seen.insert(*aid)
                || (player.x - x).hypot(player.y - y) > 12.0
            {
                return false;
            }
            let friend = ch["friends"].as_array().is_some_and(|friends| {
                friends.iter().any(|f| {
                    f.as_str() == Some(name)
                        || f["aid"].as_u64() == Some(*aid)
                        || f["name"].as_str() == Some(name)
                })
            });
            let partner = ch["partner"]
                .as_str()
                .or_else(|| ch["partner"]["name"].as_str());
            let party = ch["svParty"]["members"]
                .as_array()
                .is_some_and(|members| members.iter().any(|v| v.as_u64() == Some(*aid)))
                || ch["party"].as_str().is_some_and(|party| {
                    !party.is_empty()
                        && characters
                            .get(aid)
                            .is_some_and(|other| other["party"] == party)
                });
            friend || partner == Some(name) || party
        })
        .take(3)
        .count()
}

fn record_lightning_clear(ch: &mut Value, cleared: i64, started: i64, now: i64) {
    let week = crate::systems::quest_progress::periods(now).1;
    object(&mut ch["lk"]);
    let previous = ch["lk"]["best"].clone();
    let same_week = previous["wk"]
        .as_str()
        .is_some_and(|saved| saved == week || saved == week.trim_start_matches('W'));
    if !same_week && previous.is_object() {
        // Retain one prior weekly record without recursively nesting history.
        ch["lk"]["last"] = json!({"wk":previous["wk"],"k":previous["k"],"ms":previous["ms"]});
    }
    let elapsed = now.saturating_sub(started).max(0);
    if !same_week
        || cleared > previous["k"].as_i64().unwrap_or(0)
        || (cleared == previous["k"].as_i64().unwrap_or(0)
            && elapsed < previous["ms"].as_i64().unwrap_or(i64::MAX))
    {
        ch["lk"]["best"] = json!({"wk":week,"k":cleared,"ms":elapsed});
    }
}

fn grant_lightning_clear(
    state: &AppState,
    ch: &mut Value,
    trial: &Value,
    qty: i64,
    now: i64,
) -> anyhow::Result<bool> {
    match grant(state, ch, "loiTuy", qty) {
        Ok(()) => Ok(false),
        Err(error) if error.to_string() == "Túi đồ đã đầy." => {
            if ch["mail"].is_null() {
                ch["mail"] = json!([]);
            }
            let receipt = format!(
                "lightning:{}:{}",
                trial["at"].as_i64().unwrap_or(now),
                trial["k"].as_i64().unwrap_or(0)
            );
            let mails = ch["mail"].as_array_mut().context("Hộp thư không hợp lệ.")?;
            if !mails.iter().any(|mail| mail["id"] == receipt) {
                mails.push(
                    json!({"id":receipt,"from":"Lôi Kiếp","subject":"Lôi Kiếp — thưởng vượt kiếp",
                    "body":"Túi đồ đầy, Lôi Tủy được giữ trong thư.","at":now,
                    "expires":now.saturating_add(30*86_400_000),
                    "items":[{"id":"loiTuy","qty":qty,"bound":true}],"claimed":false,"read":false}),
                );
            }
            Ok(true)
        }
        Err(error) => Err(error),
    }
}

/// Runs under the world's existing character lock and save schedule.
pub(crate) fn tick(
    state: &AppState,
    room: &mut MapRoom,
    characters: &mut HashMap<u64, Value>,
    now: i64,
) {
    tick_with_draw(state, room, characters, now, &mut rand::random::<f64>);
}

fn tick_with_draw(
    state: &AppState,
    room: &mut MapRoom,
    characters: &mut HashMap<u64, Value>,
    now: i64,
    draw: &mut dyn FnMut() -> f64,
) {
    let mut packets = Vec::new();
    let presence: Vec<_> = room
        .players
        .values()
        .filter(|p| {
            p.account_id > 0
                && p.hp > 0
                && p.dead_at == 0
                && state
                    .active_sessions
                    .get(&p.account_id)
                    .is_none_or(|s| s.value() == &p.session_id)
                && characters
                    .get(&p.account_id)
                    .is_some_and(|ch| crate::ws::character_matches_room(ch, room))
        })
        .map(|p| (p.account_id, p.name.clone(), p.x, p.y))
        .collect();
    let mut player_patches = serde_json::Map::new();
    for player in room.players.values_mut().filter(|p| p.account_id > 0) {
        if state
            .active_sessions
            .get(&player.account_id)
            .is_some_and(|s| s.value() != &player.session_id)
        {
            continue;
        }
        let guards = characters.get(&player.account_id).map_or(0, |ch| {
            lightning_guardians(ch, player, &presence, characters)
        });
        let Some(ch) = characters.get_mut(&player.account_id) else {
            continue;
        };
        let last = ch["svEnergyTickAt"].as_i64().unwrap_or(now);
        let secs = ((now - last) / 1000).clamp(0, 2);
        if secs > 0 || ch["svEnergyTickAt"].is_null() {
            ch["svEnergyTickAt"] = json!(now);
        }
        if secs > 0
            && player.hp > 0
            && player.dead_at == 0
            && player.meditate
            && character_level(ch) >= 18
        {
            object(&mut ch["tuLuyen"]);
            ch["tuLuyen"]["cn"] =
                json!((ch["tuLuyen"]["cn"].as_i64().unwrap_or(0) + secs).min(100_000));
            if ch["tuLuyen"]["nt"]["lv"].as_i64().unwrap_or(0) > 0
                && ch["svPhapTuong"]["until"].as_i64().unwrap_or(0) <= now
            {
                ch["thanLuc"] = json!((ch["thanLuc"].as_i64().unwrap_or(0) + secs).min(100));
            }
        }
        if character_level(ch) >= 90 && secs > 0 {
            let current = ch["tuVi"].as_i64().unwrap_or(0);
            let prior = ch["svDqTuVi"].as_i64().unwrap_or(current);
            ch["svDqTuVi"] = json!(current);
            let req = ch["tuViReq"].as_i64().unwrap_or(i64::MAX);
            if current >= req && req > 0 {
                object(&mut ch["dq"]);
                let today = (chrono::DateTime::from_timestamp_millis(now)
                    .unwrap_or_else(chrono::Utc::now)
                    + chrono::Duration::hours(7))
                .format("%Y-%m-%d")
                .to_string();
                if ch["dq"]["day"] != today {
                    ch["dq"]["day"] = json!(today);
                    ch["dq"]["got"] = json!(0);
                }
                let tv = (ch["dq"]["tv"].as_i64().unwrap_or(0) + (current - prior).max(0))
                    .min(5_600_000);
                let got = ch["dq"]["got"].as_i64().unwrap_or(0).clamp(0, 8);
                let earned = (tv / 100_000).min(8 - got);
                ch["dq"]["tv"] = json!(tv - earned * 100_000);
                ch["dq"]["got"] = json!(got + earned);
                ch["dq"]["dn"] = json!(ch["dq"]["dn"].as_i64().unwrap_or(0) + earned);
            }
        }
        if !is_lightning_trial(&ch["trial"]) {
            continue;
        }
        let mut trial = ch["trial"].clone();
        ch["hp"] = json!(player.hp);
        if player.hp <= 0
            || player.dead_at > 0
            || trial["map"] != room.map_id
            || now - trial["lastTick"].as_i64().unwrap_or(now) > 5000
        {
            let result = lightning_result(ch, &trial, now, false, player.hp > 0);
            ch["trial"] = Value::Null;
            ch["action"] = json!("");
            if player.hp > 0 {
                player.action.clear();
                player_patches.insert(player.session_id.clone(), json!({"action":""}));
            }
            send_room_msg(&player.tx, "me", json!({"trial":null,"action":""}));
            send_room_msg(&player.tx, "actResult", result);
            continue;
        }
        trial["lastTick"] = json!(now);
        let ends = trial["ends"].as_i64().unwrap_or(i64::MAX);
        let k = trial["lk"]["k"]
            .as_u64()
            .or_else(|| trial["k"].as_u64())
            .unwrap_or(0)
            .min(80) as usize;
        trial["lk"] = json!({"k":k});
        let (kinds, pace) = lightning_pattern(k);
        let mut pending: Vec<LightningStrike> =
            serde_json::from_value(trial["strikes"].clone()).unwrap_or_default();
        // In-flight trials from the previous implementation keep their one
        // already-issued strike; future waves use the full public pattern.
        if let Some(at) = trial["hitAt"].as_i64() {
            pending.push(LightningStrike {
                kind: LightningKind::Duoi,
                warn_at: at - 1100,
                hit_at: Some(at),
                x: Some(trial["x"].as_f64().unwrap_or(player.x)),
                y: Some(trial["y"].as_f64().unwrap_or(player.y)),
            });
            trial.as_object_mut().unwrap().remove("hitAt");
        }
        if now < ends {
            object(&mut trial["waves"]);
            for kind in kinds {
                let next = trial["waves"][kind.name()]
                    .as_i64()
                    .unwrap_or_else(|| trial["next"].as_i64().unwrap_or(now + 3000));
                if now >= next {
                    pending.extend(lightning_wave(*kind, player.x, player.y, now, draw));
                    trial["waves"][kind.name()] =
                        json!(now + (kind.every() as f64 / pace).round() as i64);
                }
            }
        }
        let hp_before = player.hp;
        let mut waiting = Vec::new();
        for mut strike in pending {
            if strike.warn_at > now {
                waiting.push(strike);
                continue;
            }
            if strike.hit_at.is_none() {
                if now >= ends {
                    continue;
                }
                let x = *strike.x.get_or_insert(player.x);
                let y = *strike.y.get_or_insert(player.y);
                strike.hit_at = Some(now + strike.kind.windup());
                packets.push(json!({"k":"tele","from":player.session_id,"x":x,"y":y,
                    "dir":0,"ms":strike.kind.windup(),"shape":{"kind":"circle","radius":strike.kind.radius()},
                    "lk":strike.kind.name(),"el":"kim"}));
            }
            let hit_at = strike.hit_at.unwrap();
            if hit_at > now {
                waiting.push(strike);
                continue;
            }
            if hit_at > ends {
                continue;
            }
            let x = strike.x.unwrap_or(player.x);
            let y = strike.y.unwrap_or(player.y);
            packets.push(json!({"k":"boom","x":x,"y":y,"r":strike.kind.radius(),
                "lk":strike.kind.name(),"el":"kim"}));
            if (player.x - x).hypot(player.y - y) <= strike.kind.radius() {
                let resist = (ch["lk"]["tl"].as_i64().unwrap_or(0).max(0) as f64 * 0.0015).min(0.4);
                let damage = (player.max_hp.max(1) as f64
                    * [0.28, 0.29, 0.30, 0.31, 0.32, 0.33, 0.34, 0.35, 0.37][k % 9]
                    * (1. - resist)
                    * (1. - 0.03 * guards as f64))
                    .round() as i64;
                let actual = damage.max(1).min(player.hp);
                player.hp -= actual;
                ch["hp"] = json!(player.hp);
                packets.push(json!({"k":"hit","to":player.session_id,"dmg":actual,"crit":false}));
                if player.hp == 0 {
                    break;
                }
            }
        }
        trial["strikes"] = json!(waiting);
        if player.hp != hp_before {
            player_patches.insert(player.session_id.clone(), json!({"hp":player.hp}));
        }
        if player.hp == 0 {
            let result = lightning_result(ch, &trial, now, false, false);
            player.dead_at = now;
            player.action = "dead".into();
            ch["trial"] = Value::Null;
            ch["action"] = json!("dead");
            player_patches.insert(player.session_id.clone(), json!({"hp":0,"action":"dead"}));
            send_room_msg(&player.tx, "me", ch.clone());
            send_room_msg(&player.tx, "actResult", result);
            continue;
        }
        if now >= ends {
            let practice = trial["practice"] == true;
            let mut won = ch.clone();
            if let Ok(mailed) =
                grant_lightning_clear(state, &mut won, &trial, if practice { 6 } else { 10 }, now)
            {
                let mut result = lightning_result(ch, &trial, now, true, false);
                result["mail"] = json!(mailed);
                object(&mut won["lk"]);
                if !practice {
                    won["lk"]["n"] =
                        json!((k as i64 + 1).max(won["lk"]["n"].as_i64().unwrap_or(0)));
                }
                sync_progression_milestones(&mut won);
                record_lightning_clear(
                    &mut won,
                    k as i64 + 1,
                    trial["at"].as_i64().unwrap_or(now),
                    now,
                );
                won["trial"] = Value::Null;
                won["action"] = json!("");
                *ch = won;
                player.action.clear();
                player_patches.insert(
                    player.session_id.clone(),
                    json!({"hp":player.hp,"action":""}),
                );
                state.recalculate_character_stats(ch);
                send_room_msg(&player.tx, "me", ch.clone());
                send_room_msg(&player.tx, "actResult", result);
                if mailed {
                    let list = ch["mail"].as_array().cloned().unwrap_or_default();
                    let unread = list.iter().filter(|mail| mail["read"] != true).count();
                    send_room_msg(&player.tx, "mail", json!({"list":list,"unread":unread}));
                }
            } else {
                // Preserve the completed trial's updated checkpoint while an
                // invalid reward/mail record is corrected; do not turn a
                // retryable payout problem into a disconnect failure.
                ch["trial"] = trial;
            }
            continue;
        }
        ch["trial"] = trial;
        send_room_msg(
            &player.tx,
            "me",
            json!({"trial":ch["trial"],"hp":player.hp,"tuLuyen":ch["tuLuyen"],"thanLuc":ch["thanLuc"]}),
        );
    }
    if !packets.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"msg","type":"fx","data":packets}));
    }
    if !player_patches.is_empty() {
        broadcast_room_packet(room, &json!({"_op":"patch","players":player_patches}));
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn character() -> Value {
        json!({"realm":10,"layer":9,"sect":"thaiHu","linhThach":1_000_000_000,"wallet":{"ngoc":2000},"inventory":[],"equipment":{},"stats":{"maxHp":1000},"hp":1000,"tuLuyen":{},"skills":{},"map":"lacPhong"})
    }
    #[test]
    fn core_skill_cap_matches_client_realm_progression() {
        let skill = json!({"maxLevel":20});
        assert_eq!(core_skill_cap(&skill, 0), 10);
        assert_eq!(core_skill_cap(&skill, 1), 10);
        assert_eq!(core_skill_cap(&skill, 3), 10);
        assert_eq!(core_skill_cap(&skill, 6), 16);
        assert_eq!(core_skill_cap(&skill, 8), 20);
        assert_eq!(core_skill_cap(&skill, 12), 20);
        assert_eq!(core_skill_cap(&json!({"maxLevel":12}), 12), 12);
    }

    #[test]
    fn early_realm_recommendation_accepts_first_core_ranks_and_syncs_passive() {
        let state = crate::state::test_support::state();
        // Realm 1 / layer 3 is character level 11: the client suggestion is
        // core0:3 + kimThan:2 (12 total Tâm Pháp points).
        let mut ch = json!({
            "sect":"tinhLien", "realm":1, "layer":3,
            "tamPhap":{"pages":[{}],"cur":0,"free":true},
            "skills":{}
        });
        let mut draw = || 0.5;
        assert!(action(
            &state,
            &mut ch,
            "tpApply",
            &json!({"add":{"core0":3,"kimThan":2}}),
            "2026-11-29",
            1_795_438_800_000,
            &mut draw,
        )
        .is_ok());
        assert_eq!(ch["tamPhap"]["pages"][0], json!({"core0":3,"kimThan":2}));
        let passive = passive_ids(&state, &ch)[0].clone();
        assert_eq!(ch["skills"][passive], 10);
    }
    #[test]
    fn lightning_weekly_best_uses_real_clear_stage_time_and_bounded_history() {
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T12:00:00+07:00")
            .unwrap()
            .timestamp_millis();
        let mut ch = character();
        record_lightning_clear(&mut ch, 8, now - 60_080, now);
        let week = crate::systems::quest_progress::periods(now).1;
        assert_eq!(ch["lk"]["best"], json!({"wk":week,"k":8,"ms":60_080}));
        record_lightning_clear(&mut ch, 7, now - 1000, now);
        record_lightning_clear(&mut ch, 8, now - 60_100, now);
        assert_eq!(ch["lk"]["best"]["ms"], 60_080);
        record_lightning_clear(&mut ch, 8, now - 60_000, now);
        assert_eq!(ch["lk"]["best"]["ms"], 60_000);
        let prior = ch["lk"]["best"].clone();
        record_lightning_clear(&mut ch, 1, now + 86_400_000 - 1000, now + 86_400_000);
        assert_eq!(ch["lk"]["last"], prior);
        assert_eq!(ch["lk"]["best"]["k"], 1);
        assert!(ch["lk"]["last"].get("last").is_none());
    }

    #[test]
    fn lightning_native_completion_records_weekly_clear_once_including_practice() {
        let state = crate::state::test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T12:00:00+07:00")
            .unwrap()
            .timestamp_millis();
        for practice in [false, true] {
            let (tx, _rx) = tokio::sync::mpsc::unbounded_channel();
            let mut player = crate::state::test_support::player(1, tx);
            player.hp = 1000;
            player.max_hp = 1000;
            let mut room = MapRoom {
                room_id: "room_lacPhong_1".into(),
                map_id: "lacPhong".into(),
                line: 1,
                players: HashMap::from([("test".into(), player)]),
                monsters: HashMap::new(),
                zones: HashMap::new(),
                next_short_n: 0,
                skill_pulses: Vec::new(),
                arena: None,
            };
            let mut ch = character();
            ch["lk"] = json!({"n":5});
            ch["trial"] = json!({"lk":true,"k":5,"at":now-60_000,"ends":now,
                "lastTick":now-80,"map":"lacPhong","practice":practice});
            let mut characters = HashMap::from([(1, ch)]);
            tick(&state, &mut room, &mut characters, now);
            assert!(characters[&1]["trial"].is_null());
            assert_eq!(characters[&1]["lk"]["n"], if practice { 5 } else { 6 });
            assert_eq!(characters[&1]["lk"]["best"]["k"], 6);
            assert_eq!(characters[&1]["lk"]["best"]["ms"], 60_000);
            let before = characters[&1].clone();
            tick(&state, &mut room, &mut characters, now);
            assert_eq!(characters[&1], before);
        }
    }
    #[test]
    fn constellation_pity_and_resources_are_real_and_atomic() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["tt"] = json!({"wp":39});
        action(
            &state,
            &mut ch,
            "ttDraw",
            &json!({"n":1,"free":true}),
            "2026-11-27",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(ch["tt"]["wp"], 0);
        assert!(
            ch["tt"]["at"].is_null(),
            "drawing does not change rank attainment time"
        );
        assert_eq!(owned_material(&ch, "tinhDang"), 30);
        assert_eq!(owned_material(&ch, "tinhTuy"), 30);
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "ttDraw",
            &json!({"n":1,"free":true}),
            "2026-11-27",
            100_000,
            &mut || 0.
        )
        .is_err());
        assert_eq!(ch, before);
        action(
            &state,
            &mut ch,
            "ttLight",
            &json!({"ph":"thanhLong","k":4}),
            "2026-11-27",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(ch["tt"]["n"]["thanhLong"], 4);
        assert_eq!(ch["tt"]["at"], 100_000);
        assert_eq!(owned_material(&ch, "tinhDang"), 18);
        action(
            &state,
            &mut ch,
            "ttLuc",
            &json!({"n":1}),
            "2026-11-27",
            100_080,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(owned_material(&ch, "tinhTuy"), 26);
        assert_eq!(ch["tt"]["at"], 100_080);
        assert!(modifiers(&ch)["patkPct"] > 0.);
    }
    #[test]
    fn tam_phap_checks_whole_tree_refunds_and_active_page() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        action(
            &state,
            &mut ch,
            "tpApply",
            &json!({"add":{"satY":8,"baoTam":8,"cuongKich":8}}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(modifiers(&ch)["patkPct"], 0.048);
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "tpRefund",
            &json!({"id":"satY"}),
            "d",
            100_000,
            &mut || 0.
        )
        .is_ok());
        ch = before.clone();
        ch["tamPhap"]["pages"][0]["satY"] = json!(1);
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "tpRefund",
            &json!({"id":"satY"}),
            "d",
            100_000,
            &mut || 0.
        )
        .is_err());
        assert_eq!(ch, before);
        action(
            &state,
            &mut ch,
            "tpBuyPage",
            &json!({}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        action(
            &state,
            &mut ch,
            "tpPage",
            &json!({"i":1}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(modifiers(&ch).get("patkPct").copied().unwrap_or(0.), 0.);
        assert_eq!(ch["wallet"]["ngoc"], 1700);
    }
    #[test]
    fn dao_qua_and_legend_validate_gates_and_spend_owned_materials() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        action(
            &state,
            &mut ch,
            "dqPick",
            &json!({"i":0,"b":"sat"}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        ch["dq"]["dn"] = json!(4);
        action(
            &state,
            &mut ch,
            "dqUp",
            &json!({}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(ch["dq"]["vi"], 1);
        assert_eq!(ch["dq"]["dn"], 0);
        action(
            &state,
            &mut ch,
            "legendPick",
            &json!({"id":"lg_lyMoUyen"}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(ch["skills"]["lg_lyMoUyen"], 1);
        grant(&state, &mut ch, "honAnLyMoUyen", 30).unwrap();
        action(
            &state,
            &mut ch,
            "legendUp",
            &json!({}),
            "d",
            100_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(ch["legend"]["lv"]["lg_lyMoUyen"], 2);
        assert_eq!(owned_material(&ch, "honAnLyMoUyen"), 0);
        let before = ch.clone();
        assert!(action(
            &state,
            &mut ch,
            "legendPick",
            &json!({"id":"lg_vuongLam"}),
            "d",
            100_001,
            &mut || 0.
        )
        .is_err());
        assert_eq!(ch, before);
    }
    #[test]
    fn combat_energy_has_real_source_cap_and_hit_cooldown() {
        let mut ch = character();
        ch["tuLuyen"]["nt"] = json!({"lv":1});
        gain_combat_energy(&mut ch, 10_000);
        gain_combat_energy(&mut ch, 10_001);
        assert_eq!(ch["thanLuc"], 4);
        assert_eq!(ch["tuLuyen"]["cn"], 1);
        for i in 1..40 {
            gain_combat_energy(&mut ch, 10_000 + i * 1000);
        }
        assert_eq!(ch["thanLuc"], 100);
    }
}
