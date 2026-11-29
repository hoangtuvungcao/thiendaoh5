use super::*;
use std::sync::Arc;
use tokio::sync::mpsc;

const NOW: i64 = 1_795_917_600_000;

fn fixture(
    stage: i64,
) -> (
    Arc<AppState>,
    MapRoom,
    HashMap<u64, Value>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = crate::state::test_support::state();
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = crate::state::test_support::player(1, tx);
    player.x = 10.;
    player.y = 10.;
    player.hp = 1000;
    player.max_hp = 1000;
    let room = MapRoom {
        room_id: "room_lacPhong_1".into(),
        map_id: "lacPhong".into(),
        line: 1,
        players: HashMap::from([("test".into(), player)]),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 0,
        skill_pulses: Vec::new(),
        arena: None,
    };
    let ch = json!({"realm":10,"layer":9,"sect":"thaiHu","map":"lacPhong",
        "hp":1000,"stats":{"maxHp":1000},"inventory":[],"equipment":{},"lk":{"n":stage},
        "trial":{"lk":true,"k":stage,"map":"lacPhong","at":NOW,"ends":NOW+60_000,
            "next":NOW,"lastTick":NOW,"practice":false}});
    (state, room, HashMap::from([(1, ch)]), rx)
}

fn strikes(ch: &Value) -> Vec<LightningStrike> {
    serde_json::from_value(ch["trial"]["strikes"].clone()).unwrap()
}

fn messages(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    let mut out = Vec::new();
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        out.push(packet);
    }
    out
}

fn effects(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    let mut out = Vec::new();
    for packet in messages(rx) {
        if packet["type"] == "fx" {
            out.extend(
                packet["data"]
                    .as_array()
                    .expect("native fx uses an event array")
                    .clone(),
            );
        }
    }
    out
}

#[test]
fn lightning_runtime_schedules_all_public_tier_patterns_and_native_warning_packets() {
    for (stage, counts, pace) in [
        (0, [5, 0, 0], 1.),
        (9, [0, 7, 0], 1.),
        (18, [0, 0, 3], 1.),
        (27, [5, 7, 0], 1.1),
        (36, [0, 7, 3], 1.1),
        (45, [5, 0, 3], 1.05),
        (54, [5, 7, 3], 1.25),
        (63, [5, 7, 3], 1.15),
        (72, [5, 7, 3], 1.05),
    ] {
        let (state, mut room, mut characters, mut rx) = fixture(stage);
        tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
        let ch = &characters[&1];
        assert_eq!(
            ch["trial"]["lk"]["k"], stage,
            "legacy trials migrate before native FX playback"
        );
        let pending = strikes(ch);
        for (i, kind) in [LightningKind::Xich, LightningKind::Mua, LightningKind::Duoi]
            .iter()
            .enumerate()
        {
            assert_eq!(
                pending.iter().filter(|s| s.kind == *kind).count(),
                counts[i],
                "stage {stage} {kind:?}"
            );
            if counts[i] > 0 {
                assert_eq!(
                    ch["trial"]["waves"][kind.name()],
                    NOW + (kind.every() as f64 / pace).round() as i64
                );
            }
        }
        let warnings = effects(&mut rx);
        assert!(!warnings.is_empty());
        for warning in warnings {
            assert_eq!(warning["k"], "tele");
            assert_eq!(warning["shape"]["kind"], "circle");
            assert!(warning["ms"].as_i64().unwrap() >= 1100);
            assert!(warning["lk"].is_string());
        }
        assert_eq!(
            room.players["test"].hp, 1000,
            "warnings never deal early damage"
        );
    }
}

#[test]
fn lightning_start_and_quit_use_the_public_nested_stage_contract() {
    let (state, _, mut characters, _) = fixture(18);
    let ch = characters.get_mut(&1).unwrap();
    ch["trial"] = Value::Null;
    action(
        &state,
        ch,
        "lkStart",
        &json!({}),
        "2026-11-29",
        NOW,
        &mut || 0.5,
    )
    .unwrap();
    assert_eq!(ch["trial"]["lk"]["k"], 18);
    assert_eq!(ch["trial"]["k"], 18);
    action(
        &state,
        ch,
        "lkQuit",
        &json!({}),
        "2026-11-29",
        NOW,
        &mut || 0.5,
    )
    .unwrap();
    assert!(ch["trial"].is_null());
}

