use super::*;

#[tokio::test]
async fn campfire_wine_bonus_uses_same_map_party_drinkers_and_stops_at_real_expiry() {
    let f = fixture().await;
    for id in 1..=2 {
        let token = f.room.read().await.players[&format!("q{id}")]
            .auth_token
            .clone();
        let mut db = f.state.db.write().await;
        db.accounts.insert(
            format!("wine-{id}"),
            crate::state::AccountRecord {
                id,
                username: format!("wine-{id}"),
                password: "unused".into(),
                token,
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        let ch = db.characters.get_mut(&id).unwrap();
        ch["party"] = json!("wine-party");
        ch["svParty"] = json!({"id":"wine-party","members":[1,2]});
        ch["effects"] = json!([{"id":"nuNhiHong","until":f.start+3*RING_TICK}]);
    }
    tick(&f.state, &f.room, f.start).await;
    let before = f.state.db.read().await.characters[&1]["tuVi"]
        .as_i64()
        .unwrap();
    tick(&f.state, &f.room, f.start + RING_TICK).await;
    let gained = f.state.db.read().await.characters[&1]["tuVi"]
        .as_i64()
        .unwrap()
        - before;
    let base = activity_tuvi(0, 4. * RING_TICK as f64 / 60_000.);
    assert_eq!(gained, (base as f64 * 1.10).round() as i64);
    let before = f.state.db.read().await.characters[&1]["tuVi"]
        .as_i64()
        .unwrap();
    f.state
        .db
        .write()
        .await
        .accounts
        .get_mut("wine-2")
        .unwrap()
        .token = "rotated".into();
    tick(&f.state, &f.room, f.start + 2 * RING_TICK).await;
    assert_eq!(
        f.state.db.read().await.characters[&1]["tuVi"]
            .as_i64()
            .unwrap()
            - before,
        (base as f64 * 1.05).round() as i64
    );
    let before = f.state.db.read().await.characters[&1]["tuVi"]
        .as_i64()
        .unwrap();
    tick(&f.state, &f.room, f.start + 3 * RING_TICK).await;
    assert_eq!(
        f.state.db.read().await.characters[&1]["tuVi"]
            .as_i64()
            .unwrap()
            - before,
        base
    );
}

struct Fixture {
    state: Arc<AppState>,
    room: Arc<RwLock<MapRoom>>,
    tx: Vec<mpsc::UnboundedSender<String>>,
    rx: Vec<mpsc::UnboundedReceiver<String>>,
    start: i64,
}

async fn fixture() -> Fixture {
    let state = crate::state::test_support::state();
    let room = state.get_or_create_room(COURT, 1).await;
    room.write().await.room_id = format!("room_{COURT}_g1_1");
    let mut txs = Vec::new();
    let mut rxs = Vec::new();
    for id in 1..=2 {
        let (tx, rx) = mpsc::unbounded_channel();
        let sid = format!("q{id}");
        let mut p = crate::state::test_support::player(id, tx.clone());
        p.session_id = sid.clone();
        p.name = format!("Quiz{id}");
        p.guild = "g1".into();
        p.x = 24.;
        p.y = 18.;
        room.write().await.players.insert(sid.clone(), p);
        state.active_sessions.insert(id, sid);
        let mut ch = state.initial_char_template.clone();
        ch["name"] = json!(format!("Quiz{id}"));
        ch["guild"] = json!("g1");
        ch["map"] = json!(COURT);
        ch["instance"] = json!("g1");
        ch["x"] = json!(24.);
        ch["y"] = json!(18.);
        ch["realm"] = json!(0);
        ch["layer"] = json!(1);
        ch["tuVi"] = json!(0);
        ch["mail"] = json!([]);
        ch["inventory"] = json!([]);
        ch["wallet"] = json!({"ngoc":100,"khoa":100,"topupVnd":0});
        state.db.write().await.characters.insert(id, ch);
        txs.push(tx);
        rxs.push(rx);
    }
    state.db.write().await.guilds.push(json!({"id":"g1","name":"Đồng Đạo","members":[{"aid":1,"contribution":0,"total":0},{"aid":2,"contribution":0,"total":0}]}));
    let start = start_for(1_800_000_000_000);
    Fixture {
        state,
        room,
        tx: txs,
        rx: rxs,
        start,
    }
}

fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    let mut rows = Vec::new();
    while let Ok(s) = rx.try_recv() {
        rows.push(serde_json::from_str(&s).unwrap());
    }
    rows
}
fn packet(rows: &[Value], kind: &str) -> Value {
    rows.iter()
        .find(|r| r["type"] == kind)
        .unwrap_or_else(|| panic!("missing {kind}: {rows:?}"))["data"]
        .clone()
}
async fn send(f: &Fixture, aid: u64, msg: &str, data: Value, at: i64) {
    assert!(handle_at(&f.state, aid, &f.tx[aid as usize - 1], msg, &data, at).await);
}

#[tokio::test]
async fn automatic_transmission_obeys_level_gap_interval_receiver_cap_and_persisted_replay() {
    let f = fixture().await;
    f.state.db.write().await.characters.get_mut(&2).unwrap()["realm"] = json!(1);
    tick(&f.state, &f.room, f.start).await;
    tick(&f.state, &f.room, f.start + GAP - 1).await;
    assert!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["tcTake"]
            .is_null()
    );
    tick(&f.state, &f.room, f.start + GAP).await;
    let db = f.state.db.read().await;
    let r = &db.liveops_state[&key(f.start)];
    assert_eq!(r["participants"]["1"]["tcTake"], 1);
    assert_eq!(r["participants"]["2"]["tcGive"], 1);
    assert_eq!(r["guilds"]["g1"]["tcAt"], 1);
    let saved = r.clone();
    drop(db);
    tick(&f.state, &f.room, f.start + GAP + 1).await;
    assert_eq!(f.state.db.read().await.liveops_state[&key(f.start)], saved);
    let restored = AppState::load(f.state.base_dir.clone()).unwrap();
    assert_eq!(
        restored.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["tcTake"],
        1
    );
    tick(&f.state, &f.room, f.start + 2 * GAP).await;
    tick(&f.state, &f.room, f.start + 3 * GAP).await;
    let db = f.state.db.read().await;
    assert_eq!(
        db.liveops_state[&key(f.start)]["participants"]["1"]["tcTake"],
        2
    );
    assert_eq!(
        db.liveops_state[&key(f.start)]["participants"]["2"]["tcGive"],
        2
    );
}

