//! Server-owned progression rules transcribed from the public maps.js,
//! tinhVuc.js and nguyenThan.js catalogs. Requests never supply stat values.
use super::{add_modifiers, owned_material};
use crate::state::AppState;
use crate::systems::inventory_smith::{
    character_level, hourly_linh_thach, insert_owned_item, pay_cost,
};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};

const ELEMENTS: [&str; 5] = ["kim", "moc", "thuy", "hoa", "tho"];
const PHACH_KEYS: [&str; 13] = [
    "maxHpPct",
    "defPct",
    "resPct",
    "dmgTakenPct",
    "critRes",
    "critDmgRes",
    "effRes",
    "elemRes",
    "healPct",
    "reflect",
    "atk",
    "critDmg",
    "dmgPct",
];
const PHACH_VALUES: [f64; 13] = [
    0.006, 0.007, 0.007, -0.003, 0.005, 0.01, 0.01, 0.008, 0.015, 0.004, 0.003, 0.0075, 0.0025,
];

pub(super) fn handles(msg: &str) -> bool {
    matches!(
        msg,
        "rootRefine"
            | "rootRepick"
            | "rootMutate"
            | "rootAwaken"
            | "phachSwap"
            | "rootSongPick"
            | "rootSongPay"
            | "rootSongOpen"
            | "ltUp"
            | "ltTc"
            | "ltArt"
            | "ltRoll"
            | "ltKeep"
            | "ntUp"
            | "ntArt"
            | "ptPick"
            | "ptStar"
            | "ptSwap"
            | "ptDraw"
            | "ptPts"
            | "dvPick"
            | "dvUp"
            | "dvBreak"
            | "dvWash"
            | "dvKeep"
    )
}

