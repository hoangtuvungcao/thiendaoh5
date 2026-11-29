//! Pets use the shipped species/skill tables. All ownership, food, donor and
//! capacity checks run in the same durable transaction as their mutation.
use super::super::{
    combat::SkillPulse,
    combat_effects as effects,
    inventory_smith::{character_level, insert_owned_item, pay_cost},
};
use crate::state::{AppState, MapRoom, PersistentDb};
use crate::ws::{
    broadcast_room_packet, character_matches_room, reject_action, send_room_msg,
    serialize_player_entity,
};
use anyhow::{anyhow, ensure, Result};
use rand::Rng;
use serde_json::{json, Value};
use std::{
    collections::{HashMap, HashSet},
    sync::Arc,
};
use tokio::sync::{mpsc, RwLock};

#[path = "companion_equipment.rs"]
mod equipment;

fn catalog() -> &'static Value {
    crate::catalog::document("tkl_companion_public")
}
fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn normalize(ch: &mut Value) {
    object(&mut ch["pets"]);
    for key in ["list", "guard", "book", "skins"] {
        if !ch["pets"][key].is_array() {
            ch["pets"][key] = json!([]);
        }
    }
}
fn pet_index(ch: &Value, uid: &str) -> Result<usize> {
    ch["pets"]["list"]
        .as_array()
        .and_then(|v| v.iter().position(|p| p["uid"] == uid))
        .ok_or_else(|| anyhow!("Không sở hữu linh thú này."))
}
fn active(ch: &Value) -> Option<&Value> {
    let uid = ch["pets"]["out"].as_str()?;
    ch["pets"]["list"]
        .as_array()?
        .iter()
        .find(|p| p["uid"] == uid)
}
pub(super) fn room_pet(ch: &Value) -> String {
    active(ch)
        .map(|p| {
            format!(
                "{}:{}:{}:{}",
                p["uid"].as_str().unwrap_or(""),
                p["sp"].as_str().unwrap_or(""),
                p["lv"].as_i64().unwrap_or(1),
                p["look"].as_str().unwrap_or("")
            )
        })
        .unwrap_or_default()
}
fn cap(p: &Value) -> usize {
    1 + usize::from(p["apt"].as_i64().unwrap_or(1) >= 3)
        + usize::from(p["apt"].as_i64().unwrap_or(1) >= 5)
        + usize::from(p["star"].as_i64().unwrap_or(0) >= 5)
}
fn xp(lv: i64) -> i64 {
    (10 + lv * lv * 3).max(10)
}
fn skill_lv(p: &Value, id: &str) -> i64 {
    p["skillLv"][id].as_i64().unwrap_or(1).clamp(1, 3)
}
fn busy(ch: &Value, p: &Value) -> bool {
    p["lock"] == true
        || ch["pets"]["out"] == p["uid"]
        || ch["pets"]["guard"]
            .as_array()
            .is_some_and(|v| v.contains(&p["uid"]))
}

// Shipped tinhVuc Us/Hs: harmless setters and dismissal remain usable while
// dead/busy; summons require life, resource-consuming growth requires free state.
fn action_policy(cmd: &str) -> &'static str {
    match cmd {
        "petOut" | "petDeploy" | "petName" | "petGuard" | "petLock" | "swordKq" | "allyList"
        | "allyDismiss" => "any",
        "allyCall" => "alive",
        _ => "free",
    }
}

fn check_action_policy(ch: &Value, cmd: &str) -> Result<()> {
    let policy = action_policy(cmd);
    if policy == "any" {
        return Ok(());
    }
    ensure!(
        ch["hp"].as_i64().unwrap_or(1) > 0 && ch["action"] != "dead",
        "Đang tử trận."
    );
    if policy == "free" {
        ensure!(
            !matches!(ch["action"].as_str(), Some("breakthrough" | "tribulation")),
            "Đang bận, không thể thực hiện."
        );
        ensure!(
            match &ch["trial"] {
                Value::Null | Value::Bool(false) => true,
                Value::Number(n) => n.as_f64() == Some(0.0),
                Value::String(s) => s.is_empty(),
                _ => false,
            },
            "Không thể thực hiện trong thử luyện."
        );
    }
    Ok(())
}
fn book(ch: &mut Value, sp: &str) {
    if !ch["pets"]["book"].as_array().unwrap().contains(&json!(sp)) {
        ch["pets"]["book"].as_array_mut().unwrap().push(json!(sp));
    }
}
fn hatch(ch: &mut Value, sp: Option<&str>) -> Result<()> {
    normalize(ch);
    ensure!(
        ch["pets"]["list"].as_array().unwrap().len()
            < 10 + ch["pets"]["extra"].as_u64().unwrap_or(0).min(10) as usize,
        "Đã hết chỗ nuôi linh thú."
    );
    let species = if let Some(id) = sp {
        ensure!(
            catalog()["species"][id].is_object(),
            "Linh thú không hợp lệ."
        );
        id.to_owned()
    } else {
        let list = catalog()["species"]
            .as_object()
            .unwrap()
            .values()
            .filter(|d| d["tier"].is_null())
            .collect::<Vec<_>>();
        let total = list
            .iter()
            .map(|d| d["weight"].as_f64().unwrap_or(1.0))
            .sum::<f64>();
        let mut draw = rand::thread_rng().gen_range(0.0..total);
        list.iter()
            .find(|d| {
                draw -= d["weight"].as_f64().unwrap_or(1.0);
                draw < 0.0
            })
            .unwrap_or(&list[0])["id"]
            .as_str()
            .unwrap()
            .to_owned()
    };
    let apt = if catalog()["species"][&species]["tier"] == "than" {
        4
    } else {
        let r = rand::thread_rng().gen_range(0.0..100.0);
        if r < 56.0 {
            1
        } else if r < 87.0 {
            2
        } else if r < 98.0 {
            3
        } else if r < 99.8 {
            4
        } else {
            5
        }
    };
    let uid = uuid::Uuid::new_v4().to_string();
    ch["pets"]["list"].as_array_mut().unwrap().push(
        json!({"uid":uid,"sp":species,"apt":apt,"lv":1,"exp":0,"star":0,"skills":[],"skillLv":{}}),
    );
    book(ch, &species);
    if ch["pets"]["out"].as_str().is_none_or(str::is_empty) {
        ch["pets"]["out"] = json!(uid);
    }
    Ok(())
}
fn learn(ch: &mut Value, i: usize, id: &str, slot: Option<usize>) -> Result<()> {
    ensure!(catalog()["skills"][id].is_object(), "Thú thư không hợp lệ.");
    let p = &ch["pets"]["list"][i];
    let mut skills = p["skills"].as_array().cloned().unwrap_or_default();
    let old = skills.iter().position(|v| v == id);
    if old.is_some() {
        ensure!(skill_lv(p, id) < 3, "Kỹ năng linh thú đã tối đa.");
    } else if let Some(slot) = slot {
        ensure!(
            slot < skills.len() && slot < cap(p),
            "Ô kỹ năng không hợp lệ."
        );
    } else {
        ensure!(skills.len() < cap(p), "Cần chọn một kỹ năng để thay thế.");
    }
    pay_cost(ch, 0, &[(&format!("thuThu_{id}"), 1)])?;
    let p = &mut ch["pets"]["list"][i];
    object(&mut p["skillLv"]);
    if old.is_some() {
        let lv = skill_lv(p, id);
        p["skillLv"][id] = json!(lv + 1);
    } else {
        if let Some(slot) = slot {
            if let Some(old) = skills[slot].as_str() {
                p["skillLv"].as_object_mut().unwrap().remove(old);
            }
            skills[slot] = json!(id);
        } else {
            skills.push(json!(id));
        }
        p["skills"] = json!(skills);
        p["skillLv"][id] = json!(1);
    }
    Ok(())
}

