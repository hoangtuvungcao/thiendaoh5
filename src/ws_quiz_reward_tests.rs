//! Exercise the real mail protocol used by durable Đạo Hỏa settlement rewards.
use super::*;

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Quiz Mail", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(1);
    ch["layer"] = json!(9);
    ch["tuVi"] = json!(37);
    ch["inventory"] = json!([]);
    ch["mail"] = json!([]);
    state.recalculate_character_stats(&mut ch);
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx.clone());
    player.hp = ch["hp"].as_i64().unwrap();
    player.mp = ch["mp"].as_i64().unwrap();
    player.max_hp = ch["stats"]["maxHp"].as_i64().unwrap();
    player.max_mp = ch["stats"]["maxMp"].as_i64().unwrap();
    state.db.write().await.characters.insert(1, ch);
    state.active_sessions.insert(1, "test".into());
    let room = state.get_or_create_room("vanKhe", 1).await;
    room.write().await.players.insert("test".into(), player);
    (state, room, tx, rx)
}

fn mail(id: &str, amount: Value, expires: i64) -> Value {
    json!({"id":id,"from":"Đạo Hỏa","subject":"Phần thưởng Đạo Hỏa",
        "claimed":false,"read":false,"tuVi":amount,"expires":expires,
        "daoHoa":{"correct":2,"tuVi":amount,"contribution":10,"rank":1}})
}

fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|raw| serde_json::from_str(&raw).unwrap())
        .collect()
}

fn rejected(packets: &[Value]) {
    assert!(packets
        .iter()
        .any(|packet| packet["type"] == "toast" && packet["data"]["kind"] == "error"));
    assert!(!packets
        .iter()
        .any(|packet| matches!(packet["type"].as_str(), Some("me" | "mail"))));
}

fn durable_reward_state(ch: &Value) -> Value {
    json!({"tuVi":ch["tuVi"],"realm":ch["realm"],"layer":ch["layer"],
        "skillPoints":ch["skillPoints"],"attrPoints":ch["attrPoints"],
        "mail":ch["mail"],"inventory":ch["inventory"],"linhThach":ch["linhThach"],
        "wallet":ch["wallet"],"maxHp":ch["stats"]["maxHp"]})
}

