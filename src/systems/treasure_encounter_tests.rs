use super::*;
use crate::systems::combat::{self, DotKill};
use tokio::sync::{mpsc, RwLock};

async fn fixture() -> (
    Arc<AppState>,
    Arc<RwLock<MapRoom>>,
    mpsc::UnboundedSender<String>,
    mpsc::UnboundedReceiver<String>,
) {
    let state = crate::state::test_support::state();
    let (tx, rx) = mpsc::unbounded_channel();
    let mut ch = state.initial_char_template.clone();
    ch["id"] = json!("r-1");
    ch["name"] = json!("Owner");
    ch["realm"] = json!(0);
    ch["layer"] = json!(1);
    ch["map"] = json!("bichThao");
    ch["line"] = json!(1);
    ch["x"] = json!(11.5);
    ch["y"] = json!(16.5);
    ch["hp"] = json!(500);
    ch["instance"] = Value::Null;
    ch["linhThach"] = json!(0);
    ch["tuVi"] = json!(0);
    ch["inventory"] = json!([]);
    ch["treasure"] = json!({"day":super::super::day(1000),"n":4,"ccn":1,
        "map":"bichThao","x":11.5,"y":16.5,"clue":0,"cc":true});
    state.db.write().await.characters.insert(1, ch);
    state.active_sessions.insert(1, "test".into());
    let room = state.get_or_create_room("bichThao", 1).await;
    room.write().await.players.insert(
        "test".into(),
        crate::state::test_support::player(1, tx.clone()),
    );
    (state, room, tx, rx)
}

async fn open_chart(state: &AppState, room: &Arc<RwLock<MapRoom>>, now: i64) -> String {
    let mut room = room.write().await;
    crate::ws::commit_room_change(state, &mut room, |db, pending| {
        let ch = db.characters.get_mut(&1).unwrap();
        let boss = super::super::action(
            state,
            ch,
            "treasureDig",
            "bichThao",
            11.5,
            16.5,
            (1, 1),
            now,
        )?
        .unwrap();
        let id = boss.id.clone();
        register(db, boss)?;
        sync_room(state, db, pending, now)?;
        Ok(id)
    })
    .await
    .unwrap()
}

#[tokio::test]
async fn chart_spawn_is_a_real_boss_and_only_one_lethal_transaction_pays_the_owner() {
    let (state, room, _tx, _rx) = fixture().await;
    let id = open_chart(&state, &room, 1000).await;
    let before = state.db.read().await.characters[&1].clone();
    let boss = room.read().await.monsters[&id].clone();
    assert!(boss.is_boss);
    assert!(boss.hp > 0 && !boss.abilities.is_empty());
    assert!(!boss.is_world_boss);
    assert_eq!(boss.respawn_ms, -1);
    assert!(boss.drops.is_empty() && boss.gear_drop.is_none());
    assert_eq!(before["linhThach"], 0);
    assert_eq!(before["treasure"]["n"], 4);
    assert_eq!(before["treasure"]["ccn"], 1);
    let mut room = room.write().await;
    crate::ws::commit_room_change(&state, &mut room, |db, pending| {
        let monster = pending.monsters.get_mut(&id).unwrap();
        let hp = monster.hp;
        assert_eq!(
            combat::resolve_monster_damage(&state, db, "bichThao", "", 1, monster, hp - 1, 2000)?,
            hp - 1
        );
        assert_eq!(db.characters[&1]["linhThach"], 0);
        assert_eq!(
            combat::resolve_monster_damage(&state, db, "bichThao", "", 1, monster, 10, 2001)?,
            1
        );
        let paid = db.characters[&1].clone();
        assert_eq!(paid["linhThach"], CHEST);
        assert!(paid["treasure"]["boss"].is_null());
        assert_eq!(paid["inventory"], before["inventory"]);
        assert_eq!(paid["tuVi"], before["tuVi"]);
        assert_eq!(paid["record"]["bosses"], before["record"]["bosses"]);
        assert_eq!(
            combat::resolve_monster_damage(&state, db, "bichThao", "", 1, monster, hp, 2002)?,
            0
        );
        assert_eq!(db.characters[&1], paid);
        Ok(())
    })
    .await
    .unwrap();
    let reopened = AppState::load_with_catalog_overrides(
        state.base_dir.clone(),
        crate::catalog::test_documents(),
    )
    .unwrap();
    assert_eq!(reopened.db.read().await.characters[&1]["linhThach"], CHEST);
    let cfg = state.config.read().await.clone();
    let mut db = state.db.write().await;
    let paid = db.characters[&1].clone();
    assert!(combat::grant_dot_kill_in_db(
        &state,
        &mut db,
        DotKill {
            monster_id: id,
            kind: boss.kind,
            is_boss: true,
            tu_vi: 9999,
            linh_thach: (9999, 9999),
            drops: vec![json!({"item":"cuongHoaThach","chance":1.})],
            gear_drop: None,
            killer_account_id: 1,
            killer_name: "Owner".into(),
            damage_contributors: HashMap::new(),
        },
        &cfg
    )
    .unwrap()
    .is_none());
    assert_eq!(db.characters[&1], paid);
}