#[test]
fn lightning_chasing_bolts_capture_live_positions_and_each_strike_hits_only_once() {
    let (state, mut room, mut characters, mut rx) = fixture(18);
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
    assert_eq!(strikes(&characters[&1])[0].x, Some(10.));
    room.players.get_mut("test").unwrap().x = 20.;
    tick_with_draw(&state, &mut room, &mut characters, NOW + 800, &mut || 0.5);
    assert_eq!(strikes(&characters[&1])[1].x, Some(20.));
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1100, &mut || 0.5);
    assert_eq!(
        room.players["test"].hp, 1000,
        "moving out avoids the first circle"
    );
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1900, &mut || 0.5);
    assert_eq!(room.players["test"].hp, 720);
    assert_eq!(characters[&1]["hp"], 720);
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1900, &mut || 0.5);
    assert_eq!(room.players["test"].hp, 720);
    let fx = effects(&mut rx);
    assert_eq!(fx.iter().filter(|e| e["k"] == "hit").count(), 1);
}

#[test]
fn lightning_chain_spacing_rain_stagger_and_follow_delay_are_real_runtime_deadlines() {
    let (state, mut room, mut characters, _) = fixture(0);
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.0);
    let chain = strikes(&characters[&1]);
    assert_eq!(
        chain.iter().map(|s| s.x.unwrap()).collect::<Vec<_>>(),
        vec![7., 8.5, 10., 11.5, 13.]
    );
    assert!(chain
        .iter()
        .all(|s| s.y == Some(10.) && s.hit_at == Some(NOW + 1300)));
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1299, &mut || 0.0);
    assert_eq!(room.players["test"].hp, 1000);
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1300, &mut || 0.0);
    assert_eq!(room.players["test"].hp, 720);
    let (state, mut room, mut characters, _) = fixture(9);
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
    let rain = strikes(&characters[&1]);
    assert_eq!(
        rain.iter().map(|s| s.warn_at - NOW).collect::<Vec<_>>(),
        vec![0, 250, 500, 750, 1000, 1250, 1500]
    );
    assert!(rain
        .iter()
        .all(|s| (s.x.unwrap() - 10.).hypot(s.y.unwrap() - 10.) <= 5.));
    assert_eq!(rain.iter().filter(|s| s.hit_at.is_some()).count(), 1);
}

#[test]
fn lightning_guardians_use_alive_nearby_relationships_and_cap_at_three() {
    let (state, mut room, mut characters, _) = fixture(18);
    characters.get_mut(&1).unwrap()["friends"] =
        json!([{"aid":2,"name":"Friend2"},"Friend3","Friend4","Friend5","Friend6"]);
    for aid in 2..=7 {
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut p = crate::state::test_support::player(aid, tx);
        p.session_id = format!("friend{aid}");
        p.name = format!("Friend{aid}");
        p.x = if aid == 6 { 23. } else { 11. };
        p.y = 10.;
        p.hp = if aid == 5 { 0 } else { 1000 };
        characters.insert(aid, json!({"name":p.name,"map":"lacPhong"}));
        room.players.insert(p.session_id.clone(), p);
    }
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
    tick_with_draw(&state, &mut room, &mut characters, NOW + 800, &mut || 0.5);
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1100, &mut || 0.5);
    assert_eq!(
        room.players["test"].hp, 745,
        "three friends reduce 280 damage to 255"
    );
    room.players.get_mut("friend2").unwrap().x = 30.;
    room.players.get_mut("friend3").unwrap().hp = 0;
    tick_with_draw(&state, &mut room, &mut characters, NOW + 1900, &mut || 0.5);
    assert_eq!(
        room.players["test"].hp, 473,
        "only the remaining live nearby friend protects the next strike"
    );
}