#[tokio::test]
async fn mail_gear_rolls_survive_claim_retry_replay_and_restart_with_fresh_owned_uids() {
    let (state, room, tx, mut rx) = fixture().await;
    let expires = Utc::now().timestamp_millis() + 60_000;
    let rolled = json!({"id":"wp_thaiHu_1","uid":"mail-transient-id","qty":2,
        "bound":false,"q":5,"plus":7,"locked":true,
        "aff":[{"id":"crit","v":0.017},{"id":"atkPct","v":0.083}],
        "sock":[{"id":"linhThachKim","q":3}],
        "serverRoll":{"source":"worldBoss","seedTag":"durable-roll"}});
    state.db.write().await.characters.get_mut(&1).unwrap()["mail"] = json!([
        {"id":"worldBoss:rolled","expires":expires,"claimed":false,"items":[
            rolled.clone(),{"id":"hoiKhiDan","qty":2}]},
        {"id":"legacy:gear","expires":expires,"claimed":false,"items":[
            {"id":"wp_thaiHu_1","qty":1}]}
    ]);
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let bytes = tokio::fs::read(&path).await.unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    let request = json!({"id":"worldBoss:rolled","items":[
        {"id":"wp_thaiHu_1","qty":999,"q":99,"plus":999,"bound":false}]});
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaim", request.clone()).await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
    rejected(&drain(&mut rx));
    tokio::fs::remove_dir(blocked).await.unwrap();

    handle_client_message(&state, &room, "test", 1, &tx, "mailClaim", request.clone()).await;
    let claimed = state.db.read().await.characters[&1].clone();
    let gear: Vec<_> = claimed["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == "wp_thaiHu_1")
        .collect();
    assert_eq!(gear.len(), 2);
    for item in &gear {
        let mut expected = rolled.clone();
        expected["qty"] = json!(1);
        expected["uid"] = item["uid"].clone();
        assert_eq!(**item, expected);
        let uid = item["uid"].as_str().unwrap();
        assert_ne!(uid, "mail-transient-id");
        assert!(Uuid::parse_str(uid).is_ok());
    }
    assert_ne!(gear[0]["uid"], gear[1]["uid"]);
    let material: Vec<_> = claimed["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|item| item["id"] == "hoiKhiDan")
        .collect();
    assert_eq!(material.len(), 1);
    assert_eq!(material[0]["qty"], 2);
    assert_eq!(material[0]["bound"], true);
    assert_eq!(claimed["mail"][0]["claimed"], true);
    assert_eq!(claimed["mail"][1]["claimed"], false);
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaim", request).await;
    assert_eq!(state.db.read().await.characters[&1], claimed);

    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    let all = state.db.read().await.characters[&1].clone();
    assert_eq!(all["inventory"].as_array().unwrap().len(), 4);
    let legacy = all["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .find(|item| item["id"] == "wp_thaiHu_1" && item["bound"] == true)
        .unwrap();
    assert_eq!(legacy["q"], 0);
    assert_eq!(legacy["plus"], 0);
    assert!(all["mail"]
        .as_array()
        .unwrap()
        .iter()
        .all(|mail| mail["claimed"] == true));
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    assert_eq!(state.db.read().await.characters[&1], all);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        durable_reward_state(&reopened.db.read().await.characters[&1]),
        durable_reward_state(&all)
    );
}

#[tokio::test]
async fn dao_hoa_tu_vi_mail_claim_and_claim_all_are_durable_once_and_skip_expired() {
    let (state, room, tx, mut rx) = fixture().await;
    let now = Utc::now().timestamp_millis();
    let mut old = mail("daoHoa:old", json!(1500), now + 60_000);
    old["claimed"] = json!(true);
    state.db.write().await.characters.get_mut(&1).unwrap()["mail"] = json!([
        mail("daoHoa:first", json!(250), now + 60_000),
        mail("daoHoa:second", json!(500), now + 60_000),
        mail("daoHoa:expired", json!(1000), now - 1),
        old,
    ]);
    state.save_db().await.unwrap();
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "mailClaim",
        json!({"id":"daoHoa:first","tuVi":999999999}),
    )
    .await;
    let first = state.db.read().await.characters[&1].clone();
    assert_eq!(first["tuVi"], 287);
    assert_eq!(first["mail"][0]["claimed"], true);
    assert_eq!(first["mail"][1]["claimed"], false);
    assert!(drain(&mut rx)
        .iter()
        .any(|packet| packet["type"] == "me" && packet["data"]["tuVi"] == 287));
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "mailClaim",
        json!({"id":"daoHoa:first"}),
    )
    .await;
    assert_eq!(state.db.read().await.characters[&1], first);
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    let all = state.db.read().await.characters[&1].clone();
    assert_eq!(all["tuVi"], 787);
    assert_eq!(all["mail"][1]["claimed"], true);
    assert_eq!(all["mail"][2]["claimed"], false);
    assert_eq!(all["inventory"], first["inventory"]);
    assert_eq!(all["linhThach"], first["linhThach"]);
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    assert_eq!(state.db.read().await.characters[&1], all);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        durable_reward_state(&reopened.db.read().await.characters[&1]),
        durable_reward_state(&all)
    );
}

