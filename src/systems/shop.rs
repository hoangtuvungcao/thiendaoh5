//! Trân Bảo Các purchases, conditional packs, funds, passes and shared stock.
use super::inventory_smith::{character_level, insert_owned_item};
use crate::state::AppState;
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, bail, ensure, Result};
use chrono::{Datelike, Duration, Utc};
use serde_json::{json, Map, Value};
use std::sync::Arc;
use tokio::sync::mpsc;

const SAFE: i64 = 9_007_199_254_740_991;
const RAMP: [i64; 4] = [2, 3, 4, 6]; // Public liveops.js: [1, 1.5, 2, 3].

#[path = "shop_extras.rs"]
mod extras;

#[path = "shop_packs.rs"]
mod packs;
pub(crate) use packs::buy as buy_pack;

pub(crate) fn event_window(event: &Value, now: i64) -> Option<(i64, i64)> {
    extras::event_window(event, now)
}

pub(crate) fn server_day(now: i64) -> i64 {
    extras::server_day(now)
}

fn number(value: &Value) -> Result<i64> {
    value
        .as_i64()
        .filter(|n| (0..=SAFE).contains(n))
        .ok_or_else(|| anyhow!("Dữ liệu số không hợp lệ."))
}

fn catalog(state: &AppState) -> Result<&[Value]> {
    state.mechanics_raw["shopItems"]
        .as_array()
        .map(Vec::as_slice)
        .ok_or_else(|| anyhow!("Chưa có danh mục Trân Bảo Các."))
}

fn validate(state: &AppState, entry: &Value) -> Result<()> {
    let object = entry
        .as_object()
        .ok_or_else(|| anyhow!("Danh mục không hợp lệ."))?;
    for key in object.keys() {
        ensure!(
            [
                "id",
                "tab",
                "give",
                "price",
                "pay",
                "limit",
                "unlimited",
                "ramp",
                "name",
                "icon",
                "was",
                "kin",
                "vip",
                "lv",
                "gender",
                "afterOf",
                "firstOf",
                "fund",
                "ltHour",
                "bt",
                "offer",
                "seg",
                "tier",
                "gv",
                "back",
                "event",
                "root",
                "npc",
                "stock",
                "pass",
                "passLv",
                "chest",
            ]
            .contains(&key.as_str()),
            "Mặt hàng này chưa mở đầy đủ quyền lợi."
        );
    }
    ensure!(
        entry["id"].as_str().is_some_and(|s| !s.is_empty()),
        "Mã hàng không hợp lệ."
    );
    ensure!(number(&entry["price"])? > 0, "Giá hàng không hợp lệ.");
    ensure!(number(&entry["limit"]["n"])? > 0, "Giới hạn không hợp lệ.");
    ensure!(
        matches!(
            entry["limit"]["per"].as_str(),
            Some("day" | "week" | "ever")
        ),
        "Chu kỳ không hợp lệ."
    );
    ensure!(
        entry["limit"].as_object().is_some_and(|v| v.len() == 2),
        "Giới hạn không hợp lệ."
    );
    let pay = entry["pay"]
        .as_array()
        .ok_or_else(|| anyhow!("Tiền tệ không hợp lệ."))?;
    ensure!(
        !pay.is_empty()
            && pay
                .iter()
                .all(|v| matches!(v.as_str(), Some("ngoc" | "khoa" | "phieu"))),
        "Tiền tệ không hợp lệ."
    );
    for key in ["vip", "lv"] {
        if let Some(value) = entry.get(key) {
            number(value)?;
        }
    }
    if let Some(value) = entry.get("unlimited") {
        ensure!(value.is_boolean(), "Giới hạn không hợp lệ.");
    }
    if let Some(value) = entry.get("ramp") {
        ensure!(
            value == &json!(true) || value.as_u64().is_some_and(|n| (1..=4).contains(&n)),
            "Bậc giá không hợp lệ."
        );
    }
    if let Some(value) = entry.get("gender") {
        ensure!(
            matches!(value.as_str(), Some("nam" | "nu")),
            "Giới tính không hợp lệ."
        );
    }
    for key in ["firstOf", "afterOf"] {
        if let Some(value) = entry.get(key) {
            ensure!(
                value.as_str().is_some_and(|s| !s.is_empty()),
                "Chuỗi mặt hàng không hợp lệ."
            );
        }
    }
    let give = entry["give"]
        .as_object()
        .ok_or_else(|| anyhow!("Phần thưởng không hợp lệ."))?;
    ensure!(
        give.keys()
            .all(|s| ["items", "linhThach"].contains(&s.as_str())),
        "Phần thưởng chưa được hỗ trợ."
    );
    let mut has_reward = extras::validate(entry)?;
    if let Some(value) = give.get("linhThach") {
        has_reward |= number(value)? > 0;
    }
    if let Some(value) = give.get("items") {
        let items = value
            .as_array()
            .ok_or_else(|| anyhow!("Vật phẩm không hợp lệ."))?;
        for item in items {
            ensure!(
                item.as_object().is_some_and(|v| v
                    .keys()
                    .all(|k| ["id", "qty", "bound"].contains(&k.as_str()))),
                "Vật phẩm không hợp lệ."
            );
            let id = item["id"]
                .as_str()
                .ok_or_else(|| anyhow!("Vật phẩm không hợp lệ."))?;
            ensure!(
                state.items_catalog.contains_key(id),
                "Vật phẩm chưa có đầy đủ quy tắc nhận."
            );
            ensure!(number(&item["qty"])? > 0, "Số lượng vật phẩm không hợp lệ.");
            if let Some(bound) = item.get("bound") {
                ensure!(bound.is_boolean(), "Trạng thái khóa không hợp lệ.");
            }
            has_reward = true;
        }
    }
    ensure!(has_reward, "Mặt hàng chưa có đầy đủ quyền lợi.");
    Ok(())
}

