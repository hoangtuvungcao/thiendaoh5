//! Local authoritative liveops boards. Final rows and mail receipts are kept
//! together: reopening a window or restarting cannot re-evaluate an old race.
use super::*;
use std::collections::HashSet;

const DAY: i64 = 86_400_000;
const OPENING: i64 = 1_793_466_000_000;

fn ranks(state: &AppState) -> impl Iterator<Item = &Value> {
    state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|event| event["kind"] == "rank" && event["rank"].is_object())
}

fn recurring(event: &Value) -> bool {
    event["weekly"].is_array() || event["rotate"].is_object()
}

fn professional(event: &Value) -> bool {
    matches!(event["count"].as_str(), Some("alchemyOrder" | "smithOrder"))
}

fn spending(event: &Value) -> bool {
    matches!(
        event["count"].as_str(),
        Some("spend" | "festSpend" | "evChest")
    )
}

fn stamp(text: &str) -> Option<i64> {
    chrono::NaiveDateTime::parse_from_str(text, "%Y-%m-%d %H:%M")
        .ok()
        .map(|date| date.and_utc().timestamp_millis() - 25_200_000)
}

/// The active window, or the most recent actual round. Do not mistake an
/// inactive Sunday/cycle gap for a new round with the previous round's count.
fn visible_window(event: &Value, now: i64) -> Option<(i64, i64)> {
    let mut visible = event.clone();
    visible.as_object_mut()?.remove("off");
    if let Some(window) = super::super::shop::event_window(&visible, now) {
        return Some(window);
    }
    if recurring(event) {
        for days in 1..=56 {
            if let Some(window) = super::super::shop::event_window(&visible, now - days * DAY) {
                if window.1 < now {
                    return Some(window);
                }
            }
        }
        return None;
    }
    if let Some(open) = event["open"].as_object() {
        let midnight = (OPENING + 25_200_000).div_euclid(DAY) * DAY - 25_200_000;
        let from = midnight + (open.get("from")?.as_i64()? - 1) * DAY;
        let (hour, minute) = open
            .get("at")
            .and_then(Value::as_str)
            .unwrap_or("22:00")
            .split_once(':')?;
        let end = midnight
            + (open.get("to")?.as_i64()? - 1) * DAY
            + (hour.parse::<i64>().ok()? * 60 + minute.parse::<i64>().ok()?) * 60_000
            - 1;
        return Some((from, end));
    }
    Some((
        stamp(event["from"].as_str()?)?,
        stamp(event["to"].as_str()?)? + 59_999,
    ))
}

fn key(id: &str, round: i64) -> String {
    format!("rank:{id}:{round}")
}

/// A settled market sale is not paid spend. Apply its net Tiên Ngọc to
/// every eligible current/next board, including the seven-day look-back.
/// Purchases never call record_spend, so neither side can manufacture rank.
pub(super) fn record_market_sale(state: &AppState, ch: &mut Value, amount: i64, now: i64) {
    if amount <= 0 {
        return;
    }
    let mut keys = HashSet::new();
    for event in ranks(state).filter(|event| spending(event) && event["off"] != true) {
        for days in 0..=7 {
            let Some((from, to)) = super::super::shop::event_window(event, now + days * DAY) else {
                continue;
            };
            if now >= from.saturating_sub(7 * DAY) && now <= to {
                keys.insert(format!(
                    "sold:{}:{}",
                    event["id"].as_str().unwrap_or(""),
                    if recurring(event) { from } else { 0 }
                ));
            }
        }
    }
    if !keys.is_empty() {
        object(&mut ch["wallet"]);
        object(&mut ch["wallet"]["events"]);
        for key in keys {
            ch["wallet"]["events"][&key] =
                json!(number(&ch["wallet"]["events"][&key]).saturating_add(amount));
            ch["wallet"]["events"][key.replacen("sold:", "soldAt:", 1)] = json!(now);
        }
    }
}

fn owns(ch: &Value, list: &str, id: &str) -> bool {
    ch.pointer(list)
        .and_then(Value::as_array)
        .is_some_and(|rows| rows.iter().any(|row| row == id))
}

fn unlocked(ch: &Value, rule: &Value, list: &str, id: &str) -> bool {
    match rule["by"].as_str().unwrap_or("") {
        "free" => true,
        "realm" => number(&ch["realm"]) >= number(&rule["at"]),
        "title" => owns(ch, "/titles/own", rule["id"].as_str().unwrap_or("")),
        _ => owns(ch, list, id),
    }
}

