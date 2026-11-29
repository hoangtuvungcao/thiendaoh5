use super::*;
use crate::state::AccountRecord;
use tokio::sync::RwLock;

const NOW: i64 = 1_795_946_400_000;

fn fixture() -> (
    Arc<AppState>,
    PersistentDb,
    MapRoom,
    Vec<mpsc::UnboundedReceiver<String>>,
) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    let mut players = HashMap::new();
    let mut rx = vec![];
    for aid in 1..=2 {
        let sid = format!("partner-{aid}");
        let token = format!("token-{aid}");
        let name = format!("Couple {aid}");
        let (tx, receiver) = mpsc::unbounded_channel();
        rx.push(receiver);
        let mut p = crate::state::test_support::player(aid, tx);
        p.session_id = sid.clone();
        p.auth_token = token.clone();
        p.name = name.clone();
        p.hp = 200;
        p.max_hp = 500;
        p.x = 10. + (aid - 1) as f64 * 10.;
        p.y = 20.;
        db.accounts.insert(
            name.clone(),
            AccountRecord {
                id: aid,
                username: name.clone(),
                password: String::new(),
                token,
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 1,
            },
        );
        db.characters.insert(aid,json!({"id":format!("r-{aid}"),"name":name,"sect":"thaiHu","realm":3,"layer":1,
            "map":"vanKhe","instance":"","line":1,"partner":format!("Couple {}",3-aid),
            "svPartner":{"since":10,"love":1500},"hp":200,"mp":100,"effects":[],"stats":{"maxHp":500,"maxMp":100}}));
        state.active_sessions.insert(aid, sid.clone());
        players.insert(sid, p);
    }
    let room = MapRoom {
        room_id: "room_vanKhe_1".into(),
        map_id: "vanKhe".into(),
        line: 1,
        players,
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 3,
        skill_pulses: vec![],
        arena: None,
    };
    (state, db, room, rx)
}

fn packets(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|p| serde_json::from_str(&p).unwrap())
        .collect()
}

#[test]
fn partner_combat_constants_and_native_effects_match_public_source() {
    let script = r#"const c=await import('./web/src/game/data/companion.v2.js');const m=await import('./web/src/game/data/maps.js');console.log(JSON.stringify({skills:c.c,save:c.d,song:c.q,love:c.y,meditation:c.J,effects:{song:m.fm.songKiem.mods,save:m.fm.dongSinh.mods,aura:m.fm.dongTam}}));"#;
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
    let public: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(public["song"]["range"].as_f64(), Some(SONG_RANGE));
    assert_eq!(public["song"]["ms"].as_i64(), Some(SONG_MS));
    assert_eq!(public["song"]["cdMs"].as_i64(), Some(SONG_CD));
    assert_eq!(
        public["save"],
        json!({"hp":0.3,"ms":SAVE_MS,"cdMs":SAVE_CD})
    );
    assert_eq!(
        public["skills"]
            .as_array()
            .unwrap()
            .iter()
            .find(|s| s["id"] == "songKiem")
            .unwrap()["love"],
        5
    );
    assert_eq!(
        public["skills"]
            .as_array()
            .unwrap()
            .iter()
            .find(|s| s["id"] == "dongSinh")
            .unwrap()["love"],
        3
    );
    let (state, _, _, _) = fixture();
    assert_eq!(
        state.mechanics_raw["effects"]["songKiem"]["mods"],
        public["effects"]["song"]
    );
    assert_eq!(
        state.mechanics_raw["effects"]["dongSinh"]["mods"],
        public["effects"]["save"]
    );
    assert_eq!(public["love"], json!(LOVE_THRESHOLDS));
    assert_eq!(public["meditation"], 0.5);
    assert_eq!(
        state.mechanics_raw["effects"]["dongTam"],
        public["effects"]["aura"]
    );
}

#[test]
fn partner_dong_tam_proximity_uses_exact_native_stacks_without_healing_or_stacking_forever() {
    let (state, mut db, mut room, mut rx) = fixture();
    for at in [NOW, NOW + 80, NOW + 160] {
        let near = refresh_pair_effects(&state, &mut db, &mut room, at);
        assert_eq!(near.len(), 2);
        for p in room.players.values() {
            assert_eq!(p.effects["dongTam"].stacks, 5);
            assert_eq!(p.max_hp, 513);
            assert_eq!(p.hp, 200);
            assert_eq!(effects::modifier(&state, &p.effects, "dmgPct", at), 0.025);
        }
    }
    assert!(rx
        .iter_mut()
        .all(|r| packets(r).iter().any(|p| p["_op"] == "patch")));
    db.characters.get_mut(&1).unwrap()["svPartner"]["love"] = json!(25_000);
    refresh_pair_effects(&state, &mut db, &mut room, NOW + 240);
    assert_eq!(room.players["partner-1"].effects["dongTam"].stacks, 10);
    assert_eq!(room.players["partner-1"].max_hp, 525);
    room.players.get_mut("partner-1").unwrap().hp = 525;
    room.players.get_mut("partner-2").unwrap().x = 30.001;
    assert!(refresh_pair_effects(&state, &mut db, &mut room, NOW + 320).is_empty());
    for p in room.players.values() {
        assert!(!p.effects.contains_key("dongTam"));
        assert_eq!(p.max_hp, 500);
        assert!(p.hp <= 500);
    }
}

