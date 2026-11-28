use super::*;
use crate::state::{test_support, PersistentDb};

const MID: &str = "minhChuLangTieu";
const SID: &str = "timed_event_actor";

async fn fixture() -> (Arc<AppState>, MapRoom, mpsc::UnboundedReceiver<String>, i64) {
    let state = test_support::state();
    let now = chrono::DateTime::parse_from_rfc3339("2026-11-29T13:30:00+07:00")
        .unwrap()
        .timestamp_millis();
    let mut ch = state
        .build_new_character(1, "TimedActor", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(3);
    ch["layer"] = json!(1);
    ch["guild"] = json!("timed_guild");
    ch["hp"] = json!(500);
    let (tx, rx) = mpsc::unbounded_channel();
    let mut player = test_support::player(1, tx);
    player.session_id = SID.into();
    player.realm = 3;
    state.active_sessions.insert(1, SID.into());
    let mut room = MapRoom {
        room_id: "room_tienMinhDai_t1_1".into(),
        map_id: "tienMinhDai".into(),
        line: 1,
        players: std::collections::HashMap::from([(SID.into(), player)]),
        monsters: Default::default(),
        zones: Default::default(),
        next_short_n: 2,
        skill_pulses: vec![],
        arena: None,
    };
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, ch);
        db.guilds = vec![json!({"id":"timed_guild","name":"Timed Guild","exp":0,
            "members":[{"aid":1,"since":now-172800000,"contribution":0,"total":0}]})];
        crate::systems::guild_contest::action(
            &state,
            &mut db,
            1,
            "contestJoin",
            &json!({"id":"tienMinh"}),
            now,
        )
        .unwrap();
        crate::systems::guild_contest::sync_room(&state, &mut db, &mut room, now).unwrap();
        let key = format!("contest:tienMinh:{now}");
        db.liveops_state.get_mut(&key).unwrap()["rooms"]["t1"]["monsters"][MID]["hp"] = json!(1);
    }
    let monster = room.monsters.get_mut(MID).unwrap();
    monster.hp = 1;
    combat_effects::apply_from(
        &state,
        &mut monster.effects,
        &json!({"id":"bleed","to":"target","durationMs":4000,"power":0.08}),
        1,
        0,
        now - 1000,
        Some(combat_effects::DotSource {
            account_id: 1,
            name: "TimedActor".into(),
            attack: 100.,
            dot_pct: 0.,
            power: 0.,
            stacks: 1,
        }),
    );
    (state, room, rx, now)
}

fn damage(db: &PersistentDb, now: i64) -> i64 {
    db.liveops_state[&format!("contest:tienMinh:{now}")]["rooms"]["t1"]["monsters"][MID]["damage"]
        ["1"]
        .as_i64()
        .unwrap_or(0)
}

#[tokio::test]
async fn admitted_dot_scores_full_damage_at_one_hp_and_consumes_its_tick_once() {
    let (state, mut room, _rx, now) = fixture().await;
    let mut db = state.db.write().await;
    let tick = tick_monster_effects(&state, &mut db, &mut room, MID, now).unwrap();
    assert_eq!(tick.dots.len(), 1);
    assert_eq!(tick.dots[0].damage, 8);
    assert_eq!(room.monsters[MID].hp, 1);
    assert_eq!(damage(&db, now), 8);
    assert!(
        db.liveops_state[&format!("contest:tienMinh:{now}")]["members"]["1"]["pts"]
            .as_f64()
            .unwrap()
            > 0.
    );
    assert!(tick_monster_effects(&state, &mut db, &mut room, MID, now)
        .unwrap()
        .dots
        .is_empty());
    assert_eq!(damage(&db, now), 8);
}

#[tokio::test]
async fn stale_dot_source_cannot_consume_a_boss_shield_or_score() {
    let (state, mut room, _rx, now) = fixture().await;
    room.monsters.get_mut(MID).unwrap().effects.insert(
        "shield".into(),
        combat_effects::CombatEffect {
            id: "shield".into(),
            until: now + 5000,
            stacks: 1,
            shield: 5.,
            next_tick: now + 1000,
            dot_sources: vec![],
        },
    );
    state.active_sessions.insert(1, "replacement".into());
    let mut db = state.db.write().await;
    let tick = tick_monster_effects(&state, &mut db, &mut room, MID, now).unwrap();
    assert!(tick.dots.is_empty());
    assert_eq!(room.monsters[MID].hp, 1);
    assert_eq!(room.monsters[MID].effects["shield"].shield, 5.);
    assert_eq!(damage(&db, now), 0);
    state.active_sessions.insert(1, SID.into());
    db.characters.get_mut(&1).unwrap()["instance"] = json!("t2");
    assert!(
        tick_monster_effects(&state, &mut db, &mut room, MID, now + 1000)
            .unwrap()
            .dots
            .is_empty()
    );
    assert_eq!(room.monsters[MID].effects["shield"].shield, 5.);
    assert_eq!(damage(&db, now), 0);
}

#[tokio::test]
async fn timed_event_save_failure_rolls_back_tick_phase_score_and_packets_then_retries() {
    let (state, mut room, mut rx, now) = fixture().await;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let phase = room.monsters[MID].effects["bleed"].next_tick;
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    let apply = |db: &mut PersistentDb, room: &mut MapRoom| -> anyhow::Result<()> {
        let tick = tick_monster_effects(&state, db, room, MID, now)?;
        assert_eq!(tick.dots[0].damage, 8);
        broadcast_room_packet(
            room,
            &json!({"_op":"patch","monsters":{MID:serialize_monster(&room.monsters[MID])}}),
        );
        Ok(())
    };
    assert!(commit_room_change(&state, &mut room, apply).await.is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(room.monsters[MID].effects["bleed"].next_tick, phase);
    assert_eq!(room.monsters[MID].hp, 1);
    assert!(rx.try_recv().is_err());
    std::fs::remove_dir(&blocked).unwrap();
    commit_room_change(&state, &mut room, apply).await.unwrap();
    assert_eq!(damage(&*state.db.read().await, now), 8);
    assert!(room.monsters[MID].effects["bleed"].next_tick > phase);
    assert!(rx.try_recv().is_ok());
    let saved: PersistentDb =
        serde_json::from_slice(&std::fs::read(state.data_dir.join("runtime_db.json")).unwrap())
            .unwrap();
    assert_eq!(damage(&saved, now), 8);
}

#[tokio::test]
async fn lethal_incoming_hit_keeps_admitted_monster_reflection_and_scores_full_residual() {
    let (state, mut room, _rx, now) = fixture().await;
    let mut db = state.db.write().await;
    let admitted = guild_events::allow_monster_damage(&state, &db, &room, 1, MID, now);
    assert!(admitted);
    let player = room.players.get_mut(SID).unwrap();
    player.hp = 0;
    player.dead_at = now;
    player.action = "dead".into();
    assert!(!guild_events::allow_monster_damage(
        &state, &db, &room, 1, MID, now
    ));
    if admitted {
        assert_eq!(
            reflect_monster_hit(&state, &mut db, &mut room, 1, MID, 8, now).unwrap(),
            8
        );
    }
    assert_eq!(room.monsters[MID].hp, 1);
    assert_eq!(damage(&db, now), 8);
    assert_eq!(room.monsters[MID].damage_contributors.get(&1), Some(&now));
}
