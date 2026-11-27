//! Direct trades follow the archived public Trade/Invites client contract.
//! Offers are reservations, not escrow: inventories and both wallets change in
//! one durable transaction only after two locks and two confirmations.
use super::inventory_smith::{character_level, insert_owned_item};
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use chrono::Utc;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::Arc;
use tokio::sync::mpsc;

type Sender = mpsc::UnboundedSender<String>;
const DURATION: i64 = 300_000;
const INVITE_DURATION: i64 = 30_000;
const MAX_LT: i64 = 1_000_000_000;
const MAX_ITEMS: usize = 8;
const MIN_LEVEL: i64 = 9; // Public traits.ft = maps.an(1, 1).
const MAX_DISTANCE: f64 = 12.0;

#[derive(Clone)]
struct Live {
    session: String,
    room: String,
    x: f64,
    y: f64,
    alive: bool,
    action: String,
    tx: Sender,
}
type Online = HashMap<u64, Live>;

#[derive(Clone, Debug, Default, PartialEq, Serialize, Deserialize)]
struct Offer {
    items: Vec<Value>,
    lt: i64,
    locked: bool,
    confirmed: bool,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
struct Trade {
    id: String,
    ids: [u64; 2],
    sessions: [String; 2],
    until: i64,
    offers: [Offer; 2],
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Invite {
    from: u64,
    from_session: String,
    to_session: String,
    expires: i64,
}

#[derive(Default)]
struct Change {
    packets: Vec<(u64, &'static str, Value)>,
}

async fn online(state: &AppState) -> Online {
    let rooms = state
        .rooms
        .iter()
        .map(|r| r.value().clone())
        .collect::<Vec<_>>();
    let mut result = HashMap::new();
    for room in rooms {
        let room = room.read().await;
        for p in room.players.values() {
            if state
                .active_sessions
                .get(&p.account_id)
                .is_none_or(|sid| *sid != p.session_id)
                || p.tx.is_closed()
            {
                continue;
            }
            result.insert(
                p.account_id,
                Live {
                    session: p.session_id.clone(),
                    room: room.room_id.clone(),
                    x: p.x,
                    y: p.y,
                    alive: p.hp > 0 && p.dead_at == 0 && p.action != "dead",
                    action: p.action.clone(),
                    tx: p.tx.clone(),
                },
            );
        }
    }
    result
}

fn current<'a>(state: &AppState, online: &'a Online, who: u64) -> anyhow::Result<&'a Live> {
    let p = online
        .get(&who)
        .ok_or_else(|| anyhow::anyhow!("Đạo hữu không trực tuyến."))?;
    anyhow::ensure!(
        state
            .active_sessions
            .get(&who)
            .is_some_and(|sid| *sid == p.session),
        "Phiên đăng nhập đã thay đổi."
    );
    Ok(p)
}

fn pair_ready(
    state: &AppState,
    db: &PersistentDb,
    online: &Online,
    ids: [u64; 2],
    free: bool,
) -> anyhow::Result<()> {
    anyhow::ensure!(ids[0] != ids[1], "Không thể giao dịch với chính mình.");
    let a = current(state, online, ids[0])?;
    let b = current(state, online, ids[1])?;
    anyhow::ensure!(a.alive && b.alive, "Không thể giao dịch khi đã tử trận.");
    anyhow::ensure!(
        a.room == b.room
            && a.x.is_finite()
            && a.y.is_finite()
            && b.x.is_finite()
            && b.y.is_finite()
            && (a.x - b.x).hypot(a.y - b.y) <= MAX_DISTANCE,
        "Đạo hữu ở quá xa để giao dịch."
    );
    for id in ids {
        let ch = db
            .characters
            .get(&id)
            .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
        anyhow::ensure!(
            character_level(ch) >= MIN_LEVEL,
            "Cần đạt Trúc Cơ tầng 1 để giao dịch."
        );
        // Public Hs("free", p): alive, no breakthrough/tribulation, no trial.
        // Casting, meditating and ordinary combat effects do not block it.
        if free {
            let p = current(state, online, id)?;
            anyhow::ensure!(
                !matches!(p.action.as_str(), "breakthrough" | "tribulation")
                    && !truthy(&ch["trial"]),
                "Đang bận, không thể giao dịch."
            );
        }
    }
    Ok(())
}

fn truthy(v: &Value) -> bool {
    match v {
        Value::Null => false,
        Value::Bool(b) => *b,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.0),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}

fn read_trade(db: &PersistentDb, who: u64) -> Option<Trade> {
    let row = &db.characters.get(&who)?["svTrade"];
    let t: Trade = serde_json::from_value(row.clone()).ok()?;
    (t.ids.contains(&who) && t.ids[0] != t.ids[1] && !t.id.is_empty()).then_some(t)
}

fn write_trade(db: &mut PersistentDb, trade: &Trade) -> anyhow::Result<()> {
    let value = serde_json::to_value(trade)?;
    for id in trade.ids {
        db.characters
            .get_mut(&id)
            .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?["svTrade"] = value.clone();
    }
    Ok(())
}

fn invites(ch: &Value) -> Vec<Invite> {
    serde_json::from_value(ch["svTradeInvites"].clone()).unwrap_or_default()
}

fn side(ch: &Value, offer: &Offer) -> Value {
    json!({"name":ch["name"],"sect":ch["sect"],"gender":ch["appearance"]["gender"],
        "realm":ch["realm"],"layer":ch["layer"],"outfit":ch["appearance"]["outfit"],
        "items":offer.items,"lt":offer.lt,"locked":offer.locked,"confirmed":offer.confirmed})
}

fn views(db: &PersistentDb, trade: &Trade, change: &mut Change) {
    for i in 0..2 {
        if let (Some(mine), Some(theirs)) = (
            db.characters.get(&trade.ids[i]),
            db.characters.get(&trade.ids[1 - i]),
        ) {
            change.packets.push((
                trade.ids[i],
                "trade",
                json!({
                    "mine":side(mine,&trade.offers[i]),"theirs":side(theirs,&trade.offers[1-i]),
                    "until":trade.until
                }),
            ));
        }
    }
}

fn clear_trade(db: &mut PersistentDb, trade: &Trade, change: &mut Change) {
    for id in trade.ids {
        if let Some(ch) = db.characters.get_mut(&id) {
            if ch["svTrade"]["id"].as_str() == Some(&trade.id) {
                ch["svTrade"] = Value::Null;
                change.packets.push((id, "trade", Value::Null));
            }
        }
    }
}

fn validate_sessions(
    state: &AppState,
    db: &PersistentDb,
    online: &Online,
    trade: &Trade,
    now: i64,
    free: bool,
) -> anyhow::Result<()> {
    anyhow::ensure!(trade.until > now, "Giao dịch đã hết thời gian.");
    pair_ready(state, db, online, trade.ids, free)?;
    for i in 0..2 {
        anyhow::ensure!(
            current(state, online, trade.ids[i])?.session == trade.sessions[i]
                && read_trade(db, trade.ids[i]).as_ref() == Some(trade),
            "Giao dịch đã kết thúc hoặc phiên đăng nhập đã thay đổi."
        );
    }
    Ok(())
}

fn eligible(state: &AppState, item: &Value) -> anyhow::Result<()> {
    let id = item["id"].as_str().unwrap_or("");
    let def = state
        .items_catalog
        .get(id)
        .ok_or_else(|| anyhow::anyhow!("Vật phẩm không hợp lệ."))?;
    anyhow::ensure!(
        def["kind"] != "quest"
            && !truthy(&def["event"])
            && !truthy(&def["noTrade"])
            && !truthy(&def["keep"])
            && id != "macNgoc"
            && !id.starts_with("macNgoc_"),
        "Vật phẩm không thể giao dịch."
    );
    anyhow::ensure!(
        !truthy(&item["locked"])
            && !truthy(&item["bound"])
            && !truthy(&item["plus"])
            && !truthy(&item["star"])
            && !item["sock"]
                .as_array()
                .is_some_and(|s| s.iter().any(truthy)),
        "Vật phẩm đang khóa, đã gia công hoặc gắn ngọc."
    );
    Ok(())
}

fn owned_item(state: &AppState, ch: &Value, uid: &str, qty: i64) -> anyhow::Result<Value> {
    anyhow::ensure!(
        !uid.is_empty() && (1..=9999).contains(&qty),
        "Số lượng không hợp lệ."
    );
    let inv = ch["inventory"]
        .as_array()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    let found = inv
        .iter()
        .filter(|s| s["uid"].as_str() == Some(uid))
        .collect::<Vec<_>>();
    anyhow::ensure!(found.len() == 1, "Không sở hữu vật phẩm này.");
    let mut item = found[0].clone();
    eligible(state, &item)?;
    anyhow::ensure!(
        item["qty"].as_i64().unwrap_or(1) >= qty,
        "Không đủ vật phẩm."
    );
    let id = item["id"].as_str().unwrap_or("");
    anyhow::ensure!(
        state.items_catalog[id]["stack"].as_i64().unwrap_or(1) > 1 || qty == 1,
        "Vật phẩm không thể chia chồng."
    );
    item["qty"] = json!(qty);
    Ok(item)
}

fn validate_offer(state: &AppState, ch: &Value, offer: &Offer) -> anyhow::Result<()> {
    anyhow::ensure!(offer.items.len() <= MAX_ITEMS, "Đã hết ô giao dịch.");
    anyhow::ensure!(
        (0..=MAX_LT).contains(&offer.lt)
            && ch["wallet"]["ltThuong"].as_i64().unwrap_or(0) >= offer.lt,
        "Không đủ Linh Thạch thường hoặc số tiền không hợp lệ."
    );
    let mut seen = HashSet::new();
    for item in &offer.items {
        let uid = item["uid"].as_str().unwrap_or("");
        anyhow::ensure!(seen.insert(uid), "Vật phẩm bị lặp lại.");
        let actual = owned_item(state, ch, uid, item["qty"].as_i64().unwrap_or(1))?;
        anyhow::ensure!(actual == *item, "Vật phẩm đã thay đổi, hãy chọn lại.");
    }
    Ok(())
}

fn unlock(trade: &mut Trade) {
    for offer in &mut trade.offers {
        offer.locked = false;
        offer.confirmed = false;
    }
}

fn remove_offer(ch: &mut Value, offer: &Offer) -> anyhow::Result<()> {
    let inv = ch["inventory"]
        .as_array_mut()
        .ok_or_else(|| anyhow::anyhow!("Túi đồ không hợp lệ."))?;
    for offered in &offer.items {
        let pos = inv
            .iter()
            .position(|s| s["uid"] == offered["uid"])
            .ok_or_else(|| anyhow::anyhow!("Không sở hữu vật phẩm này."))?;
        let remaining =
            inv[pos]["qty"].as_i64().unwrap_or(1) - offered["qty"].as_i64().unwrap_or(1);
        anyhow::ensure!(remaining >= 0, "Không đủ vật phẩm.");
        if remaining == 0 {
            inv.remove(pos);
        } else {
            inv[pos]["qty"] = json!(remaining);
        }
    }
    Ok(())
}

fn complete(
    state: &AppState,
    db: &mut PersistentDb,
    trade: &Trade,
    change: &mut Change,
) -> anyhow::Result<()> {
    let mut chars = [
        db.characters[&trade.ids[0]].clone(),
        db.characters[&trade.ids[1]].clone(),
    ];
    for i in 0..2 {
        validate_offer(state, &chars[i], &trade.offers[i])?;
        remove_offer(&mut chars[i], &trade.offers[i])?;
        let balance = chars[i]["wallet"]["ltThuong"].as_i64().unwrap_or(0);
        let next = balance
            .checked_sub(trade.offers[i].lt)
            .and_then(|n| n.checked_add(trade.offers[1 - i].lt))
            .ok_or_else(|| anyhow::anyhow!("Số dư quá lớn."))?;
        anyhow::ensure!(next >= 0, "Không đủ Linh Thạch thường.");
        if !chars[i]["wallet"].is_object() {
            chars[i]["wallet"] = json!({});
        }
        chars[i]["wallet"]["ltThuong"] = json!(next);
    }
    // Remove both outgoing offers first: a full bag may swap equally many slots.
    // Both recipient capacity checks must succeed before committing either one.
    for i in 0..2 {
        for item in &trade.offers[1 - i].items {
            insert_owned_item(state, &mut chars[i], item.clone()).map_err(anyhow::Error::msg)?;
        }
    }
    // The public client captures received loot from this final confirmed frame.
    views(db, trade, change);
    for i in 0..2 {
        chars[i]["svTrade"] = Value::Null;
        db.characters.insert(trade.ids[i], chars[i].clone());
        change.packets.push((
            trade.ids[i],
            "me",
            json!({
                "inventory":chars[i]["inventory"],"wallet":chars[i]["wallet"]
            }),
        ));
        change
            .packets
            .push((trade.ids[i], "wallet", chars[i]["wallet"].clone()));
        change.packets.push((trade.ids[i], "trade", Value::Null));
    }
    Ok(())
}

fn transact(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    cmd: &str,
    data: &Value,
    now: i64,
    online: &Online,
) -> anyhow::Result<Change> {
    anyhow::ensure!(db.characters.contains_key(&who), "Không tìm thấy nhân vật.");
    current(state, online, who)?;
    let mut change = Change::default();
    match cmd {
        "tradeAsk" => {
            let wanted = data["name"].as_str().unwrap_or("");
            let other = db
                .characters
                .iter()
                .find(|(_, ch)| ch["name"] == wanted)
                .map(|(id, _)| *id)
                .ok_or_else(|| anyhow::anyhow!("Không tìm thấy đạo hữu này."))?;
            pair_ready(state, db, online, [who, other], false)?;
            anyhow::ensure!(
                read_trade(db, who).is_none() && read_trade(db, other).is_none(),
                "Đạo hữu đang giao dịch."
            );
            let mut rows = invites(&db.characters[&other]);
            rows.retain(|i| i.expires > now && i.from != who);
            // Bound outstanding invitations consistently with other social invites.
            anyhow::ensure!(rows.len() < 50, "Đạo hữu đang có quá nhiều lời mời.");
            rows.push(Invite {
                from: who,
                from_session: current(state, online, who)?.session.clone(),
                to_session: current(state, online, other)?.session.clone(),
                expires: now.saturating_add(INVITE_DURATION),
            });
            db.characters.get_mut(&other).unwrap()["svTradeInvites"] = serde_json::to_value(rows)?;
            change.packets.push((other, "invite", json!({"kind":"trade","from":db.characters[&who]["name"],"expires":now.saturating_add(INVITE_DURATION)})));
        }
        "inviteReply" => {
            let wanted = data["from"].as_str().unwrap_or("");
            let other = db
                .characters
                .iter()
                .find(|(_, ch)| ch["name"] == wanted)
                .map(|(id, _)| *id)
                .ok_or_else(|| anyhow::anyhow!("Không tìm thấy đạo hữu này."))?;
            let mut rows = invites(&db.characters[&who]);
            let invitation = rows
                .iter()
                .find(|i| i.from == other && i.expires > now)
                .cloned()
                .ok_or_else(|| anyhow::anyhow!("Lời mời giao dịch đã hết hạn."))?;
            rows.retain(|i| i.from != other && i.expires > now);
            db.characters.get_mut(&who).unwrap()["svTradeInvites"] = serde_json::to_value(rows)?;
            if data["accept"] == true {
                pair_ready(state, db, online, [other, who], false)?;
                anyhow::ensure!(
                    invitation.from_session == current(state, online, other)?.session
                        && invitation.to_session == current(state, online, who)?.session,
                    "Phiên đăng nhập của lời mời đã thay đổi."
                );
                anyhow::ensure!(
                    read_trade(db, who).is_none() && read_trade(db, other).is_none(),
                    "Đạo hữu đang giao dịch."
                );
                let trade = Trade {
                    id: uuid::Uuid::new_v4().to_string(),
                    ids: [other, who],
                    sessions: [invitation.from_session, invitation.to_session],
                    until: now.saturating_add(DURATION),
                    offers: [Offer::default(), Offer::default()],
                };
                write_trade(db, &trade)?;
                views(db, &trade, &mut change);
            }
        }
        "tradeCancel" => {
            if let Some(trade) = read_trade(db, who) {
                clear_trade(db, &trade, &mut change);
            } else {
                db.characters.get_mut(&who).unwrap()["svTrade"] = Value::Null;
                change.packets.push((who, "trade", Value::Null));
            }
        }
        _ => {
            let mut trade = read_trade(db, who)
                .ok_or_else(|| anyhow::anyhow!("Không có giao dịch đang mở."))?;
            validate_sessions(state, db, online, &trade, now, true)?;
            let i = usize::from(trade.ids[1] == who);
            let ch = &db.characters[&who];
            match cmd {
                "tradePut" => {
                    anyhow::ensure!(
                        !trade.offers[i].locked,
                        "Hãy mở khóa trước khi thay đổi vật phẩm."
                    );
                    let uid = data["uid"].as_str().unwrap_or("");
                    let item = owned_item(state, ch, uid, data["qty"].as_i64().unwrap_or(1))?;
                    if let Some(pos) = trade.offers[i].items.iter().position(|s| s["uid"] == uid) {
                        trade.offers[i].items[pos] = item;
                    } else {
                        anyhow::ensure!(
                            trade.offers[i].items.len() < MAX_ITEMS,
                            "Đã hết tám ô giao dịch."
                        );
                        trade.offers[i].items.push(item);
                    }
                    unlock(&mut trade);
                }
                "tradeTake" => {
                    anyhow::ensure!(
                        !trade.offers[i].locked,
                        "Hãy mở khóa trước khi thay đổi vật phẩm."
                    );
                    let uid = data["uid"].as_str().unwrap_or("");
                    anyhow::ensure!(
                        trade.offers[i].items.iter().any(|s| s["uid"] == uid),
                        "Vật phẩm không nằm trong giao dịch."
                    );
                    trade.offers[i].items.retain(|s| s["uid"] != uid);
                    unlock(&mut trade);
                }
                "tradeLt" => {
                    anyhow::ensure!(
                        !trade.offers[i].locked,
                        "Hãy mở khóa trước khi thay đổi số tiền."
                    );
                    let amount = data["amount"]
                        .as_i64()
                        .ok_or_else(|| anyhow::anyhow!("Số tiền không hợp lệ."))?;
                    anyhow::ensure!(
                        (0..=MAX_LT).contains(&amount)
                            && ch["wallet"]["ltThuong"].as_i64().unwrap_or(0) >= amount,
                        "Không đủ Linh Thạch thường hoặc số tiền không hợp lệ."
                    );
                    trade.offers[i].lt = amount;
                    unlock(&mut trade);
                }
                "tradeLock" => {
                    validate_offer(state, ch, &trade.offers[i])?;
                    trade.offers[i].locked = !trade.offers[i].locked;
                    for offer in &mut trade.offers {
                        offer.confirmed = false;
                    }
                }
                "tradeConfirm" => {
                    anyhow::ensure!(
                        trade.offers.iter().all(|o| o.locked),
                        "Hai bên cần khóa giao dịch trước."
                    );
                    for j in 0..2 {
                        validate_offer(state, &db.characters[&trade.ids[j]], &trade.offers[j])?;
                    }
                    trade.offers[i].confirmed = true;
                    if trade.offers.iter().all(|o| o.confirmed) {
                        complete(state, db, &trade, &mut change)?;
                        return Ok(change);
                    }
                }
                _ => anyhow::bail!("Lệnh giao dịch không hợp lệ."),
            }
            write_trade(db, &trade)?;
            views(db, &trade, &mut change);
        }
    }
    Ok(change)
}

fn dispatch(change: Change, online: &Online) {
    for (id, kind, data) in change.packets {
        if let Some(live) = online.get(&id) {
            send_room_msg(&live.tx, kind, data);
        }
    }
}

/// Route every public direct-trade command, including the shared inviteReply.
pub async fn handle(state: &Arc<AppState>, who: u64, tx: &Sender, cmd: &str, data: &Value) -> bool {
    if !matches!(
        cmd,
        "tradeAsk"
            | "tradePut"
            | "tradeTake"
            | "tradeLt"
            | "tradeLock"
            | "tradeConfirm"
            | "tradeCancel"
    ) && !(cmd == "inviteReply" && data["kind"] == "trade")
    {
        return false;
    }
    let now = Utc::now().timestamp_millis();
    tick(state, now).await;
    let online = online(state).await;
    if online.get(&who).is_none_or(|p| !p.tx.same_channel(tx)) {
        reject_action(tx, "Phiên đăng nhập đã thay đổi.");
        return true;
    }
    let result = state
        .mutate_persisted(|db| transact(state, db, who, cmd, data, now, &online))
        .await;
    match result {
        Ok(change) => dispatch(change, &online),
        Err(e) => reject_action(tx, &e.to_string()),
    }
    true
}

/// Call outside room locks. Idle worlds do not write snapshots. Disconnection,
/// travel, distance, death and expiry cancel reservations without taking items.
pub async fn tick(state: &Arc<AppState>, now: i64) {
    let trades = {
        let db = state.db.read().await;
        let mut seen = HashSet::new();
        db.characters
            .keys()
            .filter_map(|id| read_trade(&db, *id))
            .filter(|t| seen.insert(t.id.clone()))
            .collect::<Vec<_>>()
    };
    if trades.is_empty() {
        return;
    }
    let online = online(state).await;
    let invalid = {
        let db = state.db.read().await;
        trades
            .into_iter()
            .filter(|t| validate_sessions(state, &db, &online, t, now, false).is_err())
            .collect::<Vec<_>>()
    };
    if invalid.is_empty() {
        return;
    }
    let result = state
        .mutate_persisted(|db| {
            let mut change = Change::default();
            for old in invalid {
                // Re-check after acquiring the transaction lock: a concurrent
                // successful completion/new trade must not be overwritten.
                if let Some(trade) =
                    read_trade(db, old.ids[0]).or_else(|| read_trade(db, old.ids[1]))
                {
                    if trade.id == old.id
                        && validate_sessions(state, db, &online, &trade, now, false).is_err()
                    {
                        clear_trade(db, &trade, &mut change);
                    }
                }
            }
            Ok(change)
        })
        .await;
    match result {
        Ok(change) => dispatch(change, &online),
        Err(e) => tracing::warn!("trade cancellation was not persisted: {e}"),
    }
}

/// A persisted offer never survives changing either participant's login session.
pub async fn restore(state: &Arc<AppState>, who: u64, tx: &Sender) {
    tick(state, Utc::now().timestamp_millis()).await;
    let db = state.db.read().await;
    let mut change = Change::default();
    if let Some(trade) = read_trade(&db, who) {
        views(&db, &trade, &mut change);
        for (id, kind, data) in change.packets {
            if id == who {
                send_room_msg(tx, kind, data);
            }
        }
    } else {
        send_room_msg(tx, "trade", Value::Null);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    struct Fixture {
        state: Arc<AppState>,
        online: Online,
        _rx: Vec<mpsc::UnboundedReceiver<String>>,
    }

    impl Fixture {
        async fn new() -> Self {
            let state = test_support::state();
            let mut online = HashMap::new();
            let mut receivers = Vec::new();
            for id in 1..=3 {
                let (tx, rx) = mpsc::unbounded_channel();
                receivers.push(rx);
                let session = format!("session-{id}");
                state.active_sessions.insert(id, session.clone());
                online.insert(
                    id,
                    Live {
                        session,
                        room: "vanKhe:1".into(),
                        x: 10.0 + id as f64,
                        y: 10.0,
                        alive: true,
                        action: String::new(),
                        tx,
                    },
                );
                let mut ch = state
                    .build_new_character(id, &format!("P{id}"), "thaiHu", &json!({}), "kim")
                    .await;
                ch["realm"] = json!(1);
                ch["layer"] = json!(1);
                ch["trial"] = Value::Null;
                ch["wallet"]["ltThuong"] = json!(1000);
                ch["inventory"] = json!([]);
                state.db.write().await.characters.insert(id, ch);
            }
            Self {
                state,
                online,
                _rx: receivers,
            }
        }

        async fn request(
            &self,
            who: u64,
            cmd: &str,
            data: Value,
            now: i64,
        ) -> anyhow::Result<Change> {
            self.state
                .mutate_persisted(|db| {
                    transact(&self.state, db, who, cmd, &data, now, &self.online)
                })
                .await
        }

        async fn start(&self, now: i64) {
            self.request(1, "tradeAsk", json!({"name":"P2"}), now)
                .await
                .unwrap();
            self.request(
                2,
                "inviteReply",
                json!({"kind":"trade","from":"P1","accept":true}),
                now + 1,
            )
            .await
            .unwrap();
        }

        async fn lock(&self, now: i64) {
            self.request(1, "tradeLock", json!({}), now).await.unwrap();
            self.request(2, "tradeLock", json!({}), now).await.unwrap();
        }
    }

    #[tokio::test]
    async fn two_confirmations_swap_real_items_and_lt_atomically_with_fresh_uids() {
        let f = Fixture::new().await;
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["inventory"] = json!([
                {"id":"hoiKhiDan","uid":"stack-a","qty":6},
                {"id":"wp_thaiHu_1","uid":"gear-a","qty":1,"q":2,"roll":{"patk":17}}
            ]);
            db.characters.get_mut(&2).unwrap()["inventory"] = json!([
                {"id":"ngungThanDan","uid":"stack-b","qty":4}
            ]);
        }
        f.start(1000).await;
        f.request(
            1,
            "tradePut",
            json!({"uid":"stack-a","qty":2,"id":"forged","q":99}),
            1002,
        )
        .await
        .unwrap();
        f.request(1, "tradePut", json!({"uid":"gear-a","qty":1}), 1002)
            .await
            .unwrap();
        f.request(2, "tradePut", json!({"uid":"stack-b","qty":3}), 1002)
            .await
            .unwrap();
        f.request(1, "tradeLt", json!({"amount":125}), 1002)
            .await
            .unwrap();
        f.request(2, "tradeLt", json!({"amount":40}), 1002)
            .await
            .unwrap();
        assert!(f.request(1, "tradeConfirm", json!({}), 1003).await.is_err());
        f.lock(1004).await;
        f.request(1, "tradeConfirm", json!({}), 1005).await.unwrap();
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ltThuong"],
            1000
        );
        // Replaying one party's confirmation never substitutes for the other.
        f.request(1, "tradeConfirm", json!({}), 1005).await.unwrap();
        let change = f.request(2, "tradeConfirm", json!({}), 1006).await.unwrap();
        let db = f.state.db.read().await;
        assert_eq!(db.characters[&1]["wallet"]["ltThuong"], 915);
        assert_eq!(db.characters[&2]["wallet"]["ltThuong"], 1085);
        assert_eq!(db.characters[&1]["inventory"][0]["qty"], 4);
        assert_eq!(db.characters[&1]["inventory"][0]["uid"], "stack-a");
        let gear = db.characters[&2]["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .find(|s| s["id"] == "wp_thaiHu_1")
            .unwrap();
        assert_eq!(gear["roll"]["patk"], 17);
        assert_eq!(gear["q"], 2);
        assert_ne!(gear["uid"], "gear-a");
        assert!(db.characters[&1]["svTrade"].is_null());
        assert!(db.characters[&2]["svTrade"].is_null());
        let final_view = change
            .packets
            .iter()
            .find(|(id, kind, v)| *id == 1 && *kind == "trade" && v.is_object())
            .unwrap();
        assert_eq!(final_view.2["mine"]["confirmed"], true);
        assert_eq!(final_view.2["theirs"]["confirmed"], true);
        let snapshot = serde_json::to_value(&*db).unwrap();
        drop(db);
        assert!(f.request(2, "tradeConfirm", json!({}), 1007).await.is_err());
        let reloaded = AppState::load(f.state.base_dir.clone()).unwrap();
        assert_eq!(
            serde_json::to_value(&*reloaded.db.read().await).unwrap(),
            snapshot
        );
    }

    #[tokio::test]
    async fn public_gates_invites_sessions_and_foreign_commands_are_enforced() {
        let mut f = Fixture::new().await;
        assert!(f
            .request(1, "tradeAsk", json!({"name":"P1"}), 1000)
            .await
            .is_err());
        assert!(f
            .request(
                2,
                "inviteReply",
                json!({"kind":"trade","from":"P1","accept":true}),
                1000
            )
            .await
            .is_err());
        f.state.db.write().await.characters.get_mut(&1).unwrap()["realm"] = json!(0);
        assert!(f
            .request(1, "tradeAsk", json!({"name":"P2"}), 1000)
            .await
            .is_err());
        f.state.db.write().await.characters.get_mut(&1).unwrap()["realm"] = json!(1);
        f.online.get_mut(&2).unwrap().x = 23.0001;
        assert!(f
            .request(1, "tradeAsk", json!({"name":"P2"}), 1000)
            .await
            .is_err());
        f.online.get_mut(&2).unwrap().x = 23.0; // exactly twelve is allowed.
        f.request(1, "tradeAsk", json!({"name":"P2"}), 1000)
            .await
            .unwrap();
        assert!(f
            .request(
                2,
                "inviteReply",
                json!({"kind":"trade","from":"P1","accept":true}),
                31000
            )
            .await
            .is_err());
        f.request(1, "tradeAsk", json!({"name":"P2"}), 32000)
            .await
            .unwrap();
        f.online.get_mut(&2).unwrap().room = "vanKhe:2".into();
        assert!(f
            .request(
                2,
                "inviteReply",
                json!({"kind":"trade","from":"P1","accept":true}),
                32001
            )
            .await
            .is_err());
        f.online.get_mut(&2).unwrap().room = "vanKhe:1".into();
        f.state.active_sessions.insert(2, "new-session".into());
        assert!(f
            .request(
                2,
                "inviteReply",
                json!({"kind":"trade","from":"P1","accept":true}),
                32001
            )
            .await
            .is_err());
        f.online.get_mut(&2).unwrap().session = "new-session".into();
        assert!(f
            .request(
                2,
                "inviteReply",
                json!({"kind":"trade","from":"P1","accept":true}),
                32001
            )
            .await
            .is_err());
        f.request(1, "tradeAsk", json!({"name":"P2"}), 33000)
            .await
            .unwrap();
        f.request(
            2,
            "inviteReply",
            json!({"kind":"trade","from":"P1","accept":true}),
            33001,
        )
        .await
        .unwrap();
        assert!(f
            .request(3, "tradeLt", json!({"amount":1}), 33002)
            .await
            .is_err());
        assert!(f
            .request(3, "tradeAsk", json!({"name":"P2"}), 33002)
            .await
            .is_err());
        f.online.get_mut(&1).unwrap().action = "breakthrough".into();
        assert!(f.request(1, "tradeLock", json!({}), 33003).await.is_err());
        f.online.get_mut(&1).unwrap().action = "cast".into();
        f.request(1, "tradeLock", json!({}), 33004).await.unwrap();
        f.state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!({"id":"trial"});
        assert!(f.request(1, "tradeLock", json!({}), 33005).await.is_err());
        // Cancel remains possible even while dead or busy.
        f.online.get_mut(&1).unwrap().alive = false;
        f.request(1, "tradeCancel", json!({}), 33006).await.unwrap();
    }

    #[tokio::test]
    async fn item_restrictions_eight_slots_and_lock_changes_are_authoritative() {
        let f = Fixture::new().await;
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["inventory"] = json!([
                {"id":"hoiKhiDan","uid":"ok","qty":100},
                {"id":"wp_thaiHu_1","uid":"gear","qty":1},
                {"id":"hoiKhiDan","uid":"bound","qty":1,"bound":true},
                {"id":"hoiKhiDan","uid":"locked","qty":1,"locked":true},
                {"id":"wp_thaiHu_1","uid":"plus","qty":1,"plus":1},
                {"id":"wp_thaiHu_1","uid":"star","qty":1,"star":1},
                {"id":"wp_thaiHu_1","uid":"sock","qty":1,"sock":["gem"]}
            ]);
        }
        f.start(1000).await;
        for uid in ["bound", "locked", "plus", "star", "sock", "nonexistent"] {
            assert!(
                f.request(1, "tradePut", json!({"uid":uid,"qty":1}), 1002)
                    .await
                    .is_err(),
                "{uid}"
            );
        }
        for qty in [-1, 0, 101, 10000] {
            assert!(f
                .request(1, "tradePut", json!({"uid":"ok","qty":qty}), 1002)
                .await
                .is_err());
        }
        assert!(f
            .request(1, "tradePut", json!({"uid":"gear","qty":2}), 1002)
            .await
            .is_err());
        f.request(1, "tradePut", json!({"uid":"ok","qty":3}), 1002)
            .await
            .unwrap();
        f.request(1, "tradePut", json!({"uid":"ok","qty":4}), 1002)
            .await
            .unwrap();
        assert_eq!(
            read_trade(&*f.state.db.read().await, 1).unwrap().offers[0]
                .items
                .len(),
            1
        );
        for amount in [-1, 1001, MAX_LT + 1] {
            assert!(f
                .request(1, "tradeLt", json!({"amount":amount}), 1002)
                .await
                .is_err());
        }
        assert!(f
            .request(1, "tradeLt", json!({"amount":0.5}), 1002)
            .await
            .is_err());
        f.request(2, "tradeLock", json!({}), 1003).await.unwrap();
        f.request(1, "tradeLt", json!({"amount":1}), 1004)
            .await
            .unwrap();
        assert!(!read_trade(&*f.state.db.read().await, 1).unwrap().offers[1].locked);
        f.lock(1005).await;
        assert!(f
            .request(1, "tradeTake", json!({"uid":"ok"}), 1006)
            .await
            .is_err());
        assert!(f
            .request(1, "tradeLt", json!({"amount":2}), 1006)
            .await
            .is_err());
        f.request(1, "tradeConfirm", json!({}), 1007).await.unwrap();
        f.request(2, "tradeLock", json!({}), 1008).await.unwrap();
        assert!(read_trade(&*f.state.db.read().await, 1)
            .unwrap()
            .offers
            .iter()
            .all(|o| !o.confirmed));
        f.request(1, "tradeLock", json!({}), 1009).await.unwrap();
        f.request(1, "tradeTake", json!({"uid":"ok"}), 1010)
            .await
            .unwrap();
        assert!(read_trade(&*f.state.db.read().await, 1).unwrap().offers[0]
            .items
            .is_empty());
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["inventory"] = json!((0..9)
                .map(|i| json!({"id":"wp_thaiHu_1","uid":format!("g{i}"),"qty":1}))
                .collect::<Vec<_>>());
        }
        for i in 0..8 {
            f.request(1, "tradePut", json!({"uid":format!("g{i}"),"qty":1}), 1011)
                .await
                .unwrap();
        }
        assert!(f
            .request(1, "tradePut", json!({"uid":"g8","qty":1}), 1012)
            .await
            .is_err());
    }

    #[tokio::test]
    async fn changed_ownership_and_full_recipient_bag_cannot_partially_settle() {
        let f = Fixture::new().await;
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["inventory"] =
                json!([{"id":"wp_thaiHu_1","uid":"offered","qty":1,"q":1}]);
            db.characters.get_mut(&2).unwrap()["inventory"] = json!((0..64)
                .map(|i| json!({"id":"wp_thaiHu_1","uid":format!("full{i}"),"qty":1}))
                .collect::<Vec<_>>());
        }
        f.start(1000).await;
        f.request(1, "tradePut", json!({"uid":"offered","qty":1}), 1002)
            .await
            .unwrap();
        f.request(1, "tradeLt", json!({"amount":20}), 1002)
            .await
            .unwrap();
        f.lock(1003).await;
        f.request(1, "tradeConfirm", json!({}), 1004).await.unwrap();
        let before = serde_json::to_value(&*f.state.db.read().await).unwrap();
        assert!(f.request(2, "tradeConfirm", json!({}), 1005).await.is_err());
        assert_eq!(
            serde_json::to_value(&*f.state.db.read().await).unwrap(),
            before
        );
        f.state.db.write().await.characters.get_mut(&1).unwrap()["inventory"][0]["bound"] =
            json!(true);
        assert!(f.request(2, "tradeConfirm", json!({}), 1006).await.is_err());
        {
            let mut db = f.state.db.write().await;
            db.characters.get_mut(&1).unwrap()["inventory"] = json!([]);
        }
        assert!(f.request(2, "tradeConfirm", json!({}), 1007).await.is_err());
        assert_eq!(
            f.state.db.read().await.characters[&1]["wallet"]["ltThuong"],
            1000
        );
    }

    #[tokio::test]
    async fn equal_slot_swaps_work_in_full_bags_and_disk_failure_rolls_back_both_players() {
        let f = Fixture::new().await;
        for id in 1..=2 {
            f.state.db.write().await.characters.get_mut(&id).unwrap()["inventory"] = json!((0..64)
                .map(|i| json!({"id":"wp_thaiHu_1","uid":format!("p{id}g{i}"),"qty":1,"q":id}))
                .collect::<Vec<_>>());
        }
        f.start(1000).await;
        for id in 1..=2 {
            f.request(
                id,
                "tradePut",
                json!({"uid":format!("p{id}g0"),"qty":1}),
                1002,
            )
            .await
            .unwrap();
        }
        f.lock(1003).await;
        f.request(1, "tradeConfirm", json!({}), 1004).await.unwrap();
        let before = serde_json::to_value(&*f.state.db.read().await).unwrap();
        let path = f.state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&path).unwrap();
        assert!(f.request(2, "tradeConfirm", json!({}), 1005).await.is_err());
        assert_eq!(
            serde_json::to_value(&*f.state.db.read().await).unwrap(),
            before
        );
        std::fs::remove_dir(&path).unwrap();
        f.request(2, "tradeConfirm", json!({}), 1006).await.unwrap();
        let db = f.state.db.read().await;
        for id in 1..=2 {
            assert_eq!(
                db.characters[&id]["inventory"].as_array().unwrap().len(),
                64
            );
            assert!(db.characters[&id]["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .any(|s| s["q"] == 3 - id));
        }
    }

    #[tokio::test]
    async fn runtime_tick_cancels_restart_expiry_travel_and_disconnect_without_escrow() {
        let mut f = Fixture::new().await;
        let room = f.state.get_or_create_room("vanKhe", 1).await;
        for id in 1..=2 {
            let live = &f.online[&id];
            let mut p = test_support::player(id, live.tx.clone());
            p.session_id = live.session.clone();
            p.x = live.x;
            p.y = live.y;
            room.write().await.players.insert(p.session_id.clone(), p);
        }
        f.start(1000).await;
        // Client's old confirmation is harmless after an expired trade.
        tick(&f.state, 301001).await;
        assert!(read_trade(&*f.state.db.read().await, 1).is_none());
        f.start(400000).await;
        f.state.active_sessions.remove(&2);
        tick(&f.state, 400010).await;
        assert!(read_trade(&*f.state.db.read().await, 1).is_none());
        f.state
            .active_sessions
            .insert(2, f.online[&2].session.clone());
        f.start(500000).await;
        room.write()
            .await
            .players
            .get_mut(&f.online[&2].session)
            .unwrap()
            .x = 100.0;
        tick(&f.state, 500010).await;
        assert!(read_trade(&*f.state.db.read().await, 1).is_none());
        room.write()
            .await
            .players
            .get_mut(&f.online[&2].session)
            .unwrap()
            .x = 12.0;
        f.start(600000).await;
        let loaded = AppState::load(f.state.base_dir.clone()).unwrap();
        tick(&loaded, 600010).await; // no online canonical sessions after restart.
        assert!(read_trade(&*loaded.db.read().await, 1).is_none());
        assert_eq!(
            loaded.db.read().await.characters[&1]["wallet"]["ltThuong"],
            1000
        );
        assert_eq!(
            loaded.db.read().await.characters[&2]["wallet"]["ltThuong"],
            1000
        );
        // A replaced socket cannot act through the public handler.
        f.online.get_mut(&1).unwrap().tx = mpsc::unbounded_channel().0;
        assert!(
            handle(
                &f.state,
                1,
                &f.online[&1].tx,
                "tradeAsk",
                &json!({"name":"P2"})
            )
            .await
        );
    }

    #[tokio::test]
    async fn public_handler_routes_invites_and_delivers_confirmed_loot_then_close() {
        let mut f = Fixture::new().await;
        let room = f.state.get_or_create_room("vanKhe", 1).await;
        for id in 1..=2 {
            let live = &f.online[&id];
            let mut p = test_support::player(id, live.tx.clone());
            p.session_id = live.session.clone();
            p.x = live.x;
            p.y = live.y;
            room.write().await.players.insert(p.session_id.clone(), p);
        }
        let send = |who, cmd: &'static str, data| {
            let tx = f.online[&who].tx.clone();
            let state = f.state.clone();
            async move { assert!(handle(&state, who, &tx, cmd, &data).await) }
        };
        assert!(
            !handle(
                &f.state,
                1,
                &f.online[&1].tx,
                "inviteReply",
                &json!({"kind":"party"})
            )
            .await
        );
        send(1, "tradeAsk", json!({"name":"P2"})).await;
        let invited: Value = serde_json::from_str(&f._rx[1].try_recv().unwrap()).unwrap();
        assert_eq!(invited["type"], "invite");
        assert_eq!(invited["data"]["kind"], "trade");
        send(
            2,
            "inviteReply",
            json!({"kind":"trade","from":"P1","accept":true}),
        )
        .await;
        send(1, "tradeLt", json!({"amount":25})).await;
        send(1, "tradeLock", json!({})).await;
        send(2, "tradeLock", json!({})).await;
        send(1, "tradeConfirm", json!({})).await;
        send(2, "tradeConfirm", json!({})).await;
        let frames = std::iter::from_fn(|| f._rx[1].try_recv().ok())
            .map(|s| serde_json::from_str::<Value>(&s).unwrap())
            .collect::<Vec<_>>();
        let final_confirmed = frames
            .iter()
            .position(|p| {
                p["type"] == "trade"
                    && p["data"]["mine"]["confirmed"] == true
                    && p["data"]["theirs"]["confirmed"] == true
            })
            .unwrap();
        let closed = frames
            .iter()
            .position(|p| p["type"] == "trade" && p["data"].is_null())
            .unwrap();
        assert!(final_confirmed < closed);
        assert_eq!(frames[final_confirmed]["data"]["theirs"]["lt"], 25);
        assert_eq!(
            f.state.db.read().await.characters[&2]["wallet"]["ltThuong"],
            1025
        );
        // A stale socket with the same account cannot borrow the new socket's authority.
        let (stale, mut stale_rx) = mpsc::unbounded_channel();
        assert!(handle(&f.state, 1, &stale, "tradeAsk", &json!({"name":"P2"})).await);
        let rejected: Value = serde_json::from_str(&stale_rx.try_recv().unwrap()).unwrap();
        assert_eq!(rejected["type"], "toast");
        assert!(f.state.db.read().await.characters[&2]["svTradeInvites"]
            .as_array()
            .unwrap()
            .is_empty());
    }
}
