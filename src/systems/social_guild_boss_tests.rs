use super::*;

async fn guild_state(count: u64, now: i64) -> Arc<AppState> {
    let state = crate::state::test_support::state();
    for aid in 1..=count {
        let mut ch = state
            .build_new_character(
                aid,
                &format!("BossRunner{aid}"),
                "thaiHu",
                &json!({}),
                "kim",
            )
            .await;
        ch["realm"] = json!(3);
        ch["layer"] = json!(1);
        ch["hp"] = json!(100);
        ch["map"] = json!(if aid == 1 { "lacPhong" } else { "vanKhe" });
        ch["instance"] = json!("");
        ch["x"] = json!(10. + aid as f64);
        ch["y"] = json!(20. + aid as f64);
        ch["guild"] = json!("shared-guild");
        ch["inventory"] = json!([]);
        state.db.write().await.characters.insert(aid, ch);
    }
    state
        .db
        .write()
        .await
        .guilds
        .push(json!({"id":"shared-guild","members":
            (1..=count).map(|aid|json!({"aid":aid,"rank":if aid==1{0}else{4},
                "since":now-2*86_400_000})).collect::<Vec<_>>()
        }));
    state
}

fn boss_room(
    run: &Value,
    players: Vec<(u64, mpsc::UnboundedSender<String>)>,
) -> Arc<RwLock<MapRoom>> {
    let players = players
        .into_iter()
        .map(|(aid, tx)| {
            let mut player = crate::state::test_support::player(aid, tx);
            player.session_id = format!("boss-{aid}");
            player.hp = 100;
            (player.session_id.clone(), player)
        })
        .collect();
    Arc::new(RwLock::new(MapRoom {
        room_id: format!(
            "room_{}_{}_1",
            run["map"].as_str().unwrap(),
            run["id"].as_str().unwrap()
        ),
        map_id: run["map"].as_str().unwrap().into(),
        line: 1,
        players,
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: Vec::new(),
        arena: None,
    }))
}

fn packets(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect()
}

fn quantity(ch: &Value, item: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|entry| entry["id"] == item)
        .map(|entry| entry["qty"].as_i64().unwrap_or(0))
        .sum()
}

#[tokio::test]
async fn guild_boss_shared_admission_retains_clock_budget_location_and_day_across_restart() {
    let now = chrono::Utc::now().timestamp_millis();
    let state = guild_state(4, now).await;
    let mut unauthorized = state.db.read().await.clone();
    assert!(begin(&state, &mut unauthorized, 2, "gboss", &json!({}), now).is_err());
    let own_back = state.db.read().await.characters[&2].clone();
    state
        .mutate_persisted(|db| begin(&state, db, 1, "gboss", &json!({}), now))
        .await
        .unwrap();
    let opened = state.db.read().await.characters[&1]["svActivity"].clone();
    state
        .mutate_persisted(|db| {
            db.guilds[0]["bossRun"]["hp"] = json!({"wave0m0":123});
            db.guilds[0]["bossRun"]["damage"] = json!({"wave0m0":{"1":456}});
            Ok(())
        })
        .await
        .unwrap();
    assert_eq!(
        state
            .mutate_persisted(|db| begin(&state, db, 2, "gboss", &json!({}), now + 1000))
            .await
            .unwrap(),
        vec![2]
    );
    let saved = state.db.read().await.clone();
    let joined = &saved.characters[&2];
    assert_eq!(joined["svActivity"]["id"], opened["id"]);
    assert_eq!(joined["svActivity"]["ends"], opened["ends"]);
    assert_eq!(joined["svActivity"]["hp"]["wave0m0"], 123);
    assert_eq!(joined["svActivity"]["damage"]["wave0m0"]["1"], 456);
    assert_eq!(joined["svActivity"]["back"]["map"], own_back["map"]);
    assert_eq!(joined["svActivity"]["back"]["x"], own_back["x"]);
    let map = joined["map"].as_str().unwrap();
    assert_eq!(joined["x"], state.maps[map]["spawn"][0]);
    assert_eq!(joined["y"], state.maps[map]["spawn"][1]);
    assert!(joined["x"].is_number() && joined["y"].is_number());
    assert_eq!(saved.characters[&1]["svActivity"]["members"], json!([1, 2]));
    assert_eq!(saved.guilds[0]["bossRun"]["members"], json!([1, 2]));
    assert!(saved.guilds[0]["bossRun"].get("back").is_none());
    assert_eq!(
        guild_boss_status(&saved, &saved.guilds[0], now + 1000),
        json!({"live":true,"today":true})
    );
    state
        .mutate_persisted(|db| begin(&state, db, 2, "gboss", &json!({}), now + 2000))
        .await
        .unwrap();
    assert_eq!(
        runs(&state.db.read().await.characters[&2], "tongMonThu", now),
        1
    );
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    let durable = reopened.db.read().await.clone();
    assert_eq!(
        durable.guilds[0]["bossRun"],
        state.db.read().await.guilds[0]["bossRun"]
    );
    state
        .mutate_persisted(|db| {
            let ch = db.characters.get_mut(&2).unwrap();
            finish(&state, ch, false, "quit", now + 3000)?;
            let run = ch["svActivity"].clone();
            close_empty_guild_boss(db, &run, now + 3000);
            Ok(())
        })
        .await
        .unwrap();
    assert!(state
        .mutate_persisted(|db| begin(&state, db, 2, "gboss", &json!({}), now + 4000))
        .await
        .is_err());
    state
        .mutate_persisted(|db| {
            let ch = db.characters.get_mut(&1).unwrap();
            finish(&state, ch, false, "quit", now + 5000)?;
            let run = ch["svActivity"].clone();
            close_empty_guild_boss(db, &run, now + 5000);
            Ok(())
        })
        .await
        .unwrap();
    let ended = state.db.read().await.clone();
    assert_eq!(
        guild_boss_status(&ended, &ended.guilds[0], now + 5000),
        json!({"live":false,"today":true})
    );
    assert!(state
        .mutate_persisted(|db| begin(&state, db, 1, "gboss", &json!({}), now + 6000))
        .await
        .is_err());
    assert!(state
        .mutate_persisted(|db| begin(&state, db, 1, "gboss", &json!({}), now + 86_400_000))
        .await
        .is_ok());
}

