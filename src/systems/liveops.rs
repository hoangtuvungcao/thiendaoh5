//! Persistent welfare/activity milestone claims derived from the archived
//! public liveops client data. External payment accounting remains authoritative
//! in the wallet; claim requests never supply their own progress or reward.
use super::inventory_smith::{character_level, insert_owned_item};
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use chrono::{TimeZone, Utc};
use serde_json::{json, Value};
use std::sync::{Arc, LazyLock};
use tokio::sync::mpsc;

static PUBLIC: LazyLock<Value> = LazyLock::new(|| {
    serde_json::from_str(include_str!("liveops_public_data.json"))
        .expect("valid public liveops data")
});
static SHOP: LazyLock<Value> = LazyLock::new(|| {
    serde_json::from_str(include_str!("shop_public_data.json")).expect("valid public shop data")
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

fn event_can_claim(event: &Value, now: i64) -> bool {
    if let Some((_, end)) = super::shop::event_window(event, now) {
        return now <= end.saturating_add(86_400_000);
    }
    // Event schedules represented by exact dates may still be claimed for
    // one day after the public window closes. Rotating/weekly windows are
    // handled by shop::event_window above.
    let end = event["to"].as_str().and_then(|v| {
        chrono::NaiveDateTime::parse_from_str(v, "%Y-%m-%d %H:%M")
            .ok()
            .or_else(|| {
                chrono::NaiveDate::parse_from_str(v, "%Y-%m-%d")
                    .ok()?
                    .and_hms_opt(23, 59, 59)
            })
            .map(|v| Utc.from_utc_datetime(&v).timestamp_millis())
    });
    end.is_some_and(|end| now >= end && now <= end.saturating_add(86_400_000))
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
        "task" | "rank" | "login" => number(&ch["welfare"]["ev"][id]["n"]),
        "topup" | "spend" => number(&wallet["events"][id]),
        _ => number(&wallet["events"][id]),
    }
}

fn metric_value(ch: &Value, metric: &str) -> i64 {
    match metric {
        "level" => character_level(ch),
        "pet" => ch["pets"]["list"]
            .as_array()
            .map(|a| a.len() as i64)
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
            Ok(json!({"linhThach":1000}))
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

fn set_event_claim(
    state: &AppState,
    ch: &mut Value,
    wallet: &Value,
    data: &Value,
    now: i64,
) -> Result<Value> {
    let id = data["ev"]
        .as_str()
        .filter(|v| !v.is_empty())
        .ok_or_else(|| anyhow!("Sự kiện không hợp lệ."))?;
    let event = event_entry(state, id)
        .ok_or_else(|| anyhow!("Không tìm thấy sự kiện."))?
        .clone();
    ensure!(
        event_can_claim(&event, now),
        "Sự kiện chưa mở hoặc đã kết thúc."
    );
    let i = index(data)?;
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
    ensure!(progress >= number(&row["need"]), "Chưa đủ tiến độ sự kiện.");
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
    let k = data["k"].as_str().unwrap_or("");
    if k == "event" {
        let wallet = ch["wallet"].clone();
        set_event_claim(state, ch, &wallet, data, now)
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
            return Ok(row["reward"].clone());
        }
        let _ = &mut claim;
        set_claim(ch, &claim, now)
    }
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
        for k in ["signBox", "login7", "online", "level"] {
            let len = match k {
                "signBox" => PUBLIC["signBoxes"].as_array().map(Vec::len).unwrap_or(0),
                "login7" => PUBLIC["login7"].as_array().map(Vec::len).unwrap_or(0),
                "online" => PUBLIC["online"].as_array().map(Vec::len).unwrap_or(0),
                _ => 8,
            };
            for i in 0..len {
                add(k, Some(i));
            }
        }
        for (id, cfg) in SHOP["funds"].as_object().into_iter().flat_map(|m| m.iter()) {
            for i in 0..cfg["tiers"].as_array().map(Vec::len).unwrap_or(0) {
                let row = json!({"k":"fund","ev":id,"i":i});
                out.push(row);
            }
        }
    } else if win == "activity" {
        for i in 0..PUBLIC["activity"].as_array().map(Vec::len).unwrap_or(0) {
            add("act", Some(i));
        }
        for event in state.mechanics_raw["liveopsEvents"]
            .as_array()
            .into_iter()
            .flatten()
        {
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

fn claim_many(state: &AppState, ch: &mut Value, win: &str, now: i64) -> Result<Vec<Value>> {
    let mut rewards = Vec::new();
    for req in candidates(win, state) {
        let before = ch.clone();
        // Keep a failed candidate local to that tier. In particular, an
        // unready activity tier must not discard earlier earned rewards.
        match apply_claim(state, ch, &req, now) {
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

async fn transact(
    state: &Arc<AppState>,
    account_id: u64,
    req: &Value,
    now: i64,
) -> Result<(Value, Vec<Value>)> {
    state
        .mutate_persisted(|db: &mut PersistentDb| {
            let ch = db
                .characters
                .get_mut(&account_id)
                .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
            let rewards = if req["kind"] == "all" {
                let win = req["win"].as_str().unwrap_or("welfare");
                claim_many(state, ch, win, now)?
            } else {
                let reward = apply_claim(state, ch, &req["data"], now)?;
                reward_many(state, ch, std::slice::from_ref(&reward))?;
                vec![reward]
            };
            if req["kind"] == "all" {
                reward_many(state, ch, &rewards)?;
            }
            Ok((ch.clone(), rewards))
        })
        .await
}

pub async fn handle_message(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    if !matches!(msg_type, "claim" | "claimAll") {
        return false;
    }
    let now = Utc::now().timestamp_millis();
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
        assert_eq!(
            set_claim(&mut ch, &json!({"k":"sign"}), now).unwrap(),
            json!({"linhThach":1000})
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
