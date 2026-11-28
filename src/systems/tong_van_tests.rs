use super::*;

struct Fixture {
    state: Arc<AppState>,
    room: Arc<RwLock<MapRoom>>,
    start: i64,
    tx: Vec<mpsc::UnboundedSender<String>>,
    rx: Vec<mpsc::UnboundedReceiver<String>>,
}
async fn fixture(count: u64) -> Fixture {
    let state = crate::state::test_support::state();
    let start = (1_800_000_000_000 + OFFSET).div_euclid(DAY) * DAY - OFFSET + 1170 * 60_000;
    let room = state.get_or_create_room("huyetTrach", 1).await;
    let (x, y) = position(&route("huyetTrach").unwrap(), 0.);
    let mut txs = vec![];
    let mut rxs = vec![];
    for aid in 1..=count {
        let (tx, rx) = mpsc::unbounded_channel();
        let sid = format!("escort{aid}");
        let mut p = crate::state::test_support::player(aid, tx.clone());
        p.session_id = sid.clone();
        p.guild = "g1".into();
        p.x = x;
        p.y = y;
        p.realm = 2;
        p.layer = 1;
        room.write().await.players.insert(sid.clone(), p);
        state.active_sessions.insert(aid, sid);
        let mut ch = state.initial_char_template.clone();
        ch["name"] = json!(format!("Escort{aid}"));
        ch["guild"] = json!("g1");
        ch["map"] = json!("huyetTrach");
        ch["instance"] = json!("");
        ch["line"] = json!(1);
        ch["x"] = json!(x);
        ch["y"] = json!(y);
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["hp"] = json!(500);
        ch["linhThach"] = json!(1_000_000_000);
        ch["mail"] = json!([]);
        ch["inventory"] = json!([]);
        ch["action"] = json!("");
        ch["trial"] = Value::Null;
        ch["_sectTrial"] = Value::Null;
        state.db.write().await.characters.insert(aid, ch);
        txs.push(tx);
        rxs.push(rx);
    }
    state.db.write().await.guilds.push(json!({"id":"g1","name":"Đồng Đạo","exp":60000,
        "members":(1..=count).map(|aid|json!({"aid":aid,"rank":if aid==1{0}else{4},"since":start-2*DAY,
            "contribution":0,"total":0})).collect::<Vec<_>>()}));
    Fixture {
        state,
        room,
        start,
        tx: txs,
        rx: rxs,
    }
}
fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    let mut rows = vec![];
    while let Ok(s) = rx.try_recv() {
        rows.push(serde_json::from_str(&s).unwrap());
    }
    rows
}
fn take_run(db: &PersistentDb) -> Run {
    load(db).unwrap().runs.values().next().unwrap().clone()
}
fn put_run(db: &mut PersistentDb, run: Run) {
    let mut b = load(db).unwrap();
    b.runs.insert(run.id.clone(), run);
    save(db, &b).unwrap();
}
fn people(run: &Run, count: u64) -> Vec<Presence> {
    let (x, y) = position(&run.route, run.distance);
    (1..=count)
        .map(|aid| Presence {
            aid,
            sid: format!("escort{aid}"),
            x,
            y,
            alive: true,
        })
        .collect()
}
fn step(state: &AppState, db: &mut PersistentDb, run: &mut Run, people: &[Presence], now: i64) {
    let mut b = load(db).unwrap();
    b.runs.remove(&run.id);
    advance(state, db, &mut b, run, people, now).unwrap();
    b.runs.insert(run.id.clone(), run.clone());
    save(db, &b).unwrap();
}
fn depart(state: &AppState, db: &mut PersistentDb, mut run: Run, count: u64) -> Run {
    run.last_tick = run.opened + RALLY - 1000;
    let at = run.opened + RALLY;
    let p = people(&run, count);
    step(state, db, &mut run, &p, at);
    assert_eq!(run.phase, "go");
    run
}