#[tokio::test]
async fn guild_boss_open_publish_and_vault_leave_obey_committed_native_protocol() {
    let now = chrono::Utc::now().timestamp_millis();
    let state = guild_state(2, now).await;
    let first_room = state.get_or_create_room("lacPhong", 1).await;
    let other_room = state.get_or_create_room("vanKhe", 1).await;
    let (tx1, mut rx1) = mpsc::unbounded_channel();
    let (tx2, mut rx2) = mpsc::unbounded_channel();
    first_room.write().await.players.insert(
        "test".into(),
        crate::state::test_support::player(1, tx1.clone()),
    );
    other_room
        .write()
        .await
        .players
        .insert("test".into(), crate::state::test_support::player(2, tx2));
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(handle(&state, 1, &tx1, "guildBoss", &json!({})).await);
    assert_eq!(*state.db.read().await, before);
    assert!(packets(&mut rx1)
        .iter()
        .all(|packet| packet["type"] != "travel" && packet["type"] != "guild"));
    assert!(packets(&mut rx2).is_empty());
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    assert!(handle(&state, 1, &tx1, "guildBoss", &json!({})).await);
    let own = packets(&mut rx1);
    let other = packets(&mut rx2);
    assert!(own
        .iter()
        .any(|p| p["type"] == "travel" && p["data"]["map"] == "matThat"));
    assert!(own
        .iter()
        .any(|p| p["type"] == "guild" && p["data"]["boss"]["live"] == true));
    assert!(other
        .iter()
        .any(|p| p["type"] == "guild" && p["data"]["boss"]["live"] == true));
    assert!(other.iter().all(|p| p["type"] != "travel"));
    assert!(
        !crate::systems::vault::handle(
            &state,
            &first_room,
            "test",
            1,
            &tx1,
            "vaultLeave",
            &json!({})
        )
        .await
    );
    assert!(packets(&mut rx1).is_empty());
    assert!(handle(&state, 1, &tx1, "vaultLeave", &json!({})).await);
    let own = packets(&mut rx1);
    let result = &own.iter().find(|p| p["type"] == "actResult").unwrap()["data"];
    assert_eq!(result["act"], "vault");
    assert_eq!(result["vault"], "tongMonThu");
    assert_eq!(result["won"], false);
    assert!(result["items"].is_array());
    assert!(result["sec"].is_number());
    assert!(own
        .iter()
        .any(|p| p["type"] == "travel" && p["data"]["map"] == "lacPhong"));
    assert!(packets(&mut rx2)
        .iter()
        .any(|p| p["type"] == "guild" && p["data"]["boss"] == json!({"live":false,"today":true})));
}

