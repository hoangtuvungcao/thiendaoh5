//! Kỳ Duyên results, payments, pity and point exchanges are server-owned.
//! Rules are the public kyDuyen.js tables persisted in the SQL catalog.
use super::inventory_smith::insert_owned_item;
use crate::state::AppState;
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, bail, ensure, Result};
use chrono::{Datelike, Duration};
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::mpsc;

#[path = "ky_duyen_beasts.rs"]
mod beasts;

const SAFE: i64 = 9_007_199_254_740_991;

fn cat() -> &'static Value {
    crate::catalog::document("tkl_ky_duyen_public")
}
fn object(value: &mut Value) {
    if !value.is_object() {
        *value = json!({});
    }
}
fn number(value: &Value) -> i64 {
    value.as_i64().unwrap_or(0).clamp(0, SAFE)
}
fn add(value: &mut Value, amount: i64) -> Result<()> {
    let next = number(value)
        .checked_add(amount)
        .filter(|n| (0..=SAFE).contains(n));
    *value = json!(next.ok_or_else(|| anyhow!("Giá trị đã vượt giới hạn."))?);
    Ok(())
}
fn date(now: i64) -> chrono::NaiveDate {
    chrono::DateTime::from_timestamp_millis(now + 25_200_000)
        .expect("server timestamp")
        .date_naive()
}
fn day(now: i64) -> String {
    date(now).format("%Y-%m-%d").to_string()
}
fn week(now: i64) -> String {
    let d = date(now);
    (d - Duration::days(d.weekday().num_days_from_monday().into()))
        .format("%Y-%m-%d")
        .to_string()
}
fn normalize(ch: &mut Value) {
    object(&mut ch["welfare"]);
    object(&mut ch["welfare"]["kd"]);
}
fn owns(values: &Value, id: &str) -> bool {
    values.as_array().is_some_and(|v| v.iter().any(|v| v == id))
}
fn push_owned(values: &mut Value, id: &str) {
    if !values.is_array() {
        *values = json!([]);
    }
    if !owns(values, id) {
        values.as_array_mut().unwrap().push(json!(id));
    }
}
fn owned(ch: &Value, id: &str) -> bool {
    owns(&ch["cos"]["own"], id)
        || owns(&ch["sword"]["owned"], id)
        || owns(&ch["sword"]["skins"], id)
}
fn unlock(state: &AppState, ch: &mut Value, id: &str, mount: bool) -> Result<()> {
    if mount {
        ensure!(ch["sword"].is_object(), "Cần mở Phi Kiếm trước.");
        ensure!(
            state.mechanics_raw["flyingSwords"]
                .as_array()
                .is_some_and(|v| v.iter().any(|r| r["id"] == id)),
            "Vật cưỡi chưa có trong danh mục."
        );
        push_owned(&mut ch["sword"]["owned"], id);
        push_owned(&mut ch["sword"]["skins"], id);
    } else {
        ensure!(
            state.mechanics_raw["cosmetics"]
                .as_array()
                .is_some_and(|v| v.iter().any(|r| r["id"] == id)),
            "Ngoại trang chưa có trong danh mục."
        );
        object(&mut ch["cos"]);
        push_owned(&mut ch["cos"]["own"], id);
    }
    Ok(())
}

/// Gacha reward previews mark items linked; capacity errors roll back the draw.
fn grant(state: &AppState, ch: &mut Value, reward: &Value) -> Result<()> {
    if let Some(amount) = reward.get("linhThach") {
        let amount = amount
            .as_i64()
            .filter(|v| *v >= 0)
            .ok_or_else(|| anyhow!("Thưởng không hợp lệ."))?;
        add(&mut ch["linhThach"], amount)?;
    }
    for item in reward["items"].as_array().into_iter().flatten() {
        let mut item = item.clone();
        item["bound"] = json!(true);
        insert_owned_item(state, ch, item).map_err(anyhow::Error::msg)?;
    }
    Ok(())
}
fn points(state: &AppState, ch: &Value, now: i64) -> i64 {
    if ch["welfare"]["act"]["day"] != day(now) {
        return 0;
    }
    state.mechanics_raw["dailyTasks"]
        .as_object()
        .into_iter()
        .flat_map(|t| t.values())
        .filter(|t| {
            number(&ch["welfare"]["act"]["n"][t["key"].as_str().unwrap_or("")])
                >= number(&t["need"])
        })
        .map(|t| number(&t["points"]))
        .sum()
}

