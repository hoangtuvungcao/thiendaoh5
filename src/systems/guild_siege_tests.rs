use super::*;

fn saturday() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-28T14:00:00Z")
        .unwrap()
        .timestamp_millis()
}
async fn fixture() -> (Arc<AppState>, PersistentDb) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    for aid in 1..=4 {
        let mut ch = state
            .build_new_character(aid, &format!("Player{aid}"), "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(3);
        ch["layer"] = json!(3);
        ch["guild"] = json!(format!("g{aid}"));
        ch["map"] = json!("lacPhong");
        ch["instance"] = json!("");
        ch["line"] = json!(1);
        ch["x"] = json!(20.);
        ch["y"] = json!(20.);
        ch["inventory"] = json!([{ "id":"phaTranLoi","qty":4},{"id":"hoMachPhu","qty":4},{"id":"chienKy","qty":3}]);
        db.characters.insert(aid, ch);
        db.guilds.push(json!({"id":format!("g{aid}"),"name":format!("Guild{aid}"),"emblem":"rong","exp":6000,"members":[{"aid":aid,"rank":0,"contribution":0,"total":0}]}));
    }
    (state, db)
}
fn room(map: &str, terr: &str, players: Vec<PlayerRoomEntity>) -> MapRoom {
    MapRoom {
        room_id: format!("room_{map}_{terr}_1"),
        map_id: map.into(),
        line: 1,
        players: players
            .into_iter()
            .map(|p| (p.session_id.clone(), p))
            .collect(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: Vec::new(),
        arena: None,
    }
}
fn player(aid: u64, x: f64, y: f64) -> PlayerRoomEntity {
    let (tx, _rx) = mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(aid, tx);
    p.session_id = format!("s{aid}");
    p.x = x;
    p.y = y;
    p
}

#[test]
fn schedule_uses_vietnam_tuesday_thursday_saturday_and_locks_five_minutes_early() {
    let t = saturday();
    assert_eq!(schedule(t).phase, "live");
    assert_eq!(schedule(t).start, t);
    assert_eq!(schedule(t - 300001).phase, "idle");
    assert_eq!(schedule(t - 300000).phase, "announce");
    assert_eq!(schedule(t + DURATION - 1).phase, "live");
    assert_eq!(schedule(t + DURATION).phase, "idle");
    assert_eq!(schedule(t + DURATION).start, t + 3 * DAY);
}

#[tokio::test]
async fn declarations_enforce_rank_experience_ladder_capacity_switch_and_lock() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    assert!(transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"toLong"}),
        t - 600000
    )
    .is_err());
    for aid in 1..=3 {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeDeclare",
            &json!({"terr":"thanhLong"}),
            t - 600000,
        )
        .unwrap();
    }
    assert!(transaction(
        &state,
        &mut db,
        4,
        "siegeDeclare",
        &json!({"terr":"thanhLong"}),
        t - 600000
    )
    .is_err());
    transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"bachHo"}),
        t - 600000,
    )
    .unwrap();
    assert!(!board(&db)["attackers"]["thanhLong"]
        .as_array()
        .unwrap()
        .contains(&json!("g1")));
    assert_eq!(board(&db)["attackers"]["bachHo"], json!(["g1"]));
    assert!(transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":null}),
        t - 300000
    )
    .is_err());
    db.guilds[0]["exp"] = json!(5999);
    assert!(transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"bachHo"}),
        t - 600000
    )
    .is_err());
}

#[tokio::test]
async fn join_uses_raw_territory_and_canonical_camp_and_preserves_safe_return() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"thanhLong"}),
        t - 600000,
    )
    .unwrap();
    let out = transaction(
        &state,
        &mut db,
        1,
        "siegeJoin",
        &json!({"terr":"thanhLong","x":9999,"y":9999}),
        t - 300000,
    )
    .unwrap();
    assert_eq!(out["travel"]["map"], "siegeCamp");
    assert_eq!(out["travel"]["instance"], "thanhLong");
    assert_eq!(
        out["travel"]["x"],
        state.maps["siegeCamp"]["siege"]["camps"][0][0]
    );
    assert!(valid_instance(
        &state,
        &db,
        &db.characters[&1],
        "siegeCamp",
        "thanhLong",
        t
    ));
    assert!(!valid_instance(
        &state,
        &db,
        &db.characters[&1],
        "siegeCamp",
        "bachHo",
        t
    ));
    db.guilds[0]["members"] = json!([]);
    assert!(!valid_instance(
        &state,
        &db,
        &db.characters[&1],
        "siegeCamp",
        "thanhLong",
        t
    ));
    assert!(leave(&state, &mut db, 1, t).unwrap());
    assert_eq!(db.characters[&1]["map"], "lacPhong");
    assert_eq!(db.characters[&1]["x"], 20.);
    assert!(db.characters[&1]["svSiege"].is_null());
}