fn find<'a>(state: &'a AppState, id: &str) -> Result<&'a Value> {
    let mut matches = catalog(state)?
        .iter()
        .filter(|e| e["id"].as_str() == Some(id));
    let entry = matches
        .next()
        .ok_or_else(|| anyhow!("Không tìm thấy mặt hàng."))?;
    ensure!(matches.next().is_none(), "Danh mục có mã hàng trùng lặp.");
    validate(state, entry)?;
    Ok(entry)
}

fn supported(state: &AppState, entry: &Value) -> bool {
    validate(state, entry).is_ok()
        && entry["id"]
            .as_str()
            .is_some_and(|id| find(state, id).is_ok())
        && ["afterOf", "firstOf"].into_iter().all(|key| {
            entry.get(key).is_none_or(|id| {
                id.as_str().is_some_and(|id| {
                    id != entry["id"].as_str().unwrap_or("") && find(state, id).is_ok()
                })
            })
        })
}

// Public maps.js defaults to UTC+7; tinhVuc.js starts the week on Monday.
fn period(entry: &Value, now: i64) -> Result<String> {
    match entry["limit"]["per"].as_str() {
        Some("ever") => Ok("ever".into()),
        Some(kind @ ("day" | "week")) => {
            let shifted = now
                .checked_add(7 * 3_600_000)
                .and_then(chrono::DateTime::from_timestamp_millis)
                .ok_or_else(|| anyhow!("Thời gian máy chủ không hợp lệ."))?;
            let mut day = shifted.date_naive();
            if kind == "week" {
                day -= Duration::days(day.weekday().num_days_from_monday().into());
            }
            Ok(format!(
                "{}{}",
                if kind == "week" { "W" } else { "" },
                day.format("%Y-%m-%d")
            ))
        }
        _ => bail!("Chu kỳ không hợp lệ."),
    }
}

fn bought(ch: &Value, entry: &Value, now: i64) -> Result<i64> {
    let Some(value) = ch
        .get("shop")
        .and_then(|s| s.get("purchases"))
        .and_then(|p| p.get(entry["id"].as_str().unwrap_or("")))
    else {
        return Ok(0);
    };
    ensure!(value["period"].is_string(), "Lượt mua đã lưu không hợp lệ.");
    let count = number(&value["count"])?;
    Ok(if value["period"].as_str() == Some(&period(entry, now)?) {
        count
    } else {
        0
    })
}

fn vip(state: &AppState, ch: &Value) -> Result<(usize, f64)> {
    let paid = number(&ch["wallet"]["topupVnd"])?;
    let levels = state.mechanics_raw["vipLevels"]
        .as_array()
        .ok_or_else(|| anyhow!("Chưa có cấp VIP."))?;
    let (index, level) = levels
        .iter()
        .enumerate()
        .rev()
        .find(|(_, v)| v["need"].as_i64().is_some_and(|need| need <= paid))
        .ok_or_else(|| anyhow!("Cấp VIP không hợp lệ."))?;
    let mult = level["shopMult"]
        .as_f64()
        .filter(|v| v.is_finite() && *v > 0.)
        .ok_or_else(|| anyhow!("Giới hạn VIP không hợp lệ."))?;
    Ok((index, mult))
}

fn base_limit(state: &AppState, ch: &Value, entry: &Value) -> Result<i64> {
    let (_, mult) = vip(state, ch)?;
    let base = number(&entry["limit"]["n"])?;
    let adjusted = if entry["limit"]["per"] == "ever"
        || entry.get("vip").is_some()
        || entry["unlimited"] == true
        || ["stock", "event", "gv", "offer"]
            .iter()
            .any(|key| entry.get(*key).is_some())
    {
        base as f64
    } else {
        (base as f64 * mult).ceil()
    };
    ensure!(
        adjusted >= 1. && adjusted <= SAFE as f64,
        "Giới hạn quá lớn."
    );
    Ok(adjusted as i64)
}

fn stages(entry: &Value) -> usize {
    if entry["ramp"] == true {
        4
    } else {
        entry["ramp"].as_u64().unwrap_or(1) as usize
    }
}

fn left(state: &AppState, ch: &Value, entry: &Value, now: i64) -> Result<i64> {
    if entry["unlimited"] == true {
        return Ok(SAFE);
    }
    Ok(base_limit(state, ch, entry)?
        .checked_mul(stages(entry) as i64)
        .ok_or_else(|| anyhow!("Giới hạn quá lớn."))?
        .saturating_sub(bought(ch, entry, now)?)
        .max(0))
}

fn minimum_level(entry: &Value) -> i64 {
    if let Some(lv) = entry["lv"].as_i64() {
        return lv;
    }
    let Some(items) = entry["give"]["items"].as_array().filter(|v| v.len() == 1) else {
        return 0;
    };
    match items[0]["id"].as_str().unwrap_or("") {
        "kinhVan" | "vanPhapBiTich" | "hoanPhapDan" => 12,
        "kiemTinh" | "onKiemThach" => 15,
        "thongMachDan" | "thongMachDanTot" | "tayMachDan" => 18,
        "yeuHuyet" | "tayPhachDan" | "hoanTheDan" => 24,
        "honTinh" | "thanThuAn" | "hoanTuongDan" => 36,
        "luanVanThach" | "tayLuanThach" | "boiLuanDan" => 54,
        _ => 0,
    }
}

