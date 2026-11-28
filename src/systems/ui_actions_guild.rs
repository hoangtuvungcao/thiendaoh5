//! Public Kho Tông donations destroy an eligible owned item; they are not a
//! recoverable guild bank. tongVan.Rr caps their contribution at twenty/day.
use crate::state::{AppState, PersistentDb};
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};

const SAFE: i64 = 9_007_199_254_740_991;

fn add(value: &mut Value, amount: i64) -> Result<()> {
    let old = value.as_i64().unwrap_or(0);
    ensure!((0..=SAFE).contains(&old), "Giá trị Kho Tông không hợp lệ.");
    let next = old
        .checked_add(amount)
        .filter(|n| (0..=SAFE).contains(n))
        .ok_or_else(|| anyhow!("Giá trị Kho Tông vượt giới hạn."))?;
    *value = json!(next);
    Ok(())
}

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null => false,
        Value::Bool(value) => *value,
        Value::Number(value) => value.as_f64().is_some_and(|value| value != 0.0),
        Value::String(value) => !value.is_empty(),
        _ => true,
    }
}

fn special_jade(id: &str) -> bool {
    id == "macNgoc"
        || id.strip_prefix("macNgoc_").is_some_and(|suffix| {
            !suffix.is_empty()
                && suffix.bytes().all(|byte| byte.is_ascii_digit())
                && suffix.bytes().any(|byte| byte != b'0')
        })
}