#[test]
fn winner_ties_and_one_territory_capacity_follow_public_rule() {
    let battle = |prev: &str, thien: &str, dia: &str, nhan: &str| json!({"prev":prev,"dmg":{"a":10,"b":20},"structs":[{"kind":"pillar","key":"thien","owner":thien},{"kind":"pillar","key":"dia","owner":dia},{"kind":"pillar","key":"nhan","owner":nhan}]});
    assert_eq!(candidates(&battle("b", "a", "b", "c"))[0], "a");
    let old = json!({"toLong":"a","thanhKhau":"a"});
    let battles = json!({"toLong":battle("a","a","a","a"),"thanhKhau":battle("a","a","b","a"),"thanhLong":battle("c","a","a","a")});
    let winners = resolve_owners(&old, &battles);
    assert_eq!(winners["toLong"], "a");
    assert_eq!(winners["thanhKhau"], "a");
    assert!(winners["thanhLong"].is_null());
    let new_top = json!({"toLong":battle("b","a","a","a"),"thanhKhau":battle("b","a","b","a")});
    let winners = resolve_owners(&json!({"toLong":"b"}), &new_top);
    assert_eq!(winners["toLong"], "a");
    assert_eq!(winners["thanhKhau"], "b");
}

#[tokio::test]
async fn structure_capture_uses_accumulated_real_damage_resets_and_has_no_loot() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    for aid in 1..=2 {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeDeclare",
            &json!({"terr":"thanhLong"}),
            t - 600000,
        )
        .unwrap();
    }
    for aid in 1..=2 {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeJoin",
            &json!({"terr":"thanhLong"}),
            t,
        )
        .unwrap();
    }
    let mut room = room(
        "siegeCamp",
        "thanhLong",
        vec![player(1, 28., 23.), player(2, 28., 23.)],
    );
    sync_room(&state, &mut db, &mut room, "thanhLong", t).unwrap();
    let id = "siege:thanhLong:pillar:thien";
    let max = room.monsters[id].max_hp;
    assert_eq!(room.monsters[id].tu_vi, 0);
    assert_eq!(room.monsters[id].linh_thach, (0, 0));
    record_structure_damage(&state, &mut db, &mut room, 1, id, max * 3 / 4, t).unwrap();
    record_structure_damage(&state, &mut db, &mut room, 2, id, max, t + 1).unwrap();
    assert_eq!(
        board(&db)["active"]["battles"]["thanhLong"]["structs"][0]["owner"],
        "g1"
    );
    assert_eq!(room.monsters[id].hp, max);
    assert!(!allow_monster_damage(&db, &room, 1, id, t + 2));
    assert!(allow_monster_damage(&db, &room, 2, id, t + 2));
    record_structure_damage(&state, &mut db, &mut room, 2, id, max, t + 2).unwrap();
    assert_eq!(
        board(&db)["active"]["battles"]["thanhLong"]["structs"][0]["owner"],
        "g2"
    );
}