#[tokio::test]
async fn automatic_transmission_excludes_matching_nonempty_current_session_machine_keys() {
    let f = fixture().await;
    f.state.db.write().await.characters.get_mut(&2).unwrap()["realm"] = json!(1);
    f.state
        .session_devices
        .insert("q1".into(), "machine-a".into());
    f.state
        .session_devices
        .insert("q2".into(), "machine-a".into());
    tick(&f.state, &f.room, f.start).await;
    tick(&f.state, &f.room, f.start + GAP).await;
    assert!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["tcTake"]
            .is_null()
    );
    // A missing key is not proof of a shared device, matching public Ao.
    f.state.session_devices.remove("q2");
    tick(&f.state, &f.room, f.start + 2 * GAP).await;
    assert_eq!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["tcTake"],
        1
    );
    // Stale-session metadata must not block the current, distinct session.
    f.state
        .session_devices
        .insert("q1-old".into(), "machine-b".into());
    f.state
        .session_devices
        .insert("q2".into(), "machine-b".into());
    tick(&f.state, &f.room, f.start + 3 * GAP).await;
    let db = f.state.db.read().await;
    assert_eq!(
        db.liveops_state[&key(f.start)]["participants"]["1"]["tcTake"],
        2
    );
    assert_eq!(
        db.liveops_state[&key(f.start)]["participants"]["2"]["tcGive"],
        2
    );
}