#[test]
fn lightning_lethal_last_strike_prevents_clear_and_disconnect_gaps_never_award_rewards() {
    for (hp, gap) in [(200, 0), (1000, 6000)] {
        let (state, mut room, mut characters, _) = fixture(18);
        room.players.get_mut("test").unwrap().hp = hp;
        let ch = characters.get_mut(&1).unwrap();
        ch["trial"]["ends"] = json!(NOW + 1100);
        tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
        tick_with_draw(
            &state,
            &mut room,
            &mut characters,
            NOW + 1100 + gap,
            &mut || 0.5,
        );
        assert!(characters[&1]["trial"].is_null());
        assert_eq!(characters[&1]["lk"]["n"], 18);
        assert_eq!(owned_material(&characters[&1], "loiTuy"), 0);
    }
}

#[test]
fn lightning_clear_grants_permanent_milestones_once_and_practice_cannot_unlock_next_tier() {
    let (state, mut room, mut characters, _) = fixture(26);
    characters.get_mut(&1).unwrap()["trial"]["ends"] = json!(NOW);
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
    let ch = &characters[&1];
    assert_eq!(ch["lk"]["n"], 27);
    assert_eq!(ch["titles"]["own"], json!(["lkDanLoi", "lkTieuThanh"]));
    assert_eq!(ch["cos"]["own"], json!(["khungLk9", "khungLk27"]));
    assert_eq!(owned_material(ch, "loiTuy"), 10);
    let before = ch.clone();
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
    assert_eq!(characters[&1], before);
    let ch = characters.get_mut(&1).unwrap();
    ch["lk"]["n"] = json!(26);
    ch["titles"] = json!({"own":[]});
    ch["cos"] = json!({"own":[]});
    ch["trial"] = json!({"lk":true,"k":26,"map":"lacPhong","at":NOW,"ends":NOW,"lastTick":NOW,"practice":true});
    tick_with_draw(&state, &mut room, &mut characters, NOW, &mut || 0.5);
    assert_eq!(characters[&1]["titles"]["own"], json!(["lkDanLoi"]));
    assert_eq!(characters[&1]["cos"]["own"], json!(["khungLk9"]));
    assert_eq!(owned_material(&characters[&1], "loiTuy"), 16);
}

#[test]
fn earned_progression_milestones_follow_committed_thresholds_and_preserve_owned_rewards() {
    let (state, _, mut characters, _) = fixture(80);
    let ch = characters.get_mut(&1).unwrap();
    ch["linhThach"] = json!(1_000_000_000);
    ch["trial"] = Value::Null;
    ch["tt"] = json!({"n":{"thanhLong":28,"huyenVu":28,"bachHo":28,"chuTuoc":27}});
    ch["inventory"] = json!([{"id":"tinhDang","qty":15,"uid":"lastStar"}]);
    ch["titles"] = json!({"own":["existing"],"exp":{"existing":NOW+1000,"ttTuTuong":NOW+1}});
    let before = ch.clone();
    assert!(action(
        &state,
        ch,
        "ttLight",
        &json!({"ph":"chuTuoc","k":1}),
        "2026-11-29",
        NOW,
        &mut || 0.5
    )
    .is_err());
    assert_eq!(
        *ch, before,
        "a rejected action grants nothing and spends nothing"
    );
    ch["inventory"][0]["qty"] = json!(16);
    action(
        &state,
        ch,
        "ttLight",
        &json!({"ph":"chuTuoc","k":1}),
        "2026-11-29",
        NOW,
        &mut || 0.5,
    )
    .unwrap();
    assert!(ch["titles"]["own"]
        .as_array()
        .unwrap()
        .contains(&json!("ttTuTuong")));
    assert!(ch["titles"]["own"]
        .as_array()
        .unwrap()
        .contains(&json!("existing")));
    assert!(
        ch["titles"]["exp"]["ttTuTuong"].is_null(),
        "earned titles have permanent ownership"
    );
    assert_eq!(ch["titles"]["exp"]["existing"], NOW + 1000);
    ch["dq"] = json!({"vi":99,"pick":["sat"],"dn":100});
    action(
        &state,
        ch,
        "dqUp",
        &json!({"n":1}),
        "2026-11-29",
        NOW,
        &mut || 0.5,
    )
    .unwrap();
    for title in ["dao10", "dao50", "dao100"] {
        assert!(ch["titles"]["own"]
            .as_array()
            .unwrap()
            .contains(&json!(title)));
    }
    let owned = ch["titles"]["own"].clone();
    sync_progression_milestones(ch);
    assert_eq!(
        ch["titles"]["own"], owned,
        "milestones never duplicate ownership"
    );
}