#[tokio::test]
async fn encounter_hp_survives_restart_and_rejects_stale_ids_wrong_lines_and_instances() {
    let (state, room, _tx, _rx) = fixture().await;
    let id = open_chart(&state, &room, 1000).await;
    {
        let mut room = room.write().await;
        crate::ws::commit_room_change(&state, &mut room, |db, pending| {
            let boss = pending.monsters.get_mut(&id).unwrap();
            assert_eq!(
                combat::resolve_monster_damage(&state, db, "bichThao", "", 1, boss, 123, 2000)?,
                123
            );
            Ok(())
        })
        .await
        .unwrap();
    }
    let remaining = room.read().await.monsters[&id].hp;
    let reopened = AppState::load_with_catalog_overrides(
        state.base_dir.clone(),
        crate::catalog::test_documents(),
    )
    .unwrap();
    let rebuilt = reopened.get_or_create_room("bichThao", 1).await;
    let other_line = reopened.get_or_create_room("bichThao", 2).await;
    {
        let mut db = reopened.db.write().await;
        let mut rebuilt = rebuilt.write().await;
        sync_room(&reopened, &mut db, &mut rebuilt, 3000).unwrap();
        assert_eq!(rebuilt.monsters[&id].hp, remaining);
        assert_eq!(rebuilt.monsters[&id].max_hp - remaining, 123);
        {
            let mut other = other_line.write().await;
            sync_room(&reopened, &mut db, &mut other, 3000).unwrap();
        }
        assert!(!other_line.read().await.monsters.contains_key(&id));
        reopened.active_sessions.insert(1, "reconnected".into());
        let monster = rebuilt.monsters.get_mut(&id).unwrap();
        let before = db.characters[&1].clone();
        assert_eq!(
            combat::resolve_monster_damage(
                &reopened, &mut db, "bichThao", "instance", 1, monster, 99999, 3001
            )
            .unwrap(),
            0
        );
        db.characters.get_mut(&1).unwrap()["line"] = json!(2);
        assert_eq!(
            combat::resolve_monster_damage(
                &reopened, &mut db, "bichThao", "", 1, monster, 99999, 3002
            )
            .unwrap(),
            0
        );
        db.characters.insert(1, before.clone());
        monster.id = format!("{PREFIX}1:forged");
        assert_eq!(
            combat::resolve_monster_damage(
                &reopened, &mut db, "bichThao", "", 1, monster, 99999, 3003
            )
            .unwrap(),
            0
        );
        assert_eq!(db.characters[&1], before);
    }
}