#[tokio::test]
async fn kit_failure_does_not_consume_and_success_enforces_cooldown_and_cap() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"thanhLong"}),
        t - 600000,
    )
    .unwrap();
    transaction(
        &state,
        &mut db,
        1,
        "siegeJoin",
        &json!({"terr":"thanhLong"}),
        t,
    )
    .unwrap();
    let mut room = room("siegeCamp", "thanhLong", vec![player(1, 28., 23.)]);
    sync_room(&state, &mut db, &mut room, "thanhLong", t).unwrap();
    assert!(room_transaction(
        &state,
        &mut db,
        &mut room,
        1,
        "siegeUse",
        &json!({"id":"hoMachPhu"}),
        t
    )
    .is_err());
    assert_eq!(item_count(&db.characters[&1], "hoMachPhu"), 4);
    room_transaction(
        &state,
        &mut db,
        &mut room,
        1,
        "siegeUse",
        &json!({"id":"phaTranLoi"}),
        t,
    )
    .unwrap();
    assert_eq!(item_count(&db.characters[&1], "phaTranLoi"), 3);
    assert!(room_transaction(
        &state,
        &mut db,
        &mut room,
        1,
        "siegeUse",
        &json!({"id":"phaTranLoi"}),
        t + 1
    )
    .is_err());
    for n in 1..3 {
        room_transaction(
            &state,
            &mut db,
            &mut room,
            1,
            "siegeUse",
            &json!({"id":"phaTranLoi"}),
            t + n * 20000,
        )
        .unwrap();
    }
    assert!(room_transaction(
        &state,
        &mut db,
        &mut room,
        1,
        "siegeUse",
        &json!({"id":"phaTranLoi"}),
        t + 60000
    )
    .is_err());
    assert_eq!(item_count(&db.characters[&1], "phaTranLoi"), 1);
}

#[tokio::test]
async fn settlement_is_idempotent_with_membership_rewards_and_immutable_report() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    db.guilds[0]["members"][0]["since"] = json!(t - 2 * DAY);
    transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"thanhLong"}),
        t - 600000,
    )
    .unwrap();
    transaction(
        &state,
        &mut db,
        1,
        "siegeJoin",
        &json!({"terr":"thanhLong"}),
        t,
    )
    .unwrap();
    let mut room = room("siegeCamp", "thanhLong", vec![player(1, 28., 23.)]);
    sync_room(&state, &mut db, &mut room, "thanhLong", t).unwrap();
    let id = "siege:thanhLong:pillar:thien";
    let hp = room.monsters[id].max_hp;
    record_structure_damage(&state, &mut db, &mut room, 1, id, hp, t).unwrap();
    transaction(&state, &mut db, 1, "siegeInfo", &json!({}), t + DURATION).unwrap();
    assert_eq!(board(&db)["owners"]["thanhLong"], "g1");
    assert_eq!(db.guilds[0]["exp"], 7500);
    assert_eq!(db.guilds[0]["members"][0]["contribution"], 150);
    let lots = db.liveops_state["guild:auction:v1"]["lots"]
        .as_array()
        .unwrap();
    let ids = db.guilds[0]["siegeLotIds"][t.to_string()]
        .as_array()
        .unwrap();
    assert_eq!(ids.len(), 4);
    assert_eq!(lots.len(), ids.len());
    assert!(lots.iter().all(|lot| lot["source"] == "siege"
        && lot["eligible"] == json!([1])
        && ids.contains(&lot["id"])));
    assert_eq!(
        db.characters[&1]["siegeRewards"][t.to_string()]["kills"].as_f64(),
        Some(1350.)
    );
    let previous = db.clone();
    transaction(
        &state,
        &mut db,
        1,
        "siegeInfo",
        &json!({}),
        t + DURATION + 1000,
    )
    .unwrap();
    assert_eq!(db, previous);
    assert_eq!(info(&db, 1, t + DURATION)["last"]["mine"]["won"], true);
    assert!(!valid_instance(
        &state,
        &db,
        &db.characters[&1],
        "siegeCamp",
        "thanhLong",
        t + DURATION
    ));
}