#[tokio::test]
async fn lightning_save_failure_rolls_back_warning_queue_damage_and_outbound_packets() {
    let (state, mut room, characters, mut rx) = fixture(18);
    state.db.write().await.characters = characters;
    state.save_db().await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, staged| {
            tick_with_draw(&state, staged, &mut db.characters, NOW, &mut || 0.5);
            Ok(())
        })
        .await
        .is_err()
    );
    assert!(state.db.read().await.characters[&1]["trial"]["strikes"].is_null());
    assert!(rx.try_recv().is_err(), "uncommitted warnings stay private");
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, staged| {
        tick_with_draw(&state, staged, &mut db.characters, NOW, &mut || 0.5);
        Ok(())
    })
    .await
    .unwrap();
    assert_eq!(
        effects(&mut rx).iter().filter(|e| e["k"] == "tele").count(),
        1
    );
    let scheduled = state.db.read().await.characters[&1]["trial"].clone();
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, staged| {
            tick_with_draw(&state, staged, &mut db.characters, NOW + 1100, &mut || 0.5);
            Ok(())
        })
        .await
        .is_err()
    );
    assert_eq!(state.db.read().await.characters[&1]["trial"], scheduled);
    assert_eq!(room.players["test"].hp, 1000);
    assert!(rx.try_recv().is_err(), "uncommitted hits stay private");
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, staged| {
        tick_with_draw(&state, staged, &mut db.characters, NOW + 1100, &mut || 0.5);
        Ok(())
    })
    .await
    .unwrap();
    assert_eq!(room.players["test"].hp, 720);
    assert_eq!(
        effects(&mut rx).iter().filter(|e| e["k"] == "hit").count(),
        1
    );
    let durable: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(durable.characters[&1]["hp"], 720);
    assert_eq!(strikes(&durable.characters[&1]).len(), 2);

    state.db.write().await.characters.get_mut(&1).unwrap()["trial"]["ends"] = json!(NOW + 2200);
    state.save_db().await.unwrap();
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, staged| {
            tick_with_draw(&state, staged, &mut db.characters, NOW + 2200, &mut || 0.5);
            Ok(())
        })
        .await
        .is_err()
    );
    assert_eq!(state.db.read().await.characters[&1]["lk"]["n"], 18);
    assert_eq!(room.players["test"].hp, 720);
    assert!(
        rx.try_recv().is_err(),
        "a failed reward save cannot announce victory"
    );
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, staged| {
        tick_with_draw(&state, staged, &mut db.characters, NOW + 2200, &mut || 0.5);
        Ok(())
    })
    .await
    .unwrap();
    let results: Vec<_> = messages(&mut rx)
        .into_iter()
        .filter(|packet| packet["type"] == "actResult")
        .collect();
    assert_eq!(results.len(), 1);
    assert_eq!(results[0]["data"]["act"], "loiKiep");
    assert_eq!(results[0]["data"]["won"], true);
    assert_eq!(results[0]["data"]["k"], 19);
    assert_eq!(results[0]["data"]["ms"], 2200);
    assert_eq!(results[0]["data"]["items"][0]["qty"], 10);
    assert_eq!(state.db.read().await.characters[&1]["lk"]["n"], 19);
    assert_eq!(
        owned_material(&state.db.read().await.characters[&1], "loiTuy"),
        10
    );
}

