//! Divine pet research follows the shipped maps.js / core/petDivine.js tables.
//! Client `at` fields are compare-and-set snapshots, never amounts to award.
use crate::state::AppState;
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};

const SKILLS: [&str; 4] = ["lietDiem", "hanBang", "hoChu", "hapHuyet"];
const GOD_BOOKS: [i64; 5] = [1, 1, 1, 2, 3];
const BASE_BOOKS: [i64; 5] = [1, 2, 3, 4, 5];

fn count(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|s| s["id"] == id)
        .fold(0_i64, |sum, s| {
            sum.saturating_add(s["qty"].as_i64().unwrap_or(0).max(0))
        })
}

fn rank(ch: &Value, skill: &str) -> i64 {
    ch["pets"]["divine"][skill]
        .as_i64()
        .filter(|n| (1..=5).contains(n))
        .unwrap_or(0)
}

fn skill(data: &Value) -> Result<&str> {
    data["skill"]
        .as_str()
        .filter(|id| SKILLS.contains(id))
        .ok_or_else(|| anyhow!("Thần thú thư không hợp lệ."))
}

fn study(ch: &mut Value, data: &Value) -> Result<()> {
    let id = skill(data)?;
    let before = rank(ch, id);
    ensure!(
        data["at"].as_i64() == Some(before),
        "Bậc nghiên cứu đã thay đổi, hãy thử lại."
    );
    ensure!(before < 5, "Thần thú thư đã đạt tối đa bậc.");
    let god = format!("thanThuThu_{id}");
    let base = format!("thuThu_{id}");
    crate::systems::inventory_smith::pay_cost(
        ch,
        0,
        &[
            (&god, GOD_BOOKS[before as usize]),
            (&base, BASE_BOOKS[before as usize]),
        ],
    )?;
    if !ch["pets"].is_object() {
        ch["pets"] = json!({"list":[]});
    }
    if !ch["pets"]["divine"].is_object() {
        ch["pets"]["divine"] = json!({});
    }
    ch["pets"]["divine"][id] = json!(before + 1);
    Ok(())
}

fn equip(ch: &mut Value, data: &Value) -> Result<()> {
    let uid = data["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty())
        .ok_or_else(|| anyhow!("Thiếu mã linh thú."))?;
    let at = ch["pets"]["list"]
        .as_array()
        .and_then(|pets| pets.iter().position(|pet| pet["uid"] == uid))
        .ok_or_else(|| anyhow!("Không sở hữu linh thú này."))?;
    if data.get("skill").is_none() || data["skill"].is_null() {
        ch["pets"]["list"][at]
            .as_object_mut()
            .ok_or_else(|| anyhow!("Dữ liệu linh thú không hợp lệ."))?
            .remove("divineOn");
        return Ok(());
    }
    let id = skill(data)?;
    let pet = &ch["pets"]["list"][at];
    ensure!(rank(ch, id) > 0, "Chưa nghiên cứu thần thú thư này.");
    ensure!(pet["evo"] == true, "Linh thú cần Hóa Hình trước.");
    ensure!(
        pet["skills"]
            .as_array()
            .is_some_and(|skills| skills.iter().any(|s| s == id))
            && pet["skillLv"][id].as_i64().unwrap_or(1) >= 3,
        "Linh thú cần học thú thư tương ứng đến bậc 3."
    );
    ch["pets"]["list"][at]["divineOn"] = json!(id);
    Ok(())
}

pub(super) fn transaction(state: &AppState, ch: &mut Value, cmd: &str, data: &Value) -> Result<()> {
    let mut next = ch.clone();
    match cmd {
        "petGodStudy" => study(&mut next, data)?,
        "petGodEquip" => equip(&mut next, data)?,
        "petGodCraft" => {
            let id = skill(data)?;
            ensure!(rank(&next, id) < 5, "Thần thú thư đã đạt tối đa bậc.");
            ensure!(
                data["at"].as_i64() == Some(count(&next, "thanThuTanTrang")),
                "Số tàn trang đã thay đổi, hãy thử lại."
            );
            crate::systems::inventory_smith::pay_cost(&mut next, 0, &[("thanThuTanTrang", 100)])?;
            crate::systems::inventory_smith::insert_owned_item(
                state,
                &mut next,
                json!({"id":format!("thanThuThu_{id}"),"qty":1}),
            )
            .map_err(anyhow::Error::msg)?;
        }
        _ => anyhow::bail!("Lệnh thần thú không hợp lệ."),
    }
    *ch = next;
    Ok(())
}

/// The active skill is valid only while the owned, evolved pet follows its
/// owner and still knows the corresponding level-three base skill.
pub(super) fn active(ch: &Value) -> Option<(&str, usize)> {
    let uid = ch["pets"]["out"].as_str()?;
    let pet = ch["pets"]["list"]
        .as_array()?
        .iter()
        .find(|pet| pet["uid"] == uid)?;
    let id = pet["divineOn"].as_str()?;
    let level = rank(ch, id);
    (SKILLS.contains(&id)
        && level > 0
        && pet["evo"] == true
        && pet["skills"]
            .as_array()
            .is_some_and(|skills| skills.iter().any(|s| s == id))
        && pet["skillLv"][id].as_i64().unwrap_or(1) >= 3)
        .then_some((id, level as usize - 1))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn fixture() -> Value {
        json!({"linhThach":0,"inventory":[
            {"id":"thanThuThu_lietDiem","qty":10},
            {"id":"thuThu_lietDiem","qty":20}],
            "pets":{"list":[{"uid":"pet","evo":true,"skills":["lietDiem"],
                "skillLv":{"lietDiem":3}}],"out":"pet"}})
    }

    #[test]
    fn study_uses_public_costs_and_compare_and_set() {
        let mut ch = fixture();
        for before in 0..5 {
            study(&mut ch, &json!({"skill":"lietDiem","at":before})).unwrap();
            assert_eq!(rank(&ch, "lietDiem"), before + 1);
            let snapshot = ch.clone();
            assert!(study(&mut ch, &json!({"skill":"lietDiem","at":before})).is_err());
            assert_eq!(ch, snapshot);
        }
        assert_eq!(count(&ch, "thanThuThu_lietDiem"), 2);
        assert_eq!(count(&ch, "thuThu_lietDiem"), 5);
    }

    #[test]
    fn equip_requires_research_evolution_and_base_mastery() {
        let mut ch = fixture();
        let request = json!({"uid":"pet","skill":"lietDiem"});
        assert!(equip(&mut ch, &request).is_err());
        study(&mut ch, &json!({"skill":"lietDiem","at":0})).unwrap();
        ch["pets"]["list"][0]["skillLv"]["lietDiem"] = json!(2);
        assert!(equip(&mut ch, &request).is_err());
        ch["pets"]["list"][0]["skillLv"]["lietDiem"] = json!(3);
        equip(&mut ch, &request).unwrap();
        assert_eq!(active(&ch), Some(("lietDiem", 0)));
        ch["pets"]["out"] = Value::Null;
        assert!(active(&ch).is_none());
        equip(&mut ch, &json!({"uid":"pet"})).unwrap();
        assert!(ch["pets"]["list"][0]["divineOn"].is_null());
    }
}