pub(super) fn cosmetic_score(state: &AppState, ch: &Value) -> i64 {
    let points = |tier: i64| [0, 0, 1, 2, 4, 6][tier.clamp(0, 5) as usize];
    let gender = ch["appearance"]["gender"].as_str().unwrap_or("nam");
    let mut score = 0_i64;
    for (catalog, rule, owned) in [
        ("avatars", "unlock", "/avatar/own"),
        ("cosmetics", "src", "/cos/own"),
    ] {
        for row in state.mechanics_raw[catalog]
            .as_array()
            .into_iter()
            .flatten()
        {
            let Some(id) = row["id"].as_str() else {
                continue;
            };
            if row["fest"].is_null()
                && row["gender"].as_str().is_none_or(|value| value == gender)
                && unlocked(ch, &row[rule], owned, id)
            {
                score += points(number(&row["tier"]));
            }
        }
    }
    let companion = crate::catalog::document("tkl_companion_public");
    for id in ch["pets"]["skins"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_str)
        .collect::<HashSet<_>>()
    {
        if companion["looks"][id].is_object() {
            score += points(number(&companion["looks"][id]["tier"]));
        }
    }
    for row in state.mechanics_raw["flyingSwords"]
        .as_array()
        .into_iter()
        .flatten()
    {
        if row["fest"].is_null()
            && row["id"]
                .as_str()
                .is_some_and(|id| owns(ch, "/sword/owned", id))
        {
            score += points(row["cosTier"].as_i64().unwrap_or(1));
        }
    }
    score
}

fn score(state: &AppState, ch: &Value, event: &Value, round: i64) -> i64 {
    match event["rank"]["by"].as_str().unwrap_or("") {
        "power" => number(&ch["power"]),
        "level" | "sword" | "pet" | "dv" | "lk" => {
            metric_value(ch, event["rank"]["by"].as_str().unwrap())
        }
        "tower" => number(&ch["tower"]["best"]),
        "tt" => metric_value(ch, "ttSao")
            .saturating_mul(1000)
            .saturating_add(number(&ch["tt"]["luc"])),
        "dq" => metric_value(ch, "dqVi"),
        "cos" => cosmetic_score(state, ch),
        _ => {
            let id = event["id"].as_str().unwrap_or("");
            let entry = &ch["welfare"]["ev"][id];
            if (recurring(event) || professional(event)) && entry["r"].as_i64() != Some(round) {
                return 0;
            }
            let sold_round = if recurring(event) { round } else { 0 };
            let sold = if spending(event) {
                number(&ch["wallet"]["events"][format!("sold:{id}:{sold_round}")])
            } else {
                0
            };
            number(&entry["n"]).saturating_sub(sold).max(0)
        }
    }
}

fn eligible(ch: &Value, event: &Value, value: i64) -> bool {
    value >= number(&event["rank"]["min"])
        && (event["rank"]["by"] != "tt" || metric_value(ch, "ttSao") >= 1)
}

fn public_character(aid: u64, ch: &Value, value: i64) -> Value {
    json!({"aid":aid,"name":ch["name"].as_str().unwrap_or("Đạo Hữu"),
        "sect":ch["sect"].as_str().unwrap_or("thaiHu"),"gender":ch["appearance"]["gender"].as_str().unwrap_or("nam"),
        "realm":number(&ch["realm"]),"layer":ch["layer"].as_i64().unwrap_or(1).clamp(1,9),
        "power":number(&ch["power"]),"value":value,"fine":number(&ch["tuVi"]),"dq":number(&ch["dq"]["vi"])})
}