/// Bound tokens are used first. Only transferable tokens / unbound jade enter
/// the paid Vạn Thú reward pool and earn paid-only exchange points.
fn charge_draw(
    state: &AppState,
    ch: &mut Value,
    kind: &str,
    n: i64,
    free: bool,
    now: i64,
) -> Result<i64> {
    ensure!(
        [1, 10, 100].contains(&n),
        "Chỉ có thể quay 1, 10 hoặc 100 lượt."
    );
    let token = cat()["tokens"][kind]
        .as_str()
        .ok_or_else(|| anyhow!("Loại Kỳ Duyên không hợp lệ."))?;
    let mut next = ch.clone();
    normalize(&mut next);
    if free {
        ensure!(
            n == 1 && matches!(kind, "xam" | "thu"),
            "Lượt miễn phí không hợp lệ."
        );
        let threshold = if kind == "thu" { 80 } else { 100 };
        ensure!(
            points(state, &next, now) >= threshold,
            "Chưa đủ điểm hoạt động để quay miễn phí."
        );
        let entry = if kind == "thu" {
            object(&mut next["welfare"]["kd"]["vt"]);
            &mut next["welfare"]["kd"]["vt"]
        } else {
            &mut next["welfare"]["kd"]
        };
        ensure!(entry["day"] != day(now), "Đã dùng lượt miễn phí hôm nay.");
        entry["day"] = json!(day(now));
        *ch = next;
        return Ok(0);
    }
    let inv = next["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Túi đồ không hợp lệ."))?;
    let mut left = n;
    let mut paid = 0;
    for bound in [true, false] {
        for item in inv.iter_mut().rev().filter(|i| {
            i["id"] == token
                && i["bound"].as_bool().unwrap_or(false) == bound
                && i["locked"] != true
        }) {
            let take = left.min(number(&item["qty"]));
            item["qty"] = json!(number(&item["qty"]) - take);
            left -= take;
            if !bound {
                paid += take;
            }
        }
    }
    inv.retain(|i| i["qty"].as_i64().unwrap_or(1) > 0);
    let cost = left / 10 * number(&cat()["prices"]["ten"])
        + left % 10 * number(&cat()["prices"]["single"]);
    ensure!(
        number(&next["wallet"]["ngoc"]) >= cost,
        "Không đủ Tiên Ngọc."
    );
    if cost > 0 {
        object(&mut next["wallet"]);
        next["wallet"]["ngoc"] = json!(number(&next["wallet"]["ngoc"]) - cost);
        super::liveops::record_spend(state, &mut next, cost, now);
    }
    *ch = next;
    Ok(paid + left)
}
fn choose<'a>(rows: &[&'a Value], roll: f64) -> Result<&'a Value> {
    ensure!(
        !rows.is_empty() && roll.is_finite() && (0.0..1.0).contains(&roll),
        "Bảng xác suất không hợp lệ."
    );
    let total: f64 = rows.iter().map(|r| r["w"].as_f64().unwrap_or(0.)).sum();
    ensure!(
        total > 0.
            && rows
                .iter()
                .all(|r| r["w"].as_f64().is_some_and(|w| w > 0. && w.is_finite())),
        "Bảng xác suất không hợp lệ."
    );
    let mut cursor = roll * total;
    for row in rows {
        cursor -= row["w"].as_f64().unwrap();
        if cursor < 0. {
            return Ok(row);
        }
    }
    Ok(rows[rows.len() - 1])
}
fn banner_open(b: &Value, ch: &Value, now: i64) -> bool {
    b["gender"]
        .as_str()
        .is_none_or(|g| ch["appearance"]["gender"] == g)
        && b["prem"]["from"]
            .as_str()
            .is_none_or(|s| day(now).as_str() >= s)
}
fn grant_set_titles(ch: &mut Value, now: i64) {
    // A premium set contains five cosmetics and its mount. Looking only at
    // equipped appearances or sword skins would accept an incomplete set.
    for b in cat()["banners"].as_array().into_iter().flatten() {
        let Some(title) = b["prem"]["title"].as_str() else {
            continue;
        };
        if banner_open(b, ch, now)
            && ["outfit", "frame", "bg", "layer", "spirit"]
                .iter()
                .all(|slot| slot_id(b, slot).is_ok_and(|id| owns(&ch["cos"]["own"], id)))
            && slot_id(b, "mount").is_ok_and(|id| owns(&ch["sword"]["owned"], id))
        {
            object(&mut ch["titles"]);
            push_owned(&mut ch["titles"]["own"], title);
            if ch["titles"]["on"].is_null() {
                ch["titles"]["on"] = json!("");
            }
        }
    }
}
fn banner(ch: &Value, now: i64) -> Result<&'static Value> {
    let rows = cat()["banners"]
        .as_array()
        .ok_or_else(|| anyhow!("Chưa có đợt Kỳ Duyên."))?;
    if let Some(wish) = ch["welfare"]["kd"]["wish"].as_str() {
        if let Some(b) = rows
            .iter()
            .find(|b| b["id"] == wish && banner_open(b, ch, now))
        {
            return Ok(b);
        }
    }
    rows.iter()
        .filter(|b| banner_open(b, ch, now) && (!b["prem"].is_object() || ch["sword"].is_object()))
        .reduce(|a, b| {
            let score = |v: &Value| {
                i32::from(v["prem"].is_object())
                    + 2 * i32::from(v["prem"]["top"] == true)
                    + 4 * i32::from(v["prem"]["peak"] == true)
            };
            // Public le() keeps the first equally ranked top/normal banner;
            // preserve that default because kdDraw does not submit a banner.
            if score(b) > score(a)
                || (score(a) == 1
                    && score(b) == 1
                    && b["prem"]["from"].as_str() > a["prem"]["from"].as_str())
            {
                b
            } else {
                a
            }
        })
        .ok_or_else(|| anyhow!("Chưa có đợt Kỳ Duyên đang mở."))
}
fn pool_kind(b: &Value) -> &'static str {
    if b["prem"]["peak"] == true {
        "peak"
    } else if b["prem"]["top"] == true {
        "top"
    } else if b["prem"].is_object() {
        "prem"
    } else {
        "normal"
    }
}
fn slot_id<'a>(b: &'a Value, slot: &str) -> Result<&'a str> {
    let v = if matches!(slot, "spirit" | "mount") {
        &b["prem"][slot]
    } else {
        &b[slot]
    };
    v.as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Món độc quyền chưa có trong danh mục."))
}
fn hon_token(now: i64) -> Result<&'static str> {
    let anchor =
        chrono::NaiveDate::parse_from_str(cat()["anchor"].as_str().unwrap_or(""), "%Y-%m-%d")?;
    let rotation = cat()["honRotation"]
        .as_array()
        .ok_or_else(|| anyhow!("Chưa có Hồn Ấn."))?;
    ensure!(!rotation.is_empty(), "Chưa có Hồn Ấn.");
    let index = (date(now)
        .signed_duration_since(anchor)
        .num_days()
        .div_euclid(7))
    .rem_euclid(rotation.len() as i64) as usize;
    cat()["honTokens"][rotation[index].as_str().unwrap_or("")]
        .as_str()
        .ok_or_else(|| anyhow!("Hồn Ấn không hợp lệ."))
}
fn draw_xam(
    state: &AppState,
    ch: &mut Value,
    n: i64,
    free: bool,
    now: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<Value> {
    let b = banner(ch, now)?;
    ensure!(
        !b["prem"].is_object() || ch["sword"].is_object(),
        "Cần mở Phi Kiếm trước khi quay bộ này."
    );
    charge_draw(state, ch, "xam", n, free, now)?;
    let rows: Vec<_> = cat()["xamPools"][pool_kind(b)]
        .as_array()
        .ok_or_else(|| anyhow!("Chưa có bảng quay."))?
        .iter()
        .collect();
    let mut got = Vec::new();
    for _ in 0..n {
        let forced = number(&ch["welfare"]["kd"]["pity"]) + 1 >= 100;
        let row = if forced {
            let pool: Vec<_> = rows
                .iter()
                .copied()
                .filter(|r| {
                    matches!(r["excl"].as_str(), Some("frame" | "bg"))
                        || r["excl"]
                            == if b["prem"].is_object() {
                                "spirit"
                            } else {
                                "layer"
                            }
                })
                .collect();
            let missing: Vec<_> = pool
                .iter()
                .copied()
                .filter(|r| {
                    slot_id(b, r["excl"].as_str().unwrap_or("")).is_ok_and(|id| !owned(ch, id))
                })
                .collect();
            choose(if missing.is_empty() { &pool } else { &missing }, roll())?
        } else {
            choose(&rows, roll())?
        };
        add(&mut ch["welfare"]["kd"]["n"], 1)?;
        add(&mut ch["welfare"]["kd"]["pts"], 1)?;
        if let Some(slot) = row["excl"].as_str() {
            let id = slot_id(b, slot)?;
            let dup = if owned(ch, id) {
                number(&cat()["duplicate"][slot])
            } else {
                unlock(state, ch, id, slot == "mount")?;
                0
            };
            add(&mut ch["welfare"]["kd"]["pts"], dup)?;
            ch["welfare"]["kd"]["pity"] = json!(0);
            got.push(json!({"slot":slot,"id":id,"dup":dup}));
        } else {
            add(&mut ch["welfare"]["kd"]["pity"], 1)?;
            let reward = if let Some(qty) = row["hon"].as_i64() {
                json!({"items":[{"id":hon_token(now)?,"qty":qty}]})
            } else {
                row["reward"].clone()
            };
            grant(state, ch, &reward)?;
            got.push(json!({"reward":reward}));
        }
    }
    super::liveops::record_progress(state, ch, "kdDraw", n, now);
    Ok(json!({"kind":"xam","got":got}))
}
fn draw_blind(
    state: &AppState,
    ch: &mut Value,
    n: i64,
    free: bool,
    now: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<Value> {
    ensure!(
        ch["sword"].is_object(),
        "Cần mở Phi Kiếm trước khi mở Túi Mù."
    );
    charge_draw(state, ch, "tui", n, free, now)?;
    let b = &cat()["blind"]["banner"];
    let items = b["items"]
        .as_array()
        .ok_or_else(|| anyhow!("Chưa có bộ Túi Mù."))?;
    let hidden = cat()["blind"]["hiddenRate"].as_f64().unwrap_or(0.);
    let rate = cat()["blind"]["rate"].as_f64().unwrap_or(0.);
    let cut = hidden + rate * items.len() as f64;
    let rows: Vec<_> = cat()["blind"]["pool"]
        .as_array()
        .ok_or_else(|| anyhow!("Chưa có bảng Túi Mù."))?
        .iter()
        .collect();
    let mut got = Vec::new();
    for _ in 0..n {
        let r = roll();
        ensure!(
            r.is_finite() && (0.0..1.0).contains(&r),
            "Bảng xác suất không hợp lệ."
        );
        add(&mut ch["welfare"]["kd"]["t"], 1)?;
        add(&mut ch["welfare"]["kd"]["pts"], 1)?;
        if r >= cut {
            let reward = &choose(&rows, (r - cut) / (1. - cut))?["reward"];
            grant(state, ch, reward)?;
            got.push(json!({"reward":reward}));
        } else {
            let is_hidden = r < hidden;
            let wish = ch["welfare"]["kd"]["ride"]
                .as_str()
                .filter(|w| items.iter().any(|v| v == *w) && !owned(ch, w));
            let id = if is_hidden {
                b["hidden"].as_str()
            } else if wish.is_some() {
                wish
            } else {
                items
                    .get(((r - hidden) / rate).floor() as usize)
                    .and_then(Value::as_str)
            }
            .ok_or_else(|| anyhow!("Vật cưỡi không hợp lệ."))?
            .to_owned();
            let dup = if owned(ch, &id) {
                number(&cat()["duplicate"][if is_hidden { "hidden" } else { "blind" }])
            } else {
                unlock(state, ch, &id, true)?;
                0
            };
            add(&mut ch["welfare"]["kd"]["pts"], dup)?;
            got.push(json!({"id":id,"hidden":is_hidden,"dup":dup}));
        }
    }
    super::liveops::record_progress(state, ch, "kdDraw", n, now);
    Ok(json!({"kind":"tui","got":got}))
}
fn pick(ch: &mut Value, data: &Value, now: i64) -> Result<()> {
    ensure!(
        data.get("banner").is_some() || data.get("ride").is_some(),
        "Hãy chọn một bộ hoặc vật cưỡi."
    );
    if let Some(id) = data.get("banner") {
        let id = id
            .as_str()
            .ok_or_else(|| anyhow!("Bộ Kỳ Duyên không hợp lệ."))?;
        let b = cat()["banners"]
            .as_array()
            .unwrap()
            .iter()
            .find(|b| b["id"] == id)
            .ok_or_else(|| anyhow!("Không có bộ Kỳ Duyên này."))?;
        ensure!(
            banner_open(b, ch, now),
            "Bộ Kỳ Duyên chưa mở hoặc không đúng giới tính."
        );
        ch["welfare"]["kd"]["wish"] = json!(id);
    }
    if let Some(id) = data.get("ride") {
        let id = id
            .as_str()
            .ok_or_else(|| anyhow!("Vật cưỡi không hợp lệ."))?;
        ensure!(
            cat()["blind"]["banner"]["items"]
                .as_array()
                .is_some_and(|r| r.iter().any(|v| v == id)),
            "Không có vật cưỡi này trong Túi Mù."
        );
        ch["welfare"]["kd"]["ride"] = json!(id);
    }
    Ok(())
}
fn spark(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<()> {
    let id = data["id"]
        .as_str()
        .ok_or_else(|| anyhow!("Món đổi không hợp lệ."))?;
    ensure!(!owned(ch, id), "Đã sở hữu món này.");
    let mut found = None;
    for b in cat()["banners"].as_array().unwrap() {
        for slot in ["outfit", "frame", "bg", "layer", "spirit", "mount"] {
            if slot_id(b, slot).ok() == Some(id) {
                ensure!(
                    banner_open(b, ch, now),
                    "Bộ Kỳ Duyên chưa mở hoặc không đúng giới tính."
                );
                found = Some((
                    number(&cat()["sparkPrices"][pool_kind(b)][slot]),
                    slot == "mount",
                ));
            }
        }
    }
    let blind = &cat()["blind"]["banner"];
    if blind["hidden"] == id {
        found = Some((number(&cat()["sparkPrices"]["normal"]["hidden"]), true));
    }
    if blind["items"]
        .as_array()
        .is_some_and(|r| r.iter().any(|v| v == id))
    {
        found = Some((number(&cat()["sparkPrices"]["normal"]["blind"]), true));
    }
    let (cost, mount) = found.ok_or_else(|| anyhow!("Món này không đổi bằng điểm Kỳ Duyên."))?;
    ensure!(
        cost > 0 && number(&ch["welfare"]["kd"]["pts"]) >= cost,
        "Không đủ điểm Kỳ Duyên."
    );
    unlock(state, ch, id, mount)?;
    ch["welfare"]["kd"]["pts"] = json!(number(&ch["welfare"]["kd"]["pts"]) - cost);
    Ok(())
}
fn exchange_hon(state: &AppState, ch: &mut Value, data: &Value) -> Result<()> {
    let legend = data["legend"]
        .as_str()
        .ok_or_else(|| anyhow!("Hồn Ấn không hợp lệ."))?;
    let token = cat()["honTokens"][legend]
        .as_str()
        .ok_or_else(|| anyhow!("Không có Hồn Ấn này."))?;
    let n = data["n"]
        .as_i64()
        .filter(|n| *n > 0 && *n <= SAFE / 2)
        .ok_or_else(|| anyhow!("Số lượng Hồn Ấn không hợp lệ."))?;
    let cost = n * 2;
    ensure!(
        number(&ch["welfare"]["kd"]["pts"]) >= cost,
        "Không đủ điểm Kỳ Duyên."
    );
    grant(state, ch, &json!({"items":[{"id":token,"qty":n}]}))?;
    ch["welfare"]["kd"]["pts"] = json!(number(&ch["welfare"]["kd"]["pts"]) - cost);
    Ok(())
}
fn apply(
    state: &AppState,
    ch: &mut Value,
    command: &str,
    data: &Value,
    now: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<Value> {
    ensure!(data.is_object(), "Yêu cầu Kỳ Duyên không hợp lệ.");
    let trial = match &ch["trial"] {
        Value::Null | Value::Bool(false) => false,
        Value::Number(v) => v.as_f64().is_some_and(|v| v != 0.0),
        Value::String(v) => !v.is_empty(),
        _ => true,
    };
    ensure!(
        ch["hp"].as_i64().is_none_or(|hp| hp > 0)
            && !trial
            && !matches!(
                ch["action"].as_str(),
                Some("dead" | "breakthrough" | "tribulation")
            ),
        "Đang bận hoặc tử trận, không thể dùng Kỳ Duyên."
    );
    let mut next = ch.clone();
    normalize(&mut next);
    let receipt = match command {
        "kdDraw" if data["kind"] != "thu" => {
            let n = data["n"]
                .as_i64()
                .ok_or_else(|| anyhow!("Số lượt không hợp lệ."))?;
            ensure!(
                data.get("free").is_none_or(Value::is_boolean),
                "Lượt miễn phí không hợp lệ."
            );
            match data["kind"].as_str() {
                Some("xam") => draw_xam(state, &mut next, n, data["free"] == true, now, roll)?,
                Some("tui") => draw_blind(state, &mut next, n, data["free"] == true, now, roll)?,
                _ => bail!("Loại Kỳ Duyên không hợp lệ."),
            }
        }
        "kdPick" => {
            pick(&mut next, data, now)?;
            json!({})
        }
        "kdSpark" => {
            spark(state, &mut next, data, now)?;
            json!({})
        }
        "kdHon" => {
            exchange_hon(state, &mut next, data)?;
            json!({})
        }
        _ => beasts::apply(state, &mut next, command, data, now, roll)?,
    };
    grant_set_titles(&mut next, now);
    if command == "kdDraw" {
        let mut feed = next["welfare"]["kd"]["feed"]
            .as_array()
            .cloned()
            .unwrap_or_default();
        for got in receipt["got"].as_array().into_iter().flatten() {
            if let Some(id) = got["id"].as_str().or_else(|| got["sp"].as_str()) {
                feed.insert(
                    0,
                    json!({"id":id,"name":next["name"],"via":receipt["kind"],"at":now}),
                );
            }
        }
        feed.truncate(30);
        next["welfare"]["kd"]["feed"] = json!(feed);
    }
    *ch = next;
    Ok(receipt)
}

pub async fn handle_message(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    command: &str,
    data: &Value,
) -> bool {
    if !matches!(
        command,
        "kdDraw" | "kdPick" | "kdSpark" | "kdHon" | "vtPick" | "vtSpark" | "vtShop" | "kdFeed"
    ) {
        return false;
    }
    if command == "kdFeed" {
        let db = state.db.read().await;
        if !db.characters.contains_key(&account_id) {
            reject_action(tx, "Không tìm thấy nhân vật.");
            return true;
        }
        let mut rows: Vec<Value> = db
            .characters
            .values()
            .flat_map(|ch| {
                ch["welfare"]["kd"]["feed"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .cloned()
            })
            .collect();
        rows.sort_by(|a, b| number(&b["at"]).cmp(&number(&a["at"])));
        rows.truncate(30);
        send_room_msg(tx, "kdFeed", json!({"rows":rows}));
        return true;
    }
    let now = chrono::Utc::now().timestamp_millis();
    // Generate the full random tape before awaiting the persistence lock.
    let random: Vec<f64> = (0..201).map(|_| rand::thread_rng().gen::<f64>()).collect();
    let mut cursor = 0;
    let result = state
        .mutate_persisted_finalized(
            |db| {
                let ch = db
                    .characters
                    .get_mut(&account_id)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                let receipt = apply(state, ch, command, data, now, &mut || {
                    let r = random[cursor];
                    cursor += 1;
                    r
                })?;
                Ok((ch.clone(), receipt))
            },
            |db, result| {
                // Quest/rank hooks may update this same character after apply().
                result.0 = db.characters[&account_id].clone();
            },
        )
        .await;
    match result {
        Ok((ch, receipt)) => {
            send_room_msg(tx, "wallet", ch["wallet"].clone());
            send_room_msg(tx, "me", ch);
            if command == "kdDraw" {
                send_room_msg(tx, "kd", receipt);
            }
        }
        Err(error) => reject_action(tx, &error.to_string()),
    }
    true
}

#[cfg(test)]
#[path = "ky_duyen_tests.rs"]
mod tests;