#[test]
fn partner_aura_refresh_leaves_unrelated_runtime_and_arena_fighter_stats_untouched() {
    for arena in [false, true] {
        let (state, mut db, mut room, mut rx) = fixture();
        db.characters.get_mut(&1).unwrap()["partner"] = Value::Null;
        if arena {
            room.map_id = super::super::arena::MAP.into();
        }
        for p in room.players.values_mut() {
            p.max_hp = 777;
            p.hp = 700;
        }
        assert!(refresh_pair_effects(&state, &mut db, &mut room, NOW).is_empty());
        for p in room.players.values() {
            assert_eq!((p.hp, p.max_hp), (700, 777));
        }
        assert!(rx.iter_mut().all(|r| r.try_recv().is_err()));
    }
}

#[test]
fn partner_shared_hunt_grants_one_love_per_actual_death_to_both_and_deduplicates_contributors() {
    let (state, mut db, room, mut rx) = fixture();
    let near = nearby(&state, &db, &room, NOW);
    assert!(grant_hunt_kill(
        &mut db,
        &room,
        near.get(&1),
        "monster-1",
        NOW
    ));
    assert!(!grant_hunt_kill(
        &mut db,
        &room,
        near.get(&2),
        "monster-1",
        NOW
    ));
    assert!(grant_hunt_kill(
        &mut db,
        &room,
        near.get(&2),
        "monster-2",
        NOW
    ));
    for aid in [1, 2] {
        assert_eq!(db.characters[&aid]["svPartner"]["love"], 1502);
    }
    for r in &mut rx {
        let got = packets(r);
        assert_eq!(got.iter().filter(|p| p["type"] == "partner").count(), 2);
        assert!(got
            .iter()
            .any(|p| p["type"] == "partner" && p["data"]["love"] == 1502));
    }
    assert!(!grant_hunt_kill(
        &mut db,
        &room,
        near.get(&1),
        "monster-3",
        NOW + 1
    ));
    let near = nearby(&state, &db, &room, NOW + 1);
    assert!(!grant_hunt_kill(
        &mut db,
        &room,
        near.get(&1),
        "monster-1",
        NOW + 1
    ));
    assert!(grant_hunt_kill(
        &mut db,
        &room,
        near.get(&1),
        "monster-1@next-life",
        NOW + 1
    ));
    assert_eq!(db.characters[&1]["svPartner"]["love"], 1503);
    db.characters.get_mut(&2).unwrap()["partner"] = Value::Null;
    assert!(!grant_hunt_kill(
        &mut db,
        &room,
        near.get(&1),
        "monster-4",
        NOW + 1
    ));
}

#[tokio::test]
async fn partner_native_direct_monster_deaths_include_world_boss_and_exclude_training_and_carts() {
    for case in ["ordinary", "world", "dummy", "cart"] {
        let (state, mut db, mut room, mut receivers) = fixture();
        let basic = state.find_basic_skill_for_sect("thaiHu");
        let source = state.get_or_create_room("vanKhe", 1).await;
        let mut monster = source
            .read()
            .await
            .monsters
            .values()
            .next()
            .unwrap()
            .clone();
        let id = match case {
            "dummy" => "sect_trial_dummy:kim",
            "cart" => "tongVan:partner-test:tieuXaThanhMoc",
            _ => "partner-real-monster",
        };
        monster.id = id.into();
        monster.x = 10.5;
        monster.y = 20.;
        monster.hp = 1;
        monster.max_hp = 1;
        monster.def = 0;
        monster.is_world_boss = case == "world";
        monster.is_boss = case == "world";
        monster.effects.clear();
        if case == "cart" {
            monster.kind = "tieuXaThanhMoc".into();
        }
        room.monsters.insert(id.into(), monster);
        for ch in db.characters.values_mut() {
            ch["stats"]["patk"] = json!(1_000_000);
            ch["stats"]["matk"] = json!(1_000_000);
            ch["stats"]["hit"] = json!(100.);
            ch["stats"]["crit"] = json!(0.);
        }
        let tx = room.players["partner-1"].tx.clone();
        *state.db.write().await = db;
        let room = Arc::new(RwLock::new(room));
        state.rooms.insert("room_vanKhe_1".into(), room.clone());
        super::super::combat::execute_skill_cast(
            &state,
            &room,
            "partner-1",
            1,
            &tx,
            &basic,
            Some(id.into()),
        )
        .await;
        let saved = state.db.read().await;
        let expected = if matches!(case, "ordinary" | "world") {
            1501
        } else {
            1500
        };
        for aid in [1, 2] {
            assert_eq!(
                saved.characters[&aid]["svPartner"]["love"], expected,
                "{case}"
            );
        }
        if matches!(case, "ordinary" | "world") {
            let room = room.read().await;
            assert_eq!(room.monsters[id].hp, 0, "{case}");
            let receipt = format!("{}:{id}:", room.room_id);
            assert!(
                saved.characters[&1]["svPartnerHunt"]
                    .to_string()
                    .contains(&receipt),
                "{case}"
            );
            assert!(receivers
                .iter_mut()
                .all(|rx| packets(rx).iter().any(|p| p["type"] == "partner")));
        }
    }
}