#[tokio::test]
async fn lightning_loss_result_is_delivered_only_with_the_committed_death() {
    let (state, mut room, mut characters, mut rx) = fixture(18);
    room.players.get_mut("test").unwrap().hp = 200;
    characters.get_mut(&1).unwrap()["trial"]["strikes"] = json!([{
        "kind":"duoi","warnAt":NOW-1100,"hitAt":NOW,"x":10.,"y":10.
    }]);
    state.db.write().await.characters = characters;
    state.save_db().await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, staged| {
            tick_with_draw(&state, staged, &mut db.characters, NOW, &mut || 0.5);
            Ok(())
        })
        .await
        .is_err()
    );
    assert_eq!(room.players["test"].hp, 200);
    assert!(rx.try_recv().is_err());
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, staged| {
        tick_with_draw(&state, staged, &mut db.characters, NOW, &mut || 0.5);
        Ok(())
    })
    .await
    .unwrap();
    let results: Vec<_> = messages(&mut rx)
        .into_iter()
        .filter(|packet| packet["type"] == "actResult")
        .collect();
    assert_eq!(results.len(), 1);
    assert_eq!(results[0]["data"]["won"], false);
    assert_eq!(results[0]["data"]["left"], false);
    assert_eq!(results[0]["data"]["hp"], 0.);
    assert_eq!(results[0]["data"]["items"], json!([]));
    assert_eq!(room.players["test"].hp, 0);
    assert_eq!(room.players["test"].action, "dead");
    assert!(state.db.read().await.characters[&1]["trial"].is_null());
}

#[tokio::test]
async fn lightning_full_bag_awards_one_durable_mail_without_losing_the_clear() {
    let (state, mut room, mut characters, mut rx) = fixture(8);
    let ch = characters.get_mut(&1).unwrap();
    let cap = crate::systems::inventory_smith::bag_capacity(&state, ch);
    ch["inventory"] = json!((0..cap)
        .map(|n| json!({"uid":format!("full-{n}"),"id":"hoiKhiDan","qty":1,"locked":true}))
        .collect::<Vec<_>>());
    ch["mail"] = json!([{"id":"existing-mail","items":[],"claimed":false,"read":false}]);
    ch["trial"]["ends"] = json!(NOW + 1000);
    ch["trial"]["next"] = json!(NOW + 10_000);
    state.db.write().await.characters = characters;
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, staged| {
            tick_with_draw(&state, staged, &mut db.characters, NOW + 1000, &mut || 0.5);
            Ok(())
        })
        .await
        .is_err()
    );
    assert_eq!(state.db.read().await.characters[&1], before);
    assert!(rx.try_recv().is_err());
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    crate::ws::commit_room_change(&state, &mut room, |db, staged| {
        tick_with_draw(&state, staged, &mut db.characters, NOW + 1000, &mut || 0.5);
        Ok(())
    })
    .await
    .unwrap();
    let saved = state.db.read().await.characters[&1].clone();
    assert!(saved["trial"].is_null());
    assert_eq!(saved["lk"]["n"], 9);
    assert!(saved["titles"]["own"]
        .as_array()
        .unwrap()
        .contains(&json!("lkDanLoi")));
    assert_eq!(saved["inventory"], before["inventory"]);
    assert_eq!(saved["mail"].as_array().unwrap().len(), 2);
    assert_eq!(saved["mail"][0], before["mail"][0]);
    assert_eq!(
        saved["mail"][1]["items"],
        json!([{"id":"loiTuy","qty":10,"bound":true}])
    );
    let received = messages(&mut rx);
    assert_eq!(
        received.iter().filter(|p| p["type"] == "actResult").count(),
        1
    );
    assert!(received.iter().any(|p| p["type"] == "actResult"
        && p["data"]["won"] == true
        && p["data"]["mail"] == true));
    assert!(received
        .iter()
        .any(|p| p["type"] == "mail" && p["data"]["list"] == saved["mail"]));
    crate::ws::commit_room_change(&state, &mut room, |db, staged| {
        tick_with_draw(&state, staged, &mut db.characters, NOW + 2000, &mut || 0.5);
        Ok(())
    })
    .await
    .unwrap();
    assert_eq!(state.db.read().await.characters[&1]["mail"], saved["mail"]);
    assert!(messages(&mut rx).iter().all(|p| p["type"] != "actResult"));
    let durable: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(durable.characters[&1]["mail"], saved["mail"]);
}
