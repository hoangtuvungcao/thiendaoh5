//! Persistent welfare/activity milestone claims derived from the archived
//! public liveops client data. External payment accounting remains authoritative
//! in the wallet; claim requests never supply their own progress or reward.
use super::inventory_smith::{character_level, insert_owned_item};
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use chrono::{Datelike, Utc};
use rand::Rng;
use serde_json::{json, Value};
use std::sync::{Arc, LazyLock};
use tokio::sync::mpsc;

#[path = "liveops_event_pool.rs"]
mod event_pool;
#[path = "liveops_firsts.rs"]
mod firsts;
#[path = "liveops_ranks.rs"]
mod ranks;

pub(crate) fn record_market_sale(state: &AppState, ch: &mut Value, amount: i64, now: i64) {
    ranks::record_market_sale(state, ch, amount, now);
}

/// Reuse the repository's rollback snapshot instead of cloning every
/// character's nested progression state for each persisted mutation.
pub(crate) struct MutationBaseline<'a> {
    committed: &'a PersistentDb,
    // Expired pools update claim bits before the user action. The previous
    // implementation took its snapshot after this sweep, so preserve just
    // these exceptional event baselines when a sweep actually changes them.
    swept_events: std::collections::HashMap<u64, Value>,
}

pub(crate) fn before_mutation<'a>(
    state: &AppState,
    committed: &'a PersistentDb,
    db: &mut PersistentDb,
    now: i64,
) -> Result<MutationBaseline<'a>> {
    let swept = event_pool::sweep_expired(state, db, now)?;
    ranks::before_mutation(state, db, now)?;
    let swept_events = if swept {
        db.characters
            .iter()
            .filter(|(aid, ch)| {
                committed
                    .characters
                    .get(aid)
                    .is_some_and(|previous| previous["welfare"]["ev"] != ch["welfare"]["ev"])
            })
            .map(|(aid, ch)| (*aid, ch["welfare"]["ev"].clone()))
            .collect()
    } else {
        std::collections::HashMap::new()
    };
    Ok(MutationBaseline {
        committed,
        swept_events,
    })
}

pub(crate) fn after_mutation(
    state: &AppState,
    before: &MutationBaseline<'_>,
    db: &mut PersistentDb,
    now: i64,
) -> Result<()> {
    firsts::capture(state, before.committed, db, now)?;
    ranks::after_mutation(state, before, db, now)
}

static PUBLIC: LazyLock<Value> =
    LazyLock::new(|| crate::catalog::document("liveops_public_data").clone());
static SHOP: LazyLock<Value> =
    LazyLock::new(|| crate::catalog::document("shop_public_data").clone());
// Public maps-2evbA_8U.js pd/md and liveops.js wi/Ei/Di.
static WHEEL: LazyLock<Value> = LazyLock::new(|| {
    json!([
        {"reward":{"khoa":10},"w":20},
        {"reward":{"items":[{"id":"cuongHoaThach","qty":20}]},"w":18},
        {"reward":{"items":[{"id":"taiTaoTinh","qty":20}]},"w":16},
        {"reward":{"items":[{"id":"kinhVan","qty":3}]},"w":12},
        {"reward":{"items":[{"id":"tuLinhDan","qty":1}]},"w":10},
        {"reward":{"items":[{"id":"thanHoaTinh","qty":3}]},"w":8},
        {"reward":{"items":[{"id":"hoPhuThach","qty":2}]},"w":7},
        {"reward":{"items":[{"id":"hongMongTinh","qty":1}]},"w":5},
        {"reward":{"items":[{"id":"hopThienKhi","qty":1}]},"w":3,"big":true},
        {"reward":{"items":[{"id":"hopBoTrang","qty":1}]},"w":1,"big":true}
    ])
});

fn day(now: i64) -> String {
    chrono::DateTime::from_timestamp_millis(now + 25_200_000)
        .unwrap_or_else(|| Utc::now())
        .format("%Y-%m-%d")
        .to_string()
}

fn month(now: i64) -> String {
    day(now)[..7].to_string()
}

fn week(now: i64) -> String {
    let shifted =
        chrono::DateTime::from_timestamp_millis(now + 25_200_000).unwrap_or_else(|| Utc::now());
    day(now - i64::from(shifted.weekday().num_days_from_monday()) * 86_400_000)
}

fn index(data: &Value) -> Result<usize> {
    data["i"]
        .as_u64()
        .filter(|n| *n <= 1000)
        .map(|n| n as usize)
        .ok_or_else(|| anyhow!("Mốc nhận thưởng không hợp lệ."))
}

fn mask(value: &Value, i: usize) -> bool {
    value.as_i64().unwrap_or(0) & (1_i64 << i) != 0
}

fn set_mask(value: &mut Value, i: usize) {
    let bits = value.as_i64().unwrap_or(0) | (1_i64 << i);
    *value = json!(bits);
}

fn object(value: &mut Value) {
    if !value.is_object() {
        *value = json!({});
    }
}

fn number(value: &Value) -> i64 {
    value.as_i64().unwrap_or(0).max(0)
}

fn event_round<'a>(ch: &'a mut Value, event: &Value, round: i64) -> &'a mut Value {
    object(&mut ch["welfare"]);
    object(&mut ch["welfare"]["ev"]);
    let entry = &mut ch["welfare"]["ev"][event["id"].as_str().unwrap_or("")];
    object(entry);
    if (event["weekly"].is_array() || event["rotate"].is_object())
        && entry["r"].as_i64() != Some(round)
    {
        let old = (event["rotate"].is_object()
            && entry["r"].is_number()
            && (number(&entry["n"]) > 0 || entry["pass"] == true))
            .then(|| {
                let mut old =
                    json!({"r":entry["r"],"n":number(&entry["n"]),"got":number(&entry["got"])});
                if entry["pass"] == true {
                    old["pass"] = json!(true);
                    old["pg"] = json!(number(&entry["pg"]));
                }
                old
            });
        *entry = json!({"r":round,"n":0,"got":0});
        if let Some(old) = old {
            entry["old"] = old;
        }
    }
    entry
}

/// Public liveops.js fi/_i: progress is recorded by successful server actions.
/// Completing a daily task grants its points once and twice as much Chân Nguyên.
pub(crate) fn record_progress(state: &AppState, ch: &mut Value, key: &str, amount: i64, now: i64) {
    if amount <= 0 {
        return;
    }
    super::ui_actions::record_festival_progress(state, ch, key, amount, now);
    super::quest_progress::record_activity(state, ch, key, amount);
    record_event_progress(state, ch, key, amount, now);
    let Some(task) = state.mechanics_raw["dailyTasks"].get(key) else {
        return;
    };
    let Some(task_key) = task["key"].as_str() else {
        return;
    };
    let need = number(&task["need"]);
    if need == 0 {
        return;
    }
    object(&mut ch["welfare"]);
    let today = day(now);
    if ch["welfare"]["act"]["day"] != today {
        ch["welfare"]["act"] = json!({"day":today,"n":{},"got":0});
    }
    object(&mut ch["welfare"]["act"]["n"]);
    let before = number(&ch["welfare"]["act"]["n"][task_key]);
    if before >= need {
        return;
    }
    let next = before.saturating_add(amount).min(need);
    ch["welfare"]["act"]["n"][task_key] = json!(next);
    if next == need {
        let points = number(&task["points"]);
        record_event_progress(state, ch, "points", points, now);
        object(&mut ch["tuLuyen"]);
        ch["tuLuyen"]["cn"] =
            json!(number(&ch["tuLuyen"]["cn"]).saturating_add(points.saturating_mul(2)));
        if ch["welfare"]["back"]["long"] == true
            && ch["welfare"]["back"]["at"]
                .as_i64()
                .is_some_and(|at| now >= at && now - at < 864_000_000)
        {
            ch["welfare"]["back"]["pts"] =
                json!(number(&ch["welfare"]["back"]["pts"]).saturating_add(points));
        }
    }
}

fn event_progress_cap(event: &Value, now: i64, round: i64) -> i64 {
    const UNPACED: &[&str] = &[
        "points",
        "spend",
        "festSpend",
        "evChest",
        "boiLinh",
        "onKiem",
        "boiLuan",
        "thuDraw",
        "kdDraw",
        "cosStar",
        "lkTuy",
        "ttTuy",
    ];
    let top = event["tiers"]
        .as_array()
        .and_then(|rows| rows.last())
        .map(|row| number(&row["need"]))
        .unwrap_or(0);
    if event["kind"] != "task"
        || top == 0
        || event["premium"].as_array().is_some_and(|v| !v.is_empty())
        || event["id"] == "vanThuThanThu"
        || UNPACED.contains(&event["count"].as_str().unwrap_or(""))
        || event["from"]
            .as_str()
            .is_some_and(|s| s < "2026-11-03 00:00")
    {
        return i64::MAX;
    }
    let local_date = |time: i64| (time + 25_200_000).div_euclid(86_400_000);
    let span = if event["rotate"].is_object() {
        number(&event["rotate"]["span"]).max(1) * 7
    } else if let Some(days) = event["weekly"].as_array() {
        days.len() as i64
    } else if event["open"].is_object() {
        number(&event["open"]["to"]) - number(&event["open"]["from"]) + 1
    } else {
        super::shop::event_window(event, now)
            .map(|(start, end)| ((end - start) as f64 / 86_400_000.).round() as i64)
            .unwrap_or(1)
    }
    .max(1);
    let elapsed = (local_date(now) - local_date(round) + 1).max(1);
    top.min(((top as f64 * elapsed as f64 / (0.8 * span as f64)).floor() as i64).max(1))
}

const GUILD_TASKS: [(&str, i64, i64); 11] = [
    ("kill", 80, 0),
    ("boss", 1, 0),
    ("daily", 2, 0),
    ("enhance", 3, 0),
    ("craft", 1, 0),
    ("market", 1, 0),
    ("tide", 1, 0),
    ("treasure", 2, 0),
    ("vault", 1, 15),
    ("arena", 2, 9),
    ("war", 1, 9),
];

pub(crate) fn guild_task_need(key: &str) -> i64 {
    GUILD_TASKS
        .iter()
        .find(|row| row.0 == key)
        .map_or(1, |row| row.1)
}

/// Public tongVan.js Zr/$r: three daily tasks selected by name/date FNV seed.
pub(crate) fn guild_task(ch: &Value, today: &str) -> Value {
    if ch["guildTask"]["day"] == today
        && ch["guildTask"]["keys"]
            .as_array()
            .is_some_and(|keys| keys.len() == 3)
        && ch["guildTask"]["n"]
            .as_array()
            .is_some_and(|counts| counts.len() == 3)
    {
        return ch["guildTask"].clone();
    }
    let mut available: Vec<_> = GUILD_TASKS
        .iter()
        .filter(|row| character_level(ch) >= row.2)
        .map(|row| row.0)
        .collect();
    let mut seed = 2_166_136_261_u32;
    for c in format!("{}|{}", ch["name"].as_str().unwrap_or(""), today).chars() {
        let mut utf16 = [0; 2];
        let code = c.encode_utf16(&mut utf16)[0];
        seed = (seed ^ u32::from(code)).wrapping_mul(16_777_619);
    }
    let mut selected = Vec::new();
    while selected.len() < 3 && !available.is_empty() {
        seed = (seed ^ (seed >> 13)).wrapping_mul(2_654_435_761);
        selected.push(available.remove(seed as usize % available.len()));
    }
    json!({"day":today,"keys":selected,"n":[0,0,0],"got":0})
}

