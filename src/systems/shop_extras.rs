//! Shop entitlements and eligibility. Public catalog values remain authoritative;
//! undocumented offer triggers use the local level/tier rules recorded in docs.
use super::super::inventory_smith::hourly_linh_thach;
use super::*;
use std::sync::LazyLock;

#[cfg(test)]
#[path = "shop_chest_progress_tests.rs"]
mod chest_progress_tests;

static PUBLIC: LazyLock<Value> =
    LazyLock::new(|| crate::catalog::document("shop_public_data").clone());
const DAY: i64 = 86_400_000;
const WEEK: i64 = 7 * DAY;
// Local opening date aligns the extracted opening events with their calendar.
const OPENING: i64 = 1_793_466_000_000;

pub(super) fn server_day(now: i64) -> i64 {
    ((now + 25_200_000).div_euclid(DAY) - (OPENING + 25_200_000).div_euclid(DAY) + 1).max(0)
}

fn local_time(text: &str) -> Option<i64> {
    chrono::NaiveDateTime::parse_from_str(text, "%Y-%m-%d %H:%M")
        .ok()
        .map(|t| t.and_utc().timestamp_millis() - 7 * 3_600_000)
}

pub(super) fn event_window(event: &Value, now: i64) -> Option<(i64, i64)> {
    if event["off"] == true {
        return None;
    }
    if let Some(rotate) = event.get("rotate") {
        let from = local_time(&format!("{} 00:00", rotate["from"].as_str()?))?
            + rotate["at"].as_i64().unwrap_or(0) * WEEK;
        let every = rotate["every"].as_i64()?.max(1) * WEEK;
        let start = from + ((now - from).div_euclid(every)).max(0) * every;
        let end = start + rotate["span"].as_i64().unwrap_or(1).max(1) * WEEK - 1;
        return (start <= now && now <= end).then_some((start, end));
    }
    if let Some(open) = event.get("open") {
        let day = (OPENING + 7 * 3_600_000).div_euclid(DAY) * DAY - 7 * 3_600_000;
        let from = day + (open["from"].as_i64()? - 1) * DAY;
        let at = open["at"].as_str().unwrap_or("22:00");
        let (h, m) = at.split_once(':')?;
        let end = day
            + (open["to"].as_i64()? - 1) * DAY
            + (h.parse::<i64>().ok()? * 60 + m.parse::<i64>().ok()?) * 60_000
            - 1;
        return (from <= now && now <= end).then_some((from, end));
    }
    if let Some(days) = event["weekly"].as_array() {
        let date = chrono::DateTime::from_timestamp_millis(now + 7 * 3_600_000)?;
        let weekday = date.weekday().num_days_from_sunday() as i64;
        let has = |offset: i64| {
            days.iter()
                .any(|d| d.as_i64() == Some((weekday + offset).rem_euclid(7)))
        };
        if !has(0) {
            return None;
        }
        let today = (now + 7 * 3_600_000).div_euclid(DAY) * DAY - 7 * 3_600_000;
        let (mut first, mut last) = (0, 0);
        // Seven-day events use one Monday-based week, not a sliding 15-day window.
        if days.len() == 7 {
            first = -(date.weekday().num_days_from_monday() as i64);
            last = first + 6;
        } else {
            while first > -6 && has(first - 1) {
                first -= 1;
            }
            while last < 6 && has(last + 1) {
                last += 1;
            }
        }
        let from = today + first * DAY;
        if let Some(cycle) = event.get("cycle") {
            let week = (from - local_time("2026-11-09 00:00")?).div_euclid(WEEK);
            let n = cycle["n"].as_i64()?.max(1);
            if week < 0
                || !cycle["at"]
                    .as_array()?
                    .iter()
                    .any(|a| a.as_i64() == Some(week % n))
            {
                return None;
            }
        }
        return Some((from, today + (last + 1) * DAY - 1));
    }
    let from = local_time(event["from"].as_str()?)?;
    let end = local_time(event["to"].as_str()?)? + 59_999;
    (from <= now && now <= end).then_some((from, end))
}

fn event<'a>(state: &'a AppState, id: &str) -> Result<&'a Value> {
    state.mechanics_raw["liveopsEvents"]
        .as_array()
        .and_then(|a| a.iter().find(|e| e["id"] == id))
        .ok_or_else(|| anyhow!("Không tìm thấy lịch sự kiện."))
}

