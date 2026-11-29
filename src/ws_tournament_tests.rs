use super::*;
use crate::state::{test_support, PersistentDb};

#[tokio::test]
async fn tournament_private_rooms_bind_the_complete_instance_and_cannot_alias() {
    let state = test_support::state();
    let a = "td-1795953000000-1";
    let b = "td-1795953000000-2";
    let first = get_character_room(&state, "dienVoTruong", 1, a).await;
    let same = get_character_room(&state, "dienVoTruong", 7, a).await;
    let second = get_character_room(&state, "dienVoTruong", 1, b).await;
    let public = state.get_or_create_room("dienVoTruong", 1).await;
    assert!(Arc::ptr_eq(&first, &same));
    assert!(!Arc::ptr_eq(&first, &second));
    assert!(!Arc::ptr_eq(&first, &public));
    let room = first.read().await;
    assert_eq!(room.room_id, format!("room_dienVoTruong_{a}_1"));
    assert_eq!(room.line, 1);
    assert_eq!(room_garden_instance(&room), Some(a));
    assert!(character_matches_room(
        &json!({"map":"dienVoTruong","instance":a}),
        &room
    ));
    assert!(!character_matches_room(
        &json!({"map":"dienVoTruong","instance":b}),
        &room
    ));
    assert!(!character_matches_room(
        &json!({"map":"dienVoTruong","instance":""}),
        &room
    ));
}

#[tokio::test]
async fn tournament_waiting_players_cannot_pk_or_support_opponents_or_own_party() {
    let state = test_support::state();
    let instance = "td-1795953000000-1";
    let room = get_character_room(&state, "dienVoTruong", 1, instance).await;
    let mut room = room.write().await;
    let mut db = PersistentDb::default();
    let mut receivers = vec![];
    for aid in 1..=3 {
        let sid = format!("tournament-{aid}");
        let (tx, rx) = mpsc::unbounded_channel();
        receivers.push(rx);
        let mut p = test_support::player(aid, tx);
        p.session_id = sid.clone();
        p.name = format!("Entrant {aid}");
        p.hp = 100;
        p.dead_at = 0;
        state.active_sessions.insert(aid, sid.clone());
        room.players.insert(sid, p);
        db.characters.insert(aid,json!({"map":"dienVoTruong","instance":instance,"line":1,"hp":100,"party":"same-party","guild":"same-guild"}));
    }
    let now = 1_795_953_000_000;
    assert_eq!(
        guild_events::event_player_attack(&state, &db, &room, 1, 2, now),
        Some(false)
    );
    assert_eq!(
        guild_events::event_player_attack(&state, &db, &room, 1, 3, now),
        Some(false)
    );
    assert_eq!(
        guild_events::event_can_support(&state, &db, &room, 1, 2, now),
        Some(false)
    );
    assert_eq!(
        guild_events::event_can_support(&state, &db, &room, 1, 1, now),
        Some(true)
    );
    state.active_sessions.insert(1, "other-session".into());
    assert_eq!(
        guild_events::event_can_support(&state, &db, &room, 1, 1, now),
        Some(false)
    );
    drop(receivers);
}