fn record_guild_progress(ch: &mut Value, key: &str, amount: i64, now: i64) {
    let mut task = guild_task(ch, &day(now));
    let Some(i) = task["keys"]
        .as_array()
        .and_then(|keys| keys.iter().position(|v| v == key))
    else {
        return;
    };
    let need = guild_task_need(key);
    let before = number(&task["n"][i]);
    if before < need {
        task["n"][i] = json!(before.saturating_add(amount).min(need));
        ch["guildTask"] = task;
    }
}

fn record_event_progress(state: &AppState, ch: &mut Value, key: &str, amount: i64, now: i64) {
    record_guild_progress(ch, key, amount, now);
    let mut divine_owed = 0_i64;
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
    {
        if !matches!(event["kind"].as_str(), Some("task" | "rank")) {
            continue;
        }
        let challenges = event["challenges"].as_array();
        let direct = event["count"] == key;
        if !direct && !challenges.is_some_and(|rows| rows.iter().any(|row| row["key"] == key)) {
            continue;
        }
        let Some((round, _)) = super::shop::event_window(event, now) else {
            continue;
        };
        let entry = event_round(ch, event, round);
        if direct {
            let added =
                if key == "points" && event["premium"].as_array().is_some_and(|v| !v.is_empty()) {
                    amount.saturating_mul(4) / 5
                } else {
                    amount
                };
            let cap = event_progress_cap(event, now, round);
            let before = number(&entry["n"]);
            entry["n"] = json!(before.saturating_add(added.min(cap.saturating_sub(before).max(0))));
        }
        if let Some(challenges) = challenges {
            if !entry["ch"].is_array() {
                entry["ch"] = json!(vec![0; challenges.len()]);
            }
            entry["ch"]
                .as_array_mut()
                .unwrap()
                .resize(challenges.len(), json!(0));
            for (i, challenge) in challenges
                .iter()
                .enumerate()
                .filter(|(_, row)| row["key"] == key)
            {
                let need = number(&challenge["need"]);
                let before = number(&entry["ch"][i]);
                let next = before.saturating_add(amount).min(need);
                entry["ch"][i] = json!(next);
                if before < need && next >= need {
                    let top = event["tiers"]
                        .as_array()
                        .and_then(|v| v.last())
                        .map(|v| number(&v["need"]))
                        .unwrap_or(i64::MAX);
                    entry["n"] = json!(number(&entry["n"])
                        .saturating_add(number(&challenge["pts"]))
                        .min(top));
                }
            }
        }
        if event["id"] == "vanThuThanThu" {
            for (i, tier) in event["tiers"]
                .as_array()
                .into_iter()
                .flatten()
                .enumerate()
                .take(63)
            {
                if number(&entry["n"]) >= number(&tier["need"]) && !mask(&entry["got"], i) {
                    divine_owed = divine_owed.saturating_add(
                        tier["reward"]["items"]
                            .as_array()
                            .into_iter()
                            .flatten()
                            .filter(|item| item["id"] == "thanThuTanTrang")
                            .map(|item| number(&item["qty"]))
                            .sum::<i64>(),
                    );
                    set_mask(&mut entry["got"], i);
                }
            }
        }
        entry["at"] = json!(now);
    }
    if divine_owed > 0 {
        object(&mut ch["pets"]);
        if !ch["pets"]["list"].is_array() {
            ch["pets"]["list"] = json!([]);
        }
        ch["pets"]["divineOwed"] =
            json!(number(&ch["pets"]["divineOwed"]).saturating_add(divine_owed));
    }
    settle_divine_owed(state, ch);
}

fn settle_divine_owed(state: &AppState, ch: &mut Value) {
    let owed = number(&ch["pets"]["divineOwed"]);
    if owed == 0 || state.items_catalog.get("thanThuTanTrang").is_none() {
        return;
    }
    let item = json!({"id":"thanThuTanTrang","qty":owed});
    // The public event promises automatic pages, with a full bag sent to Kho tạm.
    if insert_owned_item(state, ch, item.clone()).is_err() {
        if !ch["overflow"].is_array() {
            ch["overflow"] = json!([]);
        }
        let overflow = ch["overflow"].as_array_mut().unwrap();
        if let Some(slot) = overflow
            .iter_mut()
            .find(|slot| slot["id"] == "thanThuTanTrang")
        {
            slot["qty"] = json!(number(&slot["qty"]).saturating_add(owed));
        } else {
            overflow.push(item);
        }
    }
    ch["pets"]["divineOwed"] = json!(0);
}

pub(crate) fn record_online_minutes(state: &AppState, ch: &mut Value, minutes: i64, now: i64) {
    if minutes <= 0 {
        return;
    }
    object(&mut ch["welfare"]);
    let today = day(now);
    if ch["welfare"]["online"]["day"] != today {
        ch["welfare"]["online"] = json!({"day":today,"min":0,"got":0});
    }
    ch["welfare"]["online"]["min"] =
        json!(number(&ch["welfare"]["online"]["min"]).saturating_add(minutes));
    record_progress(state, ch, "online", minutes, now);
}

pub(crate) fn record_login(state: &AppState, ch: &mut Value, now: i64) {
    sweep_missed_rewards(state, ch, now);
    settle_divine_owed(state, ch);
    record_return_login(ch, now);
    record_daily_login(ch, now);
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|e| e["kind"] == "login")
    {
        let Some((round, _)) = super::shop::event_window(event, now) else {
            continue;
        };
        let entry = event_round(ch, event, round);
        let today = day(now);
        let max = event["tiers"].as_array().map_or(0, Vec::len) as i64;
        if entry["last"] != today && number(&entry["n"]) < max {
            entry["n"] = json!(number(&entry["n"]) + 1);
            entry["last"] = json!(today);
        }
    }
}

fn return_active(ch: &Value, now: i64) -> bool {
    ch["welfare"]["back"]["at"]
        .as_i64()
        .is_some_and(|at| now >= at && now - at < 864_000_000)
}

fn record_return_login(ch: &mut Value, now: i64) {
    object(&mut ch["welfare"]);
    let welfare = &ch["welfare"];
    let last = [
        &welfare["online"]["day"],
        &welfare["act"]["day"],
        &welfare["sign"]["last"],
        &welfare["login"]["last"],
        &welfare["back"]["last"],
    ]
    .into_iter()
    .filter_map(|v| v.as_str())
    .max()
    .unwrap_or("");
    let today = day(now);
    let away = chrono::NaiveDate::parse_from_str(last, "%Y-%m-%d")
        .ok()
        .zip(chrono::NaiveDate::parse_from_str(&today, "%Y-%m-%d").ok())
        .map_or(0, |(last, today)| (today - last).num_days());
    if away >= 7
        && character_level(ch) >= 20
        && !welfare["back"]["at"]
            .as_i64()
            .is_some_and(|at| now - at < 5_184_000_000)
    {
        let back = &welfare["back"];
        let mut owed = number(&back["owe"]);
        if back["long"] == true {
            for (i, need) in PUBLIC["backCatchNeeds"]
                .as_array()
                .into_iter()
                .flatten()
                .enumerate()
            {
                if number(&back["pts"]) >= number(need) && !mask(&back["cg"], i) {
                    owed |= 1_i64 << i;
                }
            }
        }
        ch["welfare"]["back"] = json!({"at":now,"away":away,"n":0,"last":"","got":0});
        if away >= 14 {
            ch["welfare"]["back"]["long"] = json!(true);
            ch["welfare"]["back"]["pts"] = json!(0);
            ch["welfare"]["back"]["cg"] = json!(0);
        }
        if owed > 0 {
            ch["welfare"]["back"]["owe"] = json!(owed);
        }
    }
    if return_active(ch, now) {
        let back = &mut ch["welfare"]["back"];
        if back["last"] != today
            && number(&back["n"]) < PUBLIC["back"].as_array().map_or(0, Vec::len) as i64
        {
            back["n"] = json!(number(&back["n"]) + 1);
            back["last"] = json!(today);
        }
    }
}

/// Payment receipts and gameplay costs call these inside their own transaction.
pub(crate) fn record_payment(state: &AppState, ch: &mut Value, amount: i64, now: i64) {
    if amount <= 0 {
        return;
    }
    object(&mut ch["wallet"]);
    object(&mut ch["wallet"]["events"]);
    let key = format!("pay:{}", day(now));
    ch["wallet"]["events"][&key] =
        json!(number(&ch["wallet"]["events"][&key]).saturating_add(amount));
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|e| e["kind"] == "topup" && super::shop::event_window(e, now).is_some())
    {
        let id = event["id"].as_str().unwrap_or("");
        ch["wallet"]["events"][id] =
            json!(number(&ch["wallet"]["events"][id]).saturating_add(amount));
    }
}

pub(crate) fn record_spend(state: &AppState, ch: &mut Value, amount: i64, now: i64) {
    if amount <= 0 {
        return;
    }
    object(&mut ch["wallet"]);
    object(&mut ch["wallet"]["events"]);
    let key = format!("spend:{}", week(now));
    ch["wallet"]["events"][&key] =
        json!(number(&ch["wallet"]["events"][&key]).saturating_add(amount));
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|e| e["kind"] == "spend" && super::shop::event_window(e, now).is_some())
    {
        let id = event["id"].as_str().unwrap_or("");
        ch["wallet"]["events"][id] =
            json!(number(&ch["wallet"]["events"][id]).saturating_add(amount));
    }
    record_progress(state, ch, "spend", amount, now);
}

fn daily_points(state: &AppState, ch: &Value, now: i64) -> i64 {
    if ch["welfare"]["act"]["day"].as_str() != Some(&day(now)) {
        return 0;
    }
    state.mechanics_raw["dailyTasks"]
        .as_object()
        .into_iter()
        .flat_map(|tasks| tasks.values())
        .filter(|task| {
            let key = task["key"].as_str().unwrap_or("");
            number(&ch["welfare"]["act"]["n"][key]) >= number(&task["need"])
        })
        .map(|task| number(&task["points"]))
        .sum()
}

/// Record the server-observed daily login before sending the character snapshot.
/// The client increments this on session start; keeping the transition here
/// makes its seven-day reward count durable and non-forgeable.
pub(crate) fn record_daily_login(ch: &mut Value, now: i64) -> bool {
    let today = day(now);
    object(&mut ch["welfare"]);
    object(&mut ch["welfare"]["login"]);
    let login = &mut ch["welfare"]["login"];
    if login["last"].as_str() == Some(today.as_str())
        || number(&login["n"]) >= PUBLIC["login7"].as_array().map(Vec::len).unwrap_or(0) as i64
    {
        return false;
    }
    login["n"] = json!(number(&login["n"]).saturating_add(1));
    login["last"] = json!(today);
    true
}

fn claim_window(event: &Value, now: i64) -> Option<(i64, i64)> {
    let mut visible = event.clone();
    visible.as_object_mut()?.remove("off");
    super::shop::event_window(&visible, now).or_else(|| {
        let previous = now.checked_sub(86_400_000)?;
        let (start, end) = super::shop::event_window(&visible, previous)?;
        (now >= start && now <= end.saturating_add(86_400_000)).then_some((start, end))
    })
}

fn event_entry<'a>(state: &'a AppState, id: &str) -> Option<&'a Value> {
    state.mechanics_raw["liveopsEvents"]
        .as_array()?
        .iter()
        .find(|event| event["id"].as_str() == Some(id))
}

fn event_progress(ch: &Value, wallet: &Value, event: &Value) -> i64 {
    let id = event["id"].as_str().unwrap_or("");
    match event["kind"].as_str().unwrap_or("") {
        "task" | "login" | "rank" => number(&ch["welfare"]["ev"][id]["n"]),
        "topup" | "spend" => number(&wallet["events"][id]),
        _ => number(&wallet["events"][id]),
    }
}

