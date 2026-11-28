use super::*;

const DAY: &str = "2026-11-27";

fn progress_state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    let mechanics = &mut Arc::get_mut(&mut state).unwrap().mechanics_raw;
    mechanics["liveopsEvents"] = json!([
        {"id":"training-rank","kind":"rank","count":"tuLuyen",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"}
    ]);
    mechanics["dailyTasks"] = json!({"audit":{"key":"audit","need":1,"points":60}});
    state
}

fn character() -> Value {
    json!({
        "realm":4,"layer":1,"sect":"thaiHu","linhThach":1_000_000,
        "wallet":{"ngoc":1000,"khoa":1000},"equipment":{},"hp":1000,
        "tuLuyen":{
            "cn":1000,
            "km":{"n":[0,0,0,0,0,0,0,0]},
            "lt":{"s":10,"v":2,"ph":{"0":[{"k":"defPct","q":1},{"k":"resPct","q":1}]}},
            "nt":{"lv":1,"forms":{"thanhLong":1}}
        },
        "welfare":{"act":{"day":DAY,"n":{"audit":1}}},
        "inventory":[
            {"id":"thongMachDan","uid":"meridian","qty":20},
            {"id":"thongMachDanTot","uid":"meridian-top","qty":20},
            {"id":"tayPhachDan","uid":"reroll","qty":20}
        ]
    })
}

fn progress(ch: &Value) -> i64 {
    ch["welfare"]["ev"]["training-rank"]["n"]
        .as_i64()
        .unwrap_or(0)
}

fn run(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    request: Value,
    success: bool,
) -> anyhow::Result<()> {
    let mut next = ch.clone();
    if progression::handles(msg) {
        progression::action(state, &mut next, msg, &request, DAY, &mut || 0.5)?;
    } else {
        cultivation_action(state, &mut next, msg, &request, DAY, &mut |_| success)?;
    }
    *ch = next;
    Ok(())
}

#[test]
fn training_counts_free_and_paid_body_rerolls_but_not_keep_or_rejected_rerolls() {
    let state = progress_state();
    let mut ch = character();
    run(
        &state,
        &mut ch,
        "ltRoll",
        json!({"i":0,"score":99999}),
        true,
    )
    .unwrap();
    assert_eq!(owned_material(&ch, "tayPhachDan"), 20);
    assert_eq!(progress(&ch), 1);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "ltRoll", json!({"i":0}), true).is_err());
    assert_eq!(ch, before);
    run(&state, &mut ch, "ltKeep", json!({"keep":true}), true).unwrap();
    assert_eq!(progress(&ch), 1);
    run(&state, &mut ch, "ltRoll", json!({"i":0,"locks":[0]}), true).unwrap();
    assert_eq!(owned_material(&ch, "tayPhachDan"), 18);
    assert_eq!(progress(&ch), 2, "one roll, not two consumed pills");
}

#[test]
fn training_counts_every_actual_meridian_attempt_including_free_and_failed_attempts() {
    let state = progress_state();
    let mut ch = character();
    run(
        &state,
        &mut ch,
        "kmOpen",
        json!({"k":0,"n":3,"score":99999}),
        false,
    )
    .unwrap();
    assert_eq!(ch["tuLuyen"]["km"]["n"][0], 0);
    assert_eq!(ch["tuLuyen"]["km"]["fail"], 3);
    assert_eq!(ch["tuLuyen"]["cn"], 1000);
    assert_eq!(owned_material(&ch, "thongMachDan"), 18);
    assert_eq!(progress(&ch), 3);
    run(&state, &mut ch, "kmOpen", json!({"k":0}), true).unwrap();
    assert_eq!(ch["tuLuyen"]["km"]["n"][0], 1);
    assert_eq!(progress(&ch), 4);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "kmOpen", json!({"k":7}), true).is_err());
    assert_eq!(ch, before);
}

