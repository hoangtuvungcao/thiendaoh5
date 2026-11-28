//! Gia Viên rules and catalogs from the public maps.js. Prices, growth,
//! alchemy rolls and decoration stats are all evaluated on the server.
use crate::state::AppState;
use crate::systems::inventory_smith::{
    character_level, hourly_linh_thach, insert_owned_item, pay_cost,
};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};

const BUILDINGS: [&str; 5] = ["linhDien", "danPhong", "ngocTuyen", "tinhThat", "hoVien"];
const MAIN_HERBS: [&str; 5] = [
    "huyetLinhChi",
    "xichDuongQua",
    "thietCotDang",
    "tinhMucHoa",
    "phongVuDiep",
];
const SEGMENTS: [i64; 8] = [30, 60, 85, 180, 330, 650, 2000, 2600];
const DAY_MS: i64 = 86_400_000;

fn catalog() -> &'static Value {
    crate::catalog::document("tkl_garden_public")
}

pub(super) fn handles(msg: &str) -> bool {
    matches!(
        msg,
        "gvOpen"
            | "gvHome"
            | "gvVisit"
            | "gvUp"
            | "gvPlant"
            | "gvHarvest"
            | "gvCare"
            | "gvThuc"
            | "gvKhai"
            | "gvBrew"
            | "gvTake"
            | "gvFish"
            | "gvEvent"
            | "gvWood"
            | "gvCraft"
            | "gvDecor"
            | "gvExpand"
            | "gvTheme"
            | "gvOrder"
            | "gvSteal"
            | "gvAccess"
            | "gvBookDel"
            | "gvTamMuoi"
            | "gvLike"
            | "gvBook"
    )
}

fn obj(v: &mut Value) {
    if !v.is_object() {
        *v = json!({});
    }
}
fn level(g: &Value, key: &str) -> i64 {
    g["lv"][key].as_i64().unwrap_or(1).clamp(1, 20)
}
fn ovens(level: i64) -> usize {
    if level >= 14 {
        3
    } else if level >= 7 {
        2
    } else {
        1
    }
}
fn build_cap(realm: i64) -> i64 {
    if realm < 3 {
        0
    } else {
        [3, 5, 8, 10, 12, 15, 18, 20][(realm - 3).min(7) as usize]
    }
}
fn count(data: &Value, max: i64) -> anyhow::Result<i64> {
    let n = data["n"].as_i64().unwrap_or(1);
    anyhow::ensure!((1..=max).contains(&n), "Số lượng không hợp lệ.");
    Ok(n)
}
fn idx(data: &Value, key: &str, max: usize) -> anyhow::Result<usize> {
    data[key]
        .as_u64()
        .filter(|i| *i < max as u64)
        .map(|i| i as usize)
        .ok_or_else(|| anyhow::anyhow!("Vị trí không hợp lệ."))
}
fn owned(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|v| v["id"] == id && !v["locked"].as_bool().unwrap_or(false))
        .map(|v| v["qty"].as_i64().unwrap_or(1).max(0))
        .sum()
}
fn grant(state: &AppState, ch: &mut Value, id: &str, n: i64) -> anyhow::Result<()> {
    if n > 0 {
        insert_owned_item(state, ch, json!({"id":id,"qty":n})).map_err(anyhow::Error::msg)?;
    }
    Ok(())
}
fn wallet(state: &AppState, ch: &mut Value, cur: &str, n: i64, now: i64) -> anyhow::Result<()> {
    anyhow::ensure!(
        ["ngoc", "khoa"].contains(&cur) && n >= 0,
        "Tiền tệ không hợp lệ."
    );
    let have = ch["wallet"][cur].as_i64().unwrap_or(0);
    anyhow::ensure!(have >= n, "Không đủ Tiên Ngọc.");
    obj(&mut ch["wallet"]);
    ch["wallet"][cur] = json!(have - n);
    if cur == "ngoc" {
        crate::systems::liveops::record_spend(state, ch, n, now);
    }
    Ok(())
}

fn default_decor() -> Value {
    json!([{"id":"denDa","x":7.5,"y":6.0},{"id":"denDa","x":11.5,"y":6.0,"f":1},{"id":"buiHoa","x":24.5,"y":5.0},{"id":"buiHoa","x":27.5,"y":6.5},{"id":"daCanh","x":9.5,"y":21.5}])
}

pub(super) fn normalize(ch: &mut Value, now: i64, day: &str) -> anyhow::Result<()> {
    let realm = ch["realm"].as_i64().unwrap_or(0);
    anyhow::ensure!(realm >= 3, "Gia Viên mở từ Nguyên Anh.");
    if !ch["gv"].is_object() {
        ch["gv"] = json!({});
    }
    let g = &mut ch["gv"];
    let first = !g["lv"].is_object()
        || BUILDINGS
            .iter()
            .all(|k| g["lv"][*k].as_i64().unwrap_or(0) <= 0);
    let initial = if realm > 3 {
        (build_cap(realm) - 3).max(1)
    } else {
        1
    };
    obj(&mut g["lv"]);
    for key in BUILDINGS {
        if g["lv"][key].as_i64().unwrap_or(0) <= 0 {
            g["lv"][key] = json!(if first { initial } else { 1 });
        }
    }
    for key in ["dl", "store", "gc"] {
        obj(&mut g[key]);
    }
    if first {
        for (id, n) in [("denDa", 2), ("buiHoa", 2), ("daCanh", 1)] {
            if g["gc"][id].is_null() {
                g["gc"][id] = json!(n);
            }
        }
    }
    if g["born"].is_null() {
        g["born"] = json!(now);
    }
    if g["theme"].is_null() {
        g["theme"] = json!("thanhSon");
    }
    if let Some(old) = g["plots"].as_object() {
        g["plots"] = Value::Array(
            (0..12)
                .map(|i| old.get(&i.to_string()).cloned().unwrap_or(Value::Null))
                .collect(),
        );
    }
    let mut plots = g["plots"].as_array().cloned().unwrap_or_default();
    plots.resize(12, Value::Null);
    g["plots"] = json!(plots);
    if !g["decor"].is_array() || (first && g["decor"].as_array().is_some_and(Vec::is_empty)) {
        g["decor"] = default_decor();
    }
    if !g["log"].is_array() {
        g["log"] = json!([]);
    }
    if !g["wood"].is_array() {
        g["wood"] = json!((0..3)
            .map(|_| json!({"at":now-DAY_MS,"ripe":now}))
            .collect::<Vec<_>>());
    }
    let mut fur = g["fur"].as_array().cloned().unwrap_or_default();
    fur.resize(ovens(level(g, "danPhong")).max(fur.len()), Value::Null);
    g["fur"] = json!(fur);
    if g["day"]["day"] != day {
        g["day"] = json!({"day":day,"care":0,"steal":0,"gc":{},"gs":{}});
    }
    if g["pity"].is_null() {
        g["pity"] = json!(0);
    }
    let qg = g["qg"].as_i64().unwrap_or(0);
    for plot in g["plots"].as_array_mut().unwrap() {
        if plot.is_object()
            && plot["cared"].as_i64().unwrap_or(0) == 0
            && now >= plot["ev"]["at"].as_i64().unwrap_or(i64::MAX)
            && qg > plot["ev"]["at"].as_i64().unwrap_or(i64::MAX)
        {
            let mut roll = seeded(plot["seed"].as_u64().unwrap_or(0) as u32);
            roll();
            roll();
            roll();
            if roll() < 0.5 {
                plot["cared"] = json!(1);
            }
        }
    }
    absorb_store(g, realm);
    g["ps"] = json!(feng_shui(g));
    Ok(())
}

fn plot_open(ch: &Value, g: &Value, i: usize) -> bool {
    if i == 10 {
        ch["wallet"]["topupVnd"].as_i64().unwrap_or(0) >= 500_000
    } else if i == 11 {
        g["kh"].as_bool().unwrap_or(false) || g["kh"].as_i64().unwrap_or(0) > 0
    } else {
        i < (4 + level(g, "linhDien") / 3).min(10) as usize
    }
}

/// The public client uses Mulberry32 for saved seeds. Keeping that generator
/// makes mutation and completed furnace rolls stable across reconnects.
fn seeded(seed: u32) -> impl FnMut() -> f64 {
    let mut state = seed;
    move || {
        state = state.wrapping_add(0x6d2b79f5);
        let mut t = state;
        t = (t ^ (t >> 15)).wrapping_mul(t | 1);
        t ^= t.wrapping_add((t ^ (t >> 7)).wrapping_mul(t | 61));
        ((t ^ (t >> 14)) as f64) / 4294967296.0
    }
}
fn mutated(plot: &Value) -> bool {
    plot["tien"].as_i64().unwrap_or(0) > 0
        || plot["tien"].as_bool().unwrap_or(false)
        || seeded(plot["seed"].as_u64().unwrap_or(0) as u32 ^ 1540483477)()
            < plot["mc"].as_f64().unwrap_or(0.)
                + if plot["cared"].as_i64().unwrap_or(0) > 0 {
                    0.03
                } else {
                    0.
                }
}
fn plot_yield(plot: &Value) -> i64 {
    (plot["y"].as_i64().unwrap_or(0)
        + i64::from(plot["cared"].as_i64().unwrap_or(0) > 0)
        + i64::from(plot["helped"].as_i64().unwrap_or(0) > 0))
        * if mutated(plot) { 2 } else { 1 }
}

