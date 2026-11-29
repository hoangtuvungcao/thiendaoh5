//! Durable native Thi Đấu settlement. Pages and source-derived activity drops
//! stay in one mail even when the bag is full; receipts outlive mail deletion.
use crate::state::AppState;
use crate::systems::inventory_smith::character_level;
use crate::systems::social_economy::activity_rewards;
use anyhow::{ensure, Context, Result};
use rand::{Rng, SeedableRng};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};

const DAY: i64 = 86_400_000;
const MAX_SAFE: i64 = 9_007_199_254_740_991;

fn activity_points(finish: &str) -> Option<f64> {
    Some(match finish {
        "none" => 650.,
        "top8" => 750.,
        "semi" => 800.,
        "runner" => 850.,
        "champ" => 900.,
        _ => return None,
    })
}

fn object_at<'a>(value: &'a mut Value, key: &str) -> Result<&'a mut Value> {
    ensure!(value.is_object(), "Dữ liệu nhân vật không hợp lệ.");
    if value[key].is_null() {
        value[key] = json!({});
    }
    ensure!(
        value[key].is_object(),
        "Dữ liệu thưởng thi đấu không hợp lệ."
    );
    Ok(&mut value[key])
}

fn grant_title(state: &AppState, ch: &mut Value, title: &str, at: i64, until: i64) -> Result<()> {
    // Awards use the identity frozen at enrollment. A later sect/gender
    // change must not invalidate the server-generated title or block the
    // entire event's settlement; only known tournament titles are accepted.
    let sect = title
        .strip_prefix("dsh_")
        .or_else(|| title.strip_prefix("dst_"));
    ensure!(
        title == "thuTichDeTu" || sect.is_some_and(|id| state.sects_catalog.contains_key(id)),
        "Danh hiệu thi đấu không hợp lệ."
    );
    ensure!(
        until > at && until <= MAX_SAFE,
        "Thời hạn danh hiệu không hợp lệ."
    );
    let titles = object_at(ch, "titles")?;
    if titles["own"].is_null() {
        titles["own"] = json!([]);
    }
    ensure!(
        titles["own"].as_array().is_some_and(|own| own
            .iter()
            .all(|v| v.as_str().is_some_and(|id| !id.is_empty())))
            && (titles["on"].is_null() || titles["on"].is_string()),
        "Dữ liệu danh hiệu không hợp lệ."
    );
    let owned = titles["own"]
        .as_array()
        .unwrap()
        .iter()
        .any(|id| id == title);
    let exp = object_at(titles, "exp")?;
    let old = if exp[title].is_null() {
        0
    } else {
        exp[title]
            .as_i64()
            .filter(|n| (0..=MAX_SAFE).contains(n))
            .context("Thời hạn danh hiệu đã lưu không hợp lệ.")?
    };
    // Missing/null/zero expiry on an already owned title is permanent.
    if !owned || old > 0 {
        exp[title] = json!(old.max(until));
    }
    if !owned {
        titles["own"].as_array_mut().unwrap().push(json!(title));
    }
    if titles["on"].is_null() {
        titles["on"] = json!("");
    }
    Ok(())
}

pub(crate) fn grant(
    state: &AppState,
    ch: &mut Value,
    event_id: &str,
    at: i64,
    until: i64,
    result: &Value,
    title: Option<&str>,
) -> Result<()> {
    ensure!(
        !event_id.is_empty() && event_id.len() <= 160,
        "Mã kỳ thi không hợp lệ."
    );
    ensure!(
        (0..=MAX_SAFE - 30 * DAY).contains(&at),
        "Thời gian thưởng không hợp lệ."
    );
    let pages = result["pages"]
        .as_i64()
        .filter(|n| (0..=75).contains(n))
        .context("Số trang mật tịch không hợp lệ.")?;
    let points = result["finish"]
        .as_str()
        .and_then(activity_points)
        .context("Kết quả thi đấu không hợp lệ.")?;
    if pages == 0 {
        return Ok(());
    }
    ensure!(
        character_level(ch) >= 18,
        "Chưa đủ cảnh giới nhận thưởng thi đấu."
    );
    let mut next = ch.clone();
    let receipts = object_at(&mut next, "thiDauRewards")?;
    if receipts.get(event_id).is_some() {
        return Ok(());
    }
    let character_id = next["id"]
        .as_str()
        .filter(|id| !id.is_empty())
        .context("Không tìm thấy mã nhân vật.")?;
    // The public artifact specifies distribution and draw order, not a server
    // seed. A stable event/character seed makes a failed save retry identical.
    let seed: [u8; 32] =
        Sha256::digest(format!("thiDau:{event_id}:{character_id}").as_bytes()).into();
    let mut random = rand::rngs::StdRng::from_seed(seed);
    let mut items = vec![json!({"id":"matTichTrang","qty":pages})];
    for reward in activity_rewards::items_at(
        state,
        "thiDau",
        character_level(&next),
        points,
        None,
        at,
        || random.gen(),
    )? {
        let id = reward["id"]
            .as_str()
            .context("Vật phẩm thưởng không hợp lệ.")?;
        ensure!(
            state.items_catalog.contains_key(id),
            "Không tìm thấy vật phẩm thưởng thi đấu."
        );
        if let Some(existing) = items.iter_mut().find(|item| item["id"] == id) {
            existing["qty"] =
                json!(existing["qty"].as_i64().unwrap() + reward["qty"].as_i64().unwrap_or(0));
        } else {
            items.push(reward);
        }
    }
    ensure!(
        state.items_catalog.contains_key("matTichTrang"),
        "Không tìm thấy trang mật tịch."
    );
    if let Some(title) = title {
        grant_title(state, &mut next, title, at, until)?;
    }
    if next["mail"].is_null() {
        next["mail"] = json!([]);
    }
    let mail = next["mail"]
        .as_array_mut()
        .context("Hòm thư không hợp lệ.")?;
    let receipt = format!("thiDau:{event_id}");
    if !mail.iter().any(|entry| entry["id"] == receipt) {
        mail.push(json!({
            "id":receipt,"from":"Thi Đấu Môn Phái","subject":"Thi Đấu Môn Phái — phần thưởng",
            "body":"Phần thưởng xếp hạng và tham gia kỳ thi đấu môn phái.",
            "at":at,"expires":at + 30 * DAY,"items":items,"claimed":false,"read":false
        }));
    }
    next["thiDauRewards"][event_id] = json!(at);
    *ch = next;
    Ok(())
}

#[cfg(test)]
#[path = "social_tournament_rewards_tests.rs"]
mod tests;