#[tokio::test]
async fn tower_death_cleans_combat_state_once_and_releases_packets_only_after_commit() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    let terr = "thanhKhau";
    let mut b = fresh_board();
    b["owners"] = json!({"thanhLong":"g1","thanhKhau":"g2"});
    db.liveops_state.insert(BOARD.into(), b);
    transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":terr}),
        t - 600000,
    )
    .unwrap();
    transaction(&state, &mut db, 1, "siegeJoin", &json!({"terr":terr}), t).unwrap();
    let b = board(&db);
    let tower = b["active"]["battles"][terr]["structs"]
        .as_array()
        .unwrap()
        .iter()
        .find(|s| s["kind"] == "tower")
        .unwrap();
    let (x, y) = (tower["x"].as_f64().unwrap(), tower["y"].as_f64().unwrap());
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut p = player(1, x, y);
    p.tx = tx.clone();
    p.hp = 1;
    p.auto_combat = true;
    p.meditate = true;
    p.target_id = Some("target".into());
    p.effects.insert(
        "poison".into(),
        serde_json::from_value(json!({"id":"poison","until":t+60_000,"stacks":1})).unwrap(),
    );
    let mut room = room("siegeTown", terr, vec![p]);
    assert!(!safe(&state, &room, &room.players["s1"]));
    state.active_sessions.insert(1, "s1".into());
    let ch = db.characters.get_mut(&1).unwrap();
    ch["hp"] = json!(1);
    ch["autoCombat"] = json!(true);
    ch["targetId"] = json!("target");
    ch["effects"] = json!({"poison":{"id":"poison","until":t+60_000,"stacks":1}});
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, pending| tick(
            &state, db, pending, terr, t
        ))
        .await
        .is_err()
    );
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.players["s1"].hp, 1);
    assert!(room.players["s1"].meditate);
    assert!(rx.try_recv().is_err());
    tokio::fs::remove_dir(&blocked).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, pending| {
        tick(&state, db, pending, terr, t)
    })
    .await
    .unwrap();
    let p = &room.players["s1"];
    assert_eq!(p.hp, 0);
    assert_eq!(p.action, "dead");
    assert!(!p.meditate && !p.auto_combat && p.target_id.is_none() && p.effects.is_empty());
    let db = state.db.read().await;
    assert_eq!(db.characters[&1]["hp"], 0);
    assert_eq!(db.characters[&1]["effects"], json!({}));
    assert_eq!(
        board(&db)["active"]["battles"][terr]["members"]["1"]["deaths"],
        1
    );
    drop(db);
    let mut deaths = 0;
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        if packet["type"] == "died" {
            deaths += 1;
            assert_eq!(packet["data"]["mon"], tower["mob"]);
            assert_eq!(packet["data"]["lost"], 0);
        }
    }
    assert_eq!(deaths, 1);
    crate::ws::commit_room_change(&state, &mut room, |db, pending| {
        tick(&state, db, pending, terr, t + 2000)
    })
    .await
    .unwrap();
    assert_eq!(
        board(&*state.db.read().await)["active"]["battles"][terr]["members"]["1"]["deaths"],
        1
    );
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "died");
    }
}

#[test]
fn stochastic_drop_resolver_matches_public_source_for_all_levels_elements_and_boundaries() {
    let script = r#"const m=await import('./web/src/game/data/activityDrops.js');let rows=[];for(let level=0;level<=250;level++){for(const el of ['kim','moc','thuy','hoa','tho']){for(const kills of [650,900,1350,2025]){for(const roll of [0,.1,.16333333333333336,.46666666666666673,.9999999999999999]){rows.push([level,el,kills,roll,m.f('siege',level,kills,()=>roll,el,0)]);}}}}console.log(JSON.stringify(rows));"#;
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node source contract test");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
    for row in rows.as_array().unwrap() {
        let level = row[0].as_i64().unwrap();
        let kills = row[2].as_i64().unwrap();
        let roll = row[3].as_f64().unwrap();
        assert_eq!(
            siege_drops(level, kills, || roll),
            *row[4].as_array().unwrap(),
            "level={level} el={} kills={kills} roll={roll}",
            row[1]
        );
    }
}

#[tokio::test]
async fn closed_gates_block_complete_move_segments_and_only_defending_leader_opens_them() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    let mut b = fresh_board();
    b["owners"]["thanhLong"] = json!("g1");
    b["owners"]["thanhKhau"] = json!("g2");
    db.liveops_state.insert(BOARD.into(), b);
    transaction(
        &state,
        &mut db,
        1,
        "siegeDeclare",
        &json!({"terr":"thanhKhau"}),
        t - 600000,
    )
    .unwrap();
    for aid in 1..=2 {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeJoin",
            &json!({"terr":"thanhKhau"}),
            t,
        )
        .unwrap();
    }
    let mut room = room(
        "siegeTown",
        "thanhKhau",
        vec![player(1, 32., 40.), player(2, 32., 33.)],
    );
    sync_room(&state, &mut db, &mut room, "thanhKhau", t).unwrap();
    assert!(!allow_move(&db, &room, 1, 32., 33., t));
    assert!(allow_move(&db, &room, 1, 28., 40., t));
    assert!(room_transaction(
        &state,
        &mut db,
        &mut room,
        1,
        "siegeGate",
        &json!({"key":"nam"}),
        t
    )
    .is_err());
    room_transaction(
        &state,
        &mut db,
        &mut room,
        2,
        "siegeGate",
        &json!({"key":"nam"}),
        t,
    )
    .unwrap();
    assert!(allow_move(&db, &room, 1, 32., 33., t));
    assert!(!allow_move(&db, &room, 1, 32., 33., t + 30000));
    assert!(room_transaction(
        &state,
        &mut db,
        &mut room,
        2,
        "siegeGate",
        &json!({"key":"nam"}),
        t + 30001
    )
    .is_err());
}

