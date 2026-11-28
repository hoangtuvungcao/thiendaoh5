use super::*;

fn progress_state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    let mechanics = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    mechanics["liveopsEvents"] = json!([]);
    mechanics["dailyTasks"] = json!({
        "enhance":{"key":"enhance","need":10000,"points":1},
        "refine":{"key":"refine","need":10000,"points":1}
    });
    state
}

fn geared_character() -> Value {
    json!({
        "realm":0,"layer":1,"sect":"thaiHu","equipment":{},
        "linhThach":1000000,"wallet":{"ngoc":0},"welfare":{},
        "inventory":[
            {"id":"wp_thaiHu_1","uid":"gear","qty":1,"plus":0,"star":0},
            {"id":"cuongHoaThach","uid":"enhance-material","qty":100},
            {"id":"honNguyenThach","uid":"refine-material","qty":100}
        ]
    })
}

#[test]
fn enhancement_counts_paid_failed_rolls_and_every_automatic_attempt() {
    let state = progress_state();
    let mut ch = geared_character();
    inventory_action(&state, &mut ch, "enhance", &json!({"uid":"gear"}), -1.0).unwrap();
    assert_eq!(ch["inventory"][0]["plus"], 0, "forced failed roll");
    assert_eq!(ch["welfare"]["act"]["n"]["enhance"], 1);

    inventory_action(
        &state,
        &mut ch,
        "enhance",
        &json!({"uid":"gear","to":3}),
        1.0,
    )
    .unwrap();
    assert_eq!(ch["inventory"][0]["plus"], 3);
    assert_eq!(ch["inventory"][1]["qty"], 96);
    assert_eq!(ch["welfare"]["act"]["n"]["enhance"], 4);

    ch["linhThach"] = json!(0);
    let before = ch.clone();
    assert!(inventory_action(&state, &mut ch, "enhance", &json!({"uid":"gear"}), 1.0).is_err());
    assert_eq!(ch, before, "an unpaid request earns no activity progress");
}

#[test]
fn refinement_progress_counts_the_paid_target_star_independently_of_the_roll() {
    let state = progress_state();
    let mut ch = geared_character();
    ch["inventory"][0]["star"] = json!(7);
    inventory_action(&state, &mut ch, "refine", &json!({"uid":"gear"}), 0.0).unwrap();
    assert_eq!(ch["welfare"]["act"]["n"]["refine"], 8);
    assert_eq!(ch["inventory"][2]["qty"], 92);
    assert_eq!(ch["linhThach"], 996800);
    assert!([7, 8].contains(&ch["inventory"][0]["star"].as_i64().unwrap()));
}

#[tokio::test]
async fn failed_inventory_commit_withholds_progress_and_retry_awards_it_once() {
    let state = progress_state();
    state
        .db
        .write()
        .await
        .characters
        .insert(1, geared_character());
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let disk_before = tokio::fs::read(&path).await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    let (tx, mut packets) = mpsc::unbounded_channel();
    assert!(
        handle_inventory_smith_message(&state, 1, &tx, "enhance", &json!({"uid":"gear"})).await
    );
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), disk_before);
    while let Ok(packet) = packets.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "me");
        assert_ne!(packet["type"], "wallet");
    }

    tokio::fs::remove_dir(obstruction).await.unwrap();
    assert!(
        handle_inventory_smith_message(&state, 1, &tx, "enhance", &json!({"uid":"gear"})).await
    );
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["welfare"]["act"]["n"]["enhance"], 1);
    assert_eq!(saved["inventory"][1]["qty"], 99);
    let persisted: crate::state::PersistentDb =
        serde_json::from_slice(&tokio::fs::read(path).await.unwrap()).unwrap();
    assert_eq!(persisted.characters[&1], saved);
}

mod event_counters {
    use super::*;

