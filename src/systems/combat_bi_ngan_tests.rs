use super::*;
use crate::state::test_support;
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = test_support::state();
    let mut ch = state
        .build_new_character(1, "Healer", "biNgan", &json!({}), "tho")
        .await;
    ch["map"] = json!("bichThao");
    ch["realm"] = json!(1);
    ch["layer"] = json!(1);
    ch["skills"]["bn_hoanDuong"] = json!(1);
    ch["skills"]["bn_duongHon"] = json!(1);
    ch["skills"]["bn_vanHon"] = json!(1);
    ch["stats"] =
        json!({"maxHp":1000,"maxMp":1000,"patk":100,"matk":100,"hit":100,"crit":0,"aspd":1});
    ch["hp"] = json!(500);
    ch["mp"] = json!(1000);
    ch["lastCombatAt"] = json!(0);
    ch["cooldowns"] = json!({});
    state.db.write().await.characters.insert(1, ch);
    state.db.write().await.accounts.insert(
        "healer".into(),
        crate::state::AccountRecord {
            id: 1,
            username: "healer".into(),
            password: "test".into(),
            token: "test-token".into(),
            gamota_user_id: None,
            gamota_real: false,
            banned: false,
            ban_reason: None,
            created_at: 0,
        },
    );
    state.active_sessions.insert(1, "healer".into());
    let room = state.get_or_create_room("bichThao", 1).await;
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = test_support::player(1, tx.clone());
    player.session_id = "healer".into();
    player.name = "Healer".into();
    player.sect = "biNgan".into();
    player.realm = 1;
    player.hp = 500;
    player.max_hp = 1000;
    player.mp = 1000;
    player.max_mp = 1000;
    {
        let mut r = room.write().await;
        r.monsters.clear();
        r.players.insert("healer".into(), player);
    }
    (state, room, tx, rx)
}

async fn add_player(
    state: &Arc<AppState>,
    room: &Arc<RwLock<MapRoom>>,
    tx: &mpsc::UnboundedSender<String>,
    id: u64,
    sid: &str,
    kind: Option<&str>,
    distance: f64,
) {
    let mut ch = state
        .build_new_character(id, sid, "thaiHu", &json!({}), "kim")
        .await;
    ch["map"] = json!("bichThao");
    ch["realm"] = json!(1);
    ch["stats"] = json!({"maxHp":1000,"maxMp":100,"def":0,"res":0,"dodge":0});
    let mut p = test_support::player(id, tx.clone());
    p.session_id = sid.into();
    p.name = sid.into();
    p.realm = 1;
    p.x += distance;
    p.hp = 100;
    p.max_hp = 1000;
    if kind.is_some() {
        p.hp = 0;
        p.dead_at = chrono::Utc::now().timestamp_millis();
        p.action = "dead".into();
    }
    ch["hp"] = json!(p.hp);
    state.db.write().await.characters.insert(id, ch);
    state.db.write().await.accounts.insert(
        sid.into(),
        crate::state::AccountRecord {
            id,
            username: sid.into(),
            password: "test".into(),
            token: "test-token".into(),
            gamota_user_id: None,
            gamota_real: false,
            banned: false,
            ban_reason: None,
            created_at: 0,
        },
    );
    state.active_sessions.insert(id, sid.into());
    if let Some(kind) = kind {
        let mut db = state.db.write().await;
        record_death(&mut db, &p, kind, p.dead_at);
    }
    room.write().await.players.insert(sid.into(), p);
}

async fn cast(
    state: &Arc<AppState>,
    room: &Arc<RwLock<MapRoom>>,
    tx: &mpsc::UnboundedSender<String>,
    skill: &str,
) {
    super::super::execute_skill_cast(state, room, "healer", 1, tx, skill, None).await;
}

