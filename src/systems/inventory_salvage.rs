//! Public salvage arithmetic with explicit local rules for the unpublished
//! reward binding, daily bonus journal and random-gem pool. See the companion
//! SALVAGE_LOCAL_RULES_2026-11-27.md; this is not a claim about the public backend.

use super::{character_level, insert_owned_item};
use crate::state::AppState;
use anyhow::{bail, ensure, Context};
use rand::Rng;
use serde_json::{json, Value};
use std::collections::{BTreeMap, HashSet};

const TIER_LEVELS: [i64; 23] = [
    0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88, 92, 97,
];
const REFINE_RATES: [f64; 10] = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.33, 0.27, 0.22, 0.18];
// Local design: the public preview says "a random gem" without identifying its
// element/grade pool. Uniform basic-element grade-one gems avoid inventing rare
// or high-grade rewards. This pool is intentionally explicit and testable.
const LOCAL_RANDOM_GEMS: [&str; 5] = [
    "gem_kim_1",
    "gem_moc_1",
    "gem_thuy_1",
    "gem_hoa_1",
    "gem_tho_1",
];
const ADVANCED: [(&str, f64); 2] = [("thienDaoTinh", 0.04), ("canKhonTinh", 0.015)];
type Rewards = BTreeMap<(String, bool), i64>;

pub(super) fn handles(msg: &str) -> bool {
    matches!(msg, "salvage" | "boxSalvage")
}

pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
) -> anyhow::Result<()> {
    let mut rng = rand::thread_rng();
    action_with_roll(
        state,
        ch,
        msg,
        data,
        chrono::Utc::now().timestamp_millis(),
        &mut || rng.gen::<f64>(),
    )
}

fn day_key(now: i64) -> anyhow::Result<String> {
    let time = chrono::DateTime::<chrono::Utc>::from_timestamp_millis(now)
        .context("Thời gian phân giải không hợp lệ.")?;
    Ok((time + chrono::Duration::hours(7))
        .format("%Y-%m-%d")
        .to_string())
}

fn bounded(value: &Value, key: &str, default: i64, min: i64, max: i64) -> anyhow::Result<i64> {
    let n = match value.get(key) {
        Some(v) => v.as_i64().context("Dữ liệu vật phẩm không hợp lệ.")?,
        None => default,
    };
    ensure!((min..=max).contains(&n), "Dữ liệu vật phẩm không hợp lệ.");
    Ok(n)
}

fn roll(rng: &mut impl FnMut() -> f64) -> anyhow::Result<f64> {
    let n = rng();
    ensure!(
        n.is_finite() && (0.0..1.0).contains(&n),
        "Kết quả ngẫu nhiên không hợp lệ."
    );
    Ok(n)
}

fn reward(rewards: &mut Rewards, id: &str, n: i64, bound: bool) -> anyhow::Result<()> {
    ensure!(n >= 0, "Phần thưởng không hợp lệ.");
    if n > 0 {
        let entry = rewards.entry((id.to_owned(), bound)).or_default();
        *entry = entry
            .checked_add(n)
            .context("Số lượng phần thưởng quá lớn.")?;
    }
    Ok(())
}

fn grant(state: &AppState, ch: &mut Value, rewards: Rewards) -> anyhow::Result<()> {
    for ((id, bound), qty) in rewards {
        insert_owned_item(state, ch, json!({"id":id,"qty":qty,"bound":bound}))
            .map_err(anyhow::Error::msg)?;
    }
    Ok(())
}