fn build_board(
    state: &AppState,
    db: &PersistentDb,
    event: &Value,
    round: i64,
    end: i64,
    now: i64,
) -> Value {
    let mut scores = serde_json::Map::new();
    let mut rows = Vec::new();
    if event["rank"]["by"] == "guild" {
        for guild in &db.guilds {
            let value = number(&guild["exp"]);
            for member in guild["members"].as_array().into_iter().flatten() {
                if let Some(aid) = member["aid"].as_u64() {
                    scores.insert(aid.to_string(), json!(value));
                }
            }
            if value < number(&event["rank"]["min"]) {
                continue;
            }
            let mut row = json!({"id":guild["id"],"name":guild["name"],"emblem":guild["emblem"],
                "level":guild["level"],"value":value});
            row["recipients"] = json!(guild["members"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(|member| {
                    let aid = member["aid"].as_u64()?;
                    let since = member["since"].as_i64()?;
                    (end.saturating_sub(since) >= DAY && db.characters.contains_key(&aid))
                        .then_some(aid)
                })
                .collect::<Vec<_>>());
            rows.push(row);
        }
        rows.sort_by(|a, b| {
            number(&b["value"])
                .cmp(&number(&a["value"]))
                .then_with(|| a["id"].as_str().cmp(&b["id"].as_str()))
        });
    } else {
        for (aid, ch) in &db.characters {
            let value = score(state, ch, event, round);
            scores.insert(aid.to_string(), json!(value));
            if eligible(ch, event, value) {
                let mut row = public_character(*aid, ch, value);
                if event["count"] == "evChest" {
                    let id = event["id"].as_str().unwrap_or("");
                    let sold_round = if recurring(event) { round } else { 0 };
                    let at = number(&ch["welfare"]["ev"][id]["at"]).max(number(
                        &ch["wallet"]["events"][format!("soldAt:{id}:{sold_round}")],
                    ));
                    row["reached"] = json!(if at > 0 { at } else { i64::MAX });
                }
                rows.push(row);
            }
        }
        rows.sort_by(|a, b| {
            number(&b["value"])
                .cmp(&number(&a["value"]))
                .then_with(|| {
                    if event["rank"]["by"] == "level" {
                        number(&b["dq"])
                            .cmp(&number(&a["dq"]))
                            .then_with(|| number(&b["fine"]).cmp(&number(&a["fine"])))
                    } else if event["count"] == "evChest" {
                        number(&a["reached"]).cmp(&number(&b["reached"]))
                    } else if event["rank"]["by"].is_string() {
                        character_level(b).cmp(&character_level(a))
                    } else {
                        std::cmp::Ordering::Equal
                    }
                })
                .then_with(|| a["aid"].as_u64().cmp(&b["aid"].as_u64()))
        });
    }
    let mut rank = 0;
    let mut previous = None;
    for (index, row) in rows.iter_mut().enumerate() {
        let value = number(&row["value"]);
        if !professional(event) || previous != Some(value) {
            rank = index + 1;
        }
        row["rank"] = json!(rank);
        row["pos"] = json!(rank); // Race.js uses pos for shared professional places.
        previous = Some(value);
    }
    json!({"ev":event["id"],"r":round,"to":end,"at":now,"rows":rows,"scores":scores,"settled":false})
}

pub(super) fn send_reward(
    ch: &mut Value,
    id: &str,
    subject: &str,
    reward: &Value,
    now: i64,
) -> Result<()> {
    ensure!(
        ch["mail"].is_null() || ch["mail"].is_array(),
        "Hộp thư không hợp lệ."
    );
    if ch["mail"].is_null() {
        ch["mail"] = json!([]);
    }
    let mail = ch["mail"].as_array_mut().unwrap();
    if mail.iter().any(|row| row["id"] == id) {
        return Ok(());
    }
    ensure!(reward.is_object(), "Phần thưởng đua Top không hợp lệ.");
    let mut row = reward.clone();
    for (key, value) in [
        ("id", json!(id)),
        ("from", json!("Tranh Bá")),
        ("subject", json!(subject)),
        ("body", json!(subject)),
        ("at", json!(now)),
        ("expires", json!(now.saturating_add(30 * DAY))),
        ("claimed", json!(false)),
        ("read", json!(false)),
    ] {
        row[key] = value;
    }
    mail.push(row);
    Ok(())
}

fn settle(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<()> {
    let ended: Vec<_> = db
        .liveops_state
        .iter()
        .filter(|(key, board)| {
            key.starts_with("rank:")
                && board["settled"] != true
                && board["to"].as_i64().is_some_and(|end| end < now)
        })
        .map(|(key, value)| (key.clone(), value.clone()))
        .collect();
    for (key, board) in ended {
        let Some(event) = event_entry(state, board["ev"].as_str().unwrap_or("")) else {
            continue;
        };
        for row in board["rows"].as_array().into_iter().flatten() {
            let rank = number(&row["rank"]);
            let Some(tier) = event["rank"]["top"]
                .as_array()
                .into_iter()
                .flatten()
                .find(|tier| rank > 0 && rank <= number(&tier["upTo"]))
            else {
                continue;
            };
            let recipients: Vec<u64> = if event["rank"]["by"] == "guild" {
                row["recipients"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .filter_map(Value::as_u64)
                    .collect()
            } else {
                row["aid"].as_u64().into_iter().collect()
            };
            for aid in recipients {
                if let Some(ch) = db.characters.get_mut(&aid) {
                    let subject = format!(
                        "{} — thưởng hạng {rank}",
                        event["name"].as_str().unwrap_or("Tranh Bá")
                    );
                    send_reward(
                        ch,
                        &format!("liveops:{key}:{aid}"),
                        &subject,
                        &tier["reward"],
                        now,
                    )?;
                }
            }
        }
        db.liveops_state.get_mut(&key).unwrap()["settled"] = json!(true);
    }
    Ok(())
}

fn capture_boards(state: &AppState, db: &mut PersistentDb, now: i64) {
    for event in ranks(state) {
        let Some((round, end)) = super::super::shop::event_window(event, now) else {
            continue;
        };
        let id = event["id"].as_str().unwrap_or("");
        let board_key = key(id, round);
        if db
            .liveops_state
            .get(&board_key)
            .is_some_and(|board| board["settled"] == true)
        {
            continue;
        }
        let mut board = build_board(state, db, event, round, end, now);
        if let Some(old) = db.liveops_state.get(&board_key) {
            if old["rows"] == board["rows"]
                && old["scores"] == board["scores"]
                && old["to"] == board["to"]
            {
                continue;
            }
            board["at"] = json!(now);
        }
        db.liveops_state.insert(board_key, board);
    }
}

/// Settle finished boards before the action. Reward mail does not affect
/// milestone statistics or live board inputs in the immutable baseline.
pub(super) fn before_mutation(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<()> {
    settle(state, db, now)
}

/// Compare the exact previous projection through borrowed values. In
/// particular, keep missing versus explicit-null top-level fields distinct.
fn board_inputs_changed(before: &Value, after: &Value, swept_events: Option<&Value>) -> bool {
    // Ignore mail/session/position/online/daily-task churn. Only the actual
    // race counters and sale offsets can change count-based boards.
    [
        "name",
        "sect",
        "appearance",
        "gender",
        "realm",
        "layer",
        "tuVi",
        "power",
        "sword",
        "tower",
        "dq",
        "tuLuyen",
        "pt",
        "phapTuong",
        "dv",
        "lk",
        "tt",
        "pets",
        "titles",
        "avatar",
        "cos",
        "guild",
    ]
    .iter()
    .any(|field| before.get(*field) != after.get(*field))
        || swept_events.unwrap_or(&before["welfare"]["ev"]) != &after["welfare"]["ev"]
        || before["wallet"]["events"] != after["wallet"]["events"]
}

pub(super) fn after_mutation(
    state: &AppState,
    before: &MutationBaseline<'_>,
    db: &mut PersistentDb,
    now: i64,
) -> Result<()> {
    for event in ranks(state).filter(|event| event["count"] == "powerUp") {
        let Some((round, _)) = super::super::shop::event_window(event, now) else {
            continue;
        };
        for (aid, ch) in &mut db.characters {
            let old_power = before
                .committed
                .characters
                .get(aid)
                .map(|ch| number(&ch["power"]))
                .unwrap_or_else(|| number(&ch["power"]));
            let new_power = number(&ch["power"]);
            if new_power == old_power {
                continue;
            }
            object(&mut ch["welfare"]);
            let previous = if ch["welfare"]["pw"]["r"].as_i64() == Some(round) {
                number(&ch["welfare"]["pw"]["v"]).max(old_power)
            } else {
                old_power
            };
            ch["welfare"]["pw"] = json!({"r":round,"v":previous.max(new_power)});
            if new_power > previous {
                record_event_progress(state, ch, "powerUp", new_power - previous, now);
            }
        }
    }
    let changed = before.committed.guilds != db.guilds
        || before.committed.characters.len() != db.characters.len()
        || db.characters.iter().any(|(aid, ch)| {
            before.committed.characters.get(aid).is_none_or(|previous| {
                board_inputs_changed(previous, ch, before.swept_events.get(aid))
            })
        });
    if changed {
        capture_boards(state, db, now);
    }
    Ok(())
}

fn cuts(event: &Value, board: &Value) -> Vec<Value> {
    event["rank"]["top"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|tier| {
            number(&tier["upTo"])
                .checked_sub(1)
                .and_then(|i| board["rows"].get(i as usize))
                .map(|row| row["value"].clone())
                .unwrap_or(Value::Null)
        })
        .collect()
}

fn mine(
    state: &AppState,
    db: &PersistentDb,
    aid: u64,
    event: &Value,
    board: &Value,
    round: i64,
    live: bool,
) -> Value {
    let rows = board["rows"].as_array().map(Vec::as_slice).unwrap_or(&[]);
    let guild = db.characters.get(&aid).and_then(|ch| ch["guild"].as_str());
    let mine = rows.iter().find(|row| {
        if event["rank"]["by"] == "guild" {
            row["id"].as_str() == guild && guild.is_some()
        } else {
            row["aid"].as_u64() == Some(aid)
        }
    });
    let fallback = || {
        if live {
            db.characters
                .get(&aid)
                .map(|ch| score(state, ch, event, round))
                .unwrap_or(0)
        } else {
            0
        }
    };
    let value = mine
        .map(|row| number(&row["value"]))
        .or_else(|| board["scores"][aid.to_string()].as_i64())
        .unwrap_or_else(fallback);
    let mut result = json!({"ev":event["id"],"v":value});
    let pos = mine.map(|row| number(&row["rank"]));
    if let Some(pos) = pos {
        result["pos"] = json!(pos);
    }
    let tiers = event["rank"]["top"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or(&[]);
    let current = pos
        .and_then(|rank| tiers.iter().position(|tier| rank <= number(&tier["upTo"])))
        .unwrap_or(tiers.len());
    if current > 0 {
        if let Some(tier) = tiers.get(current - 1) {
            let target = number(&tier["upTo"]);
            if !(spending(event) && target <= 3) {
                let cutoff = rows
                    .get(target.saturating_sub(1) as usize)
                    .map(|row| number(&row["value"]))
                    .unwrap_or(0);
                let mut gap = number(&event["rank"]["min"])
                    .max(cutoff.saturating_add(i64::from(!professional(event))))
                    .saturating_sub(value)
                    .max(1);
                if spending(event) && gap >= 100 {
                    let unit = 10_i64.pow(gap.ilog10() - 1);
                    gap = gap / unit * unit;
                }
                result["nx"] = json!([target, gap]);
            }
        }
    }
    if pos == Some(1) && !spending(event) {
        if let Some(next) = rows.get(1) {
            if !professional(event) || number(&next["value"]) != value {
                result["lead"] = json!(value.saturating_sub(number(&next["value"])));
            }
        }
    }
    result
}

fn view(state: &AppState, db: &PersistentDb, aid: u64, event: &Value, now: i64) -> Value {
    let window = visible_window(event, now);
    let live =
        event["off"] != true && window.is_some_and(|(start, end)| start <= now && now <= end);
    let round = window.map(|(start, _)| start).unwrap_or(0);
    let board = db
        .liveops_state
        .get(&key(event["id"].as_str().unwrap_or(""), round))
        .cloned()
        .unwrap_or_else(|| json!({"rows":[],"scores":{},"at":now}));
    let mut rows = board["rows"].as_array().cloned().unwrap_or_default();
    let n = rows.len();
    rows.truncate(100);
    for row in &mut rows {
        if let Some(row) = row.as_object_mut() {
            row.remove("recipients");
            row.remove("reached");
        }
    }
    json!({"ev":event["id"],"at":board["at"],"rows":rows,"cuts":cuts(event,&board),"n":n,
        "me":mine(state,db,aid,event,&board,round,live),"x":false,"scope":"local","r":round,"recorded":board["r"].is_number()})
}

pub(super) async fn handle_message(
    state: &Arc<AppState>,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
    now: i64,
) -> Result<()> {
    // Validate before touching persistence; arbitrary event ids cannot force a
    // write or leak another character's non-public state.
    if msg == "eventRank" {
        let id = data["ev"]
            .as_str()
            .filter(|id| !id.is_empty())
            .ok_or_else(|| anyhow!("Sự kiện không hợp lệ."))?;
        ensure!(
            ranks(state).any(|event| event["id"] == id),
            "Không tìm thấy bảng đua Top."
        );
    }
    state
        .mutate_persisted(|db| {
            ensure!(db.characters.contains_key(&aid), "Không tìm thấy nhân vật.");
            settle(state, db, now)?;
            capture_boards(state, db, now);
            Ok(())
        })
        .await?;
    let db = state.db.read().await;
    let packet = if msg == "eventRank" {
        let event = event_entry(state, data["ev"].as_str().unwrap()).unwrap();
        view(state, &db, aid, event, now)
    } else {
        json!({"at":now,"b":ranks(state).filter(|event|super::super::shop::event_window(event,now).is_some())
            .map(|event|view(state,&db,aid,event,now)["me"].clone()).collect::<Vec<_>>()})
    };
    drop(db);
    send_room_msg(tx, msg, packet);
    Ok(())
}

#[cfg(test)]
#[path = "liveops_mutation_baseline_tests.rs"]
mod mutation_baseline_tests;

#[cfg(test)]
mod tests {
    use super::*;

    fn event() -> Value {
        json!({"id":"profession","kind":"rank","count":"smithOrder","from":"2026-11-27 00:00","to":"2026-11-29 23:59",
            "rank":{"min":2,"top":[{"upTo":1,"reward":{"khoa":100}},{"upTo":3,"reward":{"khoa":50}}]}})
    }

    fn state() -> Arc<AppState> {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([event()]);
        state
    }

    fn character(name: &str, n: i64) -> Value {
        json!({"name":name,"realm":1,"layer":1,"inventory":[],"mail":[],"wallet":{"khoa":0},"welfare":{"ev":{"profession":{"n":n,"r":stamp("2026-11-27 00:00").unwrap()}}}})
    }

    #[test]
    fn public_contract_ties_threshold_cuts_and_private_fields() {
        let state = state();
        let now = stamp("2026-11-28 10:00").unwrap();
        let mut db = PersistentDb::default();
        db.characters.insert(9, character("Nine", 9));
        db.characters.insert(1, character("Equal", 9));
        db.characters.insert(3, character("Third", 5));
        db.characters.insert(4, character("Low", 1));
        capture_boards(&state, &mut db, now);
        let data = view(&state, &db, 9, &event(), now);
        assert_eq!(data["n"], 3);
        assert_eq!(data["rows"][0]["aid"], 1);
        assert_eq!(data["rows"][1]["rank"], 1);
        assert_eq!(data["rows"][1]["pos"], 1);
        assert_eq!(data["rows"][2]["rank"], 3);
        assert_eq!(data["cuts"], json!([9, 5]));
        assert_eq!(data["me"], json!({"ev":"profession","v":9,"pos":1}));
        let unranked = view(&state, &db, 4, &event(), now);
        assert_eq!(unranked["me"]["nx"], json!([3, 4]));
        assert!(unranked["rows"][0]["wallet"].is_null());
        assert_eq!(unranked["scope"], "local");
    }

    #[tokio::test]
    async fn ended_boards_and_reward_mail_are_immutable_once_and_persistent() {
        let state = state();
        let now = stamp("2026-11-28 10:00").unwrap();
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character("Winner", 9));
                db.characters.insert(2, character("Tied", 9));
                db.characters.insert(3, character("Third", 5));
                capture_boards(&state, db, now);
                Ok(())
            })
            .await
            .unwrap();
        let ended = stamp("2026-11-30 00:00").unwrap();
        state
            .mutate_persisted(|db| {
                settle(&state, db, ended)?;
                db.characters.get_mut(&3).unwrap()["welfare"]["ev"]["profession"]["n"] = json!(99);
                settle(&state, db, ended)?;
                Ok(())
            })
            .await
            .unwrap();
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["mail"][0]["khoa"], 100);
        assert_eq!(db.characters[&2]["mail"][0]["khoa"], 100);
        assert_eq!(db.characters[&3]["mail"][0]["khoa"], 50);
        assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
        assert_eq!(view(&state, &db, 3, &event(), ended)["me"]["v"], 5);
        let ledger = db.liveops_state.clone();
        drop(db);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.liveops_state, ledger);
    }

    #[test]
    fn recurring_counts_spend_proceeds_and_power_high_water_are_authoritative() {
        let state = state();
        let now = stamp("2026-11-28 10:00").unwrap();
        let mut ev = event();
        ev["count"] = json!("spend");
        let mut ch = character("Spender", 1000);
        ch["wallet"]["events"] = json!({"sold:profession:0":800});
        assert_eq!(score(&state, &ch, &ev, 123), 200);
        ev["weekly"] = json!([1, 2, 3, 4, 5, 6]);
        assert_eq!(score(&state, &ch, &ev, 123), 0);
        let mut state = state;
        ev["count"] = json!("powerUp");
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([ev]);
        ch["power"] = json!(1000);
        let mut db = PersistentDb::default();
        db.characters.insert(1, ch);
        for power in [1400, 900, 1400, 1700] {
            let committed = db.clone();
            let before = super::super::before_mutation(&state, &committed, &mut db, now).unwrap();
            db.characters.get_mut(&1).unwrap()["power"] = json!(power);
            after_mutation(&state, &before, &mut db, now).unwrap();
        }
        assert_eq!(db.characters[&1]["welfare"]["ev"]["profession"]["n"], 700);
        // A new weekly round discards the stale fixture's count. Losing and
        // re-equipping power contributes no duplicate gain.
    }

    #[test]
    fn no_current_stats_are_used_to_fabricate_unrecorded_history() {
        let state = state();
        let mut db = PersistentDb::default();
        db.characters.insert(1, character("Late", 999));
        let now = stamp("2026-11-30 10:00").unwrap();
        capture_boards(&state, &mut db, now);
        let data = view(&state, &db, 1, &event(), now);
        assert_eq!(data["rows"], json!([]));
        assert_eq!(data["recorded"], false);
        assert!(db.characters[&1]["mail"].as_array().unwrap().is_empty());
    }

    #[test]
    fn stale_profession_scores_and_previous_week_are_not_ranked() {
        let state = state();
        let now = stamp("2026-11-28 10:00").unwrap();
        let round = stamp("2026-11-27 00:00").unwrap();
        let mut ch = character("Old orders", 12);
        ch["welfare"]["ev"]["profession"]["r"] = json!(round - 7 * DAY);
        assert_eq!(score(&state, &ch, &event(), round), 0);
        ch["welfare"]["ev"]["profession"]
            .as_object_mut()
            .unwrap()
            .remove("r");
        assert_eq!(score(&state, &ch, &event(), round), 0);
        let mut weekly = event();
        weekly["count"] = json!("boss");
        weekly["weekly"] = json!([1, 2, 3, 4, 5, 6]);
        let (current, end) = super::super::super::shop::event_window(&weekly, now).unwrap();
        ch["welfare"]["ev"]["profession"]["r"] = json!(current);
        assert_eq!(score(&state, &ch, &weekly, current), 12);
        assert_eq!(visible_window(&weekly, end + 1).unwrap().0, current);
        let (next, _) = visible_window(&weekly, end + 2 * DAY).unwrap();
        assert!(next > current);
        assert_eq!(score(&state, &ch, &weekly, next), 0);
    }

    #[test]
    fn chest_ties_use_effective_score_time_and_spend_hints_are_rounded() {
        let mut state = state();
        let mut event = event();
        event["count"] = json!("evChest");
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([event.clone()]);
        let now = stamp("2026-11-28 10:00").unwrap();
        let mut db = PersistentDb::default();
        for (aid, at) in [(9, now - 2000), (1, now - 1000)] {
            let mut ch = character("Chest", 12345);
            ch["welfare"]["ev"]["profession"]["at"] = json!(at);
            db.characters.insert(aid, ch);
        }
        capture_boards(&state, &mut db, now);
        let data = view(&state, &db, 9, &event, now);
        assert_eq!(data["rows"][0]["aid"], 9);
        assert!(data["rows"][0]["reached"].is_null());
        let seller = db.characters.get_mut(&9).unwrap();
        seller["welfare"]["ev"]["profession"]["n"] = json!(13345);
        record_market_sale(&state, seller, 1000, now);
        capture_boards(&state, &mut db, now);
        assert_eq!(view(&state, &db, 9, &event, now)["rows"][0]["aid"], 1);
        event["rank"]["top"] = json!([{"upTo":10,"reward":{"khoa":1}}]);
        let rows: Vec<_> = (0..10)
            .map(|i| json!({"aid":i+1,"rank":i+1,"value":12345}))
            .collect();
        let board = json!({"rows":rows,"scores":{"99":1000}});
        assert_eq!(
            mine(&state, &db, 99, &event, &board, 0, false)["nx"],
            json!([10, 11000])
        );
    }

    #[test]
    fn market_net_proceeds_offset_only_current_or_seven_day_upcoming_rounds() {
        let mut state = state();
        let now = stamp("2026-11-28 10:00").unwrap();
        let mut weekly = event();
        weekly["id"] = json!("weekly");
        weekly["count"] = json!("spend");
        weekly["weekly"] = json!([1, 2, 3, 4, 5, 6]);
        let mut future = event();
        future["id"] = json!("future");
        future["count"] = json!("evChest");
        future["from"] = json!("2026-12-01 00:00");
        future["to"] = json!("2026-12-31 23:59");
        let mut far = future.clone();
        far["id"] = json!("far");
        far["from"] = json!("2026-12-06 00:00");
        let mut off = future.clone();
        off["id"] = json!("disabled");
        off["off"] = json!(true);
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] =
            json!([weekly.clone(), future, far, off]);
        let mut ch = character("Seller", 0);
        record_market_sale(&state, &mut ch, 900, now);
        assert_eq!(ch["wallet"]["events"]["sold:future:0"], 900);
        assert!(ch["wallet"]["events"]["sold:far:0"].is_null());
        assert!(ch["wallet"]["events"]["sold:disabled:0"].is_null());
        let (current, _) = super::super::super::shop::event_window(&weekly, now).unwrap();
        let (next, _) = super::super::super::shop::event_window(&weekly, now + 3 * DAY).unwrap();
        for round in [current, next] {
            assert_eq!(ch["wallet"]["events"][format!("sold:weekly:{round}")], 900);
        }
        assert!(ch["welfare"]["ev"]["weekly"].is_null());
    }

    #[test]
    fn guild_progress_below_minimum_and_exact_membership_cutoff_are_frozen() {
        let mut state = state();
        let mut event = event();
        event["count"] = Value::Null;
        event["rank"]["by"] = json!("guild");
        event["rank"]["min"] = json!(2000);
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([event.clone()]);
        let now = stamp("2026-11-28 10:00").unwrap();
        let (_, end) = visible_window(&event, now).unwrap();
        let mut db = PersistentDb::default();
        for aid in 1..=3 {
            let mut ch = character("Member", 0);
            ch["guild"] = json!("g");
            db.characters.insert(aid, ch);
        }
        db.guilds
            .push(json!({"id":"g","name":"Guild","exp":1999,"members":[
            {"aid":1,"since":end-DAY},{"aid":2,"since":end-DAY+1},{"aid":3,"since":end-2*DAY}]}));
        capture_boards(&state, &mut db, now);
        let data = view(&state, &db, 1, &event, now);
        assert_eq!(data["me"]["v"], 1999);
        assert_eq!(data["me"]["nx"], json!([3, 1]));
        db.guilds[0]["exp"] = json!(2000);
        capture_boards(&state, &mut db, now);
        settle(&state, &mut db, end + 1).unwrap();
        assert_eq!(db.characters[&1]["mail"][0]["khoa"], 100);
        assert!(db.characters[&2]["mail"].as_array().unwrap().is_empty());
        assert_eq!(db.characters[&3]["mail"][0]["khoa"], 100);
        db.guilds[0]["exp"] = json!(99999);
        assert_eq!(view(&state, &db, 1, &event, end + 1)["me"]["v"], 2000);
        assert!(view(&state, &db, 1, &event, end + 1)["rows"][0]["recipients"].is_null());
    }

    #[tokio::test]
    async fn failed_settlement_retries_and_invalid_requests_and_noops_do_not_write() {
        let state = state();
        let now = stamp("2026-11-28 10:00").unwrap();
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character("Winner", 10));
                capture_boards(&state, db, now);
                Ok(())
            })
            .await
            .unwrap();
        let before = state.db.read().await.clone();
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        assert_eq!(*state.db.read().await, before);
        let (tx, _) = mpsc::unbounded_channel();
        assert!(
            handle_message(&state, 1, &tx, "eventRank", &json!({"ev":"unknown"}), now)
                .await
                .is_err()
        );
        assert_eq!(*state.db.read().await, before);
        let file = state.data_dir.join("runtime_db.json");
        let backup = state.data_dir.join("rank-settlement-backup.json");
        std::fs::rename(&file, &backup).unwrap();
        std::fs::create_dir(&file).unwrap();
        let ended = stamp("2026-11-30 00:00").unwrap();
        assert!(state
            .mutate_persisted(|db| settle(&state, db, ended))
            .await
            .is_err());
        assert_eq!(*state.db.read().await, before);
        std::fs::remove_dir(&file).unwrap();
        std::fs::rename(&backup, &file).unwrap();
        state
            .mutate_persisted(|db| settle(&state, db, ended))
            .await
            .unwrap();
        state
            .mutate_persisted(|db| settle(&state, db, ended))
            .await
            .unwrap();
        let db = state.db.read().await;
        assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
        assert_eq!(db.characters[&1]["mail"][0]["khoa"], 100);
    }
}