#[test]
fn generated_routes_have_three_real_stations_and_continuous_interpolation() {
    for map in [
        "huyetTrach",
        "coMo",
        "cuuU",
        "bangCung",
        "loiKiep",
        "phiThang",
        "honDon",
        "coThanh",
        "kiepHoa",
        "thienHa",
        "nguyetTam",
    ] {
        let r = route(map).unwrap();
        assert_eq!(r.stations.len(), 3);
        assert_eq!(r.cum.len(), r.pts.len());
        assert_eq!(position(&r, 0.), (r.pts[0][0], r.pts[0][1]));
        let end = r.pts.last().unwrap();
        let p = position(&r, r.len);
        assert!((p.0 - end[0]).abs() < 1e-8 && (p.1 - end[1]).abs() < 1e-8);
    }
}

#[test]
fn routes_and_stochastic_base_rewards_match_unmodified_public_modules() {
    let script = r#"const t=await import('./web/src/game/data/tongVan.js');const d=await import('./web/src/game/data/activityDrops.js');const rows=[];for(const lv of [12,18,25,98,250])for(const el of ['kim','moc','thuy','hoa','tho',undefined])for(const k of [0,20,40,60,110,220,285,330,380,420,570])for(const start of [0,1,2,3]){let i=start;const a=[0,.18,.49999999999999994,.9999999999999999];rows.push([lv,k,start,d.f('tongVan',lv,k,()=>a[i++%4],el,0),i-start]);}console.log(JSON.stringify({routes:Object.fromEntries(t.s.map(m=>[m,t.k(m)])),rows}));"#;
    let out = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
    let data: Value = serde_json::from_slice(&out.stdout).unwrap();
    let bundle: Value = serde_json::from_str(include_str!("tong_van_routes.json")).unwrap();
    assert_eq!(data["routes"], bundle["routes"]);
    for row in data["rows"].as_array().unwrap() {
        let mut i = row[2].as_u64().unwrap() as usize;
        let start = i;
        let rolls = [0., 0.18, 0.49999999999999994, 0.9999999999999999];
        let got = base_items(row[1].as_i64().unwrap(), || {
            let r = rolls[i % 4];
            i += 1;
            r
        });
        assert_eq!(
            json!(got),
            row[3],
            "lv={}kills={}start={}",
            row[0],
            row[1],
            row[2]
        );
        assert_eq!(i - start, row[4].as_u64().unwrap() as usize);
    }
}

#[tokio::test]
async fn open_gates_rank_level_map_hours_guild_fee_and_daily_departure() {
    let f = fixture(10).await;
    let mut db = f.state.db.write().await;
    let params = json!({"map":"huyetTrach","tier":2});
    let balance = db.characters[&1]["linhThach"].clone();
    assert!(open(&f.state, &mut db, 2, &params, f.start).is_err());
    assert!(open(&f.state, &mut db, 1, &params, f.start - 1).is_err());
    assert!(open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"nguyetTam","tier":1}),
        f.start
    )
    .is_err());
    db.guilds[0]["exp"] = json!(0);
    assert!(open(&f.state, &mut db, 1, &params, f.start).is_err());
    db.guilds[0]["exp"] = json!(60000);
    assert_eq!(db.characters[&1]["linhThach"], balance);
    let run = open(&f.state, &mut db, 1, &params, f.start).unwrap();
    assert_eq!(
        run.fee,
        super::super::inventory_smith::hourly_linh_thach(18).round() as i64
    );
    assert_eq!(
        db.characters[&1]["linhThach"].as_i64().unwrap(),
        balance.as_i64().unwrap() - run.fee
    );
    assert!(open(&f.state, &mut db, 1, &params, f.start).is_err());
    let mut run = depart(&f.state, &mut db, run, 10);
    let p = people(&run, 10);
    let done_at = run.opened + RUN;
    step(&f.state, &mut db, &mut run, &p, done_at);
    assert_eq!(run.outcome, "late");
    assert!(open(&f.state, &mut db, 1, &params, f.start + RUN).is_err());
}