#[tokio::test]
async fn hoan_duong_cast_revives_only_recent_authorized_monster_corpses_and_buffs_live_allies() {
    let (state, room, tx, _rx) = fixture().await;
    add_player(&state, &room, &tx, 2, "corpse", Some("monster"), 1.0).await;
    add_player(&state, &room, &tx, 3, "pvp-corpse", Some("player"), 1.0).await;
    add_player(&state, &room, &tx, 4, "outside", Some("monster"), 6.01).await;
    add_player(&state, &room, &tx, 5, "living", None, 1.0).await;
    add_player(&state, &room, &tx, 6, "enemy", None, 1.0).await;
    add_player(&state, &room, &tx, 7, "stale", Some("monster"), 1.0).await;
    add_player(&state, &room, &tx, 8, "old-context", Some("monster"), 1.0).await;
    state.db.write().await.characters.get_mut(&6).unwrap()["pk"]["mode"] = json!("party");
    state.db.write().await.characters.get_mut(&8).unwrap()["svDeath"]["instance"] =
        json!("old-instance");
    room.write().await.players.get_mut("stale").unwrap().dead_at -= 6000;
    cast(&state, &room, &tx, "bn_hoanDuong").await;
    let cast_at = state.db.read().await.characters[&1]["lastCombatAt"]
        .as_i64()
        .unwrap();
    let r = room.read().await;
    assert_eq!(r.players["corpse"].hp, 350);
    assert_eq!(r.players["corpse"].dead_at, 0);
    assert!(r.players["corpse"].action.is_empty());
    for sid in ["pvp-corpse", "outside", "stale", "old-context"] {
        assert_eq!(r.players[sid].hp, 0, "{sid}");
        assert!(!r.players[sid].effects.contains_key("hoanDuong"), "{sid}");
    }
    for sid in ["healer", "corpse", "living"] {
        let e = &r.players[sid].effects["hoanDuong"];
        assert_eq!(e.until, cast_at + 8000);
    }
    assert!(!r.players["enemy"].effects.contains_key("hoanDuong"));
    assert_eq!(
        r.players["living"].hp, 100,
        "ordinary Hoàn Dương is a revive/save, not a fabricated heal"
    );
    let db = state.db.read().await;
    assert_eq!(db.characters[&2]["hp"], 350);
    assert!(db.characters[&2]["svDeath"].is_null());
    assert!(db.characters[&5]["effects"]
        .as_array()
        .unwrap()
        .iter()
        .any(|e| e["id"] == "hoanDuong"));
}

#[tokio::test]
async fn hoan_duong_failed_cast_withholds_resurrection_and_guard_until_storage_recovers() {
    let (state, room, tx, mut rx) = fixture().await;
    add_player(&state, &room, &tx, 2, "corpse", Some("monster"), 1.0).await;
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters.clone();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    cast(&state, &room, &tx, "bn_hoanDuong").await;
    assert_eq!(state.db.read().await.characters, before);
    assert_eq!(room.read().await.players["corpse"].hp, 0);
    assert_eq!(room.read().await.players["healer"].mp, 1000);
    assert!(!room.read().await.players["healer"]
        .effects
        .contains_key("hoanDuong"));
    assert!(!std::iter::from_fn(|| rx.try_recv().ok())
        .filter_map(|p| serde_json::from_str::<Value>(&p).ok())
        .any(|p| p["players"].is_object()));
    tokio::fs::remove_dir(&blocked).await.unwrap();
    cast(&state, &room, &tx, "bn_hoanDuong").await;
    assert_eq!(room.read().await.players["corpse"].hp, 350);
    assert!(room.read().await.players["healer"].mp < 1000);
    let disk: PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    let effects = effects::restore(
        &state,
        &disk.characters[&2]["effects"],
        chrono::Utc::now().timestamp_millis(),
    );
    assert!(
        effects.contains_key("hoanDuong"),
        "guard survives reconnect without resetting its expiry"
    );
}

