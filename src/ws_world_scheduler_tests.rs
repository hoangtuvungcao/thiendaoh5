use super::*;
use std::sync::Arc;
use std::time::Duration;
use tokio::sync::{mpsc, Semaphore};

#[derive(Clone)]
struct Room {
    key: String,
    gate: Arc<Semaphore>,
}

fn room(key: &str, permits: usize) -> (String, Room) {
    (
        key.into(),
        Room {
            key: key.into(),
            gate: Arc::new(Semaphore::new(permits)),
        },
    )
}

async fn started(rx: &mut mpsc::UnboundedReceiver<(String, i64, bool)>) -> (String, i64, bool) {
    tokio::time::timeout(Duration::from_secs(1), rx.recv())
        .await
        .expect("A runnable room must start without waiting on a blocked room")
        .expect("Start channel must stay open")
}

#[tokio::test]
async fn blocked_room_does_not_block_other_rooms_or_overlap_its_next_tick() {
    let a = room("a", 0);
    let b = room("b", 1);
    let mut scheduler = RoomTickScheduler::new(2);
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut start = |room: Room, now, progression, _motion_seconds| {
        let tx = tx.clone();
        async move {
            tx.send((room.key, now, progression)).unwrap();
            room.gate.acquire().await.unwrap().forget();
        }
    };
    scheduler.dispatch(vec![a.clone(), b.clone()], 10_000, &mut start);
    let mut keys = [started(&mut rx).await.0, started(&mut rx).await.0];
    keys.sort();
    assert_eq!(keys, ["a", "b"]);
    tokio::time::timeout(Duration::from_secs(1), scheduler.join_next())
        .await
        .expect("The unblocked room must finish while its sibling is blocked");
    assert!(scheduler.active.contains_key("a"));
    assert!(!scheduler.active.contains_key("b"));
    for now in [10_080, 10_160, 10_240] {
        scheduler.dispatch(vec![a.clone()], now, &mut start);
    }
    assert_eq!(scheduler.active.len(), 1);
    assert!(scheduler.pending.is_empty());
    assert!(
        rx.try_recv().is_err(),
        "A room must never tick concurrently"
    );
    a.1.gate.add_permits(1);
    scheduler.drain().await;
    assert!(scheduler.active.is_empty());
}

#[tokio::test]
async fn backlog_is_bounded_to_latest_frame_and_rotates_fairly() {
    let a = room("a", 0);
    let b = room("b", 0);
    let c = room("c", 0);
    let all = vec![a.clone(), b.clone(), c.clone()];
    let mut scheduler = RoomTickScheduler::new(1);
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut start = |room: Room, now, progression, _motion_seconds| {
        let tx = tx.clone();
        async move {
            tx.send((room.key, now, progression)).unwrap();
            room.gate.acquire().await.unwrap().forget();
        }
    };
    scheduler.dispatch(all.clone(), 10_000, &mut start);
    assert_eq!(started(&mut rx).await, ("a".into(), 10_000, true));
    for now in [10_080, 10_160, 10_240] {
        scheduler.dispatch(all.clone(), now, &mut start);
        assert_eq!(scheduler.active.len(), 1);
        assert_eq!(scheduler.pending.len(), 2);
    }
    a.1.gate.add_permits(1);
    scheduler.join_next().await;
    scheduler.fill_slots(&mut start);
    assert_eq!(started(&mut rx).await, ("b".into(), 10_240, true));
    b.1.gate.add_permits(1);
    scheduler.join_next().await;
    scheduler.fill_slots(&mut start);
    assert_eq!(started(&mut rx).await, ("c".into(), 10_240, true));
    c.1.gate.add_permits(1);
    scheduler.join_next().await;
    scheduler.dispatch(all, 10_320, &mut start);
    assert_eq!(started(&mut rx).await, ("a".into(), 10_320, false));
    a.1.gate.add_permits(1);
    scheduler.drain().await;
}