#[tokio::test]
async fn rally_requires_actual_near_eligible_members_refunds_once_and_allows_retry() {
    let f = fixture(6).await;
    let mut db = f.state.db.write().await;
    let before = db.characters[&1]["linhThach"].as_i64().unwrap();
    let mut run = open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"huyetTrach","tier":2}),
        f.start,
    )
    .unwrap();
    run.last_tick = f.start + RALLY - 1000;
    let mut p = people(&run, 6);
    p[5].x += 8.01;
    step(&f.state, &mut db, &mut run, &p, f.start + RALLY);
    assert_eq!(run.outcome, "cancel");
    assert!(run.refunded);
    assert_eq!(db.characters[&1]["linhThach"], before);
    let mut b = load(&db).unwrap();
    settle(
        &f.state,
        &mut db,
        &mut b,
        &mut run,
        "cancel",
        f.start + RALLY + 1,
    )
    .unwrap();
    assert_eq!(db.characters[&1]["linhThach"], before);
    assert!(b.departed.is_empty());
    assert!(open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"huyetTrach","tier":2}),
        f.start + RALLY + 1
    )
    .is_ok());
}

#[tokio::test]
async fn cart_moves_on_real_route_stops_and_does_not_credit_disconnect_or_restart_gap() {
    let f = fixture(3).await;
    let mut db = f.state.db.write().await;
    let run = open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"huyetTrach","tier":1}),
        f.start,
    )
    .unwrap();
    let mut run = depart(&f.state, &mut db, run, 3);
    assert_eq!(run.max_hp, 1200 + 3 * 120);
    let depart = run.departed;
    let p = people(&run, 3);
    step(&f.state, &mut db, &mut run, &p, depart + 1000);
    assert_eq!(run.distance, 0.5);
    assert_eq!(run.members[&1].distance, 0.5);
    let saved = run.distance;
    step(&f.state, &mut db, &mut run, &[], depart + 2000);
    assert_eq!(run.distance, saved);
    let mut p = people(&run, 3);
    p[0].sid = "reconnected".into();
    step(&f.state, &mut db, &mut run, &p, depart + 3000);
    assert_eq!(run.distance, 1.);
    assert_eq!(run.members[&1].distance, 0.5);
    let before = run.distance;
    step(&f.state, &mut db, &mut run, &p, depart + 60_000);
    assert_eq!(run.distance, before);
    run.distance = run.route.stations[0] - 0.25;
    run.last_tick = depart + 60_000;
    let p = people(&run, 3);
    step(&f.state, &mut db, &mut run, &p, depart + 61_000);
    assert_eq!(run.distance, run.route.stations[0]);
    assert_eq!(run.station, 1);
    let d = run.distance;
    let p = people(&run, 3);
    step(&f.state, &mut db, &mut run, &p, depart + 62_000);
    assert_eq!(run.distance, d);
    assert_eq!(run.hp, run.max_hp); // Time/movement never substitutes for real cart damage.
}

#[tokio::test]
async fn native_cart_damage_is_hostile_capped_persistent_and_threshold_bags_emit_once() {
    let f = fixture(4).await;
    let mut db = f.state.db.write().await;
    let run = open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"huyetTrach","tier":1}),
        f.start,
    )
    .unwrap();
    let mut run = depart(&f.state, &mut db, run, 3);
    run.hp = run.max_hp * 80 / 100 + 1;
    put_run(&mut db, run.clone());
    let mut mon = native(&run);
    let now = run.departed + 1000;
    assert_eq!(
        monster_damage(&f.state, &mut db, "huyetTrach", "", 1, &mut mon, 9999, now).unwrap(),
        Some(0)
    );
    db.characters.get_mut(&4).unwrap()["guild"] = json!("rival");
    assert_eq!(
        monster_damage(&f.state, &mut db, "huyetTrach", "", 4, &mut mon, 9999, now).unwrap(),
        Some(4)
    );
    assert_eq!(
        monster_damage(
            &f.state,
            &mut db,
            "huyetTrach",
            "",
            4,
            &mut mon,
            9999,
            now + 100
        )
        .unwrap(),
        Some(0)
    );
    assert_eq!(take_run(&db).bags.len(), 3);
    assert_eq!(take_run(&db).marks, vec![80]);
    assert_eq!(
        monster_damage(
            &f.state,
            &mut db,
            "huyetTrach",
            "",
            4,
            &mut mon,
            9999,
            now + 1000
        )
        .unwrap(),
        Some(4)
    );
    assert_eq!(take_run(&db).bags.len(), 3);
    let hp = mon.hp;
    assert_eq!(take_run(&db).hp, hp);
    mon.id = "tongVan:forged".into();
    assert_eq!(
        monster_damage(
            &f.state,
            &mut db,
            "huyetTrach",
            "",
            4,
            &mut mon,
            9999,
            now + 2000
        )
        .unwrap(),
        Some(0)
    );
    mon.id = run.id.clone();
    state_remove_session(&f.state, 4);
    assert_eq!(
        monster_damage(
            &f.state,
            &mut db,
            "huyetTrach",
            "",
            4,
            &mut mon,
            9999,
            now + 2000
        )
        .unwrap(),
        Some(0)
    );
}
fn state_remove_session(state: &AppState, aid: u64) {
    state.active_sessions.remove(&aid);
}