pub(super) fn use_item(
    state: &AppState,
    ch: &mut Value,
    id: &str,
    n: i64,
    now: i64,
) -> Result<bool> {
    if !(matches!(id, "thuNoan" | "duongThuDan" | "thuHonThach")
        || id.starts_with("noan_")
        || id.starts_with("thuThu_")
        || id.starts_with("kiemPho_")
        || id.starts_with("petSkin_"))
    {
        return Ok(false);
    }
    ensure!((1..=99).contains(&n), "Số lượng không hợp lệ.");
    normalize(ch);
    if id == "thuNoan" || id.starts_with("noan_") {
        for _ in 0..n {
            pay_cost(ch, 0, &[(id, 1)])?;
            hatch(ch, id.strip_prefix("noan_"))?;
        }
    } else if let Some(skill) = id.strip_prefix("thuThu_") {
        let uid = ch["pets"]["out"].as_str().unwrap_or("");
        let i = pet_index(ch, uid)?;
        for _ in 0..n {
            learn(ch, i, skill, None)?;
        }
    } else if let Some(skin) = id.strip_prefix("kiemPho_") {
        ensure!(
            n == 1
                && state.mechanics_raw["flyingSwords"]
                    .as_array()
                    .is_some_and(|v| v.iter().any(|v| v["id"] == skin)),
            "Kiếm phổ không hợp lệ."
        );
        object(&mut ch["sword"]);
        if !ch["sword"]["owned"].is_array() {
            ch["sword"]["owned"] = json!([]);
        }
        ensure!(
            !ch["sword"]["owned"]
                .as_array()
                .unwrap()
                .contains(&json!(skin)),
            "Đã lĩnh ngộ kiếm phổ này."
        );
        pay_cost(ch, 0, &[(id, 1)])?;
        ch["sword"]["owned"]
            .as_array_mut()
            .unwrap()
            .push(json!(skin));
        ch["sword"]["skins"] = ch["sword"]["owned"].clone();
    } else if let Some(look) = id.strip_prefix("petSkin_") {
        ensure!(
            n == 1 && catalog()["looks"][look].is_object(),
            "Ngoại hình linh thú không hợp lệ."
        );
        ensure!(
            !ch["pets"]["skins"]
                .as_array()
                .unwrap()
                .contains(&json!(look)),
            "Đã sở hữu ngoại hình này."
        );
        pay_cost(ch, 0, &[(id, 1)])?;
        ch["pets"]["skins"]
            .as_array_mut()
            .unwrap()
            .push(json!(look));
    } else {
        let uid = ch["pets"]["out"].as_str().unwrap_or("").to_owned();
        let i = pet_index(ch, &uid)?;
        let master = character_level(ch).max(1);
        for _ in 0..n {
            if id == "duongThuDan" {
                let p = &ch["pets"]["list"][i];
                ensure!(
                    p["lv"].as_i64().unwrap_or(1) < master,
                    "Linh thú không thể vượt cấp chủ nhân."
                );
                let gain = (xp(p["lv"].as_i64().unwrap_or(1)) + 1) / 2;
                pay_cost(ch, 0, &[(id, 1)])?;
                let p = &mut ch["pets"]["list"][i];
                let mut exp = p["exp"].as_i64().unwrap_or(0) + gain;
                let mut lv = p["lv"].as_i64().unwrap_or(1);
                while lv < master && exp >= xp(lv) {
                    exp -= xp(lv);
                    lv += 1;
                }
                p["lv"] = json!(lv);
                p["exp"] = json!(exp.min(xp(lv)));
            } else {
                let apt = ch["pets"]["list"][i]["apt"].as_i64().unwrap_or(1);
                ensure!(apt < 5, "Tư chất đã đạt Thần.");
                pay_cost(ch, 2000, &[(id, 1)])?;
                let p = &mut ch["pets"]["list"][i];
                let tried = p["aptTry"].as_i64().unwrap_or(0) + 1;
                let pity = [0, 1, 5, 10, 50][apt as usize];
                if tried >= pity
                    || rand::thread_rng().gen_bool([0.0, 1.0, 0.4, 0.2, 0.04][apt as usize])
                {
                    p["apt"] = json!(apt + 1);
                    p["aptTry"] = json!(0);
                } else {
                    p["aptTry"] = json!(tried);
                }
            }
        }
    }
    let _ = now;
    state.recalculate_character_stats(ch);
    Ok(true)
}

