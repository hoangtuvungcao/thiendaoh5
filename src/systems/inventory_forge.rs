//! Atomic ordinary smithing with public recipes and documented local generation.
use super::{
    affixes, bag_capacity, consume_fusion_material, insert_owned_item, pay_cost, profession,
};
use crate::state::AppState;
use anyhow::{ensure, Context};
use rand::Rng;
use serde_json::{json, Value};

pub(super) fn validate_npc(state: &AppState, ch: &Value, data: &Value) -> anyhow::Result<()> {
    let map = ch["map"].as_str().context("Không xác định được bản đồ.")?;
    let id = data["npc"]
        .as_str()
        .filter(|s| !s.is_empty())
        .context("Hãy gặp thợ rèn.")?;
    let npc = state
        .maps
        .get(map)
        .and_then(|m| m["npcs"].as_array())
        .and_then(|npcs| npcs.iter().find(|n| n["id"] == id))
        .context("Thợ rèn không có trong bản đồ hiện tại.")?;
    let is_smith = state
        .npcs_catalog
        .get(id)
        .is_some_and(|definition| definition["role"] == "smith");
    ensure!(is_smith, "NPC này không phải thợ rèn.");
    let x = ch["x"].as_f64().context("Vị trí nhân vật không hợp lệ.")?;
    let y = ch["y"].as_f64().context("Vị trí nhân vật không hợp lệ.")?;
    let nx = npc["x"].as_f64().context("Vị trí thợ rèn không hợp lệ.")?;
    let ny = npc["y"].as_f64().context("Vị trí thợ rèn không hợp lệ.")?;
    ensure!(
        [x, y, nx, ny].iter().all(|v| v.is_finite()) && (x - nx).hypot(y - ny) <= 5.,
        "Hãy đến gần thợ rèn."
    );
    Ok(())
}

