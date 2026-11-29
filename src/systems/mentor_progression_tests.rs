use super::*;
use tokio::sync::mpsc;

const NOW: i64 = 1_795_913_600_000;

fn character(id: u64, level: i64, master: Option<u64>) -> Value {
    json!({"name":format!("Mentor{id}"),"realm":level/9,"layer":level%9+1,
        "mentor":{"master":master,"got":0},"friends":[{"name":format!("Mentor{}",if id==1 {2}else{1}),"aid":if id==1 {2}else{1}}],
        "map":"vanKhe","inventory":[],"mail":[],"titles":{"own":[],"on":""},"wallet":{"khoa":0,"ngoc":0}})
}

fn fixture() -> (Arc<AppState>, PersistentDb) {
    let state = crate::state::test_support::state();
    let mut db = PersistentDb::default();
    db.characters.insert(1, character(1, 40, None));
    db.characters.insert(2, character(2, 17, Some(1)));
    (state, db)
}

fn set_level(ch: &mut Value, level: i64) {
    ch["realm"] = json!(level / 9);
    ch["layer"] = json!(level % 9 + 1);
}

fn mentor_mail_count(ch: &Value) -> usize {
    ch["mail"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|row| {
            row["id"]
                .as_str()
                .is_some_and(|id| id.starts_with("mentor:"))
        })
        .count()
}

#[test]
fn mentor_milestones_mail_exact_public_rewards_once_at_18_22_and_27() {
    let (state, mut db) = fixture();
    assert!(settle(&state, &mut db, NOW).unwrap().is_empty());
    for (index, level) in MILESTONES.iter().enumerate() {
        set_level(db.characters.get_mut(&2).unwrap(), *level);
        assert_eq!(settle(&state, &mut db, NOW).unwrap(), vec![1, 2]);
        for (id, master) in [(1, true), (2, false)] {
            let row = &db.characters[&id]["mail"][index];
            assert_eq!(row["khoa"], reward(index, master)["khoa"]);
            assert_eq!(row["items"], reward(index, master)["items"]);
            assert_eq!(row["claimed"], false);
        }
        let before = db.clone();
        assert!(settle(&state, &mut db, NOW + 1).unwrap().is_empty());
        assert_eq!(db, before);
    }
    assert_eq!(db.characters[&2]["mentor"]["got"], 7);
    assert_eq!(db.characters[&2]["mentor"]["masterDone"], 1);
    assert!(db.characters[&2]["mentor"]["master"].is_null());
    assert_eq!(db.characters[&1]["mentor"]["pupilsDone"], json!([2]));
    assert_eq!(db.characters[&1]["titles"]["own"], json!(["suDo1"]));
    assert_eq!(
        db.characters[&1]["wallet"]["khoa"], 0,
        "reward stays claimable in mail"
    );
}

#[test]
fn mentor_graduation_frees_three_slots_and_projects_native_archived_roles() {
    let (state, mut db) = fixture();
    for pupil in 2..=11 {
        db.characters.insert(pupil, character(pupil, 27, Some(1)));
    }
    settle(&state, &mut db, NOW).unwrap();
    let master = &db.characters[&1];
    assert_eq!(master["mentor"]["pupilsDone"].as_array().unwrap().len(), 10);
    for id in ["suDo1", "suDo3", "suDo10"] {
        assert!(master["titles"]["own"]
            .as_array()
            .unwrap()
            .iter()
            .any(|title| title == id));
    }
    assert_eq!(
        db.characters
            .values()
            .filter(|ch| ch["mentor"]["master"] == 1)
            .count(),
        0
    );
    let maps = HashMap::new();
    let view = super::super::social_relationships::friends_snapshot(&db, 1, &maps);
    assert_eq!(view["list"][0]["mentor"], "pupilDone");
    let view = super::super::social_relationships::friends_snapshot(&db, 2, &maps);
    assert_eq!(view["list"][0]["mentor"], "masterDone");
}

#[test]
fn mentor_jump_and_deleted_mail_cannot_reissue_paid_milestones() {
    let (state, mut db) = fixture();
    set_level(db.characters.get_mut(&2).unwrap(), 26);
    settle(&state, &mut db, NOW).unwrap();
    assert_eq!(db.characters[&2]["mentor"]["got"], 3);
    for id in [1, 2] {
        db.characters.get_mut(&id).unwrap()["mail"] = json!([]);
    }
    assert!(settle(&state, &mut db, NOW + 1).unwrap().is_empty());
    set_level(db.characters.get_mut(&2).unwrap(), 27);
    settle(&state, &mut db, NOW + 2).unwrap();
    for id in [1, 2] {
        assert_eq!(db.characters[&id]["mail"].as_array().unwrap().len(), 1);
    }
}

#[test]
fn mentor_same_device_consumes_receipt_without_rewarding_alt_accounts() {
    let (state, mut db) = fixture();
    for id in [1, 2] {
        state.active_sessions.insert(id, format!("mentor-{id}"));
        state
            .session_devices
            .insert(format!("mentor-{id}"), "same-device".into());
    }
    set_level(db.characters.get_mut(&2).unwrap(), 27);
    settle(&state, &mut db, NOW).unwrap();
    assert_eq!(db.characters[&2]["mentor"]["got"], 7);
    for id in [1, 2] {
        assert!(db.characters[&id]["mail"].as_array().unwrap().is_empty());
    }
    state.session_devices.clear();
    assert!(settle(&state, &mut db, NOW + 1).unwrap().is_empty());
}