    fn state() -> Arc<AppState> {
        let mut state = crate::state::test_support::state();
        let mechanics = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
        mechanics["liveopsEvents"] = json!([
            {"id":"enhance-rank","kind":"rank","count":"enhance",
                "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
            {"id":"refine-rank","kind":"rank","count":"refine",
                "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
            {"id":"hongMong-rank","kind":"rank","count":"hongMong",
                "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
            {"id":"hongMong-task","kind":"task","count":"hongMong",
                "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
                "tiers":[{"need":100,"reward":{"khoa":1}}]}
        ]);
        mechanics["enhanceRates"] = json!(vec![1.; 15]);
        mechanics["dailyTasks"] = json!({});
        state
    }

    fn character(inventory: Value) -> Value {
        json!({"realm":0,"layer":1,"sect":"thaiHu","linhThach":1000000,
            "wallet":{"ngoc":0,"khoa":0},"inventory":inventory,"equipment":{}})
    }

    fn progress(ch: &Value, event: &str) -> i64 {
        ch["welfare"]["ev"][event]["n"].as_i64().unwrap_or(0)
    }

    fn quantity(ch: &Value, id: &str) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["id"] == id)
            .map(|item| item["qty"].as_i64().unwrap_or(1))
            .sum()
    }

    #[test]
    fn refine_above_ten_and_auto_count_actual_weighted_attempts() {
        let state = state();
        let mut ch = character(json!([
            {"id":"wp_thaiHu_1","uid":"gear","qty":1,"star":10},
            {"id":"thanHoaTinh","uid":"essence","qty":1}
        ]));
        inventory_action(
            &state,
            &mut ch,
            "refine",
            &json!({"uid":"gear","n":9999,"score":9999}),
            0.,
        )
        .unwrap();
        let star = item_at(&ch, &gear_path(&ch, "gear").unwrap())["star"]
            .as_i64()
            .unwrap();
        assert!((10..=11).contains(&star));
        assert_eq!(quantity(&ch, "thanHoaTinh"), 0);
        assert_eq!(ch["linhThach"], 995600);
        assert_eq!(progress(&ch, "refine-rank"), 11);

        let mut ch = character(json!([
            {"id":"wp_thaiHu_1","uid":"gear","qty":1,"star":0},
            {"id":"honNguyenThach","uid":"stones","qty":100}
        ]));
        inventory_action(&state, &mut ch, "refine", &json!({"uid":"gear","to":3}), 0.).unwrap();
        let consumed = 100 - quantity(&ch, "honNguyenThach");
        let spent = 1000000 - ch["linhThach"].as_i64().unwrap();
        assert!(consumed >= 6);
        assert_eq!(spent, consumed * 400);
        assert_eq!(progress(&ch, "refine-rank"), consumed);
    }

    #[test]
    fn linked_gem_fusion_counts_actual_catalysts_and_transferable_outputs_count_zero() {
        let state = state();
        for (grade, count, level, bound_gem, bound_catalyst, expected) in [
            (4, 2, 97, true, false, 2),
            (5, 2, 97, false, true, 6),
            (4, 2, 64, false, false, 2),
            (5, 2, 97, false, false, 0),
        ] {
            let source = format!("gem_kim_{grade}");
            let output = format!("gem_kim_{}", grade + 1);
            let catalyst_cost = count * if grade == 4 { 1 } else { 3 };
            let mut ch = character(json!([
                {"id":source,"uid":"gems","qty":3 * count,"bound":bound_gem},
                {"id":"hongMongTinh","uid":"catalyst","qty":catalyst_cost,
                    "bound":bound_catalyst}
            ]));
            ch["realm"] = json!(level / 9);
            ch["layer"] = json!(level % 9 + 1);
            ch["linhThach"] = json!(1_000_000_000_i64);
            inventory_action(
                &state,
                &mut ch,
                "gemFuse",
                &json!({"gem":source,"n":count,"score":9999}),
                0.,
            )
            .unwrap();
            assert_eq!(quantity(&ch, "hongMongTinh"), 0);
            assert_eq!(quantity(&ch, &source), 0);
            assert_eq!(quantity(&ch, &output), count);
            let item = ch["inventory"]
                .as_array()
                .unwrap()
                .iter()
                .find(|item| item["id"] == output)
                .unwrap();
            assert_eq!(item["bound"], expected > 0);
            assert_eq!(progress(&ch, "hongMong-rank"), expected);
            assert_eq!(progress(&ch, "hongMong-task"), expected);
        }
    }

    #[test]
    fn gem_fusion_capacity_failure_cannot_charge_or_record_progress() {
        let state = state();
        let mut inventory: Vec<Value> = (0..62)
            .map(|i| json!({"id":"wp_thaiHu_1","uid":format!("gear-{i}")}))
            .collect();
        inventory.extend([
            json!({"id":"gem_kim_4","uid":"gems","qty":4,"bound":true}),
            json!({"id":"hongMongTinh","uid":"catalyst","qty":2}),
        ]);
        let mut ch = character(json!(inventory));
        let before = ch.clone();
        assert!(
            inventory_action(&state, &mut ch, "gemFuse", &json!({"gem":"gem_kim_4"}), 0.).is_err()
        );
        assert_eq!(ch, before);
        assert_eq!(progress(&ch, "hongMong-rank"), 0);
        assert_eq!(progress(&ch, "hongMong-task"), 0);
    }

    #[tokio::test]
    async fn handlers_commit_costs_and_event_progress_together_without_double_counting() {
        for (action, data, inventory, event, expected) in [
            (
                "enhance",
                json!({"uid":"gear","to":3,"n":9999,"score":9999}),
                json!([{"id":"wp_thaiHu_1","uid":"gear","plus":0},
                    {"id":"cuongHoaThach","uid":"stones","qty":10}]),
                "enhance-rank",
                3,
            ),
            (
                "refine",
                json!({"uid":"gear"}),
                json!([{"id":"wp_thaiHu_1","uid":"gear","star":10},
                    {"id":"thanHoaTinh","uid":"stones","qty":1}]),
                "refine-rank",
                11,
            ),
            (
                "gemFuse",
                json!({"gem":"gem_kim_5","n":2}),
                json!([{"id":"gem_kim_5","uid":"gems","qty":6,"bound":true},
                    {"id":"hongMongTinh","uid":"catalyst","qty":6}]),
                "hongMong-rank",
                6,
            ),
        ] {
            let state = state();
            let original = character(inventory);
            state
                .mutate_persisted(|db| {
                    db.characters.insert(1, original.clone());
                    Ok(())
                })
                .await
                .unwrap();
            let path = state.data_dir.join("runtime_db.json");
            let before = tokio::fs::read(&path).await.unwrap();
            let obstruction = state.data_dir.join("runtime_db.json.tmp");
            tokio::fs::create_dir(&obstruction).await.unwrap();
            let (tx, mut rx) = mpsc::unbounded_channel();
            assert!(handle_inventory_smith_message(&state, 1, &tx, action, &data).await);
            assert_eq!(state.db.read().await.characters[&1], original);
            assert_eq!(tokio::fs::read(&path).await.unwrap(), before);
            let rejection: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(rejection["type"], "toast");
            assert_eq!(rejection["data"]["kind"], "error");
            assert!(rx.try_recv().is_err());
            tokio::fs::remove_dir(&obstruction).await.unwrap();
            assert!(handle_inventory_smith_message(&state, 1, &tx, action, &data).await);
            let committed = state.db.read().await.characters[&1].clone();
            assert_eq!(progress(&committed, event), expected, "{action}");
            let reopened = AppState::load(state.base_dir.clone()).unwrap();
            assert_eq!(reopened.db.read().await.characters[&1], committed);
            let replies: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
                .map(|message| serde_json::from_str(&message).unwrap())
                .collect();
            assert!(replies.iter().any(|reply| reply["type"] == "me"));
            assert!(replies.iter().all(|reply| reply["type"] != "toast"));
        }
    }
}
