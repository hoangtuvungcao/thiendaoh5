//! Vạn Thú Đàn rules from the public kyDuyen.js. The caller persists the
//! resulting character and publishes the draw response in one transaction.
use super::{cat, charge_draw, grant, week};
use crate::state::AppState;
use anyhow::{anyhow, ensure, Context, Result};
use serde_json::{json, Value};
use std::collections::HashSet;

const SAFE: i64 = 9_007_199_254_740_991;

#[cfg(test)]
#[path = "ky_duyen_beasts_tests.rs"]
mod tests;

fn object(value: &mut Value) -> Result<()> {
    if value.is_null() {
        *value = json!({});
    }
    ensure!(value.is_object(), "Dữ liệu Vạn Thú Đàn không hợp lệ.");
    Ok(())
}

fn number(value: &Value) -> Result<i64> {
    value
        .as_i64()
        .filter(|n| (0..=SAFE).contains(n))
        .context("Số điểm Vạn Thú không hợp lệ.")
}

fn counter(value: &Value, key: &str) -> Result<i64> {
    value
        .get(key)
        .map(number)
        .transpose()
        .map(|n| n.unwrap_or(0))
}

fn add(value: &mut Value, key: &str, amount: i64) -> Result<()> {
    value[key] = json!(counter(value, key)?
        .checked_add(amount)
        .filter(|n| (0..=SAFE).contains(n))
        .context("Điểm Vạn Thú đã đầy.")?);
    Ok(())
}

fn species(tier: &str) -> Result<Vec<&'static str>> {
    let rows = cat()["beast"]["species"]
        .as_array()
        .context("Chưa có danh mục Vạn Thú.")?;
    let mut ids = Vec::new();
    for row in rows.iter().filter(|row| row["tier"] == tier) {
        let id = row["id"]
            .as_str()
            .filter(|id| !id.is_empty())
            .context("Danh mục linh thú không hợp lệ.")?;
        ensure!(!ids.contains(&id), "Linh thú trùng trong danh mục.");
        ids.push(id);
    }
    ensure!(!ids.is_empty(), "Chưa có danh mục linh thú phẩm này.");
    Ok(ids)
}

fn state(ch: &Value) -> Result<Value> {
    for value in [&ch["welfare"], &ch["welfare"]["kd"]] {
        ensure!(
            value.is_null() || value.is_object(),
            "Dữ liệu Kỳ Duyên không hợp lệ."
        );
    }
    let mut saved = ch["welfare"]["kd"]["vt"].clone();
    object(&mut saved)?;
    for key in ["n", "pity", "pityDi", "pts", "paid"] {
        let n = counter(&saved, key)?;
        saved[key] = json!(n);
    }
    ensure!(
        saved["pity"].as_i64().unwrap() < 200,
        "Bảo hiểm thần thú không hợp lệ."
    );
    ensure!(
        counter(&saved, "paid")? <= counter(&saved, "pts")?,
        "Điểm cầu thú trả phí không hợp lệ."
    );
    Ok(saved)
}

fn save(ch: &mut Value, saved: Value) -> Result<()> {
    object(&mut ch["welfare"])?;
    object(&mut ch["welfare"]["kd"])?;
    ch["welfare"]["kd"]["vt"] = saved;
    Ok(())
}

fn text<'a>(data: &'a Value, key: &str) -> Result<&'a str> {
    data[key]
        .as_str()
        .filter(|id| !id.is_empty() && id.len() <= 128)
        .context("Lựa chọn Vạn Thú không hợp lệ.")
}

fn maxed(ch: &Value, id: &str) -> bool {
    ch["pets"]["list"]
        .as_array()
        .into_iter()
        .flatten()
        .any(|pet| pet["sp"] == id && pet["star"].as_i64().is_some_and(|n| n >= 5))
}

fn checked_roll(roll: &mut impl FnMut() -> f64) -> Result<f64> {
    let value = roll();
    ensure!(
        value.is_finite() && (0.0..1.0).contains(&value),
        "Lượt cầu thú chưa hoàn tất, hãy thử lại."
    );
    Ok(value)
}

fn reward(paid: bool, unit: f64) -> Result<Value> {
    let key = if paid { "paid" } else { "free" };
    let pool = cat()["beast"]["pools"][key]
        .as_array()
        .filter(|pool| !pool.is_empty())
        .context("Chưa có phần thưởng Vạn Thú.")?;
    let mut total = 0.0;
    for entry in pool {
        let weight = entry["w"]
            .as_f64()
            .context("Trọng số Vạn Thú không hợp lệ.")?;
        ensure!(
            weight.is_finite() && weight > 0.0,
            "Trọng số Vạn Thú không hợp lệ."
        );
        total += weight;
        ensure!(
            entry["reward"].is_object(),
            "Phần thưởng Vạn Thú không hợp lệ."
        );
    }
    ensure!(
        total.is_finite() && total > 0.0,
        "Danh mục Vạn Thú không hợp lệ."
    );
    let mut value = unit * total;
    for entry in pool {
        value -= entry["w"].as_f64().unwrap();
        if value < 0.0 {
            return Ok(entry["reward"].clone());
        }
    }
    Ok(pool.last().unwrap()["reward"].clone())
}