#[test]
fn partner_dual_cultivation_adds_public_fifty_percent_and_three_love_per_earned_minute() {
    let (state, mut db, mut room, mut rx) = fixture();
    for p in room.players.values_mut() {
        p.meditate = true;
    }
    for second in 0..=60 {
        let bonuses = tick_dual_cultivation(&state, &mut db, &room, NOW + second * 1000);
        assert_eq!(bonuses.get(&1), Some(&0.5));
        assert_eq!(bonuses.get(&2), Some(&0.5));
    }
    for aid in [1, 2] {
        assert_eq!(db.characters[&aid]["svPartner"]["love"], 1503);
    }
    assert!(rx.iter_mut().all(|r| packets(r)
        .iter()
        .any(|p| p["type"] == "partner" && p["data"]["love"] == 1503)));
    // An offline gap contributes no elapsed time and cannot manufacture love.
    tick_dual_cultivation(&state, &mut db, &room, NOW + 86_400_000);
    assert_eq!(db.characters[&1]["svPartner"]["love"], 1503);
    room.players.get_mut("partner-2").unwrap().meditate = false;
    assert!(tick_dual_cultivation(&state, &mut db, &room, NOW + 86_401_000).is_empty());
    assert_eq!(db.characters[&1]["svPartnerDual"]["last"], 0);
    room.players.get_mut("partner-2").unwrap().meditate = true;
    room.players.get_mut("partner-2").unwrap().x = 30.001;
    assert!(tick_dual_cultivation(&state, &mut db, &room, NOW + 86_402_000).is_empty());
}

#[tokio::test]
async fn partner_hunting_and_dual_partial_minutes_commit_atomically_and_restore() {
    let (state, mut db, mut room, mut rx) = fixture();
    for p in room.players.values_mut() {
        p.meditate = true;
    }
    for second in 0..=30 {
        tick_dual_cultivation(&state, &mut db, &room, NOW + second * 1000);
    }
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    state.set_test_persist_failure(true);
    let before = state.db.read().await.clone();
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, room| {
            let near = nearby(&state, db, room, NOW + 31_000);
            assert!(grant_hunt_kill(
                db,
                room,
                near.get(&1),
                "monster",
                NOW + 31_000
            ));
            tick_dual_cultivation(&state, db, room, NOW + 31_000);
            Ok(())
        })
        .await
        .is_err()
    );
    state.set_test_persist_failure(false);
    assert_eq!(*state.db.read().await, before);
    assert!(rx.iter_mut().all(|r| r.try_recv().is_err()));
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    let mut db = restored.db.read().await.clone();
    // A fresh session has no backfill from the previous process downtime.
    tick_dual_cultivation(&state, &mut db, &room, NOW + 3_600_000);
    for second in 1..=30 {
        tick_dual_cultivation(&state, &mut db, &room, NOW + 3_600_000 + second * 1000);
    }
    assert_eq!(db.characters[&1]["svPartner"]["love"], 1503);
    assert_eq!(db.characters[&2]["svPartner"]["love"], 1503);
}