#[tokio::test]
async fn fire_status_uses_live_position_and_real_transmission_eligibility() {
    let mut f = fixture().await;
    f.state.db.write().await.characters.get_mut(&2).unwrap()["realm"] = json!(1);
    send(&f, 1, "daoHoaInfo", json!({}), f.start).await;
    let status = packet(&drain(&mut f.rx[0]), "daoHoa");
    assert_eq!(status["near"], true);
    assert_eq!(status["tcUp"], true);
    assert_eq!(status["tcDown"], false);
    send(&f, 2, "daoHoaInfo", json!({}), f.start).await;
    assert_eq!(packet(&drain(&mut f.rx[1]), "daoHoa")["tcDown"], true);
    // The database still says (24,18); the physical room already moved away.
    f.room.write().await.players.get_mut("q2").unwrap().x = 50.;
    send(&f, 1, "daoHoaInfo", json!({}), f.start + 1).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "daoHoa")["tcUp"], false);
    send(&f, 2, "daoHoaInfo", json!({}), f.start + 1).await;
    assert_eq!(packet(&drain(&mut f.rx[1]), "daoHoa")["near"], false);
    {
        let mut room = f.room.write().await;
        let other = room.players.get_mut("q2").unwrap();
        other.x = 24.;
        other.hp = 0;
    }
    send(&f, 1, "daoHoaInfo", json!({}), f.start + 2).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "daoHoa")["tcUp"], false);
    f.room.write().await.players.get_mut("q2").unwrap().hp = 100;
    f.state.session_devices.insert("q1".into(), "same".into());
    f.state.session_devices.insert("q2".into(), "same".into());
    send(&f, 1, "daoHoaInfo", json!({}), f.start + 3).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "daoHoa")["tcUp"], false);
    f.state.session_devices.remove("q2");
    f.state.active_sessions.insert(2, "q2-replaced".into());
    send(&f, 1, "daoHoaInfo", json!({}), f.start + 4).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "daoHoa")["tcUp"], false);
}

#[tokio::test]
async fn quiz_is_scheduled_catalog_based_and_does_not_reveal_answer_or_score_early() {
    let mut f = fixture().await;
    send(&f, 1, "daoHoaInfo", json!({}), f.start - 1).await;
    let rows = drain(&mut f.rx[0]);
    assert_eq!(packet(&rows, "daoHoa")["phase"], "announce");
    assert!(packet(&rows, "quiz").is_null());
    send(&f, 1, "daoHoaInfo", json!({}), f.start + FIRST).await;
    let rows = drain(&mut f.rx[0]);
    let q = packet(&rows, "quiz");
    assert_eq!(q["idx"], 0);
    assert_eq!(q["of"], 5);
    assert_eq!(q["refs"].as_array().unwrap().len(), 4);
    assert_eq!(q["endsAt"], f.start + FIRST + WINDOW);
    assert!(q.get("answer").is_none());
    let correct = f.state.db.read().await.liveops_state[&key(f.start)]["questions"][0]["answer"]
        .as_u64()
        .unwrap();
    send(
        &f,
        1,
        "quizAnswer",
        json!({"i":0,"pick":correct,"correct":999,"ms":0,"tuVi":99999999}),
        f.start + FIRST + 1234,
    )
    .await;
    let answered = packet(&drain(&mut f.rx[0]), "quiz");
    assert_eq!(answered["picked"], correct);
    assert_eq!(answered["correct"], 0);
    assert!(answered.get("answer").is_none());
    assert!(answered["board"].as_array().unwrap().is_empty());
    assert_eq!(f.state.db.read().await.characters[&1]["tuVi"], 0);
    // Reconnect/readback preserves the pick without leaking correctness.
    let restored = AppState::load(f.state.base_dir.clone()).unwrap();
    let db = restored.db.read().await;
    let r = &db.liveops_state[&key(f.start)];
    assert_eq!(quiz_view(r, 1, f.start + FIRST + 5000)["picked"], correct);
    assert!(quiz_view(r, 1, f.start + FIRST + 5000)
        .get("answer")
        .is_none());
    drop(db);
    send(&f, 1, "daoHoaInfo", json!({}), f.start + FIRST + WINDOW).await;
    let revealed = packet(&drain(&mut f.rx[0]), "quiz");
    assert_eq!(revealed["answer"], correct);
    assert_eq!(revealed["correct"], 1);
    assert_eq!(revealed["board"][0]["ms"], 1234);
}