pub(crate) fn ranking_metric(ch: &Value, metric: &str) -> i64 {
    metric_value(ch, metric)
}

pub(crate) fn ranking_cosmetic_score(state: &AppState, ch: &Value) -> i64 {
    ranks::cosmetic_score(state, ch)
}

fn metric_value(ch: &Value, metric: &str) -> i64 {
    match metric {
        "level" => character_level(ch),
        "pet" => ch["pets"]["list"]
            .as_array()
            .into_iter()
            .flatten()
            .map(|pet| {
                let skills = pet["skills"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .filter_map(Value::as_str)
                    .filter(|id| {
                        crate::catalog::document("tkl_companion_public")["skills"][*id].is_object()
                    })
                    .map(|id| pet["skillLv"][id].as_i64().unwrap_or(1).clamp(1, 3))
                    .sum::<i64>();
                (number(&pet["lv"]) as f64
                    * (4. + 2. * number(&pet["apt"]) as f64)
                    * (1. + 0.12 * number(&pet["star"]).min(5) as f64)
                    * if pet["evo"] == true { 1.08 } else { 1. }
                    + 60. * skills as f64)
                    .round() as i64
            })
            .max()
            .unwrap_or(0),
        "sword" => number(&ch["sword"]["lv"]),
        "km" => ch["tuLuyen"]["km"]
            .as_object()
            .map(|v| v.values().map(number).sum())
            .unwrap_or(0),
        "lt" => number(&ch["tuLuyen"]["lt"]["s"]),
        "nt" => number(&ch["tuLuyen"]["nt"]["lv"]),
        "dv" | "dvHi" => number(&ch["dv"]["lv"]),
        "dqVi" => number(&ch["dq"]["vi"]),
        "lk" => number(&ch["lk"]["n"]),
        "lkt" => number(&ch["lk"]["tl"]),
        "ttSao" => ["thanhLong", "huyenVu", "bachHo", "chuTuoc"]
            .iter()
            .map(|key| number(&ch["tt"]["n"][*key]))
            .sum(),
        "ttLuc" => number(&ch["tt"]["luc"]),
        "ml" => number(&ch["ml"]["lv"]),
        _ => 0,
    }
}

fn purchased_fund(ch: &Value, id: &str) -> bool {
    if id == "quyTruongThanh" {
        ch["welfare"]["fund"].as_bool().unwrap_or(false)
    } else {
        ch["welfare"]["funds"].get(id).is_some()
    }
}

fn set_claim(ch: &mut Value, data: &Value, now: i64) -> Result<Value> {
    let k = data["k"].as_str().unwrap_or("");
    let i = if k == "sign" { 0 } else { index(data)? };
    let d = day(now);
    let level = character_level(ch);
    let root = ch["root"]["elements"][0]
        .as_str()
        .unwrap_or("kim")
        .to_owned();
    object(&mut ch["welfare"]);
    if k == "login7" {
        record_daily_login(ch, now);
    }
    let welfare = &mut ch["welfare"];
    match k {
        "sign" => {
            let mut sign = if welfare["sign"]["month"].as_str() == Some(&month(now)) {
                welfare["sign"].clone()
            } else {
                json!({"month":month(now),"n":0,"last":"","box":0})
            };
            ensure!(
                sign["last"].as_str() != Some(&d),
                "Hôm nay đã điểm danh rồi."
            );
            let n = number(&sign["n"]);
            sign["n"] = json!(n.saturating_add(1));
            sign["last"] = json!(d);
            welfare["sign"] = sign;
            let rewards = PUBLIC["sign"]
                .as_array()
                .filter(|rows| !rows.is_empty())
                .ok_or_else(|| anyhow!("Chưa có bảng điểm danh."))?;
            Ok(rewards[(n as usize).min(rewards.len() - 1)].clone())
        }
        "signBox" => {
            let row = PUBLIC["signBoxes"]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc điểm danh không hợp lệ."))?;
            let mut sign = welfare["sign"].clone();
            ensure!(
                sign["month"].as_str() == Some(&month(now))
                    && number(&sign["n"]) >= number(&row["need"]),
                "Chưa đủ ngày điểm danh."
            );
            ensure!(!mask(&sign["box"], i), "Phần thưởng đã nhận rồi.");
            set_mask(&mut sign["box"], i);
            welfare["sign"] = sign;
            Ok(row["reward"].clone())
        }
        "login7" => {
            let row = PUBLIC["login7"]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc đăng nhập không hợp lệ."))?;
            ensure!(
                number(&welfare["login"]["n"]) > i as i64,
                "Chưa đủ số ngày đăng nhập."
            );
            ensure!(
                !mask(&welfare["login"]["got"], i),
                "Phần thưởng đã nhận rồi."
            );
            set_mask(&mut welfare["login"]["got"], i);
            Ok(row.clone())
        }
        "online" => {
            let row = PUBLIC["online"]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc trực tuyến không hợp lệ."))?;
            let mut online = if welfare["online"]["day"].as_str() == Some(&d) {
                welfare["online"].clone()
            } else {
                json!({"day":d,"min":0,"got":0})
            };
            ensure!(
                number(&online["min"]) >= number(&row["min"]),
                "Chưa đủ thời gian trực tuyến."
            );
            ensure!(!mask(&online["got"], i), "Phần thưởng đã nhận rồi.");
            set_mask(&mut online["got"], i);
            welfare["online"] = online;
            Ok(row["reward"].clone())
        }
        "level" => {
            let row = PUBLIC["levels"]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc cảnh giới không hợp lệ."))?;
            ensure!(
                level >= number(&row["need"]),
                "Cảnh giới chưa đạt mốc nhận thưởng."
            );
            ensure!(!mask(&welfare["level"], i), "Phần thưởng đã nhận rồi.");
            set_mask(&mut welfare["level"], i);
            let mut reward = row["reward"].clone();
            if i == 2 {
                let items = reward["items"].as_array_mut().unwrap();
                items.push(json!({"id":format!("tinhPhach_{root}"),"qty":16}));
            }
            Ok(reward)
        }
        _ => bail_claim("Loại nhận thưởng này chưa được hỗ trợ."),
    }
}

fn bail_claim<T>(message: &str) -> Result<T> {
    Err(anyhow!("{message}"))
}

#[cfg(test)]
fn set_event_claim(
    state: &AppState,
    ch: &mut Value,
    wallet: &Value,
    data: &Value,
    now: i64,
) -> Result<Value> {
    set_event_claim_with_pool(state, ch, wallet, data, now, None)
}

fn set_event_claim_with_pool(
    state: &AppState,
    ch: &mut Value,
    wallet: &Value,
    data: &Value,
    now: i64,
    pool: Option<&Value>,
) -> Result<Value> {
    let id = data["ev"]
        .as_str()
        .filter(|v| !v.is_empty())
        .ok_or_else(|| anyhow!("Sự kiện không hợp lệ."))?;
    let event = event_entry(state, id)
        .ok_or_else(|| anyhow!("Không tìm thấy sự kiện."))?
        .clone();
    ensure!(
        event["kind"] != "rank"
            || event["count"]
                .as_str()
                .is_some_and(|count| !count.is_empty()),
        "Bảng xếp hạng này không có mốc tiến độ cá nhân."
    );
    let (round, _) =
        claim_window(&event, now).ok_or_else(|| anyhow!("Sự kiện chưa mở hoặc đã kết thúc."))?;
    let i = index(data)?;
    ensure!(i < 63, "Mốc sự kiện không hợp lệ.");
    if event["weekly"].as_array().is_some_and(|days| {
        days.len() < 7 || matches!(event["kind"].as_str(), Some("task" | "login" | "rank"))
    }) || event["rotate"].is_object()
    {
        ensure!(
            ch["welfare"]["ev"][id]["r"].as_i64() == Some(round),
            "Chưa có tiến độ trong mùa sự kiện này."
        );
    }
    let premium = data["p"].as_bool().unwrap_or(false) || data["p"].as_i64().unwrap_or(0) != 0;
    if premium {
        ensure!(
            ch["welfare"]["ev"][id]["pass"].as_bool() == Some(true),
            "Chưa mua Lệnh Bài Tôn Quý của sự kiện này."
        );
    }
    let rows = if premium {
        event["premium"].as_array()
    } else {
        event["tiers"].as_array()
    }
    .ok_or_else(|| anyhow!("Mốc sự kiện không hợp lệ."))?;
    let row = rows
        .get(i)
        .ok_or_else(|| anyhow!("Mốc sự kiện không hợp lệ."))?;
    let progress = event_progress(ch, wallet, &event);
    if event["pool"].is_object() {
        event_pool::require_progress(&event, pool, round, progress, number(&row["need"]))?;
    } else {
        ensure!(progress >= number(&row["need"]), "Chưa đủ tiến độ sự kiện.");
    }
    let entry = &mut ch["welfare"]["ev"][id];
    object(entry);
    let bit = if premium {
        &mut entry["pg"]
    } else {
        &mut entry["got"]
    };
    ensure!(!mask(bit, i), "Phần thưởng đã nhận rồi.");
    set_mask(bit, i);
    Ok(row["reward"].clone())
}

fn apply_claim(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<Value> {
    apply_claim_with_pool(state, ch, data, now, None)
}

fn apply_claim_with_pool(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
    pool: Option<&Value>,
) -> Result<Value> {
    let k = data["k"].as_str().unwrap_or("");
    let money_event = k == "event"
        && data["ev"]
            .as_str()
            .and_then(|id| event_entry(state, id))
            .is_some_and(|e| {
                matches!(e["kind"].as_str(), Some("topup" | "spend"))
                    || matches!(e["count"].as_str(), Some("festSpend" | "evChest"))
            });
    if money_event
        || matches!(
            k,
            "card" | "life" | "fund" | "payDay" | "payWeek" | "payTotal" | "spendWeek"
        )
    {
        ensure!(
            ch["wallet"]["ngoc"].as_i64().unwrap_or(0) >= 0
                && ch["wallet"]["phieu"].as_i64().unwrap_or(0) >= 0,
            "Tài khoản đang hoàn tiền; chưa thể nhận quyền lợi."
        );
    }
    if matches!(k, "card" | "life" | "vip" | "vipGift") {
        return set_entitlement_claim(state, ch, data, now);
    }
    if matches!(
        k,
        "first" | "payDay" | "payWeek" | "payTotal" | "spendWeek" | "back" | "backCatch"
    ) {
        return set_loyalty_claim(ch, data, now);
    }
    if k == "event" {
        let wallet = ch["wallet"].clone();
        set_event_claim_with_pool(state, ch, &wallet, data, now, pool)
    } else {
        let mut claim = data.clone();
        if k == "fund" {
            return claim_fund(ch, &claim);
        }
        if k == "act" {
            // Canonical daily task definitions live in mechanics data.
            let points = daily_points(state, ch, now);
            let i = index(&claim)?;
            let row = PUBLIC["activity"]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc hoạt động không hợp lệ."))?;
            ensure!(
                points >= number(&row["need"]),
                "Chưa đủ điểm hoạt động hôm nay."
            );
            let d = day(now);
            object(&mut ch["welfare"]);
            if ch["welfare"]["act"]["day"].as_str() != Some(&d) {
                ch["welfare"]["act"] = json!({"day":d,"n":{},"got":0});
            }
            ensure!(
                !mask(&ch["welfare"]["act"]["got"], i),
                "Phần thưởng đã nhận rồi."
            );
            set_mask(&mut ch["welfare"]["act"]["got"], i);
            let mut reward = row["reward"].clone();
            if i == 3 && ch["gv"].is_object() {
                reward["items"]
                    .as_array_mut()
                    .ok_or_else(|| anyhow!("Phần thưởng hoạt động không hợp lệ."))?
                    .push(json!({"id":"tienChung","qty":1}));
            }
            return Ok(reward);
        }
        let _ = &mut claim;
        let reward = set_claim(ch, &claim, now)?;
        if k == "sign" {
            record_progress(state, ch, "sign", 1, now);
        }
        Ok(reward)
    }
}

fn set_entitlement_claim(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
) -> Result<Value> {
    let key = data["k"].as_str().unwrap_or("");
    let wallet = &ch["wallet"];
    let today = day(now);
    let reward = match key {
        "card" => {
            ensure!(
                wallet["cardUntil"].as_i64().unwrap_or(0) > now,
                "Chưa có thẻ còn hạn."
            );
            json!({"khoa":100})
        }
        "life" => {
            ensure!(
                state.mechanics_raw["topupPackages"]
                    .as_object()
                    .into_iter()
                    .flat_map(|packages| packages.values())
                    .any(|package| package["life"] == true
                        && package["id"]
                            .as_str()
                            .is_some_and(|id| number(&wallet["events"][format!("life:{id}")]) > 0)),
                "Chưa sở hữu Trường Sinh Tạp."
            );
            json!({"khoa":50})
        }
        "vip" | "vipGift" => {
            let paid = wallet["topupVnd"].as_i64().unwrap_or(0);
            let rows = state.mechanics_raw["vipLevels"]
                .as_array()
                .ok_or_else(|| anyhow!("Chưa có bảng quyền lợi VIP."))?;
            let vip = rows
                .iter()
                .enumerate()
                .rev()
                .find(|(_, row)| row["need"].as_i64().is_some_and(|need| paid >= need))
                .map(|(i, _)| i)
                .unwrap_or(0);
            ensure!(vip > 0, "Chưa đạt cấp VIP.");
            if key == "vipGift" {
                let i = index(data)?;
                ensure!(i > 0 && i <= vip && i < 63, "Chưa đạt cấp VIP của quà này.");
                let row = rows
                    .get(i)
                    .ok_or_else(|| anyhow!("Mốc VIP không hợp lệ."))?;
                ensure!(
                    !mask(&ch["welfare"]["vipGift"], i),
                    "Phần thưởng đã nhận rồi."
                );
                let reward = row["gift"].clone();
                object(&mut ch["welfare"]);
                set_mask(&mut ch["welfare"]["vipGift"], i);
                return Ok(reward);
            }
            rows[vip]["daily"].clone()
        }
        _ => bail_claim("Quyền lợi không hợp lệ.")?,
    };
    ensure!(
        ch["welfare"][key] != today,
        "Hôm nay đã nhận quyền lợi này."
    );
    object(&mut ch["welfare"]);
    ch["welfare"][key] = json!(today);
    Ok(reward)
}

fn back_catch_reward(ch: &Value, i: usize) -> Result<Value> {
    let khoa = PUBLIC["backCatchKhoa"]
        .get(i)
        .ok_or_else(|| anyhow!("Mốc tái xuất không hợp lệ."))?;
    let mut reward =
        json!({"khoa":khoa,"items":[{"id":"tuLinhDan","qty":PUBLIC["backCatchPills"][i]}]});
    if let Some(material) = PUBLIC["backCatchMaterials"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|row| character_level(ch) >= number(&row[0]))
    {
        reward["items"]
            .as_array_mut()
            .unwrap()
            .push(json!({"id":material[1],"qty":material[2][i]}));
    }
    Ok(reward)
}

/// Public liveops.js Fi preserves missed paid/season/catch-up rewards by mail.
fn sweep_missed_rewards(state: &AppState, ch: &mut Value, now: i64) {
    object(&mut ch["welfare"]);
    let mut owed: Vec<(String, Value)> = Vec::new();
    let yesterday = day(now - 86_400_000);
    let oldest = week(now - 28 * 86_400_000);
    if ch["welfare"]["paySwept"].as_str().unwrap_or("") < yesterday.as_str() {
        let lower = [
            ch["welfare"]["payDay"].as_str().unwrap_or(""),
            ch["welfare"]["paySwept"].as_str().unwrap_or(""),
            &oldest,
        ]
        .into_iter()
        .max()
        .unwrap_or("");
        for (key, paid) in ch["wallet"]["events"]
            .as_object()
            .into_iter()
            .flat_map(|v| v.iter())
        {
            let Some(date) = key.strip_prefix("pay:") else {
                continue;
            };
            if date < lower
                || date > yesterday.as_str()
                || number(paid) < 20_000
                || ch["welfare"]["payDay"] == date
                || ch["welfare"]["paySwept"] == date
            {
                continue;
            }
            if let Ok(date_value) = chrono::NaiveDate::parse_from_str(date, "%Y-%m-%d") {
                owed.push((
                    format!("payDay:{date}"),
                    PUBLIC["payDay"][date_value.weekday().num_days_from_sunday() as usize].clone(),
                ));
            }
        }
        ch["welfare"]["paySwept"] = json!(yesterday);
    }
    let previous_week = week(now - 7 * 86_400_000);
    if ch["welfare"]["payWkSwept"].as_str().unwrap_or("") < previous_week.as_str() {
        let current_monday = (now + 25_200_000).div_euclid(86_400_000) * 86_400_000
            - 25_200_000
            - i64::from(
                chrono::DateTime::from_timestamp_millis(now + 25_200_000)
                    .unwrap()
                    .weekday()
                    .num_days_from_monday(),
            ) * 86_400_000;
        for offset in (1..=4).rev() {
            let end = current_monday - (offset - 1) * 7 * 86_400_000 - 1;
            let wk = week(end);
            if wk < oldest || wk.as_str() <= ch["welfare"]["payWkSwept"].as_str().unwrap_or("") {
                continue;
            }
            for key in ["payWeek", "payTotal", "spendWeek"] {
                let saved = &ch["welfare"][if key == "spendWeek" { "spendWk" } else { key }];
                if saved["wk"]
                    .as_str()
                    .is_some_and(|saved| saved > wk.as_str())
                {
                    continue;
                }
                for i in 0..PUBLIC[key].as_array().map_or(0, Vec::len) {
                    let mut candidate = ch.clone();
                    if let Ok(reward) =
                        apply_claim(state, &mut candidate, &json!({"k":key,"i":i}), end)
                    {
                        owed.push((format!("{key}:{wk}:{i}"), reward));
                    }
                }
            }
        }
        ch["welfare"]["payWkSwept"] = json!(previous_week);
    }
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
    {
        let id = event["id"].as_str().unwrap_or("");
        // Pooled milestones cannot be inferred from one character's progress.
        // This legacy login sweep has no shared database snapshot; never mail a
        // personal-only substitute for a server-wide milestone (including a
        // rotating pool's archived round). Normal claims use atomic pool data.
        if event["pool"].is_object() {
            continue;
        }
        if event["rotate"].is_object() {
            let span = number(&event["rotate"]["span"]).max(1) * 7 * 86_400_000;
            for old in [true, false] {
                let saved = if old {
                    ch["welfare"]["ev"][id]["old"].clone()
                } else {
                    ch["welfare"]["ev"][id].clone()
                };
                let Some(round) = saved["r"].as_i64() else {
                    continue;
                };
                if now
                    <= round
                        .saturating_add(span)
                        .saturating_sub(1)
                        .saturating_add(86_400_000)
                {
                    continue;
                }
                let mut claimed = [number(&saved["got"]), number(&saved["pg"])];
                for (premium, key) in ["tiers", "premium"].into_iter().enumerate() {
                    if premium == 1 && saved["pass"] != true {
                        continue;
                    }
                    for (i, tier) in event[key]
                        .as_array()
                        .into_iter()
                        .flatten()
                        .enumerate()
                        .take(63)
                    {
                        if number(&saved["n"]) >= number(&tier["need"])
                            && !mask(&json!(claimed[premium]), i)
                        {
                            owed.push((
                                format!("event:{id}:{round}:{premium}:{i}"),
                                tier["reward"].clone(),
                            ));
                            claimed[premium] |= 1_i64 << i;
                        }
                    }
                }
                let entry = &mut ch["welfare"]["ev"][id];
                if old {
                    entry.as_object_mut().unwrap().remove("old");
                } else {
                    entry["got"] = json!(claimed[0]);
                    entry["pg"] = json!(claimed[1]);
                    entry["n"] = json!(0);
                    entry.as_object_mut().unwrap().remove("r");
                }
            }
            continue;
        }
        if event["weekly"].is_array() {
            continue;
        }
        let end = event["to"]
            .as_str()
            .and_then(|s| chrono::NaiveDateTime::parse_from_str(s, "%Y-%m-%d %H:%M").ok())
            .map(|t| t.and_utc().timestamp_millis() - 25_200_000 + 59_999)
            .or_else(|| {
                let to = event["open"]["to"].as_i64()?;
                let server_day = super::shop::server_day(now);
                if server_day == 0 {
                    return None;
                }
                let opening = (now + 25_200_000).div_euclid(86_400_000) * 86_400_000
                    - 25_200_000
                    - (server_day - 1) * 86_400_000;
                let (h, m) = event["open"]["at"]
                    .as_str()
                    .unwrap_or("22:00")
                    .split_once(':')?;
                Some(
                    opening
                        + (to - 1) * 86_400_000
                        + (h.parse::<i64>().ok()? * 60 + m.parse::<i64>().ok()?) * 60_000
                        - 1,
                )
            });
        let Some(end) = end.filter(|end| now > end.saturating_add(86_400_000)) else {
            continue;
        };
        for (premium, key) in ["tiers", "premium"].into_iter().enumerate() {
            for i in 0..event[key].as_array().map_or(0, Vec::len) {
                let before = ch.clone();
                match apply_claim(
                    state,
                    ch,
                    &json!({"k":"event","ev":id,"i":i,"p":premium}),
                    end,
                ) {
                    Ok(reward) => owed.push((format!("event:{id}:{end}:{premium}:{i}"), reward)),
                    Err(_) => *ch = before,
                }
            }
        }
    }
    let back = ch["welfare"]["back"].clone();
    let expired = back["at"]
        .as_i64()
        .is_some_and(|at| now >= at.saturating_add(864_000_000));
    let mut catch = number(&back["owe"]);
    if expired && back["long"] == true {
        for (i, need) in PUBLIC["backCatchNeeds"]
            .as_array()
            .into_iter()
            .flatten()
            .enumerate()
            .take(63)
        {
            if number(&back["pts"]) >= number(need) && !mask(&back["cg"], i) {
                catch |= 1_i64 << i;
            }
        }
    }
    for i in 0..PUBLIC["backCatchNeeds"]
        .as_array()
        .map_or(0, Vec::len)
        .min(63)
    {
        if catch & (1_i64 << i) != 0 {
            if let Ok(reward) = back_catch_reward(ch, i) {
                owed.push((
                    format!("backCatch:{}:{i}", back["at"].as_i64().unwrap_or(0)),
                    reward,
                ));
            }
        }
    }
    if catch > 0 {
        if expired && back["long"] == true {
            ch["welfare"]["back"]["cg"] = json!(number(&back["cg"]) | catch);
        }
        ch["welfare"]["back"].as_object_mut().unwrap().remove("owe");
    }
    if !owed.is_empty() && !ch["mail"].is_array() {
        ch["mail"] = json!([]);
    }
    for (receipt, reward) in owed {
        let id = format!("liveops:{receipt}");
        let mail = ch["mail"].as_array_mut().unwrap();
        if mail.iter().any(|row| row["id"] == id) {
            continue;
        }
        let mut row = reward;
        object(&mut row);
        for (key, value) in [
            ("id", json!(id)),
            ("from", json!("Phúc Lợi")),
            ("subject", json!("Phần thưởng chưa nhận")),
            (
                "body",
                json!("Phần thưởng đủ điều kiện đã được tự động gửi vào hộp thư."),
            ),
            ("at", json!(now)),
            ("expires", json!(now.saturating_add(30 * 86_400_000))),
            ("claimed", json!(false)),
            ("read", json!(false)),
        ] {
            row[key] = value;
        }
        mail.push(row);
    }
}

fn set_loyalty_claim(ch: &mut Value, data: &Value, now: i64) -> Result<Value> {
    let key = data["k"].as_str().unwrap_or("");
    let today = day(now);
    let wk = week(now);
    let i = if key == "payDay" { 0 } else { index(data)? };
    ensure!(i < 63, "Mốc nhận thưởng không hợp lệ.");
    object(&mut ch["welfare"]);
    let reward = match key {
        "first" => {
            let row = PUBLIC["first"]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc nạp đầu không hợp lệ."))?;
            ensure!(number(&ch["wallet"]["topupN"]) > 0, "Chưa có lần nạp đầu.");
            ensure!(
                number(&ch["wallet"]["topupVnd"]) >= number(&row["need"]),
                "Chưa đủ tiền nạp của mốc này."
            );
            ensure!(
                super::shop::server_day(now) >= number(&row["day"]),
                "Máy chủ chưa mở mốc nạp đầu này."
            );
            ensure!(
                !mask(&ch["welfare"]["firstGot"], i) && !(i == 0 && ch["welfare"]["first"] == true),
                "Phần thưởng đã nhận rồi."
            );
            set_mask(&mut ch["welfare"]["firstGot"], i);
            if i == 0 {
                ch["welfare"]["first"] = json!(true);
            }
            row["reward"].clone()
        }
        "payDay" => {
            ensure!(
                number(&ch["wallet"]["events"][format!("pay:{today}")]) >= 20_000,
                "Chưa nạp đủ 20.000đ hôm nay."
            );
            ensure!(
                ch["welfare"]["payDay"] != today,
                "Hôm nay đã nhận thưởng nạp."
            );
            let weekday = chrono::DateTime::from_timestamp_millis(now + 25_200_000)
                .ok_or_else(|| anyhow!("Thời gian không hợp lệ."))?
                .weekday()
                .num_days_from_sunday() as usize;
            ch["welfare"]["payDay"] = json!(today);
            PUBLIC["payDay"][weekday].clone()
        }
        "payWeek" | "payTotal" | "spendWeek" => {
            let row = PUBLIC[key]
                .get(i)
                .ok_or_else(|| anyhow!("Mốc tuần không hợp lệ."))?;
            let progress = if key == "spendWeek" {
                number(&ch["wallet"]["events"][format!("spend:{wk}")])
            } else {
                let from = chrono::NaiveDate::parse_from_str(&wk, "%Y-%m-%d")?;
                (0..7)
                    .map(|offset| {
                        let date = from + chrono::Duration::days(offset);
                        let paid = number(&ch["wallet"]["events"][format!("pay:{date}")]);
                        if key == "payWeek" {
                            i64::from(paid >= 20_000)
                        } else {
                            paid
                        }
                    })
                    .fold(0_i64, i64::saturating_add)
            };
            let need = if key == "payWeek" {
                number(&row["days"])
            } else {
                number(&row["need"])
            };
            ensure!(progress >= need, "Chưa đủ tiến độ nhận thưởng tuần.");
            let saved = &mut ch["welfare"][if key == "spendWeek" { "spendWk" } else { key }];
            if saved["wk"] != wk {
                *saved = json!({"wk":wk,"got":0});
            }
            ensure!(!mask(&saved["got"], i), "Phần thưởng đã nhận rồi.");
            set_mask(&mut saved["got"], i);
            row["reward"].clone()
        }
        "back" | "backCatch" => {
            ensure!(return_active(ch, now), "Quà tái xuất đã hết hạn.");
            let back = &ch["welfare"]["back"];
            let reward = if key == "back" {
                ensure!(
                    number(&back["n"]) > i as i64,
                    "Chưa đủ ngày đăng nhập tái xuất."
                );
                PUBLIC["back"]
                    .get(i)
                    .ok_or_else(|| anyhow!("Mốc tái xuất không hợp lệ."))?
                    .clone()
            } else {
                let need = PUBLIC["backCatchNeeds"]
                    .get(i)
                    .ok_or_else(|| anyhow!("Mốc tái xuất không hợp lệ."))?;
                ensure!(
                    back["long"] == true && number(&back["pts"]) >= number(need),
                    "Chưa đủ điểm tái xuất."
                );
                back_catch_reward(ch, i)?
            };
            let bits = &mut ch["welfare"]["back"][if key == "back" { "got" } else { "cg" }];
            ensure!(!mask(bits, i), "Phần thưởng đã nhận rồi.");
            set_mask(bits, i);
            reward
        }
        _ => return bail_claim("Quyền lợi không hợp lệ."),
    };
    ensure!(reward.is_object(), "Phần thưởng chưa được cấu hình.");
    Ok(reward)
}

fn claim_fund(ch: &mut Value, data: &Value) -> Result<Value> {
    let id = data["ev"]
        .as_str()
        .filter(|s| !s.is_empty())
        .unwrap_or("quyTruongThanh");
    let cfg = &SHOP["funds"][id];
    ensure!(cfg.is_object(), "Không tìm thấy quỹ.");
    ensure!(purchased_fund(ch, id), "Chưa mua quỹ này.");
    let i = index(data)?;
    let row = cfg["tiers"]
        .get(i)
        .ok_or_else(|| anyhow!("Mốc quỹ không hợp lệ."))?;
    let metric = cfg["metric"].as_str().unwrap_or("");
    ensure!(
        metric_value(ch, metric) >= number(&row["need"]),
        "Chưa đạt điều kiện quỹ."
    );
    object(&mut ch["welfare"]);
    let key = if id == "quyTruongThanh" {
        "fundGot"
    } else {
        "funds"
    };
    let bits = if id == "quyTruongThanh" {
        &mut ch["welfare"][key]
    } else {
        &mut ch["welfare"][key][id]
    };
    ensure!(!mask(bits, i), "Phần thưởng đã nhận rồi.");
    set_mask(bits, i);
    Ok(row["reward"].clone())
}

fn candidates(win: &str, state: &AppState) -> Vec<Value> {
    let mut out = Vec::new();
    let mut add = |k: &str, i: Option<usize>| {
        let mut row = json!({"k":k});
        if let Some(i) = i {
            row["i"] = json!(i);
        }
        out.push(row);
    };
    if win == "welfare" {
        add("sign", None);
        for key in ["card", "life", "vip"] {
            add(key, None);
        }
        for k in ["signBox", "login7", "online", "level", "back", "backCatch"] {
            let len = match k {
                "signBox" => PUBLIC["signBoxes"].as_array().map(Vec::len).unwrap_or(0),
                "login7" => PUBLIC["login7"].as_array().map(Vec::len).unwrap_or(0),
                "online" => PUBLIC["online"].as_array().map(Vec::len).unwrap_or(0),
                "back" => PUBLIC["back"].as_array().map(Vec::len).unwrap_or(0),
                "backCatch" => PUBLIC["backCatchNeeds"]
                    .as_array()
                    .map(Vec::len)
                    .unwrap_or(0),
                _ => 8,
            };
            for i in 0..len {
                add(k, Some(i));
            }
        }
    } else if win == "topup" {
        add("payDay", None);
        for key in ["first", "payWeek", "payTotal", "spendWeek"] {
            for i in 0..PUBLIC[key].as_array().map_or(0, Vec::len) {
                add(key, Some(i));
            }
        }
        for i in 1..state.mechanics_raw["vipLevels"]
            .as_array()
            .map_or(0, Vec::len)
        {
            add("vipGift", Some(i));
        }
        for (id, cfg) in SHOP["funds"].as_object().into_iter().flat_map(|m| m.iter()) {
            for i in 0..cfg["tiers"].as_array().map(Vec::len).unwrap_or(0) {
                let row = json!({"k":"fund","ev":id,"i":i});
                out.push(row);
            }
        }
    }
    if win == "activity" {
        for i in 0..PUBLIC["activity"].as_array().map(Vec::len).unwrap_or(0) {
            out.push(json!({"k":"act","i":i}));
        }
    }
    if matches!(win, "activity" | "topup") {
        for event in state.mechanics_raw["liveopsEvents"]
            .as_array()
            .into_iter()
            .flatten()
        {
            let topup = matches!(event["kind"].as_str(), Some("topup" | "spend"));
            if topup != (win == "topup") {
                continue;
            }
            for i in 0..event["tiers"].as_array().map(Vec::len).unwrap_or(0) {
                out.push(json!({"k":"event","ev":event["id"],"i":i}));
            }
            for i in 0..event["premium"].as_array().map(Vec::len).unwrap_or(0) {
                out.push(json!({"k":"event","ev":event["id"],"i":i,"p":1}));
            }
        }
    }
    out
}

fn claim_many(
    state: &AppState,
    ch: &mut Value,
    win: &str,
    now: i64,
    pools: &std::collections::HashMap<String, Value>,
) -> Result<Vec<Value>> {
    let mut rewards = Vec::new();
    for req in candidates(win, state) {
        let before = ch.clone();
        // Keep a failed candidate local to that tier. In particular, an
        // unready activity tier must not discard earlier earned rewards.
        let pool = req["ev"].as_str().and_then(|id| pools.get(id));
        match apply_claim_with_pool(state, ch, &req, now, pool) {
            Ok(reward) => rewards.push(reward),
            Err(_) => *ch = before,
        }
    }
    Ok(rewards)
}

fn reward_many(state: &AppState, ch: &mut Value, rewards: &[Value]) -> Result<()> {
    for reward in rewards {
        for key in ["linhThach", "tuVi"] {
            if let Some(amount) = reward[key].as_i64() {
                ensure!(amount >= 0, "Thưởng không hợp lệ.");
                ch[key] = json!(number(&ch[key]).saturating_add(amount));
            }
        }
        for key in ["ngoc", "khoa"] {
            if let Some(amount) = reward[key].as_i64() {
                ensure!(amount >= 0, "Thưởng không hợp lệ.");
                object(&mut ch["wallet"]);
                ch["wallet"][key] = json!(number(&ch["wallet"][key]).saturating_add(amount));
            }
        }
        for item in reward["items"].as_array().into_iter().flatten() {
            insert_owned_item(state, ch, item.clone()).map_err(anyhow::Error::msg)?;
        }
    }
    Ok(())
}

fn spin_wheel(state: &AppState, ch: &mut Value, now: i64, roll: f64) -> Result<usize> {
    let points = daily_points(state, ch, now);
    let earned = [40, 70, 100].into_iter().filter(|n| points >= *n).count() as i64;
    let today = day(now);
    let used = if ch["welfare"]["wheel"]["day"] == today {
        number(&ch["welfare"]["wheel"]["used"])
    } else {
        0
    };
    ensure!(
        used < earned,
        "Chưa có lượt quay; hãy hoàn thành hoạt động hôm nay."
    );
    let rows = WHEEL.as_array().unwrap();
    let last = rows.len() - 1;
    let pity = number(&ch["welfare"]["wheel"]["pity"]);
    let mut selected = last;
    if pity < 59 {
        let total: i64 = rows.iter().map(|row| number(&row["w"])).sum();
        let mut cursor = roll.clamp(0., 1. - f64::EPSILON) * total as f64;
        for (i, row) in rows.iter().enumerate() {
            cursor -= number(&row["w"]) as f64;
            if cursor < 0. {
                selected = i;
                break;
            }
        }
    }
    reward_many(state, ch, std::slice::from_ref(&rows[selected]["reward"]))?;
    object(&mut ch["welfare"]);
    ch["welfare"]["wheel"] = json!({
        "day":today,"used":used + 1,"pity":if selected == last {0} else {pity + 1}
    });
    Ok(selected)
}

async fn spin_transact(
    state: &Arc<AppState>,
    account_id: u64,
    now: i64,
    roll: f64,
) -> Result<(Value, usize)> {
    state
        .mutate_persisted_finalized(
            |db| {
                let ch = db
                    .characters
                    .get_mut(&account_id)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                let selected = spin_wheel(state, ch, now, roll)?;
                Ok((Value::Null, selected))
            },
            |db, (ch, _)| *ch = db.characters[&account_id].clone(),
        )
        .await
}

async fn transact(
    state: &Arc<AppState>,
    account_id: u64,
    req: &Value,
    now: i64,
) -> Result<(Value, Vec<Value>)> {
    state
        .mutate_persisted_finalized(
            |db: &mut PersistentDb| {
                // Aggregate under the same commit lock that consumes claim bits and
                // grants rewards, including offline characters' persisted progress.
                let pools = event_pool::snapshots(state, db, now);
                let ch = db
                    .characters
                    .get_mut(&account_id)
                    .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
                let rewards = if req["kind"] == "all" {
                    let win = req["win"].as_str().unwrap_or("welfare");
                    claim_many(state, ch, win, now, &pools)?
                } else {
                    let pool = req["data"]["ev"].as_str().and_then(|id| pools.get(id));
                    let reward = apply_claim_with_pool(state, ch, &req["data"], now, pool)?;
                    reward_many(state, ch, std::slice::from_ref(&reward))?;
                    vec![reward]
                };
                if req["kind"] == "all" {
                    reward_many(state, ch, &rewards)?;
                }
                Ok((Value::Null, rewards))
            },
            |db, (ch, _)| *ch = db.characters[&account_id].clone(),
        )
        .await
}

pub async fn handle_message(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    if !matches!(
        msg_type,
        "claim" | "claimAll" | "wheelSpin" | "eventPool" | "eventRank" | "raceMine" | "firsts"
    ) {
        return false;
    }
    let now = Utc::now().timestamp_millis();
    if msg_type == "firsts" {
        let db = state.db.read().await;
        if db.characters.contains_key(&account_id) {
            send_room_msg(tx, "firsts", firsts::view(&db));
        } else {
            reject_action(tx, "Không tìm thấy nhân vật.");
        }
        return true;
    }
    if matches!(msg_type, "eventRank" | "raceMine") {
        if let Err(error) = ranks::handle_message(state, account_id, tx, msg_type, data, now).await
        {
            reject_action(tx, &error.to_string());
        }
        return true;
    }
    if msg_type == "eventPool" {
        if let Err(error) = event_pool::send_snapshot(state, account_id, tx, data, now).await {
            reject_action(tx, &error.to_string());
        }
        return true;
    }
    if msg_type == "wheelSpin" {
        let roll = rand::thread_rng().gen::<f64>();
        match spin_transact(state, account_id, now, roll).await {
            Ok((ch, i)) => {
                send_room_msg(tx, "wallet", ch["wallet"].clone());
                send_room_msg(tx, "me", ch);
                send_room_msg(tx, "wheel", json!({"i":i}));
            }
            Err(error) => reject_action(tx, &error.to_string()),
        }
        return true;
    }
    let req = if msg_type == "claimAll" {
        json!({"kind":"all","win":data["win"].as_str().unwrap_or("welfare")})
    } else {
        json!({"kind":"one","data":data})
    };
    match transact(state, account_id, &req, now).await {
        Ok((ch, rewards)) => {
            if rewards.is_empty() {
                send_room_msg(
                    tx,
                    "toast",
                    json!({"kind":"error","text":"Hiện không có phần thưởng nào sẵn sàng nhận."}),
                );
            } else {
                send_room_msg(tx, "wallet", ch["wallet"].clone());
                send_room_msg(tx, "me", ch);
                send_room_msg(
                    tx,
                    "toast",
                    json!({"kind":"info","text":format!("Đã nhận {} phần thưởng.", rewards.len())}),
                );
            }
        }
        Err(error) => reject_action(tx, &error.to_string()),
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use chrono::TimeZone;

    fn instant(date: &str) -> i64 {
        chrono::NaiveDateTime::parse_from_str(date, "%Y-%m-%d %H:%M")
            .unwrap()
            .and_utc()
            .timestamp_millis()
            - 25_200_000
    }

    #[test]
    fn daily_actions_earn_points_and_chan_nguyen_once_with_season_progress() {
        let state = crate::state::test_support::state();
        let now = instant("2026-11-28 10:00");
        let mut ch = json!({"welfare":{},"tuLuyen":{"cn":3}});
        record_progress(&state, &mut ch, "enhance", 2, now);
        assert_eq!(ch["welfare"]["act"]["n"]["enhance"], 2);
        assert_eq!(ch["tuLuyen"]["cn"], 3);
        record_progress(&state, &mut ch, "enhance", 2, now);
        assert_eq!(ch["welfare"]["act"]["n"]["enhance"], 3);
        assert_eq!(ch["tuLuyen"]["cn"], 13);
        assert_eq!(ch["welfare"]["ev"]["lenhBai1"]["n"], 4);
        record_progress(&state, &mut ch, "enhance", 999, now);
        assert_eq!(ch["tuLuyen"]["cn"], 13);
        assert_eq!(ch["welfare"]["ev"]["lenhBai1"]["n"], 4);
        record_progress(&state, &mut ch, "enhance", 3, now + 86_400_000);
        assert_eq!(ch["tuLuyen"]["cn"], 23);
        assert_eq!(ch["welfare"]["ev"]["lenhBai1"]["n"], 8);
    }

    #[test]
    fn guild_task_selection_matches_public_seed_and_tracks_only_selected_keys() {
        let state = crate::state::test_support::state();
        let now = instant("2026-11-28 10:00");
        let mut ch = json!({"name":"Đạo Hữu","realm":2,"layer":3});
        assert_eq!(
            guild_task(&ch, &day(now))["keys"],
            json!(["kill", "arena", "enhance"])
        );
        record_progress(&state, &mut ch, "craft", 999, now);
        assert!(ch["guildTask"].is_null());
        record_progress(&state, &mut ch, "kill", 999, now);
        record_progress(&state, &mut ch, "arena", 1, now);
        assert_eq!(ch["guildTask"]["n"], json!([80, 1, 0]));
        assert_eq!(
            guild_task(&ch, &day(now + 86_400_000))["keys"],
            json!(["market", "war", "vault"])
        );
        assert_eq!(
            guild_task(&json!({"name":"A"}), &day(now))["keys"],
            json!(["market", "tide", "kill"])
        );
    }

    #[tokio::test]
    async fn divine_pages_are_automatic_once_per_round_and_full_bags_use_overflow() {
        let state = crate::state::test_support::state();
        let now = instant("2026-11-28 10:00");
        state
            .mutate_persisted(|db| {
                let mut ch = json!({"name":"Divine","inventory":[],"wallet":{}});
                record_progress(&state, &mut ch, "tide", 1, now);
                assert_eq!(ch["inventory"][0]["id"], "thanThuTanTrang");
                assert_eq!(ch["inventory"][0]["qty"], 2);
                record_progress(&state, &mut ch, "tide", 5, now);
                assert_eq!(ch["inventory"][0]["qty"], 8);
                record_progress(&state, &mut ch, "tide", 1, now);
                assert_eq!(ch["inventory"][0]["qty"], 8);
                assert_eq!(ch["welfare"]["ev"]["vanThuThanThu"]["got"], 7);
                db.characters.insert(1, ch);
                Ok(())
            })
            .await
            .unwrap();
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        let mut full = reopened.db.read().await.characters[&1].clone();
        full["inventory"] = json!(vec![json!({"id":"hoiKhiDan","qty":9999}); 1000]);
        record_progress(&state, &mut full, "tide", 6, now + 7 * 86_400_000);
        assert_eq!(full["overflow"], json!([{"id":"thanThuTanTrang","qty":8}]));
        assert_eq!(full["pets"]["divineOwed"], 0);
        record_login(&state, &mut full, now + 7 * 86_400_000);
        assert_eq!(full["overflow"][0]["qty"], 8);
        assert!(set_event_claim(
            &state,
            &mut full,
            &json!({}),
            &json!({"ev":"vanThuThanThu","i":0}),
            now + 7 * 86_400_000
        )
        .is_err());
    }

    #[tokio::test]
    async fn missed_paid_rewards_mail_once_and_failed_save_cannot_consume_the_sweep() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([]);
        let now = instant("2026-11-30 10:00");
        let original = json!({"inventory":[],"wallet":{"khoa":5,"events":{
            "pay:2026-11-23":20000,"pay:2026-11-28":80000,"spend:2026-11-23":1000
        }},"welfare":{"payTotal":{"wk":"2026-11-23","got":1}}});
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, original.clone());
                Ok(())
            })
            .await
            .unwrap();
        let tmp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&tmp).await.unwrap();
        assert!(state
            .mutate_persisted(|db| {
                sweep_missed_rewards(&state, db.characters.get_mut(&1).unwrap(), now);
                Ok(())
            })
            .await
            .is_err());
        assert_eq!(state.db.read().await.characters[&1], original);
        tokio::fs::remove_dir(&tmp).await.unwrap();
        state
            .mutate_persisted(|db| {
                sweep_missed_rewards(&state, db.characters.get_mut(&1).unwrap(), now);
                Ok(())
            })
            .await
            .unwrap();
        let first = state.db.read().await.characters[&1].clone();
        let ids: Vec<_> = first["mail"]
            .as_array()
            .unwrap()
            .iter()
            .map(|row| row["id"].as_str().unwrap())
            .collect();
        assert_eq!(ids.len(), 5);
        for id in [
            "liveops:payDay:2026-11-23",
            "liveops:payDay:2026-11-28",
            "liveops:payWeek:2026-11-23:0",
            "liveops:payTotal:2026-11-23:1",
            "liveops:spendWeek:2026-11-23:0",
        ] {
            assert!(ids.contains(&id), "missing {id}");
        }
        assert_eq!(first["wallet"]["khoa"], 5);
        assert_eq!(first["welfare"]["payTotal"]["got"], 1);
        assert_eq!(first["welfare"]["payWkSwept"], "2026-11-23");
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        restored
            .mutate_persisted(|db| {
                sweep_missed_rewards(&restored, db.characters.get_mut(&1).unwrap(), now);
                Ok(())
            })
            .await
            .unwrap();
        assert_eq!(restored.db.read().await.characters[&1], first);
    }

    #[test]
    fn expired_seasons_and_return_catchup_mail_only_unclaimed_earned_tiers() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
            {"id":"season","kind":"task","weekly":[1,2,3,4,5,6,0],"rotate":{"from":"2026-11-02","span":1,"every":2},
                "tiers":[{"need":1,"reward":{"khoa":10}},{"need":3,"reward":{"khoa":20}}],
                "premium":[{"need":2,"reward":{"khoa":30}}]},
            {"id":"fixed","kind":"task","from":"2026-11-01 00:00","to":"2026-11-20 23:59",
                "tiers":[{"need":1,"reward":{"khoa":5}}]},
            {"id":"rank","kind":"rank","from":"2026-11-01 00:00","to":"2026-11-20 23:59",
                "tiers":[{"need":1,"reward":{"khoa":9999}}]}
        ]);
        let now = instant("2026-11-30 10:00");
        let mut ch = json!({"realm":2,"layer":3,"wallet":{},"welfare":{
            "ev":{"season":{"r":instant("2026-11-09 00:00"),"n":3,"got":1,"pass":true,"pg":0},
                "fixed":{"n":1},"rank":{"n":999999}},
            "back":{"at":instant("2026-11-01 10:00"),"long":true,"pts":360,"cg":1}
        }});
        sweep_missed_rewards(&state, &mut ch, now);
        assert_eq!(ch["mail"].as_array().unwrap().len(), 4);
        assert_eq!(ch["welfare"]["ev"]["season"]["got"], 3);
        assert_eq!(ch["welfare"]["ev"]["season"]["pg"], 1);
        assert_eq!(ch["welfare"]["ev"]["season"]["n"], 0);
        assert!(ch["welfare"]["ev"]["season"]["r"].is_null());
        assert_eq!(ch["welfare"]["back"]["cg"], 3);
        assert_eq!(ch["welfare"]["ev"]["fixed"]["got"], 1);
        assert!(ch["mail"]
            .as_array()
            .unwrap()
            .iter()
            .all(|row| row["khoa"] != 9999));
        let first = ch.clone();
        sweep_missed_rewards(&state, &mut ch, now);
        assert_eq!(ch, first);
    }

    #[test]
    fn online_minutes_and_event_login_use_server_day_and_weekly_round() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
            {"id":"login","kind":"login","weekly":[1,2,3,4,5,6],"tiers":[{},{}]}
        ]);
        let now = instant("2026-11-28 10:00");
        let mut ch = json!({});
        record_online_minutes(&state, &mut ch, 29, now);
        assert_eq!(ch["welfare"]["online"]["min"], 29);
        record_online_minutes(&state, &mut ch, 1, now);
        assert_eq!(ch["tuLuyen"]["cn"], 20);
        record_login(&state, &mut ch, now);
        record_login(&state, &mut ch, now);
        assert_eq!(ch["welfare"]["login"]["n"], 1);
        assert_eq!(ch["welfare"]["ev"]["login"]["n"], 1);
        record_login(&state, &mut ch, now + 2 * 86_400_000);
        assert_eq!(ch["welfare"]["ev"]["login"]["n"], 1);
        assert_eq!(
            ch["welfare"]["ev"]["login"]["r"],
            instant("2026-11-30 00:00")
        );
    }

    #[test]
    fn payment_claims_use_receipts_and_local_calendar_and_cannot_replay() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([]);
        let now = instant("2026-11-28 10:00");
        let mut ch = json!({"realm":2,"layer":3,"wallet":{"topupN":2,"topupVnd":50_000}});
        record_payment(&state, &mut ch, 20_000, instant("2026-11-23 10:00"));
        record_payment(&state, &mut ch, 20_000, now);
        assert_eq!(
            set_loyalty_claim(&mut ch, &json!({"k":"payDay"}), now).unwrap(),
            PUBLIC["payDay"][6]
        );
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"payDay"}), now).is_err());
        assert_eq!(
            set_loyalty_claim(&mut ch, &json!({"k":"payWeek","i":0}), now).unwrap(),
            PUBLIC["payWeek"][0]["reward"]
        );
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"payWeek","i":0}), now).is_err());
        assert!(
            set_loyalty_claim(&mut ch, &json!({"k":"payTotal","i":0,"paid":9999999}), now).is_err()
        );
        record_payment(&state, &mut ch, 10_000, now);
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"payTotal","i":0}), now).is_ok());
        record_spend(&state, &mut ch, 999, now);
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"spendWeek","i":0}), now).is_err());
        record_spend(&state, &mut ch, 1, now);
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"spendWeek","i":0}), now).is_ok());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"spendWeek","i":0}), now).is_err());
        let monday = instant("2026-11-30 00:00");
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"spendWeek","i":0}), monday).is_err());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"payWeek","i":0}), monday).is_err());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"first","i":0}), now).is_ok());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"first","i":0}), now).is_err());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"first","i":2}), now).is_err());
    }

    #[test]
    fn returning_player_uses_observed_inactivity_and_one_claim_per_tier() {
        let state = crate::state::test_support::state();
        let now = instant("2026-11-28 10:00");
        let mut ch =
            json!({"realm":2,"layer":3,"welfare":{"login":{"last":"2026-11-14","n":7,"got":127}}});
        record_login(&state, &mut ch, now);
        assert_eq!(ch["welfare"]["back"]["away"], 14);
        assert_eq!(ch["welfare"]["back"]["n"], 1);
        assert_eq!(ch["welfare"]["back"]["long"], true);
        record_login(&state, &mut ch, now);
        assert_eq!(ch["welfare"]["back"]["n"], 1);
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"back","i":0}), now).is_ok());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"back","i":0}), now).is_err());
        ch["welfare"]["back"]["pts"] = json!(120);
        let reward = set_loyalty_claim(&mut ch, &json!({"k":"backCatch","i":0}), now).unwrap();
        assert_eq!(
            reward,
            json!({"khoa":50,"items":[{"id":"tuLinhDan","qty":2},{"id":"thongMachDan","qty":2}]})
        );
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"backCatch","i":0}), now).is_err());
        assert!(set_loyalty_claim(&mut ch, &json!({"k":"back","i":1}), now + 864_000_000).is_err());
    }

    #[test]
    fn public_claim_windows_keep_paid_rewards_in_topup_and_free_gifts_in_welfare() {
        let state = crate::state::test_support::state();
        let paid = candidates("topup", &state);
        assert!(paid.iter().any(|r| r["k"] == "first"));
        assert!(paid.iter().any(|r| r["k"] == "fund"));
        assert!(paid.iter().any(|r| r["k"] == "vipGift"));
        assert!(paid.iter().any(|r| r["k"] == "payTotal"));
        assert!(paid.iter().all(|r| r["k"] != "sign" && r["k"] != "back"));
        let welfare = candidates("welfare", &state);
        assert!(welfare.iter().any(|r| r["k"] == "backCatch"));
        assert!(welfare
            .iter()
            .all(|r| r["k"] != "fund" && r["k"] != "vipGift"));
    }

    #[test]
    fn event_claim_grace_uses_local_end_and_rejects_previous_season_progress() {
        let mut state = crate::state::test_support::state();
        let event = json!({"id":"task","kind":"task","count":"kill","from":"2026-11-27 00:00","to":"2026-11-28 23:59"});
        assert!(claim_window(&event, instant("2026-11-29 01:00")).is_some());
        assert!(claim_window(&event, instant("2026-11-30 00:00")).is_none());
        let event = json!({"id":"weekly","kind":"task","weekly":[1,2,3,4,5,6],"tiers":[{"need":1,"reward":{"khoa":5}}]});
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([event]);
        let mut ch =
            json!({"welfare":{"ev":{"weekly":{"r":instant("2026-11-23 00:00"),"n":1,"got":0}}}});
        assert!(set_event_claim(
            &state,
            &mut ch,
            &json!({}),
            &json!({"ev":"weekly","i":0}),
            instant("2026-11-29 10:00")
        )
        .is_ok());
        ch["welfare"]["ev"]["weekly"]["got"] = json!(0);
        assert!(set_event_claim(
            &state,
            &mut ch,
            &json!({}),
            &json!({"ev":"weekly","i":0}),
            instant("2026-11-30 10:00")
        )
        .is_err());
    }

    #[tokio::test]
    async fn profession_milestones_use_recorded_orders_and_roll_back_claims_with_rewards() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
            {"id":"profession","kind":"rank","count":"smithOrder",
                "from":"2026-11-27 00:00","to":"2026-11-29 23:59",
                "rank":{"min":9,"top":[]},
                "tiers":[{"need":3,"reward":{"khoa":20}}]}
        ]);
        let now = instant("2026-11-28 10:00");
        state
            .mutate_persisted(|db| {
                let mut ch = json!({"inventory":[],"mail":[],
                "wallet":{"khoa":5,"events":{"profession":999999}}});
                record_event_progress(&state, &mut ch, "smithOrder", 2, now);
                db.characters.insert(1, ch);
                Ok(())
            })
            .await
            .unwrap();
        let request = json!({"kind":"one","data":{"k":"event","ev":"profession","i":0,"n":999999,"reward":{"khoa":999999}}});
        assert!(transact(&state, 1, &request, now).await.is_err());
        state
            .mutate_persisted(|db| {
                record_event_progress(
                    &state,
                    db.characters.get_mut(&1).unwrap(),
                    "smithOrder",
                    1,
                    now,
                );
                Ok(())
            })
            .await
            .unwrap();
        let original = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(transact(&state, 1, &request, now).await.is_err());
        assert_eq!(state.db.read().await.characters[&1], original);
        std::fs::remove_dir(&blocked).unwrap();
        let (saved, rewards) = transact(&state, 1, &request, now).await.unwrap();
        assert_eq!(rewards, vec![json!({"khoa":20})]);
        assert_eq!(saved["wallet"]["khoa"], 25);
        assert_eq!(saved["welfare"]["ev"]["profession"]["got"], 1);
        assert!(transact(&state, 1, &request, now).await.is_err());
        let restarted = AppState::load(state.base_dir.clone()).unwrap();
        assert!(transact(&restarted, 1, &request, now).await.is_err());
        assert_eq!(
            restarted.db.read().await.characters[&1]["wallet"]["khoa"],
            25
        );
    }

    #[test]
    fn seven_day_milestones_cannot_spend_previous_round_progress_or_claim_bits() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
            {"id":"profession","kind":"rank","count":"alchemyOrder","weekly":[1,2,3,4,5,6,0],
                "tiers":[{"need":3,"reward":{"khoa":20}}]}
        ]);
        let mut ch = json!({"welfare":{"ev":{"profession":{
            "r":instant("2026-11-23 00:00"),"n":99999,"got":0}}}});
        let monday = instant("2026-11-30 10:00");
        let request = json!({"ev":"profession","i":0});
        let original = ch.clone();
        assert!(set_event_claim(&state, &mut ch, &json!({}), &request, monday).is_err());
        assert_eq!(ch, original);
        record_event_progress(&state, &mut ch, "alchemyOrder", 2, monday);
        assert_eq!(ch["welfare"]["ev"]["profession"]["n"], 2);
        assert!(set_event_claim(&state, &mut ch, &json!({}), &request, monday).is_err());
        record_event_progress(&state, &mut ch, "alchemyOrder", 1, monday);
        assert!(set_event_claim(&state, &mut ch, &json!({}), &request, monday).is_ok());
        assert!(set_event_claim(&state, &mut ch, &json!({}), &request, monday).is_err());
    }

    #[tokio::test]
    async fn card_and_vip_claims_are_entitled_durable_and_rollback_on_failed_commit() {
        let state = crate::state::test_support::state();
        let now = instant("2026-11-28 10:00");
        state.mutate_persisted(|db| {
            db.characters.insert(1, json!({"inventory":[],"wallet":{"ngoc":0,"phieu":0,"khoa":0,"cardUntil":now+1000,"events":{"life:cardLife":1},"topupVnd":20000}}));
            Ok(())
        }).await.unwrap();
        let req = json!({"kind":"one","data":{"k":"card"}});
        let path = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&path).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        assert!(transact(&state, 1, &req, now).await.is_err());
        assert_eq!(state.db.read().await.characters[&1], before);
        tokio::fs::remove_dir(&path).await.unwrap();
        let (ch, _) = transact(&state, 1, &req, now).await.unwrap();
        assert_eq!(ch["wallet"]["khoa"], 100);
        assert!(transact(&state, 1, &req, now).await.is_err());
        let req = json!({"kind":"one","data":{"k":"vip"}});
        let (ch, _) = transact(&state, 1, &req, now).await.unwrap();
        assert_eq!(ch["wallet"]["khoa"], 130);
        assert_eq!(ch["inventory"][0]["id"], "cuongHoaThach");
        let life = json!({"kind":"one","data":{"k":"life"}});
        let (ch, _) = transact(&state, 1, &life, now).await.unwrap();
        assert_eq!(ch["wallet"]["khoa"], 180);
        assert!(transact(&state, 1, &life, now).await.is_err());
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert!(transact(&reopened, 1, &req, now).await.is_err());
        let mut invalid = json!({"wallet":{"vip":99,"topupVnd":0,"cardUntil":now}});
        for kind in ["vip", "card", "life"] {
            assert!(set_entitlement_claim(&state, &mut invalid, &json!({"k":kind}), now).is_err());
        }
        invalid["wallet"]["life"] = json!(true);
        assert!(set_entitlement_claim(&state, &mut invalid, &json!({"k":"life"}), now).is_err());
    }

    fn activity_state() -> Arc<AppState> {
        let mut state = crate::state::test_support::state();
        let raw = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
        raw["dailyTasks"] = json!({
            "first":{"key":"first","need":1,"points":20},
            "second":{"key":"second","need":1,"points":20}
        });
        raw["liveopsEvents"] = json!([]);
        state
    }

    #[tokio::test]
    async fn wheel_uses_earned_daily_spins_exact_weights_and_persistent_pity() {
        let mut state = activity_state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["dailyTasks"] = json!({
            "task":{"key":"task","need":1,"points":100}
        });
        let now = instant("2026-11-28 10:00");
        let ch = json!({"inventory":[],"wallet":{"khoa":0},"welfare":{
            "act":{"day":day(now),"n":{"task":1}},
            "wheel":{"day":day(now - 86_400_000),"used":3,"pity":58}
        }});
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, ch);
                Ok(())
            })
            .await
            .unwrap();
        let (first, i) = spin_transact(&state, 1, now, 0.).await.unwrap();
        assert_eq!(i, 0);
        assert_eq!(first["wallet"]["khoa"], 10);
        assert_eq!(first["welfare"]["wheel"]["used"], 1);
        assert_eq!(first["welfare"]["wheel"]["pity"], 59);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        // Reopening does not reset pity; the next earned draw is guaranteed.
        let mut restored = first.clone();
        assert_eq!(spin_wheel(&state, &mut restored, now, 0.).unwrap(), 9);
        assert_eq!(restored["welfare"]["wheel"]["pity"], 0);
        assert_eq!(reopened.db.read().await.characters[&1], first);
        let (second, i) = spin_transact(&state, 1, now, 0.).await.unwrap();
        assert_eq!(i, 9);
        assert_eq!(second["inventory"][0]["id"], "hopBoTrang");
        let (third, i) = spin_transact(&state, 1, now, 20. / 100.).await.unwrap();
        assert_eq!(i, 1);
        assert_eq!(third["welfare"]["wheel"]["used"], 3);
        assert!(spin_transact(&state, 1, now, 0.).await.is_err());
        assert!(spin_transact(&state, 1, now + 86_400_000, 0.)
            .await
            .is_err());
        assert_eq!(state.db.read().await.characters[&1], third);
        for (i, row) in WHEEL.as_array().unwrap().iter().enumerate() {
            let mut independent = json!({"inventory":[],"wallet":{},
                "welfare":{"act":{"day":day(now),"n":{"task":1}}}});
            let before: i64 = WHEEL.as_array().unwrap()[..i]
                .iter()
                .map(|r| number(&r["w"]))
                .sum();
            assert_eq!(
                spin_wheel(&state, &mut independent, now, (before as f64 + 0.5) / 100.).unwrap(),
                i
            );
            assert!(row["reward"].is_object());
        }
    }

    #[tokio::test]
    async fn wheel_failed_commit_or_full_bag_keeps_spin_and_reward_unchanged() {
        let state = activity_state();
        let now = instant("2026-11-28 10:00");
        let original = json!({"inventory":[],"wallet":{"khoa":5},
            "welfare":{"act":{"day":day(now),"n":{"first":1,"second":1}}}});
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, original.clone());
                Ok(())
            })
            .await
            .unwrap();
        let tmp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&tmp).await.unwrap();
        assert!(spin_transact(&state, 1, now, 0.).await.is_err());
        assert_eq!(state.db.read().await.characters[&1], original);
        tokio::fs::remove_dir(&tmp).await.unwrap();
        let (saved, _) = spin_transact(&state, 1, now, 0.).await.unwrap();
        assert_eq!(saved["wallet"]["khoa"], 15);
        assert_eq!(saved["welfare"]["wheel"]["used"], 1);
        let mut full = original;
        full["inventory"] = json!(vec![json!({"id":"hoiKhiDan","qty":9999}); 1000]);
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, full.clone());
                Ok(())
            })
            .await
            .unwrap();
        assert!(spin_transact(&state, 1, now, 0.9999).await.is_err());
        assert_eq!(state.db.read().await.characters[&1], full);
    }

    #[tokio::test]
    async fn claim_all_activity_skips_unready_tiers_and_persists_each_reward_once() {
        let state = activity_state();
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 5, 0, 0)
            .unwrap()
            .timestamp_millis();
        state.db.write().await.characters.insert(
            1,
            json!({
                "realm":0,"layer":1,"linhThach":1000,"inventory":[],"wallet":{},
                "welfare":{"act":{"day":day(now),"n":{"first":1},"got":0}}
            }),
        );
        let request = json!({"kind":"all","win":"activity"});
        let (first, rewards) = transact(&state, 1, &request, now).await.unwrap();
        assert_eq!(rewards, vec![json!({"linhThach":1000})]);
        assert_eq!(first["linhThach"], 2000);
        assert_eq!(first["welfare"]["act"]["got"], 1);
        let (replayed, rewards) = transact(&state, 1, &request, now).await.unwrap();
        assert!(rewards.is_empty());
        assert_eq!(replayed, first);

        state.db.write().await.characters.get_mut(&1).unwrap()["welfare"]["act"]["n"]["second"] =
            json!(1);
        let (second, rewards) = transact(&state, 1, &request, now).await.unwrap();
        assert_eq!(rewards.len(), 1);
        assert_eq!(rewards[0], PUBLIC["activity"][1]["reward"]);
        assert_eq!(second["linhThach"], 4000);
        assert_eq!(second["welfare"]["act"]["got"], 3);
        for (id, qty) in [("linhThao", 6), ("langNha", 2)] {
            let item = second["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .find(|item| item["id"] == id)
                .unwrap();
            assert_eq!(item["qty"], qty);
        }
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(restored.db.read().await.characters[&1], second);
        let (replayed, rewards) = transact(&restored, 1, &request, now).await.unwrap();
        assert!(rewards.is_empty());
        assert_eq!(replayed, second);
    }

    #[tokio::test]
    async fn claim_all_activity_failed_save_keeps_claim_flags_and_balances_unchanged() {
        let state = activity_state();
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 5, 0, 0)
            .unwrap()
            .timestamp_millis();
        let original = json!({"realm":0,"layer":1,"linhThach":1000,"inventory":[],"wallet":{},
            "welfare":{"act":{"day":day(now),"n":{"first":1},"got":0}}});
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, original.clone());
                Ok(())
            })
            .await
            .unwrap();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(
            transact(&state, 1, &json!({"kind":"all","win":"activity"}), now)
                .await
                .is_err()
        );
        assert_eq!(state.db.read().await.characters[&1], original);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
    }

    #[test]
    fn daily_claim_bits_and_sign_in_are_single_use() {
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 5, 0, 0)
            .unwrap()
            .timestamp_millis();
        let mut ch = json!({"welfare":{"sign":{"month":"2026-11","n":6,"last":"2026-11-26","box":0},"online":{"day":"2026-11-27","min":240,"got":0},"login":{"n":7,"got":0}}});
        let expected_sign_reward = PUBLIC["sign"][6].clone();
        assert_eq!(
            set_claim(&mut ch, &json!({"k":"sign"}), now).unwrap(),
            expected_sign_reward
        );
        assert!(set_claim(&mut ch, &json!({"k":"sign"}), now).is_err());
        assert_eq!(
            set_claim(&mut ch, &json!({"k":"signBox","i":0}), now).unwrap()["khoa"],
            50
        );
        assert!(set_claim(&mut ch, &json!({"k":"signBox","i":0}), now).is_err());
        assert_eq!(
            set_claim(&mut ch, &json!({"k":"online","i":0}), now).unwrap()["linhThach"],
            500
        );
        assert!(set_claim(&mut ch, &json!({"k":"online","i":0}), now).is_err());
        assert_eq!(
            set_claim(&mut ch, &json!({"k":"login7","i":6}), now).unwrap()["khoa"],
            100
        );
    }

    #[test]
    fn daily_claims_validate_indices_and_online_day() {
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 5, 0, 0)
            .unwrap()
            .timestamp_millis();
        let mut ch = json!({"welfare":{"online":{"day":"2026-11-26","min":999,"got":0}}});
        assert!(set_claim(&mut ch, &json!({"k":"online","i":99}), now).is_err());
        assert!(set_claim(&mut ch, &json!({"k":"online","i":0}), now).is_err());
        assert!(set_claim(&mut ch, &json!({"k":"login7","i":-1}), now).is_err());
    }

    #[test]
    fn daily_login_progress_is_server_counted_once_per_day_and_caps_at_seven() {
        let day_one = Utc
            .with_ymd_and_hms(2026, 11, 27, 5, 0, 0)
            .unwrap()
            .timestamp_millis();
        let day_two = day_one + 86_400_000;
        let mut ch = json!({"welfare":{"login":{"n":1,"last":day(day_one),"got":1}}});
        assert!(!record_daily_login(&mut ch, day_one));
        assert_eq!(ch["welfare"]["login"]["n"], 1);
        assert!(record_daily_login(&mut ch, day_two));
        assert_eq!(ch["welfare"]["login"]["n"], 2);
        assert_eq!(ch["welfare"]["login"]["got"], 1);
        assert!(!record_daily_login(&mut ch, day_two));

        ch["welfare"]["login"]["n"] = json!(7);
        ch["welfare"]["login"]["last"] = json!(day(day_two));
        assert!(!record_daily_login(&mut ch, day_two + 86_400_000));
        assert_eq!(ch["welfare"]["login"]["n"], 7);
    }

    #[test]
    fn premium_event_tiers_require_the_persisted_pass_entitlement() {
        let state = crate::state::test_support::state();
        let now = Utc
            .with_ymd_and_hms(2026, 11, 27, 5, 0, 0)
            .unwrap()
            .timestamp_millis();
        let mut ch = json!({"welfare":{"ev":{"lenhBai1":{"n":100,"got":0}}}});
        let before = ch.clone();

        assert!(set_event_claim(
            &state,
            &mut ch,
            &json!({}),
            &json!({"ev":"lenhBai1","i":0,"p":1}),
            now
        )
        .is_err());
        assert_eq!(ch, before, "a rejected paid claim must not mutate state");

        ch["welfare"]["ev"]["lenhBai1"]["pass"] = json!(true);
        let reward = set_event_claim(
            &state,
            &mut ch,
            &json!({}),
            &json!({"ev":"lenhBai1","i":0,"p":1}),
            now,
        )
        .unwrap();
        assert_eq!(
            reward,
            state.mechanics_raw["liveopsEvents"]
                .as_array()
                .unwrap()
                .iter()
                .find(|event| event["id"] == "lenhBai1")
                .unwrap()["premium"][0]["reward"]
        );
        assert_eq!(ch["welfare"]["ev"]["lenhBai1"]["pg"], 1);
    }
}
