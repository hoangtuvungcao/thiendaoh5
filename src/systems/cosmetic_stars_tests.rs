use super::*;

const NOW: i64 = 1_795_884_000_000;

fn state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
        {"id":"stars-rank","kind":"rank","count":"cosStar",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"}
    ]);
    state
}

fn character() -> Value {
    json!({
        "map":"vanKhe","realm":1,"layer":1,"sect":"thaiHu",
        "appearance":{"gender":"nam"},"linhThach":0,"hp":99999,"mp":99999,
        "wallet":{"ngoc":99,"khoa":88},"titles":{"own":[]},
        "cos":{"own":[],"star":{},"on":{}},"avatar":{"own":[]},
        "pets":{"skins":[]},"sword":{"owned":[]},
        "inventory":[{"id":"thaiVanCam","uid":"cloth","qty":100,"bound":true}]
    })
}

fn progress(ch: &Value) -> i64 {
    ch["welfare"]["ev"]["stars-rank"]["n"].as_i64().unwrap_or(0)
}

fn near(actual: f64, expected: f64) {
    assert!(
        (actual - expected).abs() < 1e-10,
        "actual {actual} expected {expected}"
    );
}

#[test]
fn stars_use_server_cost_and_generic_gain_for_each_owned_appearance_category() {
    let state = state();
    for (id, setup, cost, hp, dmg) in [
        ("khungTrucDiep", json!({}), 2, 0.0, 0.0004),
        ("nam_thanhVan", json!({}), 2, 0.0, 0.0004),
        (
            "hoLo",
            json!({"sword":{"owned":["hoLo"]}}),
            3,
            0.0006,
            0.0006,
        ),
        (
            "ngocKyLan",
            json!({"pets":{"skins":["ngocKyLan"]}}),
            3,
            0.0006,
            0.0006,
        ),
    ] {
        let mut ch = character();
        ch.as_object_mut()
            .unwrap()
            .extend(setup.as_object().unwrap().clone());
        let before = modifiers(&state, &ch);
        assert_eq!(
            upgrade(
                &state,
                &mut ch,
                &json!({"id":id,"at":0,"n":100,"cost":0,"score":99999,"mods":{"dmgPct":100}}),
                NOW
            )
            .unwrap(),
            cost
        );
        assert_eq!(ch["cos"]["star"][id], 1);
        assert_eq!(available(&ch, CLOTH), 100 - cost);
        assert_eq!(progress(&ch), cost);
        let after = modifiers(&state, &ch);
        near(
            after.get("maxHpPct").unwrap_or(&0.0) - before.get("maxHpPct").unwrap_or(&0.0),
            hp,
        );
        near(
            after.get("dmgPct").unwrap_or(&0.0) - before.get("dmgPct").unwrap_or(&0.0),
            dmg,
        );
    }
    let mut ch = character();
    upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":0}), NOW).unwrap();
    assert_eq!(
        upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":1}), NOW).unwrap(),
        4
    );
    assert_eq!(progress(&ch), 6);
    assert_eq!(ch["wallet"], json!({"ngoc":99,"khoa":88}));
}

