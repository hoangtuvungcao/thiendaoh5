//! Durable Đấu Bảo from authoritative event finishes. Prices, pool gates,
//! one-minute extension, guild-to-world fallback and bound mailed winnings
//! follow public tongVan.js Xo/Fo/Lo/Ro/Vo and vi.v2 auction rules.
use crate::state::{AppState, MapRoom, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use anyhow::{anyhow, ensure, Result};
use rand::Rng;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::{HashMap, HashSet};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

const KEY: &str = "guild:auction:v1";
const DURATION: i64 = 1_800_000;
const EXTENSION: i64 = 60_000;
const TENURE: i64 = 86_400_000;
const MAX_SAFE: i64 = 9_007_199_254_740_991;

#[derive(Clone, Serialize, Deserialize)]
struct Lot {
    id: i64,
    guild: String,
    source: String,
    item: String,
    qty: i64,
    price: i64,
    step: i64,
    buyout: i64,
    eligible: Vec<u64>,
    started_at: i64,
    ends_at: i64,
    world: bool,
    bid: i64,
    bidder: Option<u64>,
    bidder_name: String,
    status: String,
    settled_at: i64,
}

#[derive(Default, Serialize, Deserialize)]
struct Book {
    next_id: i64,
    lots: Vec<Lot>,
    #[serde(default)]
    publish_pending: bool,
    // Permanent event receipts prevent a repeated finish/restart from minting
    // another set even after closed lot history has been compacted.
    events: HashMap<String, Vec<i64>>,
}

fn load(db: &PersistentDb) -> Result<Book> {
    match db.liveops_state.get(KEY) {
        None => Ok(Book {
            next_id: 1,
            ..Book::default()
        }),
        Some(value) => {
            serde_json::from_value(value.clone()).map_err(|_| anyhow!("Sổ Đấu Bảo không hợp lệ."))
        }
    }
}

fn save(db: &mut PersistentDb, book: Book) -> Result<()> {
    db.liveops_state
        .insert(KEY.into(), serde_json::to_value(book)?);
    Ok(())
}

struct PoolItem {
    id: String,
    qty: i64,
    price: i64,
    weight: f64,
    from: i64,
    until: i64,
    buy: i64,
    group: &'static str,
}

fn pool(world_boss: bool) -> Vec<PoolItem> {
    let mut result = Vec::new();
    let mut add = |id: String, qty, reference: i64, weight, from, until, start: f64, buy, group| {
        result.push(PoolItem {
            id,
            qty,
            price: (reference as f64 * start).round().max(1.0) as i64,
            weight,
            from,
            until,
            buy,
            group,
        });
    };
    if world_boss {
        for (id, qty, price, from) in [
            ("linhThuTinh", 10, 30, 0),
            ("thanHoaTinh", 10, 60, 0),
            ("thaiVanCam", 10, 100, 0),
            ("hongMongTinh", 1, 75, 0),
            ("thangPhamThach", 1, 350, 4),
            ("canKhonTinh", 1, 60, 4),
        ] {
            add(id.into(), qty, price, 1.0, from, i64::MAX, 1.0, 4, "world");
        }
        return result;
    }
    for element in ["kim", "moc", "thuy", "hoa", "tho"] {
        for branch in ["Sat", "Ho", "Than", "Ngung"] {
            add(
                format!("biTich_{element}{branch}"),
                1,
                200,
                0.8,
                0,
                5,
                0.5,
                6,
                "congPhap",
            );
        }
    }
    add(
        "vanPhapBiTich".into(),
        1,
        680,
        3.0,
        7,
        i64::MAX,
        0.5,
        6,
        "congPhap",
    );
    add(
        "kinhVan".into(),
        10,
        150,
        8.0,
        0,
        i64::MAX,
        0.5,
        4,
        "congPhap",
    );
    for (id, reference) in [
        ("kienBich", 75),
        ("cuongKich", 75),
        ("linhMan", 75),
        ("truongSinh", 75),
        ("tatPhong", 75),
        ("lietDiem", 125),
        ("hanBang", 125),
        ("hapHuyet", 125),
        ("hoChu", 125),
        ("phaGiap", 125),
        ("doanSinh", 125),
        ("phanChan", 75),
        ("kienTam", 75),
        ("ngungThan", 75),
    ] {
        add(
            format!("thuThu_{id}"),
            1,
            reference,
            4.0 / 14.0,
            0,
            i64::MAX,
            0.3,
            4,
            "pet",
        );
    }
    for (id, qty, reference, w, from, start, group) in [
        ("thuNoan", 1, 60, 4.0, 0, 0.5, "pet"),
        ("thuHonThach", 2, 90, 10.0, 0, 0.5, "pet"),
        ("thanThuAn", 2, 120, 6.0, 4, 0.5, "pet"),
        ("hoPhuThach", 10, 100, 6.0, 0, 0.3, "forge"),
        ("honNguyenThach", 50, 70, 13.0, 5, 0.5, "forge"),
        ("onKiemThach", 10, 100, 8.0, 0, 0.5, "sword"),
        ("theTuLuyen7", 1, 150, 6.0, 0, 0.3, "sword"),
        ("thongMachDan", 5, 150, 5.0, 2, 0.5, "tuLuyen"),
        ("honTinh", 10, 120, 5.0, 4, 0.5, "tuLuyen"),
    ] {
        add(
            id.into(),
            qty,
            reference,
            w,
            from,
            i64::MAX,
            start,
            4,
            group,
        );
    }
    for element in ["kim", "moc", "thuy", "hoa", "tho"] {
        add(
            format!("gem_{element}_3"),
            1,
            120,
            0.8,
            0,
            i64::MAX,
            0.3,
            4,
            "forge",
        );
    }
    for kind in [
        "hamTran",
        "amHuyet",
        "voTuong",
        "thienVong",
        "thanhDong",
        "dinhSon",
    ] {
        add(
            format!("gem_{kind}_3"),
            1,
            300,
            0.5,
            5,
            i64::MAX,
            0.5,
            4,
            "forge",
        );
    }
    result
}

fn server_realm(state: &AppState, db: &PersistentDb) -> i64 {
    state
        .realms_catalog
        .iter()
        .enumerate()
        .filter(|(_, realm)| db.full_realm_opening || realm["openDay"].as_i64().unwrap_or(0) <= 0)
        .map(|(index, _)| index as i64)
        .max()
        .unwrap_or(0)
}

fn chest(id: &str) -> bool {
    id == "hopDauBaoTien" || id.starts_with("hopDauBaoTien_")
}

fn aged_member(db: &PersistentDb, guild: &str, aid: u64, started: i64) -> bool {
    db.characters
        .get(&aid)
        .is_some_and(|ch| ch["guild"] == guild)
        && db
            .guilds
            .iter()
            .find(|g| g["id"] == guild)
            .and_then(|g| g["members"].as_array())
            .is_some_and(|members| {
                members.iter().any(|m| {
                    m["aid"] == aid
                        && m["since"].as_i64().is_some_and(|since| {
                            since >= 0 && since <= started.saturating_sub(TENURE)
                        })
                })
            })
}

/// Called only from a committed server-owned event finish, once per awarded
/// guild. Participants must come from that event's authoritative join ledger.
/// Opening a window and client-supplied finish/reward fields cannot create lots.
#[allow(clippy::too_many_arguments)]
pub(crate) fn create_from_event_in_db(
    state: &AppState,
    db: &mut PersistentDb,
    event_id: &str,
    source: &str,
    guild_id: &str,
    actual_participants: &[u64],
    lot_count: usize,
    event_started_at: i64,
    now: i64,
) -> Result<Vec<i64>> {
    ensure!(
        matches!(
            source,
            "tienMinh" | "thanTuong" | "siege" | "guildBoss" | "worldBoss" | "tongVan"
        ),
        "Nguồn Đấu Bảo không hợp lệ."
    );
    ensure!(
        !event_id.is_empty()
            && event_id.len() <= 256
            && !guild_id.is_empty()
            && lot_count <= 20
            && event_started_at >= 0
            && event_started_at <= now,
        "Đợt Đấu Bảo không hợp lệ."
    );
    let mut book = load(db)?;
    let receipt = serde_json::to_string(&(source, event_id, guild_id))?;
    if let Some(ids) = book.events.get(&receipt) {
        return Ok(ids.clone());
    }
    let mut eligible: Vec<_> = actual_participants
        .iter()
        .copied()
        .filter(|aid| *aid > 0 && aged_member(db, guild_id, *aid, event_started_at))
        .collect();
    eligible.sort_unstable();
    eligible.dedup();
    if lot_count == 0 || eligible.is_empty() {
        book.events.insert(receipt, Vec::new());
        save(db, book)?;
        return Ok(Vec::new());
    }
    let realm = server_realm(state, db);
    let choices: Vec<_> = pool(source == "worldBoss")
        .into_iter()
        .filter(|item| {
            item.weight > 0.0
                && item.from <= realm
                && realm < item.until
                && state.items_catalog.contains_key(&item.id)
                && (source != "guildBoss"
                    || item.group == "tuLuyen"
                    || [
                        "kinhVan",
                        "thuHonThach",
                        "thanThuAn",
                        "honNguyenThach",
                        "onKiemThach",
                        "theTuLuyen7",
                    ]
                    .contains(&item.id.as_str())
                    || (realm < 5 && ["hoPhuThach", "thuNoan"].contains(&item.id.as_str())))
        })
        .map(|mut item| {
            if source == "guildBoss" && item.id == "kinhVan" {
                item.weight += 2.0;
            }
            item
        })
        .collect();
    ensure!(
        !choices.is_empty(),
        "Chưa có bảo vật phù hợp cảnh giới máy chủ."
    );
    ensure!(
        book.lots
            .iter()
            .filter(|l| l.status == "open")
            .count()
            .saturating_add(lot_count)
            <= 10_000,
        "Đang có quá nhiều lô Đấu Bảo."
    );
    let mut ids = Vec::new();
    let mut used = HashSet::new();
    let mut rng = rand::thread_rng();
    for _ in 0..lot_count {
        let unused = choices.iter().any(|item| !used.contains(&item.id));
        let candidates: Vec<_> = choices
            .iter()
            .filter(|item| !unused || !used.contains(&item.id))
            .collect();
        let total: f64 = candidates.iter().map(|item| item.weight).sum();
        let mut roll = rng.gen_range(0.0..total);
        let picked = candidates
            .iter()
            .find(|item| {
                roll -= item.weight;
                roll < 0.0
            })
            .copied()
            .unwrap_or(candidates[candidates.len() - 1]);
        used.insert(picked.id.clone());
        let id = book.next_id.max(1);
        book.next_id = id
            .checked_add(1)
            .filter(|n| *n <= MAX_SAFE)
            .ok_or_else(|| anyhow!("Mã lô đã vượt giới hạn."))?;
        book.lots.push(Lot {
            id,
            guild: guild_id.into(),
            source: source.into(),
            item: picked.id.clone(),
            qty: picked.qty,
            price: picked.price,
            step: ((picked.price as f64 * 0.05).round() as i64).max(1),
            buyout: picked.price * picked.buy,
            eligible: eligible.clone(),
            started_at: event_started_at,
            ends_at: now.saturating_add(DURATION),
            world: eligible.len() < 5 && !chest(&picked.id),
            bid: 0,
            bidder: None,
            bidder_name: String::new(),
            status: "open".into(),
            settled_at: 0,
        });
        ids.push(id);
    }
    book.publish_pending = true;
    book.events.insert(receipt, ids.clone());
    save(db, book)?;
    Ok(ids)
}

fn allowed(db: &PersistentDb, who: u64) -> Result<&Value> {
    ensure!(
        !db.accounts
            .values()
            .any(|account| account.id == who && account.banned),
        "Tài khoản đang bị khóa."
    );
    db.characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))
}

