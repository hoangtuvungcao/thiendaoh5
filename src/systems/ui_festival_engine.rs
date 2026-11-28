//! Native port of public liveContent.js Tt/Et/Nt/Bt. The private world callback
//! amounts are a documented local rule; no client can submit an earn amount.
use super::*;

fn initial(now: i64) -> Value {
    json!({"banks":{},"rounds":{},"day":{"date":day(now),"total":0,"boss":0,"hoangLang":0,"mini":0,"journey":0,"miniRuns":0},
        "month":{"month":&day(now)[..7],"books":0,"pages":0,"materialCredit":{},"materialUsed":{},"budgetDays":[],"cosmetics":[],"packs":[]},"at":now})
}
fn maintain(account: &mut Value, now: i64) {
    if !account.is_object() {
        *account = initial(now);
        return;
    }
    let at = now.max(num(&account["at"]));
    let fresh = initial(at);
    if account["day"]["date"] != fresh["day"]["date"] {
        account["day"] = fresh["day"].clone();
    }
    if account["month"]["month"] != fresh["month"]["month"] {
        account["month"] = fresh["month"].clone();
    }
    obj(&mut account["banks"]);
    obj(&mut account["rounds"]);
    account["at"] = json!(at);
}
fn bank(account: &mut Value, round: &Value) -> Value {
    let id = round["event"]["id"].as_str().unwrap();
    let key = round["key"].as_str().unwrap();
    if !account["banks"][id].is_object() || account["banks"][id]["round"] != key {
        account["banks"][id] = json!({"free":0,"paid":0,"tickets":0,"pity":0,"fragments":[0,0,0],"crafted":0,"grid":[],"position":0,"laps":0,"round":key,"from":round["from"]});
    }
    account["banks"][id].clone()
}
fn progress(account: &mut Value, round: &Value) -> Value {
    let key = round["key"].as_str().unwrap();
    if !account["rounds"][key].is_object() {
        account["rounds"][key] =
            json!({"earned":0,"sources":{},"tasks":{},"got":[],"bought":{},"days":[]});
    }
    account["rounds"][key].clone()
}
fn store(account: &mut Value, round: &Value, b: &Value, p: &Value) {
    account["banks"][round["event"]["id"].as_str().unwrap()] = b.clone();
    account["rounds"][round["key"].as_str().unwrap()] = p.clone();
}
fn primary(round: &Value) -> bool {
    matches!(
        round["event"]["kind"].as_str(),
        Some("exchange" | "bounty" | "craft" | "journey")
    )
}
fn calendar(now: i64) -> Vec<Value> {
    let Some(date) = chrono::DateTime::from_timestamp_millis(now + VN) else {
        return vec![];
    };
    let month = date.format("%Y-%m").to_string();
    let config = &public()["festival"];
    if config["enabled"] != true {
        return vec![];
    }
    config["events"].as_array().unwrap().iter().filter_map(|event|{
        let slot=num(&event["slot"]) as u32;
        let start=Utc.with_ymd_and_hms(date.year(),date.month(),(slot-1)*7+1,0,0,0).single()?.timestamp_millis()-VN;
        let end=if slot==4 {
            let (year,month)=if date.month()==12{(date.year()+1,1)}else{(date.year(),date.month()+1)};
            Utc.with_ymd_and_hms(year,month,1,0,0,0).single()?.timestamp_millis()-VN-1
        }else{Utc.with_ymd_and_hms(date.year(),date.month(),slot*7+1,0,0,0).single()?.timestamp_millis()-VN-1};
        let until=end+num(&config["rules"]["claimHours"])*3_600_000;
        if now<start||now>until||event["disabled"]==true{return None;}
        let mut e=event.clone();let mut offers=public()["sets"][&month][slot.to_string()].as_array().cloned().unwrap_or_default();
        offers.extend(e["offers"].as_array().unwrap().iter().cloned());e["offers"]=json!(offers);
        Some(json!({"key":format!("{}:{month}",e["id"].as_str().unwrap()),"event":e,"from":start,"to":end,"claimUntil":until,"rules":config["rules"],"minigames":config["minigames"],"revision":config["revision"],"community":0,"members":0}))
    }).collect()
}
pub(super) fn context(db: &PersistentDb, now: i64) -> Value {
    let mut counts = json!({});
    for round in calendar(now) {
        let key = round["key"].as_str().unwrap();
        let mut total = 0i64;
        let mut members = 0i64;
        for ch in db.characters.values() {
            let earned = num(&ch["svFestival"]["rounds"][key]["earned"]);
            total = total.saturating_add(earned);
            members += i64::from(earned >= 100);
        }
        counts[key] = json!({"community":total,"members":members});
    }
    counts
}
fn rounds(now: i64, context: &Value) -> Vec<Value> {
    calendar(now)
        .into_iter()
        .map(|mut r| {
            let key = r["key"].as_str().unwrap().to_owned();
            if context[&key].is_object() {
                r["community"] = context[&key]["community"].clone();
                r["members"] = context[&key]["members"].clone();
            }
            r
        })
        .collect()
}
fn packet(
    ch: &Value,
    data: &Value,
    now: i64,
    context: &Value,
    error: Option<&str>,
    result: Value,
) -> Value {
    let mut account = ch["svFestival"].clone();
    maintain(&mut account, now);
    let rounds = rounds(now, context);
    let active: BTreeSet<_> = rounds
        .iter()
        .filter_map(|r| r["event"]["id"].as_str())
        .collect();
    if let Some(banks) = account["banks"].as_object_mut() {
        banks.retain(|id, _| active.contains(id.as_str()));
        for b in banks.values_mut() {
            if let Some(grid) = b["grid"].as_array_mut() {
                for cell in grid {
                    if cell.as_i64().unwrap_or(-1) < 0 {
                        *cell = json!(-1);
                    }
                }
            }
        }
    }
    let session = mini::view(&account);
    account.as_object_mut().unwrap().remove("session");
    let mut out = json!({"now":now.max(num(&account["at"])),"config":public()["festival"],"account":account,"rounds":rounds,"session":session,"request":data["request"],"result":result});
    if let Some(error) = error {
        out["error"] = json!(error);
    }
    out
}
fn valid_string(v: &Value, min: usize, max: usize, colon: bool, dot: bool) -> bool {
    v.as_str().is_some_and(|s| {
        s.len() >= min
            && s.len() <= max
            && !["__proto__", "constructor", "prototype"].contains(&s)
            && s.bytes().all(|b| {
                b.is_ascii_alphanumeric()
                    || b == b'_'
                    || (colon && [b':', b'-'].contains(&b))
                    || (dot && b == b'.')
            })
    })
}
fn validate(data: &Value) -> anyhow::Result<()> {
    ensure!(
        data.is_object()
            && valid_string(&data["event"], 2, 32, false, false)
            && valid_string(&data["round"], 2, 160, true, true)
            && valid_string(&data["request"], 8, 160, true, true),
        "invalid"
    );
    ensure!(
        matches!(
            data["action"].as_str(),
            Some(
                "view"
                    | "exchange"
                    | "buyPoints"
                    | "packDay"
                    | "packRound"
                    | "draw"
                    | "grid"
                    | "board"
                    | "craft"
                    | "swap"
                    | "claim"
                    | "premium"
                    | "miniStart"
                    | "miniInput"
                    | "miniFinish"
                    | "miniQuit"
            )
        ),
        "invalid"
    );
    for (key, min, max) in [("n", 1, 10_000), ("seq", 1, 1000), ("value", 0, 10_000)] {
        if let Some(v) = data.get(key) {
            ensure!(v.as_i64().is_some_and(|n| n >= min && n <= max), "invalid");
        }
    }
    if let Some(v) = data.get("choice") {
        ensure!(valid_string(v, 1, 80, true, false), "invalid");
    }
    if let Some(v) = data.get("session") {
        ensure!(valid_string(v, 8, 160, true, true), "invalid");
    }
    Ok(())
}
fn identity(data: &Value) -> Value {
    json!([
        data["event"],
        data["round"],
        data["action"],
        data["choice"],
        data["n"],
        data["session"],
        data["seq"],
        data["value"]
    ])
}
fn owned(ch: &Value, account: &Value, id: &str) -> bool {
    ch["cos"]["own"]
        .as_array()
        .is_some_and(|v| v.iter().any(|v| v == id))
        || account["month"]["cosmetics"]
            .as_array()
            .is_some_and(|v| v.iter().any(|v| v == id))
}
fn season(state: &AppState, id: &str, now: i64) -> bool {
    let cosmetics = &state.mechanics_raw["cosmetics"];
    let def = cosmetics.as_object().and_then(|o| o.get(id)).or_else(|| {
        cosmetics
            .as_array()
            .and_then(|a| a.iter().find(|v| v["id"] == id))
    });
    def.filter(|v| v["src"]["by"] == "event")
        .and_then(|v| v["src"]["ev"].as_str())
        .is_some_and(|id| {
            state.mechanics_raw["liveopsEvents"]
                .as_array()
                .into_iter()
                .flatten()
                .any(|e| e["id"] == id && crate::systems::shop::event_window(e, now).is_some())
        })
}
fn pool_keys(account: &Value, round: &Value) -> Vec<String> {
    let id = round["event"]["id"].as_str().unwrap();
    let mut keys = vec![id.to_owned()];
    if primary(round) {
        for (key, b) in account["banks"].as_object().into_iter().flatten() {
            if key != id && b["from"] == round["from"] {
                keys.push(key.clone());
            }
        }
    }
    keys
}
fn available(account: &Value, keys: &[String], currency: &str) -> i64 {
    keys.iter()
        .map(|id| num(&account["banks"][id][currency]))
        .sum()
}
fn spend_pool(account: &mut Value, round: &Value, cost: i64, max_free: i64) -> anyhow::Result<i64> {
    let keys = pool_keys(account, round);
    let free = available(account, &keys, "free").min(cost).min(max_free);
    let paid = cost - free;
    ensure!(available(account, &keys, "paid") >= paid, "budget");
    for (currency, total) in [("free", free), ("paid", paid)] {
        let mut rest = total;
        for id in &keys {
            let n = num(&account["banks"][id][currency]).min(rest);
            take(&mut account["banks"][id][currency], n)?;
            rest -= n;
        }
    }
    Ok(free)
}
fn cap(state: &AppState, ch: &Value, account: &Value, round: &Value, p: &Value, now: i64) -> i64 {
    let mut offers = round["event"]["offers"].as_array().unwrap().clone();
    offers.sort_by_key(|v| -num(&v["cost"]));
    let mut books = (num(&round["rules"]["books"]) - num(&account["month"]["books"])).max(0);
    let mut pages = (num(&round["rules"]["pages"]) - num(&account["month"]["pages"])).max(0);
    let mut value = 0;
    for offer in offers {
        let group = offer["group"].as_str().unwrap_or("");
        let id = offer["id"].as_str().unwrap_or("");
        if group == "material"
            || (group == "set" && (offer["paid"] != true || owned(ch, account, id)))
            || (round["event"]["kind"] == "bounty"
                && num(&p["sources"]["boss"]) < 60
                && group != "set")
        {
            continue;
        }
        if group == "cosmetic" && (owned(ch, account, id) || season(state, id, now)) {
            continue;
        }
        let mut n = (num(&offer["limit"]) - num(&p["bought"][id])).clamp(0, 99);
        if group == "book" {
            n = n.min(books);
            books -= n;
        }
        let quantity: i64 = offer["give"]["items"]
            .as_array()
            .into_iter()
            .flatten()
            .filter(|v| v["id"] == "matTichTrang")
            .map(|v| num(&v["qty"]))
            .sum();
        if quantity > 0 {
            n = n.min(pages / quantity);
            pages -= n * quantity;
        }
        value += n * num(&offer["cost"]);
    }
    let paid: i64 = account["banks"]
        .as_object()
        .into_iter()
        .flatten()
        .filter(|(_, b)| b["from"] == round["from"])
        .map(|(_, b)| num(&b["paid"]))
        .sum();
    (value - paid).max(0)
}
fn paid_fragments(p: &mut Value, b: &mut Value, points: i64) -> anyhow::Result<()> {
    let old = num(&p["paidPoints"]);
    add(&mut p["paidPoints"], points)?;
    for _ in 0..((old + points) / 10 - old / 10) {
        let index = (0..3).min_by_key(|i| num(&b["fragments"][*i])).unwrap();
        add(&mut b["fragments"][index], 1)?;
    }
    Ok(())
}
fn featured(
    state: &AppState,
    ch: &Value,
    account: &mut Value,
    b: &mut Value,
    id: &str,
    reward: &mut Value,
    result: &mut Value,
    free: bool,
    now: i64,
) -> anyhow::Result<bool> {
    if owned(ch, account, id) || season(state, id, now) {
        add(&mut b[if free { "free" } else { "paid" }], 100)?;
        add(&mut result["points"], 100)?;
        Ok(false)
    } else {
        reward_item(reward, &format!("cos_{id}"), 1, true)?;
        account["month"]["cosmetics"]
            .as_array_mut()
            .unwrap()
            .push(json!(id));
        result["prize"] = json!(id);
        Ok(true)
    }
}
fn budget(account: &mut Value, p: &mut Value, round: &Value, ch: &Value, now: i64) -> bool {
    let today = day(now);
    arr(&mut p["days"]);
    if !p["days"].as_array().unwrap().iter().any(|d| d == &today) {
        if p["days"].as_array().unwrap().len() >= num(&round["rules"]["budgetDays"]) as usize {
            return false;
        }
        p["days"].as_array_mut().unwrap().push(json!(today));
    }
    arr(&mut account["month"]["budgetDays"]);
    if !account["month"]["budgetDays"]
        .as_array()
        .unwrap()
        .iter()
        .any(|d| d == &today)
    {
        account["month"]["budgetDays"]
            .as_array_mut()
            .unwrap()
            .push(json!(today));
        for (id, n) in rate(ch, level(ch))["need"]
            .as_object()
            .into_iter()
            .flatten()
        {
            let old = account["month"]["materialCredit"][id]
                .as_f64()
                .unwrap_or(0.);
            obj(&mut account["month"]["materialCredit"]);
            account["month"]["materialCredit"][id] = json!(
                old + n.as_f64().unwrap_or(0.)
                    * round["rules"]["freeMaterialShare"].as_f64().unwrap_or(0.)
            );
        }
    }
    true
}
fn earn(
    account: &mut Value,
    round: &Value,
    source: &str,
    points: i64,
    task: Option<&str>,
    ch: &Value,
    now: i64,
) -> anyhow::Result<i64> {
    maintain(account, now);
    let mut b = bank(account, round);
    let mut p = progress(account, round);
    let today = day(now);
    if !primary(round) {
        let marker = format!("earned:{today}");
        let n = (num(&account["day"]["total"]) - num(&p["tasks"][&marker])).max(0);
        p["tasks"][&marker] = account["day"]["total"].clone();
        add(&mut p["earned"], n)?;
        let marker = format!("free:{today}");
        if num(&account["day"]["total"]) >= num(&round["rules"]["mini"]).min(60)
            && num(&p["bought"][&marker]) == 0
            && p["days"].as_array().unwrap().len() < (num(&round["rules"]["budgetDays"]) as usize)
        {
            p["bought"][&marker] = json!(1);
            p["days"].as_array_mut().unwrap().push(json!(today));
            add(&mut b["tickets"], 1)?;
        }
        store(account, round, &b, &p);
        return Ok(0);
    }
    if let Some(task) = task {
        let old = num(&p["tasks"][task]);
        let need = round["event"]["tasks"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|t| t["key"] == task)
            .map(|t| num(&t["need"]))
            .max()
            .unwrap_or(2)
            .max(2);
        p["tasks"][task] = json!((old + 1).min(need));
        if round["event"]["kind"] == "journey" {
            if let Some(t) = round["event"]["tasks"]
                .as_array()
                .unwrap()
                .iter()
                .find(|t| {
                    t["key"] == task
                        && old < num(&t["need"])
                        && num(&p["tasks"][task]) >= num(&t["need"])
                })
            {
                p["tasks"][format!("owe:{task}")] = t["points"].clone();
            }
        }
    }
    let mut gained = 0;
    if round["event"]["kind"] == "journey" {
        for t in round["event"]["tasks"].as_array().unwrap() {
            let key = format!("owe:{}", t["key"].as_str().unwrap());
            let owed = num(&p["tasks"][&key]);
            let room =
                (num(&round["rules"]["daily"]) - num(&account["day"]["total"]) - gained).max(0);
            if owed == 0 || room == 0 || !budget(account, &mut p, round, ch, now) {
                continue;
            }
            let n = owed.min(room);
            gained += n;
            p["tasks"][&key] = json!(owed - n);
        }
    }
    add(&mut account["day"]["journey"], gained)?;
    add(&mut account["day"]["total"], gained)?;
    add(&mut b["free"], gained)?;
    add(&mut p["earned"], gained)?;
    add(&mut p["sources"]["journey"], gained)?;
    let limit = if source == "journey" {
        num(&round["rules"]["daily"])
    } else {
        num(&round["rules"][source])
    };
    let mut n = points
        .min((limit - num(&account["day"][source])).max(0))
        .min((num(&round["rules"]["daily"]) - num(&account["day"]["total"])).max(0))
        .max(0);
    if source == "journey" && round["event"]["kind"] != "journey" {
        n = 0;
    }
    if n > 0 && !budget(account, &mut p, round, ch, now) {
        n = 0;
    }
    add(&mut account["day"][source], n)?;
    add(&mut account["day"]["total"], n)?;
    add(&mut b["free"], n)?;
    add(&mut p["earned"], n)?;
    let old = num(&p["sources"][source]);
    add(&mut p["sources"][source], n)?;
    if round["event"]["kind"] == "craft" && n > 0 {
        let index = match source {
            "boss" => 0,
            "hoangLang" => 1,
            _ => 2,
        };
        add(&mut b["fragments"][index], (old + n) / 10 - old / 10)?;
    }
    store(account, round, &b, &p);
    Ok(gained + n)
}
pub(super) fn record_progress(_state: &AppState, ch: &mut Value, key: &str, n: i64, now: i64) {
    if n <= 0
        || level(ch) < num(&public()["festival"]["minLevel"])
        || !matches!(
            key,
            "boss"
                | "worldBoss"
                | "vault"
                | "tide"
                | "arenaWin"
                | "war"
                | "hoangLang"
                | "tower"
                | "thuongHoi"
                | "gboss"
                | "siege"
        )
    {
        return;
    }
    let mut account = ch["svFestival"].clone();
    maintain(&mut account, now);
    for round in calendar(now) {
        let (source, amount) = match key {
            "boss" => (
                "boss",
                if round["event"]["kind"] == "bounty" {
                    0
                } else {
                    20 * n.min(100)
                },
            ),
            "hoangLang" => ("hoangLang", 30 * n.min(100)),
            _ => ("journey", 0),
        };
        for i in 0..n.min(100) {
            if earn(
                &mut account,
                &round,
                source,
                if i == 0 { amount } else { 0 },
                Some(key),
                ch,
                now,
            )
            .is_err()
            {
                return;
            }
        }
    }
    ch["svFestival"] = account;
}
pub(super) fn record_boss_progress(state: &AppState, ch: &mut Value, monster: &str, now: i64) {
    if level(ch) < 15 {
        return;
    }
    let mut account = ch["svFestival"].clone();
    maintain(&mut account, now);
    for round in calendar(now) {
        if round["event"]["kind"] != "bounty" {
            continue;
        }
        let Some(def) = state.monsters_catalog.get(monster) else {
            continue;
        };
        if !(def["boss"] == true || def["boss"].is_object())
            || def["worldBoss"] == true
            || def["worldBoss"].is_object()
            || (num(&def["level"]) - level(ch)).abs() > 8
        {
            continue;
        }
        let eligible = public()["wanted"][level(ch).to_string()]
            .as_array()
            .cloned()
            .unwrap_or_default();
        if eligible.is_empty() {
            continue;
        }
        let offset = ((now - num(&round["from"])) / DAY).max(0) as usize * 3;
        if !(0..eligible.len().min(3)).any(|i| eligible[(offset + i) % eligible.len()] == monster) {
            continue;
        }
        if earn(&mut account, &round, "boss", 20, None, ch, now).is_err() {
            return;
        }
        for other in calendar(now) {
            if !primary(&other) && earn(&mut account, &other, "boss", 0, None, ch, now).is_err() {
                return;
            }
        }
    }
    ch["svFestival"] = account;
}