pub(crate) fn view(state: &AppState, ch: &Value, now: i64) -> Result<Value> {
    let mut buys = Map::new();
    let mut available = Vec::new();
    for entry in catalog(state)?.iter().filter(|e| supported(state, e)) {
        let id = entry["id"].as_str().unwrap();
        buys.insert(id.into(), json!(bought(ch, entry, now)?));
        if entry.get("chest").is_some() {
            let round = entry["event"]
                .as_str()
                .and_then(|id| {
                    state.mechanics_raw["liveopsEvents"]
                        .as_array()?
                        .iter()
                        .find(|e| e["id"] == id)
                })
                .and_then(|event| event_window(event, now))
                .map(|r| r.0)
                .unwrap_or(0);
            let chest = &ch["shop"]["chests"][id];
            buys.insert(
                format!("{id}@dip"),
                json!(if chest["round"].as_i64() == Some(round) {
                    chest["n"].as_i64().unwrap_or(0)
                } else {
                    0
                }),
            );
        }
        available.push(id);
    }
    let unavailable = catalog(state)?.len().saturating_sub(available.len());
    Ok(
        json!({"buys":buys,"sold":{},"availableIds":available,"unavailableCount":unavailable,"open":true}),
    )
}

fn stock_key(entry: &Value, now: i64) -> Result<Option<String>> {
    let Some(stock) = entry.get("stock") else {
        return Ok(None);
    };
    Ok(Some(format!(
        "{}:{}",
        entry["id"].as_str().unwrap_or(""),
        period(&json!({"limit":stock}), now)?
    )))
}

pub(crate) fn view_with_stock(
    state: &AppState,
    ch: &Value,
    stock: &std::collections::HashMap<String, Value>,
    now: i64,
) -> Result<Value> {
    let mut result = view(state, ch, now)?;
    for entry in catalog(state)?.iter().filter(|e| e.get("stock").is_some()) {
        if let Some(key) = stock_key(entry, now)? {
            result["sold"][entry["id"].as_str().unwrap_or("")] =
                json!(stock.get(&key).and_then(|v| v["n"].as_i64()).unwrap_or(0));
        }
    }
    Ok(result)
}

/// Candidate mutation keeps direct callers atomic as well as persisted callers.
fn purchase(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<Value> {
    let entry_id = data["entry"]
        .as_str()
        .ok_or_else(|| anyhow!("Mã hàng không hợp lệ."))?;
    let qty = data["qty"]
        .as_i64()
        .filter(|n| (1..=99).contains(n))
        .ok_or_else(|| anyhow!("Chỉ mua từ 1 đến 99 lượt mỗi lần."))?;
    let pay = data["pay"]
        .as_str()
        .ok_or_else(|| anyhow!("Tiền tệ không hợp lệ."))?;
    let request_id = match data.get("requestId") {
        None => uuid::Uuid::new_v4().to_string(),
        Some(value) => value
            .as_str()
            .filter(|s| {
                (8..=96).contains(&s.len())
                    && s.bytes()
                        .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
            })
            .ok_or_else(|| anyhow!("Mã giao dịch không hợp lệ."))?
            .to_string(),
    };
    if let Some(receipt) = ch
        .get("shop")
        .and_then(|v| v.get("receipts"))
        .and_then(|v| v.get(&request_id))
    {
        ensure!(
            receipt["entry"] == entry_id && receipt["qty"] == qty && receipt["pay"] == pay,
            "Mã giao dịch đã được dùng cho yêu cầu khác."
        );
        return Ok(receipt.clone());
    }
    let entry = find(state, entry_id)?;
    ensure!(
        supported(state, entry),
        "Mặt hàng này chưa mở đầy đủ quyền lợi."
    );
    ensure!(
        entry["pay"]
            .as_array()
            .unwrap()
            .iter()
            .any(|v| v.as_str() == Some(pay)),
        "Mặt hàng không nhận loại tiền này."
    );
    let (vip_level, _) = vip(state, ch)?;
    ensure!(
        vip_level as i64 >= entry["vip"].as_i64().unwrap_or(0),
        "Chưa đủ cấp VIP để mua."
    );
    ensure!(
        character_level(ch) >= minimum_level(entry),
        "Chưa đủ cấp nhân vật để mua."
    );
    extras::eligible(state, ch, entry, qty, now)?;
    if let Some(gender) = entry["gender"].as_str() {
        ensure!(
            gender == ch["appearance"]["gender"].as_str().unwrap_or("nam"),
            "Mặt hàng không phù hợp giới tính nhân vật."
        );
    }
    if let Some(previous) = entry["afterOf"].as_str() {
        ensure!(
            left(state, ch, find(state, previous)?, now)? == 0,
            "Hãy mua hết bậc ưu đãi trước."
        );
    }
    for first in catalog(state)?
        .iter()
        .filter(|e| e["firstOf"].as_str() == Some(entry_id))
    {
        ensure!(
            supported(state, first) && left(state, ch, first, now)? == 0,
            "Hãy mua lượt ưu đãi đầu tiên trước."
        );
    }
    let used = bought(ch, entry, now)?;
    ensure!(
        left(state, ch, entry, now)? >= qty,
        "Đã hết lượt mua trong chu kỳ này."
    );
    let mut unit = number(&entry["price"])?;
    if entry.get("ramp").is_some() {
        let base = base_limit(state, ch, entry)?;
        let stage = (used / base) as usize;
        ensure!(
            stage < stages(entry) && qty <= base - used % base,
            "Số lượng vượt bậc giá hiện tại; hãy mua từng bậc."
        );
        unit = unit
            .checked_mul(RAMP[stage])
            .and_then(|n| n.checked_add(1))
            .map(|n| n / 2)
            .ok_or_else(|| anyhow!("Giá hàng quá lớn."))?;
    }
    let cost = unit
        .checked_mul(qty)
        .filter(|n| *n <= SAFE)
        .ok_or_else(|| anyhow!("Giá hàng quá lớn."))?;
    let balance = number(&ch["wallet"][pay])?;
    ensure!(balance >= cost, "Không đủ tiền để mua.");
    let next_used = used
        .checked_add(qty)
        .filter(|n| *n <= SAFE)
        .ok_or_else(|| anyhow!("Lượt mua quá lớn."))?;
    let mut next = ch.clone();
    for key in ["purchases", "receipts"] {
        if next.get("shop").is_none() {
            next["shop"] = json!({});
        }
        ensure!(
            next["shop"].is_object(),
            "Dữ liệu cửa hàng đã lưu không hợp lệ."
        );
        if next["shop"].get(key).is_none() {
            next["shop"][key] = json!({});
        }
        ensure!(
            next["shop"][key].is_object(),
            "Dữ liệu cửa hàng đã lưu không hợp lệ."
        );
    }
    if let Some(items) = entry["give"]["items"].as_array() {
        for item in items {
            let mut owned = item.clone();
            owned["qty"] = json!(number(&item["qty"])?
                .checked_mul(qty)
                .filter(|n| *n <= SAFE)
                .ok_or_else(|| anyhow!("Số vật phẩm quá lớn."))?);
            owned["bound"] = json!(pay != "ngoc" || item["bound"] == true);
            insert_owned_item(state, &mut next, owned).map_err(anyhow::Error::msg)?;
        }
    }
    if let Some(value) = entry["give"].get("linhThach") {
        let gain = number(value)?
            .checked_mul(qty)
            .ok_or_else(|| anyhow!("Phần thưởng quá lớn."))?;
        next["linhThach"] = json!(number(&next["linhThach"])?
            .checked_add(gain)
            .filter(|n| *n <= SAFE)
            .ok_or_else(|| anyhow!("Linh thạch đã đầy."))?);
    }
    extras::grant(state, &mut next, entry, qty, cost, pay, now)?;
    next["wallet"][pay] = json!(balance - cost);
    if pay == "ngoc" {
        super::liveops::record_spend(state, &mut next, cost, now);
    }
    next["shop"]["purchases"][entry_id] = json!({"period":period(entry, now)?,"count":next_used});
    let receipt =
        json!({"requestId":request_id,"entry":entry_id,"qty":qty,"pay":pay,"total":cost,"at":now});
    next["shop"]["receipts"][&request_id] = receipt.clone();
    *ch = next;
    Ok(receipt)
}

pub(crate) async fn send_info(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
) {
    let db = state.db.read().await;
    let result = db
        .characters
        .get(&account_id)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))
        .and_then(|ch| view_with_stock(state, ch, &db.shop_stock, Utc::now().timestamp_millis()));
    match result {
        Ok(payload) => send_room_msg(tx, "shop", payload),
        Err(error) => reject_action(tx, &error.to_string()),
    }
}