pub(super) fn validate(entry: &Value) -> Result<bool> {
    for key in ["fund", "ltHour", "gv", "back"] {
        if let Some(v) = entry.get(key) {
            ensure!(v.is_boolean(), "Quyền lợi không hợp lệ.");
        }
    }
    for key in ["bt", "seg", "tier", "passLv"] {
        if let Some(v) = entry.get(key) {
            number(v)?;
        }
    }
    for key in ["offer", "event", "pass", "root", "npc"] {
        if let Some(v) = entry.get(key) {
            ensure!(
                v.as_str().is_some_and(|s| !s.is_empty()),
                "Điều kiện mua không hợp lệ."
            );
        }
    }
    if let Some(stock) = entry.get("stock") {
        ensure!(
            stock.as_object().is_some_and(|o| o.len() == 2)
                && matches!(stock["per"].as_str(), Some("day" | "week" | "ever"))
                && number(&stock["n"])? > 0,
            "Kho hàng không hợp lệ."
        );
    }
    if let Some(chest) = entry.get("chest") {
        ensure!(chest.is_object(), "Rương không hợp lệ.");
        if let Some(cap) = chest.get("cap") {
            ensure!(number(cap)? > 0, "Giới hạn rương không hợp lệ.");
        }
    }
    if entry["fund"] == true {
        ensure!(
            PUBLIC["funds"]
                .get(entry["id"].as_str().unwrap_or(""))
                .is_some(),
            "Quỹ không hợp lệ."
        );
    }
    Ok(entry["fund"] == true
        || entry["ltHour"] == true
        || entry["passLv"].as_i64().unwrap_or(0) > 0)
}

fn unlock(offer: &str) -> i64 {
    match offer {
        "pet" | "upPet" | "upBl" => 9,
        "sword" | "upSword" | "upOk" => 15,
        "upKm" => 18,
        "upMl" | "upBlu" => 54,
        "upDv" => 63,
        "upDvHi" | "upLk" | "upLp" => 72,
        "upTt" | "upTtHi" => 81,
        "upDq" => 90,
        _ => 0,
    }
}