fn transaction(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    cmd: &str,
    data: &Value,
    now: i64,
) -> Result<Value> {
    let ch = db
        .characters
        .get_mut(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    normalize(ch);
    check_action_policy(ch, cmd)?;
    if cmd == "petGift" {
        ensure!(
            character_level(ch) >= 9 && ch["pets"]["gift"] != true,
            "Chưa đủ cấp hoặc đã nhận noãn tân thủ."
        );
        hatch(ch, Some("ngocTho"))?;
        ch["pets"]["gift"] = json!(true);
    } else if cmd == "petSlotBuy" {
        let extra = ch["pets"]["extra"].as_u64().unwrap_or(0);
        ensure!(
            extra < 10 && data["at"].as_u64() == Some(extra),
            "Số ô đã thay đổi."
        );
        let price = [80, 100, 150, 200, 250, 300, 400, 500, 650, 800][extra as usize];
        let bal = ch["wallet"]["ngoc"].as_i64().unwrap_or(0);
        ensure!(bal >= price, "Không đủ Ngọc.");
        ch["wallet"]["ngoc"] = json!(bal - price);
        ch["pets"]["extra"] = json!(extra + 1);
        super::super::liveops::record_spend(state, ch, price, now);
    } else if cmd == "swordKq" {
        let level = ch["sword"]["lv"]
            .as_i64()
            .filter(|level| (1..=9_007_199_254_740_991).contains(level))
            .ok_or_else(|| anyhow!("Chưa mở Phi Kiếm."))?;
        ensure!(character_level(ch) >= 15, "Phi kiếm mở từ cấp 15.");
        let tier = data["tier"]
            .as_u64()
            .filter(|n| *n < 5)
            .ok_or_else(|| anyhow!("Bậc Kiếm Quyết không hợp lệ."))?;
        let pick = data["pick"]
            .as_u64()
            .filter(|n| *n < 3)
            .ok_or_else(|| anyhow!("Kiếm Quyết không hợp lệ."))?;
        ensure!(
            tier <= ((level - 1) / 10).min(4) as u64,
            "Chưa mở bậc Kiếm Quyết."
        );
        if !ch["sword"]["kq"].is_array() {
            ch["sword"]["kq"] = json!([null, null, null, null, null]);
        }
        // Public kqNote: choosing and changing Kiếm Quyết is free. Old
        // characters may have a shorter choice array; extend before indexing.
        ch["sword"]["kq"]
            .as_array_mut()
            .unwrap()
            .resize(5, Value::Null);
        ch["sword"]["kq"][tier as usize] = json!(pick);
    } else if cmd == "petRelease" {
        let uids = data["uids"]
            .as_array()
            .ok_or_else(|| anyhow!("Danh sách không hợp lệ."))?;
        ensure!(
            !uids.is_empty() && uids.len() <= 20,
            "Số linh thú không hợp lệ."
        );
        let mut seen = HashSet::new();
        let mut refunds = 0;
        for uid in uids {
            let uid = uid
                .as_str()
                .ok_or_else(|| anyhow!("Linh thú không hợp lệ."))?;
            ensure!(seen.insert(uid.to_owned()), "Linh thú bị trùng.");
            let i = pet_index(ch, uid)?;
            let p = &ch["pets"]["list"][i];
            ensure!(
                !busy(ch, p),
                "Linh thú đang khóa hoặc đang theo hầu/trấn thủ."
            );
            refunds += 1 + p["lv"].as_i64().unwrap_or(1) / 10;
        }
        ch["pets"]["list"]
            .as_array_mut()
            .unwrap()
            .retain(|p| !p["uid"].as_str().is_some_and(|s| seen.contains(s)));
        insert_owned_item(
            state,
            ch,
            json!({"id":"duongThuDan","qty":refunds,"bound":true}),
        )
        .map_err(anyhow::Error::msg)?;
    } else {
        let uid = data["uid"]
            .as_str()
            .or_else(|| data["id"].as_str())
            .or_else(|| data["dst"].as_str())
            .unwrap_or("")
            .to_owned();
        if cmd == "petOut" || cmd == "petDeploy" {
            if !uid.is_empty() {
                pet_index(ch, &uid)?;
                ch["pets"]["guard"]
                    .as_array_mut()
                    .unwrap()
                    .retain(|v| v != &uid);
            }
            ch["pets"]["out"] = json!(uid);
        } else {
            let i = pet_index(ch, &uid)?;
            let p = ch["pets"]["list"][i].clone();
            match cmd {
                "petName" => {
                    let name = data["name"].as_str().unwrap_or("").trim();
                    ensure!(
                        name.chars().count() <= 12
                            && name
                                .chars()
                                .all(|c| c.is_alphanumeric() || c == ' ' || c == '_'),
                        "Tên linh thú tối đa 12 ký tự, chỉ chữ và số."
                    );
                    ch["pets"]["list"][i]["name"] = json!(name);
                }
                "petLock" => ch["pets"]["list"][i]["lock"] = json!(data["on"] == true),
                "petGuard" => {
                    ch["pets"]["guard"]
                        .as_array_mut()
                        .unwrap()
                        .retain(|v| v != &uid);
                    if data["on"] == true {
                        ensure!(
                            ch["pets"]["out"] != uid
                                && ch["pets"]["guard"].as_array().unwrap().len() < 2,
                            "Chỉ hai linh thú trấn thủ và không thể là thú theo hầu."
                        );
                        let used = ch["pets"]["guard"]
                            .as_array()
                            .unwrap()
                            .iter()
                            .chain(std::iter::once(&ch["pets"]["out"]));
                        ensure!(
                            !used
                                .filter_map(Value::as_str)
                                .filter_map(|u| pet_index(ch, u).ok())
                                .any(|j| ch["pets"]["list"][j]["sp"] == p["sp"]),
                            "Thú theo hầu và trấn thủ phải khác loài."
                        );
                        ch["pets"]["guard"].as_array_mut().unwrap().push(json!(uid));
                    }
                }
                "petLearn" => {
                    let book = data["book"].as_str().unwrap_or("");
                    let id = ch["inventory"]
                        .as_array()
                        .into_iter()
                        .flatten()
                        .find(|s| s["uid"] == book)
                        .and_then(|s| s["id"].as_str())
                        .and_then(|s| s.strip_prefix("thuThu_"))
                        .ok_or_else(|| anyhow!("Không sở hữu thú thư này."))?
                        .to_owned();
                    learn(ch, i, &id, data["slot"].as_u64().map(|n| n as usize))?;
                }
                "petForget" => {
                    let id = data["skill"].as_str().unwrap_or("");
                    ensure!(
                        p["skills"]
                            .as_array()
                            .is_some_and(|v| v.contains(&json!(id))),
                        "Linh thú chưa học kỹ năng này."
                    );
                    ch["pets"]["list"][i]["skills"]
                        .as_array_mut()
                        .unwrap()
                        .retain(|v| v != id);
                    if let Some(o) = ch["pets"]["list"][i]["skillLv"].as_object_mut() {
                        o.remove(id);
                    }
                }
                "petEvolve" => {
                    ensure!(
                        p["evo"] != true
                            && p["star"].as_i64().unwrap_or(0) >= 5
                            && p["apt"].as_i64().unwrap_or(0) >= 4
                            && p["lv"].as_i64().unwrap_or(0) >= 60,
                        "Hóa Hình cần cấp 60, tư chất Tuyệt và 5 sao."
                    );
                    pay_cost(ch, 0, &[("thuNoan", 5), ("thuLinhChau", 30)])?;
                    ch["pets"]["list"][i]["evo"] = json!(true);
                }
                "petStar" => {
                    let star = p["star"].as_i64().unwrap_or(0);
                    ensure!(star < 5, "Linh thú đã tối đa sao.");
                    let food = data["food"].as_str().unwrap_or("");
                    let j = pet_index(ch, food)?;
                    let donor = ch["pets"]["list"][j].clone();
                    ensure!(
                        j != i && !busy(ch, &donor),
                        "Không thể dùng linh thú khóa hoặc đang theo hầu/trấn thủ."
                    );
                    ensure!(
                        catalog()["species"][p["sp"].as_str().unwrap_or("")]["tier"].is_null()
                            || p["sp"] == donor["sp"],
                        "Dị thú/Thần thú cần đồng loại."
                    );
                    pay_cost(ch, 0, &[("thuLinhChau", [2, 4, 6, 9, 12][star as usize])])?;
                    ch["pets"]["list"][i]["star"] = json!(star + 1);
                    ch["pets"]["list"].as_array_mut().unwrap().remove(j);
                }
                "petInherit" => {
                    let src = data["src"].as_str().unwrap_or("");
                    let j = pet_index(ch, src)?;
                    let donor = ch["pets"]["list"][j].clone();
                    ensure!(
                        i != j && !busy(ch, &donor) && p["lock"] != true,
                        "Linh thú đang khóa hoặc đang theo hầu/trấn thủ."
                    );
                    pay_cost(ch, 50000, &[])?;
                    let star = if catalog()["species"][p["sp"].as_str().unwrap_or("")]["tier"]
                        .is_null()
                        || p["sp"] == donor["sp"]
                    {
                        p["star"]
                            .as_i64()
                            .unwrap_or(0)
                            .max(donor["star"].as_i64().unwrap_or(0) - 1)
                    } else {
                        p["star"].as_i64().unwrap_or(0)
                    };
                    let dst = &mut ch["pets"]["list"][i];
                    dst["star"] = json!(star);
                    dst["lv"] = json!(p["lv"]
                        .as_i64()
                        .unwrap_or(1)
                        .max(donor["lv"].as_i64().unwrap_or(1)));
                    let mut skills = Vec::new();
                    let mut levels = json!({});
                    for source in [&donor, &p] {
                        for skill in source["skills"]
                            .as_array()
                            .into_iter()
                            .flatten()
                            .filter_map(Value::as_str)
                        {
                            if !skills.contains(&json!(skill)) && skills.len() < cap(dst) {
                                skills.push(json!(skill));
                            }
                            if skills.contains(&json!(skill)) {
                                levels[skill] = json!(levels[skill]
                                    .as_i64()
                                    .unwrap_or(1)
                                    .max(skill_lv(source, skill)));
                            }
                        }
                    }
                    dst["skills"] = json!(skills);
                    dst["skillLv"] = levels;
                    ch["pets"]["list"].as_array_mut().unwrap().remove(j);
                }
                "petLook" => {
                    let look = data["look"].as_str().unwrap_or("");
                    ensure!(
                        look.is_empty()
                            || ch["pets"]["skins"]
                                .as_array()
                                .unwrap()
                                .contains(&json!(look)),
                        "Chưa sở hữu ngoại hình này."
                    );
                    ch["pets"]["list"][i]["look"] = json!(look);
                }
                "petFeed" => {
                    ensure!(
                        data.get("item")
                            .is_none_or(|item| item.as_str() == Some("duongThuDan")),
                        "Thức ăn linh thú không hợp lệ."
                    );
                    let old = ch["pets"]["out"].clone();
                    ch["pets"]["out"] = json!(uid);
                    use_item(state, ch, "duongThuDan", 1, now)?;
                    ch["pets"]["out"] = old;
                }
                _ => return Err(anyhow!("Thao tác linh thú không hợp lệ.")),
            }
        }
    }
    state.recalculate_character_stats(ch);
    Ok(ch.clone())
}

fn relation(a: &Value, b: &Value) -> Option<&'static str> {
    if a["partner"] == b["name"] {
        Some("partner")
    } else if a["friends"]
        .as_array()
        .is_some_and(|v| v.iter().any(|f| f["name"] == b["name"]))
    {
        Some("friend")
    } else if a["guild"]
        .as_str()
        .is_some_and(|s| !s.is_empty() && b["guild"] == s)
    {
        Some("guild")
    } else {
        None
    }
}
fn ally_rows(db: &PersistentDb, who: u64) -> Vec<Value> {
    let Some(a) = db.characters.get(&who) else {
        return vec![];
    };
    db.characters.iter().filter(|(id,b)|**id!=who&&character_level(b)>=9&&relation(a,b).is_some()).map(|(id,b)|json!({"aid":id,"name":b["name"],"gender":b["appearance"]["gender"],"sect":b["sect"],"realm":b["realm"],"layer":b["layer"],"kind":relation(a,b),"power":b["stats"]["power"].as_i64().unwrap_or_else(||b["stats"]["patk"].as_i64().unwrap_or(1)+b["stats"]["matk"].as_i64().unwrap_or(1))})).collect()
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if equipment::handle(state, room_arc, sid, who, tx, cmd, data).await {
        return true;
    }
    let pet = matches!(
        cmd,
        "petGift"
            | "petSlotBuy"
            | "petRelease"
            | "petOut"
            | "petDeploy"
            | "petName"
            | "petLock"
            | "petGuard"
            | "petLearn"
            | "petForget"
            | "petEvolve"
            | "petStar"
            | "petInherit"
            | "petLook"
            | "petFeed"
            | "swordKq"
    );
    if !pet && !matches!(cmd, "allyList" | "allyCall" | "allyDismiss") {
        return false;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let policy = action_policy(cmd);
    let mut room = room_arc.write().await;
    let Some(player) = room
        .players
        .get(sid)
        .filter(|p| {
            p.account_id == who
                && p.session_id == sid
                && p.tx.same_channel(tx)
                && !p.tx.is_closed()
                && (policy == "any" || (p.hp > 0 && p.dead_at == 0 && p.action != "dead"))
        })
        .cloned()
    else {
        reject_action(tx, "Phiên nhân vật không hợp lệ.");
        return true;
    };
    if state
        .active_sessions
        .get(&who)
        .is_some_and(|s| s.value() != sid)
    {
        return true;
    }
    if cmd == "allyList" {
        let db = state.db.read().await;
        let Some(ch) = db
            .characters
            .get(&who)
            .filter(|ch| character_matches_room(ch, &room))
        else {
            reject_action(tx, "Bản đồ đã thay đổi.");
            return true;
        };
        send_room_msg(
            tx,
            "allies",
            json!({"list":ally_rows(&db,who),"active":ch["svAlly"],"day":ch["allyDay"]}),
        );
        return true;
    }
    if policy == "free" && matches!(player.action.as_str(), "breakthrough" | "tribulation") {
        reject_action(tx, "Đang bận, không thể thực hiện.");
        return true;
    }
    // Keep combat and travel from invalidating the live vitals or publishing
    // a newer patch before this commit's canonical acknowledgment.
    let result = state
        .mutate_persisted_finalized(
            |db| {
                ensure!(
                    state
                        .active_sessions
                        .get(&who)
                        .is_none_or(|active| active.value() == sid),
                    "Phiên nhân vật đã thay đổi."
                );
                let ch = db
                    .characters
                    .get_mut(&who)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                ensure!(character_matches_room(ch, &room), "Bản đồ đã thay đổi.");
                check_action_policy(ch, cmd)?;
                ch["hp"] = json!(player.hp);
                ch["mp"] = json!(player.mp);
                if pet {
                    transaction(state, db, who, cmd, data, now)?;
                } else if cmd == "allyDismiss" {
                    db.characters.get_mut(&who).unwrap()["svAlly"] = Value::Null;
                } else {
                    let name = data["name"].as_str().unwrap_or("");
                    let target = db
                        .characters
                        .iter()
                        .find(|(id, ch)| **id != who && ch["name"] == name)
                        .map(|(id, ch)| (*id, ch.clone()))
                        .ok_or_else(|| anyhow!("Không tìm thấy đạo hữu."))?;
                    let actor = &db.characters[&who];
                    let kind = relation(actor, &target.1).ok_or_else(|| {
                        anyhow!("Chỉ có thể mời bạn bè, đạo lữ hoặc đồng môn.")
                    })?;
                    ensure!(
                        target.1["map"] != actor["map"]
                            || target.1["instance"] != actor["instance"]
                            || !state.active_sessions.contains_key(&target.0),
                        "Đạo hữu đang ở cùng khu vực; hãy chiến đấu cùng tổ đội."
                    );
                    let today = super::super::social_economy::activity_day(now);
                    let ch = db.characters.get_mut(&who).unwrap();
                    if ch["allyDay"]["day"] != today {
                        ch["allyDay"] = json!({"day":today,"used":0,"partner":false});
                    }
                    let used = ch["allyDay"]["used"].as_i64().unwrap_or(0);
                    ensure!(
                        used < 3 || (kind == "partner" && ch["allyDay"]["partner"] != true),
                        "Đã dùng hết ba lượt đồng hành hôm nay."
                    );
                    if used >= 3 {
                        ch["allyDay"]["partner"] = json!(true);
                    } else {
                        ch["allyDay"]["used"] = json!(used + 1);
                    }
                    ch["svAlly"] = json!({"aid":target.0,"name":name,"sect":target.1["sect"],"realm":target.1["realm"],"layer":target.1["layer"],"kind":kind,"ends":now+900000});
                }
                state.recalculate_character_stats(db.characters.get_mut(&who).unwrap());
                Ok(Value::Null)
            },
            |db, result| *result = db.characters[&who].clone(),
        )
        .await;
    match result {
        Ok(ch) => {
            if state
                .active_sessions
                .get(&who)
                .is_some_and(|active| active.value() != sid)
                || !character_matches_room(&ch, &room)
            {
                return true;
            }
            if let Some(p) = room
                .players
                .get_mut(sid)
                .filter(|p| p.account_id == who && p.session_id == sid && p.tx.same_channel(tx))
            {
                p.pet = room_pet(&ch);
                p.ally = ch["svAlly"]["name"].as_str().unwrap_or("").into();
                p.max_hp = ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp);
                p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp);
                p.hp = ch["hp"].as_i64().unwrap_or(p.hp).min(p.max_hp);
                p.mp = ch["mp"].as_i64().unwrap_or(p.mp).min(p.max_mp);
                let patch = serialize_player_entity(p);
                broadcast_room_packet(&room, &json!({"_op":"patch","players":{sid:patch}}));
            } else {
                return true;
            }
            send_room_msg(tx, "me", ch.clone());
            send_room_msg(tx, "wallet", ch["wallet"].clone());
            send_room_msg(tx, "ally", ch["svAlly"].clone());
        }
        Err(e) => reject_action(tx, &e.to_string()),
    }
    true
}