#[tokio::test]
async fn hoan_duong_restricted_arena_maps_heal_without_guard_and_tower_never_revives() {
    for map in [
        "hoangLang1",
        "hoangLangBiKho",
        "dienVoTruong",
        "tranYeuThap",
    ] {
        let (state, room, tx, _rx) = fixture().await;
        add_player(&state, &room, &tx, 2, "corpse", Some("monster"), 1.0).await;
        let now = chrono::Utc::now().timestamp_millis();
        {
            let mut r = room.write().await;
            r.map_id = map.into();
            r.room_id = format!("room_{map}_1");
            let mut db = state.db.write().await;
            for ch in db.characters.values_mut() {
                ch["map"] = json!(map);
                ch["svDeath"]["map"] = json!(map);
            }
            if map == "dienVoTruong" {
                // Tournament support is scoped to a live private room. Model
                // the healer's room identity instead of an unadmitted public
                // room, where the tournament guard correctly denies healing.
                let instance = "td-1795953000000-1";
                r.room_id = format!("room_{map}_{instance}_1");
                db.characters.get_mut(&1).unwrap()["instance"] = json!(instance);
                db.characters.get_mut(&1).unwrap()["line"] = json!(1);
            }
            hoan_duong(
                &state,
                &mut db,
                &mut r,
                "healer",
                &state.skills_catalog["bn_hoanDuong"],
                now,
            )
            .unwrap();
        }
        let r = room.read().await;
        assert_eq!(r.players["corpse"].hp, 0, "{map}");
        if map != "tranYeuThap" {
            assert_eq!(r.players["healer"].hp, 750, "{map}");
            assert!(
                !r.players["healer"].effects.contains_key("hoanDuong"),
                "{map}"
            );
        }
    }
}

#[test]
fn hoan_duong_monster_guard_is_one_shot_fixed_expiry_and_reconnect_keeps_corpse_provenance() {
    let state = test_support::state();
    for map in [
        "bichThao",
        "chienTruong",
        "tienMinhDai",
        "hoangLang1",
        "luanKiemDai",
        "dienVoTruong",
    ] {
        let mut active = effects::Effects::new();
        effects::apply(
            &state,
            &mut active,
            &json!({"id":"hoanDuong","to":"target","durationMs":8000}),
            20,
            1000,
            1000,
        );
        let mut hp = 0;
        let saved = save_from_monster(&json!({}), &mut active, &mut hp, 1000, map, 8999);
        assert_eq!(saved, map == "bichThao", "{map}");
        assert_eq!(hp, if saved { 300 } else { 0 });
        if saved {
            hp = 0;
            assert!(!save_from_monster(
                &json!({}),
                &mut active,
                &mut hp,
                1000,
                map,
                8999
            ));
        }
        assert!(!save_from_monster(
            &json!({}),
            &mut active,
            &mut hp,
            1000,
            map,
            9000
        ));
    }
    let mut db = PersistentDb::default();
    db.characters
        .insert(1, json!({"map":"bichThao","instance":""}));
    let (tx, _rx) = mpsc::unbounded_channel();
    let mut p = test_support::player(1, tx);
    p.hp = 0;
    record_death(&mut db, &p, "player", 1000);
    let disk: PersistentDb = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    assert_eq!(restored_dead_at(&disk.characters[&1], 9000), 1000);
    assert_eq!(disk.characters[&1]["svDeath"]["kind"], "player");
}

#[tokio::test]
async fn van_hon_enemy_death_waters_and_heals_only_live_allies_inside_owned_altar() {
    let (state, room, tx, _rx) = fixture().await;
    add_player(&state, &room, &tx, 2, "ally", None, 1.0).await;
    add_player(&state, &room, &tx, 3, "far", None, 8.0).await;
    add_player(&state, &room, &tx, 4, "enemy", None, 1.0).await;
    state.db.write().await.characters.get_mut(&4).unwrap()["pk"]["mode"] = json!("party");
    cast(&state, &room, &tx, "bn_duongHon").await;
    let now = chrono::Utc::now().timestamp_millis();
    let mut r = room.write().await;
    let mut db = state.db.write().await;
    let (x, y) = (r.players["healer"].x, r.players["healer"].y);
    enemy_fell(&state, &mut db, &mut r, x + 8.0, y, None, now).unwrap();
    enemy_fell(&state, &mut db, &mut r, x, y, Some("ally"), now).unwrap();
    assert_eq!(r.players["ally"].hp, 100);
    assert_eq!(
        r.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
        0
    );
    for _ in 0..3 {
        enemy_fell(&state, &mut db, &mut r, x, y, None, now).unwrap();
    }
    assert_eq!(r.players["ally"].hp, 148);
    assert_eq!(db.characters[&2]["hp"], 148);
    assert_eq!(r.players["far"].hp, 100);
    assert_eq!(r.players["enemy"].hp, 100);
    assert_eq!(r.zones.values().next().unwrap()["fx"], "bnAltar2");
    assert_eq!(
        r.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
        3
    );
    db.characters.get_mut(&1).unwrap()["skills"]["bn_vanHon"] = json!(0);
    enemy_fell(&state, &mut db, &mut r, x, y, None, now).unwrap();
    assert_eq!(
        r.players["ally"].hp, 148,
        "unlearned passive cannot grant a heal or water"
    );
}