#[tokio::test]
async fn safe_zones_and_parties_are_server_enforced_and_missing_geometry_fails_closed() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    for aid in 1..=2 {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeDeclare",
            &json!({"terr":"thanhLong"}),
            t - 600000,
        )
        .unwrap();
    }
    for aid in 1..=2 {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeJoin",
            &json!({"terr":"thanhLong"}),
            t,
        )
        .unwrap();
    }
    let mut room = room(
        "siegeCamp",
        "thanhLong",
        vec![player(1, 28., 23.), player(2, 28., 24.)],
    );
    assert!(!allow_player_damage(&db, &room, 1, 2, t));
    sync_room(&state, &mut db, &mut room, "thanhLong", t).unwrap();
    assert!(allow_player_damage(&db, &room, 1, 2, t));
    room.players.get_mut("s1").unwrap().x = 28.;
    room.players.get_mut("s1").unwrap().y = 15.;
    assert!(!allow_player_damage(&db, &room, 1, 2, t));
    room.players.get_mut("s1").unwrap().y = 23.;
    db.characters.get_mut(&1).unwrap()["party"] = json!("party");
    db.characters.get_mut(&2).unwrap()["party"] = json!("party");
    assert!(!allow_player_damage(&db, &room, 1, 2, t));
    db.characters.get_mut(&2).unwrap()["party"] = Value::Null;
    assert!(!allow_player_damage(&db, &room, 1, 2, t - 1));
}

#[tokio::test]
async fn switching_territories_preserves_one_affiliation_kit_limit_and_final_reward() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    let mut b = fresh_board();
    b["owners"] = json!({"thanhLong":"g1","thanhKhau":"g2"});
    db.liveops_state.insert(BOARD.into(), b);
    for (aid, terr) in [(1, "thanhKhau"), (3, "thanhLong"), (4, "thanhLong")] {
        transaction(
            &state,
            &mut db,
            aid,
            "siegeDeclare",
            &json!({"terr":terr}),
            t - 600000,
        )
        .unwrap();
    }
    transaction(
        &state,
        &mut db,
        1,
        "siegeJoin",
        &json!({"terr":"thanhLong"}),
        t,
    )
    .unwrap();
    {
        let b = db.liveops_state.get_mut(BOARD).unwrap();
        b["active"]["battles"]["thanhLong"]["members"]["1"]["pts"] = json!(8);
        b["active"]["battles"]["thanhLong"]["members"]["1"]["presentMs"] = json!(90_000);
        b["active"]["members"]["1"]["kit"]["chienKy"] = json!({"used":2,"readyAt":t+60_000});
    }
    transaction(
        &state,
        &mut db,
        1,
        "siegeJoin",
        &json!({"terr":"thanhKhau"}),
        t + 2000,
    )
    .unwrap();
    assert!(participant(&db, &db.characters[&1].clone(), "thanhKhau", t + 2000).is_some());
    assert_eq!(info(&db, 1, t + 2000)["room"]["kit"]["chienKy"]["left"], 0);
    let mut room = room("siegeTown", "thanhKhau", vec![player(1, 28., 23.)]);
    sync_room(&state, &mut db, &mut room, "thanhKhau", t + 2000).unwrap();
    assert!(room_transaction(
        &state,
        &mut db,
        &mut room,
        1,
        "siegeUse",
        &json!({"id":"chienKy"}),
        t + 60001
    )
    .is_err());
    assert_eq!(item_count(&db.characters[&1], "chienKy"), 3);
    {
        let b = db.liveops_state.get_mut(BOARD).unwrap();
        b["active"]["battles"]["thanhKhau"]["members"]["1"]["pts"] = json!(7);
        b["active"]["battles"]["thanhKhau"]["members"]["1"]["presentMs"] = json!(90_000);
        for s in b["active"]["battles"]["thanhKhau"]["structs"]
            .as_array_mut()
            .unwrap()
        {
            if s["kind"] == "pillar" {
                s["owner"] = json!("g1");
            }
        }
    }
    assert!(leave(&state, &mut db, 1, t + 70_000).unwrap());
    db.characters.get_mut(&1).unwrap()["guild"] = json!("g4");
    db.guilds[3]["members"]
        .as_array_mut()
        .unwrap()
        .push(json!({"aid":1,"rank":2}));
    assert!(transaction(
        &state,
        &mut db,
        1,
        "siegeJoin",
        &json!({"terr":"thanhLong"}),
        t + 70_001
    )
    .is_err());
    db.characters.get_mut(&1).unwrap()["guild"] = json!("g1");
    transaction(&state, &mut db, 1, "siegeInfo", &json!({}), t + DURATION).unwrap();
    let mine = info(&db, 1, t + DURATION)["last"]["mine"].clone();
    assert_eq!(mine["pts"], 15);
    assert_eq!(mine["qualified"], true);
    assert_eq!(mine["rank"], 1);
    assert_eq!(mine["kills"].as_f64(), Some(1620.));
    assert_eq!(db.guilds[0]["members"][0]["contribution"], 150);
    let mail = db.characters[&1]["mail"].as_array().unwrap();
    assert_eq!(
        mail.iter()
            .filter(|m| m["id"] == format!("siege:{t}:1"))
            .count(),
        1
    );
}