pub(super) fn envelope(account_id: u64, ch: &Value, now: i64, owner: bool) -> Value {
    let mut g = ch["gv"].clone();
    if let Some(plots) = g["plots"].as_array_mut() {
        for plot in plots {
            if plot.is_null() {
                continue;
            }
            let mutating = now >= plot["ripe"].as_i64().unwrap_or(i64::MAX) && mutated(plot);
            if let Some(map) = plot.as_object_mut() {
                map.remove("seed");
                map.remove("mc");
                if mutating {
                    map.insert("mut".into(), json!(1));
                }
            }
        }
    }
    if !owner {
        g["log"] = json!([]);
    }
    json!({"aid":account_id.to_string(),"name":ch["name"].as_str().unwrap_or("Đạo Hữu"),"home":owner,"guests":0,"g":g})
}

/// Returns false for other item families. The caller consumes the exact
/// unlocked inventory stack in the same persisted transaction.
pub(super) fn use_item(ch: &mut Value, id: &str, n: i64, now: i64) -> anyhow::Result<bool> {
    if !id.starts_with("gs_") && !id.starts_with("gc_") && id != "theQuanGia" {
        return Ok(false);
    }
    anyhow::ensure!((1..=999).contains(&n), "Số lượng không hợp lệ.");
    let day = (chrono::DateTime::from_timestamp_millis(now)
        .ok_or_else(|| anyhow::anyhow!("Thời gian không hợp lệ."))?
        + chrono::Duration::hours(7))
    .format("%Y-%m-%d")
    .to_string();
    normalize(ch, now, &day)?;
    let g = &mut ch["gv"];
    if let Some(theme) = id.strip_prefix("gs_") {
        anyhow::ensure!(n == 1, "Mỗi lần chỉ mở một Phong Cảnh.");
        anyhow::ensure!(
            catalog()["themes"]
                .as_array()
                .unwrap()
                .iter()
                .any(|v| v["id"] == theme && v["src"]["by"] != "free"),
            "Phong Cảnh không hợp lệ."
        );
        let mut themes = g["th"].as_array().cloned().unwrap_or_default();
        anyhow::ensure!(!themes.iter().any(|v| v == theme), "Đã mở Phong Cảnh này.");
        themes.push(json!(theme));
        g["th"] = json!(themes);
    } else if let Some(id) = id.strip_prefix("gc_") {
        let def = furniture(id).ok_or_else(|| anyhow::anyhow!("Gia cụ không hợp lệ."))?;
        anyhow::ensure!(def["src"]["by"] != "craft", "Gia cụ này cần được chế tạo.");
        g["gc"][id] = json!(g["gc"][id]
            .as_i64()
            .unwrap_or(0)
            .checked_add(n)
            .ok_or_else(|| anyhow::anyhow!("Kho gia cụ đã đầy."))?);
    } else {
        g["qg"] = json!(g["qg"]
            .as_i64()
            .unwrap_or(0)
            .max(now)
            .checked_add(30 * DAY_MS * n)
            .ok_or_else(|| anyhow::anyhow!("Thời hạn Quản Gia không hợp lệ."))?);
    }
    g["ps"] = json!(feng_shui(g));
    Ok(true)
}

fn capacity(line: &str, realm: i64) -> i64 {
    let from = catalog()["pills"][line]["from"].as_i64().unwrap_or(3);
    (from..=realm.min(10))
        .map(|r| SEGMENTS[(r - 3) as usize])
        .sum()
}
fn absorb(g: &mut Value, line: &str, added: i64, realm: i64) {
    let old = g["dl"][line].as_i64().unwrap_or(0);
    let stored = g["store"][line].as_i64().unwrap_or(0);
    let total = (stored + added).min((capacity(line, 10) - old).max(0));
    let take = total.min((capacity(line, realm) - old).max(0));
    g["dl"][line] = json!(old + take);
    if total > take {
        g["store"][line] = json!(total - take);
    } else {
        g["store"].as_object_mut().unwrap().remove(line);
    }
}
fn absorb_store(g: &mut Value, realm: i64) {
    for line in catalog()["pills"].as_object().unwrap().keys() {
        absorb(g, line, 0, realm);
    }
}

fn main_herb_cost(ch: &Value, n: i64) -> anyhow::Result<Vec<(&'static str, i64)>> {
    let mut left: Vec<_> = MAIN_HERBS.iter().map(|id| (*id, owned(ch, id))).collect();
    anyhow::ensure!(
        left.iter().map(|(_, n)| n).sum::<i64>() >= n,
        "Không đủ dược liệu chính."
    );
    let mut spent = [0_i64; 5];
    for _ in 0..n {
        let mut best = 0;
        for i in 1..left.len() {
            if left[i].1 > left[best].1 {
                best = i;
            }
        }
        left[best].1 -= 1;
        spent[best] += 1;
    }
    Ok(MAIN_HERBS
        .iter()
        .enumerate()
        .filter_map(|(i, id)| (spent[i] > 0).then_some((*id, spent[i])))
        .collect())
}
fn furniture(id: &str) -> Option<&'static Value> {
    catalog()["furniture"]
        .as_array()?
        .iter()
        .find(|v| v["id"] == id)
}
fn feng_shui(g: &Value) -> i64 {
    let mut n: HashMap<&str, i32> = HashMap::new();
    let mut score = 0.;
    if let Some(list) = g["decor"].as_array() {
        for piece in list {
            if let Some(id) = piece["id"].as_str() {
                if let Some(def) = furniture(id) {
                    let count = n.entry(id).or_default();
                    let tier = def["tier"].as_u64().unwrap_or(1).clamp(1, 4) as usize;
                    score += [0., 6., 18., 45., 100.][tier] * 0.5_f64.powi(*count);
                    *count += 1;
                }
            }
        }
    }
    let mut seen = HashSet::new();
    for id in g["th"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_str)
    {
        if !seen.insert(id) {
            continue;
        }
        if let Some(theme) = catalog()["themes"]
            .as_array()
            .unwrap()
            .iter()
            .find(|v| v["id"] == id)
        {
            let tier = theme["tier"].as_u64().unwrap_or(1).min(4) as usize;
            if tier > 1 {
                score += [0., 6., 18., 45., 100.][tier];
            }
        }
    }
    score.round() as i64
}
pub(super) fn map_id(g: &Value) -> &'static str {
    let theme = g["theme"].as_str().unwrap_or("thanhSon");
    let key = catalog()["themes"]
        .as_array()
        .and_then(|a| a.iter().find(|t| t["id"] == theme))
        .and_then(|t| t["map"].as_str())
        .unwrap_or("dongPhu");
    key
}

fn layout(g: &Value) -> &'static Value {
    &catalog()["layouts"][map_id(g)]
}

pub(super) fn on_meditation_plate(g: &Value, x: f64, y: f64) -> bool {
    let plate = &layout(g)["plate"];
    let Some((px, py, radius)) = plate["x"]
        .as_f64()
        .zip(plate["y"].as_f64())
        .zip(plate["r"].as_f64())
        .map(|((x, y), r)| (x, y, r))
    else {
        return false;
    };
    // Public maps.js fh uses an ellipse in world coordinates, not the
    // furniture or building hit box.
    (x - px).hypot((y - py) * 1.6) <= radius
}

pub(super) fn tinh_that_meditation_bonus(g: &Value, guest: bool) -> f64 {
    let lv = g["lv"]["tinhThat"].as_i64().unwrap_or(0).clamp(0, 20);
    0.015 * (lv - if guest { 5 } else { 0 }).max(0) as f64
}

pub(super) fn linh_uan(ch: &Value) -> i64 {
    if ch["realm"].as_i64().unwrap_or(0) < 3 || !ch["gv"]["lv"].is_object() {
        return 0;
    }
    10 * BUILDINGS
        .iter()
        .map(|b| ch["gv"]["lv"][*b].as_i64().unwrap_or(0).clamp(0, 20))
        .sum::<i64>()
}

pub(super) fn permanent_meditation_bonus(ch: &Value) -> f64 {
    // Public maps.js lh: this personal bonus also applies outside Động Phủ.
    linh_uan(ch) as f64 * 0.0001
}

pub(super) fn check_position(
    g: &Value,
    msg: &str,
    data: &Value,
    (x, y): (f64, f64),
) -> anyhow::Result<()> {
    let map = layout(g);
    if msg == "gvFish" {
        let pond = &map["pond"];
        let dx = (x - pond["x"].as_f64().unwrap_or(0.)) / (pond["rx"].as_f64().unwrap_or(1.) + 1.6);
        let dy = (y - pond["y"].as_f64().unwrap_or(0.)) / (pond["ry"].as_f64().unwrap_or(1.) + 1.6);
        anyhow::ensure!(dx * dx + dy * dy <= 1., "Hãy ra bờ hồ Ngọc Tuyền.");
    } else {
        let p = if msg == "gvWood" {
            &map["spots"]["wood"][idx(data, "i", 3)?]
        } else {
            &map["spots"]["plots"][idx(data, "plot", 12)?]
        };
        anyhow::ensure!(
            (x - p[0].as_f64().unwrap_or(0.)).hypot(y - p[1].as_f64().unwrap_or(0.)) <= 2.,
            "Cần đứng gần ô đất hoặc Linh Mộc."
        );
    }
    Ok(())
}