fn action_with_roll(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<()> {
    // All removals, day cursors and random outputs are staged together. Capacity
    // failure (including an unlucky new gem stack) cannot consume the source.
    let mut next = ch.clone();
    match msg {
        "salvage" => salvage(state, &mut next, data, &day_key(now)?, rng)?,
        "boxSalvage" => boxes(state, &mut next, data)?,
        _ => bail!("Lệnh phân giải không hợp lệ."),
    }
    *ch = next;
    Ok(())
}

fn boxes(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    ensure!(character_level(ch) >= 54, "Mệnh Luân mở từ cấp 54.");
    let id = data["id"].as_str().context("Hạp không hợp lệ.")?;
    let (phach, tinh) = match id {
        "hopThienKhi" => (4_i64, 0_i64),
        "hopBoTrang" => (8, 0),
        "hopTienKhi" | "hopTienBinh" => (10, 1),
        "hopThanKhi" => (15, 3),
        _ => bail!("Hạp không thể phân giải."),
    };
    let n = data["n"]
        .as_i64()
        .filter(|n| *n > 0)
        .context("Số lượng không hợp lệ.")?;
    let inv = ch["inventory"]
        .as_array_mut()
        .context("Túi đồ không hợp lệ.")?;
    let available = inv
        .iter()
        .filter(|it| it["id"] == id && it["locked"] != true)
        .try_fold(0_i64, |sum, it| {
            let qty = bounded(it, "qty", 1, 1, i64::MAX)?;
            sum.checked_add(qty).context("Số lượng quá lớn.")
        })?;
    ensure!(available >= n, "Không đủ hạp chưa khóa.");
    let mut left = n;
    let mut taken_by_binding = [0_i64; 2];
    // Local binding policy: pay linked stacks first, scanning from the end like
    // the public generic material helper. Each output keeps its source binding.
    for bound in [true, false] {
        for it in inv.iter_mut().rev().filter(|it| {
            it["id"] == id
                && it["locked"] != true
                && it["bound"].as_bool().unwrap_or(false) == bound
        }) {
            let qty = it["qty"].as_i64().unwrap_or(1);
            let take = left.min(qty);
            it["qty"] = json!(qty - take);
            taken_by_binding[usize::from(bound)] = taken_by_binding[usize::from(bound)]
                .checked_add(take)
                .context("Số lượng quá lớn.")?;
            left -= take;
            if left == 0 {
                break;
            }
        }
        if left == 0 {
            break;
        }
    }
    inv.retain(|it| it["id"] != id || it["qty"].as_i64() != Some(0));
    let mut rewards = Rewards::new();
    for bound in [false, true] {
        let used = taken_by_binding[usize::from(bound)];
        reward(
            &mut rewards,
            "luanPhach",
            used.checked_mul(phach).context("Số lượng quá lớn.")?,
            bound,
        )?;
        reward(
            &mut rewards,
            "menhTinh",
            used.checked_mul(tinh).context("Số lượng quá lớn.")?,
            bound,
        )?;
    }
    grant(state, ch, rewards)
}

struct Gear {
    index: usize,
    tier: i64,
    q: i64,
    plus: i64,
    star: i64,
    tg: i64,
    unique: bool,
    bound: bool,
    gems: Vec<String>,
}

fn salvage(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    day: &str,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<()> {
    let uids = data["uids"]
        .as_array()
        .filter(|a| !a.is_empty() && a.len() <= 200)
        .context("Chọn từ 1 đến 200 trang bị.")?;
    let inv = ch["inventory"].as_array().context("Túi đồ không hợp lệ.")?;
    let mut seen = HashSet::new();
    let mut gear = Vec::new();
    for uid in uids {
        let uid = uid
            .as_str()
            .filter(|s| !s.is_empty() && s.len() <= 128)
            .context("UID không hợp lệ.")?;
        ensure!(seen.insert(uid), "UID bị lặp lại.");
        let owned: Vec<_> = inv
            .iter()
            .enumerate()
            .filter(|(_, it)| it["uid"] == uid)
            .collect();
        ensure!(owned.len() == 1, "Không sở hữu duy nhất trang bị này.");
        ensure!(
            !ch["equipment"]
                .as_object()
                .is_some_and(|eq| eq.values().any(|it| it["uid"] == uid)),
            "Không thể phân giải trang bị đang mặc."
        );
        let (index, it) = owned[0];
        ensure!(it["locked"] != true, "Trang bị đang khóa.");
        ensure!(
            ch["rfPend"]["uid"].as_str() != Some(uid),
            "Hãy chọn giữ hoặc lấy kết quả tái tạo trước."
        );
        let id = it["id"].as_str().context("Trang bị không hợp lệ.")?;
        let def = state
            .items_catalog
            .get(id)
            .context("Trang bị không tồn tại.")?;
        ensure!(
            def["kind"] == "gear"
                && def["slot"] != "jade"
                && !id.starts_with("macNgoc")
                && it["shop"] != true
                && def["shop"] != true,
            "Trang bị không thể phân giải."
        );
        ensure!(bounded(it, "qty", 1, 1, 1)? == 1, "Trang bị không hợp lệ.");
        let mut gems = Vec::new();
        if let Some(sockets) = it.get("sock") {
            let sockets = sockets
                .as_array()
                .filter(|a| a.len() <= 16)
                .context("Khảm ngọc không hợp lệ.")?;
            for gem in sockets {
                let gem = gem.as_str().context("Khảm ngọc không hợp lệ.")?;
                if gem.is_empty() {
                    continue;
                }
                ensure!(
                    state
                        .items_catalog
                        .get(gem)
                        .is_some_and(|d| d["gem"].is_object()),
                    "Ngọc khảm không tồn tại."
                );
                gems.push(gem.to_owned());
            }
        }
        gear.push(Gear {
            index,
            tier: bounded(def, "tier", 1, 1, 23)?,
            q: bounded(it, "q", 0, 0, 5)?,
            plus: bounded(it, "plus", 0, 0, 15)?,
            star: bounded(it, "star", 0, 0, 20)?,
            tg: bounded(it, "tg", 0, 0, 5)?,
            unique: def["unique"] == true,
            bound: it["bound"].as_bool().unwrap_or(false),
            gems,
        });
    }
    let level = character_level(ch);
    let cap = 25 * TIER_LEVELS.iter().filter(|&&n| level >= n).count().max(1) as i64;
    let mut essence_used = if ch["salvDay"]["day"] == day {
        bounded(&ch["salvDay"], "n", 0, 0, i64::MAX)?
    } else {
        0
    };
    // Local per-output daily journal: public Cl exposes a quota of 10 per type
    // but not its backend save schema. It is independent of essence's salvDay.
    let mut bonus = if ch["salvageBonusDay"]["day"] == day {
        ch["salvageBonusDay"].clone()
    } else {
        json!({"day":day,"n":{}})
    };
    if !bonus["n"].is_object() {
        bonus["n"] = json!({});
    }
    for (id, _) in ADVANCED {
        bounded(&bonus["n"], id, 0, 0, 10)?;
    }
    let mut rewards = Rewards::new();
    for it in &gear {
        let essence = ((1 + it.q) as f64 * (1.0 + it.tier as f64 * 0.5)).round() as i64;
        let awarded = essence.min(cap.saturating_sub(essence_used).max(0));
        essence_used = essence_used
            .checked_add(awarded)
            .context("Hạn mức quá lớn.")?;
        reward(&mut rewards, "taiTaoTinh", awarded, it.bound)?;
        reward(
            &mut rewards,
            "cuongHoaThach",
            it.plus / 3 + (it.q - 2).max(0),
            it.bound,
        )?;
        let refine: f64 = REFINE_RATES
            .iter()
            .take(it.star.min(10) as usize)
            .enumerate()
            .map(|(i, rate)| (i + 1) as f64 / rate)
            .sum();
        reward(
            &mut rewards,
            "honNguyenThach",
            (refine / 2.0).floor() as i64,
            it.bound,
        )?;
        let upper = (it.star - 10).max(0);
        reward(
            &mut rewards,
            "thanHoaTinh",
            if upper > 0 {
                (40 * upper * (upper + 1) / 110).max(1)
            } else {
                0
            },
            true,
        )?;
        if it.unique {
            reward(
                &mut rewards,
                "thanKhiTinh",
                1 + it.tier / 6 + it.tg * (it.tg + 1) / 2,
                it.bound,
            )?;
        }
        for gem in &it.gems {
            reward(&mut rewards, gem, 1, it.bound)?;
        }
        if level >= TIER_LEVELS[9] && it.tier >= 10 && it.q == 5 && !it.unique {
            for (id, chance) in ADVANCED {
                let used = bonus["n"][id].as_i64().unwrap_or(0);
                if used < 10 && roll(rng)? < chance * 0.8_f64.powi((23 - it.tier) as i32) {
                    reward(&mut rewards, id, 1, it.bound)?;
                    bonus["n"][id] = json!(used + 1);
                }
            }
        }
        if roll(rng)? < (0.006 * (it.q + 1) as f64).min(0.06) {
            let gem =
                LOCAL_RANDOM_GEMS[(roll(rng)? * LOCAL_RANDOM_GEMS.len() as f64).floor() as usize];
            reward(&mut rewards, gem, 1, it.bound)?;
        }
    }
    let mut indices: Vec<_> = gear.iter().map(|g| g.index).collect();
    indices.sort_unstable_by(|a, b| b.cmp(a));
    let inventory = ch["inventory"].as_array_mut().unwrap();
    for index in indices {
        inventory.remove(index);
    }
    ch["salvDay"] = json!({"day":day,"n":essence_used});
    ch["salvageBonusDay"] = bonus;
    grant(state, ch, rewards)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn now() -> i64 {
        chrono::NaiveDate::from_ymd_opt(2026, 11, 27)
            .unwrap()
            .and_hms_opt(0, 0, 0)
            .unwrap()
            .and_utc()
            .timestamp_millis()
    }
    fn character(items: Vec<Value>) -> Value {
        json!({"realm":6,"layer":1,"inventory":items,"equipment":{},"linhThach":123})
    }
    fn count(ch: &Value, id: &str, bound: bool) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|it| it["id"] == id && it["bound"].as_bool().unwrap_or(false) == bound)
            .map(|it| it["qty"].as_i64().unwrap_or(1))
            .sum()
    }
    fn run(state: &AppState, ch: &mut Value, msg: &str, data: Value) -> anyhow::Result<()> {
        action_with_roll(state, ch, msg, &data, now(), &mut || 0.999)
    }

    #[test]
    fn salvage_public_base_refine_unique_and_socket_rewards_preserve_binding() {
        let state = crate::state::test_support::state();
        let unique = state
            .items_catalog
            .values()
            .find(|d| d["unique"] == true && d["slot"] != "jade")
            .unwrap();
        let mut ch = character(vec![
            json!({"uid":"plain","id":"robe_10","qty":1,"q":4,"plus":9,"star":12,
            "bound":true,"sock":["gem_kim_2","","gem_moc_1"]}),
            json!({"uid":"unique","id":unique["id"],"qty":1,"q":0,"tg":3}),
        ]);
        run(
            &state,
            &mut ch,
            "salvage",
            json!({"uids":["plain","unique"]}),
        )
        .unwrap();
        assert_eq!(count(&ch, "taiTaoTinh", true), 30);
        assert_eq!(count(&ch, "cuongHoaThach", true), 5);
        let refine: f64 = REFINE_RATES
            .iter()
            .enumerate()
            .map(|(i, p)| (i + 1) as f64 / p)
            .sum();
        assert_eq!(
            count(&ch, "honNguyenThach", true),
            (refine / 2.).floor() as i64
        );
        assert_eq!(count(&ch, "thanHoaTinh", true), 2);
        assert_eq!(count(&ch, "gem_kim_2", true), 1);
        assert_eq!(count(&ch, "gem_moc_1", true), 1);
        assert_eq!(
            count(&ch, "thanKhiTinh", false),
            1 + unique["tier"].as_i64().unwrap() / 6 + 6
        );
        assert_eq!(ch["linhThach"], 123);
    }

    #[test]
    fn salvage_advanced_rates_and_daily_quotas_are_authoritative() {
        let state = crate::state::test_support::state();
        let mut ch = character(
            (0..12)
                .map(|i| json!({"uid":format!("g{i}"),"id":"robe_23","qty":1,"q":5}))
                .collect(),
        );
        let ids: Vec<_> = (0..12).map(|i| json!(format!("g{i}"))).collect();
        action_with_roll(
            &state,
            &mut ch,
            "salvage",
            &json!({"uids":ids}),
            now(),
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(count(&ch, "thienDaoTinh", false), 10);
        assert_eq!(count(&ch, "canKhonTinh", false), 10);
        assert_eq!(count(&ch, "gem_kim_1", false), 12);
        assert_eq!(ch["salvageBonusDay"]["n"]["thienDaoTinh"], 10);
        ch["inventory"]
            .as_array_mut()
            .unwrap()
            .push(json!({"uid":"next-day","id":"robe_23","q":5}));
        action_with_roll(
            &state,
            &mut ch,
            "salvage",
            &json!({"uids":["next-day"]}),
            now() + 86_400_000,
            &mut || 0.,
        )
        .unwrap();
        assert_eq!(count(&ch, "thienDaoTinh", false), 11);
        assert_eq!(ch["salvageBonusDay"]["n"]["thienDaoTinh"], 1);
    }

    #[test]
    fn salvage_essence_cap_resets_and_does_not_cap_other_outputs() {
        let state = crate::state::test_support::state();
        let mut ch = character(vec![json!({"uid":"first","id":"robe_1","q":5,"plus":15})]);
        ch["realm"] = json!(0);
        ch["layer"] = json!(1);
        ch["salvDay"] = json!({"day":"2026-11-27","n":24});
        run(&state, &mut ch, "salvage", json!({"uids":["first"]})).unwrap();
        assert_eq!(count(&ch, "taiTaoTinh", false), 1);
        assert_eq!(count(&ch, "cuongHoaThach", false), 8);
        ch["inventory"]
            .as_array_mut()
            .unwrap()
            .push(json!({"uid":"second","id":"robe_1","q":0}));
        action_with_roll(
            &state,
            &mut ch,
            "salvage",
            &json!({"uids":["second"]}),
            now() + 86_400_000,
            &mut || 0.999,
        )
        .unwrap();
        assert_eq!(count(&ch, "taiTaoTinh", false), 3);
        assert_eq!(ch["salvDay"]["n"], 2);
    }

    #[test]
    fn salvage_validates_all_uids_and_gear_before_removal_or_rng() {
        let state = crate::state::test_support::state();
        let base = character(vec![json!({"uid":"owned","id":"robe_1","qty":1})]);
        for data in [
            json!({"uids":[]}),
            json!({"uids":["owned","owned"]}),
            json!({"uids":["owned","missing"]}),
            json!({"uids":[4]}),
        ] {
            let mut ch = base.clone();
            let mut called = false;
            assert!(
                action_with_roll(&state, &mut ch, "salvage", &data, now(), &mut || {
                    called = true;
                    0.
                })
                .is_err()
            );
            assert_eq!(ch, base);
            assert!(!called);
        }
        for patch in [
            json!({"locked":true}),
            json!({"shop":true}),
            json!({"q":6}),
            json!({"q":-1}),
            json!({"qty":2}),
            json!({"star":21}),
            json!({"plus":16}),
            json!({"tg":6}),
            json!({"id":"macNgoc"}),
            json!({"id":"hoiKhiDan"}),
            json!({"sock":["not-a-gem"]}),
        ] {
            let mut ch = base.clone();
            for (k, v) in patch.as_object().unwrap() {
                ch["inventory"][0][k] = v.clone();
            }
            let before = ch.clone();
            assert!(run(&state, &mut ch, "salvage", json!({"uids":["owned"]})).is_err());
            assert_eq!(ch, before);
        }
    }

    #[test]
    fn salvage_bad_roll_and_capacity_failure_restore_sources_and_day_cursors() {
        let state = crate::state::test_support::state();
        let base = character(vec![
            json!({"uid":"owned","id":"robe_1","q":3,"sock":["gem_moc_1"]}),
        ]);
        for bad in [f64::NAN, f64::INFINITY, -0.1, 1.] {
            let mut ch = base.clone();
            assert!(action_with_roll(
                &state,
                &mut ch,
                "salvage",
                &json!({"uids":["owned"]}),
                now(),
                &mut || bad
            )
            .is_err());
            assert_eq!(ch, base);
        }
        let mut ch = base.clone();
        for i in 1..64 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"uid":format!("keep{i}"),"id":"robe_1","qty":1}));
        }
        let before = ch.clone();
        assert!(run(&state, &mut ch, "salvage", json!({"uids":["owned"]})).is_err());
        assert_eq!(ch, before);
    }

    #[test]
    fn box_salvage_all_five_public_recipes_and_mixed_binding_are_exact() {
        let state = crate::state::test_support::state();
        for (id, p, t) in [
            ("hopThienKhi", 4, 0),
            ("hopBoTrang", 8, 0),
            ("hopTienKhi", 10, 1),
            ("hopTienBinh", 10, 1),
            ("hopThanKhi", 15, 3),
        ] {
            let mut ch = character(vec![
                json!({"uid":"unbound","id":id,"qty":3}),
                json!({"uid":"linked","id":id,"qty":2,"bound":true}),
                json!({"uid":"locked","id":id,"qty":4,"locked":true}),
            ]);
            run(&state, &mut ch, "boxSalvage", json!({"id":id,"n":3})).unwrap();
            assert_eq!(count(&ch, "luanPhach", true), 2 * p);
            assert_eq!(count(&ch, "luanPhach", false), p);
            assert_eq!(count(&ch, "menhTinh", true), 2 * t);
            assert_eq!(count(&ch, "menhTinh", false), t);
            assert!(ch["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .any(|it| it["uid"] == "locked" && it["qty"] == 4));
            assert_eq!(count(&ch, id, false), 6);
        }
    }

    #[test]
    fn box_salvage_rejects_bad_count_level_locked_and_capacity_without_consumption() {
        let state = crate::state::test_support::state();
        let base = character(vec![json!({"uid":"box","id":"hopTienKhi","qty":3})]);
        for data in [
            json!({"id":"hopTienKhi","n":0}),
            json!({"id":"hopTienKhi","n":-1}),
            json!({"id":"hopTienKhi","n":1.5}),
            json!({"id":"hopTienKhi","n":"1"}),
            json!({"id":"hopTienKhi","n":4}),
            json!({"id":"hoiKhiDan","n":1}),
        ] {
            let mut ch = base.clone();
            assert!(run(&state, &mut ch, "boxSalvage", data).is_err());
            assert_eq!(ch, base);
        }
        for patch in [
            json!({"realm":0}),
            json!({"inventory":[{"uid":"box","id":"hopTienKhi","qty":3,"locked":true}]}),
        ] {
            let mut ch = base.clone();
            for (k, v) in patch.as_object().unwrap() {
                ch[k] = v.clone();
            }
            let before = ch.clone();
            assert!(run(
                &state,
                &mut ch,
                "boxSalvage",
                json!({"id":"hopTienKhi","n":1})
            )
            .is_err());
            assert_eq!(ch, before);
        }
        let mut ch = base.clone();
        for i in 1..64 {
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .push(json!({"uid":format!("keep{i}"),"id":"robe_1","qty":1}));
        }
        let before = ch.clone();
        assert!(run(
            &state,
            &mut ch,
            "boxSalvage",
            json!({"id":"hopTienKhi","n":3})
        )
        .is_err());
        assert_eq!(ch, before);
    }
}