fn can_bid(db: &PersistentDb, lot: &Lot, who: u64) -> bool {
    allowed(db, who).is_ok()
        && if lot.world {
            !lot.eligible.contains(&who)
        } else {
            lot.eligible.contains(&who) && aged_member(db, &lot.guild, who, lot.started_at)
        }
}

pub(crate) fn view_in_db(db: &PersistentDb, who: u64) -> Result<Value> {
    let actor = allowed(db, who)?;
    let book = load(db)?;
    let mut lots = Vec::new();
    let mut any = false;
    for lot in book.lots.iter().filter(|lot| lot.status == "open") {
        if !lot.world && actor["guild"] != lot.guild && !lot.eligible.contains(&who) {
            continue;
        }
        let can = can_bid(db, lot, who);
        any |= can;
        lots.push(json!({"id":lot.id,"item":{"id":lot.item,"qty":lot.qty},
            "src":lot.source,"world":lot.world,"price":lot.price,"step":lot.step,
            "bid":lot.bid,"bidder":lot.bidder_name,"mine":lot.bidder==Some(who),
            "can":can,"endsAt":lot.ends_at,"people":lot.eligible.len()}));
    }
    lots.sort_by_key(|lot| lot["id"].as_i64().unwrap_or(0));
    Ok(json!({"can":any,"lots":lots}))
}