fn spend(saved: &mut Value, cost: i64, paid: bool) -> Result<()> {
    ensure!(cost > 0, "Giá đổi Vạn Thú không hợp lệ.");
    let points = counter(saved, "pts")?;
    let paid_points = counter(saved, "paid")?;
    ensure!(points >= cost, "Chưa đủ điểm Vạn Thú.");
    ensure!(
        !paid || paid_points >= cost,
        "Chưa đủ điểm cầu thú trả phí."
    );
    let remaining = points - cost;
    saved["pts"] = json!(remaining);
    saved["paid"] = json!(remaining.min(paid_points - if paid { cost } else { 0 }));
    Ok(())
}

fn owned_ids(value: &Value) -> Result<HashSet<String>> {
    if value.is_null() {
        return Ok(HashSet::new());
    }
    value
        .as_array()
        .context("Sổ linh thú không hợp lệ.")?
        .iter()
        .map(|v| {
            v.as_str()
                .filter(|id| !id.is_empty() && id.len() <= 128)
                .map(str::to_owned)
                .context("Sổ linh thú không hợp lệ.")
        })
        .collect()
}

fn draw(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<Value> {
    ensure!(data["kind"] == "thu", "Loại cầu thú không hợp lệ.");
    let n = data["n"]
        .as_i64()
        .filter(|n| matches!(n, 1 | 10 | 100))
        .context("Số lượt cầu thú không hợp lệ.")?;
    let than = species("than")?;
    let di = species("di")?;
    let config = &cat()["beast"];
    let rate_than = config["rates"]["than"]
        .as_f64()
        .context("Tỷ lệ thần thú không hợp lệ.")?;
    let rate_di = config["rates"]["di"]
        .as_f64()
        .context("Tỷ lệ dị thú không hợp lệ.")?;
    ensure!(
        rate_than.is_finite()
            && rate_di.is_finite()
            && rate_than > 0.0
            && rate_di > 0.0
            && rate_than + rate_di < 1.0,
        "Tỷ lệ cầu thú không hợp lệ."
    );
    if let Some(free) = data.get("free") {
        ensure!(free.is_boolean(), "Lượt miễn phí không hợp lệ.");
    }
    let free = data["free"].as_bool().unwrap_or(false);
    let paid_count = charge_draw(state, ch, "thu", n, free, now)?;
    ensure!(
        (0..=n).contains(&paid_count),
        "Số lượt trả phí không hợp lệ."
    );
    // charge_draw also records today's free draw in vt.day.
    let mut saved = self::state(ch)?;
    let target = saved["target"]
        .as_str()
        .filter(|id| than.contains(id))
        .unwrap_or(than[0]);
    let target = target.to_owned();
    let mut seen = owned_ids(&saved["got"])?;
    seen.extend(owned_ids(&ch["pets"]["book"])?);
    let mut first = Vec::new();
    let mut log = if saved["log"].is_null() {
        Vec::new()
    } else {
        saved["log"]
            .as_array()
            .context("Nhật ký cầu thú không hợp lệ.")?
            .clone()
    };
    let mut got = Vec::new();
    for index in 0..n {
        let paid = index >= n - paid_count;
        let sample = checked_roll(roll)?;
        add(&mut saved, "n", 1)?;
        add(&mut saved, "pts", 1)?;
        if paid {
            add(&mut saved, "paid", 1)?;
        }
        let pity = counter(&saved, "pity")?;
        let pity_di = counter(&saved, "pityDi")?;
        let mut entry;
        if pity >= 199 || sample < rate_than {
            entry = json!({"sp":target,"tier":"than","dup":0});
            if sample >= rate_than {
                entry["pity"] = json!(true);
            }
            saved["pity"] = json!(0);
            add(&mut saved, "pityDi", 1)?;
            if seen.insert(target.clone()) {
                first.push(target.clone());
            }
        } else if pity_di >= 19 || sample < rate_than + rate_di {
            let fraction = if sample < rate_than + rate_di {
                (sample - rate_than) / rate_di
            } else {
                checked_roll(roll)?
            };
            let id = di[((fraction * di.len() as f64).floor() as usize).min(di.len() - 1)];
            entry = json!({"sp":id,"tier":"di","dup":0});
            if sample >= rate_than + rate_di {
                entry["pity"] = json!(true);
            }
            saved["pityDi"] = json!(0);
            add(&mut saved, "pity", 1)?;
        } else {
            let prize = reward(
                paid,
                (sample - rate_than - rate_di) / (1.0 - rate_than - rate_di),
            )?;
            entry = json!({"reward":prize});
            add(&mut saved, "pity", 1)?;
            add(&mut saved, "pityDi", 1)?;
        }
        if let Some(id) = entry["sp"].as_str() {
            if maxed(ch, id) {
                let duplicate = number(&config["duplicate"][entry["tier"].as_str().unwrap()])?;
                entry["dup"] = json!(duplicate);
                add(&mut saved, "pts", duplicate)?;
                if paid {
                    add(&mut saved, "paid", duplicate)?;
                }
            } else {
                grant(
                    state,
                    ch,
                    &json!({"items":[{"id":format!("noan_{id}"),"qty":1}]}),
                )?;
            }
        } else {
            grant(state, ch, &entry["reward"])?;
        }
        let log_id = entry["sp"]
            .as_str()
            .or_else(|| entry["reward"]["items"][0]["id"].as_str())
            .unwrap_or("lt");
        log.insert(0, json!([now, log_id, i64::from(paid)]));
        log.truncate(30);
        got.push(entry);
    }
    saved["log"] = json!(log);
    if !first.is_empty() {
        let mut claimed = saved["got"].as_array().cloned().unwrap_or_default();
        claimed.extend(first.into_iter().map(Value::String));
        saved["got"] = json!(claimed);
    }
    save(ch, saved)?;
    super::super::liveops::record_progress(state, ch, "thuDraw", n, now);
    Ok(json!({"kind":"thu","got":got}))
}

fn apply_inner(
    state: &AppState,
    ch: &mut Value,
    msg_type: &str,
    data: &Value,
    now: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<Value> {
    if msg_type == "kdDraw" {
        return draw(state, ch, data, now, roll);
    }
    let mut saved = self::state(ch)?;
    match msg_type {
        "vtPick" => {
            let id = text(data, "sp")?;
            ensure!(
                species("than")?.contains(&id),
                "Chỉ định được thần thú trong danh mục."
            );
            saved["target"] = json!(id);
        }
        "vtSpark" => {
            let id = text(data, "sp")?;
            let is_than = species("than")?.contains(&id);
            ensure!(
                is_than || species("di")?.contains(&id),
                "Không có linh thú để đổi."
            );
            ensure!(!maxed(ch, id), "Linh thú đã đạt năm sao.");
            let cost = if is_than {
                number(&cat()["beast"]["thanCost"])?
            } else {
                50
            };
            if is_than {
                let week = week(now);
                let count = if saved["than"]["w"] == week {
                    counter(&saved["than"], "n")?
                } else {
                    0
                };
                ensure!(count < 3, "Đã hết ba lượt đổi thần thú tuần này.");
                saved["than"] = json!({"w":week,"n":count+1});
            }
            spend(&mut saved, cost, false)?;
            grant(
                state,
                ch,
                &json!({"items":[{"id":format!("noan_{id}"),"qty":1}]}),
            )?;
        }
        "vtShop" => {
            let id = text(data, "id")?;
            let rows = cat()["beast"]["shop"]
                .as_array()
                .context("Chưa có quầy Vạn Thú.")?;
            let mut matches = rows.iter().filter(|row| row["id"] == id);
            let row = matches.next().context("Không có vật phẩm Vạn Thú này.")?;
            ensure!(matches.next().is_none(), "Danh mục Vạn Thú bị trùng.");
            if let Some(items) = row["give"]["items"].as_array() {
                for item in items {
                    if let Some(skin) = item["id"]
                        .as_str()
                        .and_then(|id| id.strip_prefix("huyenHinh_"))
                    {
                        let owned = ch["pets"]["skins"]
                            .as_array()
                            .is_some_and(|ids| ids.iter().any(|id| id == skin));
                        let pending = ch["inventory"].as_array().is_some_and(|items| {
                            items.iter().any(|owned| owned["id"] == item["id"])
                        });
                        ensure!(!owned && !pending, "Đã sở hữu ngoại hình linh thú này.");
                    }
                }
            }
            let cost = number(&row["pts"])?;
            spend(&mut saved, cost, row["paid"] == true)?;
            grant(state, ch, &row["give"])?;
        }
        _ => return Err(anyhow!("Thao tác Vạn Thú không hợp lệ.")),
    }
    save(ch, saved)?;
    Ok(json!({}))
}

pub(super) fn apply(
    state: &AppState,
    ch: &mut Value,
    msg_type: &str,
    data: &Value,
    now: i64,
    roll: &mut impl FnMut() -> f64,
) -> Result<Value> {
    ensure!(data.is_object(), "Yêu cầu Vạn Thú không hợp lệ.");
    let mut next = ch.clone();
    let receipt = apply_inner(state, &mut next, msg_type, data, now, roll)?;
    *ch = next;
    Ok(receipt)
}
