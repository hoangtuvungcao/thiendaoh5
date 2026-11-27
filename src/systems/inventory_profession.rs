//! Profession orders from public traits.js nt/rt/it and liveops.js U/Y/kr.
//! The server catalog is authoritative for the local absolute event calendar.
use super::character_level;
use crate::state::AppState;
use anyhow::{ensure, Context};
use serde_json::{json, Value};

const JS_SAFE: i64 = 9_007_199_254_740_991;
const TIER_LEVELS: [i64; 23] = [
    0, 4, 9, 13, 18, 20, 24, 28, 33, 37, 42, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88, 92, 97,
];

pub(super) struct Order {
    event: &'static str,
    next: Value,
}

fn counter(value: &Value) -> anyhow::Result<i64> {
    if value.is_null() {
        return Ok(0);
    }
    value
        .as_i64()
        .filter(|n| (0..=JS_SAFE).contains(n))
        .context("Dữ liệu đơn tay nghề không hợp lệ.")
}

fn calendar_time(value: &Value) -> anyhow::Result<i64> {
    let local = chrono::NaiveDateTime::parse_from_str(
        value.as_str().context("Chưa có lịch thi tay nghề.")?,
        "%Y-%m-%d %H:%M",
    )?;
    local
        .and_utc()
        .timestamp_millis()
        .checked_sub(7 * 3_600_000)
        .context("Lịch thi tay nghề không hợp lệ.")
}