pub(super) fn eligible(
    state: &AppState,
    ch: &Value,
    entry: &Value,
    qty: i64,
    now: i64,
) -> Result<()> {
    if let Some(id) = entry["event"].as_str() {
        ensure!(
            event_window(event(state, id)?, now).is_some(),
            "Sự kiện chưa mở hoặc đã kết thúc."
        );
    }
    if let Some(bt) = entry["bt"].as_i64() {
        ensure!(
            ch["realm"].as_i64().unwrap_or(0) >= bt,
            "Chưa đạt cảnh giới của lễ bao."
        );
    }
    if entry["gv"] == true {
        ensure!(
            ch["realm"].as_i64().unwrap_or(0) >= 3,
            "Gia Viên mở từ Nguyên Anh."
        );
    }
    if entry["back"] == true {
        ensure!(
            ch["welfare"]["back"]["at"]
                .as_i64()
                .is_some_and(|t| t <= now && now - t < 10 * DAY),
            "Lễ bao dành cho đợt hồi quy."
        );
    }
    if let Some(root) = entry["root"].as_str() {
        ensure!(
            ch["root"]["elements"]
                .as_array()
                .is_some_and(|a| a.iter().any(|v| v == root)),
            "Linh căn không phù hợp."
        );
    }
    if let Some(offer) = entry["offer"].as_str() {
        ensure!(
            character_level(ch) >= unlock(offer),
            "Chưa mở hệ thống của gói ưu đãi."
        );
        if let Some(tier) = entry["tier"].as_i64() {
            let segment = entry["seg"].as_i64().unwrap_or(1);
            for lower in catalog(state)?.iter().filter(|e| {
                e["offer"] == offer
                    && e["tier"].as_i64().is_some_and(|n| n < tier)
                    && e["seg"].as_i64().unwrap_or(1) == segment
            }) {
                ensure!(bought(ch, lower, now)? > 0, "Hãy mua tầng ưu đãi trước.");
            }
        }
    }
    if let Some(pass) = entry["pass"].as_str() {
        let ev = event(state, pass)?;
        let (round, _) = event_window(ev, now).ok_or_else(|| anyhow!("Mùa lệnh bài chưa mở."))?;
        let owned = &ch["welfare"]["ev"][pass];
        ensure!(
            owned["pass"] != true
                || (ev["weekly"].is_array() && owned["r"].as_i64() != Some(round)),
            "Đã có lệnh bài tôn quý mùa này."
        );
    }
    if entry.get("chest").is_some() {
        let id = entry["id"].as_str().unwrap();
        let dip = entry["event"].as_str().unwrap_or(id);
        let round = entry["event"]
            .as_str()
            .and_then(|s| event(state, s).ok())
            .and_then(|e| event_window(e, now))
            .map(|r| r.0)
            .unwrap_or(0);
        let saved = &ch["shop"]["chests"][id];
        let used = if saved["round"].as_i64() == Some(round) {
            saved["n"].as_i64().unwrap_or(0)
        } else {
            0
        };
        ensure!(
            used + qty <= entry["chest"]["cap"].as_i64().unwrap_or(SAFE),
            "Đã hết giới hạn rương trong dịp {dip}."
        );
    }
    // Public holding cap equals the remaining Dao Vuc breakthrough demand.
    if let Some(items) = entry["give"]["items"].as_array() {
        let incoming: i64 = items
            .iter()
            .filter(|i| i["id"] == "daoVucChau")
            .map(|i| i["qty"].as_i64().unwrap_or(0) * qty)
            .sum();
        if incoming > 0 {
            let held: i64 = [&ch["inventory"], &ch["bank"]["items"]]
                .into_iter()
                .filter_map(|v| v.as_array())
                .flatten()
                .filter(|i| i["id"] == "daoVucChau")
                .map(|i| i["qty"].as_i64().unwrap_or(1).max(0))
                .sum();
            let br = ch["dv"]["br"].as_u64().unwrap_or(0).min(4) as usize;
            let cap = [1, 2, 3, 4][br..].iter().sum::<i64>();
            ensure!(
                held + incoming <= cap,
                "Đã đủ Đạo Vực Châu cho các bậc còn lại."
            );
        }
    }
    Ok(())
}

fn object(value: &mut Value) -> Result<()> {
    if value.is_null() {
        *value = json!({});
    }
    ensure!(value.is_object(), "Dữ liệu quyền lợi không hợp lệ.");
    Ok(())
}

fn add_chest_event_progress(
    ch: &mut Value,
    event: &Value,
    round: i64,
    cost: i64,
    now: i64,
) -> Result<()> {
    let id = event["id"]
        .as_str()
        .ok_or_else(|| anyhow!("Mã sự kiện không hợp lệ."))?;
    object(&mut ch["welfare"])?;
    object(&mut ch["welfare"]["ev"])?;
    let saved = &mut ch["welfare"]["ev"][id];
    object(saved)?;
    if (event["weekly"].is_array() || event["rotate"].is_object())
        && saved["r"].as_i64() != Some(round)
    {
        *saved = json!({"r":round,"n":0,"got":0});
    }
    let progress = saved.get("n").map(number).transpose()?.unwrap_or(0);
    saved["n"] = json!(progress
        .checked_add(cost)
        .filter(|n| *n <= SAFE)
        .ok_or_else(|| anyhow!("Điểm sự kiện đã đầy."))?);
    saved["at"] = json!(now);
    Ok(())
}

fn chest_progress(
    state: &AppState,
    ch: &mut Value,
    task: &Value,
    cost: i64,
    now: i64,
) -> Result<()> {
    let Some(window) = event_window(task, now) else {
        return Ok(());
    };
    // A chest belongs to one occasion. Never credit a different overlapping
    // Vạn Bảo task/board if the catalog is misconfigured.
    if task["kind"] != "task" || task["count"] != "evChest" {
        return Ok(());
    }
    add_chest_event_progress(ch, task, window.0, cost, now)?;
    let board_id = format!("{}Top", task["id"].as_str().unwrap_or(""));
    if let Ok(board) = event(state, &board_id) {
        if board["kind"] == "rank"
            && board["count"] == "evChest"
            && event_window(board, now) == Some(window)
        {
            add_chest_event_progress(ch, board, window.0, cost, now)?;
        }
    }
    for board in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|board| board["kind"] == "rank" && board["count"] == "festSpend")
    {
        if let Some((round, _)) = event_window(board, now) {
            add_chest_event_progress(ch, board, round, cost, now)?;
        }
    }
    Ok(())
}