fn mail(
    db: &mut PersistentDb,
    who: u64,
    id: String,
    subject: &str,
    items: Value,
    currency: Option<(&str, i64)>,
    now: i64,
) -> Result<()> {
    let ch = db
        .characters
        .get_mut(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy người nhận Đấu Bảo."))?;
    if ch.get("mail").is_none() {
        ch["mail"] = json!([]);
    }
    let messages = ch["mail"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Hộp thư không hợp lệ."))?;
    ensure!(
        !messages.iter().any(|message| message["id"] == id),
        "Thư Đấu Bảo đã tồn tại."
    );
    let mut message = json!({"id":id,"from":"Đấu Bảo","subject":subject,
        "body":"Quyết toán phiên Đấu Bảo.","at":now,"items":items,"read":false,"claimed":false});
    if let Some((kind, n)) = currency {
        message[kind] = json!(n);
    }
    messages.push(message);
    Ok(())
}

fn refund(db: &mut PersistentDb, who: u64, n: i64, lot: i64, now: i64) -> Result<()> {
    let ch = db
        .characters
        .get_mut(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy người giữ giá."))?;
    let current = ch["wallet"]["ngoc"]
        .as_i64()
        .filter(|n| (0..=MAX_SAFE).contains(n))
        .ok_or_else(|| anyhow!("Số dư Tiên Ngọc không hợp lệ."))?;
    if let Some(sum) = current.checked_add(n).filter(|n| *n <= MAX_SAFE) {
        ch["wallet"]["ngoc"] = json!(sum);
    } else {
        // A capped wallet cannot destroy or stall the prior bidder's escrow.
        mail(
            db,
            who,
            format!("auction:{lot}:refund:{}", uuid::Uuid::new_v4()),
            "Hoàn Tiên Ngọc Đấu Bảo",
            json!([]),
            Some(("ngoc", n)),
            now,
        )?;
    }
    Ok(())
}

fn complete(state: &AppState, db: &mut PersistentDb, lot: &mut Lot, now: i64) -> Result<()> {
    let winner = lot
        .bidder
        .ok_or_else(|| anyhow!("Lô chưa có người giữ giá."))?;
    ensure!(
        lot.bid > 0 && lot.bid <= lot.buyout && !lot.eligible.is_empty(),
        "Sổ giữ giá không hợp lệ."
    );
    ensure!(
        state.items_catalog.contains_key(&lot.item),
        "Bảo vật không tồn tại."
    );
    mail(
        db,
        winner,
        format!("auction:{}:winner", lot.id),
        "Thắng lô Đấu Bảo",
        json!([{"id":lot.item,"qty":lot.qty,"bound":true}]),
        None,
        now,
    )?;
    let share = lot.bid / (lot.eligible.len() as i64);
    if share > 0 {
        for aid in &lot.eligible {
            mail(
                db,
                *aid,
                format!("auction:{}:share:{aid}", lot.id),
                "Lợi tức Đấu Bảo",
                json!([]),
                Some(("khoa", share)),
                now,
            )?;
        }
    }
    if let Some(ch) = db.characters.get_mut(&winner) {
        super::liveops::record_spend(state, ch, lot.bid, now);
        super::liveops::record_progress(state, ch, "auction", 1, now);
    }
    lot.status = "sold".into();
    lot.settled_at = now;
    Ok(())
}

fn advance(state: &AppState, db: &mut PersistentDb, book: &mut Book, now: i64) -> Result<bool> {
    let mut changed = false;
    for lot in book
        .lots
        .iter_mut()
        .filter(|lot| lot.status == "open" && lot.ends_at <= now)
    {
        changed = true;
        if lot.bidder.is_some() {
            complete(state, db, lot, now)?;
        } else if !lot.world && !chest(&lot.item) {
            lot.world = true;
            lot.ends_at = lot.ends_at.saturating_add(DURATION);
            if lot.ends_at <= now {
                lot.status = "expired".into();
                lot.settled_at = now;
            }
        } else {
            lot.status = "expired".into();
            lot.settled_at = now;
        }
    }
    // Event receipts are retained; only obsolete display history is compacted.
    book.lots
        .retain(|lot| lot.status == "open" || now.saturating_sub(lot.settled_at) < 30 * TENURE);
    Ok(changed)
}

pub(crate) fn settle_due_in_db(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<bool> {
    let mut book = load(db)?;
    let changed = advance(state, db, &mut book, now)?;
    if changed {
        save(db, book)?;
    }
    Ok(changed)
}

fn bid_in_db(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    data: &Value,
    now: i64,
) -> Result<()> {
    let id = data["lot"]
        .as_i64()
        .filter(|n| *n > 0 && *n <= MAX_SAFE)
        .ok_or_else(|| anyhow!("Mã lô không hợp lệ."))?;
    let amount = data["amount"]
        .as_i64()
        .filter(|n| *n > 0 && *n <= MAX_SAFE)
        .ok_or_else(|| anyhow!("Giá trả không hợp lệ."))?;
    let mut book = load(db)?;
    let lot = book
        .lots
        .iter_mut()
        .find(|lot| lot.id == id && lot.status == "open")
        .ok_or_else(|| anyhow!("Lô đã đóng."))?;
    ensure!(now < lot.ends_at, "Lô đã hết giờ.");
    ensure!(can_bid(db, lot, who), "Không đủ điều kiện trả giá lô này.");
    ensure!(lot.bidder != Some(who), "Đạo hữu đang giữ giá lô này.");
    if let Some(value) = data.get("chest") {
        ensure!(
            chest(&lot.item) && value.as_str() == Some(lot.item.as_str()),
            "Tiên Khí Hạp không khớp lô."
        );
    }
    let next = if lot.bid > 0 {
        lot.bid.saturating_add(lot.step).min(lot.buyout)
    } else {
        lot.price
    };
    ensure!(
        amount >= next && amount <= lot.buyout,
        "Giá trả phải từ {next} đến {} Tiên Ngọc.",
        lot.buyout
    );
    let actor = allowed(db, who)?;
    let balance = actor["wallet"]["ngoc"]
        .as_i64()
        .filter(|n| (0..=MAX_SAFE).contains(n))
        .ok_or_else(|| anyhow!("Số dư Tiên Ngọc không hợp lệ."))?;
    ensure!(balance >= amount, "Không đủ Tiên Ngọc.");
    let name = actor["name"].as_str().unwrap_or("").to_owned();
    if let Some(previous) = lot.bidder {
        refund(db, previous, lot.bid, lot.id, now)?;
    }
    db.characters.get_mut(&who).unwrap()["wallet"]["ngoc"] = json!(balance - amount);
    lot.bid = amount;
    lot.bidder = Some(who);
    lot.bidder_name = name;
    if amount == lot.buyout {
        complete(state, db, lot, now)?;
    } else {
        lot.ends_at = lot.ends_at.max(now.saturating_add(EXTENSION));
    }
    // Every connected client receives this committed mutation below.
    book.publish_pending = false;
    save(db, book)
}

#[derive(Clone)]
struct Live {
    aid: u64,
    sid: String,
    tx: mpsc::UnboundedSender<String>,
}

async fn online(state: &AppState) -> Vec<Live> {
    let rooms: Vec<_> = state
        .rooms
        .iter()
        .map(|room| room.value().clone())
        .collect();
    let mut found = HashMap::new();
    for room in rooms {
        let room = room.read().await;
        for (sid, p) in &room.players {
            if p.account_id > 0
                && sid == &p.session_id
                && state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|active| active.value() == sid)
            {
                found.insert(
                    p.account_id,
                    Live {
                        aid: p.account_id,
                        sid: sid.clone(),
                        tx: p.tx.clone(),
                    },
                );
            }
        }
    }
    found.into_values().collect()
}

fn current(state: &AppState, live: &Live) -> bool {
    state
        .active_sessions
        .get(&live.aid)
        .is_some_and(|sid| sid.value() == &live.sid)
}

fn packets(db: &PersistentDb, players: &[Live]) -> Vec<(Live, Value, Value)> {
    players
        .iter()
        .filter_map(|live| {
            let ch = db.characters.get(&live.aid)?;
            Some((live.clone(), view_in_db(db, live.aid).ok()?, ch.clone()))
        })
        .collect()
}

fn publish(state: &AppState, packets: Vec<(Live, Value, Value)>) {
    for (live, auction, ch) in packets {
        if current(state, &live) {
            send_room_msg(&live.tx, "wallet", ch["wallet"].clone());
            send_room_msg(&live.tx, "me", ch);
            send_room_msg(&live.tx, "auction", auction);
        }
    }
}

pub(crate) async fn handle(
    state: &Arc<AppState>,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    handle_at(
        state,
        who,
        tx,
        cmd,
        data,
        chrono::Utc::now().timestamp_millis(),
    )
    .await
}

async fn handle_at(
    state: &Arc<AppState>,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
    now: i64,
) -> bool {
    if !matches!(cmd, "auctionList" | "auctionBid") {
        return false;
    }
    let players = online(state).await;
    let Some(actor) = players
        .iter()
        .find(|live| live.aid == who && live.tx.same_channel(tx))
    else {
        reject_action(tx, "Phiên chơi đã thay đổi. Vui lòng kết nối lại.");
        return true;
    };
    // Expired lots settle independently of a late/invalid bid. Thus a rejected
    // request cannot keep an elapsed lot or its held balance alive.
    let settled = state
        .mutate_persisted(|db| {
            ensure!(current(state, actor), "Phiên chơi đã thay đổi.");
            settle_due_in_db(state, db, now)
        })
        .await;
    if let Err(error) = settled {
        reject_action(tx, &error.to_string());
        return true;
    }
    if cmd == "auctionBid" {
        let result = state
            .mutate_persisted_finalized(
                |db| {
                    ensure!(current(state, actor), "Phiên chơi đã thay đổi.");
                    bid_in_db(state, db, who, data, now)?;
                    Ok(Vec::new())
                },
                |db, out| {
                    *out = packets(db, &players);
                },
            )
            .await;
        match result {
            Ok(out) => publish(state, out),
            Err(error) => {
                reject_action(tx, &error.to_string());
                let db = state.db.read().await;
                publish(state, packets(&db, &players));
            }
        }
    } else {
        let db = state.db.read().await;
        if settled.unwrap_or(false) {
            publish(state, packets(&db, &players));
        } else if current(state, actor) {
            match view_in_db(&db, who) {
                Ok(view) => send_room_msg(tx, "auction", view),
                Err(error) => reject_action(tx, &error.to_string()),
            }
        }
    }
    true
}

pub(crate) async fn tick(state: &Arc<AppState>, _room: &Arc<RwLock<MapRoom>>, now: i64) {
    let due = {
        let db = state.db.read().await;
        super::tong_van::due(&db, now)
            || super::social_economy::guild_siege::due(&db, now)
            || db.liveops_state.get(KEY).is_some_and(|book| {
                book["publish_pending"] == true
                    || book["lots"].as_array().is_some_and(|lots| {
                        lots.iter().any(|lot| {
                            lot["status"] == "open"
                                && lot["ends_at"].as_i64().is_some_and(|at| at <= now)
                        })
                    })
            })
    };
    if !due {
        return;
    }
    let players = online(state).await;
    let result = state
        .mutate_persisted_finalized(
            |db| {
                super::tong_van::expire(state, db, now)?;
                // Siege settlement and daily ownership production may create
                // lots. Load only after those producers update the book.
                if super::social_economy::guild_siege::due(db, now) {
                    super::social_economy::guild_siege::advance_due(state, db, now)?;
                }
                let mut book = load(db)?;
                let changed = advance(state, db, &mut book, now)? || book.publish_pending;
                if changed {
                    book.publish_pending = false;
                    save(db, book)?;
                }
                Ok((changed, Vec::new()))
            },
            |db, out| {
                if out.0 {
                    out.1 = packets(db, &players);
                }
            },
        )
        .await;
    match result {
        Ok((true, out)) => publish(state, out),
        Ok(_) => {}
        Err(error) => tracing::error!(%error,"Could not commit Đấu Bảo settlement"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::state::test_support;

    const START: i64 = 2 * TENURE;
    const NOW: i64 = START + 900_000;

    async fn fixture() -> Arc<AppState> {
        let state = test_support::state();
        let mut characters = Vec::new();
        for aid in 1..=6 {
            let mut ch = state
                .build_new_character(aid, &format!("Player{aid}"), "thaiHu", &json!({}), "kim")
                .await;
            ch["guild"] = json!("guild-test");
            ch["wallet"]["ngoc"] = json!(10_000);
            ch["wallet"]["khoa"] = json!(0);
            ch["mail"] = json!([]);
            characters.push((aid, ch));
        }
        let mut db = state.db.write().await;
        db.full_realm_opening = true;
        db.characters.extend(characters);
        db.guilds
            .push(json!({"id":"guild-test","name":"Test","members":
            (1..=6).map(|aid|json!({"aid":aid,"since":START-TENURE-1})).collect::<Vec<_>>()}));
        drop(db);
        state
    }

    fn open(state: &AppState, db: &mut PersistentDb, event: &str, people: &[u64], now: i64) -> Lot {
        let ids = create_from_event_in_db(
            state,
            db,
            event,
            "tienMinh",
            "guild-test",
            people,
            1,
            START,
            now,
        )
        .unwrap();
        load(db)
            .unwrap()
            .lots
            .into_iter()
            .find(|lot| lot.id == ids[0])
            .unwrap()
    }

    #[tokio::test]
    async fn public_pool_ids_quantities_prices_gates_and_weights_are_real_catalog_items() {
        let state = fixture().await;
        let shared = pool(false);
        let public = std::process::Command::new("node")
            .args(["--input-type=module", "-e",
                "const m=await import('./web/src/game/data/tongVan.js');console.log(JSON.stringify([m.Mn,m.An]));"])
            .current_dir(env!("CARGO_MANIFEST_DIR"))
            .output().unwrap();
        assert!(
            public.status.success(),
            "{}",
            String::from_utf8_lossy(&public.stderr)
        );
        let public: Value = serde_json::from_slice(&public.stdout).unwrap();
        let expected: Vec<_> = public[0]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["w"].as_f64().is_some_and(|w| w > 0.0))
            .collect();
        assert_eq!(shared.len(), expected.len());
        for row in expected {
            let item = shared
                .iter()
                .find(|item| row["id"] == item.id)
                .unwrap_or_else(|| panic!("Missing public auction item {}", row["id"]));
            assert_eq!(item.qty, row["qty"].as_i64().unwrap(), "{} qty", item.id);
            assert_eq!(
                item.price,
                row["price"].as_i64().unwrap(),
                "{} price",
                item.id
            );
            assert_eq!(
                item.from,
                row["from"].as_i64().unwrap_or(0),
                "{} from",
                item.id
            );
            assert_eq!(
                item.until,
                row["until"].as_i64().unwrap_or(i64::MAX),
                "{} until",
                item.id
            );
            assert_eq!(
                item.buy,
                row["buy"].as_i64().unwrap_or(4),
                "{} buy",
                item.id
            );
            assert_eq!(item.group, row["g"].as_str().unwrap(), "{} group", item.id);
            assert!(
                (item.weight - row["w"].as_f64().unwrap()).abs() < 1e-10,
                "{} weight",
                item.id
            );
        }
        for row in public[1].as_array().unwrap() {
            let world = pool(true);
            let item = world.iter().find(|item| row["id"] == item.id).unwrap();
            assert_eq!(
                (item.qty, item.price, item.from),
                (
                    row["qty"].as_i64().unwrap(),
                    row["price"].as_i64().unwrap(),
                    row["from"].as_i64().unwrap()
                )
            );
        }
        assert_eq!(shared.len(), 56);
        assert_eq!(
            shared
                .iter()
                .map(|p| p.id.as_str())
                .collect::<HashSet<_>>()
                .len(),
            56
        );
        for item in &shared {
            assert!(state.items_catalog.contains_key(&item.id), "{}", item.id);
        }
        let item = |id: &str| shared.iter().find(|item| item.id == id).unwrap();
        assert_eq!(
            (item("thuThu_doanSinh").price, item("thuThu_kienTam").price),
            (38, 23)
        );
        assert_eq!(item("thuThu_hoChu").price, 38);
        assert_eq!(
            (
                item("biTich_kimSat").price,
                item("biTich_kimSat").buy,
                item("biTich_kimSat").until
            ),
            (100, 6, 5)
        );
        assert_eq!((item("hoPhuThach").qty, item("hoPhuThach").price), (10, 30));
        assert_eq!(
            (item("vanPhapBiTich").from, item("gem_amHuyet_3").from),
            (7, 5)
        );
        assert_eq!(pool(true).len(), 6);
        assert_eq!(
            pool(true)
                .iter()
                .find(|item| item.id == "hongMongTinh")
                .unwrap()
                .price,
            75
        );
    }

    #[tokio::test]
    async fn event_completion_freezes_only_actual_aged_participants_and_is_idempotent() {
        let state = fixture().await;
        let mut db = state.db.write().await;
        assert_eq!(view_in_db(&db, 1).unwrap(), json!({"can":false,"lots":[]}));
        let lot = open(&state, &mut db, "round-1", &[1, 2, 3, 4, 5, 5], NOW);
        assert_eq!(lot.eligible, vec![1, 2, 3, 4, 5]);
        assert!(!lot.world);
        assert!(view_in_db(&db, 1).unwrap()["lots"][0]["can"] == true);
        assert!(view_in_db(&db, 6).unwrap()["lots"][0]["can"] == false);
        let ids = create_from_event_in_db(
            &state,
            &mut db,
            "round-1",
            "tienMinh",
            "guild-test",
            &[6],
            20,
            START,
            NOW + 10,
        )
        .unwrap();
        assert_eq!(ids, vec![lot.id]);
        assert_eq!(load(&db).unwrap().lots.len(), 1);
        db.guilds[0]["members"][4]["since"] = json!(START - TENURE + 1);
        let small = open(&state, &mut db, "round-2", &[1, 2, 3, 4, 5], NOW);
        assert_eq!(small.eligible, vec![1, 2, 3, 4]);
        assert!(small.world);
        assert!(!can_bid(&db, &small, 1));
        assert!(can_bid(&db, &small, 6));
    }

    #[tokio::test]
    async fn escrow_refunds_outbid_and_buyout_mails_bound_reward_and_equal_locked_shares_once() {
        let state = fixture().await;
        let lot = {
            let mut db = state.db.write().await;
            open(&state, &mut db, "escrow", &[1, 2, 3, 4, 5], NOW)
        };
        state
            .mutate_persisted(|db| {
                bid_in_db(
                    &state,
                    db,
                    1,
                    &json!({"lot":lot.id,"amount":lot.price}),
                    NOW + 1,
                )
            })
            .await
            .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["wallet"]["ngoc"],
            10_000 - lot.price
        );
        assert!(state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .is_empty());
        let second = lot.price + lot.step;
        state
            .mutate_persisted(|db| {
                bid_in_db(
                    &state,
                    db,
                    2,
                    &json!({"lot":lot.id,"amount":second}),
                    NOW + 2,
                )
            })
            .await
            .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["wallet"]["ngoc"],
            10_000
        );
        state
            .mutate_persisted(|db| {
                bid_in_db(
                    &state,
                    db,
                    3,
                    &json!({"lot":lot.id,"amount":lot.buyout}),
                    NOW + 3,
                )
            })
            .await
            .unwrap();
        {
            let db = state.db.read().await;
            assert_eq!(db.characters[&2]["wallet"]["ngoc"], 10_000);
            assert_eq!(db.characters[&3]["wallet"]["ngoc"], 10_000 - lot.buyout);
            assert_eq!(load(&db).unwrap().lots[0].status, "sold");
            for aid in 1..=5 {
                let mails = db.characters[&aid]["mail"].as_array().unwrap();
                let share = mails
                    .iter()
                    .find(|mail| mail["id"] == format!("auction:{}:share:{aid}", lot.id))
                    .unwrap();
                assert_eq!(share["khoa"], lot.buyout / 5);
                assert_eq!(db.characters[&aid]["wallet"]["khoa"], 0);
            }
            let winner = db.characters[&3]["mail"]
                .as_array()
                .unwrap()
                .iter()
                .find(|mail| mail["id"] == format!("auction:{}:winner", lot.id))
                .unwrap();
            assert_eq!(
                winner["items"],
                json!([{"id":lot.item,"qty":lot.qty,"bound":true}])
            );
            assert!(db.characters[&6]["mail"].as_array().unwrap().is_empty());
        }
        let before = state.db.read().await.characters.clone();
        assert!(!state
            .mutate_persisted(|db| settle_due_in_db(&state, db, NOW + 2 * DURATION))
            .await
            .unwrap());
        assert!(state
            .mutate_persisted(|db| bid_in_db(
                &state,
                db,
                4,
                &json!({"lot":lot.id,"amount":lot.buyout}),
                NOW + 4
            ))
            .await
            .is_err());
        assert_eq!(state.db.read().await.characters, before);
        let reloaded = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reloaded.db.read().await.characters, before);
        assert_eq!(
            load(&*reloaded.db.read().await).unwrap().lots[0].status,
            "sold"
        );
    }

    #[tokio::test]
    async fn final_minute_bid_extends_and_unsold_world_fallback_keeps_original_deadline_after_restart(
    ) {
        let state = fixture().await;
        let mut db = state.db.write().await;
        let lot = open(&state, &mut db, "extend", &[1, 2, 3, 4, 5], NOW);
        let bid_at = lot.ends_at - 1;
        bid_in_db(
            &state,
            &mut db,
            1,
            &json!({"lot":lot.id,"amount":lot.price}),
            bid_at,
        )
        .unwrap();
        assert_eq!(load(&db).unwrap().lots[0].ends_at, bid_at + EXTENSION);
        assert!(!settle_due_in_db(&state, &mut db, lot.ends_at).unwrap());
        assert!(settle_due_in_db(&state, &mut db, bid_at + EXTENSION).unwrap());
        let unsold = open(&state, &mut db, "world", &[1, 2, 3, 4, 5], NOW);
        assert!(settle_due_in_db(&state, &mut db, unsold.ends_at + 1000).unwrap());
        let book = load(&db).unwrap();
        let world = book.lots.iter().find(|lot| lot.id == unsold.id).unwrap();
        assert!(world.world);
        assert_eq!(world.ends_at, unsold.ends_at + DURATION);
        assert!(!can_bid(&db, world, 1));
        assert!(can_bid(&db, world, 6));
        assert!(settle_due_in_db(&state, &mut db, unsold.ends_at + 2 * DURATION).unwrap());
        assert_eq!(
            load(&db)
                .unwrap()
                .lots
                .iter()
                .find(|lot| lot.id == unsold.id)
                .unwrap()
                .status,
            "expired"
        );
    }

    #[tokio::test]
    async fn malformed_forged_and_stale_membership_bids_never_mutate_balances() {
        let state = fixture().await;
        let lot = {
            let mut db = state.db.write().await;
            open(&state, &mut db, "invalid", &[1, 2, 3, 4, 5], NOW)
        };
        for data in [
            json!({"lot":lot.id,"amount":-1}),
            json!({"lot":lot.id,"amount":1.1}),
            json!({"lot":lot.id,"amount":lot.price-1}),
            json!({"lot":lot.id,"amount":lot.buyout+1}),
            json!({"lot":lot.id,"amount":lot.price,"chest":"hopDauBaoTien"}),
            json!({"lot":-1,"amount":lot.price}),
            json!({"lot":lot.id,"amount":MAX_SAFE+1}),
        ] {
            let before = state.db.read().await.clone();
            assert!(
                state
                    .mutate_persisted(|db| bid_in_db(&state, db, 1, &data, NOW + 1))
                    .await
                    .is_err(),
                "{data}"
            );
            assert_eq!(*state.db.read().await, before);
        }
        state.db.write().await.characters.get_mut(&1).unwrap()["guild"] = json!("other");
        let before = state.db.read().await.clone();
        assert!(state
            .mutate_persisted(|db| bid_in_db(
                &state,
                db,
                1,
                &json!({"lot":lot.id,"amount":lot.price}),
                NOW + 1
            ))
            .await
            .is_err());
        assert_eq!(*state.db.read().await, before);
    }

    #[tokio::test]
    async fn failed_save_rolls_back_outbid_refund_escrow_and_winner_mail_then_retries_once() {
        let state = fixture().await;
        let lot = {
            let mut db = state.db.write().await;
            open(&state, &mut db, "save-fail", &[1, 2, 3, 4, 5], NOW)
        };
        state
            .mutate_persisted(|db| {
                bid_in_db(
                    &state,
                    db,
                    1,
                    &json!({"lot":lot.id,"amount":lot.price}),
                    NOW + 1,
                )
            })
            .await
            .unwrap();
        let before = state.db.read().await.clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        assert!(state
            .mutate_persisted(|db| bid_in_db(
                &state,
                db,
                2,
                &json!({"lot":lot.id,"amount":lot.buyout}),
                NOW + 2
            ))
            .await
            .is_err());
        assert_eq!(*state.db.read().await, before);
        tokio::fs::remove_dir(&blocked).await.unwrap();
        state
            .mutate_persisted(|db| {
                bid_in_db(
                    &state,
                    db,
                    2,
                    &json!({"lot":lot.id,"amount":lot.buyout}),
                    NOW + 2,
                )
            })
            .await
            .unwrap();
        assert_eq!(
            state.db.read().await.characters[&1]["wallet"]["ngoc"],
            10_000
        );
        assert_eq!(
            state.db.read().await.characters[&2]["mail"]
                .as_array()
                .unwrap()
                .len(),
            2
        );
    }

    #[tokio::test]
    async fn simultaneous_same_step_bids_reserve_only_one_balance() {
        let state = fixture().await;
        let lot = {
            let mut db = state.db.write().await;
            open(&state, &mut db, "race", &[1, 2, 3, 4, 5], NOW)
        };
        state
            .mutate_persisted(|db| {
                bid_in_db(
                    &state,
                    db,
                    1,
                    &json!({"lot":lot.id,"amount":lot.price}),
                    NOW + 1,
                )
            })
            .await
            .unwrap();
        let mut pending = Vec::new();
        for aid in [2, 3] {
            let state = state.clone();
            let amount = lot.price + lot.step;
            let id = lot.id;
            pending.push(tokio::spawn(async move {
                state
                    .mutate_persisted(|db| {
                        bid_in_db(&state, db, aid, &json!({"lot":id,"amount":amount}), NOW + 2)
                    })
                    .await
            }));
        }
        let mut accepted = 0;
        for task in pending {
            accepted += usize::from(task.await.unwrap().is_ok());
        }
        assert_eq!(accepted, 1);
        let db = state.db.read().await;
        assert_eq!(
            db.characters
                .values()
                .map(|ch| ch["wallet"]["ngoc"].as_i64().unwrap())
                .sum::<i64>(),
            60_000 - lot.price - lot.step
        );
        assert_eq!(load(&db).unwrap().lots[0].bid, lot.price + lot.step);
    }

    #[tokio::test]
    async fn public_handler_packet_shape_is_live_and_rejects_replaced_sender() {
        let state = fixture().await;
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        let p = test_support::player(1, tx.clone());
        room.write().await.players.insert("test".into(), p);
        state.active_sessions.insert(1, "test".into());
        assert!(handle_at(&state, 1, &tx, "auctionList", &json!({}), NOW).await);
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(
            packet,
            json!({"_op":"msg","type":"auction","data":{"can":false,"lots":[]}})
        );
        let lot = {
            let mut db = state.db.write().await;
            open(&state, &mut db, "wire", &[1, 2, 3, 4, 5], NOW)
        };
        assert!(
            handle_at(
                &state,
                1,
                &tx,
                "auctionBid",
                &json!({"lot":lot.id,"amount":lot.price}),
                NOW + 1
            )
            .await
        );
        let mut seen = Vec::new();
        while let Ok(raw) = rx.try_recv() {
            seen.push(serde_json::from_str::<Value>(&raw).unwrap());
        }
        assert!(seen
            .iter()
            .any(|p| p["type"] == "wallet" && p["data"]["ngoc"] == 10_000 - lot.price));
        let packet = seen.iter().find(|p| p["type"] == "auction").unwrap();
        assert_eq!(
            packet["data"]["lots"][0]["item"],
            json!({"id":lot.item,"qty":lot.qty})
        );
        assert_eq!(packet["data"]["lots"][0]["mine"], true);
        assert_eq!(packet["data"]["lots"][0]["people"], 5);
        state.active_sessions.insert(1, "replacement".into());
        let before = state.db.read().await.clone();
        handle_at(
            &state,
            1,
            &tx,
            "auctionBid",
            &json!({"lot":lot.id,"amount":lot.buyout}),
            NOW + 2,
        )
        .await;
        assert_eq!(*state.db.read().await, before);
        let rejected: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(rejected["type"], "toast");
        assert_eq!(rejected["data"]["kind"], "error");
    }

    #[tokio::test]
    async fn event_lots_publish_after_commit_once_without_requiring_window_reopen() {
        let state = fixture().await;
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        room.write()
            .await
            .players
            .insert("test".into(), test_support::player(1, tx));
        state.active_sessions.insert(1, "test".into());
        let lot = state
            .mutate_persisted(|db| Ok(open(&state, db, "publish", &[1, 2, 3, 4, 5], NOW)))
            .await
            .unwrap();
        assert!(rx.try_recv().is_err());
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        tick(&state, &room, NOW + 1).await;
        assert!(rx.try_recv().is_err());
        assert!(load(&*state.db.read().await).unwrap().publish_pending);
        tokio::fs::remove_dir(&blocked).await.unwrap();
        tick(&state, &room, NOW + 1).await;
        let mut packets = Vec::new();
        while let Ok(raw) = rx.try_recv() {
            packets.push(serde_json::from_str::<Value>(&raw).unwrap());
        }
        let packet = packets
            .iter()
            .find(|packet| packet["type"] == "auction")
            .unwrap();
        assert_eq!(packet["data"]["lots"][0]["id"], lot.id);
        assert!(!load(&*state.db.read().await).unwrap().publish_pending);
        tick(&state, &room, NOW + 2).await;
        assert!(rx.try_recv().is_err());
    }
}