#[tokio::test]
async fn van_hon_kill_heal_and_altar_growth_roll_back_as_one_room_commit() {
    let (state, room, tx, mut rx) = fixture().await;
    add_player(&state, &room, &tx, 2, "ally", None, 1.0).await;
    cast(&state, &room, &tx, "bn_duongHon").await;
    state.save_db().await.unwrap();
    while rx.try_recv().is_ok() {}
    let now = chrono::Utc::now().timestamp_millis();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    let mut r = room.write().await;
    let (x, y) = (r.players["healer"].x, r.players["healer"].y);
    let before = state.db.read().await.characters.clone();
    assert!(
        crate::ws::commit_room_change(&state, &mut r, |db, pending| enemy_fell(
            &state, db, pending, x, y, None, now
        ))
        .await
        .is_err()
    );
    assert_eq!(state.db.read().await.characters, before);
    assert_eq!(r.players["ally"].hp, 100);
    assert_eq!(
        r.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
        0
    );
    assert!(rx.try_recv().is_err());
    tokio::fs::remove_dir(&blocked).await.unwrap();
    crate::ws::commit_room_change(&state, &mut r, |db, pending| {
        enemy_fell(&state, db, pending, x, y, None, now)
    })
    .await
    .unwrap();
    assert_eq!(r.players["ally"].hp, 116);
    assert_eq!(
        r.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"],
        1
    );
}

#[tokio::test]
async fn van_hon_real_direct_kill_transition_triggers_once_without_replaying_corpse_rewards() {
    let (state, room, tx, _rx) = fixture().await;
    let sample_room = state.get_or_create_room("bichThao", 2).await;
    let mut monster = sample_room
        .read()
        .await
        .monsters
        .values()
        .next()
        .unwrap()
        .clone();
    monster.id = "passive-kill".into();
    monster.hp = 1;
    monster.max_hp = 1;
    monster.def = 0;
    monster.x = 12.;
    monster.y = 16.5;
    monster.effects.clear();
    room.write()
        .await
        .monsters
        .insert(monster.id.clone(), monster);
    cast(&state, &room, &tx, "bn_duongHon").await;
    {
        let mut r = room.write().await;
        r.players.get_mut("healer").unwrap().last_attack_at = 0;
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["lastCombatAt"] = json!(0);
    }
    let basic = state.find_basic_skill_for_sect("biNgan");
    super::super::execute_skill_cast(
        &state,
        &room,
        "healer",
        1,
        &tx,
        &basic,
        Some("passive-kill".into()),
    )
    .await;
    let waters = room.read().await.skill_pulses[0]
        .definition
        .as_ref()
        .unwrap()["_altarState"]["waters"]
        .clone();
    assert_eq!(room.read().await.monsters["passive-kill"].hp, 0);
    assert_eq!(waters, 1);
    {
        let mut r = room.write().await;
        let player = r.players.get_mut("healer").unwrap();
        player.last_attack_at = 0;
        player.skill_cooldowns.clear();
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["lastCombatAt"] = json!(0);
        db.characters.get_mut(&1).unwrap()["cooldowns"] = json!({});
    }
    super::super::execute_skill_cast(
        &state,
        &room,
        "healer",
        1,
        &tx,
        &basic,
        Some("passive-kill".into()),
    )
    .await;
    assert_eq!(
        room.read().await.skill_pulses[0]
            .definition
            .as_ref()
            .unwrap()["_altarState"]["waters"],
        1
    );
}