#[allow(clippy::too_many_arguments)]
pub(super) fn foreign_action(
    state: &AppState,
    actor: &mut Value,
    owner: &mut Value,
    aid: u64,
    owner_id: u64,
    msg: &str,
    data: &Value,
    now: i64,
    day: &str,
    position: (f64, f64),
    owner_home: bool,
    close: bool,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<()> {
    anyhow::ensure!(aid != owner_id, "Đây là Động Phủ của bạn.");
    anyhow::ensure!(
        matches!(msg, "gvCare" | "gvSteal" | "gvLike" | "gvBook"),
        "Chỉ chủ Động Phủ được thực hiện thao tác này."
    );
    normalize(actor, now, day)?;
    normalize(owner, now, day)?;
    let key = owner_id.to_string();
    if msg == "gvLike" {
        let n = actor["gv"]["day"]["lk"].as_i64().unwrap_or(0);
        anyhow::ensure!(
            n < 10 && actor["gv"]["day"]["lg"][&key].is_null(),
            "Đã tán thưởng Động Phủ này hoặc hết lượt hôm nay."
        );
        actor["gv"]["day"]["lk"] = json!(n + 1);
        actor["gv"]["day"]["lg"][&key] = json!(1);
        let week = week_key(day)?;
        let n = if owner["gv"]["nk"]["w"] == week {
            owner["gv"]["nk"]["n"].as_i64().unwrap_or(0)
        } else {
            0
        };
        let all = owner["gv"]["nk"]["all"].as_i64().unwrap_or(0);
        owner["gv"]["nk"] = json!({"w":week,"n":n+1,"all":all+1});
        return Ok(());
    }
    if msg == "gvBook" {
        anyhow::ensure!(
            actor["gv"]["day"]["bk"][&key].is_null()
                && actor["gv"]["day"]["bk"]
                    .as_object()
                    .map_or(0, serde_json::Map::len)
                    < 10,
            "Đã viết lưu bút hoặc hết lượt hôm nay."
        );
        let text = data["text"].as_str().unwrap_or("").trim();
        anyhow::ensure!(
            !text.is_empty() && text.chars().count() <= 60 && !text.chars().any(char::is_control),
            "Lưu bút phải từ 1 đến 60 ký tự."
        );
        let lower = text.to_lowercase();
        anyhow::ensure!(
            !["http://", "https://", "www."]
                .iter()
                .any(|s| lower.contains(s)),
            "Lưu bút không gửi được đường dẫn."
        );
        if !owner["gv"]["book"].is_array() {
            owner["gv"]["book"] = json!([]);
        }
        owner["gv"]["book"]
            .as_array_mut()
            .unwrap()
            .push(json!({"aid":aid.to_string(),"name":actor["name"],"at":now,"text":text}));
        actor["gv"]["day"]["bk"][&key] = json!(1);
        return Ok(());
    }
    check_position(&owner["gv"], msg, data, position)?;
    let i = idx(data, "plot", 12)?;
    let plot = owner["gv"]["plots"][i].clone();
    anyhow::ensure!(plot.is_object(), "Ô đất chưa gieo trồng.");
    let name = actor["name"].as_str().unwrap_or("Đạo Hữu").to_string();
    let herb = plot["herb"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Dược liệu không hợp lệ."))?
        .to_string();
    let mut record = json!({"aid":aid.to_string(),"name":name,"at":now,"plot":i,"herb":herb});
    if msg == "gvCare" {
        anyhow::ensure!(
            now < plot["ripe"].as_i64().unwrap_or(0),
            "Dược liệu đã chín."
        );
        anyhow::ensure!(
            plot["helped"].as_i64().unwrap_or(0) == 0,
            "Ô đất đã được chăm hộ."
        );
        anyhow::ensure!(close, "Cần thân mật từ 20 hoặc cùng tông môn để chăm hộ.");
        let n = actor["gv"]["day"]["care"].as_i64().unwrap_or(0);
        let gc = actor["gv"]["day"]["gc"][&key].as_i64().unwrap_or(0);
        let recv = if owner["gv"]["recv"]["day"] == day {
            owner["gv"]["recv"]["n"].as_i64().unwrap_or(0)
        } else {
            0
        };
        anyhow::ensure!(
            n < 10 && gc < 3 && recv < 10,
            "Đã chạm giới hạn chăm hộ trong ngày."
        );
        grant(state, actor, &herb, 1)?;
        if n + 1 == 10 {
            grant(state, actor, "tienChung", 1)?;
        }
        owner["gv"]["plots"][i]["helped"] = json!(1);
        owner["gv"]["recv"] = json!({"day":day,"n":recv+1});
        actor["gv"]["day"]["care"] = json!(n + 1);
        actor["gv"]["day"]["gc"][&key] = json!(gc + 1);
        record["k"] = json!("care");
    } else {
        anyhow::ensure!(
            now >= plot["ripe"].as_i64().unwrap_or(i64::MAX) + 1_800_000,
            "Dược liệu chưa chín đủ 30 phút."
        );
        anyhow::ensure!(
            plot["stolen"].is_null()
                && plot["tien"].as_i64().unwrap_or(0) == 0
                && !plot["tien"].as_bool().unwrap_or(false),
            "Ô đất đã bị hái hoặc được Tiên Chủng bảo vệ."
        );
        let qty = plot_yield(&plot) / 5;
        anyhow::ensure!(
            qty > 0 && !owner_home,
            "Không thể hái khi chủ đang ở Động Phủ."
        );
        let used = actor["gv"]["rv"].as_array().cloned().unwrap_or_default();
        let revenge = actor["gv"]["log"]
            .as_array()
            .into_iter()
            .flatten()
            .find(|entry| {
                entry["k"] == "steal"
                    && entry["aid"] == owner_id.to_string()
                    && now < entry["at"].as_i64().unwrap_or(0) + DAY_MS
                    && !used.iter().any(|at| at == &entry["at"])
            })
            .map(|entry| entry["at"].clone());
        let n = actor["gv"]["day"]["steal"].as_i64().unwrap_or(0);
        let gs = actor["gv"]["day"]["gs"][&key].as_i64().unwrap_or(0);
        if let Some(at) = revenge {
            let mut used = used;
            used.push(at);
            actor["gv"]["rv"] = json!(used);
        } else {
            anyhow::ensure!(
                now >= owner["gv"]["born"].as_i64().unwrap_or(now) + 3 * DAY_MS,
                "Động Phủ mới được bảo vệ ba ngày."
            );
            anyhow::ensure!(
                actor["realm"].as_i64().unwrap_or(0) - owner["realm"].as_i64().unwrap_or(0) < 2,
                "Không thể hái của người thấp hơn hai cảnh giới."
            );
            anyhow::ensure!(
                actor["partner"] != owner["name"],
                "Không thể hái của đạo lữ."
            );
            anyhow::ensure!(n < 10 && gs < 3, "Đã chạm giới hạn hái trộm trong ngày.");
            actor["gv"]["day"]["steal"] = json!(n + 1);
            actor["gv"]["day"]["gs"][&key] = json!(gs + 1);
            if draw() < (0.1 + 0.025 * level(&owner["gv"], "hoVien") as f64).min(0.6) {
                record["k"] = json!("repel");
                owner["gv"]["log"].as_array_mut().unwrap().push(record);
                return Ok(());
            }
        }
        grant(state, actor, &herb, qty)?;
        owner["gv"]["plots"][i]["stolen"] =
            json!({"aid":aid.to_string(),"name":name,"at":now,"qty":qty});
        record["k"] = json!("steal");
        record["qty"] = json!(qty);
    }
    owner["gv"]["log"].as_array_mut().unwrap().push(record);
    Ok(())
}

pub(super) fn spawn(g: &Value) -> (f64, f64) {
    let p = &layout(g)["spots"]["spawn"];
    (p[0].as_f64().unwrap_or(18.), p[1].as_f64().unwrap_or(13.6))
}

fn day_seed(aid: u64, day: &str, salt: u32) -> u32 {
    let mut seed = (aid as u32).wrapping_mul(2654435761) ^ salt;
    for byte in day.bytes() {
        seed = (seed ^ byte as u32).wrapping_mul(16777619);
    }
    seed
}

fn visitor_events(aid: u64, day: &str) -> anyhow::Result<Vec<Value>> {
    // maps.js lg: independent daily RNG stream and a one-hour visit in
    // each morning/afternoon/evening window, using the public UTC+7 day.
    let date = chrono::NaiveDate::parse_from_str(day, "%Y-%m-%d")?;
    let start = date
        .and_hms_opt(0, 0, 0)
        .unwrap()
        .and_utc()
        .timestamp_millis()
        - 7 * 3_600_000;
    let mut draw = seeded(day_seed(aid, day, 3710));
    Ok([(7, 12), (12, 18), (18, 23)]
        .into_iter()
        .enumerate()
        .map(|(i, (from, until))| {
            let at = start
                + ((from as f64 + draw() * (until - from - 1) as f64) * 3_600_000.).round() as i64;
            let kind = ["hac", "thuongLu", "loc", "yeu"][(draw() * 4.).floor() as usize];
            let spot = (draw() * 4.).floor() as usize;
            json!({"i":i,"k":kind,"at":at,"end":at+3_600_000,"spot":spot})
        })
        .collect())
}

pub(super) fn claim_visitor(
    ch: &mut Value,
    aid: u64,
    data: &Value,
    now: i64,
    day: &str,
    (x, y): (f64, f64),
) -> anyhow::Result<()> {
    normalize(ch, now, day)?;
    let i = idx(data, "i", 3)?;
    let event = visitor_events(aid, day)?[i].clone();
    let used = ch["gv"]["day"]["ev"].as_u64().unwrap_or(0);
    anyhow::ensure!(
        now >= event["at"].as_i64().unwrap()
            && now < event["end"].as_i64().unwrap()
            && used & (1 << i) == 0,
        "Lượt khách ghé Động Phủ này đã qua — mỗi ngày ba lượt (sáng · chiều · tối), có mặt ở Động Phủ là gặp"
    );
    let spot = event["spot"].as_u64().unwrap() as usize;
    let position = &layout(&ch["gv"])["ev"][spot];
    anyhow::ensure!(
        (x - position[0].as_f64().unwrap()).hypot(y - position[1].as_f64().unwrap()) < 1.8,
        "Hãy tới gần vị khách đang ghé Động Phủ."
    );
    let mut g = ch["gv"].clone();
    // Local rules for server-only gift tables keep all four visitors useful,
    // deterministic and limited to the server-generated daily encounter.
    match event["k"].as_str().unwrap_or("") {
        "thuongLu" => {
            if g["ord"]["day"] != day {
                g["ord"] = daily_orders(aid, day, ch, &g)?;
            }
            let order = make_order(ch, &g, "tl", &mut HashMap::new(), &mut || 0.5);
            g["ord"]["list"]
                .as_array_mut()
                .ok_or_else(|| anyhow::anyhow!("Đơn Dược Hội không hợp lệ."))?
                .push(order);
            g["day"]["visitorGift"] = json!("Thương Lữ để lại đơn Dược Hội trả gấp rưỡi.");
        }
        "hac" => {
            for plot in g["plots"]
                .as_array_mut()
                .unwrap()
                .iter_mut()
                .filter(|p| p.is_object())
            {
                plot["ripe"] = json!(plot["ripe"]
                    .as_i64()
                    .unwrap_or(now)
                    .saturating_sub(3_600_000)
                    .max(now));
            }
            for brew in g["fur"]
                .as_array_mut()
                .unwrap()
                .iter_mut()
                .filter(|p| p.is_object())
            {
                brew["ends"] = json!(brew["ends"]
                    .as_i64()
                    .unwrap_or(now)
                    .saturating_sub(600_000)
                    .max(now));
            }
            g["day"]["visitorGift"] =
                json!("Tiên Hạc ban linh vũ: cây lớn nhanh 1 giờ, lò đan nhanh 10 phút.");
        }
        "loc" => {
            g["day"]["fb"] = json!(g["day"]["fb"].as_i64().unwrap_or(0) + 2);
            let gift = (hourly_linh_thach(character_level(ch)) * 0.05).round() as i64;
            ch["linhThach"] = json!(ch["linhThach"].as_i64().unwrap_or(0).saturating_add(gift));
            g["day"]["visitorGift"] = json!(format!(
                "Linh Lộc tặng {gift} linh thạch và 2 lượt câu cá hôm nay."
            ));
        }
        "yeu" => {
            for plot in g["plots"]
                .as_array_mut()
                .unwrap()
                .iter_mut()
                .filter(|p| p.is_object())
            {
                plot["y"] = json!(plot["y"].as_i64().unwrap_or(5).saturating_add(2));
            }
            g["day"]["visitorGift"] =
                json!("Tiểu Yêu chăm vườn: mỗi cây hiện tại tăng 2 sản lượng.");
        }
        _ => anyhow::bail!("Vị khách không hợp lệ."),
    }
    g["day"]["ev"] = json!(used | (1 << i));
    ch["gv"] = g;
    Ok(())
}

pub(super) fn week_key(day: &str) -> anyhow::Result<String> {
    use chrono::Datelike;
    let date = chrono::NaiveDate::parse_from_str(day, "%Y-%m-%d")?;
    Ok(format!(
        "W{}",
        date - chrono::Duration::days(date.weekday().num_days_from_monday() as i64)
    ))
}

fn make_order(
    ch: &Value,
    g: &Value,
    kind: &str,
    repeats: &mut HashMap<String, i64>,
    draw: &mut dyn FnMut() -> f64,
) -> Value {
    // Object.keys(_m) order in public maps.js is part of the seeded selection.
    let ids = [
        "huyetLinhChi",
        "xichDuongQua",
        "thietCotDang",
        "tinhMucHoa",
        "phongVuDiep",
        "thanhTamThao",
        "tuVanChi",
        "huyenSuongLan",
        "cuuDiepTienThao",
    ];
    let ld = level(g, "linhDien");
    let mut available: Vec<&str> = ids
        .into_iter()
        .filter(|id| {
            catalog()["herbs"][*id]["role"] != "sub"
                && catalog()["herbs"][*id]["ld"].as_i64().unwrap_or(99) <= ld
        })
        .collect();
    let big = kind == "big";
    let n = available.len().min(if big { 3 } else { 2 });
    let qty = (3.
        * (4 + ld / 3).min(10).min(12) as f64
        * (5 + ld / 4) as f64
        * 0.05
        * if big { 2. } else { 1. })
    .ceil() as i64;
    let mut need = Vec::new();
    for i in 0..n {
        let weights: Vec<f64> = available
            .iter()
            .map(|id| {
                (1. + owned(ch, id) as f64).sqrt()
                    / (1 + 2 * repeats.get(*id).copied().unwrap_or(0)) as f64
            })
            .collect();
        let id = available.remove(weighted(&weights, draw));
        need.push(json!({"item":id,"qty":((qty as f64/n as f64).round() as i64+if i==0 {qty%n as i64}else{0}).max(1)}));
        *repeats.entry(id.into()).or_default() += 1;
    }
    need.push(json!({"item":"linhNgu","qty":if big {2}else{1}}));
    let mut order = json!({"need":need,"h":if big {0.6}else if kind=="tl" {0.45}else{0.3},"seal":if big {40}else if kind=="tl"{15}else{10}});
    if big {
        order["big"] = json!(1);
    }
    if kind == "tl" {
        order["tl"] = json!(1);
        order["need"] = json!([{"item":"linhNgu","qty":3},{"item":"linhMoc","qty":5}]);
    }
    order
}

fn daily_orders(aid: u64, day: &str, ch: &Value, g: &Value) -> anyhow::Result<Value> {
    use chrono::Datelike;
    let date = chrono::NaiveDate::parse_from_str(day, "%Y-%m-%d")?;
    let mut draw = seeded(day_seed(aid, day, 208));
    let mut repeats = HashMap::new();
    let mut list: Vec<Value> = (0..3)
        .map(|_| make_order(ch, g, "normal", &mut repeats, &mut draw))
        .collect();
    if date.weekday() == chrono::Weekday::Sun {
        list.push(make_order(ch, g, "big", &mut repeats, &mut draw));
    }
    Ok(json!({"day":day,"list":list}))
}

fn order_reward(state: &AppState, ch: &Value, order: &Value) -> anyhow::Result<i64> {
    // activityDrops.js Ll: round(order.h * 500 * average loot of Fl(level)).
    let field: HashSet<&str> = state
        .maps
        .values()
        .filter(|m| {
            !["vault", "war", "instanced", "contest"]
                .iter()
                .any(|k| m[*k].as_bool().unwrap_or(false))
                && m["hoangLang"].is_null()
        })
        .flat_map(|m| {
            m["spawns"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(|s| s["monster"].as_str())
        })
        .collect();
    let mut mobs: Vec<&Value> = state
        .monsters_catalog
        .values()
        .filter(|m| {
            field.contains(m["id"].as_str().unwrap_or(""))
                && !["boss", "elite", "rare", "champ"]
                    .iter()
                    .any(|k| m[*k].as_bool().unwrap_or(false))
        })
        .collect();
    mobs.sort_by_key(|m| m["level"].as_i64().unwrap_or(0));
    let mob = mobs
        .iter()
        .rev()
        .find(|m| m["level"].as_i64().unwrap_or(0) <= character_level(ch))
        .or_else(|| mobs.first())
        .ok_or_else(|| anyhow::anyhow!("Thiếu dữ liệu phần thưởng đơn hàng."))?;
    let average = (mob["linhThach"][0].as_f64().unwrap_or(0.)
        + mob["linhThach"][1].as_f64().unwrap_or(0.))
        / 2.;
    Ok((order["h"].as_f64().unwrap_or(0.) * 500. * average).round() as i64)
}

pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
    day: &str,
    draw: &mut dyn FnMut() -> f64,
) -> anyhow::Result<()> {
    normalize(ch, now, day)?;
    let realm = ch["realm"].as_i64().unwrap_or(0);
    let mut g = ch["gv"].clone();
    let aid = ch["id"]
        .as_str()
        .and_then(|s| s.strip_prefix("r-"))
        .and_then(|s| s.parse::<u64>().ok())
        .unwrap_or(0);
    if g["ord"]["day"] != day {
        g["ord"] = daily_orders(aid, day, ch, &g)?;
    }
    let mut quest_event = None;
    match msg {
        "gvOpen" | "gvHome" => {
            if data["seen"].as_bool().unwrap_or(false) {
                g["seen"] = json!(now);
            }
        }
        "gvUp" => {
            let b = data["b"].as_str().unwrap_or("");
            anyhow::ensure!(BUILDINGS.contains(&b), "Công trình không hợp lệ.");
            let next = level(&g, b) + 1;
            anyhow::ensure!(
                next <= build_cap(realm),
                "Công trình đã chạm trần cảnh giới."
            );
            let materials = main_herb_cost(ch, 2 * next)?;
            pay_cost(
                ch,
                (0.04 * next as f64 * hourly_linh_thach(character_level(ch))).round() as i64,
                &materials,
            )?;
            g["lv"][b] = json!(next);
            let mut fur = g["fur"].as_array().cloned().unwrap_or_default();
            fur.resize(ovens(level(&g, "danPhong")).max(fur.len()), Value::Null);
            g["fur"] = json!(fur);
        }
        "gvPlant" => {
            let list=data["list"].as_array().cloned().unwrap_or_else(||vec![json!({"plot":data["plot"],"herb":data.get("herb").or_else(||data.get("seed")).cloned().unwrap_or(Value::Null),"tien":data["tien"]})]);
            anyhow::ensure!(
                !list.is_empty() && list.len() <= 12,
                "Danh sách gieo trồng không hợp lệ."
            );
            let mut seen = HashSet::new();
            for item in list {
                let i = idx(&item, "plot", 12)?;
                let herb = item["herb"].as_str().unwrap_or("");
                let def = &catalog()["herbs"][herb];
                anyhow::ensure!(
                    seen.insert(i) && g["plots"][i].is_null() && plot_open(ch, &g, i),
                    "Ô đất chưa mở hoặc đã được gieo trồng."
                );
                anyhow::ensure!(
                    def.is_object() && level(&g, "linhDien") >= def["ld"].as_i64().unwrap_or(99),
                    "Dược liệu chưa được mở."
                );
                let tien = item["tien"].as_bool().unwrap_or(false);
                if tien {
                    pay_cost(ch, 0, &[("tienChung", 1)])?;
                }
                let water = level(&g, "ngocTuyen");
                let duration = (def["hours"].as_f64().unwrap_or(6.)
                    * 3_600_000.
                    * (1. - 0.015 * water as f64))
                    .round() as i64;
                let seed = (draw() * u32::MAX as f64) as u32;
                let mut plot = json!({"herb":herb,"at":now,"ripe":now+duration,"y":5+level(&g,"linhDien")/4,"seed":seed,"mc":0.03+0.0025*water as f64});
                if tien {
                    plot["tien"] = json!(1);
                }
                let sub = catalog()["herbs"]
                    .as_object()
                    .unwrap()
                    .iter()
                    .filter(|(_, v)| {
                        v["role"] == "sub"
                            && v["ld"].as_i64().unwrap_or(99) <= level(&g, "linhDien")
                    })
                    .max_by_key(|(_, v)| v["ld"].as_i64().unwrap_or(0))
                    .map(|(id, _)| id.as_str());
                if let Some(sub) = sub {
                    plot["px"] = json!(sub);
                }
                let mut random = seeded(seed);
                if random() < 0.6 {
                    let at = now + (duration as f64 * (0.25 + 0.5 * random())).round() as i64;
                    let kind = (random() * 3.).floor() as i64;
                    plot["ev"] =
                        json!({"k":kind,"at":at,"end":(at+(90+6*water)*60_000).min(now+duration)});
                }
                g["plots"][i] = plot;
            }
            quest_event = Some(("plant", seen.len() as i64));
        }
        "gvCare" => {
            let i = idx(data, "plot", 12)?;
            let plot = &mut g["plots"][i];
            anyhow::ensure!(
                plot.is_object()
                    && plot["cared"].as_i64().unwrap_or(0) == 0
                    && now < plot["ripe"].as_i64().unwrap_or(0)
                    && now >= plot["ev"]["at"].as_i64().unwrap_or(i64::MAX)
                    && now < plot["ev"]["end"].as_i64().unwrap_or(0),
                "Chưa có sự kiện chăm sóc ô đất này."
            );
            plot["cared"] = json!(1);
        }
        "gvHarvest" => {
            let request = data["plot"].as_i64().unwrap_or(-1);
            anyhow::ensure!((-1..12).contains(&request), "Ô đất không hợp lệ.");
            let mut harvested = 0;
            for i in 0..12 {
                if request >= 0 && request != i as i64 {
                    continue;
                }
                let plot = g["plots"][i].clone();
                if !plot.is_object() || now < plot["ripe"].as_i64().unwrap_or(i64::MAX) {
                    continue;
                }
                let herb = plot["herb"]
                    .as_str()
                    .ok_or_else(|| anyhow::anyhow!("Dược liệu không hợp lệ."))?;
                grant(
                    state,
                    ch,
                    herb,
                    (plot_yield(&plot) - plot["stolen"]["qty"].as_i64().unwrap_or(0)).max(0),
                )?;
                if mutated(&plot) {
                    if let Some(sub) = plot["px"].as_str() {
                        grant(state, ch, sub, 1)?;
                    }
                }
                g["plots"][i] = Value::Null;
                harvested += 1;
            }
            anyhow::ensure!(harvested > 0, "Chưa có dược liệu chín để thu hoạch.");
            quest_event = Some(("harvest", harvested));
            crate::systems::liveops::record_progress(state, ch, "giaVien", harvested, now);
        }
        "gvThuc" => {
            anyhow::ensure!(
                g["plots"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|p| p.is_object() && now < p["ripe"].as_i64().unwrap_or(0)),
                "Không có dược liệu đang lớn."
            );
            let used = g["day"]["thuc"].as_i64().unwrap_or(0);
            if owned(ch, "thucLinhPhu") > 0 {
                pay_cost(ch, 0, &[("thucLinhPhu", 1)])?;
            } else {
                let pay = data["pay"].as_str().unwrap_or("ngoc");
                anyhow::ensure!(
                    pay != "khoa" || used <= 0,
                    "Chỉ lượt đầu trong ngày được dùng ngọc khóa."
                );
                wallet(state, ch, pay, (30 * (used + 1)).min(300), now)?;
            }
            g["day"]["thuc"] = json!(used + 1);
            for p in g["plots"].as_array_mut().unwrap() {
                if p.is_object() && now < p["ripe"].as_i64().unwrap_or(0) {
                    p["ripe"] = json!(now);
                    if p["ev"].is_object() {
                        p["ev"]["end"] = json!(now);
                    }
                }
            }
        }
        "gvKhai" => {
            anyhow::ensure!(
                !g["kh"].as_bool().unwrap_or(false) && g["kh"].as_i64().unwrap_or(0) == 0,
                "Đã khai hoang ô đất này."
            );
            wallet(state, ch, "ngoc", 980, now)?;
            g["kh"] = json!(1);
        }
        "gvBrew" => {
            let line = data["line"].as_str().unwrap_or("");
            let recipe = &catalog()["pills"][line];
            let n = count(data, 10)?;
            let fire = data["fire"].as_str().unwrap_or("vo");
            let i = idx(
                &json!({"lo":data["lo"].as_u64().unwrap_or(0)}),
                "lo",
                ovens(level(&g, "danPhong")),
            )?;
            anyhow::ensure!(
                recipe.is_object() && ["vo", "van"].contains(&fire),
                "Đan phương hoặc hỏa pháp không hợp lệ."
            );
            anyhow::ensure!(
                realm >= recipe["from"].as_i64().unwrap_or(99)
                    && level(&g, "linhDien")
                        >= catalog()["herbs"][recipe["herb"].as_str().unwrap_or("")]["ld"]
                            .as_i64()
                            .unwrap_or(99),
                "Chưa mở đan phương này."
            );
            anyhow::ensure!(g["fur"][i].is_null(), "Lò đan đang bận.");
            let in_furnace = g["fur"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|v| v["line"] == line)
                .map(|v| v["dl"].as_i64().unwrap_or(0))
                .sum::<i64>();
            anyhow::ensure!(
                g["dl"][line].as_i64().unwrap_or(0)
                    + g["store"][line].as_i64().unwrap_or(0)
                    + in_furnace
                    < capacity(line, 10),
                "Đan dược này đã đạt dược lực tối đa."
            );
            let sub = data["sub"].as_str().filter(|s| !s.is_empty());
            if let Some(id) = sub {
                anyhow::ensure!(
                    catalog()["herbs"][id]["role"] == "sub"
                        && level(&g, "linhDien")
                            >= catalog()["herbs"][id]["ld"].as_i64().unwrap_or(99),
                    "Phụ dược chưa mở."
                );
            }
            let mut cost = vec![
                (recipe["herb"].as_str().unwrap(), 3 * n),
                ("thanhTamThao", n),
            ];
            if let Some(id) = sub {
                cost.push((id, n));
            }
            pay_cost(ch, 0, &cost)?;
            let seed = (draw() * u32::MAX as f64) as u32;
            let mut random = seeded(seed);
            let t = (level(&g, "danPhong") - 1) as f64 / 19.;
            let mut weights = [0.; 4];
            for j in 0..4 {
                weights[j] =
                    [55., 35., 9., 1.][j] + ([15., 40., 35., 10.][j] - [55., 35., 9., 1.][j]) * t;
            }
            if sub == Some("cuuDiepTienThao") {
                weights[3] *= 3.;
            }
            let floor = sub
                .and_then(|s| catalog()["herbs"][s]["floor"].as_u64())
                .unwrap_or(0) as usize;
            let mut pity = g["pity"].as_i64().unwrap_or(0);
            let mut qualities = [0_i64; 4];
            let mut dl = 0;
            for _ in 0..n {
                let mut q = weighted(&weights, &mut random).max(floor);
                if fire == "van" {
                    q = q.max(weighted(&weights, &mut random).max(floor));
                }
                if pity >= 12 {
                    q = q.max(2);
                }
                pity = if q >= 2 { 0 } else { pity + 1 };
                qualities[q] += 1;
                dl += [2, 3, 5, 8][q];
            }
            let ends = if fire == "vo" {
                now
            } else {
                now + (7_200_000. * (1. - 0.02 * level(&g, "danPhong") as f64)).round() as i64
            };
            g["fur"][i] = json!({"line":line,"n":n,"fire":fire,"q":qualities,"dl":dl,"at":now,"ends":ends,"seed":seed});
            if let Some(id) = sub {
                g["fur"][i]["sub"] = json!(id);
            }
            g["pity"] = json!(pity);
            quest_event = Some(("brew", n));
        }
        "gvTake" => {
            let mut ready = 0;
            for i in 0..g["fur"].as_array().unwrap().len() {
                let brew = g["fur"][i].clone();
                if !brew.is_object() || now < brew["ends"].as_i64().unwrap_or(i64::MAX) {
                    continue;
                }
                let line = brew["line"].as_str().unwrap_or("");
                anyhow::ensure!(
                    catalog()["pills"][line].is_object(),
                    "Đan phương không hợp lệ."
                );
                absorb(&mut g, line, brew["dl"].as_i64().unwrap_or(0), realm);
                g["fur"][i] = Value::Null;
                ready += 1;
            }
            anyhow::ensure!(ready > 0, "Chưa có lò đan hoàn thành.");
        }
        "gvFish" => {
            let used = g["day"]["fish"].as_i64().unwrap_or(0);
            let cap = 6 + level(&g, "ngocTuyen") / 5 + g["day"]["fb"].as_i64().unwrap_or(0);
            anyhow::ensure!(used < cap, "Đã hết lượt câu cá hôm nay.");
            let (id, n) = if draw() < 0.05 {
                ("camLy", 1)
            } else {
                ("linhNgu", if draw() < 0.5 { 1 } else { 2 })
            };
            grant(state, ch, id, n)?;
            g["day"]["fish"] = json!(used + 1);
        }
        "gvWood" => {
            let i = idx(data, "i", 3)?;
            anyhow::ensure!(
                now >= g["wood"][i]["ripe"].as_i64().unwrap_or(i64::MAX),
                "Linh Mộc chưa hồi phục."
            );
            grant(state, ch, "linhMoc", 3 + level(&g, "ngocTuyen") / 5)?;
            g["wood"][i] = json!({"at":now,"ripe":now+(DAY_MS as f64*(1.-0.015*level(&g,"ngocTuyen") as f64)).round() as i64});
        }
        "gvCraft" => {
            let id = data["id"].as_str().unwrap_or("");
            let n = count(data, 99)?;
            let def = furniture(id).ok_or_else(|| anyhow::anyhow!("Gia cụ không hợp lệ."))?;
            let src = &def["src"];
            anyhow::ensure!(src["by"] == "craft", "Gia cụ này không thể chế tạo.");
            let mut costs = main_herb_cost(ch, src["herbs"].as_i64().unwrap_or(0) * n)?;
            costs.push(("linhMoc", src["moc"].as_i64().unwrap_or(0) * n));
            costs.push(("linhNgu", src["ngu"].as_i64().unwrap_or(0) * n));
            costs.push(("camLy", src["camLy"].as_i64().unwrap_or(0) * n));
            pay_cost(
                ch,
                (src["lt"].as_f64().unwrap_or(0.) * hourly_linh_thach(character_level(ch))).round()
                    as i64
                    * n,
                &costs,
            )?;
            g["gc"][id] = json!(g["gc"][id].as_i64().unwrap_or(0) + n);
        }
        "gvDecor" => {
            let list = data["list"]
                .as_array()
                .ok_or_else(|| anyhow::anyhow!("Danh sách bày trí không hợp lệ."))?;
            let points = 10 * BUILDINGS.iter().map(|b| level(&g, b)).sum::<i64>();
            let stage = [0, 150, 400, 650, 900]
                .iter()
                .filter(|p| points >= **p)
                .count()
                .saturating_sub(1);
            let cap = 20
                + 6 * stage
                + 4 * (usize::from(level(&g, "ngocTuyen") >= 5)
                    + g["ex"].as_u64().unwrap_or(0).min(2) as usize);
            anyhow::ensure!(list.len() <= cap, "Đã vượt số gia cụ được bày.");
            let mut counts = HashMap::<&str, i64>::new();
            let mut boxes = Vec::new();
            let mut clean = Vec::new();
            for piece in list {
                let id = piece["id"].as_str().unwrap_or("");
                let def = furniture(id).ok_or_else(|| anyhow::anyhow!("Gia cụ không hợp lệ."))?;
                let qty = counts.entry(id).or_default();
                *qty += 1;
                anyhow::ensure!(
                    *qty <= g["gc"][id].as_i64().unwrap_or(0),
                    "Chưa sở hữu đủ gia cụ này."
                );
                let x = piece["x"]
                    .as_f64()
                    .filter(|v| v.is_finite())
                    .ok_or_else(|| anyhow::anyhow!("Vị trí gia cụ không hợp lệ."))?;
                let y = piece["y"]
                    .as_f64()
                    .filter(|v| v.is_finite())
                    .ok_or_else(|| anyhow::anyhow!("Vị trí gia cụ không hợp lệ."))?;
                anyhow::ensure!(
                    (x * 2.).fract() == 0. && (y * 2.).fract() == 0.,
                    "Gia cụ phải nằm trên lưới nửa ô."
                );
                let w = def["w"].as_f64().unwrap_or(1.);
                let h = def["h"].as_f64().unwrap_or(1.);
                let rect = (x - w / 2., y - h, x + w / 2., y);
                anyhow::ensure!(
                    layout(&g)["courts"].as_array().unwrap().iter().any(|a| {
                        let left = a[0].as_f64().unwrap_or(0.);
                        let top = a[1].as_f64().unwrap_or(0.);
                        rect.0 >= left - 1e-9
                            && rect.1 >= top - 1e-9
                            && rect.2 <= left + a[2].as_f64().unwrap_or(0.) + 1e-9
                            && rect.3 <= top + a[3].as_f64().unwrap_or(0.) + 1e-9
                    }),
                    "Gia cụ phải nằm trong sân."
                );
                anyhow::ensure!(
                    boxes
                        .iter()
                        .all(|r: &(f64, f64, f64, f64)| rect.0 >= r.2 - 1e-9
                            || r.0 >= rect.2 - 1e-9
                            || rect.1 >= r.3 - 1e-9
                            || r.1 >= rect.3 - 1e-9),
                    "Gia cụ bị chồng lên nhau."
                );
                boxes.push(rect);
                let mut clean_piece = json!({"id":id,"x":x,"y":y});
                if piece["f"].as_i64().unwrap_or(0) == 1 {
                    clean_piece["f"] = json!(1);
                }
                clean.push(clean_piece);
            }
            g["decor"] = json!(clean);
        }
        "gvExpand" => {
            let ex = g["ex"].as_u64().unwrap_or(0) as usize;
            let price = [480, 980]
                .get(ex)
                .ok_or_else(|| anyhow::anyhow!("Sân đã được mở rộng tối đa."))?;
            wallet(state, ch, "ngoc", *price, now)?;
            g["ex"] = json!(ex + 1);
        }
        "gvTheme" => {
            let id = data["id"].as_str().unwrap_or("");
            anyhow::ensure!(
                catalog()["themes"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|v| v["id"] == id),
                "Chủ đề không hợp lệ."
            );
            anyhow::ensure!(
                id == "thanhSon"
                    || g["th"]
                        .as_array()
                        .is_some_and(|a| a.iter().any(|v| v == id)),
                "Chưa sở hữu chủ đề này."
            );
            g["theme"] = json!(id);
        }
        "gvOrder" => {
            let i = idx(data, "i", g["ord"]["list"].as_array().map_or(0, Vec::len))?;
            let order = g["ord"]["list"][i].clone();
            anyhow::ensure!(
                order["done"].as_i64().unwrap_or(0) == 0,
                "Đơn hàng đã giao."
            );
            match data["op"].as_str().unwrap_or("") {
                "turn" => {
                    let needs = order["need"]
                        .as_array()
                        .ok_or_else(|| anyhow::anyhow!("Đơn hàng không hợp lệ."))?;
                    let cost: Vec<(&str, i64)> = needs
                        .iter()
                        .map(|v| {
                            (
                                v["item"].as_str().unwrap_or(""),
                                v["qty"].as_i64().unwrap_or(0),
                            )
                        })
                        .collect();
                    pay_cost(ch, 0, &cost)?;
                    grant(
                        state,
                        ch,
                        "bachThaoLenh",
                        order["seal"].as_i64().unwrap_or(0),
                    )?;
                    ch["linhThach"] = json!(
                        ch["linhThach"].as_i64().unwrap_or(0) + order_reward(state, ch, &order)?
                    );
                    g["ord"]["list"][i]["done"] = json!(1);
                }
                "swap" => {
                    let used = g["ord"]["swap"].as_i64().unwrap_or(0);
                    anyhow::ensure!(used < 5, "Đã hết lượt đổi đơn hôm nay.");
                    if used > 0 {
                        wallet(state, ch, "khoa", 10, now)?;
                    }
                    let mut repeats = HashMap::new();
                    for other in g["ord"]["list"].as_array().unwrap() {
                        for item in other["need"].as_array().into_iter().flatten() {
                            if let Some(id) = item["item"].as_str() {
                                *repeats.entry(id.to_string()).or_default() += 1;
                            }
                        }
                    }
                    let kind = if order["big"].as_i64().unwrap_or(0) > 0 {
                        "big"
                    } else if order["tl"].as_i64().unwrap_or(0) > 0 {
                        "tl"
                    } else {
                        "normal"
                    };
                    g["ord"]["list"][i] = make_order(ch, &g, kind, &mut repeats, draw);
                    g["ord"]["swap"] = json!(used + 1);
                }
                _ => anyhow::bail!("Thao tác đơn hàng không hợp lệ."),
            }
        }
        "gvAccess" => {
            let open = data["open"].as_str().unwrap_or("");
            anyhow::ensure!(
                ["all", "ban"].contains(&open),
                "Quyền ghé thăm không hợp lệ."
            );
            g["open"] = json!(open);
        }
        "gvBookDel" => {
            let at = data["at"]
                .as_i64()
                .ok_or_else(|| anyhow::anyhow!("Lưu bút không hợp lệ."))?;
            let book = g["book"]
                .as_array_mut()
                .ok_or_else(|| anyhow::anyhow!("Chưa có lưu bút."))?;
            let n = book.len();
            book.retain(|entry| entry["at"].as_i64() != Some(at));
            anyhow::ensure!(book.len() < n, "Không tìm thấy lưu bút.");
        }
        "gvTamMuoi" => {
            let i = idx(data, "lo", g["fur"].as_array().unwrap().len())?;
            anyhow::ensure!(
                g["fur"][i]["fire"] == "van" && now < g["fur"][i]["ends"].as_i64().unwrap_or(0),
                "Lò này không đang luyện Văn Hỏa."
            );
            let used = g["day"]["tm"].as_i64().unwrap_or(0);
            let pay = data["pay"].as_str().unwrap_or("ngoc");
            anyhow::ensure!(
                pay != "khoa" || used < 5,
                "Năm lượt đầu mới được dùng ngọc khóa."
            );
            wallet(state, ch, pay, if used < 5 { 10 } else { 20 }, now)?;
            g["day"]["tm"] = json!(used + 1);
            g["fur"][i]["ends"] = json!(now);
        }
        _ => anyhow::bail!("Thao tác Gia Viên chưa hợp lệ."),
    }
    g["ps"] = json!(feng_shui(&g));
    ch["gv"] = g;
    if let Some((action, amount)) = quest_event {
        crate::systems::quest_progress::record_amount(state, ch, "gv", Some(action), amount);
    }
    Ok(())
}

fn weighted(weights: &[f64], draw: &mut dyn FnMut() -> f64) -> usize {
    let mut n = draw().clamp(0., 1. - f64::EPSILON) * weights.iter().sum::<f64>();
    for (i, w) in weights.iter().enumerate() {
        n -= w;
        if n < 0. {
            return i;
        }
    }
    weights.len() - 1
}

pub(super) fn modifiers(ch: &Value) -> HashMap<String, f64> {
    let mut sum = HashMap::new();
    let g = &ch["gv"];
    if !g.is_object() {
        return sum;
    }
    let build = 10
        * BUILDINGS
            .iter()
            .map(|b| g["lv"][*b].as_i64().unwrap_or(0).clamp(0, 20))
            .sum::<i64>();
    let feng = g["ps"].as_i64().unwrap_or(0).clamp(0, 1200);
    for k in ["maxHpPct", "patkPct", "matkPct"] {
        sum.insert(k.into(), build as f64 * 0.000012 + feng as f64 * 0.000015);
    }
    for (line, recipe) in catalog()["pills"].as_object().unwrap() {
        let from = recipe["from"].as_i64().unwrap_or(3);
        let mut remaining = g["dl"][line].as_i64().unwrap_or(0).max(0) as f64;
        let mut scale = 0.;
        for r in from..=10 {
            let needed = SEGMENTS[(r - 3) as usize] as f64;
            scale += (remaining / needed).clamp(0., 1.) / (11 - from) as f64;
            remaining = (remaining - needed).max(0.);
        }
        for (key, v) in recipe["cap"].as_object().unwrap() {
            *sum.entry(key.clone()).or_default() += v.as_f64().unwrap_or(0.) * scale;
        }
    }
    sum
}

#[cfg(test)]
mod tests {
    use super::*;
    fn run(ch: &mut Value, msg: &str, data: Value, now: i64) -> anyhow::Result<()> {
        let state = crate::state::test_support::state();
        let mut candidate = ch.clone();
        action(
            &state,
            &mut candidate,
            msg,
            &data,
            now,
            "2026-11-27",
            &mut || 0.5,
        )?;
        *ch = candidate;
        Ok(())
    }
    #[test]
    fn visitors_match_public_node_schedule_and_merchant_order_is_claimed_once() {
        let day = "2026-11-27";
        let expected = json!([
            {"i":0,"k":"thuongLu","at":1795743471244_i64,"end":1795747071244_i64,"spot":2},
            {"i":1,"k":"hac","at":1795772241650_i64,"end":1795775841650_i64,"spot":1},
            {"i":2,"k":"loc","at":1795778954271_i64,"end":1795782554271_i64,"spot":3}
        ]);
        assert_eq!(json!(visitor_events(1, day).unwrap()), expected);
        assert_eq!(
            visitor_events(922, day).unwrap()[2],
            json!({"i":2,"k":"thuongLu","at":1795786619189_i64,"end":1795790219189_i64,"spot":1})
        );
        let now = 1795743471244_i64;
        let mut ch = json!({"id":"r-1","realm":3,"layer":1,"name":"Host","linhThach":0,"inventory":[{"id":"linhNgu","qty":3},{"id":"linhMoc","qty":5}]});
        normalize(&mut ch, now, day).unwrap();
        let spot = layout(&ch["gv"])["ev"][2].clone();
        let position = (spot[0].as_f64().unwrap(), spot[1].as_f64().unwrap());
        assert!(
            claim_visitor(&mut ch.clone(), 1, &json!({"i":0}), now - 1, day, position).is_err()
        );
        assert!(claim_visitor(
            &mut ch.clone(),
            1,
            &json!({"i":0}),
            now + 3_600_000,
            day,
            position
        )
        .is_err());
        assert!(claim_visitor(&mut ch.clone(), 1, &json!({"i":0}), now, day, (0., 0.)).is_err());
        claim_visitor(
            &mut ch,
            1,
            &json!({"i":0,"kind":"hac","qty":999}),
            now,
            day,
            position,
        )
        .unwrap();
        assert_eq!(ch["gv"]["day"]["ev"], 1);
        let orders = ch["gv"]["ord"]["list"].as_array().unwrap();
        assert_eq!(orders.len(), 4);
        assert_eq!(
            orders[3],
            json!({"need":[{"item":"linhNgu","qty":3},{"item":"linhMoc","qty":5}],"h":0.45,"seal":15,"tl":1})
        );
        assert!(claim_visitor(&mut ch.clone(), 1, &json!({"i":0}), now, day, position).is_err());
        let state = crate::state::test_support::state();
        let reward = order_reward(&state, &ch, &ch["gv"]["ord"]["list"][3]).unwrap();
        action(
            &state,
            &mut ch,
            "gvOrder",
            &json!({"i":3,"op":"turn"}),
            now,
            day,
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(owned(&ch, "linhNgu"), 0);
        assert_eq!(owned(&ch, "linhMoc"), 0);
        assert_eq!(owned(&ch, "bachThaoLenh"), 15);
        assert_eq!(ch["linhThach"], reward);

        // Server-only visitor tables use documented local rewards once.
        let mut next = ch.clone();
        let before = next["gv"]["day"]["ev"].clone();
        let spot = layout(&next["gv"])["ev"][1].clone();
        claim_visitor(
            &mut next,
            1,
            &json!({"i":1}),
            1795772241650,
            day,
            (spot[0].as_f64().unwrap(), spot[1].as_f64().unwrap()),
        )
        .unwrap();
        assert_ne!(next["gv"]["day"]["ev"], before);
    }
    #[test]
    fn planting_harvesting_and_rollback_follow_public_gates() {
        let mut ch = json!({"realm":3,"layer":1,"name":"N","inventory":[],"wallet":{}});
        run(&mut ch, "gvOpen", json!({}), 100).unwrap();
        assert_eq!(ch["gv"]["plots"].as_array().unwrap().len(), 12);
        run(
            &mut ch,
            "gvPlant",
            json!({"list":[{"plot":0,"herb":"huyetLinhChi"}]}),
            100,
        )
        .unwrap();
        let before = ch.clone();
        assert!(run(&mut ch, "gvHarvest", json!({"plot":0}), 101).is_err());
        assert_eq!(before, ch);
        assert!(run(
            &mut ch,
            "gvPlant",
            json!({"list":[{"plot":5,"herb":"huyetLinhChi"}]}),
            100
        )
        .is_err());
        let ripe = ch["gv"]["plots"][0]["ripe"].as_i64().unwrap();
        let expected = plot_yield(&ch["gv"]["plots"][0]);
        run(&mut ch, "gvHarvest", json!({"plot":0}), ripe).unwrap();
        assert_eq!(owned(&ch, "huyetLinhChi"), expected);
        assert!(ch["gv"]["plots"][0].is_null());
    }
    #[test]
    fn alchemy_pity_and_stored_drug_power_are_bounded_by_realm() {
        let mut ch = json!({"realm":3,"layer":1,"inventory":[{"id":"huyetLinhChi","qty":30},{"id":"thanhTamThao","qty":10}]});
        run(&mut ch, "gvOpen", json!({}), 100).unwrap();
        ch["gv"]["pity"] = json!(12);
        run(
            &mut ch,
            "gvBrew",
            json!({"line":"duongNguyen","fire":"vo","n":10,"lo":0}),
            100,
        )
        .unwrap();
        assert!(ch["gv"]["fur"][0]["q"][2].as_i64().unwrap() > 0);
        run(&mut ch, "gvTake", json!({}), 100).unwrap();
        assert_eq!(ch["gv"]["dl"]["duongNguyen"], 30);
        assert!(ch["gv"]["store"]["duongNguyen"].as_i64().unwrap_or(0) > 0);
        let dl = ch["gv"]["dl"]["duongNguyen"].as_i64().unwrap()
            + ch["gv"]["store"]["duongNguyen"].as_i64().unwrap_or(0);
        ch["realm"] = json!(4);
        run(&mut ch, "gvOpen", json!({}), 100).unwrap();
        assert_eq!(ch["gv"]["dl"]["duongNguyen"], dl);
    }
    #[test]
    fn decorations_reject_unowned_overlap_and_outside_courts() {
        let mut ch = json!({"realm":3,"layer":1,"inventory":[]});
        run(&mut ch, "gvOpen", json!({}), 100).unwrap();
        let before = ch.clone();
        assert!(run(
            &mut ch,
            "gvDecor",
            json!({"list":[{"id":"kyLan","x":7.5,"y":6.0}]}),
            100
        )
        .is_err());
        assert_eq!(before, ch);
        assert!(run(
            &mut ch,
            "gvDecor",
            json!({"list":[{"id":"denDa","x":7.5,"y":6.0},{"id":"denDa","x":7.5,"y":6.0}]}),
            100
        )
        .is_err());
        assert!(run(
            &mut ch,
            "gvDecor",
            json!({"list":[{"id":"denDa","x":18.0,"y":18.0}]}),
            100
        )
        .is_err());
    }

    #[test]
    fn orders_match_public_seeded_oracles_and_turn_in_once() {
        let mut ch =
            json!({"id":"r-17","realm":3,"layer":1,"name":"N","inventory":[],"linhThach":0});
        run(&mut ch, "gvOpen", json!({}), 100).unwrap();
        // Fixture evaluated by running public maps.js Wh/rg/ig with its RNG.
        assert_eq!(
            ch["gv"]["ord"],
            json!({"day":"2026-11-27","list":[
                {"need":[{"item":"xichDuongQua","qty":3},{"item":"huyetLinhChi","qty":2},{"item":"linhNgu","qty":1}],"h":0.3,"seal":10},
                {"need":[{"item":"huyetLinhChi","qty":3},{"item":"xichDuongQua","qty":2},{"item":"linhNgu","qty":1}],"h":0.3,"seal":10},
                {"need":[{"item":"thanhTamThao","qty":3},{"item":"xichDuongQua","qty":2},{"item":"linhNgu","qty":1}],"h":0.3,"seal":10}
            ]})
        );
        ch["inventory"] = json!([{"id":"xichDuongQua","qty":3},{"id":"huyetLinhChi","qty":2},{"id":"linhNgu","qty":1}]);
        run(&mut ch, "gvOrder", json!({"op":"turn","i":0}), 101).unwrap();
        assert_eq!(ch["linhThach"], 5550); // public Fl(27) = tuyetLang, average 37
        assert_eq!(owned(&ch, "bachThaoLenh"), 10);
        assert_eq!(owned(&ch, "xichDuongQua"), 0);
        let before = ch.clone();
        assert!(run(&mut ch, "gvOrder", json!({"op":"turn","i":0}), 102).is_err());
        assert_eq!(ch, before);
        ch["gv"]["lv"]["linhDien"] = json!(20);
        ch["inventory"] = json!([{"id":"huyetLinhChi","qty":100},{"id":"tinhMucHoa","qty":500}]);
        let sunday = daily_orders(17, "2026-11-29", &ch, &ch["gv"]).unwrap();
        assert_eq!(
            sunday["list"][3],
            json!({"need":[{"item":"tinhMucHoa","qty":10},{"item":"thanhTamThao","qty":10},{"item":"xichDuongQua","qty":10},{"item":"linhNgu","qty":2}],"h":0.6,"seal":40,"big":1})
        );
    }

    #[test]
    fn foreign_care_steal_repel_and_revenge_preserve_quotas() {
        let state = crate::state::test_support::state();
        let now = 20 * DAY_MS;
        let mut actor = json!({"id":"r-1","name":"Guest","realm":3,"inventory":[]});
        let mut owner = json!({"id":"r-2","name":"Host","realm":3,"inventory":[]});
        normalize(&mut actor, now, "2026-11-27").unwrap();
        normalize(&mut owner, 0, "2026-11-27").unwrap();
        owner["gv"]["plots"][0] =
            json!({"herb":"huyetLinhChi","ripe":now+100,"y":5,"seed":1,"mc":0.});
        actor["gv"]["day"]["care"] = json!(9);
        foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvCare",
            &json!({"plot":0}),
            now,
            "2026-11-27",
            (13.3, 13.9),
            false,
            true,
            &mut || 1.,
        )
        .unwrap();
        assert_eq!(owned(&actor, "huyetLinhChi"), 1);
        assert_eq!(owned(&actor, "tienChung"), 1);
        assert_eq!(owner["gv"]["plots"][0]["helped"], 1);
        assert_eq!(owner["gv"]["recv"]["n"], 1);
        owner["gv"]["plots"][0]["ripe"] = json!(now - 1_800_000);
        let before = actor.clone();
        assert!(foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvSteal",
            &json!({"plot":0}),
            now,
            "2026-11-27",
            (13.3, 13.9),
            true,
            true,
            &mut || 1.
        )
        .is_err());
        assert_eq!(actor, before);
        foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvSteal",
            &json!({"plot":0}),
            now,
            "2026-11-27",
            (13.3, 13.9),
            false,
            true,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(actor["gv"]["day"]["steal"], 1);
        assert!(owner["gv"]["plots"][0]["stolen"].is_null());
        assert_eq!(
            owner["gv"]["log"].as_array().unwrap().last().unwrap()["k"],
            "repel"
        );
        foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvSteal",
            &json!({"plot":0}),
            now,
            "2026-11-27",
            (13.3, 13.9),
            false,
            true,
            &mut || 1.,
        )
        .unwrap();
        assert_eq!(owned(&actor, "huyetLinhChi"), 2);
        assert_eq!(owner["gv"]["plots"][0]["stolen"]["qty"], 1);
        // A live revenge ticket bypasses youth, realm, quota and repel once.
        actor["realm"] = json!(6);
        actor["gv"]["day"]["steal"] = json!(10);
        actor["gv"]["log"] = json!([{"k":"steal","aid":"2","at":now-100}]);
        owner["gv"]["born"] = json!(now);
        owner["gv"]["plots"][0]
            .as_object_mut()
            .unwrap()
            .remove("stolen");
        foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvSteal",
            &json!({"plot":0}),
            now,
            "2026-11-27",
            (13.3, 13.9),
            false,
            true,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(actor["gv"]["day"]["steal"], 10);
        assert_eq!(actor["gv"]["rv"], json!([now - 100]));
        assert_eq!(owned(&actor, "huyetLinhChi"), 3);
    }

    #[test]
    fn theme_items_feng_shui_and_tourist_book_follow_ownership() {
        let state = crate::state::test_support::state();
        let mut actor = json!({"name":"Guest","realm":3,"inventory":[]});
        let mut owner = json!({"name":"Host","realm":3,"inventory":[]});
        assert!(use_item(&mut owner, "gs_tinhHa", 1, 100).unwrap());
        let score = owner["gv"]["ps"].as_i64().unwrap();
        assert_eq!(score, 124); // default furniture 24 plus tier IV theme 100
        assert!(use_item(&mut owner, "gs_tinhHa", 1, 100).is_err());
        action(
            &state,
            &mut owner,
            "gvTheme",
            &json!({"id":"tinhHa"}),
            100,
            "2026-11-27",
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(map_id(&owner["gv"]), "dongPhuTinh");
        foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvLike",
            &json!({}),
            100,
            "2026-11-27",
            (0., 0.),
            false,
            false,
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(owner["gv"]["nk"], json!({"w":"W2026-11-23","n":1,"all":1}));
        assert!(foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvLike",
            &json!({}),
            100,
            "2026-11-27",
            (0., 0.),
            false,
            false,
            &mut || 0.5
        )
        .is_err());
        foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvBook",
            &json!({"text":"  Vườn đẹp  "}),
            101,
            "2026-11-27",
            (0., 0.),
            false,
            false,
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(owner["gv"]["book"][0]["text"], "Vườn đẹp");
        assert!(foreign_action(
            &state,
            &mut actor,
            &mut owner,
            1,
            2,
            "gvBook",
            &json!({"text":"Lần hai"}),
            102,
            "2026-11-27",
            (0., 0.),
            false,
            false,
            &mut || 0.5
        )
        .is_err());
    }
}