pub(super) fn prepare(
    state: &AppState,
    ch: &Value,
    data: &Value,
    smith: bool,
    allowed_recipe: bool,
    now: i64,
) -> anyhow::Result<Option<Order>> {
    let Some(request) = data.get("order") else {
        return Ok(None);
    };
    ensure!(request.is_object(), "Đơn tay nghề không hợp lệ.");
    let id = if smith {
        "tranhBaLuyenKhi"
    } else {
        "tranhBaLuyenDan"
    };
    let event = state.mechanics_raw["liveopsEvents"]
        .as_array()
        .and_then(|events| events.iter().find(|event| event["id"] == id))
        .context("Chưa có lịch thi tay nghề.")?;
    // Recurring/open-day schedules require their own calendar implementation;
    // never treat one of those definitions as an absolute, always-live event.
    ensure!(
        event["kind"] == "rank"
            && event["count"] == if smith { "smithOrder" } else { "alchemyOrder" }
            && !event["off"].as_bool().unwrap_or(false)
            && ["weekly", "rotate", "cycle", "open", "regions"]
                .iter()
                .all(|key| event.get(*key).is_none()),
        "Lịch thi tay nghề chưa được hỗ trợ."
    );
    let round = calendar_time(&event["from"])?;
    let end = calendar_time(&event["to"])?
        .checked_add(59_999)
        .context("Lịch thi tay nghề không hợp lệ.")?;
    ensure!(
        round <= now && now <= end,
        "Thi tay nghề chưa mở hoặc đã kết thúc."
    );
    let day = chrono::DateTime::from_timestamp_millis(
        now.checked_add(7 * 3_600_000)
            .context("Thời gian không hợp lệ.")?,
    )
    .context("Thời gian không hợp lệ.")?
    .format("%Y-%m-%d")
    .to_string();
    ensure!(character_level(ch) >= 9, "Thi tay nghề mở từ Trúc Cơ.");
    if smith {
        ensure!(
            data["n"].as_i64() == Some(1),
            "Mỗi đơn thi chỉ rèn một món."
        );
        let tier = TIER_LEVELS
            .iter()
            .take_while(|level| **level <= character_level(ch))
            .count() as i64;
        ensure!(
            data["tier"].as_i64() == Some(tier),
            "Đơn thi phải rèn ở bậc cao nhất."
        );
    } else {
        ensure!(
            data["batch"].as_i64() == Some(1),
            "Mỗi đơn thi chỉ luyện một mẻ."
        );
        ensure!(allowed_recipe, "Đơn thi cần công thức có yêu cầu tay nghề.");
        ensure!(
            counter(&ch["record"]["alchemyBatches"])? >= 10,
            "Cần luyện đủ 10 mẻ để dự thi."
        );
        let mut activity = 0_i64;
        if ch["welfare"]["act"]["day"] == day {
            for task in state.mechanics_raw["dailyTasks"]
                .as_object()
                .context("Chưa có dữ liệu năng động.")?
                .values()
            {
                let key = task["key"]
                    .as_str()
                    .context("Nhiệm vụ năng động không hợp lệ.")?;
                let need = task["need"]
                    .as_i64()
                    .filter(|n| *n > 0)
                    .context("Nhiệm vụ năng động không hợp lệ.")?;
                if counter(&ch["welfare"]["act"]["n"][key])? >= need {
                    activity = activity
                        .checked_add(counter(&task["points"])?)
                        .context("Năng động quá lớn.")?;
                }
            }
        }
        ensure!(activity >= 20, "Cần đạt 20 Năng động hôm nay để dự thi.");
    }
    ensure!(
        ch["welfare"].is_null() || ch["welfare"].is_object(),
        "Dữ liệu phúc lợi không hợp lệ."
    );
    ensure!(
        ch["welfare"]["ev"].is_null() || ch["welfare"]["ev"].is_object(),
        "Dữ liệu sự kiện không hợp lệ."
    );
    let saved = &ch["welfare"]["ev"][id];
    ensure!(
        saved.is_null() || saved.is_object(),
        "Dữ liệu sự kiện không hợp lệ."
    );
    let mut next = if saved["r"].as_i64() == Some(round) {
        saved.clone()
    } else {
        json!({"r":round,"n":0,"got":0})
    };
    let previous = &next["order"];
    ensure!(
        previous.is_null() || previous.is_object(),
        "Dữ liệu đơn tay nghề không hợp lệ."
    );
    let current = previous["day"] == day;
    let used = if current {
        counter(&previous["used"])?
    } else {
        0
    };
    ensure!(used < 3, "Đã hết ba đơn tay nghề hôm nay.");
    ensure!(
        request["round"].as_i64() == Some(round)
            && request["day"] == day
            && request["used"].as_i64() == Some(used),
        "Đơn tay nghề đã cũ; hãy mở lại cửa sổ."
    );
    let selection = data[if smith { "slot" } else { "id" }]
        .as_str()
        .filter(|value| !value.is_empty())
        .context("Lựa chọn đơn tay nghề không hợp lệ.")?;
    if current {
        ensure!(
            previous["last"].is_null() || previous["last"].is_string(),
            "Dữ liệu đơn tay nghề không hợp lệ."
        );
        ensure!(
            previous["advanced"].is_null() || previous["advanced"].is_boolean(),
            "Dữ liệu đơn tay nghề không hợp lệ."
        );
    }
    let advanced = current && previous["advanced"].as_bool().unwrap_or(false);
    let changed = current
        && previous["last"]
            .as_str()
            .is_some_and(|last| !last.is_empty() && last != selection)
        && !advanced;
    let score = counter(&next["n"])?
        .checked_add(if changed { 2 } else { 1 })
        .filter(|n| *n <= JS_SAFE)
        .context("Điểm tay nghề quá lớn.")?;
    let mut order = json!({"day":day,"used":used+1,"last":selection});
    if changed || advanced {
        order["advanced"] = json!(true);
    }
    next["n"] = json!(score);
    next["at"] = json!(now);
    next["order"] = order;
    Ok(Some(Order { event: id, next }))
}