#[tokio::test]
async fn quiz_checks_clock_question_index_pick_membership_instance_and_live_session() {
    let mut f = fixture().await;
    send(&f, 1, "daoHoaInfo", json!({}), f.start).await;
    drain(&mut f.rx[0]);
    for (data, now) in [
        (json!({"i":0,"pick":0}), f.start + FIRST - 1),
        (json!({"i":1,"pick":0}), f.start + FIRST),
        (json!({"i":0,"pick":4}), f.start + FIRST),
        (json!({"i":0,"pick":1.5}), f.start + FIRST),
        (json!({"i":0,"pick":0}), f.start + FIRST + WINDOW),
    ] {
        send(&f, 1, "quizAnswer", data, now).await;
        assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    }
    f.state.db.write().await.characters.get_mut(&1).unwrap()["instance"] = json!("other");
    send(
        &f,
        1,
        "quizAnswer",
        json!({"i":0,"pick":0}),
        f.start + FIRST + 1,
    )
    .await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    f.state.db.write().await.characters.get_mut(&1).unwrap()["instance"] = json!("g1");
    f.state.db.write().await.guilds[0]["members"] = json!([{"aid":2}]);
    send(
        &f,
        1,
        "quizAnswer",
        json!({"i":0,"pick":0}),
        f.start + FIRST + 2,
    )
    .await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    f.state.active_sessions.insert(1, "new".into());
    send(
        &f,
        1,
        "quizAnswer",
        json!({"i":0,"pick":0}),
        f.start + FIRST + 3,
    )
    .await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    assert!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["answers"]
            .as_object()
            .unwrap()
            .is_empty()
    );
}

#[tokio::test]
async fn quiz_answer_replay_is_immutable_and_failed_commit_can_retry_without_duplicates() {
    let mut f = fixture().await;
    send(&f, 1, "daoHoaInfo", json!({}), f.start).await;
    drain(&mut f.rx[0]);
    let at = f.start + FIRST + 120;
    let obstruction = f.state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&obstruction).unwrap();
    send(&f, 1, "quizAnswer", json!({"i":0,"pick":2}), at).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    assert!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["answers"]
            .as_object()
            .unwrap()
            .is_empty()
    );
    std::fs::remove_dir(obstruction).unwrap();
    send(&f, 1, "quizAnswer", json!({"i":0,"pick":2}), at).await;
    drain(&mut f.rx[0]);
    let saved = f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]
        ["answers"]
        .clone();
    send(&f, 1, "quizAnswer", json!({"i":0,"pick":2}), at + 1).await;
    drain(&mut f.rx[0]);
    assert_eq!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["answers"],
        saved
    );
    send(&f, 1, "quizAnswer", json!({"i":0,"pick":1}), at + 2).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    assert_eq!(
        f.state.db.read().await.liveops_state[&key(f.start)]["participants"]["1"]["answers"],
        saved
    );
}