#[tokio::test]
async fn muon_menh_selects_weakest_authorized_live_ally_then_self_and_rebounds_only_if_all_full() {
    let (state, room, tx, _rx) = fixture().await;
    add_player(&state, &room, &tx, 2, "ally", None, 1.0).await;
    add_player(&state, &room, &tx, 3, "outside", None, 6.01).await;
    add_player(&state, &room, &tx, 4, "enemy", None, 1.0).await;
    add_player(&state, &room, &tx, 5, "corpse", Some("monster"), 1.0).await;
    add_player(&state, &room, &tx, 6, "replaced", None, 1.0).await;
    state.active_sessions.insert(6, "new-session".into());
    let mut r = room.write().await;
    for sid in ["outside", "enemy", "replaced"] {
        r.players.get_mut(sid).unwrap().hp = 1;
    }
    let mut db = state.db.write().await;
    db.characters.get_mut(&1).unwrap()["skills"]["bn_muonMenh"] = json!(1);
    db.characters.get_mut(&1).unwrap()["skills"]["bn_vanHon"] = json!(0);
    db.characters.get_mut(&4).unwrap()["pk"]["mode"] = json!("party");
    let def = &state.skills_catalog[&state.find_basic_skill_for_sect("biNgan")];
    let now = chrono::Utc::now().timestamp_millis();
    assert_eq!(
        borrow_life(&state, &mut db, &mut r, "healer", def, 1000, now).unwrap(),
        0
    );
    assert_eq!(r.players["ally"].hp, 163);
    assert_eq!(r.players["healer"].hp, 500);
    assert_eq!(db.characters[&2]["hp"], 163);
    r.players.get_mut("ally").unwrap().hp = 1000;
    assert_eq!(
        borrow_life(&state, &mut db, &mut r, "healer", def, 1000, now).unwrap(),
        0
    );
    assert_eq!(r.players["healer"].hp, 563);
    r.players.get_mut("healer").unwrap().hp = 1000;
    assert_eq!(
        borrow_life(&state, &mut db, &mut r, "healer", def, 1000, now).unwrap(),
        63
    );
    assert_eq!(r.players["corpse"].hp, 0);
    for sid in ["outside", "enemy", "replaced"] {
        assert_eq!(r.players[sid].hp, 1, "{sid}");
    }
}

#[tokio::test]
async fn muon_menh_respects_direct_healing_modifiers_and_rolls_back_with_the_hit() {
    let (state, room, tx, mut rx) = fixture().await;
    add_player(&state, &room, &tx, 2, "ally", None, 1.0).await;
    {
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["skills"]["bn_muonMenh"] = json!(1);
        db.characters.get_mut(&1).unwrap()["skills"]["bn_vanHon"] = json!(0);
        db.characters.get_mut(&1).unwrap()["skills"]["bn_sinhSinh"] = json!(10);
        db.characters.get_mut(&1).unwrap()["stats"]["healOut"] = json!(0.1);
        db.characters.get_mut(&2).unwrap()["stats"]["healPct"] = json!(0.2);
    }
    state.save_db().await.unwrap();
    while rx.try_recv().is_ok() {}
    let now = chrono::Utc::now().timestamp_millis();
    let def = &state.skills_catalog[&state.find_basic_skill_for_sect("biNgan")];
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    let mut r = room.write().await;
    let before = state.db.read().await.characters.clone();
    assert!(
        crate::ws::commit_room_change(&state, &mut r, |db, pending| {
            borrow_life(&state, db, pending, "healer", def, 1000, now).map(|_| ())
        })
        .await
        .is_err()
    );
    assert_eq!(state.db.read().await.characters, before);
    assert_eq!(r.players["ally"].hp, 100);
    assert!(rx.try_recv().is_err());
    tokio::fs::remove_dir(&blocked).await.unwrap();
    crate::ws::commit_room_change(&state, &mut r, |db, pending| {
        borrow_life(&state, db, pending, "healer", def, 1000, now).map(|_| ())
    })
    .await
    .unwrap();
    assert_eq!(r.players["ally"].hp, 214);
    assert_eq!(state.db.read().await.characters[&2]["hp"], 214);
}