#[test]
fn mentor_orphan_self_and_unrelated_characters_cannot_generate_rewards() {
    let (state, mut db) = fixture();
    db.characters.get_mut(&2).unwrap()["mentor"]["master"] = json!(2);
    set_level(db.characters.get_mut(&2).unwrap(), 27);
    assert!(settle(&state, &mut db, NOW).unwrap().is_empty());
    db.characters.get_mut(&2).unwrap()["mentor"]["master"] = json!(404);
    assert!(settle(&state, &mut db, NOW).unwrap().is_empty());
    db.characters.get_mut(&2).unwrap()["mentor"]["master"] = Value::Null;
    assert!(settle(&state, &mut db, NOW).unwrap().is_empty());
    assert!(db.characters[&1]["mail"].as_array().unwrap().is_empty());
}

#[tokio::test]
async fn mentor_progression_is_atomic_durable_and_in_finalized_reply() {
    let (state, db) = fixture();
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    state.set_test_persist_failure(true);
    let result = state
        .mutate_persisted(|db| {
            set_level(db.characters.get_mut(&2).unwrap(), 27);
            Ok(())
        })
        .await;
    assert!(result.is_err());
    assert_eq!(*state.db.read().await, before);
    assert!(state.mentor_notifications.is_empty());
    state.set_test_persist_failure(false);
    let snapshot = state
        .mutate_persisted_finalized(
            |db| {
                set_level(db.characters.get_mut(&2).unwrap(), 27);
                Ok(Value::Null)
            },
            |db, out| *out = db.characters[&2].clone(),
        )
        .await
        .unwrap();
    assert_eq!(snapshot["mentor"]["got"], 7);
    assert_eq!(mentor_mail_count(&snapshot), 3);
    assert!(state.mentor_notifications.contains_key(&1));
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        restored.db.read().await.characters[&2]["mentor"],
        snapshot["mentor"]
    );
    restored.mutate_persisted(|_| Ok(())).await.unwrap();
    assert_eq!(
        mentor_mail_count(&restored.db.read().await.characters[&1]),
        3
    );
}

#[tokio::test]
async fn mentor_notifications_publish_current_views_only_after_commit() {
    let (state, db) = fixture();
    *state.db.write().await = db;
    let room = state.get_or_create_room("vanKhe", 1).await;
    let mut receivers = vec![];
    for id in [1, 2] {
        let (tx, rx) = mpsc::unbounded_channel();
        let mut p = crate::state::test_support::player(id, tx);
        p.session_id = format!("mentor-{id}");
        state.active_sessions.insert(id, p.session_id.clone());
        room.write().await.players.insert(p.session_id.clone(), p);
        receivers.push(rx);
    }
    publish(&state, &room).await;
    assert!(receivers.iter_mut().all(|rx| rx.try_recv().is_err()));
    state
        .mutate_persisted(|db| {
            set_level(db.characters.get_mut(&2).unwrap(), 27);
            Ok(())
        })
        .await
        .unwrap();
    publish(&state, &room).await;
    for (i, rx) in receivers.iter_mut().enumerate() {
        let packets = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|raw| serde_json::from_str::<Value>(&raw).unwrap())
            .collect::<Vec<_>>();
        let friends = packets.iter().find(|p| p["type"] == "friends").unwrap();
        assert_eq!(
            friends["data"]["list"][0]["mentor"],
            if i == 0 { "pupilDone" } else { "masterDone" }
        );
        let mail = packets.iter().find(|p| p["type"] == "mail").unwrap();
        assert_eq!(mentor_mail_count(&json!({"mail":mail["data"]["list"]})), 3);
        assert!(mail["data"]["unread"].as_u64().unwrap() >= 3);
    }
    assert!(state.mentor_notifications.is_empty());
}

#[tokio::test]
async fn mentor_bad_recipient_mail_rolls_back_both_rewards_and_level() {
    let (state, mut db) = fixture();
    db.characters.get_mut(&1).unwrap()["mail"] = json!({"invalid":true});
    *state.db.write().await = db.clone();
    assert!(state
        .mutate_persisted(|db| {
            set_level(db.characters.get_mut(&2).unwrap(), 18);
            Ok(())
        })
        .await
        .is_err());
    assert_eq!(*state.db.read().await, db);
    assert!(state.mentor_notifications.is_empty());
}

#[tokio::test]
async fn mentor_failed_storage_cannot_publish_or_consume_a_prepared_milestone() {
    let (state, db) = fixture();
    *state.db.write().await = db.clone();
    state.save_db().await.unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    let result = state
        .mutate_persisted(|db| {
            set_level(db.characters.get_mut(&2).unwrap(), 27);
            Ok(())
        })
        .await;
    assert!(result.is_err());
    assert_eq!(*state.db.read().await, db);
    assert!(state.mentor_notifications.is_empty());
    tokio::fs::remove_dir(&blocked).await.unwrap();
    state
        .mutate_persisted(|db| {
            set_level(db.characters.get_mut(&2).unwrap(), 27);
            Ok(())
        })
        .await
        .unwrap();
    assert_eq!(mentor_mail_count(&state.db.read().await.characters[&1]), 3);
}
