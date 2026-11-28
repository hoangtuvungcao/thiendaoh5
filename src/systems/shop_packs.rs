//! Public packBuy conversion: phiếu is spent separately from external payment
//! settlement. Wallet rewards, entitlements, mail and replay receipts commit once.
use crate::state::AppState;
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use chrono::{Datelike, Utc};
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::mpsc;

const SAFE: i64 = 9_007_199_254_740_991;
const DAY: i64 = 86_400_000;
const OFFSET: i64 = 25_200_000;

fn number(value: &Value) -> Result<i64> {
    value
        .as_i64()
        .filter(|n| (0..=SAFE).contains(n))
        .ok_or_else(|| anyhow!("Dữ liệu số không hợp lệ."))
}

fn existing(object: &Value, key: &str) -> Result<i64> {
    object.get(key).map(number).unwrap_or(Ok(0))
}

fn add(left: i64, right: i64) -> Result<i64> {
    left.checked_add(right)
        .filter(|n| (0..=SAFE).contains(n))
        .ok_or_else(|| anyhow!("Số dư vượt giới hạn."))
}

fn packages(state: &AppState) -> Result<&serde_json::Map<String, Value>> {
    state.mechanics_raw["topupPackages"]
        .as_object()
        .ok_or_else(|| anyhow!("Chưa có danh mục gói đổi phiếu."))
}

fn package<'a>(state: &'a AppState, id: &str) -> Result<&'a Value> {
    let entry = packages(state)?
        .get(id)
        .ok_or_else(|| anyhow!("Không tìm thấy gói đổi phiếu."))?;
    let object = entry
        .as_object()
        .ok_or_else(|| anyhow!("Dữ liệu gói không hợp lệ."))?;
    ensure!(
        object.keys().all(|key| [
            "id", "phieu", "ngoc", "bonus", "name", "cardDays", "life", "items", "geo", "week"
        ]
        .contains(&key.as_str())),
        "Gói có quyền lợi chưa được hỗ trợ."
    );
    ensure!(entry["id"].as_str() == Some(id), "Mã gói không hợp lệ.");
    ensure!(number(&entry["phieu"])? > 0, "Giá gói không hợp lệ.");
    let reward = add(number(&entry["ngoc"])?, number(&entry["bonus"])?)?;
    if let Some(days) = entry.get("cardDays") {
        ensure!(number(days)? > 0, "Thời hạn thẻ không hợp lệ.");
    }
    if let Some(life) = entry.get("life") {
        ensure!(life.is_boolean(), "Quyền lợi thẻ không hợp lệ.");
    }
    ensure!(
        !(entry.get("cardDays").is_some() && entry["life"] == true),
        "Quyền lợi thẻ bị trùng lặp."
    );
    if let Some(limit) = entry.get("week") {
        ensure!(number(limit)? > 0, "Giới hạn tuần không hợp lệ.");
    }
    if let Some(geo) = entry.get("geo") {
        ensure!(
            geo.as_str().is_some_and(|s| !s.is_empty()),
            "Điều kiện gói không hợp lệ."
        );
    }
    if let Some(items) = entry.get("items") {
        let items = items
            .as_array()
            .ok_or_else(|| anyhow!("Vật phẩm gói không hợp lệ."))?;
        ensure!(!items.is_empty(), "Gói chưa có vật phẩm.");
        for item in items {
            ensure!(
                item.as_object()
                    .is_some_and(|o| o.keys().all(|k| ["id", "qty"].contains(&k.as_str()))),
                "Vật phẩm gói không hợp lệ."
            );
            let item_id = item["id"]
                .as_str()
                .ok_or_else(|| anyhow!("Mã vật phẩm không hợp lệ."))?;
            ensure!(
                state.items_catalog.contains_key(item_id),
                "Vật phẩm chưa có trong danh mục."
            );
            ensure!(number(&item["qty"])? > 0, "Số lượng vật phẩm không hợp lệ.");
        }
    }
    ensure!(
        reward > 0
            || entry.get("items").is_some()
            || entry.get("cardDays").is_some()
            || entry["life"] == true,
        "Gói chưa có quyền lợi."
    );
    Ok(entry)
}

