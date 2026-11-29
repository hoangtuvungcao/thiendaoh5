use super::inventory_smith::insert_owned_item;
use super::inventory_smith::{character_level, hourly_linh_thach};
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use rand::Rng;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::mpsc;

const LT_EXCHANGE_PRICE: i64 = 500;
const LT_EXCHANGE_MAX_LINH_THACH: i64 = 1_000_000_000_000;

fn lt_exchange_multiplier(roll: u32) -> i64 {
    match roll {
        0..=69 => 110,
        70..=96 => 120,
        97..=98 => 150,
        _ => 200,
    }
}

fn lt_exchange_cap(state: &AppState, ch: &Value) -> i64 {
    let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0).max(0);
    let vip = state.mechanics_raw["vipLevels"]
        .as_array()
        .map(|levels| {
            levels
                .iter()
                .enumerate()
                .rev()
                .find(|(_, level)| level["need"].as_i64().is_some_and(|need| need <= paid))
                .map(|(index, _)| index as i64)
                .unwrap_or(0)
        })
        .unwrap_or(0);
    10 + vip
}

fn lt_exchange_base(ch: &Value) -> anyhow::Result<i64> {
    let gain = (LT_EXCHANGE_PRICE as f64 / 100.0 * hourly_linh_thach(character_level(ch)) / 100.0)
        .round() as i64
        * 100;
    anyhow::ensure!(gain > 0, "Phần thưởng không hợp lệ.");
    Ok(gain)
}

fn lt_exchange_view(
    state: &AppState,
    account_id: u64,
    ch: &Value,
    now: i64,
) -> anyhow::Result<Value> {
    let day = activity_day(now);
    let saved_day = ch["ltExchange"]["day"].as_str().unwrap_or("");
    let used = if saved_day == day {
        ch["ltExchange"]["used"]
            .as_i64()
            .unwrap_or(0)
            .clamp(0, i64::MAX)
    } else {
        0
    };
    Ok(json!({
        "aid": account_id,
        "day": day,
        "used": used,
        "cap": lt_exchange_cap(state, ch),
        "base": lt_exchange_base(ch)?,
        "price": LT_EXCHANGE_PRICE
    }))
}