pub(super) fn transaction(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
    context: &Value,
    random: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    if let Err(error) = validate(data) {
        return Ok(packet(
            ch,
            data,
            now,
            context,
            Some(&error.to_string()),
            Value::Null,
        ));
    }
    let action = data["action"].as_str().unwrap();
    if action == "view" && data["event"] == "festival" && data["round"] == "festival" {
        maintain(&mut ch["svFestival"], now);
        return Ok(packet(ch, data, now, context, None, Value::Null));
    }
    let request = data["request"].as_str().unwrap();
    let month = &day(now)[..7];
    let op = identity(data);
    if ch["svFestivalReceipts"]["month"] == month {
        let last = &ch["svFestivalLastInput"];
        if last["request"] == request {
            return Ok(packet(
                ch,
                data,
                now,
                context,
                if last["op"] == op {
                    None
                } else {
                    Some("invalid")
                },
                last["result"].clone(),
            ));
        }
        let receipt = &ch["svFestivalReceipts"]["requests"][request];
        if receipt.is_object() {
            return Ok(packet(
                ch,
                data,
                now,
                context,
                if receipt["op"] == op {
                    None
                } else {
                    Some("invalid")
                },
                receipt["result"].clone(),
            ));
        }
    }
    let Some(round) = rounds(now, context)
        .into_iter()
        .find(|r| r["key"] == data["round"] && r["event"]["id"] == data["event"])
    else {
        return Ok(packet(ch, data, now, context, Some("closed"), Value::Null));
    };
    if level(ch) < num(&public()["festival"]["minLevel"]) {
        return Ok(packet(ch, data, now, context, Some("level"), Value::Null));
    }
    if ch["svFestivalReceipts"]["month"] == month
        && ch["svFestivalReceipts"]["requests"]
            .as_object()
            .is_some_and(|v| v.len() >= 16_384)
        && !matches!(action, "view" | "miniInput" | "miniQuit")
    {
        // Never evict a live paid receipt and allow its nonce to spend again.
        return Ok(packet(ch, data, now, context, Some("limit"), Value::Null));
    }
    let mut staged = ch.clone();
    maintain(&mut staged["svFestival"], now);
    let before = staged["svFestival"].clone();
    let result = apply(state, &mut staged, &round, data, now, random);
    match result {
        Err(error) => Ok(packet(
            ch,
            data,
            now,
            context,
            Some(&error.to_string()),
            Value::Null,
        )),
        Ok(result) => {
            if !matches!(action, "view" | "miniQuit") {
                if staged["svFestivalReceipts"]["month"] != month {
                    staged["svFestivalReceipts"] = json!({"month":month,"requests":{}});
                }
                // Input sequence numbers prevent old inputs from taking
                // effect. Keep their single transient receipt separately so
                // no internal key can collide with a paid client nonce.
                if action == "miniInput" {
                    staged["svFestivalLastInput"] =
                        json!({"request":request,"op":op,"result":result});
                } else {
                    staged["svFestivalReceipts"]["requests"][request] =
                        json!({"request":request,"op":op,"result":result});
                }
            }
            let mut context = context.clone();
            for r in calendar(now) {
                let key = r["key"].as_str().unwrap();
                let old = num(&before["rounds"][key]["earned"]);
                let new = num(&staged["svFestival"]["rounds"][key]["earned"]);
                obj(&mut context[key]);
                add(&mut context[key]["community"], (new - old).max(0))?;
                add(
                    &mut context[key]["members"],
                    i64::from(old < 100 && new >= 100),
                )?;
            }
            *ch = staged;
            Ok(packet(ch, data, now, &context, None, result))
        }
    }
}