#[tokio::test]
async fn territory_production_creates_actual_auction_lots_once_at_vietnam_1910() {
    let (state, mut db) = fixture().await;
    let t = saturday();
    let at = t - 110 * 60_000;
    let mut b = fresh_board();
    b["owners"] = json!({"thanhLong":"g3","thanhKhau":"g1","toLong":"g2"});
    db.liveops_state.insert(BOARD.into(), b);
    for g in &mut db.guilds {
        g["members"][0]["since"] = json!(at - 2 * DAY);
    }
    assert!(!due(&db, at - 1));
    assert!(due(&db, at));
    advance_due(&state, &mut db, at).unwrap();
    let day = (at + OFFSET).div_euclid(DAY).to_string();
    let receipt = &board(&db)["production"][&day];
    assert_eq!(receipt["g1"]["ids"].as_array().unwrap().len(), 1);
    assert_eq!(receipt["g2"]["ids"].as_array().unwrap().len(), 3);
    assert!(receipt["g3"].is_null());
    assert_eq!(
        db.liveops_state["guild:auction:v1"]["lots"]
            .as_array()
            .unwrap()
            .len(),
        4
    );
    let previous = db.clone();
    assert!(!due(&db, at + 1));
    advance_due(&state, &mut db, at + 1).unwrap();
    assert_eq!(db, previous);
    assert!(!due(&db, at + DAY - 1));
    assert!(due(&db, at + DAY));
    advance_due(&state, &mut db, at + DAY).unwrap();
    assert_eq!(
        db.liveops_state["guild:auction:v1"]["lots"]
            .as_array()
            .unwrap()
            .len(),
        8
    );
}

#[tokio::test]
async fn handle_storage_failure_keeps_board_room_and_inventory_and_sends_no_success() {
    let (state, db) = fixture().await;
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(1, tx.clone());
    p.session_id = "current".into();
    state.active_sessions.insert(1, "current".into());
    let mut room = room("lacPhong", "", vec![p]);
    room.room_id = "room_lacPhong_1".into();
    let room = Arc::new(RwLock::new(room));
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    assert!(handle(&state, &room, 1, &tx, "siegeInfo", &json!({})).await);
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.read().await.players.len(), 1);
    while let Ok(p) = rx.try_recv() {
        let p: Value = serde_json::from_str(&p).unwrap();
        assert!(!matches!(
            p["type"].as_str(),
            Some("me" | "siege" | "siegeHold" | "travel")
        ));
    }
    tokio::fs::remove_dir(blocked).await.unwrap();
}