#[tokio::test]
async fn quiz_end_sends_pending_mail_once_with_perfect_and_top_rewards_and_restores_after_restart()
{
    let mut f = fixture().await;
    for id in 1..=2 {
        send(&f, id, "daoHoaInfo", json!({}), f.start).await;
        drain(&mut f.rx[id as usize - 1]);
    }
    for i in 0..QUESTIONS {
        let right = f.state.db.read().await.liveops_state[&key(f.start)]["questions"][i]["answer"]
            .as_u64()
            .unwrap();
        send(
            &f,
            1,
            "quizAnswer",
            json!({"i":i,"pick":right}),
            question_at(f.start, i) + 100,
        )
        .await;
        send(
            &f,
            2,
            "quizAnswer",
            json!({"i":i,"pick":right}),
            question_at(f.start, i) + 200,
        )
        .await;
        drain(&mut f.rx[0]);
        drain(&mut f.rx[1]);
    }
    let obstruction = f.state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&obstruction).unwrap();
    tick(&f.state, &f.room, f.start + DURATION).await;
    assert!(f.state.db.read().await.characters[&1]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    assert_eq!(
        f.state.db.read().await.liveops_state[&key(f.start)]["settled"],
        false
    );
    assert!(drain(&mut f.rx[0]).is_empty());
    std::fs::remove_dir(obstruction).unwrap();
    tick(&f.state, &f.room, f.start + DURATION).await;
    let rows = drain(&mut f.rx[0]);
    assert!(!packet(&rows, "mail")["list"].as_array().unwrap().is_empty());
    let db = f.state.db.read().await;
    let rule = &db.liveops_state[&key(f.start)]["participants"]["1"]["reward"];
    let expected = rule["per"].as_i64().unwrap() * 5
        + rule["all"].as_i64().unwrap()
        + rule["top"][0].as_i64().unwrap();
    assert_eq!(db.characters[&1]["mail"][0]["tuVi"], expected);
    assert_eq!(db.characters[&1]["mail"][0]["claimed"], false);
    assert_eq!(db.characters[&1]["tuVi"], 0);
    assert_eq!(db.guilds[0]["members"][0]["contribution"], 100);
    assert_eq!(db.characters[&2]["mail"][0]["daoHoa"]["rank"], 2);
    drop(db);
    // Claim/delete cannot cause another settlement: durable receipt is round-owned.
    f.state.db.write().await.characters.get_mut(&1).unwrap()["mail"] = json!([]);
    tick(&f.state, &f.room, f.start + DURATION + 1000).await;
    assert!(f.state.db.read().await.characters[&1]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    let restored = AppState::load(f.state.base_dir.clone()).unwrap();
    let db = restored.db.read().await;
    assert_eq!(db.liveops_state[&key(f.start)]["settled"], true);
    assert_eq!(db.characters[&2]["mail"].as_array().unwrap().len(), 1);
}

#[tokio::test]
async fn stoke_and_ring_gain_use_real_wallet_bonus_clock_and_live_position() {
    let mut f = fixture().await;
    tick(&f.state, &f.room, f.start).await;
    drain(&mut f.rx[0]);
    drain(&mut f.rx[1]);
    send(
        &f,
        1,
        "daoHoaStoke",
        json!({"bonus":1,"cost":0,"gained":999999}),
        f.start + 1,
    )
    .await;
    let rows = drain(&mut f.rx[0]);
    assert_eq!(packet(&rows, "wallet")["khoa"], 70);
    assert_eq!(packet(&rows, "daoHoa")["bonus"], 0.05);
    send(&f, 1, "daoHoaStoke", json!({}), f.start + 2).await;
    drain(&mut f.rx[0]);
    assert_eq!(f.state.db.read().await.characters[&1]["wallet"]["khoa"], 70);
    tick(&f.state, &f.room, f.start + RING_TICK).await;
    let db = f.state.db.read().await;
    let base = activity_tuvi(0, 4. * RING_TICK as f64 / 60_000.);
    assert_eq!(
        db.characters[&1]["tuVi"],
        (base as f64 * 1.05).round() as i64
    );
    let gain = db.characters[&1]["tuVi"].clone();
    drop(db);
    tick(&f.state, &f.room, f.start + RING_TICK + 1).await;
    assert_eq!(f.state.db.read().await.characters[&1]["tuVi"], gain);
    f.room.write().await.players.get_mut("q1").unwrap().x = 50.;
    tick(&f.state, &f.room, f.start + 2 * RING_TICK).await;
    assert_eq!(f.state.db.read().await.characters[&1]["tuVi"], gain);
    // A replaced session starts its observation interval without offline catch-up.
    {
        let mut room = f.room.write().await;
        let mut p = room.players.remove("q1").unwrap();
        p.session_id = "q1-new".into();
        p.x = 24.;
        room.players.insert("q1-new".into(), p);
    }
    f.state.active_sessions.insert(1, "q1-new".into());
    tick(&f.state, &f.room, f.start + 10 * RING_TICK).await;
    assert_eq!(f.state.db.read().await.characters[&1]["tuVi"], gain);
    tick(&f.state, &f.room, f.start + 11 * RING_TICK).await;
    assert!(
        f.state.db.read().await.characters[&1]["tuVi"]
            .as_i64()
            .unwrap()
            > gain.as_i64().unwrap()
    );
}

#[tokio::test]
async fn court_join_rechecks_live_and_saved_free_state_without_mutation_or_travel() {
    let mut f = fixture().await;
    let at = f.start - 600_000;
    for action in ["breakthrough", "tribulation", "dead"] {
        f.room.write().await.players.get_mut("q1").unwrap().action = action.into();
        let saved = f.state.db.read().await.characters[&1].clone();
        send(&f, 1, "daoHoaJoin", json!({}), at).await;
        let rows = drain(&mut f.rx[0]);
        assert_eq!(packet(&rows, "toast")["kind"], "error");
        assert!(!rows.iter().any(|r| r["type"] == "travel"));
        assert_eq!(f.state.db.read().await.characters[&1], saved);
    }
    f.room.write().await.players.get_mut("q1").unwrap().action = "idle".into();
    for (field, value) in [
        ("trial", json!(true)),
        ("trial", json!({"kind":"realm"})),
        ("_sectTrial", json!({"v":1})),
        ("action", json!("breakthrough")),
        ("action", json!("tribulation")),
        ("hp", json!(0)),
    ] {
        let original = f.state.db.read().await.characters[&1].clone();
        f.state.db.write().await.characters.get_mut(&1).unwrap()[field] = value;
        let saved = f.state.db.read().await.characters[&1].clone();
        send(&f, 1, "daoHoaJoin", json!({}), at).await;
        let rows = drain(&mut f.rx[0]);
        assert_eq!(packet(&rows, "toast")["kind"], "error");
        assert!(!rows.iter().any(|r| r["type"] == "travel"));
        assert_eq!(f.state.db.read().await.characters[&1], saved);
        // Public Info remains an `any` action while the Join gate rejects.
        send(&f, 1, "daoHoaInfo", json!({}), at).await;
        packet(&drain(&mut f.rx[0]), "daoHoa");
        f.state.db.write().await.characters.insert(1, original);
    }
    send(&f, 1, "daoHoaJoin", json!({}), at).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "travel")["map"], COURT);
}

#[tokio::test]
async fn court_join_is_canonical_travel_and_custom_bank_is_validated_without_public_answer_packets()
{
    let mut f = fixture().await;
    send(
        &f,
        1,
        "daoHoaJoin",
        json!({"guild":"other","map":"admin"}),
        f.start - 600_000,
    )
    .await;
    let rows = drain(&mut f.rx[0]);
    let travel = packet(&rows, "travel");
    assert_eq!(travel["map"], COURT);
    assert_eq!(travel["instance"], "g1");
    let db = f.state.db.read().await;
    assert!(valid_courtyard(&db, &db.characters[&1], "g1"));
    assert!(!valid_courtyard(&db, &db.characters[&1], "other"));
    drop(db);
    let invalid = json!({"bank":vec![json!({"text":"Q","refs":["A","A","B","C"],"answer":9});5]});
    f.state
        .db
        .write()
        .await
        .liveops_state
        .insert(CONFIG.into(), invalid);
    send(&f, 1, "daoHoaInfo", json!({}), f.start).await;
    assert_eq!(packet(&drain(&mut f.rx[0]), "toast")["kind"], "error");
    assert!(!f
        .state
        .db
        .read()
        .await
        .liveops_state
        .contains_key(&key(f.start)));
}