fn lt_exchange_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    account_id: u64,
    data: &Value,
    now: i64,
) -> anyhow::Result<Value> {
    let request_id = data["requestId"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Mã yêu cầu không hợp lệ."))?;
    let request_uuid = uuid::Uuid::parse_str(request_id)
        .map_err(|_| anyhow::anyhow!("Mã yêu cầu không hợp lệ."))?;
    anyhow::ensure!(
        request_uuid.get_version_num() == 4,
        "Mã yêu cầu không hợp lệ."
    );
    anyhow::ensure!(request_id.len() <= 64, "Mã yêu cầu không hợp lệ.");
    let pay = data["pay"]
        .as_str()
        .filter(|pay| matches!(*pay, "ngoc" | "khoa"))
        .ok_or_else(|| anyhow::anyhow!("Loại tiền không hợp lệ."))?;
    let ch = db
        .characters
        .get_mut(&account_id)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
    let day = activity_day(now);
    let cap = lt_exchange_cap(state, ch);
    let base = lt_exchange_base(ch)?;
    let saved_day = ch["ltExchange"]["day"].as_str().unwrap_or("").to_string();
    let used = if saved_day == day {
        ch["ltExchange"]["used"].as_i64().unwrap_or(0).clamp(0, cap)
    } else {
        0
    };
    if let Some(receipt) = ch["ltExchange"]["receipts"].get(request_id) {
        anyhow::ensure!(receipt["pay"] == pay, "Mã yêu cầu đã được sử dụng.");
        let state_view = json!({
            "aid": account_id,
            "day": day,
            "used": used,
            "cap": cap,
            "base": base,
            "price": LT_EXCHANGE_PRICE
        });
        return Ok(json!({
            "requestId": request_id,
            "result": receipt["result"].clone(),
            "state": state_view,
            "wallet": ch["wallet"].clone(),
            "linhThach": ch["linhThach"].as_i64().unwrap_or(0)
        }));
    }
    anyhow::ensure!(used < cap, "Đã hết lượt đổi hôm nay.");
    let balance = ch["wallet"][pay]
        .as_i64()
        .filter(|value| *value >= 0)
        .ok_or_else(|| anyhow::anyhow!("Số dư không hợp lệ."))?;
    anyhow::ensure!(balance >= LT_EXCHANGE_PRICE, "Không đủ tiền.");
    let ordinary = ch["linhThach"]
        .as_i64()
        .filter(|value| *value >= 0)
        .ok_or_else(|| anyhow::anyhow!("Số dư linh thạch không hợp lệ."))?;
    let mult = lt_exchange_multiplier(rand::thread_rng().gen_range(0..100));
    let total = base
        .checked_mul(mult)
        .and_then(|value| value.checked_div(100))
        .ok_or_else(|| anyhow::anyhow!("Phần thưởng quá lớn."))?;
    let next_lt = ordinary
        .checked_add(total)
        .filter(|value| *value <= LT_EXCHANGE_MAX_LINH_THACH)
        .ok_or_else(|| anyhow::anyhow!("Linh thạch đã đầy."))?;
    if !ch["wallet"].is_object() {
        ch["wallet"] = json!({});
    }
    ch["wallet"][pay] = json!(balance - LT_EXCHANGE_PRICE);
    if pay == "ngoc" {
        super::liveops::record_spend(state, ch, LT_EXCHANGE_PRICE, now);
    }
    ch["linhThach"] = json!(next_lt);
    if !ch["ltExchange"].is_object() {
        ch["ltExchange"] = json!({});
    }
    ch["ltExchange"]["day"] = json!(day);
    ch["ltExchange"]["used"] = json!(used + 1);
    if !ch["ltExchange"]["receipts"].is_object() {
        ch["ltExchange"]["receipts"] = json!({});
    }
    let result = json!({"base":base,"mult":mult,"total":total});
    ch["ltExchange"]["receipts"][request_id] = json!({"pay":pay,"result":result});
    let state_view = json!({
        "aid": account_id,
        "day": day,
        "used": used + 1,
        "cap": cap,
        "base": base,
        "price": LT_EXCHANGE_PRICE
    });
    Ok(json!({
        "requestId": request_id,
        "result": result,
        "state": state_view,
        "wallet": ch["wallet"].clone(),
        "linhThach": next_lt
    }))
}

#[path = "social_activities.rs"]
mod activities;
#[path = "activity_rewards.rs"]
pub(crate) mod activity_rewards;
#[path = "social_tournament.rs"]
pub(crate) mod tournament;
#[path = "guild_siege.rs"]
pub(crate) mod guild_siege;
#[path = "social_market_history.rs"]
mod market_history;
#[path = "social_utilities.rs"]
mod utilities;
#[path = "social_world.rs"]
mod world;

pub(crate) use activities::activity_instance;

pub(crate) fn valid_quiz_courtyard(db: &PersistentDb, ch: &Value, instance: &str) -> bool {
    utilities::valid_quiz_courtyard(db, ch, instance)
}

pub(crate) async fn tick_activities(
    state: &Arc<AppState>,
    room: &Arc<tokio::sync::RwLock<crate::state::MapRoom>>,
    now: i64,
) {
    utilities::tick(state, room, now).await;
    super::social_wedding::tick(state, room, now).await;
    super::tong_van::tick(state, room, now).await;
    activities::tick_activities(state, room, now).await;
}
pub(crate) fn activity_day(now: i64) -> String {
    world::day(now)
}
pub(crate) fn finish_tournament_round(
    state: &AppState,
    ch: &mut Value,
    win: bool,
    now: i64,
) -> anyhow::Result<Value> {
    activities::finish_tournament_round(state, ch, win, now)
}
pub(crate) fn record_pvp_kill(
    state: &AppState,
    db: &mut PersistentDb,
    killer: u64,
    victim: u64,
    now: i64,
) -> bool {
    let previous_claim = db
        .characters
        .get(&killer)
        .and_then(|ch| ch["svBountyKills"][victim.to_string()].as_i64());
    if let Err(error) = world::bounty_kill(state, db, killer, victim, now) {
        tracing::warn!("Cannot settle bounty: {error}");
    }
    activities::record_pvp_kill(db, killer, victim, now);
    db.characters
        .get(&killer)
        .and_then(|ch| ch["svBountyKills"][victim.to_string()].as_i64())
        .is_some_and(|at| at == now && previous_claim != Some(at))
}

fn currency_delta(state: &AppState, ch: &mut Value, cur: &str, delta: i64) -> anyhow::Result<()> {
    if cur == "td" {
        if delta >= 0 {
            if delta > 0 {
                insert_owned_item(state, ch, json!({"id":"thienDaoTinh","qty":delta}))
                    .map_err(anyhow::Error::msg)?;
            }
            return Ok(());
        }
        let amount = delta
            .checked_neg()
            .ok_or_else(|| anyhow::anyhow!("Số tiền không hợp lệ."))?;
        let inv = ch["inventory"]
            .as_array_mut()
            .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
        let total = inv
            .iter()
            .filter(|s| {
                s["id"] == "thienDaoTinh"
                    && !s["bound"].as_bool().unwrap_or(false)
                    && !s["locked"].as_bool().unwrap_or(false)
            })
            .fold(0_i64, |n, s| {
                n.saturating_add(s["qty"].as_i64().unwrap_or(1).max(0))
            });
        anyhow::ensure!(total >= amount, "Không đủ Thiên Đạo Tinh không khóa.");
        let mut left = amount;
        for slot in inv.iter_mut().filter(|s| {
            s["id"] == "thienDaoTinh"
                && !s["bound"].as_bool().unwrap_or(false)
                && !s["locked"].as_bool().unwrap_or(false)
        }) {
            let own = slot["qty"].as_i64().unwrap_or(1);
            let taken = own.min(left);
            slot["qty"] = json!(own - taken);
            left -= taken;
        }
        inv.retain(|s| s["qty"].as_i64().unwrap_or(1) > 0);
    } else {
        let key = match cur {
            "ngoc" => "ngoc",
            "ltt" => "ltThuong",
            _ => anyhow::bail!("Tiền tệ không hợp lệ."),
        };
        let next = ch["wallet"][key]
            .as_i64()
            .unwrap_or(0)
            .checked_add(delta)
            .ok_or_else(|| anyhow::anyhow!("Số dư quá lớn."))?;
        anyhow::ensure!(next >= 0, "Không đủ tiền.");
        if !ch["wallet"].is_object() {
            ch["wallet"] = json!({});
        }
        ch["wallet"][key] = json!(next);
    }
    Ok(())
}

// Public ltThuong-DZjl0YZl.js / shopExtra-DQyxN9uL.js: an integer
// amount from the existing unbound wallet becomes ordinary LT exactly 1:1.
// There is no reverse command, fee, item reward, or client-supplied balance.
fn convert_lt_thuong(
    db: &mut PersistentDb,
    account_id: u64,
    data: &Value,
) -> anyhow::Result<Value> {
    let amount = data["amount"]
        .as_i64()
        .filter(|amount| *amount > 0)
        .ok_or_else(|| anyhow::anyhow!("Số lượng linh thạch phải là số nguyên dương."))?;
    let ch = db
        .characters
        .get_mut(&account_id)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
    let trial = match &ch["trial"] {
        Value::Null => false,
        Value::Bool(value) => *value,
        Value::Number(value) => value.as_f64().is_some_and(|value| value != 0.0),
        Value::String(value) => !value.is_empty(),
        Value::Array(_) | Value::Object(_) => true,
    };
    anyhow::ensure!(!trial, "Đang thí luyện, không thể đổi linh thạch.");
    let balance = |value: &Value| -> anyhow::Result<i64> {
        if value.is_null() {
            return Ok(0);
        }
        value
            .as_i64()
            .filter(|value| *value >= 0)
            .ok_or_else(|| anyhow::anyhow!("Số dư linh thạch không hợp lệ."))
    };
    let available = balance(&ch["wallet"]["ltThuong"])?;
    let ordinary = balance(&ch["linhThach"])?;
    anyhow::ensure!(available >= amount, "Không đủ linh thạch thường.");
    let next = ordinary
        .checked_add(amount)
        .ok_or_else(|| anyhow::anyhow!("Số dư linh thạch quá lớn."))?;
    // Validate both sides before changing either. The caller holds the save
    // and database write locks until the durable snapshot succeeds.
    ch["wallet"]["ltThuong"] = json!(available - amount);
    ch["linhThach"] = json!(next);
    Ok(json!({"wallet":ch["wallet"],"linhThach":next}))
}

async fn convert_lt_thuong_persisted(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
) -> anyhow::Result<Value> {
    let session = state
        .active_sessions
        .get(&account_id)
        .map(|session| session.value().clone())
        .ok_or_else(|| anyhow::anyhow!("Phiên đăng nhập đã thay đổi."))?;
    let rooms = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect::<Vec<_>>();
    let mut actor = None;
    for room in rooms {
        let room = room.read().await;
        if let Some(player) = room
            .players
            .get(&session)
            .filter(|p| p.account_id == account_id)
        {
            anyhow::ensure!(
                player.tx.same_channel(tx) && !tx.is_closed(),
                "Phiên đăng nhập đã thay đổi."
            );
            // Public command policy is `free`: alive, no breakthrough or
            // tribulation, no trial. Meditation/casting/stun alone do not block.
            anyhow::ensure!(
                player.hp > 0 && player.dead_at == 0 && player.action != "dead",
                "Không thể đổi linh thạch khi đã tử trận."
            );
            anyhow::ensure!(
                !matches!(player.action.as_str(), "breakthrough" | "tribulation"),
                "Đang bận, không thể đổi linh thạch."
            );
            actor = Some(());
            break;
        }
    }
    anyhow::ensure!(actor.is_some(), "Đạo hữu không trực tuyến.");
    // Release room locks before taking the database/save locks. Recheck the
    // canonical session inside the transaction, including after lock waits.
    state
        .mutate_persisted(|db| {
            anyhow::ensure!(
                state
                    .active_sessions
                    .get(&account_id)
                    .is_some_and(|current| current.value() == &session),
                "Phiên đăng nhập đã thay đổi."
            );
            convert_lt_thuong(db, account_id, data)
        })
        .await
}

fn market_transaction(
    state: &AppState,
    db: &mut PersistentDb,
    account_id: u64,
    msg: &str,
    data: &Value,
    now: i64,
) -> anyhow::Result<Value> {
    anyhow::ensure!(
        db.characters.contains_key(&account_id),
        "Không tìm thấy nhân vật."
    );
    if msg == "marketSell" {
        let uid = data["uid"]
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("UID không hợp lệ."))?;
        let qty = data["qty"].as_i64().unwrap_or(1);
        let lots = data["n"].as_i64().unwrap_or(1);
        let unit = data["unit"].as_i64().unwrap_or(0);
        let hours = data["hours"].as_i64().unwrap_or(24);
        let cur = data["cur"].as_str().unwrap_or("ngoc");
        let max_unit = match cur {
            "ngoc" => 1_000_000,
            "td" => 9_999,
            "ltt" => 100_000_000,
            _ => anyhow::bail!("Tiền tệ không hợp lệ."),
        };
        anyhow::ensure!(
            [12, 24, 48].contains(&hours)
                && (1..=999).contains(&qty)
                && (1..=20).contains(&lots)
                && (1..=max_unit).contains(&unit),
            "Giá, thời gian hoặc số lượng không hợp lệ."
        );
        let ch = db.characters.get_mut(&account_id).unwrap();
        let paid = ch["wallet"]["topupVnd"].as_i64().unwrap_or(0);
        let extra = state.mechanics_raw["vipLevels"]
            .as_array()
            .and_then(|a| {
                a.iter()
                    .rev()
                    .find(|v| v["need"].as_i64().unwrap_or(i64::MAX) <= paid)
            })
            .and_then(|v| v["marketSlots"].as_i64())
            .unwrap_or(0);
        let listed = db
            .market_listings
            .iter()
            .filter(|row| row["sellerId"].as_u64() == Some(account_id))
            .count();
        anyhow::ensure!(
            listed + lots as usize <= (10 + extra) as usize,
            "Đã hết ô ký gửi."
        );
        let inv = ch["inventory"]
            .as_array_mut()
            .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
        let pos = inv
            .iter()
            .position(|s| s["uid"].as_str() == Some(uid))
            .ok_or_else(|| anyhow::anyhow!("Không sở hữu vật phẩm."))?;
        let item = inv[pos].clone();
        let id = item["id"].as_str().unwrap_or("");
        let def = state
            .items_catalog
            .get(id)
            .ok_or_else(|| anyhow::anyhow!("Vật phẩm không hợp lệ."))?;
        anyhow::ensure!(
            def["kind"] != "quest"
                && !def["event"].as_bool().unwrap_or(false)
                && def["event"].as_str().is_none()
                && !def["noTrade"].as_bool().unwrap_or(false)
                && !def["keep"].as_bool().unwrap_or(false)
                && id != "macNgoc"
                && !id.starts_with("macNgoc_"),
            "Vật phẩm không thể giao dịch."
        );
        anyhow::ensure!(
            !item["locked"].as_bool().unwrap_or(false)
                && !item["bound"].as_bool().unwrap_or(false)
                && item["plus"].as_i64().unwrap_or(0) == 0
                && item["star"].as_i64().unwrap_or(0) == 0
                && !item["sock"]
                    .as_array()
                    .is_some_and(|a| a.iter().any(|s| !s.is_null() && s != "")),
            "Vật phẩm đang khóa, đã gia công hoặc gắn ngọc."
        );
        anyhow::ensure!(
            cur != "td" || id != "thienDaoTinh",
            "Không thể ký gửi bằng chính vật phẩm này."
        );
        anyhow::ensure!(
            def["kind"] != "gear" || item["q"].as_i64().unwrap_or(0) > 0,
            "Trang bị Phàm không thể ký gửi."
        );
        anyhow::ensure!(
            def["stack"].as_i64().unwrap_or(1) > 1 || (qty == 1 && lots == 1),
            "Vật phẩm không thể chia chồng."
        );
        let count = qty
            .checked_mul(lots)
            .ok_or_else(|| anyhow::anyhow!("Số lượng quá lớn."))?;
        let own = item["qty"].as_i64().unwrap_or(1);
        anyhow::ensure!(own >= count, "Không đủ vật phẩm.");
        if own == count {
            inv.remove(pos);
        } else {
            inv[pos]["qty"] = json!(own - count);
        }
        let total = unit
            .checked_mul(qty)
            .ok_or_else(|| anyhow::anyhow!("Giá quá lớn."))?;
        let seller = ch["name"].as_str().unwrap_or("Đạo Hữu").to_string();
        for _ in 0..lots {
            let mut listed_item = item.clone();
            listed_item["qty"] = json!(qty);
            listed_item["uid"] = json!(uuid::Uuid::new_v4().to_string());
            db.market_listings.push(json!({"id":uuid::Uuid::new_v4().to_string(),"sellerId":account_id,"seller":seller,"item":listed_item,"cur":cur,"unit":unit,"total":total,"created":now,"expires":now + hours * 3_600_000}));
        }
        return Ok(ch.clone());
    }
    let listing_id = data["id"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Mã ký gửi không hợp lệ."))?;
    let pos = db
        .market_listings
        .iter()
        .position(|s| s["id"].as_str() == Some(listing_id))
        .ok_or_else(|| anyhow::anyhow!("Vật phẩm đã được mua hoặc thu hồi."))?;
    let row = db.market_listings[pos].clone();
    let seller_id = row["sellerId"]
        .as_u64()
        .ok_or_else(|| anyhow::anyhow!("Chủ ký gửi không hợp lệ."))?;
    if msg == "marketCancel" {
        anyhow::ensure!(
            seller_id == account_id,
            "Không thể thu hồi vật phẩm của người khác."
        );
        let ch = db.characters.get_mut(&account_id).unwrap();
        insert_owned_item(state, ch, row["item"].clone()).map_err(anyhow::Error::msg)?;
        let snapshot = ch.clone();
        db.market_listings.remove(pos);
        return Ok(snapshot);
    }
    anyhow::ensure!(
        seller_id != account_id,
        "Không thể mua vật phẩm của chính mình."
    );
    anyhow::ensure!(
        row["expires"].as_i64().is_some_and(|n| n > now),
        "Ký gửi đã hết hạn."
    );
    let cur = row["cur"]
        .as_str()
        .ok_or_else(|| anyhow::anyhow!("Tiền tệ không hợp lệ."))?;
    let price = row["total"]
        .as_i64()
        .filter(|n| *n > 0)
        .ok_or_else(|| anyhow::anyhow!("Giá không hợp lệ."))?;
    let ch = db.characters.get_mut(&account_id).unwrap();
    currency_delta(state, ch, cur, -price)?;
    insert_owned_item(state, ch, row["item"].clone()).map_err(anyhow::Error::msg)?;
    // Public tax rule: floor(10%) for wallet currencies, ceil for TD.
    let tax = price / 10 + i64::from(cur == "td" && price % 10 != 0);
    let seller = db
        .characters
        .get_mut(&seller_id)
        .ok_or_else(|| anyhow::anyhow!("Không tìm thấy người bán."))?;
    currency_delta(state, seller, cur, price - tax)?;
    if cur == "ngoc" {
        crate::systems::liveops::record_market_sale(state, seller, price - tax, now);
    }
    crate::systems::liveops::record_progress(state, seller, "market", 1, now);
    let buyer = db.characters.get_mut(&account_id).unwrap();
    crate::systems::liveops::record_progress(state, buyer, "market", 1, now);
    let snapshot = buyer.clone();
    market_history::record(db, &row, now);
    db.market_listings.remove(pos);
    Ok(snapshot)
}

fn market_rows(
    state: &AppState,
    listings: &[Value],
    account_id: u64,
    data: &Value,
    mine_only: bool,
) -> Value {
    let wanted_ids: std::collections::HashSet<&str> = data
        .get("ids")
        .and_then(Value::as_array)
        .into_iter()
        .flatten()
        .filter_map(Value::as_str)
        .collect();
    let kind = data.get("kind").and_then(Value::as_str).unwrap_or("");
    let slot = data.get("slot").and_then(Value::as_str).unwrap_or("");
    let sect = data.get("sect").and_then(Value::as_str).unwrap_or("");
    let cur = data.get("cur").and_then(Value::as_str).unwrap_or("all");
    let tier = data.get("tier").and_then(Value::as_i64).unwrap_or(0);
    let min_q = data.get("minQ").and_then(Value::as_i64).unwrap_or(0);
    let mut rows: Vec<Value> = listings
        .iter()
        .filter(|listing| {
            let owner = listing["sellerId"].as_u64() == Some(account_id);
            let item = &listing["item"];
            let item_id = item["id"].as_str().unwrap_or("");
            let item_def = state.items_catalog.get(item_id);
            let listing_cur = listing["cur"].as_str().unwrap_or("ngoc");
            let listing_tier = item_def
                .and_then(|definition| definition["tier"].as_i64())
                .unwrap_or(0);
            let listing_kind = item_def
                .and_then(|definition| definition["kind"].as_str())
                .unwrap_or("");
            let listing_slot = item_def
                .and_then(|definition| definition["slot"].as_str())
                .unwrap_or("");
            let listing_sect = item_def
                .and_then(|definition| definition["sect"].as_str())
                .unwrap_or("");
            let is_live = mine_only
                || listing["expires"]
                    .as_i64()
                    .is_none_or(|end| end > chrono::Utc::now().timestamp_millis());
            is_live
                && (!mine_only || owner)
                && (mine_only || cur == "all" || listing_cur == cur)
                && (kind.is_empty() || listing_kind == kind)
                && (slot.is_empty() || listing_slot == slot)
                && (tier == 0 || listing_tier == tier)
                && item["q"].as_i64().unwrap_or(0) >= min_q
                && (sect.is_empty() || listing_sect == sect)
                && (wanted_ids.is_empty() || wanted_ids.contains(item_id))
        })
        .cloned()
        .collect();
    match data.get("sort").and_then(Value::as_str).unwrap_or("new") {
        "price" => rows.sort_by_key(|row| row["total"].as_i64().unwrap_or(i64::MAX)),
        "priceDesc" => {
            rows.sort_by_key(|row| std::cmp::Reverse(row["total"].as_i64().unwrap_or(i64::MIN)))
        }
        _ => rows.sort_by(|a, b| b["created"].as_i64().cmp(&a["created"].as_i64())),
    }
    let total = rows.len();
    let page = data
        .get("page")
        .and_then(Value::as_u64)
        .unwrap_or(0)
        .min(10_000) as usize;
    let start = page.saturating_mul(20).min(total);
    let rows: Vec<Value> = rows
        .into_iter()
        .skip(start)
        .take(20)
        .map(|mut row| {
            row["mine"] = json!(row["sellerId"].as_u64() == Some(account_id));
            row
        })
        .collect();
    json!({"rows": rows, "total": total, "page": page, "mine": mine_only})
}

/// Read-only protocol replies remain available. Unsupported transactions fall
/// through to the explicit error in the dispatcher instead of granting rewards.
pub async fn handle_social_economy_message(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg_type: &str,
    data: &Value,
) -> bool {
    if utilities::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if super::social_wedding::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if super::social_bonds::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if msg_type == "ltExchangeInfo" {
        let db = state.db.read().await;
        let Some(ch) = db.characters.get(&account_id) else {
            reject_action(tx, "Không tìm thấy nhân vật.");
            return true;
        };
        match lt_exchange_view(state, account_id, ch, chrono::Utc::now().timestamp_millis()) {
            Ok(view) => {
                let mut info = view;
                info["enabled"] = json!(true);
                send_room_msg(tx, "ltExchangeInfo", info);
            }
            Err(error) => reject_action(tx, &error.to_string()),
        }
        return true;
    }
    if msg_type == "ltExchange" {
        let request_id = data["requestId"].as_str().unwrap_or("");
        let outcome = state
            .mutate_persisted(|db| {
                lt_exchange_transaction(
                    state,
                    db,
                    account_id,
                    data,
                    chrono::Utc::now().timestamp_millis(),
                )
            })
            .await;
        match outcome {
            Ok(snapshot) => {
                send_room_msg(tx, "wallet", snapshot["wallet"].clone());
                send_room_msg(tx, "me", json!({"linhThach":snapshot["linhThach"]}));
                send_room_msg(
                    tx,
                    "ltExchange",
                    json!({
                        "requestId":snapshot["requestId"],
                        "status":"ok",
                        "state":snapshot["state"],
                        "result":snapshot["result"]
                    }),
                );
            }
            Err(error) => {
                send_room_msg(
                    tx,
                    "ltExchange",
                    json!({"requestId":request_id,"status":"error"}),
                );
                reject_action(tx, &error.to_string());
            }
        }
        return true;
    }
    if super::liveops::handle_message(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if super::tong_van::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if activities::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if world::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if msg_type == "ltThuongConvert" {
        match convert_lt_thuong_persisted(state, account_id, tx, data).await {
            Ok(snapshot) => {
                // The client stores wallet separately; `me` is a merge patch.
                // Publish success only after both balances have been saved.
                send_room_msg(tx, "wallet", snapshot["wallet"].clone());
                send_room_msg(tx, "me", json!({"linhThach":snapshot["linhThach"]}));
            }
            Err(error) => reject_action(tx, &error.to_string()),
        }
        return true;
    }
    if super::social_trade::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if super::social_relationships::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if super::arena::handle(state, account_id, tx, msg_type, data).await {
        return true;
    }
    if matches!(msg_type, "marketSell" | "marketBuy" | "marketCancel") {
        let seller_id = if msg_type == "marketBuy" {
            state
                .db
                .read()
                .await
                .market_listings
                .iter()
                .find(|row| row["id"] == data["id"])
                .and_then(|row| row["sellerId"].as_u64())
        } else {
            None
        };
        let outcome = state
            .mutate_persisted_finalized(
                |db| {
                    market_transaction(
                        state,
                        db,
                        account_id,
                        msg_type,
                        data,
                        chrono::Utc::now().timestamp_millis(),
                    )
                },
                |db, ch| *ch = db.characters[&account_id].clone(),
            )
            .await;
        match outcome {
            Ok(snapshot) => {
                send_room_msg(tx, "wallet", snapshot["wallet"].clone());
                send_room_msg(tx, "me", snapshot);
                let db = state.db.read().await;
                send_room_msg(
                    tx,
                    "market",
                    market_history::view(state, &db, account_id, &json!({}), true),
                );
                send_room_msg(
                    tx,
                    "market",
                    market_history::view(state, &db, account_id, &json!({}), false),
                );
                let seller_snapshot = seller_id.and_then(|id| db.characters.get(&id).cloned());
                drop(db);
                // Sales settle even while the seller is offline. Connected
                // sellers also receive their persisted balance immediately.
                if let (Some(seller_id), Some(seller)) = (seller_id, seller_snapshot) {
                    for room_ref in state.rooms.iter() {
                        let room = room_ref.value().read().await;
                        for player in room.players.values().filter(|p| p.account_id == seller_id) {
                            send_room_msg(&player.tx, "me", seller.clone());
                            send_room_msg(&player.tx, "wallet", seller["wallet"].clone());
                        }
                    }
                }
            }
            Err(error) => reject_action(tx, &error.to_string()),
        }
        return true;
    }
    let (kind, payload) = match msg_type {
        "marketPrice" => {
            let id = data["id"].as_str().unwrap_or("");
            let q = data["q"].as_i64().unwrap_or(0);
            let cur = data["cur"].as_str().unwrap_or("ngoc");
            let key = format!(
                "{}|{}{}",
                id,
                q,
                if cur == "td" || cur == "ltt" {
                    format!("|{cur}")
                } else {
                    String::new()
                }
            );
            let db = state.db.read().await;
            let median = market_history::median(state, &db, id, q, cur);
            ("marketPrice", json!({"key":key,"med":median}))
        }
        "marketSearch" | "marketMine" => {
            let db = state.db.read().await;
            let mine_only = msg_type == "marketMine";
            (
                "market",
                market_history::view(state, &db, account_id, data, mine_only),
            )
        }
        "lfgList" => ("lfg", json!({"list":[]})),
        "friendList" => ("friends", json!({"list":[],"reqs":[]})),
        "bountyList" => ("bounties", json!({"list":[]})),
        "mentorBoard" => ("mentorBoard", json!({"list":[]})),
        "partnerInfo" => ("partner", Value::Null),
        "vaultInfo" => (
            "vaults",
            json!({"list":[],"done":{},"sweep":{},"open":false}),
        ),
        "tinhVucInfo" => ("tinhVuc", json!({"open":false,"signed":false})),
        "hoangLangInfo" => ("hoangLang", json!({"open":false,"floor":0})),
        "thiDauInfo" => ("thiDau", json!({"open":false})),
        "tongVanList" => ("tongVanList", json!({"list":[]})),
        "shopInfo" => {
            super::shop::send_info(state, account_id, tx).await;
            return true;
        }
        _ => return false,
    };
    send_room_msg(tx, kind, payload);
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    struct ConversionFixture {
        state: Arc<AppState>,
        room: Arc<tokio::sync::RwLock<crate::state::MapRoom>>,
        tx: mpsc::UnboundedSender<String>,
        rx: mpsc::UnboundedReceiver<String>,
    }

    async fn conversion_fixture() -> ConversionFixture {
        let state = crate::state::test_support::state();
        state.db.write().await.characters.insert(
            1,
            json!({
                "name":"Converter", "linhThach":40,
                "wallet":{"ltThuong":100,"ngoc":7,"khoa":9,"topupVnd":0},
                "inventory":[{"id":"hoiKhiDan","uid":"kept","qty":3}],
                "hp":321,"mp":12,"trial":false
            }),
        );
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx.clone());
        player.session_id = "conversion-session".into();
        state.active_sessions.insert(1, player.session_id.clone());
        room.write()
            .await
            .players
            .insert(player.session_id.clone(), player);
        ConversionFixture {
            state,
            room,
            tx,
            rx,
        }
    }

    async fn exchange_fixture() -> ConversionFixture {
        let f = conversion_fixture().await;
        let mut db = f.state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["realm"] = json!(0);
        ch["layer"] = json!(1);
        ch["linhThach"] = json!(0);
        ch["wallet"]["ngoc"] = json!(1500);
        ch["wallet"]["khoa"] = json!(1500);
        ch["wallet"]["topupVnd"] = json!(0);
        drop(db);
        f
    }

    const EXCHANGE_REQUEST_ID: &str = "550e8400-e29b-41d4-a716-446655440000";

    async fn exchange_transact(
        state: &Arc<AppState>,
        account_id: u64,
        data: &Value,
        now: i64,
    ) -> anyhow::Result<Value> {
        state
            .mutate_persisted(|db| lt_exchange_transaction(state, db, account_id, data, now))
            .await
    }

    fn conversion_packets(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
        let mut packets = Vec::new();
        while let Ok(packet) = rx.try_recv() {
            packets.push(serde_json::from_str(&packet).unwrap());
        }
        packets
    }

    #[test]
    fn lt_exchange_public_multiplier_weights_are_exact() {
        assert_eq!(lt_exchange_multiplier(0), 110);
        assert_eq!(lt_exchange_multiplier(69), 110);
        assert_eq!(lt_exchange_multiplier(70), 120);
        assert_eq!(lt_exchange_multiplier(96), 120);
        assert_eq!(lt_exchange_multiplier(97), 150);
        assert_eq!(lt_exchange_multiplier(98), 150);
        assert_eq!(lt_exchange_multiplier(99), 200);
    }

    #[tokio::test]
    async fn lt_exchange_info_matches_public_view_without_mutation() {
        let mut f = exchange_fixture().await;
        let before = f.state.db.read().await.characters[&1].clone();
        assert!(
            handle_social_economy_message(&f.state, 1, &f.tx, "ltExchangeInfo", &json!({}),).await
        );
        let packets = conversion_packets(&mut f.rx);
        assert_eq!(packets.len(), 1);
        assert_eq!(packets[0]["type"], "ltExchangeInfo");
        let info = &packets[0]["data"];
        assert_eq!(info["enabled"], true);
        assert_eq!(info["aid"], 1);
        assert_eq!(info["used"], 0);
        assert_eq!(info["cap"], 10);
        assert_eq!(info["base"], 25_000);
        assert_eq!(info["price"], 500);
        assert!(info["day"].as_str().is_some());
        assert_eq!(f.state.db.read().await.characters[&1], before);
    }

    #[tokio::test]
    async fn lt_exchange_charges_and_rewards_once_with_durable_receipt() {
        let f = exchange_fixture().await;
        let data = json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"ngoc"});
        let now = 1_800_000_000_000;
        let first = exchange_transact(&f.state, 1, &data, now).await.unwrap();
        let result = first["result"].clone();
        assert_eq!(result["base"], 25_000);
        assert!(matches!(
            result["mult"].as_i64(),
            Some(110 | 120 | 150 | 200)
        ));
        assert_eq!(
            result["total"],
            25_000 * result["mult"].as_i64().unwrap() / 100
        );
        assert_eq!(first["state"]["aid"], 1);
        assert_eq!(first["state"]["used"], 1);
        let after = f.state.db.read().await.characters[&1].clone();
        assert_eq!(after["wallet"]["ngoc"], 1000);
        assert_eq!(after["wallet"]["khoa"], 1500);
        assert_eq!(after["linhThach"], result["total"]);

        let replay = exchange_transact(&f.state, 1, &data, now).await.unwrap();
        assert_eq!(replay["result"], result);
        assert_eq!(replay["state"]["used"], 1);
        assert_eq!(f.state.db.read().await.characters[&1], after);

        let reopened = AppState::load(f.state.base_dir.clone()).unwrap();
        let durable = reopened.db.read().await.characters[&1].clone();
        assert_eq!(durable, after);
        let replay_after_restart = exchange_transact(&reopened, 1, &data, now).await.unwrap();
        assert_eq!(replay_after_restart["result"], result);
        assert_eq!(reopened.db.read().await.characters[&1], durable);
    }

    #[tokio::test]
    async fn lt_exchange_shares_vip_daily_cap_across_jade_balances() {
        let f = exchange_fixture().await;
        let now = 1_800_000_000_000;
        let day = activity_day(now);
        {
            let mut db = f.state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["wallet"]["topupVnd"] = json!(20_000);
            ch["ltExchange"] = json!({"day":day,"used":10});
        }
        let ch = f.state.db.read().await.characters[&1].clone();
        assert_eq!(lt_exchange_view(&f.state, 1, &ch, now).unwrap()["cap"], 11);
        let data = json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"ngoc"});
        let completed = exchange_transact(&f.state, 1, &data, now).await.unwrap();
        assert_eq!(completed["state"]["used"], 11);
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ngoc"],
            1000
        );
        let before = f.state.db.read().await.characters[&1].clone();
        assert!(exchange_transact(
            &f.state,
            1,
            &json!({"requestId":"550e8400-e29b-41d4-a716-446655440001","pay":"khoa"}),
            now,
        )
        .await
        .is_err());
        assert_eq!(f.state.db.read().await.characters[&1], before);
    }

    #[tokio::test]
    async fn lt_exchange_rejects_invalid_requests_balances_and_full_linh_thach() {
        let f = exchange_fixture().await;
        let now = 1_800_000_000_000;
        let before = f.state.db.read().await.characters[&1].clone();
        for data in [
            json!({}),
            json!({"requestId":"not-a-uuid","pay":"ngoc"}),
            json!({"requestId":"550e8400-e29b-31d4-a716-446655440000","pay":"ngoc"}),
            json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"phieu"}),
            json!({"requestId":EXCHANGE_REQUEST_ID,"pay":false}),
        ] {
            assert!(
                exchange_transact(&f.state, 1, &data, now).await.is_err(),
                "{data}"
            );
            assert_eq!(f.state.db.read().await.characters[&1], before, "{data}");
        }
        f.state.db.write().await.characters.get_mut(&1).unwrap()["wallet"]["ngoc"] = json!(499);
        let low_balance = f.state.db.read().await.characters[&1].clone();
        assert!(exchange_transact(
            &f.state,
            1,
            &json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"ngoc"}),
            now,
        )
        .await
        .is_err());
        assert_eq!(f.state.db.read().await.characters[&1], low_balance);

        {
            let mut db = f.state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["wallet"]["ngoc"] = json!(1500);
            ch["linhThach"] = json!(LT_EXCHANGE_MAX_LINH_THACH - 1);
        }
        let full = f.state.db.read().await.characters[&1].clone();
        assert!(exchange_transact(
            &f.state,
            1,
            &json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"khoa"}),
            now,
        )
        .await
        .is_err());
        assert_eq!(f.state.db.read().await.characters[&1], full);
    }

    #[tokio::test]
    async fn lt_exchange_handler_publishes_wallet_me_and_protocol_result() {
        let mut f = exchange_fixture().await;
        let data = json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"khoa"});
        assert!(handle_social_economy_message(&f.state, 1, &f.tx, "ltExchange", &data).await);
        let packets = conversion_packets(&mut f.rx);
        assert_eq!(packets.len(), 3);
        assert_eq!(packets[0]["type"], "wallet");
        assert_eq!(packets[0]["data"]["khoa"], 1000);
        assert_eq!(packets[1]["type"], "me");
        assert_eq!(packets[2]["type"], "ltExchange");
        assert_eq!(packets[2]["data"]["requestId"], EXCHANGE_REQUEST_ID);
        assert_eq!(packets[2]["data"]["status"], "ok");
        assert_eq!(packets[2]["data"]["state"]["used"], 1);
        assert_eq!(packets[2]["data"]["result"]["base"], 25_000);
        let durable = f.state.db.read().await.characters[&1].clone();
        assert_eq!(durable["wallet"]["khoa"], 1000);
        assert_eq!(durable["linhThach"], packets[2]["data"]["result"]["total"]);

        handle_social_economy_message(&f.state, 1, &f.tx, "ltExchange", &data).await;
        let replay = conversion_packets(&mut f.rx);
        assert_eq!(replay[2]["data"]["result"], packets[2]["data"]["result"]);
        assert_eq!(f.state.db.read().await.characters[&1], durable);
    }

    #[tokio::test]
    async fn lt_exchange_storage_failure_rolls_back_and_can_retry() {
        let mut f = exchange_fixture().await;
        f.state.save_db().await.unwrap();
        let before = f.state.db.read().await.characters[&1].clone();
        let path = f.state.data_dir.join("runtime_db.json");
        let disk_before = tokio::fs::read(&path).await.unwrap();
        let obstruction = f.state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        let data = json!({"requestId":EXCHANGE_REQUEST_ID,"pay":"ngoc"});
        assert!(handle_social_economy_message(&f.state, 1, &f.tx, "ltExchange", &data).await);
        assert_eq!(f.state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), disk_before);
        let failed = conversion_packets(&mut f.rx);
        assert_eq!(failed.len(), 2);
        assert_eq!(failed[0]["type"], "ltExchange");
        assert_eq!(failed[0]["data"]["status"], "error");
        assert_eq!(failed[1]["type"], "toast");
        tokio::fs::remove_dir(&obstruction).await.unwrap();

        assert!(handle_social_economy_message(&f.state, 1, &f.tx, "ltExchange", &data).await);
        let succeeded = conversion_packets(&mut f.rx);
        assert_eq!(succeeded.len(), 3);
        assert_eq!(succeeded[2]["data"]["status"], "ok");
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ngoc"],
            1000
        );
    }

    #[tokio::test]
    async fn lt_thuong_conversion_publishes_saved_wallet_and_me_merge_patch() {
        let mut f = conversion_fixture().await;
        let before = f.state.db.read().await.characters[&1].clone();
        assert!(
            handle_social_economy_message(
                &f.state,
                1,
                &f.tx,
                "ltThuongConvert",
                &json!({"amount":35,"linhThach":999999,"wallet":{"ltThuong":999999},"rate":1000}),
            )
            .await
        );
        let mut expected = before.clone();
        expected["wallet"]["ltThuong"] = json!(65);
        expected["linhThach"] = json!(75);
        assert_eq!(f.state.db.read().await.characters[&1], expected);
        let packets = conversion_packets(&mut f.rx);
        assert_eq!(packets.len(), 2);
        assert_eq!(
            packets[0],
            json!({"_op":"msg","type":"wallet","data":expected["wallet"]})
        );
        assert_eq!(
            packets[1],
            json!({"_op":"msg","type":"me","data":{"linhThach":75}})
        );
        let reopened = AppState::load(f.state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], expected);
        assert!(
            !handle_social_economy_message(
                &f.state,
                1,
                &f.tx,
                "ltThuongConvertBack",
                &json!({"amount":35}),
            )
            .await
        );
        assert_eq!(f.state.db.read().await.characters[&1], expected);
        assert!(conversion_packets(&mut f.rx).is_empty());
    }

    #[tokio::test]
    async fn lt_thuong_conversion_rejects_invalid_amounts_without_mutating() {
        let f = conversion_fixture().await;
        let before = f.state.db.read().await.characters[&1].clone();
        for data in [
            json!({}),
            json!({"amount":null}),
            json!({"amount":false}),
            json!({"amount":"1"}),
            json!({"amount":[]}),
            json!({"amount":{}}),
            json!({"amount":-1}),
            json!({"amount":0}),
            json!({"amount":0.5}),
            json!({"amount":1.0}),
            json!({"amount":101}),
            json!({"amount":u64::MAX}),
        ] {
            assert!(
                convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
                    .await
                    .is_err(),
                "{data}"
            );
            assert_eq!(f.state.db.read().await.characters[&1], before, "{data}");
        }
        let mut db = f.state.db.write().await;
        assert!(convert_lt_thuong(&mut db, 999, &json!({"amount":1})).is_err());
        assert!(!db.characters.contains_key(&999));
    }

    #[tokio::test]
    async fn lt_thuong_conversion_checks_overflow_and_invalid_server_balances_first() {
        let f = conversion_fixture().await;
        for (available, ordinary) in [
            (json!(100), json!(i64::MAX)),
            (json!(100), json!(-1)),
            (json!(-1), json!(0)),
            (json!(100), json!(1.5)),
            (json!("100"), json!(0)),
            (json!(u64::MAX), json!(0)),
        ] {
            let before = json!({"linhThach":ordinary,"wallet":{"ltThuong":available,"ngoc":7}});
            f.state
                .db
                .write()
                .await
                .characters
                .insert(1, before.clone());
            assert!(
                convert_lt_thuong_persisted(&f.state, 1, &f.tx, &json!({"amount":1}))
                    .await
                    .is_err()
            );
            assert_eq!(f.state.db.read().await.characters[&1], before);
        }
        // Legacy characters can lack ordinary LT, but cannot invent unbound LT.
        f.state
            .db
            .write()
            .await
            .characters
            .insert(1, json!({"wallet":{"ltThuong":1}}));
        let saved = convert_lt_thuong_persisted(&f.state, 1, &f.tx, &json!({"amount":1}))
            .await
            .unwrap();
        assert_eq!(saved, json!({"linhThach":1,"wallet":{"ltThuong":0}}));
        f.state
            .db
            .write()
            .await
            .characters
            .insert(1, json!({"linhThach":10}));
        assert!(
            convert_lt_thuong_persisted(&f.state, 1, &f.tx, &json!({"amount":1}))
                .await
                .is_err()
        );
        assert_eq!(
            f.state.db.read().await.characters[&1],
            json!({"linhThach":10})
        );
    }

    #[tokio::test]
    async fn lt_thuong_conversion_serializes_balance_spends_and_replayed_requests() {
        let f = conversion_fixture().await;
        let data = json!({"amount":100});
        let (one, two) = tokio::join!(
            convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data),
            convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data),
        );
        assert_eq!(usize::from(one.is_ok()) + usize::from(two.is_ok()), 1);
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ltThuong"],
            0
        );
        assert_eq!(f.state.db.read().await.characters[&1]["linhThach"], 140);
        assert!(convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
            .await
            .is_err());
        let reopened = AppState::load(f.state.base_dir.clone()).unwrap();
        let mut db = reopened.db.write().await;
        assert!(convert_lt_thuong(&mut db, 1, &data).is_err());
        assert_eq!(db.characters[&1]["linhThach"], 140);
        drop(db);
        // The public command has no request ID: repeated partial exchanges are
        // separate spends, each fully funded from the current server balance.
        f.state.db.write().await.characters.get_mut(&1).unwrap()["wallet"]["ltThuong"] = json!(20);
        for _ in 0..2 {
            convert_lt_thuong_persisted(&f.state, 1, &f.tx, &json!({"amount":10}))
                .await
                .unwrap();
        }
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ltThuong"],
            0
        );
        assert_eq!(f.state.db.read().await.characters[&1]["linhThach"], 160);
    }

    #[tokio::test]
    async fn lt_thuong_conversion_rolls_back_disk_failure_and_only_then_retries() {
        let mut f = conversion_fixture().await;
        f.state.save_db().await.unwrap();
        let before = f.state.db.read().await.characters[&1].clone();
        let path = f.state.data_dir.join("runtime_db.json");
        let disk_before = tokio::fs::read(&path).await.unwrap();
        let obstruction = f.state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&obstruction).await.unwrap();
        assert!(
            handle_social_economy_message(
                &f.state,
                1,
                &f.tx,
                "ltThuongConvert",
                &json!({"amount":100}),
            )
            .await
        );
        assert_eq!(f.state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), disk_before);
        let packets = conversion_packets(&mut f.rx);
        assert_eq!(packets.len(), 1);
        assert_eq!(packets[0]["type"], "toast");
        tokio::fs::remove_dir(&obstruction).await.unwrap();
        assert!(
            handle_social_economy_message(
                &f.state,
                1,
                &f.tx,
                "ltThuongConvert",
                &json!({"amount":100}),
            )
            .await
        );
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ltThuong"],
            0
        );
        assert_eq!(f.state.db.read().await.characters[&1]["linhThach"], 140);
        assert_eq!(conversion_packets(&mut f.rx).len(), 2);
    }

    #[tokio::test]
    async fn lt_thuong_conversion_requires_canonical_alive_free_actor() {
        let f = conversion_fixture().await;
        let data = json!({"amount":1});
        let before = f.state.db.read().await.characters[&1].clone();
        let (stale, _rx) = mpsc::unbounded_channel();
        assert!(convert_lt_thuong_persisted(&f.state, 1, &stale, &data)
            .await
            .is_err());
        f.state.active_sessions.insert(1, "replaced".into());
        assert!(convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
            .await
            .is_err());
        f.state
            .active_sessions
            .insert(1, "conversion-session".into());
        for action in ["dead", "breakthrough", "tribulation"] {
            f.room
                .write()
                .await
                .players
                .get_mut("conversion-session")
                .unwrap()
                .action = action.into();
            assert!(convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
                .await
                .is_err());
            assert_eq!(f.state.db.read().await.characters[&1], before);
        }
        {
            let mut room = f.room.write().await;
            let player = room.players.get_mut("conversion-session").unwrap();
            player.action.clear();
            player.hp = 0;
        }
        assert!(convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
            .await
            .is_err());
        {
            let mut room = f.room.write().await;
            let player = room.players.get_mut("conversion-session").unwrap();
            player.hp = 500;
            player.dead_at = 123;
        }
        assert!(convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
            .await
            .is_err());
        f.room
            .write()
            .await
            .players
            .get_mut("conversion-session")
            .unwrap()
            .dead_at = 0;
        for trial in [json!(true), json!({}), json!([]), json!(1), json!("trial")] {
            f.state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = trial.clone();
            assert!(
                convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
                    .await
                    .is_err(),
                "{trial}"
            );
            assert_eq!(
                f.state.db.read().await.characters[&1]["wallet"],
                before["wallet"]
            );
        }
        f.state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!(false);
        for action in ["meditate", "cast", ""] {
            f.room
                .write()
                .await
                .players
                .get_mut("conversion-session")
                .unwrap()
                .action = action.into();
            convert_lt_thuong_persisted(&f.state, 1, &f.tx, &data)
                .await
                .unwrap();
        }
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ltThuong"],
            97
        );
        assert_eq!(f.state.db.read().await.characters[&1]["linhThach"], 43);
    }

    async fn transact(
        state: &Arc<AppState>,
        who: u64,
        msg: &str,
        data: Value,
    ) -> anyhow::Result<Value> {
        state
            .mutate_persisted(|db| market_transaction(state, db, who, msg, &data, 1000))
            .await
    }

    #[tokio::test]
    async fn market_settles_once_under_concurrent_purchase_and_survives_restart() {
        let state = crate::state::test_support::state();
        {
            let mut db = state.db.write().await;
            db.characters.insert(1, json!({"name":"Seller","inventory":[{"id":"hoiKhiDan","qty":6,"uid":"stock"}],"wallet":{"ngoc":0}}));
            for id in [2, 3] {
                db.characters.insert(
                    id,
                    json!({"name":"Buyer","inventory":[],"wallet":{"ngoc":100}}),
                );
            }
        }
        transact(
            &state,
            1,
            "marketSell",
            json!({"uid":"stock","qty":2,"unit":17,"hours":24,"n":2}),
        )
        .await
        .unwrap();
        let id = state.db.read().await.market_listings[0]["id"].clone();
        let (one, two) = tokio::join!(
            transact(&state, 2, "marketBuy", json!({"id":id})),
            transact(&state, 3, "marketBuy", json!({"id":id}))
        );
        assert_eq!(usize::from(one.is_ok()) + usize::from(two.is_ok()), 1);
        let db = state.db.read().await;
        assert_eq!(db.market_listings.len(), 1);
        assert_eq!(db.characters[&1]["wallet"]["ngoc"], 31); // 34 less floor(3.4)
        assert_eq!(db.characters[&1]["inventory"][0]["qty"], 2);
        assert_eq!(
            [2, 3]
                .iter()
                .map(|id| db.characters[id]["inventory"].as_array().unwrap().len())
                .sum::<usize>(),
            1
        );
        let winner = if one.is_ok() { 2 } else { 3 };
        assert_eq!(db.characters[&winner]["wallet"]["ngoc"], 66);
        drop(db);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            reopened.db.read().await.characters[&1]["wallet"]["ngoc"],
            31
        );
        assert_eq!(reopened.db.read().await.market_listings.len(), 1);
    }

    #[tokio::test]
    async fn market_rejects_invalid_trades_and_rolls_back_both_players() {
        let state = crate::state::test_support::state();
        {
            let mut db = state.db.write().await;
            db.characters.insert(1, json!({"name":"Seller","inventory":[{"id":"hoiKhiDan","qty":6,"uid":"stock"}],"wallet":{"ngoc":0}}));
            db.characters
                .insert(2, json!({"inventory":[],"wallet":{"ngoc":1}}));
        }
        for data in [
            json!({"uid":"stock","qty":-1,"unit":10}),
            json!({"uid":"stock","qty":7,"unit":10}),
            json!({"uid":"stock","qty":1,"unit":0}),
            json!({"uid":"stock","qty":1,"unit":10,"cur":"khoa"}),
        ] {
            assert!(transact(&state, 1, "marketSell", data).await.is_err());
            assert_eq!(
                state.db.read().await.characters[&1]["inventory"][0]["qty"],
                6
            );
            assert!(state.db.read().await.market_listings.is_empty());
        }
        transact(
            &state,
            1,
            "marketSell",
            json!({"uid":"stock","qty":2,"unit":10}),
        )
        .await
        .unwrap();
        let id = state.db.read().await.market_listings[0]["id"].clone();
        assert!(transact(&state, 1, "marketBuy", json!({"id":id}))
            .await
            .is_err());
        assert!(transact(&state, 2, "marketBuy", json!({"id":id}))
            .await
            .is_err());
        assert!(transact(&state, 2, "marketCancel", json!({"id":id}))
            .await
            .is_err());
        assert_eq!(state.db.read().await.market_listings.len(), 1);
        transact(&state, 1, "marketCancel", json!({"id":id}))
            .await
            .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"][0]["qty"],
            6
        );
    }

    #[tokio::test]
    async fn expired_listings_remain_reclaimable_and_td_payment_excludes_bound_currency() {
        let state = crate::state::test_support::state();
        {
            let mut db = state.db.write().await;
            db.characters
                .insert(1, json!({"name":"Seller","inventory":[],"wallet":{}}));
            db.characters.insert(
                2,
                json!({"inventory":[{"id":"thienDaoTinh","qty":100,"bound":true}],"wallet":{}}),
            );
            db.market_listings.push(json!({"id":"old","sellerId":1,"item":{"id":"hoiKhiDan","qty":2},"cur":"td","total":11,"expires":999}));
        }
        assert!(transact(&state, 2, "marketBuy", json!({"id":"old"}))
            .await
            .is_err());
        let db = state.db.read().await;
        assert_eq!(
            market_rows(&state, &db.market_listings, 1, &json!({}), true)["total"],
            1
        );
        drop(db);
        transact(&state, 1, "marketCancel", json!({"id":"old"}))
            .await
            .unwrap();
        let mut buyer =
            json!({"inventory":[{"id":"thienDaoTinh","qty":100,"bound":true}],"wallet":{}});
        assert!(currency_delta(&state, &mut buyer, "td", -11).is_err());
        assert_eq!(buyer["inventory"][0]["qty"], 100);
    }

    #[test]
    fn market_search_filters_paginates_and_marks_ownership() {
        let state = crate::state::test_support::state();
        let listings = vec![
            json!({"id":"a","sellerId":1,"item":{"id":"wp_thaiHu_1","qty":1,"q":2},"cur":"ngoc","total":40,"expires":i64::MAX,"created":2}),
            json!({"id":"b","sellerId":2,"item":{"id":"wp_thaiHu_1","qty":1,"q":0},"cur":"ngoc","total":30,"expires":i64::MAX,"created":1}),
            json!({"id":"c","sellerId":1,"item":{"id":"hoiKhiDan","qty":2},"cur":"td","total":15,"expires":i64::MAX,"created":3}),
        ];
        let result = market_rows(
            &state,
            &listings,
            1,
            &json!({"kind":"gear","cur":"ngoc","minQ":1,"sort":"price"}),
            false,
        );
        assert_eq!(result["total"], 1);
        assert_eq!(result["rows"][0]["id"], "a");
        assert_eq!(result["rows"][0]["mine"], true);
        assert_eq!(result["mine"], false);

        let mine = market_rows(&state, &listings, 1, &json!({"page":0}), true);
        assert_eq!(mine["total"], 2);
        assert_eq!(mine["mine"], true);
        assert!(mine["rows"]
            .as_array()
            .unwrap()
            .iter()
            .all(|row| row["sellerId"] == 1));
    }
}