#[tokio::test]
async fn muon_menh_live_monster_cast_returns_only_one_nonrecursive_damage_leaf() {
    let (state, room, tx, mut rx) = fixture().await;
    let sample_room = state.get_or_create_room("bichThao", 2).await;
    let mut monster = sample_room
        .read()
        .await
        .monsters
        .values()
        .next()
        .unwrap()
        .clone();
    monster.id = "borrow-target".into();
    monster.hp = 10000;
    monster.max_hp = 10000;
    monster.def = 0;
    monster.x = 12.;
    monster.y = 16.5;
    monster.effects.clear();
    {
        let mut r = room.write().await;
        r.monsters.insert(monster.id.clone(), monster);
        r.players.get_mut("healer").unwrap().hp = 1000;
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["skills"]["bn_muonMenh"] = json!(1);
        db.characters.get_mut(&1).unwrap()["hp"] = json!(1000);
    }
    let basic = state.find_basic_skill_for_sect("biNgan");
    super::super::execute_skill_cast(
        &state,
        &room,
        "healer",
        1,
        &tx,
        &basic,
        Some("borrow-target".into()),
    )
    .await;
    let hits: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .filter_map(|p| serde_json::from_str::<Value>(&p).ok())
        .filter(|p| p["type"] == "fx")
        .flat_map(|p| p["data"].as_array().cloned().unwrap_or_default())
        .filter(|e| e["k"] == "hit" && e["to"] == "borrow-target")
        .collect();
    let ordinary: i64 = hits
        .iter()
        .filter(|e| e["by"] != "muonMenh")
        .map(|e| e["dmg"].as_i64().unwrap_or(0))
        .sum();
    let leaves: Vec<_> = hits.iter().filter(|e| e["by"] == "muonMenh").collect();
    assert!(ordinary > 0);
    assert_eq!(leaves.len(), 1);
    let rebound = leaves[0]["dmg"].as_i64().unwrap();
    assert_eq!(rebound, (ordinary as f64 * 0.113).round() as i64);
    assert_eq!(
        room.read().await.monsters["borrow-target"].hp,
        10000 - ordinary - rebound
    );
    assert_eq!(room.read().await.players["healer"].hp, 1000);
}

#[tokio::test]
async fn muon_menh_live_player_cast_heals_ally_and_full_allies_return_one_leaf_to_admitted_enemy() {
    for all_full in [false, true] {
        let (state, room, tx, mut rx) = fixture().await;
        add_player(&state, &room, &tx, 2, "victim", None, 1.0).await;
        add_player(&state, &room, &tx, 3, "ally", None, 1.0).await;
        {
            let mut r = room.write().await;
            r.players.get_mut("healer").unwrap().hp = 1000;
            r.players.get_mut("victim").unwrap().hp = 1000;
            if all_full {
                r.players.get_mut("ally").unwrap().hp = 1000;
            }
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["hp"] = json!(1000);
            db.characters.get_mut(&1).unwrap()["skills"]["bn_muonMenh"] = json!(1);
            db.characters.get_mut(&1).unwrap()["skills"]["bn_vanHon"] = json!(0);
            db.characters.get_mut(&1).unwrap()["pk"]["mode"] = json!("justice");
            db.characters.get_mut(&2).unwrap()["pk"]["mode"] = json!("party");
            db.characters.get_mut(&2).unwrap()["pkColor"] = json!(1);
        }
        let basic = state.find_basic_skill_for_sect("biNgan");
        super::super::execute_skill_cast(
            &state,
            &room,
            "healer",
            1,
            &tx,
            &basic,
            Some("victim".into()),
        )
        .await;
        let events: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .filter_map(|p| serde_json::from_str::<Value>(&p).ok())
            .filter(|p| p["type"] == "fx")
            .flat_map(|p| p["data"].as_array().cloned().unwrap_or_default())
            .collect();
        let ordinary: i64 = events
            .iter()
            .filter(|e| e["k"] == "hit" && e["to"] == "victim" && e["by"] != "muonMenh")
            .map(|e| e["dmg"].as_i64().unwrap_or(0))
            .sum();
        assert!(ordinary > 0);
        if all_full {
            let leaves: Vec<_> = events
                .iter()
                .filter(|e| e["k"] == "hit" && e["by"] == "muonMenh")
                .collect();
            assert!(!leaves.is_empty());
            assert!(leaves[0]["dmg"].as_i64().unwrap_or(0) > 0);
            assert!(room.read().await.players["victim"].hp < 1000);
        } else {
            assert!(events
                .iter()
                .any(|e| e["k"] == "heal" && e["by"] == "muonMenh" && e["to"] == "ally"));
            let ally_hp = room.read().await.players["ally"].hp;
            assert!(ally_hp > 100);
            assert_eq!(state.db.read().await.characters[&3]["hp"], ally_hp);
            assert!(room.read().await.players["victim"].hp < 1000);
        }
    }
}

