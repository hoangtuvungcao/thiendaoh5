use super::*;

fn state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    let mechanics = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    mechanics["liveopsEvents"] = json!([
        {"id":"chest","kind":"task","count":"evChest",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
            "tiers":[{"need":100,"reward":{"khoa":1}}]},
        {"id":"chestTop","kind":"rank","count":"evChest",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
            "rank":{"min":1,"top":[{"upTo":1,"reward":{"khoa":1}}]}},
        {"id":"festival","kind":"rank","count":"festSpend",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
            "rank":{"min":1,"top":[{"upTo":1,"reward":{"khoa":1}}]}},
        {"id":"foreignChest","kind":"task","count":"evChest",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
        {"id":"foreignChestTop","kind":"rank","count":"evChest",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
            "rank":{"min":1,"top":[{"upTo":1,"reward":{"khoa":1}}]}},
        {"id":"offFestival","kind":"rank","count":"festSpend","off":true,
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
        {"id":"endedFestival","kind":"rank","count":"festSpend",
            "from":"2000-01-01 00:00","to":"2000-01-02 23:59"}
    ]);
    mechanics["shopItems"] = json!([
        {"id":"eventChest","tab":"limit","price":100,"pay":["ngoc","khoa","phieu"],
            "limit":{"per":"day","n":10},"event":"chest","chest":{"cap":100},
            "give":{"items":[{"id":"hoiKhiDan","qty":1}]}},
        {"id":"ordinary","tab":"gear","price":100,"pay":["ngoc"],
            "limit":{"per":"day","n":10},
            "give":{"items":[{"id":"hoiKhiDan","qty":1}]}}
    ]);
    mechanics["dailyTasks"] = json!({});
    state
}

fn character() -> Value {
    json!({"realm":0,"layer":1,"sect":"thaiHu","appearance":{"gender":"nam"},
        "inventory":[],"equipment":{},"linhThach":0,
        "wallet":{"ngoc":100000,"khoa":100000,"phieu":100000,"topupVnd":0}})
}

fn request(entry: &str, qty: i64, pay: &str, id: &str) -> Value {
    json!({"entry":entry,"qty":qty,"pay":pay,"requestId":id,"cost":0,"score":999999})
}

fn points(ch: &Value, event: &str) -> i64 {
    ch["welfare"]["ev"][event]["n"].as_i64().unwrap_or(0)
}

fn now() -> i64 {
    chrono::Utc::now().timestamp_millis()
}

#[test]
fn chest_purchase_credits_actual_ngoc_to_own_milestones_top_and_festival_once() {
    let state = state();
    let mut ch = character();
    let req = request("eventChest", 2, "ngoc", "chest-request-1");
    let receipt = super::super::purchase(&state, &mut ch, &req, now()).unwrap();
    assert_eq!(receipt["total"], 200);
    assert_eq!(ch["wallet"]["ngoc"], 99800);
    assert_eq!(ch["shop"]["chests"]["eventChest"]["n"], 2);
    for event in ["chest", "chestTop", "festival"] {
        assert_eq!(points(&ch, event), 200, "{event}");
    }
    for event in [
        "foreignChest",
        "foreignChestTop",
        "offFestival",
        "endedFestival",
    ] {
        assert_eq!(points(&ch, event), 0, "{event}");
    }
    let committed = ch.clone();
    assert_eq!(
        super::super::purchase(&state, &mut ch, &req, now()).unwrap(),
        receipt
    );
    assert_eq!(
        ch, committed,
        "receipt replay must not credit progress twice"
    );

    super::super::purchase(
        &state,
        &mut ch,
        &request("ordinary", 1, "ngoc", "ordinary-request"),
        now(),
    )
    .unwrap();
    for event in ["chest", "chestTop", "festival"] {
        assert_eq!(
            points(&ch, event),
            200,
            "ordinary purchases are not chest/festival spend"
        );
    }
}

#[test]
fn chest_bound_jade_and_vouchers_never_earn_paid_spend_points() {
    let state = state();
    for pay in ["khoa", "phieu"] {
        let mut ch = character();
        super::super::purchase(
            &state,
            &mut ch,
            &request("eventChest", 2, pay, "non-jade-request"),
            now(),
        )
        .unwrap();
        assert_eq!(ch["wallet"][pay], 99800);
        assert_eq!(ch["shop"]["chests"]["eventChest"]["n"], 2);
        for event in ["chest", "chestTop", "festival"] {
            assert_eq!(points(&ch, event), 0, "{pay}/{event}");
        }
    }
}

#[test]
fn chest_top_requires_the_same_active_occasion_and_keeps_claim_history() {
    for mismatch in ["off", "different-window", "different-counter", "missing"] {
        let mut state = state();
        let mechanics = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
        match mismatch {
            "off" => mechanics["liveopsEvents"][1]["off"] = json!(true),
            "different-window" => mechanics["liveopsEvents"][1]["to"] = json!("2098-12-31 23:59"),
            "different-counter" => mechanics["liveopsEvents"][1]["count"] = json!("boss"),
            "missing" => mechanics["liveopsEvents"][1]["id"] = json!("differentTop"),
            _ => unreachable!(),
        }
        let mut ch = character();
        ch["welfare"] = json!({"ev":{"chest":{"n":90,"got":3}}});
        super::super::purchase(
            &state,
            &mut ch,
            &request("eventChest", 1, "ngoc", "mismatch-request"),
            now(),
        )
        .unwrap();
        assert_eq!(points(&ch, "chest"), 190);
        assert_eq!(ch["welfare"]["ev"]["chest"]["got"], 3);
        assert_eq!(points(&ch, "chestTop"), 0, "{mismatch}");
        assert_eq!(points(&ch, "festival"), 100);
    }
}

#[test]
fn rejected_chest_purchases_never_mutate_wallet_inventory_or_event_progress() {
    let state = state();
    let req = request("eventChest", 1, "ngoc", "rejected-request");
    let mut cases = Vec::new();
    let mut poor = character();
    poor["wallet"]["ngoc"] = json!(99);
    cases.push(poor);
    let mut full = character();
    full["inventory"] = json!((0..64)
        .map(|i| json!({"id":"wp_thaiHu_1","uid":format!("gear-{i}")}))
        .collect::<Vec<_>>());
    cases.push(full);
    let mut overflow = character();
    overflow["welfare"] = json!({"ev":{"chest":{"n":SAFE}}});
    cases.push(overflow);
    let mut malformed = character();
    malformed["welfare"] = json!({"ev":{"chestTop":{"n":"100"}}});
    cases.push(malformed);
    for original in cases {
        let mut ch = original.clone();
        assert!(super::super::purchase(&state, &mut ch, &req, now()).is_err());
        assert_eq!(ch, original);
    }
}

#[tokio::test]
async fn chest_purchase_progress_persists_atomically_and_failed_commit_can_retry() {
    let state = state();
    state
        .mutate_persisted(|db| {
            db.characters.insert(1, character());
            Ok(())
        })
        .await
        .unwrap();
    let req = request("eventChest", 2, "ngoc", "durable-request");
    let original = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let before = tokio::fs::read(&path).await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    let (tx, mut rx) = mpsc::unbounded_channel();
    super::super::buy(&state, 1, &tx, &req).await;
    assert_eq!(state.db.read().await.characters[&1], original);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), before);
    let rejected: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect();
    assert!(rejected.iter().any(|packet| packet["type"] == "toast"));
    assert!(rejected
        .iter()
        .all(|packet| packet["type"] != "me" && packet["type"] != "shopReceipt"));
    tokio::fs::remove_dir(&obstruction).await.unwrap();

    super::super::buy(&state, 1, &tx, &req).await;
    let committed = state.db.read().await.characters[&1].clone();
    for event in ["chest", "chestTop", "festival"] {
        assert_eq!(points(&committed, event), 200);
    }
    let saved: crate::state::PersistentDb =
        serde_json::from_slice(&tokio::fs::read(&path).await.unwrap()).unwrap();
    assert_eq!(saved.characters[&1], committed);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(reopened.db.read().await.characters[&1], committed);

    super::super::buy(&state, 1, &tx, &req).await;
    assert_eq!(state.db.read().await.characters[&1], committed);
}