#[tokio::test]
async fn separate_credit_radius_accepts_ten_tiles_but_motion_still_requires_eight() {
    let f = fixture(4).await;
    let mut db = f.state.db.write().await;
    let run = open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"huyetTrach","tier":1}),
        f.start,
    )
    .unwrap();
    let mut run = depart(&f.state, &mut db, run, 3);
    let at = run.departed;
    let mut p = people(&run, 4);
    p[3].x += 9.;
    step(&f.state, &mut db, &mut run, &p, at + 1000);
    let credited = run.members[&4].distance;
    assert_eq!(credited, 0.); //first observation
    let mut p = people(&run, 4);
    p[3].x += 9.;
    step(&f.state, &mut db, &mut run, &p, at + 2000);
    assert!(run.members[&4].distance > credited);
    assert_eq!(run.have, 3);
    let d = run.distance;
    let mut p = people(&run, 4);
    for p in &mut p {
        p.x += 9.;
    }
    step(&f.state, &mut db, &mut run, &p, at + 3000);
    assert_eq!(run.distance, d);
}

#[tokio::test]
async fn zone_forces_guild_hostility_protects_parties_partners_and_npcs_and_controls_healing() {
    let mut f = fixture(3).await;
    //The generated field route starts away from NPC safety radii.
    let now = f.start + RALLY;
    let (x, y) = position(&route("huyetTrach").unwrap(), 0.);
    let mut db = f.state.db.write().await;
    seed_active_cart_for_pvp_test(&mut db, 1, "huyetTrach", x, y, now);
    db.characters.get_mut(&2).unwrap()["guild"] = json!("rival");
    db.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("peace");
    db.characters.get_mut(&2).unwrap()["pk"]["mode"] = json!("peace");
    let mut room = f.room.write().await;
    assert_eq!(
        allow_player_damage(&f.state, &db, &room, 1, 2, now),
        Some(true)
    );
    assert_eq!(can_support(&f.state, &db, &room, 1, 2, now), Some(false));
    assert_eq!(can_support(&f.state, &db, &room, 1, 3, now), Some(true));
    db.characters.get_mut(&1).unwrap()["party"] = json!("same");
    db.characters.get_mut(&2).unwrap()["party"] = json!("same");
    assert_eq!(
        allow_player_damage(&f.state, &db, &room, 1, 2, now),
        Some(false)
    );
    assert_eq!(can_support(&f.state, &db, &room, 1, 2, now), Some(true));
    db.characters.get_mut(&1).unwrap()["party"] = Value::Null;
    db.characters.get_mut(&2).unwrap()["party"] = Value::Null;
    db.characters.get_mut(&1).unwrap()["partner"] = db.characters[&2]["name"].clone();
    assert_eq!(
        allow_player_damage(&f.state, &db, &room, 1, 2, now),
        Some(false)
    );
    db.characters.get_mut(&1).unwrap()["partner"] = Value::Null;
    db.characters.get_mut(&1).unwrap()["guild"] = Value::Null;
    db.characters.get_mut(&2).unwrap()["guild"] = Value::Null;
    assert_eq!(
        allow_player_damage(&f.state, &db, &room, 1, 2, now),
        Some(true)
    );
    db.characters.get_mut(&2).unwrap()["realm"] = json!(3);
    db.characters.get_mut(&2).unwrap()["layer"] = json!(1);
    assert_eq!(allow_player_damage(&f.state, &db, &room, 1, 2, now), None); //overboss+8
    db.characters.get_mut(&2).unwrap()["realm"] = json!(2);
    room.players.get_mut("escort2").unwrap().x = x + 12.01;
    assert_eq!(allow_player_damage(&f.state, &db, &room, 1, 2, now), None);
    room.players.get_mut("escort2").unwrap().x = x;
    assert!(protects_from_monster_aggro(&db, &room, 1, now));
    //Add a real map NPC to this isolated fixture to exercise source precedence.
    drop(room);
    drop(db);
    let rules = Arc::get_mut(&mut f.state).unwrap();
    rules.maps.get_mut("huyetTrach").unwrap()["npcs"] = json!([{"id":"test-safe","x":x,"y":y}]);
    let room = f.room.read().await;
    let db = f.state.db.read().await;
    assert_eq!(
        allow_player_damage(&f.state, &db, &room, 1, 2, now),
        Some(false)
    );
}