#[tokio::test]
async fn invalid_or_overflowing_tu_vi_mail_never_marks_claimed_or_publishes_success() {
    const MAX: i64 = 9_007_199_254_740_991;
    for (balance, amounts) in [
        (37, vec![json!(-1)]),
        (37, vec![json!(1.5)]),
        (37, vec![json!("100")]),
        (37, vec![Value::Null]),
        (37, vec![json!(MAX + 1)]),
        (37, vec![json!(MAX), json!(1)]),
        (MAX, vec![json!(1)]),
    ] {
        let (state, room, tx, mut rx) = fixture().await;
        let now = Utc::now().timestamp_millis();
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["tuVi"] = json!(balance);
            ch["mail"] = json!(amounts
                .iter()
                .enumerate()
                .map(|(i, amount)| mail(
                    &format!("daoHoa:invalid-{i}"),
                    amount.clone(),
                    now + 60_000
                ))
                .collect::<Vec<_>>());
        }
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
        assert_eq!(state.db.read().await.characters[&1], before, "{amounts:?}");
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        rejected(&drain(&mut rx));
    }
}

#[tokio::test]
async fn quiz_mail_storage_failure_rolls_back_tu_vi_items_receipts_and_packets_then_retries() {
    let (state, room, tx, mut rx) = fixture().await;
    let now = Utc::now().timestamp_millis();
    let mut first = mail("daoHoa:atomic", json!(250), now + 60_000);
    first["items"] = json!([{"id":"hoiKhiDan","qty":2,"bound":true}]);
    first["linhThach"] = json!(10);
    state.db.write().await.characters.get_mut(&1).unwrap()["mail"] = json!([
        first,
        mail("daoHoa:atomic-second", json!(500), now + 60_000)
    ]);
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let bytes = tokio::fs::read(&path).await.unwrap();
    let live = serialize_room_state(&*room.read().await);
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(serialize_room_state(&*room.read().await), live);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
    rejected(&drain(&mut rx));
    tokio::fs::remove_dir(blocked).await.unwrap();
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    let claimed = state.db.read().await.characters[&1].clone();
    assert_eq!(claimed["tuVi"], 787);
    assert_eq!(
        claimed["linhThach"].as_i64().unwrap(),
        before["linhThach"].as_i64().unwrap() + 10
    );
    assert!(claimed["mail"]
        .as_array()
        .unwrap()
        .iter()
        .all(|mail| mail["claimed"] == true));
    assert_eq!(
        claimed["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["id"] == "hoiKhiDan" && item["bound"] == true)
            .map(|item| item["qty"].as_i64().unwrap())
            .sum::<i64>(),
        2
    );
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    assert_eq!(state.db.read().await.characters[&1], claimed);
}

#[tokio::test]
async fn quiz_tu_vi_claim_advances_layer_and_awards_normal_points_once() {
    let (state, room, tx, mut rx) = fixture().await;
    let now = Utc::now().timestamp_millis();
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["layer"] = json!(1);
        ch["tuVi"] = json!(0);
        state.recalculate_character_stats(ch);
        ch["tuVi"] = json!(ch["tuViReq"].as_i64().unwrap() - 1);
        ch["mail"] = json!([mail("daoHoa:layer-up", json!(1), now + 60_000)]);
    }
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    handle_client_message(
        &state,
        &room,
        "test",
        1,
        &tx,
        "mailClaim",
        json!({"id":"daoHoa:layer-up"}),
    )
    .await;
    let claimed = state.db.read().await.characters[&1].clone();
    assert_eq!(claimed["layer"], 2);
    assert_eq!(claimed["tuVi"], 0);
    assert_eq!(
        claimed["skillPoints"].as_i64().unwrap(),
        before["skillPoints"].as_i64().unwrap() + 1
    );
    assert_eq!(
        claimed["attrPoints"].as_i64().unwrap(),
        before["attrPoints"].as_i64().unwrap() + 4
    );
    assert!(
        claimed["stats"]["maxHp"].as_i64().unwrap() > before["stats"]["maxHp"].as_i64().unwrap()
    );
    assert!(drain(&mut rx)
        .iter()
        .any(|packet| packet["type"] == "me" && packet["data"]["layer"] == 2));
    handle_client_message(&state, &room, "test", 1, &tx, "mailClaimAll", json!({})).await;
    assert_eq!(state.db.read().await.characters[&1], claimed);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        durable_reward_state(&reopened.db.read().await.characters[&1]),
        durable_reward_state(&claimed)
    );
}