#[test]
fn fragments_pay_first_only_for_real_seal_cosmetics_and_count_actual_cloth() {
    let state = state();
    let mut ch = character();
    ch["cos"]["own"] = json!(["khungBiCanh"]);
    ch["inventory"] = json!([
        {"id":"manh_khungBiCanh","uid":"locked","qty":999,"locked":true},
        {"id":"manh_khungBiCanh","uid":"fragment","qty":1,"bound":true},
        {"id":"thaiVanCam","uid":"cloth","qty":10}
    ]);
    assert_eq!(
        upgrade(&state, &mut ch, &json!({"id":"khungBiCanh","at":0}), NOW).unwrap(),
        1
    );
    assert_eq!(available(&ch, "manh_khungBiCanh"), 0);
    assert_eq!(available(&ch, CLOTH), 9);
    assert_eq!(ch["inventory"][0]["qty"], 999);
    ch["inventory"]
        .as_array_mut()
        .unwrap()
        .push(json!({"id":"manh_khungBiCanh","uid":"fragment2","qty":5}));
    assert_eq!(
        upgrade(&state, &mut ch, &json!({"id":"khungBiCanh","at":1}), NOW).unwrap(),
        0
    );
    assert_eq!(available(&ch, "manh_khungBiCanh"), 1);
    assert_eq!(available(&ch, CLOTH), 9);
    assert_eq!(
        progress(&ch),
        1,
        "fragments must not inflate the cloth-spending rank"
    );
    let before = ch.clone();
    assert!(upgrade(&state, &mut ch, &json!({"id":"khungBiCanh","at":1}), NOW).is_err());
    assert_eq!(ch, before);
    let mut ch = character();
    ch["inventory"] = json!([{"id":"manh_khungTrucDiep","qty":999}]);
    let before = ch.clone();
    assert!(upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":0}), NOW).is_err());
    assert_eq!(
        ch, before,
        "invented fragments cannot pay for realm cosmetics"
    );
}

#[test]
fn ownership_gender_and_no_stat_rules_reject_without_spending() {
    let state = state();
    for (id, patch) in [
        ("khungTrucDiep", json!({"realm":0})),
        (
            "nam_thanhVan",
            json!({"appearance":{"gender":"nu"},"avatar":{"own":["nam_thanhVan"]}}),
        ),
        ("khungBiCanh", json!({})),
        ("hoLo", json!({"sword":{"skins":["hoLo"],"owned":[]}})),
        ("ngocKyLan", json!({})),
        ("xichNguyetTho", json!({"pets":{"skins":["xichNguyetTho"]}})),
        ("kimThiem", json!({"pets":{"skins":["kimThiem"]}})),
        ("khungLk27", json!({"titles":{"own":["lkTieuThanh"]}})),
        ("unknown", json!({"cos":{"own":["unknown"]}})),
    ] {
        let mut ch = character();
        ch.as_object_mut()
            .unwrap()
            .extend(patch.as_object().unwrap().clone());
        let before = ch.clone();
        assert!(
            upgrade(&state, &mut ch, &json!({"id":id,"at":0}), NOW).is_err(),
            "{id}"
        );
        assert_eq!(ch, before, "{id}");
    }
    let mut ch = character();
    ch["inventory"][0]["locked"] = json!(true);
    let before = ch.clone();
    assert!(upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":0}), NOW).is_err());
    assert_eq!(ch, before);
}

#[test]
fn exact_old_star_is_required_but_ten_is_not_a_star_cap() {
    let state = state();
    for at in [
        Value::Null,
        json!(-1),
        json!(0.5),
        json!("0"),
        json!(true),
        json!(1),
        json!(MAX_SAFE_INTEGER),
        json!(u64::MAX),
    ] {
        let mut ch = character();
        let before = ch.clone();
        assert!(upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":at}), NOW).is_err());
        assert_eq!(ch, before);
    }
    let mut ch = character();
    ch["cos"]["star"]["khungTrucDiep"] = json!(10);
    assert_eq!(
        upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":10}), NOW).unwrap(),
        22
    );
    assert_eq!(ch["cos"]["star"]["khungTrucDiep"], 11);
    near(
        appearance(&state, "khungTrucDiep").unwrap().star_mods(11)["dmgPct"]
            .as_f64()
            .unwrap(),
        0.0044,
    );
    ch["cos"]["star"]["khungTrucDiep"] = json!("bad");
    let before = ch.clone();
    assert!(upgrade(&state, &mut ch, &json!({"id":"khungTrucDiep","at":0}), NOW).is_err());
    assert_eq!(ch, before);
}

#[test]
fn owned_base_modifiers_and_collection_milestones_reach_combat_stats_once() {
    let mut state = state();
    let raw = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    raw["cosmetics"] = json!([
        {"id":"a","slot":"outfit","tier":5,"src":{"by":"free"}},
        {"id":"b","slot":"frame","tier":4,"src":{"by":"rank"}},
        {"id":"c","slot":"back","tier":2,"src":{"by":"free"},"mods":{"defPct":0.04}},
        {"id":"d","slot":"bg","tier":5,"src":{"by":"free"},"mods":{}}
    ]);
    raw["avatars"] = json!([]);
    raw["flyingSwords"] = json!([]);
    let mut ch = character();
    ch["cos"]["own"] = json!(["b", "b"]);
    let m = modifiers(&state, &ch);
    // 6+4+1+6=17 points unlocks the ten-point milestone even for a no-mod cosmetic.
    near(m["maxHpPct"], 0.005 + 0.0025);
    near(m["dmgPct"], 0.005 + 0.0025 * 1.5 + 0.0025);
    near(m["defPct"], 0.04);
    state.recalculate_character_stats(&mut ch);
    near(ch["stats"]["dmgPct"].as_f64().unwrap(), m["dmgPct"]);
    let hp = ch["stats"]["maxHp"].as_i64().unwrap();
    ch["cos"]["star"]["a"] = json!(100);
    state.recalculate_character_stats(&mut ch);
    assert!(ch["stats"]["maxHp"].as_i64().unwrap() > hp);
    near(ch["stats"]["dmgPct"].as_f64().unwrap(), m["dmgPct"] + 0.2);
}

#[test]
fn source_multipliers_and_explicit_mods_do_not_multiply_star_gain() {
    let mut state = state();
    Arc::get_mut(&mut state).unwrap().mechanics_raw["cosmetics"] = json!([
        {"id":"regular","slot":"frame","tier":2,"src":{"by":"gacha","banner":"hongTuyen"}},
        {"id":"premium","slot":"frame","tier":2,"src":{"by":"gacha","banner":"tuTinh"}},
        {"id":"top","slot":"frame","tier":2,"src":{"by":"gacha","banner":"beNguyet"}},
        {"id":"rank","slot":"frame","tier":2,"src":{"by":"rank"}},
        {"id":"first","slot":"frame","tier":2,"src":{"by":"first"}},
        {"id":"ticket","slot":"frame","tier":2,"src":{"by":"phieu"}},
        {"id":"custom","slot":"back","tier":3,"src":{"by":"title","id":"unlock"},"mods":{"defPct":0.1}}
    ]);
    let mut ch = character();
    ch["cos"]["own"] = json!(["regular", "premium", "top", "rank", "first", "ticket"]);
    ch["titles"]["own"] = json!(["unlock"]);
    for (id, base) in [
        ("regular", 0.0015),
        ("premium", 0.002),
        ("top", 0.003),
        ("rank", 0.0015),
        ("first", 0.0015),
        ("ticket", 0.00125),
    ] {
        let entry = appearance(&state, id).unwrap();
        near(entry.base()["dmgPct"].as_f64().unwrap(), base);
        near(entry.star_mods(1)["dmgPct"].as_f64().unwrap(), 0.0004);
    }
    let before = modifiers(&state, &ch);
    upgrade(&state, &mut ch, &json!({"id":"custom","at":0}), NOW).unwrap();
    let after = modifiers(&state, &ch);
    near(
        after["maxHpPct"] - before.get("maxHpPct").unwrap_or(&0.0),
        0.0003,
    );
    near(after["defPct"], 0.1);
}

#[test]
fn collection_deduplicates_swords_and_uses_complete_festival_set_bonus() {
    let mut state = state();
    let raw = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    raw["cosmetics"] = json!([]);
    raw["avatars"] = json!([]);
    let mut ch = character();
    ch["sword"]["owned"] =
        json!(["chiHac", "ngocLy", "thoDang", "trucChu", "longDien", "thanBut", "chiHac"]);
    let full = modifiers(&state, &ch);
    ch["sword"]["owned"].as_array_mut().unwrap().pop();
    assert_eq!(
        modifiers(&state, &ch),
        full,
        "duplicate ownership cannot give extra stats or collection points"
    );
    ch["sword"]["owned"].as_array_mut().unwrap().pop();
    let missing = modifiers(&state, &ch);
    let removed = appearance(&state, "thanBut").unwrap().base();
    near(
        full["maxHpPct"] - missing["maxHpPct"],
        0.004 + removed["maxHpPct"].as_f64().unwrap_or(0.0),
    );
    near(
        full["dmgPct"] - missing["dmgPct"],
        0.004 + removed["dmgPct"].as_f64().unwrap_or(0.0),
    );
    let raw = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    raw["flyingSwords"] = json!([]);
    raw["cosmetics"] = json!([
        {"id":"f1","slot":"outfit","tier":5,"fest":"2026-12","src":{"by":"fest"},"mods":{}},
        {"id":"f2","slot":"outfit","tier":5,"fest":"2027-01","src":{"by":"fest"},"mods":{}},
        {"id":"f3","slot":"outfit","tier":5,"fest":"2027-02","src":{"by":"fest"},"mods":{}}
    ]);
    ch["cos"]["own"] = json!(["f1", "f2"]);
    assert!(
        modifiers(&state, &ch).is_empty(),
        "two sets and festival points do not unlock bonuses"
    );
    ch["cos"]["own"] = json!(["f1", "f2", "f3"]);
    let full = modifiers(&state, &ch);
    near(full["maxHpPct"], 0.002);
    near(full["dmgPct"], 0.002);
}

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = state();
    state.db.write().await.characters.insert(1, character());
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, rx) = mpsc::unbounded_channel();
    let mut p = crate::state::test_support::player(1, tx.clone());
    p.hp = 77;
    p.mp = 9;
    room.write().await.players.insert("test".into(), p);
    state.save_db().await.unwrap();
    (state, room, tx, rx)
}

#[tokio::test]
async fn stars_commit_inventory_event_stats_and_room_health_together_or_roll_back() {
    let (state, room, tx, mut packets) = fixture().await;
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let disk = tokio::fs::read(&path).await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        handle(
            &state,
            &room,
            "test",
            1,
            &tx,
            "cosStar",
            &json!({"id":"khungTrucDiep","at":0})
        )
        .await
    );
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), disk);
    assert_eq!(
        (
            room.read().await.players["test"].hp,
            room.read().await.players["test"].max_hp
        ),
        (77, 500)
    );
    while let Ok(packet) = packets.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "me");
        assert_ne!(packet["type"], "wallet");
        assert_ne!(packet["_op"], "patch");
    }
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    assert!(
        super::super::handle_companion_home_message(
            &state,
            &room,
            "test",
            1,
            &tx,
            "cosStar",
            &json!({"id":"khungTrucDiep","at":0})
        )
        .await
    );
    let committed = state.db.read().await.characters[&1].clone();
    assert_eq!(committed["cos"]["star"]["khungTrucDiep"], 1);
    assert_eq!(available(&committed, CLOTH), 98);
    assert_eq!(progress(&committed), 2);
    assert_eq!(
        (committed["hp"].as_i64(), committed["mp"].as_i64()),
        (Some(77), Some(9))
    );
    assert_eq!(
        room.read().await.players["test"].hp,
        77,
        "upgrades must not heal from saved hp"
    );
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(reopened.db.read().await.characters[&1], committed);
}