#[tokio::test]
async fn low_hp_late_or_missing_real_escort_can_never_create_tier3_lot() {
    for (hp, outcome, credit) in [
        (0.599, "arrive", 0.5),
        (1., "late", 0.5),
        (1., "arrive", 0.499),
    ] {
        let f = fixture(10).await;
        let mut db = f.state.db.write().await;
        let run = open(
            &f.state,
            &mut db,
            1,
            &json!({"map":"huyetTrach","tier":3}),
            f.start,
        )
        .unwrap();
        let mut run = depart(&f.state, &mut db, run, 10);
        let len = run.route.len;
        for m in run.members.values_mut() {
            m.distance = len * credit;
            m.eligible = true;
        }
        run.hp = (run.max_hp as f64 * hp).floor() as i64;
        run.distance = len;
        let mut book = load(&db).unwrap();
        book.runs.remove(&run.id);
        let now = run.departed + 600_000;
        settle(&f.state, &mut db, &mut book, &mut run, outcome, now).unwrap();
        assert!(run.lots.is_empty());
        assert!(db
            .liveops_state
            .get("guild:auction:v1")
            .is_none_or(|b| b["lots"].as_array().is_none_or(Vec::is_empty)));
    }
}

#[tokio::test]
async fn settlement_save_failure_retries_once_and_restart_expiry_cannot_mint_another_mail() {
    let mut f = fixture(3).await;
    let run = f
        .state
        .mutate_persisted(|db| {
            open(
                &f.state,
                db,
                1,
                &json!({"map":"huyetTrach","tier":1}),
                f.start,
            )
        })
        .await
        .unwrap();
    f.state
        .mutate_persisted(|db| {
            let mut run = depart(&f.state, db, run.clone(), 3);
            run.distance = run.route.len - 0.1;
            run.station = 3;
            let at = run.departed + 600_000;
            run.last_tick = at - 1000;
            for m in run.members.values_mut() {
                m.distance = run.route.len * 0.75;
                m.seen = at - 1000;
            }
            put_run(db, run);
            Ok(())
        })
        .await
        .unwrap();
    let run = take_run(&*f.state.db.read().await);
    let at = run.departed + 600_000;
    let (x, y) = position(&run.route, run.distance);
    for p in f.room.write().await.players.values_mut() {
        p.x = x;
        p.y = y;
    }
    tick(&f.state, &f.room, run.last_tick).await; //projects persisted state with zero elapsed movement
    drain(&mut f.rx[0]);
    let obstruction = f.state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&obstruction).unwrap();
    tick(&f.state, &f.room, at + 1000).await;
    assert_eq!(take_run(&*f.state.db.read().await).finished, 0);
    assert!(f.state.db.read().await.characters[&1]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    assert!(drain(&mut f.rx[0]).is_empty());
    std::fs::remove_dir(&obstruction).unwrap();
    tick(&f.state, &f.room, at + 1000).await;
    assert_eq!(take_run(&*f.state.db.read().await).outcome, "arrive");
    assert_eq!(
        f.state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    let packets = drain(&mut f.rx[0]);
    assert!(packets
        .iter()
        .any(|p| p["type"] == "tongVanResult" && p["data"]["mine"]["mail"].is_string()));
    let restored = AppState::load(f.state.base_dir.clone()).unwrap();
    restored
        .mutate_persisted(|db| {
            db.characters.get_mut(&1).unwrap()["mail"] = json!([]);
            expire(&restored, db, f.start + RUN + 1)
        })
        .await
        .unwrap();
    assert!(restored.db.read().await.characters[&1]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
}

#[tokio::test]
async fn settlement_mails_only_real_half_route_aged_members_and_tier3_lot_is_actual_arrival_hp_gate(
) {
    let f = fixture(10).await;
    let mut db = f.state.db.write().await;
    let run = open(
        &f.state,
        &mut db,
        1,
        &json!({"map":"huyetTrach","tier":3}),
        f.start,
    )
    .unwrap();
    let mut run = depart(&f.state, &mut db, run, 10);
    let len = run.route.len;
    for aid in 1..=10 {
        let m = run.members.get_mut(&aid).unwrap();
        m.distance = if aid == 3 { len * 0.499 } else { len * 0.5 };
        m.eligible = true;
    }
    db.guilds[0]["members"][1]["since"] = json!(f.start - DAY + 1);
    run.hp = run.max_hp * 6 / 10;
    run.distance = len;
    let mut b = load(&db).unwrap();
    b.runs.remove(&run.id);
    let now = run.departed + 600_000;
    settle(&f.state, &mut db, &mut b, &mut run, "arrive", now).unwrap();
    assert_eq!(run.lots.len(), 1);
    assert_eq!(db.characters[&1]["mail"].as_array().unwrap().len(), 1);
    assert!(db.characters[&2]["mail"].as_array().unwrap().is_empty());
    assert!(db.characters[&3]["mail"].as_array().unwrap().is_empty());
    assert_eq!(run.members[&2].result["mine"]["why"], "joined");
    assert_eq!(run.members[&3].result["mine"]["why"], "credit");
    let id = run.members[&1].result["mine"]["mail"].as_str().unwrap();
    assert_eq!(db.characters[&1]["mail"][0]["id"], id);
    assert_eq!(db.characters[&1]["mail"][0]["claimed"], false);
    let lot = &db.liveops_state["guild:auction:v1"]["lots"][0];
    assert!(!lot["eligible"].as_array().unwrap().contains(&json!(2)));
    assert!(!lot["eligible"].as_array().unwrap().contains(&json!(3)));
    assert_eq!(db.guilds[0]["members"][0]["contribution"], 96); //80*(.5+.5*.6)*opener1.5
    db.characters.get_mut(&1).unwrap()["mail"] = json!([]);
    settle(&f.state, &mut db, &mut b, &mut run, "arrive", now + 1).unwrap();
    assert!(db.characters[&1]["mail"].as_array().unwrap().is_empty());
    assert_eq!(
        db.liveops_state["guild:auction:v1"]["lots"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
}

#[tokio::test]
async fn failed_open_and_rally_refund_tick_are_atomic_then_reload_once() {
    let mut f = fixture(6).await;
    let obstruction = f.state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&obstruction).unwrap();
    assert!(
        handle_at(
            &f.state,
            1,
            &f.tx[0],
            "tongVanOpen",
            &json!({"map":"huyetTrach","tier":2}),
            f.start
        )
        .await
    );
    assert!(load(&*f.state.db.read().await).unwrap().runs.is_empty());
    assert_eq!(
        f.state.db.read().await.characters[&1]["linhThach"],
        1_000_000_000
    );
    assert!(!drain(&mut f.rx[0])
        .iter()
        .any(|p| p["type"] == "tongVanList"));
    std::fs::remove_dir(&obstruction).unwrap();
    handle_at(
        &f.state,
        1,
        &f.tx[0],
        "tongVanOpen",
        &json!({"map":"huyetTrach","tier":2}),
        f.start,
    )
    .await;
    let mut run = take_run(&*f.state.db.read().await);
    run.last_tick = f.start + RALLY - 1000;
    f.state
        .mutate_persisted(|db| {
            put_run(db, run.clone());
            Ok(())
        })
        .await
        .unwrap();
    // Only five of the six required escorts remain near the actual cart.
    f.room.write().await.players.get_mut("escort6").unwrap().x += 9.;
    drain(&mut f.rx[0]);
    std::fs::create_dir(&obstruction).unwrap();
    tick(&f.state, &f.room, f.start + RALLY).await;
    assert_eq!(take_run(&*f.state.db.read().await).finished, 0);
    assert!(drain(&mut f.rx[0]).is_empty());
    assert!(f.room.read().await.monsters.contains_key(&run.id));
    std::fs::remove_dir(&obstruction).unwrap();
    tick(&f.state, &f.room, f.start + RALLY).await;
    assert_eq!(take_run(&*f.state.db.read().await).outcome, "cancel");
    assert_eq!(
        f.state.db.read().await.characters[&1]["linhThach"],
        1_000_000_000
    );
    assert!(!f.room.read().await.monsters.contains_key(&run.id));
    let restored = AppState::load(f.state.base_dir.clone()).unwrap();
    let mut db = restored.db.write().await;
    expire(&restored, &mut db, f.start + RUN + 1).unwrap();
    assert_eq!(db.characters[&1]["linhThach"], 1_000_000_000);
}

#[tokio::test]
async fn bao_pickup_uses_live_radius_durable_mail_daily_device_limit_and_replay_protection() {
    let mut f = fixture(4).await;
    let mut run = f
        .state
        .mutate_persisted(|db| {
            open(
                &f.state,
                db,
                1,
                &json!({"map":"huyetTrach","tier":1}),
                f.start,
            )
        })
        .await
        .unwrap();
    let (x, y) = position(&run.route, 0.);
    for n in 0..5 {
        run.bags.push(Bag {
            id: format!("{}:bao:test:{n}", run.id),
            x,
            y,
            expires: f.start + 60_000,
            claimed: None,
        });
    }
    f.state.mutate_persisted(|db|{put_run(db,run.clone());db.characters.get_mut(&1).unwrap()["bossDay"]=json!({"day":super::super::social_economy::activity_day(f.start),"n":{"ordinaryBoss":2}});Ok(())}).await.unwrap();
    f.state
        .session_devices
        .insert("escort1".into(), "same-device".into());
    f.state
        .session_devices
        .insert("escort2".into(), "same-device".into());
    let first = run.bags[0].id.clone();
    handle_at(
        &f.state,
        1,
        &f.tx[0],
        "pickDrop",
        &json!({"id":first}),
        f.start + 1,
    )
    .await;
    assert_eq!(
        f.state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    assert_eq!(
        f.state.db.read().await.characters[&1]["bossDay"]["n"]["ordinaryBoss"],
        2
    );
    assert_eq!(
        f.state.db.read().await.characters[&1]["bossDay"]["n"]["tongVanBao"],
        1
    );
    handle_at(
        &f.state,
        1,
        &f.tx[0],
        "pickDrop",
        &json!({"id":first}),
        f.start + 2,
    )
    .await;
    assert_eq!(
        f.state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    for n in 1..3 {
        handle_at(
            &f.state,
            1,
            &f.tx[0],
            "pickDrop",
            &json!({"id":run.bags[n].id}),
            f.start + 3 + n as i64,
        )
        .await;
    }
    assert_eq!(
        f.state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        3
    );
    handle_at(
        &f.state,
        2,
        &f.tx[1],
        "pickDrop",
        &json!({"id":run.bags[3].id}),
        f.start + 10,
    )
    .await;
    assert!(f.state.db.read().await.characters[&2]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    f.room.write().await.players.get_mut("escort3").unwrap().x += 2.;
    handle_at(
        &f.state,
        3,
        &f.tx[2],
        "pickDrop",
        &json!({"id":run.bags[3].id}),
        f.start + 11,
    )
    .await;
    assert!(f.state.db.read().await.characters[&3]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    assert!(!drain(&mut f.rx[0])
        .iter()
        .any(|p| p["type"] == "tongVanResult"));
    let restored = AppState::load(f.state.base_dir.clone()).unwrap();
    assert_eq!(
        restored.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        3
    );
    assert_eq!(
        load(&*restored.db.read().await).unwrap().runs[&run.id].bags[0].claimed,
        Some(1)
    );
}