#[tokio::test]
async fn muon_menh_rebound_kill_enters_ordinary_rewards_and_van_hon_once() {
    let (state, room, tx, mut rx) = fixture().await;
    let sample_room = state.get_or_create_room("bichThao", 2).await;
    let mut monster = sample_room
        .read()
        .await
        .monsters
        .values()
        .next()
        .unwrap()
        .clone();
    monster.id = "borrow-finisher".into();
    monster.hp = 300;
    monster.max_hp = 300;
    monster.def = 0;
    monster.element = "tho".into();
    monster.x = 12.;
    monster.y = 16.5;
    monster.effects.clear();
    cast(&state, &room, &tx, "bn_duongHon").await;
    while rx.try_recv().is_ok() {}
    {
        let mut r = room.write().await;
        r.monsters.insert(monster.id.clone(), monster);
        let player = r.players.get_mut("healer").unwrap();
        player.hp = 1000;
        player.last_attack_at = 0;
        let mut db = state.db.write().await;
        let ch = db.characters.get_mut(&1).unwrap();
        ch["skills"]["bn_muonMenh"] = json!(20);
        ch["skills"]["bn_hoangSa"] = json!(1);
        ch["lastCombatAt"] = json!(0);
        ch["hp"] = json!(1000);
    }
    super::super::execute_skill_cast(
        &state,
        &room,
        "healer",
        1,
        &tx,
        "bn_hoangSa",
        Some("borrow-finisher".into()),
    )
    .await;
    let hits: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .filter_map(|p| serde_json::from_str::<Value>(&p).ok())
        .filter(|p| p["type"] == "fx")
        .flat_map(|p| p["data"].as_array().cloned().unwrap_or_default())
        .filter(|e| e["k"] == "hit" && e["to"] == "borrow-finisher")
        .collect();
    let direct: i64 = hits
        .iter()
        .filter(|e| e["by"] != "muonMenh")
        .map(|e| e["dmg"].as_i64().unwrap_or(0))
        .sum();
    assert!(
        direct > 0 && direct < 300,
        "the initial hit must leave the enemy alive: {hits:?}"
    );
    assert_eq!(hits.iter().filter(|e| e["by"] == "muonMenh").count(), 1);
    assert_eq!(room.read().await.monsters["borrow-finisher"].hp, 0);
    assert_eq!(
        room.read().await.skill_pulses[0]
            .definition
            .as_ref()
            .unwrap()["_altarState"]["waters"],
        1
    );
    let rewards = {
        let db = state.db.read().await;
        (
            db.characters[&1]["tuVi"].clone(),
            db.characters[&1]["wallet"].clone(),
        )
    };
    {
        let mut r = room.write().await;
        let player = r.players.get_mut("healer").unwrap();
        player.last_attack_at = 0;
        player.skill_cooldowns.clear();
        let mut db = state.db.write().await;
        db.characters.get_mut(&1).unwrap()["lastCombatAt"] = json!(0);
        db.characters.get_mut(&1).unwrap()["cooldowns"] = json!({});
    }
    super::super::execute_skill_cast(
        &state,
        &room,
        "healer",
        1,
        &tx,
        "bn_hoangSa",
        Some("borrow-finisher".into()),
    )
    .await;
    let db = state.db.read().await;
    assert_eq!(
        (
            db.characters[&1]["tuVi"].clone(),
            db.characters[&1]["wallet"].clone()
        ),
        rewards
    );
    assert_eq!(
        room.read().await.skill_pulses[0]
            .definition
            .as_ref()
            .unwrap()["_altarState"]["waters"],
        1
    );
}