#[tokio::test]
async fn guild_boss_checkpoint_restart_and_final_reward_exclude_kicked_members_atomically() {
    let now = chrono::Utc::now().timestamp_millis();
    let state = guild_state(3, now).await;
    for aid in 1..=3 {
        state
            .mutate_persisted(|db| begin(&state, db, aid, "gboss", &json!({}), now))
            .await
            .unwrap();
    }
    let run = state.db.read().await.guilds[0]["bossRun"].clone();
    let (tx, mut rx) = mpsc::unbounded_channel();
    let room = boss_room(&run, vec![(1, tx.clone())]);
    tick_activities(&state, &room, now).await;
    let initial = packets(&mut rx);
    let hud = &initial.iter().find(|p| p["type"] == "vault").unwrap()["data"];
    assert_eq!(hud["id"], run["id"]);
    assert_eq!(hud["vault"], "tongMonThu");
    assert_eq!(hud["phase"], "boss");
    assert_eq!(hud["step"], 1);
    assert_eq!(hud["steps"], 1);
    assert_eq!(hud["members"], 3);
    let total = room.read().await.monsters["wave0m0"].max_hp;
    let quarter = total / 4;
    {
        let mut room = room.write().await;
        let boss = room.monsters.get_mut("wave0m0").unwrap();
        boss.hp = total - quarter * 2;
        boss.damage_contributors = HashMap::from([(1, quarter), (2, quarter)]);
    }
    tick_activities(&state, &room, now + 5001).await;
    packets(&mut rx);
    let snapshot = state.db.read().await.clone();
    assert_eq!(
        snapshot.guilds[0]["bossRun"]["hp"]["wave0m0"],
        total - quarter * 2
    );
    assert_eq!(
        snapshot.characters[&2]["svActivity"]["damage"]["wave0m0"]["1"],
        quarter
    );
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        reopened.db.read().await.guilds[0]["bossRun"],
        snapshot.guilds[0]["bossRun"]
    );
    let restarted = boss_room(&snapshot.guilds[0]["bossRun"], vec![(1, tx)]);
    tick_activities(&state, &restarted, now + 5002).await;
    {
        let mut room = restarted.write().await;
        let boss = room.monsters.get_mut("wave0m0").unwrap();
        assert_eq!(boss.hp, total - quarter * 2);
        assert_eq!(
            boss.damage_contributors,
            HashMap::from([(1, quarter), (2, quarter)])
        );
        boss.hp = 0;
        boss.damage_contributors.insert(1, total - quarter);
    }
    packets(&mut rx);
    state
        .mutate_persisted(|db| {
            db.guilds[0]["members"]
                .as_array_mut()
                .unwrap()
                .retain(|member| member["aid"] != 3);
            Ok(())
        })
        .await
        .unwrap();
    let before = state.db.read().await.clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    tick_activities(&state, &restarted, now + 6000).await;
    assert_eq!(*state.db.read().await, before);
    assert_eq!(restarted.read().await.monsters.len(), 1);
    assert!(packets(&mut rx).is_empty());
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    tick_activities(&state, &restarted, now + 6000).await;
    let saved = state.db.read().await.clone();
    for aid in [1, 2] {
        assert_eq!(saved.characters[&aid]["svActivity"]["result"], "win");
        assert!(quantity(&saved.characters[&aid], "cuongHoaThach") > 0);
    }
    assert_eq!(saved.characters[&3]["svActivity"]["result"], "guild");
    assert_eq!(quantity(&saved.characters[&3], "cuongHoaThach"), 0);
    assert_eq!(
        saved.liveops_state["guild:auction:v1"]["lots"][0]["eligible"],
        json!([1, 2])
    );
    assert_eq!(saved.guilds[0]["bossRun"]["result"], "win");
    let received = packets(&mut rx);
    let result = &received.iter().find(|p| p["type"] == "actResult").unwrap()["data"];
    assert_eq!(result["act"], "vault");
    assert_eq!(result["won"], true);
    assert_eq!(result["sec"], 6);
    assert!(
        (result["dmg"].as_f64().unwrap() - (total - quarter) as f64 / total as f64).abs() < 1e-8
    );
    tick_activities(&state, &restarted, now + 7000).await;
    assert_eq!(*state.db.read().await, saved);
    assert!(packets(&mut rx).is_empty());
}