impl Order {
    pub(super) fn commit(self, ch: &mut Value) {
        if ch["welfare"].is_null() {
            ch["welfare"] = json!({});
        }
        if ch["welfare"]["ev"].is_null() {
            ch["welfare"]["ev"] = json!({});
        }
        ch["welfare"]["ev"][self.event] = self.next;
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn now(date: &str) -> i64 {
        calendar_time(&json!(date)).unwrap()
    }
    fn fixture() -> (std::sync::Arc<AppState>, Value, Value, i64) {
        let state = crate::state::test_support::state();
        let time = now("2026-11-27 12:00");
        let ch = json!({"realm":1,"layer":1,"welfare":{"ev":{"other":{"keep":7}}}});
        let data = json!({"slot":"weapon","tier":3,"n":1,"order":{"round":now("2026-11-27 00:00"),"day":"2026-11-27","used":0}});
        (state, ch, data, time)
    }
    #[test]
    fn points_follow_public_one_two_one_curve_and_daily_limit_is_exact() {
        let (state, mut ch, mut data, time) = fixture();
        for (used, slot, score) in [(0, "weapon", 1), (1, "robe", 3), (2, "boots", 4)] {
            data["slot"] = json!(slot);
            data["order"]["used"] = json!(used);
            prepare(&state, &ch, &data, true, true, time)
                .unwrap()
                .unwrap()
                .commit(&mut ch);
            assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["n"], score);
            assert_eq!(
                ch["welfare"]["ev"]["tranhBaLuyenKhi"]["order"]["used"],
                used + 1
            );
            assert_eq!(ch["welfare"]["ev"]["other"]["keep"], 7);
        }
        data["order"]["used"] = json!(3);
        let before = ch.clone();
        assert!(prepare(&state, &ch, &data, true, true, time).is_err());
        assert_eq!(ch, before);
    }
    #[test]
    fn replay_forged_round_and_non_live_orders_never_mutate() {
        let (state, mut ch, data, time) = fixture();
        prepare(&state, &ch, &data, true, true, time)
            .unwrap()
            .unwrap()
            .commit(&mut ch);
        assert!(prepare(&state, &ch, &data, true, true, time).is_err());
        for (field, value) in [
            ("round", json!(0)),
            ("day", json!("2026-11-26")),
            ("used", json!(2)),
        ] {
            let (_, fresh, mut forged, _) = fixture();
            forged["order"][field] = value;
            assert!(prepare(&state, &fresh, &forged, true, true, time).is_err());
        }
        for time in [now("2026-11-26 23:59"), now("2026-11-30 00:00")] {
            let (_, fresh, request, _) = fixture();
            assert!(prepare(&state, &fresh, &request, true, true, time).is_err());
        }
    }
    #[test]
    fn new_day_and_new_round_reset_attempts_without_reusing_score_or_bonus() {
        let (state, mut ch, mut data, _) = fixture();
        ch["welfare"]["ev"]["tranhBaLuyenKhi"] = json!({"r":now("2026-11-27 00:00"),"n":4,"got":1,"order":{"day":"2026-11-27","used":3,"last":"robe","advanced":true}});
        data["order"]["day"] = json!("2026-11-28");
        prepare(&state, &ch, &data, true, true, now("2026-11-28 00:00"))
            .unwrap()
            .unwrap()
            .commit(&mut ch);
        assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["n"], 5);
        assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["got"], 1);
        assert!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["order"]
            .get("advanced")
            .is_none());
        ch["welfare"]["ev"]["tranhBaLuyenKhi"]["r"] = json!(0);
        prepare(&state, &ch, &data, true, true, now("2026-11-28 00:00"))
            .unwrap()
            .unwrap()
            .commit(&mut ch);
        assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["n"], 1);
        assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["got"], 0);
    }
    #[test]
    fn alchemy_readiness_requires_today_activity_mastery_and_eligible_single_recipe() {
        let (state, mut ch, _, _) = fixture();
        let time = now("2026-11-13 12:00");
        ch["record"] = json!({"alchemyBatches":10});
        ch["welfare"]["act"] = json!({"day":"2026-11-13","n":{"vault":1}});
        let data = json!({"id":"tatPhongDan","batch":1,"order":{"round":now("2026-11-13 00:00"),"day":"2026-11-13","used":0}});
        assert!(prepare(&state, &ch, &data, false, true, time)
            .unwrap()
            .is_some());
        assert!(prepare(&state, &ch, &data, false, false, time).is_err());
        for (field, value) in [
            ("batch", json!(2)),
            ("batch", json!(0)),
            ("order", Value::Null),
        ] {
            let mut bad = data.clone();
            bad[field] = value;
            assert!(prepare(&state, &ch, &bad, false, true, time).is_err());
        }
        ch["welfare"]["act"]["day"] = json!("2026-11-12");
        assert!(prepare(&state, &ch, &data, false, true, time).is_err());
        ch["welfare"]["act"]["day"] = json!("2026-11-13");
        ch["record"]["alchemyBatches"] = json!(9);
        assert!(prepare(&state, &ch, &data, false, true, time).is_err());
        ch["record"]["alchemyBatches"] = json!(10);
        ch["realm"] = json!(0);
        assert!(prepare(&state, &ch, &data, false, true, time).is_err());
    }
    #[test]
    fn ordinary_requests_ignore_contests_and_bad_catalogs_fail_closed() {
        let (mut state, ch, data, time) = fixture();
        assert!(prepare(&state, &ch, &json!({}), true, false, i64::MAX)
            .unwrap()
            .is_none());
        for key in ["weekly", "rotate", "cycle", "open", "regions", "off"] {
            std::sync::Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"][1][key] =
                json!(true);
            assert!(prepare(&state, &ch, &data, true, true, time).is_err());
            std::sync::Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"][1]
                .as_object_mut()
                .unwrap()
                .remove(key);
        }
    }

    fn smith_character() -> Value {
        json!({"realm":1,"layer":1,"sect":"thaiHu","equipment":{},"smithCrafted":30,
            "linhThach":1000000000_i64,"wallet":{"ngoc":7},"inventory":[
                {"id":"taiTaoTinh","uid":"essence","qty":1000},
                {"id":"hoaTuy","uid":"linked-ember","qty":2,"bound":true},
                {"id":"hoaTuy","uid":"ordinary-ember","qty":3,"bound":false}]})
    }

    #[test]
    fn contest_smith_crafts_real_gear_and_focus_spends_one_bound_ember_atomically() {
        let (state, _, mut data, time) = fixture();
        let original = smith_character();
        let row = super::super::affixes::recipe(&state, "wp_thaiHu_3").unwrap();
        data["key"] = json!(super::super::affixes::keys(row).unwrap()[0].0);
        let mut ch = original.clone();
        let made =
            super::super::forge::craft_at_with_roll(&state, &mut ch, &data, time, &mut || 0.5)
                .unwrap();
        assert_eq!(made.len(), 1);
        assert_eq!(made[0]["aff"][0][0], data["key"]);
        assert_eq!(ch["inventory"][1]["qty"], 1);
        assert_eq!(ch["inventory"][2]["qty"], 3);
        assert_eq!(ch["smithCrafted"], 31);
        assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenKhi"]["n"], 1);
        for case in [
            "unbound", "locked", "tier", "batch", "realm", "rng", "capacity", "fee",
        ] {
            let mut ch = original.clone();
            let mut request = data.clone();
            match case {
                "unbound" => ch["inventory"][1]["bound"] = json!(false),
                "locked" => ch["inventory"][1]["locked"] = json!(true),
                "tier" => request["tier"] = json!(2),
                "batch" => request["n"] = json!(3),
                "realm" => ch["realm"] = json!(0),
                "fee" => ch["linhThach"] = json!(0),
                "capacity" => {
                    for n in 3..64 {
                        ch["inventory"]
                            .as_array_mut()
                            .unwrap()
                            .push(json!({"id":"hoiKhiDan","uid":format!("fill-{n}"),"qty":999}));
                    }
                }
                _ => (),
            }
            let before = ch.clone();
            assert!(
                super::super::forge::craft_at_with_roll(
                    &state,
                    &mut ch,
                    &request,
                    time,
                    &mut || {
                        assert_eq!(case, "rng", "Invalid orders fail before any random result");
                        1.
                    }
                )
                .is_err(),
                "{case}"
            );
            assert_eq!(ch, before, "{case}");
        }
    }

    #[test]
    fn contest_alchemy_commits_output_mastery_and_score_together_and_rejects_replay() {
        let state = crate::state::test_support::state();
        let time = now("2026-11-13 12:00");
        let mut ch = json!({"realm":1,"layer":1,"linhThach":1000000,
            "record":{"alchemyBatches":10},"equipment":{},"inventory":[
                {"id":"thuBi","uid":"hide","qty":10},{"id":"docNang","uid":"poison","qty":10}],
            "welfare":{"act":{"day":"2026-11-13","n":{"vault":1}}}});
        let mut data = json!({"id":"tatPhongDan","batch":1,"order":{"round":now("2026-11-13 00:00"),"day":"2026-11-13","used":0}});
        super::super::craft_alchemy_at_with_roll(&state, &mut ch, &data, time, || 0.).unwrap();
        assert_eq!(ch["linhThach"], 999500);
        assert_eq!(ch["inventory"][0]["qty"], 8);
        assert_eq!(ch["inventory"][1]["qty"], 8);
        assert_eq!(ch["inventory"][2]["id"], "tatPhongDan");
        assert_eq!(ch["inventory"][2]["qty"], 2);
        assert_eq!(ch["inventory"][2]["bound"], true);
        assert_eq!(ch["record"]["alchemyBatches"], 11);
        assert_eq!(ch["welfare"]["ev"]["tranhBaLuyenDan"]["n"], 1);
        let before = ch.clone();
        assert!(
            super::super::craft_alchemy_at_with_roll(&state, &mut ch, &data, time, || panic!(
                "Replay must fail before RNG"
            ))
            .is_err()
        );
        assert_eq!(ch, before);
        data["order"]["used"] = json!(1);
        assert!(
            super::super::craft_alchemy_at_with_roll(&state, &mut ch, &data, time, || 1.).is_err()
        );
        assert_eq!(
            ch, before,
            "Failed output cannot consume an attempt or its payment"
        );
    }

    #[tokio::test]
    async fn contest_handler_persists_order_with_gear_and_storage_failure_rolls_back_both() {
        let mut state = crate::state::test_support::state();
        let time = chrono::Utc::now().timestamp_millis();
        let day = chrono::DateTime::from_timestamp_millis(time + 7 * 3_600_000)
            .unwrap()
            .format("%Y-%m-%d")
            .to_string();
        let from = format!("{day} 00:00");
        let event =
            &mut std::sync::Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"][1];
        event["from"] = json!(from);
        event["to"] = json!(format!("{day} 23:59"));
        let mut ch = smith_character();
        let npc = state.maps["lacPhong"]["npcs"]
            .as_array()
            .unwrap()
            .iter()
            .find(|npc| npc["id"] == "luuThietThu")
            .unwrap();
        ch["map"] = json!("lacPhong");
        ch["x"] = npc["x"].clone();
        ch["y"] = npc["y"].clone();
        state.db.write().await.characters.insert(1, ch);
        let other = json!({"sentinel":"another-account"});
        state.db.write().await.characters.insert(2, other.clone());
        let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
        let mut data = json!({"npc":"luuThietThu","slot":"weapon","tier":3,"n":1,"at":0,
            "order":{"round":now(&from),"day":day,"used":0}});
        assert!(
            super::super::handle_inventory_smith_message(&state, 1, &tx, "smithCraft", &data).await
        );
        let saved = state.db.read().await.characters[&1].clone();
        assert_eq!(saved["welfare"]["ev"]["tranhBaLuyenKhi"]["n"], 1);
        assert_eq!(saved["smithCrafted"], 31);
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let disk: Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(disk["characters"]["1"]["welfare"], saved["welfare"]);
        assert!(std::iter::from_fn(|| rx.try_recv().ok()).any(|raw| {
            let packet: Value = serde_json::from_str(&raw).unwrap();
            packet["type"] == "smithResult" && packet["data"]["ok"] == true
        }));
        while rx.try_recv().is_ok() {}
        data["at"] = json!(1);
        data["order"]["used"] = json!(1);
        tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
            .await
            .unwrap();
        assert!(
            super::super::handle_inventory_smith_message(&state, 1, &tx, "smithCraft", &data).await
        );
        assert_eq!(state.db.read().await.characters[&1], saved);
        assert_eq!(state.db.read().await.characters[&2], other);
        assert_eq!(tokio::fs::read(path).await.unwrap(), bytes);
        let messages: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|raw| serde_json::from_str(&raw).unwrap())
            .collect();
        assert!(messages
            .iter()
            .all(|packet| packet["type"] != "me" && packet["type"] != "wallet"));
        assert!(messages
            .iter()
            .any(|packet| packet["type"] == "smithResult" && packet["data"]["ok"] == false));
    }
}