pub(super) fn transaction(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    data: &Value,
    now: i64,
) -> Result<Value> {
    let actor = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let guild = actor["guild"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Chưa gia nhập tông môn."))?;
    let gi = db
        .guilds
        .iter()
        .position(|g| g["id"] == guild)
        .ok_or_else(|| anyhow!("Tông môn không tồn tại."))?;
    let mi = db.guilds[gi]["members"]
        .as_array()
        .and_then(|members| members.iter().position(|m| m["aid"].as_u64() == Some(who)))
        .ok_or_else(|| anyhow!("Không phải thành viên tông môn."))?;
    ensure!(
        db.guilds[gi]["exp"].as_i64().unwrap_or(0) >= 900_000,
        "Kho Tông chưa mở."
    );
    let uid = data["uid"]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| anyhow!("Thiếu mã vật phẩm."))?;
    let at = actor["inventory"]
        .as_array()
        .and_then(|items| items.iter().position(|item| item["uid"] == uid))
        .ok_or_else(|| anyhow!("Không sở hữu vật phẩm này."))?;
    let item = actor["inventory"][at].clone();
    let id = item["id"]
        .as_str()
        .ok_or_else(|| anyhow!("Vật phẩm không hợp lệ."))?;
    let def = state
        .items_catalog
        .get(id)
        .ok_or_else(|| anyhow!("Vật phẩm không tồn tại."))?;
    ensure!(
        def["kind"] != "quest"
            && !truthy(&def["event"])
            && !truthy(&def["noTrade"])
            && !truthy(&def["keep"])
            && !special_jade(id)
            && !truthy(&item["locked"])
            && !truthy(&item["bound"])
            && !truthy(&item["plus"])
            && !truthy(&item["star"])
            && !item["sock"]
                .as_array()
                .is_some_and(|s| s.iter().any(truthy)),
        "Vật phẩm khóa, ràng buộc hoặc đã cường hóa không thể góp Kho Tông."
    );
    let price = def["price"]
        .as_f64()
        .filter(|n| n.is_finite() && *n >= 0.0)
        .ok_or_else(|| anyhow!("Vật phẩm không có giá bán hợp lệ."))?;
    let gear = def["kind"] == "gear";
    let quantity = item["qty"]
        .as_i64()
        .filter(|n| *n > 0)
        .ok_or_else(|| anyhow!("Số lượng vật phẩm không hợp lệ."))?;
    let factor = if gear {
        let quality = item["q"].as_u64().unwrap_or(0) as usize;
        state.mechanics_raw["rarities"][quality]["mult"]
            .as_f64()
            .ok_or_else(|| anyhow!("Phẩm chất vật phẩm không hợp lệ."))?
    } else {
        1.0
    };
    let value = (price * 0.25 * factor).floor() * if gear { 1.0 } else { quantity as f64 };
    ensure!(
        value.is_finite() && value >= 0.0 && value <= SAFE as f64,
        "Giá góp Kho Tông vượt giới hạn."
    );
    let today = chrono::DateTime::from_timestamp_millis(now.saturating_add(25_200_000))
        .ok_or_else(|| anyhow!("Đồng hồ không hợp lệ."))?
        .format("%Y-%m-%d")
        .to_string();
    let member = &db.guilds[gi]["members"][mi];
    let cap = member["donateCap"].as_i64().unwrap_or(100_000);
    ensure!(
        (1..=SAFE / 3000).contains(&cap),
        "Hạn mức tông môn không hợp lệ."
    );
    let previous = if member["svStashDay"] == today {
        member["stashed"].as_i64().unwrap_or(0)
    } else {
        0
    };
    ensure!(previous >= 0, "Dữ liệu góp Kho Tông không hợp lệ.");
    let limit = cap * 20 / 100;
    let before = previous.min(limit);
    let after = before.saturating_add(value as i64).min(limit);
    let contribution = after * 100 / cap - before * 100 / cap;
    let experience = after * 3000 / cap - before * 3000 / cap;
    let mut next = db.guilds[gi].clone();
    let member = &mut next["members"][mi];
    member["svStashDay"] = json!(today);
    member["stashed"] = json!(after);
    add(&mut member["contribution"], contribution)?;
    add(&mut member["total"], contribution)?;
    add(&mut next["exp"], experience)?;
    // Keep the existing social_world guild level/cap convention intact.
    let exp = next["exp"].as_i64().unwrap();
    let level = (1 + (exp / 2000 + 1).ilog2() as i64).clamp(1, 10);
    next["level"] = json!(level);
    next["cap"] = json!(20 + level * 5);
    db.guilds[gi] = next;
    db.characters.get_mut(&who).unwrap()["inventory"]
        .as_array_mut()
        .unwrap()
        .remove(at);
    let mut guild = db.guilds[gi].clone();
    guild["me"] = guild["members"][mi].clone();
    guild["me"]["donateCap"] = json!(cap);
    Ok(guild)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn fixture() -> (std::sync::Arc<AppState>, PersistentDb) {
        let mut state = crate::state::test_support::state();
        std::sync::Arc::get_mut(&mut state)
            .unwrap()
            .items_catalog
            .insert(
                "stash-test".into(),
                json!({"id":"stash-test","kind":"material","stack":999,"price":4000}),
            );
        let mut db = PersistentDb::default();
        db.characters.insert(
            1,
            json!({"guild":"g","inventory":[{"uid":"owned","id":"stash-test","qty":25}]}),
        );
        db.guilds.push(json!({"id":"g","exp":900000,"members":[{"aid":1,"contribution":0,"total":0,"donateCap":100000}]}));
        (state, db)
    }

    #[test]
    fn entire_owned_stack_converts_to_capped_contribution_once() {
        let (state, mut db) = fixture();
        let packet = transaction(
            &state,
            &mut db,
            1,
            &json!({"uid":"owned","qty":999,"contribution":999999}),
            100,
        )
        .unwrap();
        assert!(db.characters[&1]["inventory"]
            .as_array()
            .unwrap()
            .is_empty());
        assert_eq!(packet["me"]["contribution"], 20);
        assert_eq!(packet["me"]["total"], 20);
        assert_eq!(packet["me"]["stashed"], 20000);
        assert_eq!(db.guilds[0]["exp"], 900600);
        let before = db.clone();
        assert!(transaction(&state, &mut db, 1, &json!({"uid":"owned"}), 100).is_err());
        assert_eq!(db, before);
    }

    #[test]
    fn eligibility_membership_unlock_and_overflow_fail_without_deleting_item() {
        for (key, value) in [
            ("locked", json!(true)),
            ("bound", json!(true)),
            ("plus", json!(1)),
            ("star", json!(1)),
            ("sock", json!(["gem_kim_1"])),
        ] {
            let (state, mut db) = fixture();
            db.characters.get_mut(&1).unwrap()["inventory"][0][key] = value;
            let before = db.clone();
            assert!(transaction(&state, &mut db, 1, &json!({"uid":"owned"}), 100).is_err());
            assert_eq!(db, before);
        }
        let (state, mut db) = fixture();
        db.guilds[0]["members"][0]["total"] = json!(SAFE);
        let before = db.clone();
        assert!(transaction(&state, &mut db, 1, &json!({"uid":"owned"}), 100).is_err());
        assert_eq!(db, before);
        db.guilds[0]["exp"] = json!(899999);
        assert!(transaction(&state, &mut db, 1, &json!({"uid":"owned"}), 100).is_err());
        db.characters.get_mut(&1).unwrap()["guild"] = json!("other");
        assert!(transaction(&state, &mut db, 1, &json!({"uid":"owned"}), 100).is_err());
    }
}