#[tokio::test]
async fn another_players_final_blow_preserves_owner_entitlement_and_no_item_loot() {
    let (state, room, tx, _rx) = fixture().await;
    let id = open_chart(&state, &room, 1000).await;
    let mut db = state.db.write().await;
    let mut helper = db.characters[&1].clone();
    helper["treasure"] = Value::Null;
    helper["name"] = json!("Helper");
    db.characters.insert(2, helper);
    state.active_sessions.insert(2, "helper".into());
    let mut room = room.write().await;
    let mut player = crate::state::test_support::player(2, tx);
    player.session_id = "helper".into();
    room.players.insert("helper".into(), player);
    assert_eq!(
        allow_monster_damage(&state, &db, &room, 2, &id, 2000),
        Some(true)
    );
    assert_eq!(
        allow_monster_damage(&state, &db, &room, 3, &id, 2000),
        Some(false)
    );
    let monster = room.monsters.get_mut(&id).unwrap();
    monster_damage(&state, &mut db, "bichThao", "", 2, monster, i64::MAX, 2000).unwrap();
    assert_eq!(db.characters[&1]["linhThach"], CHEST);
    assert_eq!(db.characters[&2]["linhThach"], 0);
    assert!(db.characters[&1]["inventory"]
        .as_array()
        .unwrap()
        .is_empty());
    assert!(db.characters[&2]["inventory"]
        .as_array()
        .unwrap()
        .is_empty());
}

#[tokio::test]
async fn real_basic_attack_finishes_the_encounter_without_ordinary_kill_rewards() {
    let (state, room, tx, _rx) = fixture().await;
    let id = open_chart(&state, &room, 1000).await;
    {
        let mut db = state.db.write().await;
        let mut book = load(&db).unwrap();
        book.rounds.get_mut(&1).unwrap().hp = 1;
        save(&mut db, &book).unwrap();
        let ch = db.characters.get_mut(&1).unwrap();
        ch["sect"] = json!("thaiHu");
        ch["stats"]["hit"] = json!(100.0);
        ch["cooldowns"] = json!({});
        ch["lastCombatAt"] = json!(0);
        let mut room = room.write().await;
        room.monsters.retain(|mid, _| mid == &id);
        sync_room(&state, &mut db, &mut room, 2000).unwrap();
    }
    let before = state.db.read().await.characters[&1].clone();
    combat::execute_skill_cast(
        &state,
        &room,
        "test",
        1,
        &tx,
        &state.find_basic_skill_for_sect("thaiHu"),
        Some(id.clone()),
    )
    .await;
    assert_eq!(room.read().await.monsters[&id].hp, 0);
    let after = state.db.read().await.characters[&1].clone();
    assert_eq!(after["linhThach"], CHEST);
    for key in ["inventory", "tuVi", "record"] {
        assert_eq!(
            after[key], before[key],
            "treasure boss must not change ordinary {key}"
        );
    }
    assert_eq!(room.read().await.monsters[&id].respawn_at, 0);
}

#[tokio::test]
async fn failed_storage_rolls_back_dig_and_lethal_damage_without_success_packets() {
    let (state, room, tx, mut rx) = fixture().await;
    state.save_db().await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    assert!(
        super::super::handle_message(&state, &room, "test", 1, &tx, "treasureDig", &json!({}))
            .await
    );
    assert_eq!(state.db.read().await.characters[&1], before);
    assert!(!state.db.read().await.liveops_state.contains_key(KEY));
    while let Ok(packet) = rx.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "me");
        assert_ne!(packet["type"], "chat");
    }
    std::fs::remove_dir(&blocked).unwrap();
    let id = open_chart(&state, &room, 1000).await;
    while rx.try_recv().is_ok() {}
    std::fs::create_dir(&blocked).unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let hp = room.read().await.monsters[&id].hp;
    let mut room = room.write().await;
    let result = crate::ws::commit_room_change(&state, &mut room, |db, pending| {
        let monster = pending.monsters.get_mut(&id).unwrap();
        combat::resolve_monster_damage(&state, db, "bichThao", "", 1, monster, i64::MAX, 2000)?;
        sync_room(&state, db, pending, 2001)?;
        Ok(())
    })
    .await;
    assert!(result.is_err());
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(room.monsters[&id].hp, hp);
    assert!(rx.try_recv().is_err());
    std::fs::remove_dir(&blocked).unwrap();
}