fn apply(
    state: &AppState,
    ch: &mut Value,
    round: &Value,
    data: &Value,
    now: i64,
    random: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    let action = data["action"].as_str().unwrap();
    let event = &round["event"];
    let kind = event["kind"].as_str().unwrap();
    let rules = &round["rules"];
    ensure!(
        now >= num(&round["from"]) && now <= num(&round["claimUntil"]),
        "closed"
    );
    ensure!(
        round["haltAll"] != true || matches!(action, "view" | "miniQuit"),
        "paused"
    );
    if matches!(
        action,
        "buyPoints" | "packDay" | "packRound" | "draw" | "grid" | "board" | "premium"
    ) {
        ensure!(now <= num(&round["to"]), "closed");
        ensure!(round["haltBuy"] != true, "paused");
    }
    if matches!(action, "miniStart" | "miniInput") {
        ensure!(now <= num(&round["to"]), "closed");
    }
    if matches!(
        action,
        "miniStart" | "miniInput" | "miniFinish" | "craft" | "swap"
    ) {
        ensure!(round["haltEarn"] != true, "paused");
    }
    let mut account = ch["svFestival"].clone();
    maintain(&mut account, now);
    let id = event["id"].as_str().unwrap();
    if account["banks"][id]["round"]
        .as_str()
        .is_some_and(|key| key != round["key"].as_str().unwrap())
        && num(&account["banks"][id]["from"]) >= num(&round["from"])
    {
        return Err(anyhow!("closed"));
    }
    let mut b = bank(&mut account, round);
    let mut p = progress(&mut account, round);
    let n = data["n"].as_i64().unwrap_or(1);
    let value = num(&data["value"]) as usize;
    let mut reward = json!({});
    let mut result = json!({});
    let mut ngoc = 0;
    let mut phieu = 0;
    match action {
        "view" => {}
        "exchange" => {
            let choice = data["choice"].as_str().ok_or_else(|| anyhow!("invalid"))?;
            let offer = event["offers"]
                .as_array()
                .unwrap()
                .iter()
                .find(|o| o["id"] == choice)
                .ok_or_else(|| anyhow!("invalid"))?;
            ensure!(
                n <= 99 && num(&p["bought"][choice]) + n <= num(&offer["limit"]),
                "limit"
            );
            let group = offer["group"].as_str().unwrap_or("");
            let cost = num(&offer["cost"]) * n;
            if group == "set" {
                ensure!(
                    round["key"].as_str().unwrap().ends_with(&day(now)[..7]),
                    "invalid"
                );
                ensure!(!owned(ch, &account, choice), "owned");
            }
            reward = offer["give"].clone();
            if let Some(choices) = offer["choices"].as_array() {
                let selected = choices
                    .get(value)
                    .and_then(Value::as_str)
                    .ok_or_else(|| anyhow!("invalid"))?;
                reward = json!({"items":[{"id":selected,"qty":1}]});
            }
            if let Some(items) = reward["items"].as_array_mut() {
                for item in items {
                    item["qty"] = json!(num(&item["qty"]) * n);
                }
            }
            for key in ["linhThach", "khoa"] {
                if reward.get(key).is_some() {
                    reward[key] = json!(num(&reward[key]) * n);
                }
            }
            let book = reward["items"].as_array().is_some_and(|items| {
                items.iter().any(|v| {
                    v["id"] == "vanPhapBiTich"
                        || v["id"].as_str().is_some_and(|id| id.starts_with("biTich_"))
                })
            });
            let pages: i64 = reward["items"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|v| v["id"] == "matTichTrang")
                .map(|v| num(&v["qty"]))
                .sum();
            ensure!(
                !book || num(&account["month"]["books"]) + n <= num(&rules["books"]),
                "limit"
            );
            ensure!(
                num(&account["month"]["pages"]) + pages <= num(&rules["pages"]),
                "limit"
            );
            if group == "cosmetic" {
                ensure!(!owned(ch, &account, choice), "owned");
                ensure!(!season(state, choice, now), "season");
            }
            let mut max_free = if offer["paid"] == true { 0 } else { cost };
            if group == "material" {
                for item in reward["items"].as_array().into_iter().flatten() {
                    let item_id = item["id"].as_str().unwrap();
                    let credit = (account["month"]["materialCredit"][item_id]
                        .as_f64()
                        .unwrap_or(0.)
                        .floor() as i64
                        - num(&account["month"]["materialUsed"][item_id]))
                    .max(0);
                    let qty = num(&item["qty"]);
                    if qty > 0 {
                        max_free = max_free.min(cost * credit / qty);
                    }
                }
                ensure!(max_free >= cost, "budget");
            }
            store(&mut account, round, &b, &p);
            let keys = pool_keys(&account, round);
            let free = available(&account, &keys, "free");
            let paid = available(&account, &keys, "paid");
            let available = if offer["paid"] == true {
                paid
            } else if group == "set" {
                free
            } else {
                free + paid
            };
            ensure!(available >= cost, "poor");
            if group == "material" {
                ensure!(free >= cost, "budget");
            }
            let spent_free = spend_pool(&mut account, round, cost, max_free)?;
            b = account["banks"][id].clone();
            if kind == "craft" && group != "set" {
                take(&mut b["crafted"], (cost + 99) / 100)?;
            }
            ensure!(
                kind != "bounty" || group == "set" || num(&p["sources"]["boss"]) >= 60,
                "early"
            );
            if group == "material" && spent_free > 0 {
                for item in reward["items"].as_array().into_iter().flatten() {
                    let id = item["id"].as_str().unwrap();
                    let used = (num(&item["qty"]) * spent_free + cost - 1) / cost;
                    obj(&mut account["month"]["materialUsed"]);
                    add(&mut account["month"]["materialUsed"][id], used)?;
                }
            }
            if book {
                add(&mut account["month"]["books"], n)?;
            }
            add(&mut account["month"]["pages"], pages)?;
            if matches!(group, "cosmetic" | "set") {
                account["month"]["cosmetics"]
                    .as_array_mut()
                    .unwrap()
                    .push(json!(choice));
            }
            if group == "set" {
                obj(&mut ch["cos"]);
                arr(&mut ch["cos"]["own"]);
                ch["cos"]["own"].as_array_mut().unwrap().push(json!(choice));
                result["unlock"] = json!(choice);
            }
            add(&mut p["bought"][choice], n)?;
        }
        "buyPoints" => {
            ensure!(n <= cap(state, ch, &account, round, &p, now), "limit");
            ngoc = n * num(&rules["pointPrice"]);
            add(&mut b["paid"], n)?;
            if kind == "craft" {
                paid_fragments(&mut p, &mut b, n)?;
            }
        }
        "packDay" | "packRound" => {
            let daily = action == "packDay";
            let index = if daily { 0 } else { value };
            let packs = &event["packs"];
            ensure!(
                packs.is_object() && index <= packs["more"].as_array().map(Vec::len).unwrap_or(0),
                "invalid"
            );
            let today = day(now);
            let marker = if daily {
                format!("pack:{today}")
            } else if index == 0 {
                "pack:round".to_owned()
            } else {
                format!("pack:round:{index}")
            };
            let bought = if daily {
                account["day"]["pack"] == true
                    || account["rounds"]
                        .as_object()
                        .unwrap()
                        .values()
                        .any(|p| num(&p["bought"][&marker]) > 0)
            } else {
                account["month"]["packs"]
                    .as_array()
                    .is_some_and(|v| v.contains(&json!(num(&round["from"]) + index as i64)))
                    || account["rounds"]
                        .as_object()
                        .unwrap()
                        .values()
                        .any(|p| p["bought"][&marker] == round["from"])
            };
            ensure!(!bought, "limit");
            let pack = if daily {
                &packs["day"]
            } else if index == 0 {
                &packs["round"]
            } else {
                &packs["more"][index - 1]
            };
            for item in pack["items"].as_array().into_iter().flatten() {
                let id = item["id"].as_str().ok_or_else(|| anyhow!("invalid"))?;
                ensure!(
                    state
                        .items_catalog
                        .get(id)
                        .is_some_and(|v| v["kind"] == "material")
                        && id != "vanPhapBiTich"
                        && id != "matTichTrang"
                        && !id.starts_with("biTich_")
                        && !id.starts_with("cos_"),
                    "invalid"
                );
            }
            phieu = if daily {
                num(&rules["dayPhieu"])
            } else if index == 0 {
                num(&rules["roundPhieu"])
            } else {
                num(&pack["phieu"])
            };
            p["bought"][&marker] = if daily {
                json!(1)
            } else {
                round["from"].clone()
            };
            if daily {
                account["day"]["pack"] = json!(true);
            } else {
                arr(&mut account["month"]["packs"]);
                account["month"]["packs"]
                    .as_array_mut()
                    .unwrap()
                    .push(json!(num(&round["from"]) + index as i64));
            }
            let points = num(&pack["points"]);
            add(&mut b["paid"], points)?;
            add(&mut b["paidTickets"], num(&pack["tickets"]))?;
            reward = json!({"items":pack["items"]});
            if kind == "craft" {
                paid_fragments(&mut p, &mut b, points)?;
            }
        }
        "draw" | "board" => {
            ensure!(kind == action && (n == 1 || n == 10), "invalid");
            let free = n.min(num(&b["tickets"]));
            let paid_ticket = (n - free).min(num(&b["paidTickets"]));
            let bought = n - free - paid_ticket;
            let maximum = if action == "draw" {
                bought
                    * event["pool"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .map(|v| num(&v["points"]))
                        .max()
                        .unwrap_or(0)
            } else {
                bought * 2
                    + ((bought * 6 + num(&rules["boardSize"]) - 1) / num(&rules["boardSize"]))
                        * num(&rules["boardLapPoints"])
            };
            ensure!(
                bought == 0 || maximum <= cap(state, ch, &account, round, &p, now),
                "limit"
            );
            take(&mut b["tickets"], free)?;
            take(&mut b["paidTickets"], paid_ticket)?;
            ngoc = if n == 10 {
                (bought * num(&rules["drawTenPrice"]) + 9) / 10
            } else {
                bought * num(&rules["drawPrice"])
            };
            let mut rolls = vec![];
            for i in 0..n {
                if action == "draw" {
                    add(&mut b["pity"], 1)?;
                    let mut roll = random() * 100.;
                    let selected = event["pool"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .find(|v| {
                            roll -= num(&v["weight"]) as f64;
                            roll < 0.
                        })
                        .unwrap_or_else(|| event["pool"].as_array().unwrap().last().unwrap());
                    if num(&b["pity"]) >= num(&event["pity"]) || selected["featured"] == true {
                        let won = featured(
                            state,
                            ch,
                            &mut account,
                            &mut b,
                            event["featured"].as_str().unwrap(),
                            &mut reward,
                            &mut result,
                            i < free,
                            now,
                        )?;
                        b["pity"] = json!(0);
                        rolls.push(if won { -1 } else { 100 });
                    } else {
                        let points = num(&selected["points"]);
                        rolls.push(points);
                        add(&mut b[if i < free { "free" } else { "paid" }], points)?;
                        add(&mut result["points"], points)?;
                    }
                } else {
                    let step = 1 + (random() * 6.).floor().clamp(0., 5.) as i64;
                    let position = num(&b["position"]) + step;
                    let size = num(&rules["boardSize"]);
                    b["position"] = json!(position % size);
                    rolls.push(step);
                    let points = 2 + if position >= size {
                        num(&rules["boardLapPoints"])
                    } else {
                        0
                    };
                    add(&mut b[if i < free { "free" } else { "paid" }], points)?;
                    add(&mut result["points"], points)?;
                    if position >= size {
                        add(&mut b["laps"], 1)?;
                    }
                }
            }
            result[if action == "draw" { "draws" } else { "steps" }] = json!(rolls);
            if action == "board"
                && num(&b["laps"]) >= num(&rules["boardFeaturedLaps"])
                && b["boardMonth"] != account["month"]["month"]
            {
                featured(
                    state,
                    ch,
                    &mut account,
                    &mut b,
                    event["featured"].as_str().unwrap(),
                    &mut reward,
                    &mut result,
                    free == n,
                    now,
                )?;
                b["boardMonth"] = account["month"]["month"].clone();
                take(&mut b["laps"], num(&rules["boardFeaturedLaps"]))?;
            }
        }
        "grid" => {
            ensure!(kind == "grid" && value < 9, "invalid");
            if b["grid"].as_array().is_none_or(Vec::is_empty) {
                let target = data["choice"]
                    .as_str()
                    .unwrap_or_else(|| event["featured"].as_str().unwrap());
                ensure!(
                    event["offers"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .any(|o| o["group"] == "cosmetic" && o["id"] == target),
                    "invalid"
                );
                ensure!(!season(state, target, now), "season");
                b["gridTarget"] = json!(target);
                let mut grid = vec![-1; 9];
                grid[(random() * 9.).floor().clamp(0., 8.) as usize] = -2;
                b["grid"] = json!(grid);
            }
            ensure!(b["grid"][value].as_i64().unwrap_or(0) < 0, "limit");
            let opened = b["grid"]
                .as_array()
                .unwrap()
                .iter()
                .filter(|v| v.as_i64().unwrap_or(-1) >= 0)
                .count();
            let target = b["gridTarget"].as_str().unwrap().to_owned();
            let cost = event["offers"]
                .as_array()
                .unwrap()
                .iter()
                .find(|o| o["id"] == target)
                .map(|o| num(&o["cost"]))
                .unwrap_or(500);
            let price = (num(&event["gridPrices"][opened]) as f64 * (cost as f64 / 500.).max(1.))
                .ceil() as i64;
            let tickets = (price + num(&rules["drawPrice"]) - 1) / num(&rules["drawPrice"]);
            let free = num(&b["tickets"]) >= tickets;
            if free {
                take(&mut b["tickets"], tickets)?;
            } else {
                ensure!(10 <= cap(state, ch, &account, round, &p, now), "limit");
                ngoc = price;
            }
            if b["grid"][value] == -2 {
                featured(
                    state,
                    ch,
                    &mut account,
                    &mut b,
                    &target,
                    &mut reward,
                    &mut result,
                    free,
                    now,
                )?;
                b["grid"][value] = json!(1);
            } else {
                add(&mut b[if free { "free" } else { "paid" }], 10)?;
                result["points"] = json!(10);
                b["grid"][value] = json!(0);
            }
            result["cells"] = json!(b["grid"]
                .as_array()
                .unwrap()
                .iter()
                .map(|v| v.as_i64().unwrap_or(-1).max(-1))
                .collect::<Vec<_>>());
            if opened == 8 {
                b["grid"] = json!([]);
                b.as_object_mut().unwrap().remove("gridTarget");
            }
        }
        "craft" => {
            ensure!(
                kind == "craft"
                    && n <= 99
                    && b["fragments"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .all(|v| num(v) >= n),
                "poor"
            );
            for i in 0..3 {
                take(&mut b["fragments"][i], n)?;
            }
            add(&mut b["crafted"], n)?;
            result["points"] = json!(0);
        }
        "swap" => {
            let dest = data["choice"]
                .as_str()
                .and_then(|s| s.parse::<usize>().ok())
                .filter(|i| *i < 3)
                .ok_or_else(|| anyhow!("invalid"))?;
            ensure!(
                kind == "craft"
                    && value < 3
                    && dest != value
                    && num(&b["fragments"][value]) >= 3 * n,
                "invalid"
            );
            take(&mut b["fragments"][value], 3 * n)?;
            add(&mut b["fragments"][dest], n)?;
        }
        "claim" => {
            let tier = event["milestones"]
                .as_array()
                .unwrap()
                .get(value)
                .ok_or_else(|| anyhow!("limit"))?;
            ensure!(
                !p["got"].as_array().unwrap().contains(&json!(value)),
                "limit"
            );
            let need = if kind == "community" {
                num(&event["communityTargets"][value]) * num(&round["members"]).max(1)
            } else {
                num(&tier["need"])
            };
            ensure!(
                if kind == "community" {
                    num(&round["community"]) >= need && num(&p["earned"]) >= 100
                } else {
                    num(&p["earned"]) >= need
                },
                "early"
            );
            p["got"].as_array_mut().unwrap().push(json!(value));
            add(&mut b["free"], num(&tier["points"]))?;
            result["points"] = tier["points"].clone();
            if tier["reward"]["items"]
                .as_array()
                .is_some_and(|v| !v.is_empty())
            {
                reward = json!({"items":tier["reward"]["items"]});
            }
        }
        "premium" => {
            ensure!(
                p["premium"] != true
                    && num(&p["earned"]) >= 100
                    && matches!(kind, "journey" | "community"),
                "early"
            );
            let points = rules["premiumPoints"].as_i64().unwrap_or(220);
            ensure!(points <= cap(state, ch, &account, round, &p, now), "limit");
            ngoc = rules["premiumPrice"].as_i64().unwrap_or(200);
            add(&mut b["paid"], points)?;
            p["premium"] = json!(true);
        }
        "miniStart" | "miniInput" | "miniFinish" | "miniQuit" => {
            store(&mut account, round, &b, &p);
            result = mini::action(&mut account, round, data, now, random)?
                .ok_or_else(|| anyhow!("invalid"))?;
            if result["awardEligible"] == true {
                let points = num(&result["award"]);
                let awarded = earn(
                    &mut account,
                    round,
                    "mini",
                    points,
                    None,
                    ch,
                    now.min(num(&round["to"])),
                )?;
                add(&mut account["day"]["miniRuns"], 1)?;
                result["points"] = json!(awarded);
                for other in calendar(now) {
                    if !primary(&other) {
                        earn(&mut account, &other, "mini", 0, None, ch, now)?;
                    }
                }
            }
            if let Some(o) = result.as_object_mut() {
                o.remove("award");
                o.remove("awardEligible");
            }
            b = account["banks"][id].clone();
            p = account["rounds"][round["key"].as_str().unwrap()].clone();
        }
        _ => return Err(anyhow!("invalid")),
    }
    obj(&mut ch["wallet"]);
    take(&mut ch["wallet"]["ngoc"], ngoc)?;
    take(&mut ch["wallet"]["phieu"], phieu)?;
    grant(state, ch, &reward, true)?;
    store(&mut account, round, &b, &p);
    ch["svFestival"] = account;
    result["reward"] = reward;
    if ngoc > 0 {
        crate::systems::liveops::record_spend(state, ch, ngoc, now);
    }
    Ok(result)
}