#[test]
fn training_meridian_batch_stops_counting_at_node_cap_or_actual_material_exhaustion() {
    let state = progress_state();
    let mut ch = character();
    ch["tuLuyen"]["km"]["n"][0] = json!(8);
    run(&state, &mut ch, "kmOpen", json!({"k":0,"n":9}), true).unwrap();
    assert_eq!(ch["tuLuyen"]["km"]["n"][0], 9);
    assert_eq!(progress(&ch), 1);
    let mut ch = character();
    ch["inventory"][0]["qty"] = json!(1);
    run(&state, &mut ch, "kmOpen", json!({"k":0,"n":9}), false).unwrap();
    assert_eq!(progress(&ch), 2, "one free and one material-backed failure");
    assert_eq!(owned_material(&ch, "thongMachDan"), 0);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "kmOpen", json!({"k":0}), true).is_err());
    assert_eq!(ch, before);
}

#[test]
fn training_summon_counts_free_unbound_and_bound_draws_without_counting_other_actions() {
    let state = progress_state();
    let mut ch = character();
    run(&state, &mut ch, "ptDraw", json!({"n":1}), true).unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 1000);
    assert_eq!(progress(&ch), 1);
    run(
        &state,
        &mut ch,
        "ptDraw",
        json!({"n":10,"score":99999}),
        true,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 730);
    assert_eq!(progress(&ch), 11);
    run(
        &state,
        &mut ch,
        "ptDraw",
        json!({"n":10,"pay":"khoa"}),
        true,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["khoa"], 730);
    assert_eq!(progress(&ch), 21);
    run(&state, &mut ch, "ptPick", json!({"form":"thanhLong"}), true).unwrap();
    assert_eq!(progress(&ch), 21);
    let before = ch.clone();
    assert!(run(&state, &mut ch, "ptDraw", json!({"n":2}), true).is_err());
    assert_eq!(ch, before);
    assert!(run(&state, &mut ch, "ptDraw", json!({"n":1,"pay":"khoa"}), true).is_err());
    assert_eq!(ch, before, "rejected eleventh bound draw adds no point");
}

#[tokio::test]
async fn training_handler_persists_event_progress_and_rolls_back_on_save_failure() {
    let state = progress_state();
    state.db.write().await.characters.insert(1, character());
    state.save_db().await.unwrap();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let (tx, mut packets) = mpsc::unbounded_channel();
    room.write().await.players.insert(
        "training-test".into(),
        crate::state::test_support::player(1, tx.clone()),
    );
    let before = state.db.read().await.characters[&1].clone();
    let path = state.data_dir.join("runtime_db.json");
    let disk_before = tokio::fs::read(&path).await.unwrap();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    assert!(
        handle_cultivation_message(
            &state,
            &room,
            "training-test",
            1,
            &tx,
            "ltRoll",
            &json!({"i":0}),
        )
        .await
    );
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&path).await.unwrap(), disk_before);
    while let Ok(packet) = packets.try_recv() {
        let packet: Value = serde_json::from_str(&packet).unwrap();
        assert_ne!(packet["type"], "me");
    }
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    assert!(
        handle_cultivation_message(
            &state,
            &room,
            "training-test",
            1,
            &tx,
            "ltRoll",
            &json!({"i":0}),
        )
        .await
    );
    let committed = state.db.read().await.characters[&1].clone();
    assert_eq!(progress(&committed), 1);
    assert!(committed["tuLuyen"]["lt"]["pend"].is_object());
    let saved: crate::state::PersistentDb =
        serde_json::from_slice(&tokio::fs::read(path).await.unwrap()).unwrap();
    // Match the persisted JSON representation: parsing a derived float can
    // differ from its in-memory arithmetic result by one ULP.
    let committed_wire: Value =
        serde_json::from_slice(&serde_json::to_vec(&committed).unwrap()).unwrap();
    assert_eq!(saved.characters[&1], committed_wire);
}