// Public preload-helper's Ci returns W + the Monday in server time.
fn week(now: i64) -> Result<String> {
    let shifted = now
        .checked_add(OFFSET)
        .and_then(chrono::DateTime::from_timestamp_millis)
        .ok_or_else(|| anyhow!("Thời gian máy chủ không hợp lệ."))?;
    let monday = shifted
        .date_naive()
        .checked_sub_signed(chrono::Duration::days(i64::from(
            shifted.weekday().num_days_from_monday(),
        )))
        .ok_or_else(|| anyhow!("Thời gian máy chủ không hợp lệ."))?;
    Ok(format!("W{}", monday.format("%Y-%m-%d")))
}

/// Stage a complete purchase even for direct callers; no partial debit survives.
fn purchase(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<Value> {
    let id = data["pkg"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Mã gói không hợp lệ."))?;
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
        .and_then(|v| v.get("packReceipts"))
        .and_then(|v| v.get(&request_id))
    {
        ensure!(
            receipt["pkg"] == id,
            "Mã giao dịch đã được dùng cho yêu cầu khác."
        );
        return Ok(receipt.clone());
    }
    let entry = package(state, id)?;
    ensure!(ch.is_object(), "Dữ liệu nhân vật không hợp lệ.");
    let wallet = ch
        .get("wallet")
        .filter(|v| v.is_object())
        .ok_or_else(|| anyhow!("Dữ liệu ví không hợp lệ."))?;
    let first_packages = match wallet.get("firstPkgs") {
        None => Vec::new(),
        Some(value) => value
            .as_array()
            .filter(|a| a.iter().all(Value::is_string))
            .ok_or_else(|| anyhow!("Lịch sử gói không hợp lệ."))?
            .clone(),
    };
    if let Some(events) = wallet.get("events") {
        ensure!(events.is_object(), "Dữ liệu quyền lợi không hợp lệ.");
    }
    if let Some(shop) = ch.get("shop") {
        ensure!(shop.is_object(), "Lịch sử giao dịch không hợp lệ.");
        if let Some(receipts) = shop.get("packReceipts") {
            ensure!(receipts.is_object(), "Lịch sử giao dịch không hợp lệ.");
        }
    }
    let life_key = format!("life:{id}");
    if entry["life"] == true {
        for candidate in packages(state)?.values().filter(|v| v["life"] == true) {
            let candidate_id = candidate["id"]
                .as_str()
                .ok_or_else(|| anyhow!("Mã thẻ không hợp lệ."))?;
            ensure!(
                existing(&wallet["events"], &format!("life:{candidate_id}"))? == 0,
                "Đã sở hữu Trường Sinh Tạp."
            );
        }
    }
    let weekly = if let Some(limit) = entry.get("week") {
        let key = format!("pw:{id}:{}", week(now)?);
        let used = existing(&wallet["events"], &key)?;
        ensure!(used < number(limit)?, "Gói đã hết lượt mua trong tuần.");
        Some((key, add(used, 1)?))
    } else {
        None
    };
    let price = number(&entry["phieu"])?;
    let balance = existing(wallet, "phieu")?;
    ensure!(balance >= price, "Không đủ Kim Phiếu.");
    // Public liveops An: the first ordinary pack gives base ngoc + equal khoa;
    // cards, lifetime and item packages never consume this first-pack reward.
    let first = !first_packages.iter().any(|v| v.as_str() == Some(id))
        && entry.get("cardDays").is_none()
        && entry["life"] != true
        && entry.get("items").is_none();
    let ngoc = add(
        number(&entry["ngoc"])?,
        if first { 0 } else { number(&entry["bonus"])? },
    )?;
    let khoa = if first { number(&entry["ngoc"])? } else { 0 };
    let next_ngoc = add(existing(wallet, "ngoc")?, ngoc)?;
    let next_khoa = add(existing(wallet, "khoa")?, khoa)?;
    let until = if let Some(days) = entry.get("cardDays") {
        let span = number(days)?
            .checked_mul(DAY)
            .filter(|n| *n <= SAFE)
            .ok_or_else(|| anyhow!("Thời hạn thẻ vượt giới hạn."))?;
        Some(add(existing(wallet, "cardUntil")?.max(now), span)?)
    } else {
        None
    };
    let mut next = ch.clone();
    next["wallet"]["phieu"] = json!(balance - price);
    next["wallet"]["ngoc"] = json!(next_ngoc);
    next["wallet"]["khoa"] = json!(next_khoa);
    if first {
        let mut first_packages = first_packages;
        first_packages.push(json!(id));
        next["wallet"]["firstPkgs"] = json!(first_packages);
    }
    if let Some(until) = until {
        next["wallet"]["cardUntil"] = json!(until);
    }
    if entry["life"] == true || weekly.is_some() {
        if next["wallet"].get("events").is_none() {
            next["wallet"]["events"] = json!({});
        }
        if entry["life"] == true {
            next["wallet"]["events"][&life_key] = json!(1);
        }
        if let Some((key, used)) = weekly {
            next["wallet"]["events"][&key] = json!(used);
        }
    }
    let mut receipt = json!({"requestId":request_id,"pkg":id,"total":price,"ngoc":ngoc,"khoa":khoa,"first":first,"at":now});
    if let Some(until) = until {
        receipt["cardUntil"] = json!(until);
    }
    if let Some(items) = entry["items"].as_array() {
        if let Some(mail) = next.get("mail") {
            ensure!(mail.is_array(), "Dữ liệu hộp thư không hợp lệ.");
        }
        if next.get("mail").is_none() {
            next["mail"] = json!([]);
        }
        let mail_id = format!("pack:{request_id}");
        ensure!(
            !next["mail"]
                .as_array()
                .unwrap()
                .iter()
                .any(|m| m["id"] == mail_id),
            "Mã thư đã tồn tại."
        );
        let attachments: Vec<Value> = items
            .iter()
            .map(|item| json!({"id":item["id"],"qty":item["qty"],"bound":false}))
            .collect();
        let title = entry["name"].as_str().unwrap_or(id);
        next["mail"].as_array_mut().unwrap().push(json!({"id":mail_id,"from":"Trân Bảo Các","subject":title,"body":title,"at":now,"read":false,"claimed":false,"items":attachments}));
        receipt["mailId"] = json!(mail_id);
    }
    if next.get("shop").is_none() {
        next["shop"] = json!({});
    }
    if next["shop"].get("packReceipts").is_none() {
        next["shop"]["packReceipts"] = json!({});
    }
    next["shop"]["packReceipts"][&request_id] = receipt.clone();
    *ch = next;
    Ok(receipt)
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
            let ch = db
                .characters
                .get_mut(&account_id)
                .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
            let receipt = purchase(state, ch, data, now)?;
            Ok((ch.clone(), receipt))
        })
        .await;
    match result {
        Ok((ch, receipt)) => {
            send_room_msg(tx, "wallet", ch["wallet"].clone());
            if receipt.get("mailId").is_some() {
                let list = ch["mail"].clone();
                let unread = list
                    .as_array()
                    .map(|rows| rows.iter().filter(|m| m["read"] != true).count())
                    .unwrap_or(0);
                send_room_msg(tx, "mail", json!({"unread":unread,"list":list}));
            }
            send_room_msg(tx, "me", ch);
            send_room_msg(tx, "packReceipt", receipt);
        }
        Err(error) => reject_action(tx, &error.to_string()),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn character() -> Value {
        json!({"inventory":[],"wallet":{"phieu":100_000,"ngoc":0,"khoa":0,"topupVnd":20_000,"topupN":1,"firstPkgs":[],"events":{},"cardUntil":0}})
    }
    fn request(id: &str, receipt: &str) -> Value {
        json!({"pkg":id,"requestId":receipt})
    }
    fn packets(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
        std::iter::from_fn(|| rx.try_recv().ok())
            .map(|p| serde_json::from_str(&p).unwrap())
            .collect()
    }

    #[test]
    fn every_public_pack_uses_catalog_cost_and_exact_first_repeat_rewards() {
        let state = crate::state::test_support::state();
        let mut count = 0;
        for (id, entry) in packages(&state).unwrap() {
            count += 1;
            let mut ch = character();
            let first = purchase(&state, &mut ch, &request(id, "first-purchase"), 1_000).unwrap();
            let ordinary = entry.get("cardDays").is_none()
                && entry["life"] != true
                && entry.get("items").is_none();
            assert_eq!(first["first"], ordinary, "{id}");
            assert_eq!(
                ch["wallet"]["phieu"],
                100_000 - entry["phieu"].as_i64().unwrap(),
                "{id}"
            );
            assert_eq!(
                first["ngoc"],
                if ordinary {
                    entry["ngoc"].as_i64().unwrap()
                } else {
                    entry["ngoc"].as_i64().unwrap() + entry["bonus"].as_i64().unwrap()
                },
                "{id}"
            );
            assert_eq!(
                first["khoa"],
                if ordinary {
                    entry["ngoc"].as_i64().unwrap()
                } else {
                    0
                },
                "{id}"
            );
            assert_eq!(ch["wallet"]["topupVnd"], 20_000);
            assert_eq!(ch["wallet"]["topupN"], 1);
            if entry["life"] == true {
                let before = ch.clone();
                assert!(purchase(&state, &mut ch, &request(id, "repeat-purchase"), 2_000).is_err());
                assert_eq!(ch, before);
            } else {
                let repeat =
                    purchase(&state, &mut ch, &request(id, "repeat-purchase"), 2_000).unwrap();
                assert_eq!(repeat["first"], false);
                assert_eq!(
                    repeat["ngoc"],
                    entry["ngoc"].as_i64().unwrap() + entry["bonus"].as_i64().unwrap()
                );
                assert_eq!(repeat["khoa"], 0);
            }
        }
        assert_eq!(count, 16);
        let mut ch = character();
        assert_eq!(
            purchase(&state, &mut ch, &request("p50", "normal-001"), 0).unwrap()["ngoc"],
            250
        );
        assert_eq!(ch["wallet"]["khoa"], 250);
        assert_eq!(
            purchase(&state, &mut ch, &request("p50", "normal-002"), 0).unwrap()["ngoc"],
            262
        );
        // Public client sends only pkg; a replay token is optional.
        purchase(&state, &mut ch, &json!({"pkg":"p20"}), 0).unwrap();
    }

    #[test]
    fn card_duration_extends_and_purchased_items_are_unbound_mail() {
        let state = crate::state::test_support::state();
        let now = 1_800_000_000_000;
        let mut ch = character();
        purchase(&state, &mut ch, &request("cardWeek", "weekly-card1"), now).unwrap();
        assert_eq!(ch["wallet"]["cardUntil"], now + 7 * DAY);
        purchase(
            &state,
            &mut ch,
            &request("card", "monthly-card1"),
            now + DAY,
        )
        .unwrap();
        assert_eq!(ch["wallet"]["cardUntil"], now + 37 * DAY);
        ch["wallet"]["cardUntil"] = json!(now - 1);
        purchase(&state, &mut ch, &request("card", "monthly-card2"), now).unwrap();
        assert_eq!(ch["wallet"]["cardUntil"], now + 30 * DAY);
        let receipt = purchase(&state, &mut ch, &request("thienDao", "item-pack-01"), now).unwrap();
        assert_eq!(ch["mail"][0]["id"], receipt["mailId"]);
        assert_eq!(
            ch["mail"][0]["items"],
            json!([{"id":"thienDaoTinh","qty":5,"bound":false}])
        );
        assert_eq!(ch["mail"][0]["claimed"], false);
        assert_eq!(ch["inventory"], json!([]));
        assert_eq!(ch["wallet"]["firstPkgs"], json!([]));
        let committed = ch.clone();
        assert_eq!(
            purchase(
                &state,
                &mut ch,
                &request("thienDao", "item-pack-01"),
                now + 1
            )
            .unwrap(),
            receipt
        );
        assert_eq!(ch, committed);
    }

    #[test]
    fn malformed_state_catalog_requests_and_overflow_never_mutate() {
        let mut state = crate::state::test_support::state();
        let original = character();
        for data in [
            json!({}),
            json!({"pkg":true}),
            request("missing", "missing-pack"),
            request("p50", "short"),
            json!({"pkg":"p50","requestId":null}),
        ] {
            let mut ch = original.clone();
            assert!(purchase(&state, &mut ch, &data, 0).is_err());
            assert_eq!(ch, original);
        }
        for (key, value) in [
            ("phieu", json!(49)),
            ("phieu", json!(1.0)),
            ("ngoc", json!(SAFE)),
            ("khoa", json!(SAFE)),
            ("firstPkgs", json!({})),
            ("events", json!([])),
        ] {
            let mut ch = original.clone();
            ch["wallet"][key] = value;
            let before = ch.clone();
            assert!(
                purchase(&state, &mut ch, &request("p50", "invalid-001"), 0).is_err(),
                "{key}"
            );
            assert_eq!(ch, before);
        }
        let mut ch = original.clone();
        ch["wallet"]["cardUntil"] = json!(SAFE);
        let before = ch.clone();
        assert!(purchase(&state, &mut ch, &request("card", "invalid-card"), 0).is_err());
        assert_eq!(ch, before);
        let mut ch = original.clone();
        ch["mail"] = json!({});
        let before = ch.clone();
        assert!(purchase(&state, &mut ch, &request("thienDao", "invalid-mail"), 0).is_err());
        assert_eq!(ch, before);
        let mut ch = original.clone();
        let data = json!({"pkg":"p50","requestId":"forged-reward","phieu":0,"ngoc":999999,"items":[{"id":"thienDaoTinh","qty":999999}],"qty":99999});
        purchase(&state, &mut ch, &data, 0).unwrap();
        assert_eq!(ch["wallet"]["phieu"], 99_950);
        assert_eq!(ch["wallet"]["ngoc"], 250);
        assert!(ch.get("mail").is_none());
        let before = ch.clone();
        assert!(purchase(&state, &mut ch, &request("p20", "forged-reward"), 0).is_err());
        assert_eq!(ch, before);
        Arc::get_mut(&mut state).unwrap().mechanics_raw["topupPackages"]["p50"]["phieu"] =
            json!(-1);
        let mut ch = original.clone();
        assert!(purchase(&state, &mut ch, &request("p50", "bad-catalog1"), 0).is_err());
        assert_eq!(ch, original);
    }

    #[test]
    fn weekly_pack_cap_uses_public_monday_key_and_preserves_old_counters() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["topupPackages"]["thienDao"]["week"] =
            json!(1);
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T16:59:59Z")
            .unwrap()
            .timestamp_millis();
        let mut ch = character();
        purchase(&state, &mut ch, &request("thienDao", "week-pack-1"), now).unwrap();
        assert_eq!(ch["wallet"]["events"]["pw:thienDao:W2026-11-23"], 1);
        let before = ch.clone();
        assert!(purchase(&state, &mut ch, &request("thienDao", "week-pack-2"), now).is_err());
        assert_eq!(ch, before);
        purchase(
            &state,
            &mut ch,
            &request("thienDao", "week-pack-3"),
            now + 1_000,
        )
        .unwrap();
        assert_eq!(ch["wallet"]["events"]["pw:thienDao:W2026-11-30"], 1);
        assert_eq!(ch["mail"].as_array().unwrap().len(), 2);
    }

    #[tokio::test]
    async fn failed_commit_has_no_debit_mail_or_success_then_retry_and_restart_are_once() {
        let state = crate::state::test_support::state();
        state.db.write().await.characters.insert(1, character());
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let disk = tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap();
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        let (tx, mut rx) = mpsc::unbounded_channel();
        let data = request("thienDao", "durable-pack1");
        buy(&state, 1, &tx, &data).await;
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(
            tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
            disk
        );
        assert!(!packets(&mut rx).iter().any(|p| matches!(
            p["type"].as_str(),
            Some("wallet" | "me" | "mail" | "packReceipt")
        )));
        tokio::fs::remove_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        buy(&state, 1, &tx, &data).await;
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["wallet"]["phieu"], 99_900);
        assert_eq!(committed["mail"].as_array().unwrap().len(), 1);
        assert!(packets(&mut rx)
            .iter()
            .any(|p| p["type"] == "mail" && p["data"]["list"][0]["items"][0]["bound"] == false));
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        buy(&restored, 1, &tx, &data).await;
        assert_eq!(restored.db.read().await.characters[&1], committed);
    }

    #[tokio::test]
    async fn concurrent_first_purchase_replays_and_lifetime_survive_reload() {
        let state = crate::state::test_support::state();
        state.db.write().await.characters.insert(1, character());
        let (tx, mut rx) = mpsc::unbounded_channel();
        let data = request("p50", "concurrent-01");
        tokio::join!(buy(&state, 1, &tx, &data), buy(&state, 1, &tx, &data));
        let ch = state.db.read().await.characters[&1].clone();
        assert_eq!(ch["wallet"]["phieu"], 99_950);
        assert_eq!(ch["wallet"]["ngoc"], 250);
        assert_eq!(ch["wallet"]["khoa"], 250);
        assert_eq!(ch["wallet"]["firstPkgs"], json!(["p50"]));
        assert_eq!(
            packets(&mut rx)
                .iter()
                .filter(|p| p["type"] == "packReceipt")
                .count(),
            2
        );
        let a = request("cardLife", "life-receipt1");
        let b = request("cardLife", "life-receipt2");
        tokio::join!(buy(&state, 1, &tx, &a), buy(&state, 1, &tx, &b));
        assert_eq!(
            packets(&mut rx)
                .iter()
                .filter(|p| p["type"] == "packReceipt")
                .count(),
            1
        );
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["wallet"]["events"]["life:cardLife"], 1);
        assert_eq!(committed["wallet"]["phieu"], 99_650);
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        buy(&restored, 1, &tx, &request("cardLife", "life-receipt3")).await;
        assert_eq!(restored.db.read().await.characters[&1], committed);
        assert!(!packets(&mut rx).iter().any(|p| p["type"] == "packReceipt"));
    }

    #[tokio::test]
    async fn concurrent_distinct_purchases_cannot_spend_the_same_remaining_phieu() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["wallet"]["phieu"] = json!(50);
        state.db.write().await.characters.insert(1, ch);
        let (tx, mut rx) = mpsc::unbounded_channel();
        let a = request("p50", "balance-race1");
        let b = request("p50", "balance-race2");
        tokio::join!(buy(&state, 1, &tx, &a), buy(&state, 1, &tx, &b));
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["wallet"]["phieu"], 0);
        assert_eq!(committed["wallet"]["ngoc"], 250);
        assert_eq!(committed["wallet"]["khoa"], 250);
        assert_eq!(
            committed["shop"]["packReceipts"].as_object().unwrap().len(),
            1
        );
        assert_eq!(
            packets(&mut rx)
                .iter()
                .filter(|p| p["type"] == "packReceipt")
                .count(),
            1
        );
        assert_eq!(
            AppState::load(state.base_dir.clone())
                .unwrap()
                .db
                .read()
                .await
                .characters[&1],
            committed
        );
    }
}