pub(super) fn grant(
    state: &AppState,
    ch: &mut Value,
    entry: &Value,
    qty: i64,
    cost: i64,
    pay: &str,
    now: i64,
) -> Result<()> {
    if entry["ltHour"] == true {
        let gain = (entry["price"].as_i64().unwrap_or(0) as f64 / 100.
            * hourly_linh_thach(character_level(ch))
            / 100.)
            .round() as i64
            * 100;
        ch["linhThach"] = json!(number(&ch["linhThach"])?
            .checked_add(
                gain.checked_mul(qty)
                    .ok_or_else(|| anyhow!("Phần thưởng quá lớn."))?
            )
            .filter(|n| *n <= SAFE)
            .ok_or_else(|| anyhow!("Linh thạch đã đầy."))?);
    }
    if entry["fund"] == true {
        let id = entry["id"].as_str().unwrap();
        object(&mut ch["welfare"])?;
        if id == "quyTruongThanh" {
            ch["welfare"]["fund"] = json!(true);
        } else {
            object(&mut ch["welfare"]["funds"])?;
            ch["welfare"]["funds"][id] = json!(0);
        }
    }
    let pass_id = entry["pass"].as_str().or_else(|| {
        (entry["passLv"].as_i64().unwrap_or(0) > 0)
            .then(|| {
                state.mechanics_raw["liveopsEvents"]
                    .as_array()?
                    .iter()
                    .find(|ev| ev["premium"].is_array() && event_window(ev, now).is_some())?["id"]
                    .as_str()
            })
            .flatten()
    });
    if entry["passLv"].as_i64().unwrap_or(0) > 0 {
        ensure!(pass_id.is_some(), "Không có mùa lệnh bài đang mở.");
    }
    if let Some(id) = pass_id {
        let ev = event(state, id)?;
        let round = event_window(ev, now)
            .ok_or_else(|| anyhow!("Lệnh bài chưa mở."))?
            .0;
        object(&mut ch["welfare"])?;
        object(&mut ch["welfare"]["ev"])?;
        let saved = &mut ch["welfare"]["ev"][id];
        object(saved)?;
        if ev["weekly"].is_array() && saved["r"].as_i64() != Some(round) {
            *saved = json!({"r":round,"n":0,"got":0});
        }
        if entry["pass"].is_string() {
            saved["pass"] = json!(true);
        }
        let levels = entry["passLv"].as_i64().unwrap_or(0) * qty;
        if levels > 0 {
            let tiers = ev["tiers"]
                .as_array()
                .ok_or_else(|| anyhow!("Không có mốc lệnh bài."))?;
            let current = saved["n"].as_i64().unwrap_or(0);
            let index = tiers
                .iter()
                .take_while(|t| t["need"].as_i64().unwrap_or(0) <= current)
                .count();
            ensure!(index < tiers.len(), "Lệnh bài đã đạt mốc cuối.");
            let target = tiers[(index + levels as usize)
                .saturating_sub(1)
                .min(tiers.len() - 1)]["need"]
                .as_i64()
                .unwrap_or(current);
            saved["n"] = json!(target);
            saved["at"] = json!(now);
        }
    }
    if entry.get("chest").is_some() {
        let id = entry["id"].as_str().unwrap();
        let ev = entry["event"].as_str().and_then(|id| event(state, id).ok());
        let round = ev
            .and_then(|e| event_window(e, now))
            .map(|r| r.0)
            .unwrap_or(0);
        object(&mut ch["shop"]["chests"])?;
        let saved = &mut ch["shop"]["chests"][id];
        let used = if saved["round"].as_i64() == Some(round) {
            saved["n"].as_i64().unwrap_or(0)
        } else {
            0
        };
        *saved = json!({"round":round,"n":used+qty});
        // Only ordinary Tiên Ngọc buys award Vạn Bảo/Lễ Hội points.
        // The caller commits this alongside the debit and replay receipt.
        if pay == "ngoc" && cost > 0 {
            if let Some(ev) = ev {
                chest_progress(state, ch, ev, cost, now)?;
            }
        }
    }
    Ok(())
}