pub(crate) async fn buy(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
) {
    let now = Utc::now().timestamp_millis();
    let result = state
        .mutate_persisted(|db| {
            let id = data["entry"]
                .as_str()
                .ok_or_else(|| anyhow!("Mã hàng không hợp lệ."))?;
            let entry = find(state, id)?;
            let request_id = data["requestId"].as_str().unwrap_or("");
            let replay = db
                .characters
                .get(&account_id)
                .is_some_and(|ch| ch["shop"]["receipts"].get(request_id).is_some());
            let stock_key = stock_key(entry, now)?;
            let used = stock_key
                .as_ref()
                .and_then(|key| db.shop_stock.get(key))
                .and_then(|v| v["n"].as_i64())
                .unwrap_or(0);
            if !replay && entry.get("stock").is_some() {
                ensure!(
                    used.checked_add(data["qty"].as_i64().unwrap_or(SAFE))
                        .is_some_and(|n| n <= entry["stock"]["n"].as_i64().unwrap_or(0)),
                    "Mặt hàng đã hết tồn kho chung."
                );
            }
            let ch = db
                .characters
                .get_mut(&account_id)
                .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
            let receipt = purchase(state, ch, data, now)?;
            let snapshot = ch.clone();
            if !replay {
                if let Some(key) = stock_key {
                    db.shop_stock.insert(
                        key,
                        json!({"n":used+data["qty"].as_i64().unwrap_or(0),"at":now}),
                    );
                }
            }
            Ok((
                snapshot.clone(),
                view_with_stock(state, &snapshot, &db.shop_stock, now)?,
                receipt,
            ))
        })
        .await;
    match result {
        Ok((ch, shop, receipt)) => {
            send_room_msg(tx, "wallet", ch["wallet"].clone());
            send_room_msg(tx, "me", ch);
            send_room_msg(tx, "shop", shop);
            send_room_msg(tx, "shopReceipt", receipt);
        }
        Err(error) => {
            reject_action(tx, &error.to_string());
            // Refresh stale daily/weekly counters even when a purchase is rejected.
            send_info(state, account_id, tx).await;
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn character() -> Value {
        json!({"realm":10,"layer":1,"appearance":{"gender":"nam"},"linhThach":1000,
            "inventory":[],"wallet":{"ngoc":100000,"khoa":100000,"phieu":100000,"topupVnd":0}})
    }

    fn request(entry: &str, qty: i64, pay: &str, id: &str) -> Value {
        json!({"entry":entry,"qty":qty,"pay":pay,"requestId":id})
    }

    fn quantity(ch: &Value, id: &str) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|i| i["id"] == id)
            .map(|i| i["qty"].as_i64().unwrap())
            .sum()
    }

    #[test]
    fn funds_passes_hourly_currency_and_holding_caps_grant_real_entitlements() {
        let state = crate::state::test_support::state();
        let now = chrono::NaiveDateTime::parse_from_str("2026-11-27 12:00", "%Y-%m-%d %H:%M")
            .unwrap()
            .and_utc()
            .timestamp_millis()
            - 25_200_000;
        let mut ch = character();
        purchase(
            &state,
            &mut ch,
            &request("quyTruongThanh", 1, "phieu", "fund-once"),
            now,
        )
        .unwrap();
        assert_eq!(ch["welfare"]["fund"], true);
        let before = ch.clone();
        assert!(purchase(
            &state,
            &mut ch,
            &request("quyTruongThanh", 1, "phieu", "fund-twice"),
            now
        )
        .is_err());
        assert_eq!(ch, before);
        purchase(
            &state,
            &mut ch,
            &request("quyPhiKiem", 1, "phieu", "fund-sword"),
            now,
        )
        .unwrap();
        assert_eq!(ch["welfare"]["funds"]["quyPhiKiem"], 0);
        purchase(
            &state,
            &mut ch,
            &request("passS1", 1, "ngoc", "pass-once"),
            now,
        )
        .unwrap();
        assert_eq!(ch["welfare"]["ev"]["lenhBai1"]["pass"], true);
        purchase(
            &state,
            &mut ch,
            &request("passLv", 2, "ngoc", "pass-levels"),
            now,
        )
        .unwrap();
        assert_eq!(ch["welfare"]["ev"]["lenhBai1"]["n"], 200);
        let before = ch.clone();
        assert!(purchase(
            &state,
            &mut ch,
            &request("passDx1", 1, "ngoc", "pass-duplicate"),
            now
        )
        .is_err());
        assert_eq!(ch, before);
        let before = ch["linhThach"].as_i64().unwrap();
        purchase(
            &state,
            &mut ch,
            &request("doiLt1k", 2, "khoa", "hourly-lt"),
            now,
        )
        .unwrap();
        let expected =
            (0.5 * super::super::inventory_smith::hourly_linh_thach(character_level(&ch)) / 100.)
                .round() as i64
                * 100
                * 2;
        assert_eq!(ch["linhThach"], before + expected);
        ch["dv"] = json!({"br":3});
        ch["bank"] = json!({"items":[{"id":"daoVucChau","qty":4}]});
        let before = ch.clone();
        assert!(purchase(
            &state,
            &mut ch,
            &request("dvChau1", 1, "ngoc", "holding-cap"),
            now
        )
        .is_err());
        assert_eq!(ch, before);
    }

    #[tokio::test]
    async fn shared_stock_is_atomic_between_accounts_survives_reload_and_ignores_receipt_retries() {
        let state = crate::state::test_support::state();
        let now = Utc::now().timestamp_millis();
        let entry = find(&state, "lmHoPhu").unwrap();
        let key = stock_key(entry, now).unwrap().unwrap();
        state
            .db
            .write()
            .await
            .characters
            .extend([(1, character()), (2, character())]);
        state
            .db
            .write()
            .await
            .shop_stock
            .insert(key.clone(), json!({"n":99}));
        let (tx, mut rx) = mpsc::unbounded_channel();
        let request = request("lmHoPhu", 1, "ngoc", "last-stock");
        buy(&state, 1, &tx, &request).await;
        assert_eq!(state.db.read().await.shop_stock[&key]["n"], 100);
        buy(&state, 1, &tx, &request).await;
        assert_eq!(state.db.read().await.shop_stock[&key]["n"], 100);
        let before = state.db.read().await.characters[&2].clone();
        buy(&state, 2, &tx, &request).await;
        assert_eq!(state.db.read().await.characters[&2], before);
        assert_eq!(
            quantity(&state.db.read().await.characters[&1], "hoPhuThach"),
            5
        );
        assert_eq!(
            AppState::load(state.base_dir.clone())
                .unwrap()
                .db
                .read()
                .await
                .shop_stock[&key]["n"],
            100
        );
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|p| serde_json::from_str(&p).unwrap())
            .collect();
        assert_eq!(
            packets
                .iter()
                .filter(|p| p["type"] == "shopReceipt")
                .count(),
            2
        );
        assert!(packets
            .iter()
            .any(|p| p["type"] == "shop" && p["data"]["sold"]["lmHoPhu"] == 100));
    }

    #[test]
    fn shop_catalog_includes_every_public_entry_with_valid_reward_or_entitlement() {
        let state = crate::state::test_support::state();
        let payload = view(&state, &character(), 0).unwrap();
        let available = payload["availableIds"].as_array().unwrap();
        assert_eq!(available.len(), catalog(&state).unwrap().len());
        assert_eq!(payload["unavailableCount"], 0);
        for id in ["hoPhu", "cuongHoa10", "kdThiemKhoa", "vip3"] {
            assert!(available.contains(&json!(id)), "{id}");
        }
        for id in [
            "quyTruongThanh",
            "doiLt1k",
            "lmHoPhu",
            "dvChau1",
            "tinhPhach10_kim",
            "passS1",
            "doatHonPhien",
        ] {
            assert!(available.contains(&json!(id)), "{id}");
        }
        assert!(!available.contains(&json!("pack:fake")));
    }

    #[test]
    fn shop_uses_catalog_prices_preserves_binding_and_stable_receipts() {
        let mut state = crate::state::test_support::state();
        let mut ch = character();
        let mut data = request("hoPhu", 2, "ngoc", "purchase-1");
        data["price"] = json!(0);
        data["give"] = json!({"items":[{"id":"hoPhuThach","qty":999999}]});
        let receipt = purchase(&state, &mut ch, &data, 0).unwrap();
        assert_eq!(receipt["total"], 36);
        assert_eq!(ch["wallet"]["ngoc"], 99964);
        assert_eq!(quantity(&ch, "hoPhuThach"), 2);
        assert_eq!(ch["inventory"][0]["bound"], false);
        let committed = ch.clone();
        assert_eq!(purchase(&state, &mut ch, &data, 1000).unwrap(), receipt);
        assert_eq!(ch, committed);
        for bad in [
            request("hoPhu", 3, "ngoc", "purchase-1"),
            request("hoPhu", 2, "khoa", "purchase-1"),
            request("cuongHoa10", 2, "ngoc", "purchase-1"),
        ] {
            assert!(purchase(&state, &mut ch, &bad, 0).is_err());
            assert_eq!(ch, committed);
        }
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 1, "khoa", "purchase-2"),
            0,
        )
        .unwrap();
        assert_eq!(ch["wallet"]["khoa"], 99982);
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 2);
        assert_eq!(ch["inventory"][1]["bound"], true);
        // A catalog-defined bound flag remains bound even when paying ngoc.
        Arc::get_mut(&mut state).unwrap().mechanics_raw["shopItems"][1]["give"]["items"][0]
            ["bound"] = json!(true);
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 1, "ngoc", "purchase-3"),
            0,
        )
        .unwrap();
        assert_eq!(ch["inventory"][1]["bound"], true);
        assert_eq!(ch["inventory"][1]["qty"], 2);
    }

    #[test]
    fn shop_rejects_malformed_requests_and_unsupported_rights_without_any_mutation() {
        let state = crate::state::test_support::state();
        let original = character();
        let mut cases = vec![
            json!({}),
            request("missing", 1, "ngoc", "valid-id1"),
            request("hoPhu", 1, "phieu", "valid-id1"),
            request("hoPhu", 1, "ngoc", "bad"),
        ];
        for id in ["quyTruongThanh", "passS1"] {
            cases.push(request(id, 1, "ngoc", "valid-id1"));
        }
        for qty in [
            json!(0),
            json!(-1),
            json!(100),
            json!(0.5),
            json!(1.0),
            json!("1"),
            json!(true),
            json!(u64::MAX),
        ] {
            let mut data = request("hoPhu", 1, "ngoc", "valid-id1");
            data["qty"] = qty;
            cases.push(data);
        }
        for data in cases {
            let mut ch = original.clone();
            assert!(purchase(&state, &mut ch, &data, 0).is_err(), "{data}");
            assert_eq!(ch, original);
        }
        let mut poor = original.clone();
        poor["wallet"]["ngoc"] = json!(17);
        let before = poor.clone();
        assert!(purchase(
            &state,
            &mut poor,
            &request("hoPhu", 1, "ngoc", "valid-id1"),
            0
        )
        .is_err());
        assert_eq!(poor, before);
    }

    #[test]
    fn shop_applies_public_ramp_vip_multiplier_and_stage_confirmation_boundaries() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        purchase(
            &state,
            &mut ch,
            &request("cuongHoa10", 30, "khoa", "ramp-0001"),
            0,
        )
        .unwrap();
        let before = ch.clone();
        assert!(purchase(
            &state,
            &mut ch,
            &request("cuongHoa10", 31, "khoa", "ramp-0002"),
            0
        )
        .is_err());
        assert_eq!(ch, before);
        for (id, price) in [("ramp-0002", 18), ("ramp-0003", 24), ("ramp-0004", 36)] {
            assert_eq!(
                purchase(&state, &mut ch, &request("cuongHoa10", 30, "khoa", id), 0).unwrap()
                    ["total"],
                price * 30
            );
        }
        assert!(purchase(
            &state,
            &mut ch,
            &request("cuongHoa10", 1, "khoa", "ramp-0005"),
            0
        )
        .is_err());
        assert_eq!(quantity(&ch, "cuongHoaThach"), 1200);
        let mut vip_ch = character();
        vip_ch["wallet"]["topupVnd"] = json!(500000);
        assert_eq!(
            base_limit(&state, &vip_ch, find(&state, "cuongHoa10").unwrap()).unwrap(),
            45
        );
        assert_eq!(
            base_limit(&state, &vip_ch, find(&state, "vipTuan").unwrap()).unwrap(),
            1
        );
    }

    #[test]
    fn shop_enforces_level_gender_vip_and_offer_chains() {
        let state = crate::state::test_support::state();
        let mut low = character();
        low["realm"] = json!(0);
        low["appearance"]["gender"] = json!("nu");
        for entry in [
            "vip3",
            "hoaTuong_nam_phongLuu",
            "thanHoa10",
            "chuyenMon",
            "kinhVan10",
        ] {
            let before = low.clone();
            assert!(
                purchase(&state, &mut low, &request(entry, 1, "ngoc", "elig-0001"), 0).is_err(),
                "{entry}"
            );
            assert_eq!(low, before);
        }
        let mut ch = character();
        purchase(
            &state,
            &mut ch,
            &request("thanHoaKhoa", 3, "khoa", "chain-001"),
            0,
        )
        .unwrap();
        purchase(
            &state,
            &mut ch,
            &request("thanHoa10", 1, "ngoc", "chain-002"),
            0,
        )
        .unwrap();
        purchase(
            &state,
            &mut ch,
            &request("chuyenMonDau", 1, "khoa", "chain-003"),
            0,
        )
        .unwrap();
        purchase(
            &state,
            &mut ch,
            &request("chuyenMon", 1, "ngoc", "chain-004"),
            0,
        )
        .unwrap();
    }

    #[test]
    fn shop_rollover_is_utc7_monday_and_ever_limits_survive() {
        let state = crate::state::test_support::state();
        let before = chrono::DateTime::parse_from_rfc3339("2026-11-29T16:59:59Z")
            .unwrap()
            .timestamp_millis();
        let after = before + 1000;
        let mut ch = character();
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 10, "ngoc", "period-01"),
            before,
        )
        .unwrap();
        purchase(
            &state,
            &mut ch,
            &request("kdThiemKhoa", 5, "khoa", "period-02"),
            before,
        )
        .unwrap();
        purchase(
            &state,
            &mut ch,
            &request("pkLinhThu", 1, "ngoc", "period-03"),
            before,
        )
        .unwrap();
        assert_eq!(
            period(find(&state, "hoPhu").unwrap(), after).unwrap(),
            "2026-11-30"
        );
        assert_eq!(
            period(find(&state, "kdThiemKhoa").unwrap(), after).unwrap(),
            "W2026-11-30"
        );
        let old = view(&state, &ch, before).unwrap();
        let new = view(&state, &ch, after).unwrap();
        assert_eq!(old["buys"]["hoPhu"], 10);
        assert_eq!(old["buys"]["kdThiemKhoa"], 5);
        assert_eq!(new["buys"]["hoPhu"], 0);
        assert_eq!(new["buys"]["kdThiemKhoa"], 0);
        assert_eq!(new["buys"]["pkLinhThu"], 1);
        let snapshot = ch.clone();
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 10, "ngoc", "period-01"),
            after,
        )
        .unwrap();
        assert_eq!(
            ch, snapshot,
            "an old receipt never becomes a second purchase after reset"
        );
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 1, "ngoc", "period-04"),
            after,
        )
        .unwrap();
    }

    #[test]
    fn shop_full_bag_and_multi_reward_failures_are_atomic_and_stacks_keep_uids() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["inventory"] = json!((0..64)
            .map(|i| json!({"id":"wp_thaiHu_1","qty":1,"uid":format!("g{i}")}))
            .collect::<Vec<_>>());
        let before = ch.clone();
        for entry in ["hoPhu", "pkLinhThu"] {
            assert!(purchase(&state, &mut ch, &request(entry, 1, "ngoc", "bag-00001"), 0).is_err());
            assert_eq!(ch, before);
        }
        let mut multi = ch.clone();
        multi["inventory"][0] = json!({"id":"thuNoan","qty":1,"uid":"first-reward"});
        let multi_before = multi.clone();
        assert!(purchase(
            &state,
            &mut multi,
            &request("pkLinhThu", 1, "ngoc", "multi-001"),
            0
        )
        .is_err());
        assert_eq!(
            multi, multi_before,
            "a later full-bag reward must roll back an earlier merged reward"
        );
        ch["inventory"][0] = json!({"id":"hoPhuThach","qty":1,"uid":"kept-uid","bound":false});
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 1, "ngoc", "bag-00002"),
            0,
        )
        .unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        assert_eq!(ch["inventory"][0]["uid"], "kept-uid");
        assert_eq!(ch["inventory"][0]["qty"], 2);
        let before = ch.clone();
        assert!(purchase(
            &state,
            &mut ch,
            &request("hoPhu", 1, "khoa", "bag-00003"),
            0
        )
        .is_err());
        assert_eq!(
            ch, before,
            "bound items cannot consume unbound stack capacity"
        );
    }

    #[test]
    fn shop_catalog_duplicates_unknown_fields_and_rewards_fail_closed() {
        let mut state = crate::state::test_support::state();
        let state = Arc::get_mut(&mut state).unwrap();
        let original = character();
        let entry = find(state, "hoPhu").unwrap().clone();
        state.mechanics_raw["shopItems"]
            .as_array_mut()
            .unwrap()
            .push(entry.clone());
        assert!(find(state, "hoPhu").is_err());
        state.mechanics_raw["shopItems"]
            .as_array_mut()
            .unwrap()
            .pop();
        for change in [
            json!({"price":-1}),
            json!({"futureSideEffect":true}),
            json!({"give":{"items":[{"id":"not-real","qty":1}]}}),
            json!({"give":{"items":[{"id":"hoPhuThach","qty":0}]}}),
        ] {
            let mut invalid = entry.clone();
            invalid
                .as_object_mut()
                .unwrap()
                .extend(change.as_object().unwrap().clone());
            state.mechanics_raw["shopItems"][1] = invalid;
            let mut ch = original.clone();
            assert!(
                purchase(state, &mut ch, &request("hoPhu", 1, "ngoc", "badcat-01"), 0).is_err()
            );
            assert_eq!(ch, original);
        }
    }

    #[tokio::test]
    async fn shop_receipts_limits_inventory_and_balance_persist_through_restart_and_retries() {
        let state = crate::state::test_support::state();
        state.db.write().await.characters.insert(1, character());
        let (tx, _rx) = mpsc::unbounded_channel();
        let data = request("hoPhu", 2, "ngoc", "durable-1");
        tokio::join!(buy(&state, 1, &tx, &data), buy(&state, 1, &tx, &data));
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(quantity(&committed, "hoPhuThach"), 2);
        assert_eq!(committed["wallet"]["ngoc"], 99964);
        let restarted = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(restarted.db.read().await.characters[&1], committed);
        buy(&restarted, 1, &tx, &data).await;
        assert_eq!(restarted.db.read().await.characters[&1], committed);
        assert_eq!(
            view(&restarted, &committed, Utc::now().timestamp_millis()).unwrap()["buys"]["hoPhu"],
            2
        );
    }

    #[tokio::test]
    async fn shop_save_failure_never_acknowledges_or_charges_and_retry_can_complete() {
        let state = crate::state::test_support::state();
        let original = character();
        state
            .db
            .write()
            .await
            .characters
            .insert(1, original.clone());
        state.save_db().await.unwrap();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let obstruction = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        let (tx, mut rx) = mpsc::unbounded_channel();
        let data = request("hoPhu", 1, "ngoc", "rollback1");
        buy(&state, 1, &tx, &data).await;
        assert_eq!(state.db.read().await.characters[&1], original);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        let replies: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|s| serde_json::from_str(&s).unwrap())
            .collect();
        assert!(replies
            .iter()
            .any(|p| p["type"] == "toast" && p["data"]["kind"] == "error"));
        assert!(!replies
            .iter()
            .any(|p| matches!(p["type"].as_str(), Some("wallet" | "me" | "shopReceipt"))));
        tokio::fs::remove_dir(obstruction).await.unwrap();
        buy(&state, 1, &tx, &data).await;
        assert_eq!(
            quantity(&state.db.read().await.characters[&1], "hoPhuThach"),
            1
        );
        assert!(
            std::iter::from_fn(|| rx.try_recv().ok())
                .any(|s| serde_json::from_str::<Value>(&s).unwrap()["type"] == "shopReceipt")
        );
    }

    #[tokio::test]
    async fn shop_real_socket_exposes_supported_catalog_buys_and_deduplicates_native_retries() {
        use axum::{routing::get, Router};
        use futures::{SinkExt, StreamExt};
        use tokio_tungstenite::{
            connect_async, tungstenite::Message, MaybeTlsStream, WebSocketStream,
        };
        type Client = WebSocketStream<MaybeTlsStream<tokio::net::TcpStream>>;
        async fn packet(socket: &mut Client, kind: &str) -> Value {
            tokio::time::timeout(std::time::Duration::from_secs(3), async {
                loop {
                    if let Message::Text(raw) = socket.next().await.unwrap().unwrap() {
                        let value: Value = serde_json::from_str(&raw).unwrap();
                        if value["type"] == kind {
                            break value["data"].clone();
                        }
                    }
                }
            })
            .await
            .expect("expected native shop reply")
        }
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "ShopTester", "thaiHu", &json!({}), "kim")
            .await;
        ch["wallet"]["ngoc"] = json!(1000);
        ch["inventory"] = json!([]);
        purchase(
            &state,
            &mut ch,
            &request("hoPhu", 1, "ngoc", "before-login"),
            Utc::now().timestamp_millis(),
        )
        .unwrap();
        state.db.write().await.characters.insert(1, ch);
        state.db.write().await.accounts.insert(
            "shoptester".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "shoptester".into(),
                password: "test".into(),
                token: "shop-test-token".into(),
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.token_to_account.insert("shop-test-token".into(), 1);
        state.save_db().await.unwrap();
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("ws://{}/room/world", listener.local_addr().unwrap());
        let app = Router::new()
            .route("/room/:name", get(crate::ws::ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let (mut socket, _) = connect_async(url).await.unwrap();
        socket
            .send(Message::Text(
                json!({"_op":"join","options":{"token":"shop-test-token"}}).to_string(),
            ))
            .await
            .unwrap();
        let welcome: Value =
            serde_json::from_str(socket.next().await.unwrap().unwrap().to_text().unwrap()).unwrap();
        assert_eq!(welcome["_op"], "welcome");
        let welcome_shop = welcome["messages"]
            .as_array()
            .unwrap()
            .iter()
            .find(|p| p["type"] == "shop")
            .unwrap();
        assert_eq!(
            welcome_shop["data"]["buys"]["hoPhu"], 1,
            "welcome must retain a persisted purchase counter"
        );
        assert_eq!(
            welcome_shop["data"]["availableIds"]
                .as_array()
                .unwrap()
                .len(),
            catalog(&state).unwrap().len()
        );
        socket
            .send(Message::Text(
                json!({"_op":"msg","type":"shopInfo","data":{}}).to_string(),
            ))
            .await
            .unwrap();
        let info = packet(&mut socket, "shop").await;
        assert_eq!(
            info["availableIds"].as_array().unwrap().len(),
            catalog(&state).unwrap().len()
        );
        assert_eq!(info["buys"]["hoPhu"], 1);
        let data = request("hoPhu", 2, "ngoc", "socket-shop-1");
        for _ in 0..2 {
            socket
                .send(Message::Text(
                    json!({"_op":"msg","type":"shopBuy","data":data}).to_string(),
                ))
                .await
                .unwrap();
            assert_eq!(packet(&mut socket, "wallet").await["ngoc"], 946);
            let shop = packet(&mut socket, "shop").await;
            assert_eq!(shop["buys"]["hoPhu"], 3);
            assert_eq!(packet(&mut socket, "shopReceipt").await["total"], 36);
        }
        let saved: crate::state::PersistentDb = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(quantity(&saved.characters[&1], "hoPhuThach"), 3);
        assert_eq!(saved.characters[&1]["wallet"]["ngoc"], 946);
        assert_eq!(
            saved.characters[&1]["shop"]["receipts"]
                .as_object()
                .unwrap()
                .len(),
            2
        );
        socket.close(None).await.unwrap();
        server.abort();
    }
}