#[tokio::test]
async fn guild_boss_disconnection_suspends_checkpoint_until_resume_or_deadline() {
    let now = chrono::Utc::now().timestamp_millis();
    let state = guild_state(1, now).await;
    state
        .mutate_persisted(|db| begin(&state, db, 1, "gboss", &json!({}), now))
        .await
        .unwrap();
    let run = state.db.read().await.guilds[0]["bossRun"].clone();
    let empty = boss_room(&run, vec![]);
    let before = state.db.read().await.clone();
    tick_activities(&state, &empty, now + 5000).await;
    assert_eq!(*state.db.read().await, before);
    let (tx, _rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx);
    player.hp = 100;
    empty
        .write()
        .await
        .players
        .insert(player.session_id.clone(), player);
    tick_activities(&state, &empty, now + 6000).await;
    assert!(!empty.read().await.monsters.is_empty());
    empty.write().await.players.clear();
    tick_activities(&state, &empty, now + 12_000).await;
    assert_eq!(
        state.db.read().await.characters[&1]["svActivity"]["settled"],
        false
    );
    tick_activities(&state, &empty, run["ends"].as_i64().unwrap()).await;
    let saved = state.db.read().await.clone();
    assert_eq!(saved.characters[&1]["svActivity"]["result"], "time");
    assert_eq!(saved.guilds[0]["bossRun"]["result"], "time");
    assert_eq!(quantity(&saved.characters[&1], "cuongHoaThach"), 0);
}

#[tokio::test]
async fn guild_boss_full_bag_keeps_whole_reward_in_one_committed_mail() {
    let now = chrono::Utc::now().timestamp_millis();
    let state = guild_state(1, now).await;
    {
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        let cap = crate::systems::inventory_smith::bag_capacity(&state, ch);
        let mut inventory = (0..cap - 1)
            .map(|i| json!({"uid":format!("full-{i}"),"id":"hoiKhiDan","qty":1,"locked":true}))
            .collect::<Vec<_>>();
        inventory.push(json!({"uid":"partial","id":"cuongHoaThach","qty":1}));
        ch["inventory"] = json!(inventory);
        ch["mail"] = json!([{"id":"previous-mail","claimed":false,"read":false,"items":[]}]);
    }
    state
        .mutate_persisted(|db| begin(&state, db, 1, "gboss", &json!({}), now))
        .await
        .unwrap();
    let before = state.db.read().await.clone();
    let run = before.guilds[0]["bossRun"].clone();
    let (tx, mut rx) = mpsc::unbounded_channel();
    let room = boss_room(&run, vec![(1, tx)]);
    tick_activities(&state, &room, now).await;
    packets(&mut rx);
    for boss in room.write().await.monsters.values_mut() {
        boss.hp = 0;
    }
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    tick_activities(&state, &room, now + 1000).await;
    assert_eq!(*state.db.read().await, before);
    assert!(packets(&mut rx).is_empty());
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    tick_activities(&state, &room, now + 1000).await;
    let saved = state.db.read().await.clone();
    let ch = &saved.characters[&1];
    assert_eq!(ch["svActivity"]["result"], "win");
    assert_eq!(ch["svActivity"]["rewardMail"], true);
    assert_eq!(ch["inventory"], before.characters[&1]["inventory"]);
    assert_eq!(quantity(ch, "cuongHoaThach"), 1, "no partial bag payout");
    assert_eq!(ch["mail"].as_array().unwrap().len(), 2);
    assert_eq!(ch["mail"][0], before.characters[&1]["mail"][0]);
    assert_eq!(ch["mail"][1]["items"], run["spec"]["reward"]);
    assert_eq!(
        ch["linhThach"].as_i64().unwrap(),
        before.characters[&1]["linhThach"].as_i64().unwrap()
            + (hourly_linh_thach(level(ch)) * 0.1).round() as i64
    );
    let received = packets(&mut rx);
    assert!(received
        .iter()
        .any(|p| p["type"] == "actResult" && p["data"]["mail"] == true));
    assert!(received
        .iter()
        .any(|p| p["type"] == "mail" && p["data"]["list"] == ch["mail"]));
    tick_activities(&state, &room, now + 2000).await;
    assert_eq!(*state.db.read().await, saved);
    assert!(packets(&mut rx).is_empty());
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(reopened.db.read().await.characters[&1]["mail"], ch["mail"]);
}