#[tokio::test]
async fn concurrent_replays_can_only_pay_and_upgrade_once() {
    let (state, room, tx, mut packets) = fixture().await;
    let data = json!({"id":"khungTrucDiep","at":0});
    tokio::join!(
        handle(&state, &room, "test", 1, &tx, "cosStar", &data),
        handle(&state, &room, "test", 1, &tx, "cosStar", &data)
    );
    let ch = state.db.read().await.characters[&1].clone();
    assert_eq!(ch["cos"]["star"]["khungTrucDiep"], 1);
    assert_eq!(available(&ch, CLOTH), 98);
    assert_eq!(progress(&ch), 2);
    let mut success = 0;
    while let Ok(packet) = packets.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        if packet["type"] == "me" {
            success += 1;
        }
    }
    assert_eq!(success, 1);
}

#[tokio::test]
async fn dead_busy_trial_stale_session_or_wrong_room_cannot_upgrade() {
    let (state, room, tx, _) = fixture().await;
    for blocked in [
        "dead",
        "breakthrough",
        "tribulation",
        "trial",
        "session",
        "map",
        "arena",
    ] {
        state.db.write().await.characters.insert(1, character());
        {
            let mut r = room.write().await;
            r.map_id = "vanKhe".into();
            let p = r.players.get_mut("test").unwrap();
            p.hp = 77;
            p.dead_at = 0;
            p.action = String::new();
            match blocked {
                "dead" => p.dead_at = NOW,
                "breakthrough" | "tribulation" => p.action = blocked.into(),
                "arena" => r.map_id = crate::systems::arena::MAP.into(),
                _ => {}
            }
        }
        state.active_sessions.remove(&1);
        match blocked {
            "trial" => state.db.write().await.characters.get_mut(&1).unwrap()["trial"] = json!({}),
            "session" => {
                state.active_sessions.insert(1, "new-session".into());
            }
            "map" => state.db.write().await.characters.get_mut(&1).unwrap()["map"] = json!("other"),
            _ => {}
        }
        let before = state.db.read().await.characters[&1].clone();
        handle(
            &state,
            &room,
            "test",
            1,
            &tx,
            "cosStar",
            &json!({"id":"khungTrucDiep","at":0}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1], before, "{blocked}");
    }
}