#[test]
fn partner_song_kiem_applies_real_native_buffs_without_healing_and_expires_exactly() {
    let (state, mut db, mut room, mut rx) = fixture();
    room.players.get_mut("partner-2").unwrap().x = 25.;
    activate_in_room(&state, &mut db, &mut room, "partner-1", 1, NOW).unwrap();
    assert_eq!(db.characters[&1]["songKiemAt"], NOW + SONG_CD);
    assert!(db.characters[&2]["songKiemAt"].is_null());
    for p in room.players.values() {
        assert_eq!(p.hp, 200, "Song Kiếm never acts as a full heal");
        assert_eq!(effects::modifier(&state, &p.effects, "dmgPct", NOW), 0.15);
        assert_eq!(effects::modifier(&state, &p.effects, "crit", NOW), 0.05);
        assert_eq!(
            effects::modifier(&state, &p.effects, "dmgPct", NOW + SONG_MS),
            0.
        );
        let restored = effects::restore(&state, &db.characters[&p.account_id]["effects"], NOW + 1);
        assert!(restored.contains_key("songKiem"));
    }
    for r in &mut rx {
        let packets = packets(r);
        assert!(packets.iter().any(|p| p["type"] == "me"));
        assert!(packets
            .iter()
            .any(|p| p["type"] == "partner" && p["data"]["loveLv"] == 5));
        assert!(packets.iter().any(|p| p["_op"] == "patch"));
    }
    let before = db.characters.clone();
    assert!(activate_in_room(&state, &mut db, &mut room, "partner-1", 1, NOW + 1).is_err());
    assert_eq!(db.characters, before);
    activate_in_room(&state, &mut db, &mut room, "partner-1", 1, NOW + SONG_CD).unwrap();
}

#[test]
fn partner_song_kiem_rejects_unearned_distant_stale_dead_and_one_sided_pairs() {
    for variant in 0..13 {
        let (state, mut db, mut room, mut rx) = fixture();
        match variant {
            0 => db.characters.get_mut(&1).unwrap()["svPartner"]["love"] = json!(1499),
            1 => room.players.get_mut("partner-2").unwrap().x = 25.001,
            2 => {
                state.active_sessions.insert(2, "different-session".into());
            }
            3 => room.players.get_mut("partner-2").unwrap().auth_token = "invalid".into(),
            4 => room.players.get_mut("partner-2").unwrap().hp = 0,
            5 => room.players.get_mut("partner-2").unwrap().dead_at = NOW,
            6 => db.characters.get_mut(&2).unwrap()["map"] = json!("lacPhong"),
            7 => db.characters.get_mut(&2).unwrap()["partner"] = Value::Null,
            8 => db.characters.get_mut(&1).unwrap()["songKiemAt"] = json!(NOW + 1),
            9 => db.characters.get_mut(&2).unwrap()["instance"] = json!("another-private-room"),
            10 => room.players.get_mut("partner-2").unwrap().meditate = true,
            11 => db.characters.get_mut(&2).unwrap()["line"] = json!(2),
            _ => {
                room.players.get_mut("partner-2").unwrap().session_id = "different-room-slot".into()
            }
        }
        let before = db.characters.clone();
        assert!(
            activate_in_room(&state, &mut db, &mut room, "partner-1", 1, NOW).is_err(),
            "variant {variant}"
        );
        assert_eq!(db.characters, before, "variant {variant}");
        assert!(room
            .players
            .values()
            .all(|p| !p.effects.contains_key("songKiem")));
        assert!(rx.iter_mut().all(|r| r.try_recv().is_err()));
    }
}

#[test]
fn partner_dong_sinh_saves_real_monster_lethal_once_with_native_ninety_percent_reduction() {
    let (state, mut db, mut room, _rx) = fixture();
    room.players.get_mut("partner-2").unwrap().x = 30.;
    db.characters.get_mut(&1).unwrap()["svPartner"]["love"] = json!(300);
    let near = nearby(&state, &db, &room, NOW);
    let mut active = Effects::new();
    let mut hp = 0;
    assert!(save_from_monster(
        &state,
        &mut db,
        near.get(&1),
        &mut active,
        &mut hp,
        500,
        NOW
    ));
    assert_eq!(hp, 150);
    assert_eq!(db.characters[&1]["hp"], 150);
    assert_eq!(db.characters[&1]["dongSinhAt"], NOW + SAVE_CD);
    assert_eq!(effects::modifier(&state, &active, "dmgTakenPct", NOW), -0.9);
    assert_eq!(
        effects::absorb_with_base(&state, &mut active, 100, 0., NOW),
        10,
        "reduction preserves damage rather than making the target immune"
    );
    assert_eq!(
        effects::absorb_with_base(&state, &mut active, 100, 0., NOW + SAVE_MS),
        100
    );
    hp = 0;
    assert!(!save_from_monster(
        &state,
        &mut db,
        near.get(&1),
        &mut active,
        &mut hp,
        500,
        NOW
    ));
    let near = nearby(&state, &db, &room, NOW + SAVE_CD);
    assert!(save_from_monster(
        &state,
        &mut db,
        near.get(&1),
        &mut active,
        &mut hp,
        500,
        NOW + SAVE_CD
    ));
}