fn object(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn count(data: &Value, max: i64) -> anyhow::Result<i64> {
    let n = data["n"].as_i64().unwrap_or(1);
    anyhow::ensure!((1..=max).contains(&n), "Số lượng không hợp lệ.");
    Ok(n)
}
fn index(data: &Value, key: &str, max: usize) -> anyhow::Result<usize> {
    data[key]
        .as_u64()
        .filter(|n| *n < max as u64)
        .map(|n| n as usize)
        .ok_or_else(|| anyhow::anyhow!("Lựa chọn không hợp lệ."))
}
fn pure(root: &Value, el: &str) -> i64 {
    root["pure"][el].as_i64().unwrap_or(20).clamp(20, 100)
}
fn main_el(root: &Value) -> &str {
    root["elements"][0].as_str().unwrap_or("kim")
}
fn done(ch: &Value, id: &str) -> bool {
    ch["quests"]["done"]
        .as_array()
        .is_some_and(|a| a.iter().any(|v| v == id))
}
fn grow(level: f64) -> f64 {
    1.055_f64.powf((level - 15.0).max(0.0)) * 0.7_f64.powf((level - 44.0).clamp(0.0, 8.0) / 8.0)
}
fn root_cost(p: i64) -> (i64, i64) {
    (
        1 + p / 20,
        (800.0 * grow(((p - 20) as f64 * 9.0 / 8.0).max(0.0)) / 100.0).round() as i64 * 100,
    )
}
fn weighted(weights: &[f64], draw: &mut dyn FnMut() -> f64) -> usize {
    let mut r = draw().clamp(0.0, 1.0 - f64::EPSILON) * weights.iter().sum::<f64>();
    for (i, w) in weights.iter().enumerate() {
        r -= w;
        if r < 0.0 {
            return i;
        }
    }
    weights.len() - 1
}
fn random_index(len: usize, draw: &mut dyn FnMut() -> f64) -> usize {
    (draw().clamp(0.0, 1.0 - f64::EPSILON) * len as f64) as usize
}
fn pay_wallet(ch: &mut Value, cur: &str, amount: i64) -> anyhow::Result<()> {
    anyhow::ensure!(
        ["ngoc", "khoa"].contains(&cur) && amount >= 0,
        "Tiền tệ không hợp lệ."
    );
    let balance = ch["wallet"][cur].as_i64().unwrap_or(0);
    anyhow::ensure!(balance >= amount, "Không đủ Tiên Ngọc.");
    object(&mut ch["wallet"]);
    ch["wallet"][cur] = json!(balance - amount);
    Ok(())
}
fn grant(state: &AppState, ch: &mut Value, id: &str, n: i64) -> anyhow::Result<()> {
    if n > 0 {
        insert_owned_item(state, ch, json!({"id":id,"qty":n})).map_err(anyhow::Error::msg)?;
    }
    Ok(())
}

fn song_requirements(el: &str) -> Vec<(String, i64)> {
    ELEMENTS
        .iter()
        .map(|e| (format!("tinhPhach_{e}"), if *e == el { 400 } else { 100 }))
        .chain([
            ("thaiSoLinhDich".into(), 60),
            ("honNguyenThach".into(), 300),
        ])
        .collect()
}
fn song_gates(ch: &Value) -> bool {
    let tl = &ch["tuLuyen"];
    character_level(ch) >= 67
        && pure(&ch["root"], main_el(&ch["root"])) >= 76
        && tl["km"]["n"]
            .as_array()
            .map(|a| a.iter().map(|n| n.as_i64().unwrap_or(0)).sum::<i64>())
            .unwrap_or(0)
            >= 45
        && tl["lt"]["s"].as_i64().unwrap_or(0) >= 60
        && tl["nt"]["lv"].as_i64().unwrap_or(0) >= 26
        && tl["cp"]["on"][0]
            .as_str()
            .is_some_and(|id| tl["cp"]["lv"][id].as_i64().unwrap_or(0) >= 8)
        && ch["tower"]["solo"].as_i64().unwrap_or(0) >= 20
}

fn root_action(state: &AppState, ch: &mut Value, msg: &str, data: &Value) -> anyhow::Result<()> {
    let realm = ch["realm"].as_i64().unwrap_or(0);
    let mut root = ch["root"].clone();
    anyhow::ensure!(
        root.is_object() && root["elements"].as_array().is_some_and(|a| !a.is_empty()),
        "Chưa có linh căn."
    );
    let primary = main_el(&root).to_owned();
    match msg {
        "rootRefine" => {
            let el = data["el"].as_str().unwrap_or(&primary);
            anyhow::ensure!(
                ELEMENTS.contains(&el)
                    && root["elements"].as_array().unwrap().iter().any(|v| v == el),
                "Không sở hữu linh căn này."
            );
            let cap = ((20 + 8 * realm).min(100) - if root["elements"][1] == el { 12 } else { 0 })
                .max(20);
            let old = pure(&root, el);
            let n = count(data, 80)?;
            anyhow::ensure!(old + n <= cap, "Linh căn đang bị giới hạn cảnh giới.");
            let (mut phach, mut money) = (0, 0);
            for p in old..old + n {
                let (a, b) = root_cost(p);
                phach += a;
                money += b;
            }
            pay_cost(ch, money, &[(&format!("tinhPhach_{el}"), phach)])?;
            object(&mut root["pure"]);
            root["pure"][el] = json!(old + n);
        }
        "rootRepick" => {
            let el = data["el"].as_str().unwrap_or("");
            anyhow::ensure!(ELEMENTS.contains(&el), "Linh căn không hợp lệ.");
            let refund = root["repick"]
                .as_i64()
                .filter(|n| *n >= 0)
                .ok_or_else(|| anyhow::anyhow!("Không có lượt chọn lại linh căn."))?;
            let p = pure(&root, &primary);
            root["elements"] = json!([el]);
            root["pure"] = json!({el:p});
            if !matches!(
                (root["variant"].as_str().unwrap_or(""), el),
                ("loi", "kim") | ("bang", "thuy") | ("phong", "moc")
            ) {
                root.as_object_mut().unwrap().remove("variant");
            }
            root.as_object_mut().unwrap().remove("repick");
            grant(state, ch, &format!("tinhPhach_{el}"), refund)?;
        }
        "rootMutate" => {
            let variant = match primary.as_str() {
                "kim" => "loi",
                "thuy" => "bang",
                "moc" => "phong",
                _ => anyhow::bail!("Linh căn này không có dị biến."),
            };
            anyhow::ensure!(
                root["variant"].is_null() && realm >= 7 && pure(&root, &primary) >= 90,
                "Chưa đủ điều kiện dị biến linh căn."
            );
            pay_cost(ch, 0, &[("thaiSoLinhDich", 30)])?;
            root["variant"] = json!(variant);
        }
        "rootAwaken" => {
            let rank = root["awake"].as_u64().unwrap_or(0) as usize;
            let row = [
                (30, 10, 2, 150, 10_000_000),
                (45, 15, 3, 200, 15_000_000),
                (60, 20, 4, 300, 22_000_000),
                (75, 30, 6, 400, 32_000_000),
                (90, 40, 8, 500, 45_000_000),
            ]
            .get(rank)
            .copied()
            .ok_or_else(|| anyhow::anyhow!("Linh căn đã thức tỉnh tối đa."))?;
            anyhow::ensure!(
                realm >= 10
                    && pure(&root, &primary) >= 100
                    && ch["tower"]["solo"].as_i64().unwrap_or(0) >= row.0,
                "Chưa đủ cảnh giới, độ thuần hoặc tầng tháp."
            );
            pay_cost(
                ch,
                row.4,
                &[
                    ("thaiSoLinhDich", row.1),
                    ("honNguyenThach", row.2),
                    (&format!("tinhPhach_{primary}"), row.3),
                ],
            )?;
            root["awake"] = json!(rank + 1);
        }
        "phachSwap" => {
            let from = data["from"].as_str().unwrap_or("");
            let to = data["to"].as_str().unwrap_or(&primary);
            let n = count(data, 9_999)?;
            anyhow::ensure!(
                ELEMENTS.contains(&from)
                    && ELEMENTS.contains(&to)
                    && from != to
                    && from != primary
                    && root["elements"][1] != from,
                "Không thể đổi tinh phách đang sử dụng."
            );
            pay_cost(ch, 0, &[(&format!("tinhPhach_{from}"), n * 3)])?;
            grant(state, ch, &format!("tinhPhach_{to}"), n)?;
        }
        "rootSongPick" => {
            let el = data["el"].as_str().unwrap_or("");
            anyhow::ensure!(
                ELEMENTS.contains(&el)
                    && el != primary
                    && root["elements"][1].is_null()
                    && root["repick"].is_null()
                    && done(ch, "sc_soiCan"),
                "Chưa thể chọn hệ Song Căn."
            );
            if !root["song"].is_object() {
                root["song"] = json!({"el":el,"paid":{},"lt":0});
            } else if root["song"]["el"] != el {
                let old = root["song"]["el"].as_str().unwrap_or("").to_owned();
                let id = format!("tinhPhach_{old}");
                let refund = (root["song"]["paid"][&id].as_i64().unwrap_or(0) - 100).max(0);
                if refund > 0 {
                    root["song"]["paid"][&id] = json!(100);
                    grant(state, ch, &id, refund)?;
                }
                root["song"]["el"] = json!(el);
            }
        }
        "rootSongPay" => {
            anyhow::ensure!(root["song"].is_object(), "Hãy chọn hệ phụ trước.");
            let el = root["song"]["el"].as_str().unwrap_or("");
            let req = song_requirements(el);
            let id = data["id"].as_str().unwrap_or("*");
            let n = count(data, i64::MAX)?;
            anyhow::ensure!(
                id == "*" || id == "lt" || req.iter().any(|(key, _)| key == id),
                "Vật phẩm cống nạp không hợp lệ."
            );
            let mut paid = 0;
            for (key, need) in req {
                if id != "*" && id != key {
                    continue;
                }
                let old = root["song"]["paid"][&key].as_i64().unwrap_or(0);
                let amount = (need - old)
                    .max(0)
                    .min(owned_material(ch, &key))
                    .min(if id == "*" { i64::MAX } else { n });
                if amount > 0 {
                    pay_cost(ch, 0, &[(&key, amount)])?;
                    object(&mut root["song"]["paid"]);
                    root["song"]["paid"][&key] = json!(old + amount);
                    paid += amount;
                }
            }
            if id == "*" || id == "lt" {
                let old = root["song"]["lt"].as_i64().unwrap_or(0);
                let amount = (2_000_000 - old)
                    .max(0)
                    .min(ch["linhThach"].as_i64().unwrap_or(0))
                    .min(if id == "*" { i64::MAX } else { n });
                if amount > 0 {
                    pay_cost(ch, amount, &[])?;
                    root["song"]["lt"] = json!(old + amount);
                    paid += amount;
                }
            }
            anyhow::ensure!(paid > 0, "Không có nguyên liệu để cống nạp.");
        }
        "rootSongOpen" => {
            anyhow::ensure!(
                root["elements"][1].is_null()
                    && character_level(ch) >= 63
                    && done(ch, "sc_vanTam")
                    && song_gates(ch),
                "Chưa đạt thử luyện Song Căn."
            );
            let el = root["song"]["el"]
                .as_str()
                .filter(|e| ELEMENTS.contains(e))
                .ok_or_else(|| anyhow::anyhow!("Chưa chọn hệ phụ."))?
                .to_owned();
            anyhow::ensure!(
                root["song"]["lt"].as_i64().unwrap_or(0) >= 2_000_000
                    && song_requirements(&el)
                        .iter()
                        .all(|(id, n)| root["song"]["paid"][id].as_i64().unwrap_or(0) >= *n),
                "Chưa cống nạp đủ."
            );
            root["elements"] = json!([primary, el]);
            root["pure"][&el] = json!(20);
            root.as_object_mut().unwrap().remove("song");
        }
        _ => unreachable!(),
    }
    ch["root"] = root;
    Ok(())
}

fn new_phach(
    stage: usize,
    realm: i64,
    old: &[Value],
    locks: &HashSet<usize>,
    draw: &mut dyn FnMut() -> f64,
) -> Vec<Value> {
    let cap = if realm >= 10 {
        6
    } else if realm >= 8 {
        5
    } else if realm >= 6 {
        4
    } else if realm >= 4 {
        3
    } else {
        2
    };
    let weights = if cap == 6 {
        vec![36., 30., 18., 10., 5., 0.6, 0.4]
    } else {
        [36., 30., 18., 10., 5., 1.][..=cap].to_vec()
    };
    let slots = if stage >= 6 { 3 } else { 2 };
    let mut used = HashSet::new();
    for &i in locks {
        if let Some(k) = old.get(i).and_then(|v| v["k"].as_str()) {
            used.insert(k.to_owned());
        }
    }
    (0..slots)
        .map(|i| {
            if locks.contains(&i) {
                return old[i].clone();
            }
            let keys: Vec<_> = PHACH_KEYS.iter().filter(|k| !used.contains(**k)).collect();
            let key = *keys[random_index(keys.len(), draw)];
            used.insert(key.to_owned());
            json!({"k":key,"q":weighted(&weights,draw)})
        })
        .collect()
}
fn lt_action(
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<()> {
    let realm = ch["realm"].as_i64().unwrap_or(0);
    let mut lt = ch["tuLuyen"]["lt"].clone();
    object(&mut lt);
    if lt["v"] != 2 {
        let old = lt["tc"].clone();
        lt["tc"] = json!({});
        for g in 0..3 {
            if let Some(t) = old[g.to_string()].as_u64().filter(|t| *t < 2) {
                for i in g * 3..g * 3 + 3 {
                    lt["tc"][i.to_string()] = json!(t);
                }
            }
        }
        lt["v"] = json!(2);
    }
    let level = lt["s"].as_i64().unwrap_or(0).clamp(0, 90);
    match msg {
        "ltUp" => {
            let n = count(data, 90)?;
            let tower = ch["tower"]["solo"]
                .as_i64()
                .unwrap_or(0)
                .max(ch["tower"]["party"].as_i64().unwrap_or(0));
            let mut s = level;
            anyhow::ensure!(s < 90, "Luyện thể đã viên mãn.");
            // The public batch preview stops at the next Thể Chất choice.
            // Validate that target before rolling a bonus, so a forged batch
            // cannot use Bạo Thể to cross a closed milestone.
            anyhow::ensure!(n <= 10 - s % 10, "Hãy chọn Thể Chất trước.");
            let target = level + n;
            let mut crits = 0;
            while s < target {
                let stage = s / 10 + 1;
                anyhow::ensure!(
                    s < 90 && stage <= realm - 1,
                    "Luyện thể đang bị giới hạn cảnh giới."
                );
                let need = match stage {
                    5 => 5,
                    6 => 15,
                    7 => 25,
                    8 => 40,
                    9 => 55,
                    _ => 0,
                };
                anyhow::ensure!(s % 10 != 0 || tower >= need, "Chưa đủ tầng Trấn Yêu Tháp.");
                anyhow::ensure!(
                    (0..9).all(|i| s < (i + 1) * 10 || lt["tc"][i.to_string()].is_i64()),
                    "Hãy chọn Thể Chất trước."
                );
                let blood = (10.0 * 1.045_f64.powf(s as f64)).round() as i64;
                let money = (2_000.0 * 1.11_f64.powf(s as f64) / 100.0).round() as i64 * 100;
                pay_cost(ch, money, &[("yeuHuyet", blood)])?;
                s += 1;
                // maps.js Qa: each forge has a 10% chance of one free step.
                // A completed trọng must open its phách and wait for its
                // Thể Chất choice; a bonus never bypasses that boundary.
                if s % 10 != 0 && draw() < 0.1 {
                    s += 1;
                    crits += 1;
                }
                if s % 10 == 0 {
                    let i = (s / 10 - 1) as usize;
                    object(&mut lt["ph"]);
                    lt["ph"][i.to_string()] =
                        json!(new_phach(i, realm, &[], &HashSet::new(), draw));
                }
            }
            lt["s"] = json!(s);
            if crits > 0 {
                ch["_ltCrit"] = json!(crits);
            }
        }
        "ltTc" | "ltArt" => {
            let art = msg == "ltArt";
            let i = index(data, if art { "g" } else { "i" }, if art { 3 } else { 9 })?;
            let t = index(data, "t", 3)?;
            let threshold = if art { [30, 60, 90][i] } else { (i + 1) * 10 };
            anyhow::ensure!(level >= threshold as i64, "Chưa mở lựa chọn này.");
            let key = if art { "tt" } else { "tc" };
            let old = lt[key][i.to_string()].as_u64();
            anyhow::ensure!(old != Some(t as u64), "Đã chọn lựa chọn này.");
            if old.is_some() {
                if art {
                    pay_cost(ch, 5_000, &[])?;
                } else {
                    anyhow::ensure!(
                        data["pay"].as_bool().unwrap_or(false),
                        "Đổi Thể Chất cần Hoán Thể Đan."
                    );
                    pay_cost(ch, 0, &[("hoanTheDan", 1)])?;
                }
            }
            object(&mut lt[key]);
            lt[key][i.to_string()] = json!(t);
        }
        "ltRoll" => {
            let i = index(data, "i", 9)?;
            let old = lt["ph"][i.to_string()]
                .as_array()
                .cloned()
                .ok_or_else(|| anyhow::anyhow!("Khiếu Thể Phách chưa mở."))?;
            anyhow::ensure!(
                level >= (i as i64 + 1) * 10 && lt["pend"].is_null(),
                "Chưa thể tẩy Thể Phách."
            );
            let locks = data["locks"].as_array().cloned().unwrap_or_default();
            let mut set = HashSet::new();
            for l in locks {
                let j = l
                    .as_u64()
                    .filter(|n| *n < old.len() as u64)
                    .ok_or_else(|| anyhow::anyhow!("Dòng khóa không hợp lệ."))?
                    as usize;
                anyhow::ensure!(set.insert(j), "Dòng khóa bị trùng.");
            }
            anyhow::ensure!(
                set.len() < old.len(),
                "Phải để lại ít nhất một dòng để tẩy."
            );
            let free = lt["free"].as_str() != Some(day);
            pay_cost(
                ch,
                0,
                &[("tayPhachDan", 1 + set.len() as i64 - i64::from(free))],
            )?;
            if free {
                lt["free"] = json!(day);
            }
            let rolled = new_phach(i, realm, &old, &set, draw);
            lt["pend"] = json!({"i":i,"lines":rolled});
            lt["pp"] = json!(lt["pp"].as_i64().unwrap_or(0) + 1);
        }
        "ltKeep" => {
            let p = lt["pend"].clone();
            let i = p["i"]
                .as_u64()
                .filter(|i| *i < 9)
                .ok_or_else(|| anyhow::anyhow!("Không có kết quả tẩy để giữ."))?;
            anyhow::ensure!(p["lines"].is_array(), "Kết quả tẩy không hợp lệ.");
            if !data["keep"].as_bool().unwrap_or(false) {
                lt["ph"][i.to_string()] = p["lines"].clone();
            }
            lt.as_object_mut().unwrap().remove("pend");
        }
        _ => unreachable!(),
    }
    ch["tuLuyen"]["lt"] = lt;
    Ok(())
}

fn nt_action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<()> {
    let realm = ch["realm"].as_i64().unwrap_or(0);
    anyhow::ensure!(realm >= 4, "Nguyên Thần mở từ Hóa Thần.");
    let mut nt = ch["tuLuyen"]["nt"].clone();
    object(&mut nt);
    object(&mut nt["forms"]);
    let lv = nt["lv"].as_i64().unwrap_or(0);
    let forms = ["thanhLong", "bachHo", "chuTuoc", "huyenVu", "kyLan"];
    match msg {
        "ntUp" => {
            let n = count(data, 50)?;
            let cap = if realm < 4 {
                0
            } else {
                [10, 15, 20, 26, 33, 41, 50][(realm - 4).min(6) as usize]
            };
            anyhow::ensure!(
                lv > 0 && lv + n <= cap,
                "Chưa mở Pháp Tướng hoặc chưa đủ cảnh giới."
            );
            for next in lv + 1..=lv + n {
                pay_cost(
                    ch,
                    (50_000.0 * 1.17_f64.powf(next as f64) / 100.0).round() as i64 * 100,
                    &[("honTinh", (4.0 * 1.08_f64.powf(next as f64)).round() as i64)],
                )?;
            }
            nt["lv"] = json!(lv + n);
        }
        "ntArt" => {
            let g = index(data, "g", 5)?;
            let t = index(data, "t", 3)?;
            anyhow::ensure!(lv >= [1, 10, 20, 33, 45][g], "Chưa mở thần thông này.");
            let old = nt["tt"][g.to_string()].as_u64();
            anyhow::ensure!(old != Some(t as u64), "Đã chọn thần thông này.");
            if old.is_some() {
                pay_cost(ch, 5_000, &[])?;
            }
            object(&mut nt["tt"]);
            nt["tt"][g.to_string()] = json!(t);
        }
        "ptPick" => {
            let form = data["form"].as_str().unwrap_or("");
            anyhow::ensure!(
                forms.contains(&form) && nt["forms"][form].as_i64().unwrap_or(0) > 0,
                "Chưa sở hữu Pháp Tướng này."
            );
            nt["on"] = json!(form);
        }
        "ptStar" => {
            let form = data["form"].as_str().unwrap_or("");
            anyhow::ensure!(forms.contains(&form), "Pháp Tướng không hợp lệ.");
            let stars = nt["forms"][form].as_i64().unwrap_or(0);
            anyhow::ensure!((0..10).contains(&stars), "Pháp Tướng đã đạt tối đa.");
            let first = nt["forms"]
                .as_object()
                .unwrap()
                .values()
                .all(|v| v.as_i64().unwrap_or(0) <= 0);
            if !first {
                if stars >= 5 {
                    let (hon, an) =
                        [(4, 15), (6, 20), (9, 25), (13, 30), (18, 40)][(stars - 5) as usize];
                    pay_cost(ch, 0, &[("thanTuongHon", hon), ("thanThuAn", an)])?;
                } else {
                    let an = if stars == 0 {
                        10
                    } else {
                        [20, 40, 70, 110][(stars - 1) as usize]
                    };
                    pay_cost(ch, 0, &[("thanThuAn", an)])?;
                }
            }
            nt["forms"][form] = json!(stars + 1);
            if first {
                nt["on"] = json!(form);
                nt["lv"] = json!(lv.max(1));
            }
        }
        "ptSwap" => {
            let a = data["a"].as_str().unwrap_or("");
            let b = data["b"].as_str().unwrap_or("");
            anyhow::ensure!(
                a != b && forms.contains(&a) && forms.contains(&b),
                "Pháp Tướng hoán đổi không hợp lệ."
            );
            let x = nt["forms"][a].as_i64().unwrap_or(0);
            let y = nt["forms"][b].as_i64().unwrap_or(0);
            anyhow::ensure!(x > 0 && x != y, "Không thể hoán đổi Pháp Tướng này.");
            pay_cost(ch, 0, &[("hoanTuongDan", 1)])?;
            if y > 0 {
                nt["forms"][a] = json!(y);
            } else {
                nt["forms"].as_object_mut().unwrap().remove(a);
            }
            nt["forms"][b] = json!(x);
            if nt["on"] == a {
                nt["on"] = json!(b);
            } else if nt["on"] == b {
                nt["on"] = json!(a);
            }
        }
        "ptPts" => {
            let n = count(data, 99)?;
            let pts = nt["pts"].as_i64().unwrap_or(0);
            anyhow::ensure!(pts >= n * 50, "Không đủ điểm Thỉnh Thần.");
            nt["pts"] = json!(pts - n * 50);
            grant(state, ch, "thanTuongHon", n)?;
        }
        "ptDraw" => {
            let n = count(data, 10)?;
            anyhow::ensure!(n == 1 || n == 10, "Chỉ có thể thỉnh một hoặc mười lần.");
            let pay = data["pay"].as_str().unwrap_or("ngoc");
            let day_activity = if ch["welfare"]["act"]["day"] == day {
                state.mechanics_raw["dailyTasks"]
                    .as_object()
                    .into_iter()
                    .flat_map(|a| a.values())
                    .filter(|d| {
                        ch["welfare"]["act"]["n"][d["key"].as_str().unwrap_or("")]
                            .as_i64()
                            .unwrap_or(0)
                            >= d["need"].as_i64().unwrap_or(i64::MAX)
                    })
                    .map(|d| d["points"].as_i64().unwrap_or(0))
                    .sum()
            } else {
                0
            };
            let free = n == 1 && nt["free"].as_str() != Some(day) && day_activity >= 60;
            if free {
                nt["free"] = json!(day);
            } else {
                if pay == "khoa" {
                    let today = chrono::NaiveDate::parse_from_str(day, "%Y-%m-%d")?;
                    let week = today
                        - chrono::Duration::days(
                            chrono::Datelike::weekday(&today).num_days_from_monday() as i64,
                        );
                    let week = week.to_string();
                    let used = if nt["kw"]["wk"] == week {
                        nt["kw"]["n"].as_i64().unwrap_or(0)
                    } else {
                        0
                    };
                    anyhow::ensure!(
                        used + n <= 10,
                        "Đã hết mười lượt Thỉnh Thần bằng ngọc khóa tuần này."
                    );
                    nt["kw"] = json!({"wk":week,"n":used+n});
                }
                pay_wallet(ch, pay, if n == 10 { 270 } else { 30 })?;
            }
            let mut pity = nt["dp"].as_i64().unwrap_or(0);
            let mut got = Vec::new();
            for _ in 0..n {
                let i = if pity >= 39 {
                    0
                } else {
                    weighted(&[0.5, 4., 2., 15., 40., 20., 18.5], draw)
                };
                pity = if i == 0 { 0 } else { pity + 1 };
                match i {
                    0 => grant(state, ch, "thanTuongHon", 3)?,
                    1 => grant(state, ch, "thanTuongHon", 1)?,
                    2 => grant(state, ch, "honTinh", 5)?,
                    3 => grant(state, ch, "honTinh", 2)?,
                    4 => grant(state, ch, "honTinh", 1)?,
                    5 => grant(state, ch, "tayPhachDan", 1)?,
                    _ => {
                        let lt = (hourly_linh_thach(character_level(ch)) * 0.05).round() as i64;
                        ch["linhThach"] =
                            json!(ch["linhThach"].as_i64().unwrap_or(0).saturating_add(lt));
                    }
                }
                got.push(i);
            }
            nt["dp"] = json!(pity);
            nt["pts"] = json!(nt["pts"].as_i64().unwrap_or(0) + n);
            nt["lastDraw"] = json!(got);
            let mut log = nt["log"].as_array().cloned().unwrap_or_default();
            for i in got {
                log.insert(0, json!([chrono::Utc::now().timestamp_millis(), i]));
            }
            log.truncate(10);
            nt["log"] = json!(log);
        }
        _ => unreachable!(),
    }
    ch["tuLuyen"]["nt"] = nt;
    Ok(())
}

const DV_KEYS: [[&str; 6]; 5] = [
    ["atk", "pen", "crit", "defPct", "critRes", "hit"],
    [
        "maxHpPct",
        "healPct",
        "critDmg",
        "resPct",
        "dmgTakenPct",
        "effRes",
    ],
    ["atk", "hit", "critDmg", "resPct", "effRes", "critRes"],
    ["atk", "elemAtk", "critDmg", "maxHpPct", "defPct", "dmgPct"],
    [
        "maxHpPct",
        "defPct",
        "crit",
        "resPct",
        "dmgTakenPct",
        "critRes",
    ],
];

fn dv_line(el: &str, guaranteed: bool, draw: &mut dyn FnMut() -> f64) -> Value {
    let keys = &DV_KEYS[ELEMENTS.iter().position(|e| *e == el).unwrap_or(0)];
    let q = if guaranteed {
        5
    } else {
        weighted(&[40., 30., 18., 10., 2.], draw) + 1
    };
    json!({"k":keys[random_index(keys.len(),draw)],"q":q})
}

fn dv_action(
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<()> {
    anyhow::ensure!(
        ch["realm"].as_i64().unwrap_or(0) >= 7,
        "Đạo Vực mở từ Đại Thừa."
    );
    let mut dv = ch["dv"].clone();
    if msg == "dvPick" {
        let el = data["el"].as_str().unwrap_or("");
        anyhow::ensure!(ELEMENTS.contains(&el), "Hệ Đạo Vực không hợp lệ.");
        if dv.is_null() {
            dv = json!({"el":el,"lv":0,"br":0,"van":[]});
        } else {
            anyhow::ensure!(
                dv.is_object() && dv["pend"].is_null(),
                "Hãy chọn kết quả tẩy trước khi đổi Đạo Vực."
            );
            let old = dv["el"].as_str().unwrap_or("kim");
            anyhow::ensure!(
                old != el || data.get("el2").is_some(),
                "Đang sử dụng hệ Đạo Vực này."
            );
            pay_cost(ch, 0, &[("tayVucPhu", 1)])?;
            let old_keys = &DV_KEYS[ELEMENTS.iter().position(|e| *e == old).unwrap_or(0)];
            let new_keys = &DV_KEYS[ELEMENTS.iter().position(|e| *e == el).unwrap_or(0)];
            if let Some(lines) = dv["van"].as_array_mut() {
                for line in lines {
                    let i = old_keys
                        .iter()
                        .position(|k| Some(*k) == line["k"].as_str())
                        .unwrap_or(0);
                    line["k"] = json!(new_keys[i]);
                }
            }
            dv["el"] = json!(el);
        }
        if let Some(sub) = data.get("el2") {
            anyhow::ensure!(
                sub.is_null()
                    || sub.as_str().is_some_and(|s| ELEMENTS.contains(&s)
                        && s != el
                        && ch["root"]["elements"][1] == s),
                "Hệ phụ phải là Song Căn đã khai mở."
            );
            if sub.is_null() {
                dv.as_object_mut().unwrap().remove("el2");
            } else {
                dv["el2"] = sub.clone();
            }
        }
    } else {
        anyhow::ensure!(dv.is_object(), "Hãy chọn Đạo Vực trước.");
        let lv = dv["lv"].as_i64().unwrap_or(0);
        let br = dv["br"].as_i64().unwrap_or(0);
        match msg {
            "dvUp" => {
                let n = count(data, 1_000)?;
                anyhow::ensure!(
                    br >= 4 || lv + n <= (br + 1) * 18,
                    "Hãy đột phá Đạo Vực trước."
                );
                for level in lv..lv + n {
                    pay_cost(
                        ch,
                        (0.02
                            * hourly_linh_thach(character_level(ch))
                            * (1.0 + level as f64 / 30.0)
                            / 100.0)
                            .round() as i64
                            * 100,
                        &[("vucThach", 4 + level / 4)],
                    )?;
                }
                dv["lv"] = json!(lv + n);
                let slots = ((lv + n).max(0) + 9).div_euclid(10).min(9) as usize;
                let el = dv["el"].as_str().unwrap_or("kim").to_owned();
                let mut lines = dv["van"].as_array().cloned().unwrap_or_default();
                while lines.len() < slots {
                    lines.push(dv_line(&el, false, draw));
                }
                dv["van"] = json!(lines);
            }
            "dvBreak" => {
                anyhow::ensure!(br < 4 && lv >= (br + 1) * 18, "Chưa đủ Vực Cấp để đột phá.");
                pay_cost(ch, 0, &[("daoVucChau", br + 1)])?;
                dv["br"] = json!(br + 1);
            }
            "dvWash" => {
                let lines = dv["van"]
                    .as_array()
                    .filter(|a| !a.is_empty())
                    .cloned()
                    .ok_or_else(|| anyhow::anyhow!("Chưa mở Vực Văn."))?;
                anyhow::ensure!(dv["pend"].is_null(), "Hãy chọn kết quả tẩy trước.");
                let locks = data["locks"].as_array().cloned().unwrap_or_default();
                let mut set = HashSet::new();
                for value in locks {
                    let i = value
                        .as_u64()
                        .filter(|n| *n < lines.len() as u64)
                        .ok_or_else(|| anyhow::anyhow!("Dòng khóa không hợp lệ."))?
                        as usize;
                    anyhow::ensure!(set.insert(i), "Dòng khóa bị trùng.");
                }
                anyhow::ensure!(
                    set.len() < lines.len(),
                    "Phải để ít nhất một dòng Vực Văn để tẩy."
                );
                let free = dv["free"].as_str() != Some(day);
                let n = set.len() as i64;
                pay_cost(
                    ch,
                    0,
                    &[("vucVanThach", 1 + n * (n + 1) / 2 - i64::from(free))],
                )?;
                if free {
                    dv["free"] = json!(day);
                }
                let candidates: Vec<_> = (0..lines.len()).filter(|i| !set.contains(i)).collect();
                let pity = dv["wp"].as_i64().unwrap_or(0);
                let guaranteed = if pity >= 39 {
                    Some(candidates[random_index(candidates.len(), draw)])
                } else {
                    None
                };
                let el = dv["el"].as_str().unwrap_or("kim");
                let mut high = false;
                let rolled: Vec<_> = lines
                    .iter()
                    .enumerate()
                    .map(|(i, line)| {
                        if set.contains(&i) {
                            line.clone()
                        } else {
                            let result = dv_line(el, guaranteed == Some(i), draw);
                            high |= result["q"] == 5;
                            result
                        }
                    })
                    .collect();
                dv["pend"] = json!(rolled);
                dv["wp"] = json!(if high { 0 } else { pity + 1 });
            }
            "dvKeep" => {
                let pending = dv["pend"]
                    .as_array()
                    .cloned()
                    .ok_or_else(|| anyhow::anyhow!("Không có kết quả tẩy Vực Văn."))?;
                if !data["keep"].as_bool().unwrap_or(false) {
                    dv["van"] = json!(pending);
                }
                dv.as_object_mut().unwrap().remove("pend");
            }
            _ => unreachable!(),
        }
    }
    ch["dv"] = dv;
    Ok(())
}

pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    day: &str,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<bool> {
    if !handles(msg) {
        return Ok(false);
    }
    if msg.starts_with("root") || msg == "phachSwap" {
        root_action(state, ch, msg, data)?;
    } else if msg.starts_with("lt") {
        lt_action(ch, msg, data, day, draw)?;
    } else if msg.starts_with("dv") {
        dv_action(ch, msg, data, day, draw)?;
    } else {
        nt_action(state, ch, msg, data, day, draw)?;
    }
    let training_attempts = match msg {
        "ltRoll" => 1,
        "ptDraw" => ch["tuLuyen"]["nt"]["lastDraw"]
            .as_array()
            .map_or(0, |draws| draws.len() as i64),
        _ => 0,
    };
    crate::systems::liveops::record_progress(
        state,
        ch,
        "tuLuyen",
        training_attempts,
        chrono::Utc::now().timestamp_millis(),
    );
    Ok(true)
}

pub(super) fn modifiers(state: &AppState, ch: &Value) -> HashMap<String, f64> {
    let mut sum = HashMap::new();
    let tl = &ch["tuLuyen"];
    let lt = &tl["lt"];
    let s = lt["s"].as_i64().unwrap_or(0).clamp(0, 90);
    let root = &ch["root"];
    let root_tiers = json!({
        "kim":[{"crit":0.015,"pvpDmgPct":0.06},{"critDmg":0.1,"defPct":0.04},{"crit":0.025,"critDmg":0.1,"maxHpPct":0.02,"pvpDmgPct":0.04}],
        "moc":[{"healPct":0.05},{"maxHpPct":0.04,"lifesteal":0.01},{"dmgPct":0.03,"lifesteal":0.01,"pvpDmgPct":0.05}],
        "thuy":[{"maxMpPct":0.08,"pvpDmgPct":0.06},{"cdr":0.03,"resPct":0.06},{"cdr":0.03,"maxHpPct":0.02,"pvpDmgPct":0.08}],
        "hoa":[{"dmgPct":0.015,"pvpDmgPct":0.02},{"dmgPct":0.015,"maxHpPct":0.03},{"dmgPct":0.01,"aspdPct":0.02,"defPct":0.03,"pvpDmgPct":0.05}],
        "tho":[{"defPct":0.05,"pvpDmgPct":0.02},{"maxHpPct":0.04,"resPct":0.06},{"dmgPct":0.03,"dmgTakenPct":-0.02}]
    });
    let generates = |el: &str| match el {
        "moc" => "hoa",
        "hoa" => "tho",
        "tho" => "kim",
        "kim" => "thuy",
        _ => "moc",
    };
    let counters = |el: &str| match el {
        "kim" => "moc",
        "moc" => "tho",
        "tho" => "thuy",
        "thuy" => "hoa",
        _ => "kim",
    };
    if let Some(elements) = root["elements"].as_array() {
        let main = elements.first().and_then(Value::as_str).unwrap_or("kim");
        for (i, el) in elements
            .iter()
            .take(2)
            .filter_map(Value::as_str)
            .enumerate()
        {
            let scale = if i == 0 {
                1.0
            } else if generates(el) == main {
                0.8
            } else if generates(main) == el || counters(main) == el {
                0.7
            } else {
                0.6
            };
            for (tier, at) in [30, 60, 90].iter().enumerate() {
                if pure(root, el) < *at {
                    continue;
                }
                let mut mods = root_tiers[el][tier].clone();
                if i > 0 || (el == "kim" && root["variant"] == "loi") {
                    if let Some(map) = mods.as_object_mut() {
                        map.remove("pvpDmgPct");
                    }
                }
                add_modifiers(&mut sum, &mods, scale);
            }
        }
    }
    add_modifiers(
        &mut sum,
        &json!({"maxHpPct":0.1/90.0,"defPct":0.08/90.0,"resPct":0.08/90.0}),
        s as f64,
    );
    if s > 60 {
        *sum.entry("dmgTakenPct".into()).or_default() -= 0.04 * (s - 60) as f64 / 30.0;
    }
    let choices = json!([[{"defPct":0.015},{"resPct":0.015},{"maxHpPct":0.012}],[{"dmgTakenPct":-0.01},{"healPct":0.04},{"defPct":0.0075,"resPct":0.0075}],[{"maxHpPct":0.02},{"healPct":0.03,"dmgTakenPct":-0.006},{"dmgTakenPct":-0.012}]]);
    for i in 0..9 {
        if s < (i + 1) * 10 {
            continue;
        }
        if let Some(t) = lt["tc"][i.to_string()].as_u64().filter(|n| *n < 3) {
            add_modifiers(&mut sum, &choices[(i / 3) as usize][t as usize], 1.0 / 3.0);
        }
        if let Some(ph) = lt["ph"][i.to_string()].as_array() {
            for line in ph {
                if let Some(k) = line["k"].as_str() {
                    if let Some(j) = PHACH_KEYS.iter().position(|a| *a == k) {
                        let q = line["q"].as_u64().unwrap_or(0).min(6) as usize;
                        let value = PHACH_VALUES[j] * [0.25, 0.4, 0.55, 0.7, 0.85, 1., 1.][q];
                        if k == "atk" {
                            *sum.entry("patkPct".into()).or_default() += value;
                            *sum.entry("matkPct".into()).or_default() += value;
                        } else {
                            *sum.entry(k.into()).or_default() += value;
                        }
                        if q == 6 {
                            *sum.entry("healPct".into()).or_default() += 0.02;
                        }
                    }
                }
            }
        }
    }
    if s >= 30 && lt["tt"]["0"] == 2 {
        *sum.entry("reflect".into()).or_default() += 0.02;
    }
    if s >= 90 && lt["tt"]["2"] == 2 {
        add_modifiers(&mut sum, &json!({"pvpTakenPct":-0.08,"effRes":0.08}), 1.);
    }
    let nt = &tl["nt"];
    let lv = nt["lv"].as_i64().unwrap_or(0).clamp(0, 50);
    add_modifiers(
        &mut sum,
        &json!({"patkPct":0.0005,"matkPct":0.0005,"maxHpPct":0.0008}),
        lv as f64,
    );
    if lv > 0 {
        if let Some(forms) = nt["forms"].as_object() {
            let awaken = forms
                .values()
                .map(|v| (v.as_i64().unwrap_or(0) - 5).max(0))
                .sum::<i64>();
            add_modifiers(
                &mut sum,
                &json!({"patkPct":0.001,"matkPct":0.001,"maxHpPct":0.0012}),
                awaken as f64,
            );
            if let Some(on) = nt["on"].as_str() {
                if let Some(def) = state.mechanics_raw["nguyenThanForms"]
                    .as_array()
                    .and_then(|a| a.iter().find(|f| f["id"] == on))
                {
                    add_modifiers(
                        &mut sum,
                        &def["passive"],
                        nt["forms"][on].as_i64().unwrap_or(0).clamp(0, 10) as f64,
                    );
                }
            }
        }
    }
    let dv = &ch["dv"];
    if dv.is_object() {
        let level = dv["lv"].as_i64().unwrap_or(0).max(0) as f64;
        let scale = if level <= 90.0 {
            level / 90.0
        } else {
            1.0 + (level - 90.0) / 270.0
        };
        add_modifiers(
            &mut sum,
            &json!({"maxHpPct":0.08,"patkPct":0.08,"matkPct":0.08}),
            scale,
        );
        let values = json!({"atk":0.0043,"maxHpPct":0.0043,"defPct":0.007,"resPct":0.007,"crit":0.0037,"critDmg":0.0093,"dmgPct":0.0037,"dmgTakenPct":-0.0031,"hit":0.0056,"critRes":0.0037,"pen":0.0056,"effRes":0.0078,"elemAtk":0.0056,"healPct":0.011});
        if let Some(lines) = dv["van"].as_array() {
            for line in lines {
                if let (Some(k), Some(q)) =
                    (line["k"].as_str(), line["q"].as_u64().filter(|q| *q <= 5))
                {
                    let value = values[k].as_f64().unwrap_or(0.0)
                        * [0., 0.3, 0.45, 0.6, 0.8, 1.][q as usize];
                    if k == "atk" {
                        add_modifiers(&mut sum, &json!({"patkPct":value,"matkPct":value}), 1.);
                    } else {
                        *sum.entry(k.into()).or_default() += value;
                    }
                }
            }
        }
    }
    sum
}

#[cfg(test)]
mod tests {
    use super::*;
    fn run(state: &AppState, ch: &mut Value, msg: &str, data: Value) -> anyhow::Result<()> {
        let mut next = ch.clone();
        action(state, &mut next, msg, &data, "2026-11-27", &mut || 0.5)?;
        *ch = next;
        Ok(())
    }
    #[test]
    fn root_refinement_charges_each_point_and_rolls_back_invalid_batches() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":3,"layer":1,"linhThach":10_000,"inventory":[{"id":"tinhPhach_kim","qty":20}],"root":{"elements":["kim"],"pure":{"kim":20}},"tuLuyen":{}});
        run(&state, &mut ch, "rootRefine", json!({"el":"kim","n":2})).unwrap();
        assert_eq!(ch["root"]["pure"]["kim"], 22);
        assert_eq!(owned_material(&ch, "tinhPhach_kim"), 16);
        assert_eq!(ch["linhThach"], 8400);
        let before = ch.clone();
        assert!(run(&state, &mut ch, "rootRefine", json!({"el":"hoa"})).is_err());
        assert_eq!(ch, before);
        assert!(run(&state, &mut ch, "rootRefine", json!({"n":80})).is_err());
        assert_eq!(ch, before);
    }
    #[test]
    fn training_requires_talent_before_crossing_stage_and_paid_rerolls_preserve_locks() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":4,"linhThach":1_000_000,"inventory":[{"id":"yeuHuyet","qty":999},{"id":"tayPhachDan","qty":5}],"tuLuyen":{"lt":{"s":9,"v":2}}});
        run(&state, &mut ch, "ltUp", json!({})).unwrap();
        let old = ch.clone();
        assert!(run(&state, &mut ch, "ltUp", json!({})).is_err());
        assert_eq!(ch, old);
        run(&state, &mut ch, "ltTc", json!({"i":0,"t":2})).unwrap();
        let line = ch["tuLuyen"]["lt"]["ph"]["0"][0].clone();
        run(&state, &mut ch, "ltRoll", json!({"i":0,"locks":[0]})).unwrap();
        assert_eq!(owned_material(&ch, "tayPhachDan"), 4);
        run(&state, &mut ch, "ltKeep", json!({"keep":true})).unwrap();
        assert_eq!(ch["tuLuyen"]["lt"]["ph"]["0"][0], line);
        assert!(run(&state, &mut ch, "ltKeep", json!({"keep":true})).is_err());
    }
    #[test]
    fn training_critical_step_is_free_and_opens_the_milestone_without_bypassing_talent() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":2,"linhThach":100_000,"inventory":[{"id":"yeuHuyet","qty":100}],"tuLuyen":{"lt":{"s":8,"v":2}}});
        let blood = (10.0 * 1.045_f64.powi(8)).round() as i64;
        let money = (2_000.0 * 1.11_f64.powi(8) / 100.0).round() as i64 * 100;
        action(
            &state,
            &mut ch,
            "ltUp",
            &json!({}),
            "2026-11-27",
            &mut || 0.0,
        )
        .unwrap();
        assert_eq!(ch["tuLuyen"]["lt"]["s"], 10);
        assert_eq!(ch["_ltCrit"], 1);
        assert_eq!(owned_material(&ch, "yeuHuyet"), 100 - blood);
        assert_eq!(ch["linhThach"], 100_000 - money);
        assert_eq!(ch["tuLuyen"]["lt"]["ph"]["0"].as_array().unwrap().len(), 2);
        assert!(run(&state, &mut ch, "ltUp", json!({})).is_err());

        // A paid step that completes a trọng cannot trigger a second step
        // into a closed realm, even with a guaranteed critical roll.
        ch["tuLuyen"]["lt"]["s"] = json!(9);
        ch.as_object_mut().unwrap().remove("_ltCrit");
        action(
            &state,
            &mut ch,
            "ltUp",
            &json!({}),
            "2026-11-27",
            &mut || 0.0,
        )
        .unwrap();
        assert_eq!(ch["tuLuyen"]["lt"]["s"], 10);
        assert!(ch["_ltCrit"].is_null());
    }
    #[test]
    fn training_batch_keeps_free_steps_and_rejects_a_forged_milestone_target() {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":3,"linhThach":1_000_000,"inventory":[{"id":"yeuHuyet","qty":999}],"tuLuyen":{"lt":{"s":0,"v":2}}});
        action(
            &state,
            &mut ch,
            "ltUp",
            &json!({"n":10}),
            "2026-11-27",
            &mut || 0.0,
        )
        .unwrap();
        assert_eq!(ch["tuLuyen"]["lt"]["s"], 10);
        assert_eq!(ch["_ltCrit"], 5);
        let paid_blood = (0..10)
            .step_by(2)
            .map(|i| (10.0 * 1.045_f64.powi(i)).round() as i64)
            .sum::<i64>();
        assert_eq!(owned_material(&ch, "yeuHuyet"), 999 - paid_blood);
        run(&state, &mut ch, "ltTc", json!({"i":0,"t":0})).unwrap();
        let before = ch.clone();
        assert!(run(&state, &mut ch, "ltUp", json!({"n":11})).is_err());
        assert_eq!(ch, before);

        let mut threshold = json!({"realm":3,"linhThach":100_000,"inventory":[{"id":"yeuHuyet","qty":100}],"tuLuyen":{"lt":{"s":0,"v":2}}});
        action(
            &state,
            &mut threshold,
            "ltUp",
            &json!({}),
            "2026-11-27",
            &mut || 0.1,
        )
        .unwrap();
        assert_eq!(threshold["tuLuyen"]["lt"]["s"], 1);
        assert!(threshold["_ltCrit"].is_null());
    }
    #[test]
    fn first_form_is_free_then_stars_and_summons_require_actual_resources() {
        let state = crate::state::test_support::state();
        let mut ch =
            json!({"realm":4,"linhThach":0,"inventory":[],"wallet":{"ngoc":30},"tuLuyen":{}});
        run(&state, &mut ch, "ptStar", json!({"form":"chuTuoc"})).unwrap();
        assert_eq!(ch["tuLuyen"]["nt"]["lv"], 1);
        assert_eq!(ch["tuLuyen"]["nt"]["on"], "chuTuoc");
        let before = ch.clone();
        assert!(run(&state, &mut ch, "ptStar", json!({"form":"chuTuoc"})).is_err());
        assert_eq!(before, ch);
        ch["tuLuyen"]["nt"]["dp"] = json!(39);
        run(&state, &mut ch, "ptDraw", json!({"n":1,"pay":"ngoc"})).unwrap();
        assert_eq!(owned_material(&ch, "thanTuongHon"), 3);
        assert_eq!(ch["wallet"]["ngoc"], 0);
        assert_eq!(ch["tuLuyen"]["nt"]["dp"], 0);
    }
}