#[tokio::test]
async fn maintenance_cadence_is_per_room_without_catch_up_replays() {
    let a = room("a", 4);
    let b = room("b", 4);
    let mut scheduler = RoomTickScheduler::new(1);
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut start = |room: Room, now, progression, _motion_seconds| {
        let tx = tx.clone();
        async move {
            tx.send((room.key, now, progression)).unwrap();
            room.gate.acquire().await.unwrap().forget();
        }
    };
    scheduler.dispatch(vec![a.clone(), b.clone()], 10_000, &mut start);
    assert_eq!(started(&mut rx).await, ("a".into(), 10_000, true));
    scheduler.join_next().await;
    scheduler.dispatch(vec![a.clone(), b.clone()], 10_080, &mut start);
    assert_eq!(started(&mut rx).await, ("b".into(), 10_080, true));
    scheduler.join_next().await;
    scheduler.dispatch(vec![a.clone()], 10_160, &mut start);
    assert_eq!(started(&mut rx).await, ("a".into(), 10_160, false));
    scheduler.join_next().await;
    scheduler.dispatch(vec![a.clone()], 15_000, &mut start);
    assert_eq!(started(&mut rx).await, ("a".into(), 15_000, true));
    scheduler.join_next().await;
    scheduler.dispatch(vec![a], 15_080, &mut start);
    assert_eq!(started(&mut rx).await, ("a".into(), 15_080, false));
    scheduler.drain().await;
}

#[tokio::test]
async fn drain_waits_for_started_commits_and_discards_unstarted_work() {
    let a = room("a", 0);
    let b = room("b", 0);
    let mut scheduler = RoomTickScheduler::new(1);
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut start = |room: Room, now, progression, _motion_seconds| {
        let tx = tx.clone();
        async move {
            tx.send((room.key, now, progression)).unwrap();
            room.gate.acquire().await.unwrap().forget();
        }
    };
    scheduler.dispatch(vec![a.clone(), b.clone()], 10_000, &mut start);
    assert_eq!(started(&mut rx).await.0, "a");
    {
        let draining = scheduler.drain();
        tokio::pin!(draining);
        assert!(
            tokio::time::timeout(Duration::from_millis(20), &mut draining)
                .await
                .is_err()
        );
        a.1.gate.add_permits(1);
        tokio::time::timeout(Duration::from_secs(1), draining)
            .await
            .expect("Shutdown must finish after the already-started commit finishes");
    }
    assert!(scheduler.active.is_empty());
    assert!(scheduler.pending.is_empty());
    scheduler.dispatch(vec![a, b], 10_080, &mut start);
    assert!(!scheduler.has_jobs());
    assert!(
        rx.try_recv().is_err(),
        "Shutdown must not start queued work"
    );
}

#[tokio::test]
async fn world_shutdown_waits_for_an_already_dispatched_room() {
    let state = crate::state::test_support::state();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let held_room = room.write().await;
    let references_before = Arc::strong_count(&room);
    let (shutdown, receiver) = tokio::sync::watch::channel(false);
    let mut runner = tokio::spawn(super::super::run_world_loop_until_shutdown(
        state.clone(),
        receiver,
    ));
    tokio::time::timeout(Duration::from_secs(1), async {
        while Arc::strong_count(&room) == references_before {
            tokio::task::yield_now().await;
        }
    })
    .await
    .expect("The room must be dispatched even while its lock is held");
    shutdown.send(true).unwrap();
    assert!(tokio::time::timeout(Duration::from_millis(20), &mut runner)
        .await
        .is_err());
    drop(held_room);
    tokio::time::timeout(Duration::from_secs(1), runner)
        .await
        .expect("Shutdown must drain after the room becomes available")
        .expect("The world dispatcher must stop without being aborted");
}

#[tokio::test]
async fn delayed_room_motion_uses_elapsed_time_but_bounds_stalls_and_clock_reversals() {
    let a = room("motion", 8);
    let mut scheduler = RoomTickScheduler::new(1);
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut start = |_: Room, _, _, motion_seconds| {
        let tx = tx.clone();
        async move { tx.send(motion_seconds).unwrap() }
    };
    for (now, expected) in [
        (10_000, 0.08),
        (10_080, 0.08),
        (10_240, 0.16),
        (15_240, 0.24),
        (15_200, 0.0),
        (15_320, 0.08),
    ] {
        scheduler.dispatch(vec![a.clone()], now, &mut start);
        assert_eq!(rx.recv().await.unwrap(), expected);
        scheduler.join_next().await;
    }
    scheduler.drain().await;
}