#[test]
fn partner_dong_sinh_rejects_unearned_stale_divorced_or_dead_donor_contexts() {
    for variant in 0..6 {
        let (state, mut db, mut room, _rx) = fixture();
        let mut near = nearby(&state, &db, &room, NOW);
        let now = if variant == 0 { NOW + 1 } else { NOW };
        match variant {
            1 => db.characters.get_mut(&1).unwrap()["svPartner"]["love"] = json!(299),
            2 => db.characters.get_mut(&2).unwrap()["partner"] = Value::Null,
            3 => db.characters.get_mut(&2).unwrap()["svPartner"]["since"] = json!(NOW),
            4 => remove_dead(&mut near, 2),
            5 => {
                room.players.get_mut("partner-2").unwrap().x = 30.001;
                near = nearby(&state, &db, &room, NOW);
            }
            _ => {}
        }
        let before = db.characters.clone();
        let mut active = Effects::new();
        let mut hp = 0;
        assert!(
            !save_from_monster(
                &state,
                &mut db,
                near.get(&1),
                &mut active,
                &mut hp,
                500,
                now
            ),
            "variant {variant}"
        );
        assert_eq!(hp, 0);
        assert!(active.is_empty());
        assert_eq!(db.characters, before);
    }
    let (state, mut db, room, _rx) = fixture();
    let near = nearby(&state, &db, &room, NOW);
    let mut hp = 1;
    assert!(
        !save_from_monster(
            &state,
            &mut db,
            near.get(&1),
            &mut Effects::new(),
            &mut hp,
            500,
            NOW
        ),
        "earlier Hoàn Dương save must not consume Đồng Sinh"
    );
}

#[test]
fn partner_pair_provenance_marks_only_current_nearby_shared_hunts() {
    let (state, mut db, mut room, _rx) = fixture();
    let near = nearby(&state, &db, &room, NOW);
    mark_daily_near(&mut db, &room, &near, NOW);
    assert_eq!(db.characters[&1]["svPartnerDailyNearAt"], NOW);
    assert_eq!(db.characters[&2]["svPartnerDailyNearAt"], NOW);
    room.players.get_mut("partner-2").unwrap().x = 31.;
    let near = nearby(&state, &db, &room, NOW + 1);
    mark_daily_near(&mut db, &room, &near, NOW + 1);
    assert!(db.characters[&1]["svPartnerDailyNearAt"].is_null());
    assert!(db.characters[&2]["svPartnerDailyNearAt"].is_null());
}

#[tokio::test]
async fn partner_effects_cooldowns_and_packets_rollback_together_and_survive_restart() {
    let (state, db, mut room, mut rx) = fixture();
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    state.set_test_persist_failure(true);
    assert!(
        crate::ws::commit_room_change(&state, &mut room, |db, room| activate_in_room(
            &state,
            db,
            room,
            "partner-1",
            1,
            NOW
        ))
        .await
        .is_err()
    );
    state.set_test_persist_failure(false);
    assert_eq!(*state.db.read().await, before);
    assert!(room.players.values().all(|p| p.effects.is_empty()));
    assert!(rx.iter_mut().all(|r| r.try_recv().is_err()));
    crate::ws::commit_room_change(&state, &mut room, |db, room| {
        activate_in_room(&state, db, room, "partner-1", 1, NOW)
    })
    .await
    .unwrap();
    let saved = state.db.read().await.characters.clone();
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(restored.db.read().await.characters, saved);
    let active = effects::restore(&restored, &saved[&1]["effects"], NOW + 1);
    assert_eq!(effects::modifier(&restored, &active, "crit", NOW + 1), 0.05);
}

#[tokio::test]
async fn partner_native_social_activation_finds_the_authoritative_room() {
    let (state, db, room, mut rx) = fixture();
    *state.db.write().await = db;
    state
        .rooms
        .insert(room.room_id.clone(), Arc::new(RwLock::new(room)));
    let (tx, _unused) = mpsc::unbounded_channel();
    activate(&state, 1, &tx).await.unwrap();
    assert!(
        state.db.read().await.characters[&1]["songKiemAt"]
            .as_i64()
            .unwrap()
            > chrono::Utc::now().timestamp_millis()
    );
    assert!(packets(&mut rx[0])
        .iter()
        .any(|p| p["type"] == "me" && p["data"]["songKiemAt"].is_number()));
}