pub(super) fn craft(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<Vec<Value>> {
    let mut rng = rand::thread_rng();
    craft_with_roll(state, ch, data, &mut || rng.gen::<f64>())
}
pub(super) fn craft_with_roll(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Vec<Value>> {
    craft_at_with_roll(state, ch, data, chrono::Utc::now().timestamp_millis(), rng)
}
pub(super) fn craft_at_with_roll(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    now: i64,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Vec<Value>> {
    let slot = data["slot"].as_str().context("Ô luyện khí không hợp lệ.")?;
    ensure!(
        ["weapon", "robe", "belt", "boots", "pendant", "wrist", "ring"].contains(&slot),
        "Ô luyện khí không hợp lệ."
    );
    let tier = data["tier"]
        .as_i64()
        .filter(|t| (1..=23).contains(t))
        .context("Bậc luyện khí không hợp lệ.")?;
    let sect = ch["sect"]
        .as_str()
        .filter(|s| !s.is_empty())
        .context("Hãy gia nhập môn phái trước khi luyện khí.")?;
    ensure!(
        state.items_catalog.contains_key(&format!("wp_{sect}_1")),
        "Môn phái không hợp lệ."
    );
    let id = if slot == "weapon" {
        format!("wp_{sect}_{tier}")
    } else {
        format!("{slot}_{tier}")
    };
    let row = affixes::recipe(state, &id)?;
    let realm = ch["realm"].as_i64().unwrap_or(0).max(0);
    let level = realm
        .checked_mul(9)
        .and_then(|v| v.checked_add(ch["layer"].as_i64().unwrap_or(1).clamp(1, 9) - 1))
        .context("Cấp nhân vật không hợp lệ.")?;
    let unlock = match slot {
        "weapon" => 0,
        "robe" => 1,
        "boots" => 2,
        "belt" => 3,
        "pendant" => 4,
        "wrist" => 5,
        "ring" => 7,
        _ => i64::MAX,
    };
    let legacy = ch["legacyGearSlots"]
        .as_array()
        .is_some_and(|a| a.iter().any(|v| v == slot));
    ensure!(
        level >= 1
            && (level >= unlock || legacy)
            && level >= row["reqLevel"].as_i64().unwrap_or(i64::MAX),
        "Chưa đủ cấp để luyện trang bị này."
    );
    let mastery = match ch.get("smithCrafted") {
        None | Some(Value::Null) => 0,
        Some(v) => v
            .as_i64()
            .filter(|v| *v >= 0)
            .context("Dữ liệu tay nghề không hợp lệ.")?,
    };
    let n = data["n"]
        .as_i64()
        .filter(|n| *n == 1 || *n == 3)
        .context("Mỗi lần chỉ luyện một hoặc ba món.")?;
    ensure!(
        n == 1 || mastery >= 10,
        "Cần luyện 10 món để mở luyện ba món."
    );
    let focus = match data.get("key") {
        None => None,
        Some(v) => Some(
            v.as_str()
                .filter(|s| !s.is_empty())
                .context("Dòng định hướng không hợp lệ.")?,
        ),
    };
    if let Some(key) = focus {
        ensure!(mastery >= 30, "Cần luyện 30 món để mở định dòng.");
        ensure!(
            affixes::keys(row)?.iter().any(|(k, _)| k == key),
            "Trang bị không có dòng định hướng này."
        );
    }
    let order = profession::prepare(state, ch, data, true, true, now)?;
    if order.is_some() {
        let bound_ember = ch["inventory"]
            .as_array()
            .into_iter()
            .flatten()
            .filter(|item| {
                item["id"] == "hoaTuy"
                    && item["bound"] == true
                    && !item["locked"].as_bool().unwrap_or(false)
            })
            .try_fold(0_i64, |sum, item| {
                sum.checked_add(item["qty"].as_i64().unwrap_or(0).max(0))
            })
            .context("Số lượng Hỏa Tủy quá lớn.")?;
        ensure!(bound_ember >= 1, "Đơn thi cần một Hỏa Tủy liên kết.");
    }
    let next_mastery = mastery.checked_add(n).context("Tay nghề quá lớn.")?;
    ensure!(
        next_mastery <= 9_007_199_254_740_991_i64,
        "Tay nghề vượt giới hạn an toàn."
    );
    let fee = row["fee"]
        .as_i64()
        .filter(|v| *v > 0)
        .and_then(|v| v.checked_mul(n))
        .context("Phí luyện khí không hợp lệ.")?;
    let essence = row["essence"]
        .as_i64()
        .filter(|v| *v > 0)
        .and_then(|v| v.checked_mul(n))
        .context("Nguyên liệu luyện khí không hợp lệ.")?;
    let mut next = ch.clone();
    pay_cost(&mut next, fee, &[])?;
    consume_fusion_material(&mut next, "taiTaoTinh", essence)?;
    if focus.is_some() || order.is_some() {
        consume_fusion_material(&mut next, "hoaTuy", n)?;
    }
    let occupied = next["inventory"]
        .as_array()
        .context("Túi đồ không hợp lệ.")?
        .len();
    ensure!(
        occupied
            .checked_add(n as usize)
            .is_some_and(|len| len <= bag_capacity(state, &next)),
        "Túi đồ không đủ chỗ."
    );
    let mut made = Vec::new();
    for _ in 0..n {
        let item = affixes::generate(row, focus, rng)?;
        let index = next["inventory"].as_array().unwrap().len();
        insert_owned_item(state, &mut next, item).map_err(anyhow::Error::msg)?;
        made.push(next["inventory"][index].clone());
    }
    next["smithCrafted"] = json!(next_mastery);
    if let Some(order) = order {
        order.commit(&mut next);
    }
    for _ in 0..n {
        crate::ws::record_quest_event(state, &mut next, "craft");
    }
    *ch = next;
    Ok(made)
}

#[cfg(test)]
mod tests {
    use super::*;
    fn character() -> Value {
        json!({"realm":12,"layer":1,"sect":"thaiHu","equipment":{},"smithCrafted":30,
        "linhThach":1000000000000_i64,"inventory":[
        {"id":"taiTaoTinh","uid":"essence","qty":10000,"bound":false},
        {"id":"hoaTuy","uid":"ember","qty":100,"bound":true}]})
    }
    fn request() -> Value {
        json!({"slot":"weapon","tier":3,"n":1})
    }
    #[test]
    fn craft_charges_public_recipe_and_returns_owned_bound_real_affixes_ignoring_overrides() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        let row = affixes::recipe(&state, "wp_thaiHu_3").unwrap();
        let catalog = state.items_catalog.clone();
        let before = ch.clone();
        let key = affixes::keys(row).unwrap()[0].0.clone();
        let mut req = request();
        req["key"] = json!(key);
        req["n"] = json!(3);
        req["fee"] = json!(0);
        req["seed"] = json!(0);
        req["q"] = json!(5);
        req["weights"] = json!([0, 0, 0, 100]);
        req["id"] = json!("robe_23");
        req["made"] = json!([{"id":"robe_23"}]);
        let made = craft_with_roll(&state, &mut ch, &req, &mut || 0.5).unwrap();
        assert_eq!(made.len(), 3);
        assert_eq!(ch["smithCrafted"], 33);
        assert_eq!(
            ch["linhThach"].as_i64().unwrap(),
            before["linhThach"].as_i64().unwrap() - 3 * row["fee"].as_i64().unwrap()
        );
        assert_eq!(
            ch["inventory"][0]["qty"].as_i64().unwrap(),
            10000 - 3 * row["essence"].as_i64().unwrap()
        );
        assert_eq!(ch["inventory"][1]["qty"], 97);
        let mut uids = std::collections::HashSet::new();
        for item in made {
            assert_eq!(item["id"], "wp_thaiHu_3");
            assert_eq!(item["q"], 2);
            assert_eq!(item["bound"], true);
            assert_eq!(item["aff"][0][0], key);
            assert!(!item["aff"].as_array().unwrap().is_empty());
            assert!(uids.insert(item["uid"].as_str().unwrap().to_owned()));
            assert!(ch["inventory"].as_array().unwrap().contains(&item));
        }
        assert_eq!(
            state.items_catalog, catalog,
            "Crafting cannot rewrite raw catalog definitions"
        );
    }
    #[test]
    fn gates_and_insufficient_or_locked_costs_fail_before_rng_without_mutation() {
        let state = crate::state::test_support::state();
        for (case, mut ch, mut data) in [
            (
                "batch",
                character(),
                json!({"slot":"weapon","tier":3,"n":3}),
            ),
            ("focus", character(), request()),
            ("fee", character(), request()),
            ("locked", character(), request()),
            ("level", character(), request()),
            (
                "slot",
                character(),
                json!({"slot":"artifact","tier":3,"n":1}),
            ),
            (
                "count",
                character(),
                json!({"slot":"weapon","tier":3,"n":2}),
            ),
            (
                "float",
                character(),
                json!({"slot":"weapon","tier":3.0,"n":1}),
            ),
            (
                "order",
                character(),
                json!({"slot":"weapon","tier":3,"n":1,"order":{}}),
            ),
            ("overflow", character(), request()),
        ] {
            match case {
                "batch" => ch["smithCrafted"] = json!(9),
                "focus" => {
                    ch["smithCrafted"] = json!(29);
                    data["key"] = json!(
                        affixes::keys(affixes::recipe(&state, "wp_thaiHu_3").unwrap()).unwrap()[0]
                            .0
                    );
                }
                "fee" => {
                    ch["linhThach"] = json!(
                        affixes::recipe(&state, "wp_thaiHu_3").unwrap()["fee"]
                            .as_i64()
                            .unwrap()
                            - 1
                    )
                }
                "locked" => ch["inventory"][0]["locked"] = json!(true),
                "level" => {
                    ch["realm"] = json!(0);
                    ch["layer"] = json!(1);
                }
                "overflow" => ch["realm"] = json!(i64::MAX),
                _ => {}
            }
            let before = ch.clone();
            let mut calls = 0;
            assert!(
                craft_with_roll(&state, &mut ch, &data, &mut || {
                    calls += 1;
                    0.5
                })
                .is_err(),
                "{case}"
            );
            assert_eq!(calls, 0, "{case}");
            assert_eq!(ch, before, "{case}");
        }
    }
    #[test]
    fn exact_ten_and_thirty_mastery_boundaries_allow_batch_and_focus() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["smithCrafted"] = json!(10);
        let made = craft_with_roll(
            &state,
            &mut ch,
            &json!({"slot":"weapon","tier":3,"n":3}),
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(made.len(), 3);
        assert_eq!(ch["smithCrafted"], 13);
        ch["smithCrafted"] = json!(30);
        let key = affixes::keys(affixes::recipe(&state, "wp_thaiHu_3").unwrap()).unwrap()[0]
            .0
            .clone();
        let made = craft_with_roll(
            &state,
            &mut ch,
            &json!({"slot":"weapon","tier":3,"n":1,"key":key}),
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(made[0]["aff"][0][0], key);
    }
    #[test]
    fn capacity_and_mid_batch_bad_rng_restore_every_resource_and_output() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        for i in 0..62 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"hoiKhiDan","uid":format!("fill-{i}"),"qty":99}));
        }
        let before = ch.clone();
        let mut calls = 0;
        assert!(craft_with_roll(&state, &mut ch, &request(), &mut || {
            calls += 1;
            0.5
        })
        .is_err());
        assert_eq!(calls, 0);
        assert_eq!(ch, before);
        let mut ch = character();
        let before = ch.clone();
        let mut calls = 0;
        assert!(craft_with_roll(
            &state,
            &mut ch,
            &json!({"slot":"weapon","tier":3,"n":3}),
            &mut || {
                calls += 1;
                if calls > 6 {
                    f64::NAN
                } else {
                    0.5
                }
            }
        )
        .is_err());
        assert_eq!(ch, before);
        assert!(calls > 6);
    }
    #[test]
    fn consumed_material_slot_fits_output_and_high_quality_auto_locks() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["inventory"][0]["qty"] =
            affixes::recipe(&state, "wp_thaiHu_3").unwrap()["essence"].clone();
        for i in 0..62 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"id":"hoiKhiDan","uid":format!("fill-{i}"),"qty":99}));
        }
        let made = craft_with_roll(&state, &mut ch, &request(), &mut || 0.999).unwrap();
        assert_eq!(ch["inventory"].as_array().unwrap().len(), 64);
        assert_eq!(made[0]["q"], 4);
        assert_eq!(made[0]["locked"], true);
    }
}