pub(super) fn modifiers(ch: &Value) -> HashMap<String, f64> {
    let mut out = HashMap::<String, f64>::new();
    let mut add = |mods: &Value, f: f64| {
        if let Some(m) = mods.as_object() {
            for (k, v) in m {
                if let Some(n) = v.as_f64() {
                    *out.entry(k.clone()).or_default() += n * f;
                }
            }
        }
    };
    let mut seen = HashSet::new();
    if let Some(p) = active(ch) {
        let sp = p["sp"].as_str().unwrap_or("");
        seen.insert(sp.to_owned());
        let f = 0.75
            * (0.4 + 0.15 * p["apt"].as_f64().unwrap_or(1.0))
            * p["lv"].as_f64().unwrap_or(1.0)
            / 10.0
            * (1.0 + 0.12 * p["star"].as_f64().unwrap_or(0.0))
            * if p["evo"] == true { 1.08 } else { 1.0 };
        add(
            &catalog()["species"][sp]["mods"],
            f * (1.0 + equipment::pet_bonuses(ch).force),
        );
        for id in p["skills"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(Value::as_str)
        {
            if catalog()["skills"][id]["kind"] == "passive" {
                add(
                    &catalog()["skills"][id]["mods"],
                    [0.0, 1.0, 1.25, 1.5][skill_lv(p, id) as usize],
                );
            }
        }
        if catalog()["species"][sp]["innate"]["id"] == "thachThe" {
            add(
                &json!({"dmgTakenPct":-if p["evo"]==true{0.05}else{0.03}}),
                1.0,
            );
        }
    }
    for uid in ch["pets"]["guard"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_str)
        .take(2)
    {
        if let Ok(i) = pet_index(ch, uid) {
            let p = &ch["pets"]["list"][i];
            let sp = p["sp"].as_str().unwrap_or("");
            if seen.insert(sp.to_owned()) {
                let f = 0.15
                    * (0.4 + 0.15 * p["apt"].as_f64().unwrap_or(1.0))
                    * p["lv"].as_f64().unwrap_or(1.0)
                    / 10.0
                    * (1.0 + 0.12 * p["star"].as_f64().unwrap_or(0.0));
                add(&catalog()["species"][sp]["mods"], f);
            }
        }
    }
    let book = ch["pets"]["book"]
        .as_array()
        .into_iter()
        .flatten()
        .chain(
            ch["pets"]["list"]
                .as_array()
                .into_iter()
                .flatten()
                .map(|p| &p["sp"]),
        )
        .filter_map(Value::as_str)
        .collect::<HashSet<_>>()
        .len();
    for (n, m) in [
        (2, json!({"maxHpPct":0.01})),
        (4, json!({"dmgPct":0.01})),
        (7, json!({"dmgPct":0.01,"defPct":0.02,"resPct":0.02})),
        (11, json!({"resPct":0.003})),
        (15, json!({"dmgPct":0.003})),
    ] {
        if book >= n {
            add(&m, 1.0);
        }
    }
    let ring = ch["ring"]["lv"].as_f64().unwrap_or(0.0).min(10.0);
    if ch["partner"].is_string() {
        add(
            &json!({"maxHpPct":0.003,"dmgPct":0.0015}),
            ring * [0.0, 1.0, 1.6, 2.5][ch["ring"]["tier"].as_u64().unwrap_or(1).min(3) as usize],
        );
    }
    for id in ["kimCuong", "lietDuong", "huyenGiap", "linhXu"] {
        let lv = ch["guildArts"][id].as_f64().unwrap_or(0.0);
        add(
            &match id {
                "kimCuong" => json!({"maxHpPct":0.003}),
                "lietDuong" => json!({"dmgPct":0.002}),
                "huyenGiap" => json!({"defPct":0.003,"resPct":0.003}),
                _ => json!({"maxMpPct":0.003}),
            },
            lv,
        );
    }
    if active(ch).is_some() {
        for (key, value) in equipment::modifiers(ch) {
            *out.entry(key).or_default() += value;
        }
    }
    out
}

#[cfg(test)]
pub(super) fn tick(
    state: &AppState,
    room: &mut MapRoom,
    characters: &mut HashMap<u64, Value>,
    now: i64,
) {
    tick_with_targets(state, room, characters, now, &HashMap::new());
}

pub(super) fn tick_with_targets(
    state: &AppState,
    room: &mut MapRoom,
    characters: &mut HashMap<u64, Value>,
    now: i64,
    player_targets: &HashMap<String, (String, f64, f64, f64)>,
) {
    let mut work = Vec::new();
    for (sid, p) in &room.players {
        if p.account_id == 0 || p.hp <= 0 || p.dead_at != 0 {
            continue;
        }
        let Some(ch) = characters
            .get(&p.account_id)
            .filter(|ch| character_matches_room(ch, room))
        else {
            continue;
        };
        let pet = active(ch).cloned();
        let ally = ch["svAlly"].clone();
        if pet.is_none() && ally["ends"].as_i64().unwrap_or(0) <= now {
            continue;
        }
        if ch["svPetAt"].as_i64().unwrap_or(0) > now {
            continue;
        }
        let target = player_targets.get(sid).cloned().or_else(|| {
            p.target_id
                .as_ref()
                .filter(|id| {
                    room.monsters
                        .get(*id)
                        .is_some_and(|m| m.hp > 0 && (m.x - p.x).hypot(m.y - p.y) <= 12.0)
                })
                .and_then(|id| {
                    room.monsters
                        .get(id)
                        .map(|m| (id.clone(), m.x, m.y, m.hp as f64 / m.max_hp.max(1) as f64))
                })
                .or_else(|| {
                    // Companions assist deliberate targets. Only an active
                    // auto hunt may acquire a monster on the owner's behalf.
                    if !p.auto_combat {
                        return None;
                    }
                    room.monsters
                        .iter()
                        .filter(|(_, m)| m.hp > 0 && (m.x - p.x).hypot(m.y - p.y) <= 8.0)
                        .min_by(|(_, a), (_, b)| {
                            (a.x - p.x)
                                .hypot(a.y - p.y)
                                .total_cmp(&(b.x - p.x).hypot(b.y - p.y))
                        })
                        .map(|(id, m)| (id.clone(), m.x, m.y, m.hp as f64 / m.max_hp.max(1) as f64))
                })
        });
        if let Some(target) = target {
            work.push((sid.clone(), p.account_id, pet, ally, target));
        }
    }
    for (sid, aid, pet, ally, (target, x, y, hp)) in work {
        let ch = characters.get_mut(&aid).unwrap();
        ch["svPetAt"] = json!(now + 1500);
        let basic = state.find_basic_skill_for_sect(ch["sect"].as_str().unwrap_or("thaiHu"));
        let mut def = json!({"_fixedImpact":true,"_companion":true,"id":basic,"sect":ch["sect"],"damage":"magic","element":"kim","power":0.0,"needTarget":false,"shape":{"kind":"circle","at":"target","radius":0.8},"effects":[]});
        if let Some(pet) = pet {
            let bonuses = equipment::pet_bonuses(ch);
            ch["svPetAt"] = json!(now + (1500.0 / (1.0 + bonuses.spd)) as i64);
            let species = &catalog()["species"][pet["sp"].as_str().unwrap_or("")];
            let innate = species["innate"]["id"].as_str().unwrap_or("");
            let evo = usize::from(pet["evo"] == true);
            let value = species["innate"]["v"][evo].as_f64().unwrap_or(0.0);
            let mut power = (0.1 + 0.04 * pet["apt"].as_f64().unwrap_or(1.0))
                * (0.6
                    + 0.4
                        * (pet["lv"].as_f64().unwrap_or(1.0) / character_level(ch).max(1) as f64)
                            .min(1.0))
                * (1.0 + 0.12 * pet["star"].as_f64().unwrap_or(0.0))
                * (1.0 + bonuses.pow);
            if innate == "thiHuyet" && hp < 0.3 {
                power *= value;
            }
            if innate == "truyPhong" {
                ch["svPetAt"] = json!(now + (1500.0 / (1.0 + value + bonuses.spd)) as i64);
            }
            def["_petDivineBasePower"] = json!(power);
            def["element"] = species["element"].clone();
            let es = def["effects"].as_array_mut().unwrap();
            if innate == "hoHoa" {
                es.push(json!({"id":"burn","to":"target","durationMs":4000,"power":0.15,"chance":value}));
            }
            if innate == "vanCo" {
                es.push(json!({"id":"poison","to":"target","durationMs":5000,"power":0.12,"stacks":1,"chance":value}));
            }
            let divine_fire = crate::systems::ui_actions::divine_pet_fire_enabled(ch);
            let mut divine_fire_proc = false;
            for skill in pet["skills"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(Value::as_str)
            {
                let f: f64 = [0.0, 1.0, 1.25, 1.5][skill_lv(&pet, skill) as usize];
                match skill {
                    "lietDiem" if rand::thread_rng().gen_bool((0.25 * f).min(1.0)) => {
                        if divine_fire { divine_fire_proc = true; } else { power *= 2.5; }
                    }
                    "hanBang" => es.push(json!({"id":"stun","to":"target","durationMs":3000,"chance":(0.18*f).min(1.0)})),
                    "phaGiap" => es.push(json!({"id":"armorBreak","to":"target","durationMs":4000,"chance":(0.15*f).min(1.0)})),
                    "doanSinh" => es.push(json!({"id":"doanSinh","to":"target","durationMs":5000,"chance":(0.3*f).min(1.0)})),
                    _ => {}
                }
            }
            def["power"] = json!(power);
            if divine_fire_proc { def["_petDivineFireProc"] = json!(true); }
            if pet["skills"]
                .as_array()
                .is_some_and(|v| v.contains(&json!("hapHuyet")))
            {
                def["drain"] =
                    json!(0.3 * [0.0, 1.0, 1.25, 1.5][skill_lv(&pet, "hapHuyet") as usize]);
            }
            crate::systems::ui_actions::divine_pet_prepare(ch, &mut def);
            if let Some(owner) = room.players.get_mut(&sid) {
                if innate == "nguyetHoa" {
                    owner.hp =
                        (owner.hp + (owner.max_hp as f64 * value).round() as i64).min(owner.max_hp);
                }
                if pet["skills"]
                    .as_array()
                    .is_some_and(|v| v.contains(&json!("hoChu")))
                    && owner.hp * 10 < owner.max_hp * 4
                    && ch["svPetShieldAt"].as_i64().unwrap_or(0) <= now
                {
                    ch["svPetShieldAt"] = json!(now + 30000);
                    let divine_shield = crate::systems::ui_actions::divine_pet_shield_bonus(ch);
                    effects::apply(
                        state,
                        &mut owner.effects,
                        &json!({"id":"shield","to":"self","durationMs":5000,"shieldPct":0.12*[0.0,1.0,1.25,1.5][skill_lv(&pet,"hoChu")as usize]+divine_shield}),
                        1,
                        owner.max_hp,
                        now,
                    );
                    if divine_shield > 0.0 { owner.effects.remove("slow"); }
                }
            }
        }
        if ally["ends"].as_i64().unwrap_or(0) > now {
            let power = def["power"].as_f64().unwrap_or(0.0);
            def["power"] = json!(power + 0.35);
            if ["tinhLien", "bangTam", "biNgan"].contains(&ally["sect"].as_str().unwrap_or("")) {
                if let Some(p) = room.players.get_mut(&sid) {
                    p.hp = (p.hp + (p.max_hp as f64 * 0.04).round() as i64).min(p.max_hp);
                }
            }
        }
        room.skill_pulses.push(SkillPulse {
            session_id: sid,
            account_id: aid,
            skill_id: basic,
            target: Some(target),
            center_x: x,
            center_y: y,
            dir: 0.0,
            execute_at: now,
            definition: Some(def),
            learned_level: Some(1),
        });
    }
}

#[cfg(test)]
#[path = "companion_sword_kq_tests.rs"]
mod sword_kq_tests;

#[cfg(test)]
#[path = "companion_lifecycle_boundary_tests.rs"]
mod boundary_tests;

#[cfg(test)]
mod tests {
    use super::*;
    #[tokio::test]
    async fn approved_explicit_player_target_precedes_monsters_without_autonomous_player_scan() {
        let state = crate::state::test_support::state();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let mut room = room.write().await;
        let mut monster = room.monsters.values().next().unwrap().clone();
        room.monsters.clear();
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut source = crate::state::test_support::player(1, tx.clone());
        source.target_id = Some("victim".into());
        let mut victim = crate::state::test_support::player(2, tx);
        victim.session_id = "victim".into();
        victim.x = source.x + 1.0;
        let target = ("pvp:victim".into(), victim.x, victim.y, 1.0);
        room.players.insert("test".into(), source);
        room.players.insert("victim".into(), victim);
        let mut ch = state
            .build_new_character(1, "Pet Target", "thaiHu", &json!({}), "kim")
            .await;
        ch["map"] = json!("vanKhe");
        ch["instance"] = Value::Null;
        ch["pets"] = json!({"out":"pet","list":[{"uid":"pet","sp":"ngocTho",
            "lv":1,"apt":1,"star":0,"skills":[],"skillLv":{}}]});
        let mut characters = HashMap::from([(1, ch)]);
        tick_with_targets(&state, &mut room, &mut characters, 1000,
            &HashMap::from([("test".into(), target)]));
        assert_eq!(room.skill_pulses.len(), 1);
        assert_eq!(room.skill_pulses[0].target.as_deref(), Some("pvp:victim"));
        room.skill_pulses.clear();
        characters.get_mut(&1).unwrap()["svPetAt"] = json!(0);
        tick(&state, &mut room, &mut characters, 3000);
        assert!(room.skill_pulses.is_empty());
        monster.id = "fallback".into();
        monster.x = room.players["test"].x + 1.0;
        monster.y = room.players["test"].y;
        monster.hp = monster.max_hp.max(1);
        room.monsters.insert("fallback".into(), monster);
        tick(&state, &mut room, &mut characters, 5000);
        assert!(room.skill_pulses.is_empty());
        room.players.get_mut("test").unwrap().auto_combat = true;
        tick(&state, &mut room, &mut characters, 5000);
        assert_eq!(room.skill_pulses[0].target.as_deref(), Some("fallback"));
    }

    #[tokio::test]
    async fn pets_and_allies_wait_for_owner_intent_and_stop_acquiring_after_cancellation() {
        for companion in ["pet", "ally"] {
            let state = crate::state::test_support::state();
            let room = state.get_or_create_room("vanKhe", 1).await;
            let mut room = room.write().await;
            let (tx, _rx) = mpsc::unbounded_channel();
            let source = crate::state::test_support::player(1, tx);
            let mut monster = room.monsters.values().next().unwrap().clone();
            monster.id = "nearby".into();
            monster.x = source.x + 3.0;
            monster.y = source.y;
            monster.hp = monster.max_hp.max(1);
            room.monsters.clear();
            room.monsters.insert(monster.id.clone(), monster);
            room.players.insert("test".into(), source);
            let mut ch = state
                .build_new_character(1, "Companion Intent", "thaiHu", &json!({}), "kim")
                .await;
            ch["map"] = json!("vanKhe");
            ch["instance"] = Value::Null;
            ch["pets"] = if companion == "pet" {
                json!({"out":"pet","list":[{"uid":"pet","sp":"ngocTho",
                    "lv":1,"apt":1,"star":0,"skills":[],"skillLv":{}}]})
            } else {
                json!({"out":"","list":[]})
            };
            ch["svAlly"] = if companion == "ally" {
                json!({"ends":100_000,"sect":"thaiHu"})
            } else {
                Value::Null
            };
            let mut characters = HashMap::from([(1, ch)]);

            tick(&state, &mut room, &mut characters, 1000);
            assert!(room.skill_pulses.is_empty(), "{companion}: idle must not attack");
            room.players.get_mut("test").unwrap().target_id = Some("nearby".into());
            tick(&state, &mut room, &mut characters, 2000);
            assert_eq!(room.skill_pulses.len(), 1, "{companion}: assist manual target");
            room.skill_pulses.clear();
            room.players.get_mut("test").unwrap().target_id = None;
            tick(&state, &mut room, &mut characters, 4000);
            assert!(room.skill_pulses.is_empty(), "{companion}: target cleared");

            room.players.get_mut("test").unwrap().auto_combat = true;
            tick(&state, &mut room, &mut characters, 5000);
            assert_eq!(room.skill_pulses.len(), 1, "{companion}: explicit auto may acquire");
            room.skill_pulses.clear();
            room.players.get_mut("test").unwrap().auto_combat = false;
            tick(&state, &mut room, &mut characters, 7000);
            assert!(room.skill_pulses.is_empty(), "{companion}: auto disabled");
            room.players.get_mut("test").unwrap().target_id = Some("missing".into());
            tick(&state, &mut room, &mut characters, 9000);
            assert!(room.skill_pulses.is_empty(), "{companion}: invalid target is not intent");
        }
    }

    #[tokio::test]
    async fn pet_slot_spending_commits_once_after_storage_retry() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "PetOwner", "thaiHu", &json!({}), "kim")
            .await;
        ch["wallet"]["ngoc"] = json!(1000);
        state.db.write().await.characters.insert(1, ch);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        room.write().await.players.insert(
            "test".into(),
            crate::state::test_support::player(1, tx.clone()),
        );
        let before = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        assert!(
            handle(
                &state,
                &room,
                "test",
                1,
                &tx,
                "petSlotBuy",
                &json!({"at":0})
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], before);
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me");
        }
        tokio::fs::remove_dir(blocked).await.unwrap();
        for (at, extra, ngoc, spent) in [(0, 1, 920, 80), (0, 1, 920, 80), (1, 2, 820, 180)] {
            assert!(
                handle(
                    &state,
                    &room,
                    "test",
                    1,
                    &tx,
                    "petSlotBuy",
                    &json!({"at":at})
                )
                .await
            );
            let committed = state.db.read().await.characters[&1].clone();
            assert_eq!(committed["pets"]["extra"], extra);
            assert_eq!(committed["wallet"]["ngoc"], ngoc);
            let recorded: i64 = committed["wallet"]["events"]
                .as_object()
                .unwrap()
                .iter()
                .filter(|(key, _)| key.starts_with("spend:"))
                .map(|(_, value)| value.as_i64().unwrap())
                .sum();
            assert_eq!(recorded, spent);
            let saved: PersistentDb = serde_json::from_slice(
                &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                    .await
                    .unwrap(),
            )
            .unwrap();
            assert_eq!(saved.characters[&1], committed);
        }
    }

    #[tokio::test]
    async fn pet_costs_capacity_skills_guards_and_restart() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "PetOwner", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["inventory"] = json!([{"id":"thuNoan","qty":2},{"id":"thuThu_kienBich","qty":4},{"id":"duongThuDan","qty":4}]);
        ch["hp"] = json!(100);
        state.db.write().await.characters.insert(1, ch);
        state
            .mutate_persisted(|db| {
                let ch = db.characters.get_mut(&1).unwrap();
                use_item(&state, ch, "thuNoan", 2, 0)?;
                let uid = ch["pets"]["out"].as_str().unwrap().to_owned();
                let i = pet_index(ch, &uid)?;
                learn(ch, i, "kienBich", None)?;
                learn(ch, i, "kienBich", None)?;
                learn(ch, i, "kienBich", None)?;
                ensure!(learn(ch, i, "kienBich", None).is_err());
                use_item(&state, ch, "duongThuDan", 2, 0)?;
                Ok(())
            })
            .await
            .unwrap();
        let db = state.db.read().await;
        let ch = &db.characters[&1];
        assert_eq!(ch["pets"]["list"].as_array().unwrap().len(), 2);
        assert_eq!(active(ch).unwrap()["skillLv"]["kienBich"], 3);
        assert!(modifiers(ch)["defPct"] > 0.04);
        let uid = ch["pets"]["out"].clone();
        drop(db);
        assert!(state
            .mutate_persisted(|db| transaction(
                &state,
                db,
                1,
                "petRelease",
                &json!({"uids":[uid]}),
                0
            ))
            .await
            .is_err());
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            reopened.db.read().await.characters[&1]["pets"]["list"]
                .as_array()
                .unwrap()
                .len(),
            2
        );
    }
}
