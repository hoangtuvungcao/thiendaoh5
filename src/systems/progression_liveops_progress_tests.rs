use super::*;
use std::sync::Arc;

const NOW: i64 = 1_795_835_600_000;

fn progress_state() -> Arc<AppState> {
    let mut state = crate::state::test_support::state();
    Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
        {"id":"lightning-rank","kind":"rank","count":"lkTuy",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
        {"id":"lightning-task","kind":"task","count":"lkTuy",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
            "tiers":[{"need":10000,"reward":{"khoa":1}}]},
        {"id":"constellation-rank","kind":"rank","count":"ttTuy",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59"},
        {"id":"constellation-task","kind":"task","count":"ttTuy",
            "from":"2000-01-01 00:00","to":"2099-12-31 23:59",
            "tiers":[{"need":10000,"reward":{"khoa":1}}]}
    ]);
    state
}

fn character() -> Value {
    json!({
        "realm":10,"layer":1,"sect":"thaiHu","linhThach":1_000_000_000,
        "wallet":{"ngoc":0,"khoa":0},"equipment":{},"hp":1000,
        "lk":{"tl":3},"tt":{"luc":3,"n":{"thanhLong":4}},
        "inventory":[
            {"id":"loiTuy","uid":"lightning","qty":1000},
            {"id":"tinhTuy","uid":"constellation","qty":1000},
            {"id":"tinhDang","uid":"starlight","qty":1000}
        ]
    })
}

fn run(state: &AppState, ch: &mut Value, msg: &str, request: Value) -> anyhow::Result<bool> {
    action(state, ch, msg, &request, "2026-11-28", NOW, &mut || 0.99)
}

fn progress(ch: &Value, id: &str) -> i64 {
    ch["welfare"]["ev"][id]["n"].as_i64().unwrap_or(0)
}

fn assert_progress(ch: &Value, metric: &str, expected: i64) {
    for kind in ["rank", "task"] {
        assert_eq!(progress(ch, &format!("{metric}-{kind}")), expected);
    }
}

#[test]
fn lightning_temper_counts_material_spent_across_cost_brackets_not_requested_levels() {
    let state = progress_state();
    let mut ch = character();
    run(
        &state,
        &mut ch,
        "lkTemper",
        json!({"n":6,"score":999999,"cost":0}),
    )
    .unwrap();
    assert_eq!(ch["lk"]["tl"], 9);
    assert_eq!(owned_material(&ch, "loiTuy"), 964);
    assert_progress(&ch, "lightning", 36);
    assert_progress(&ch, "constellation", 0);
    run(&state, &mut ch, "lkTemper", json!({})).unwrap();
    assert_eq!(ch["lk"]["tl"], 10);
    assert_eq!(owned_material(&ch, "loiTuy"), 957);
    assert_progress(&ch, "lightning", 43);
}

#[test]
fn constellation_power_counts_actual_essence_spend_for_both_rank_and_milestones() {
    let state = progress_state();
    let mut ch = character();
    run(
        &state,
        &mut ch,
        "ttLuc",
        json!({"n":6,"score":999999,"cost":0}),
    )
    .unwrap();
    assert_eq!(ch["tt"]["luc"], 9);
    assert_eq!(owned_material(&ch, "tinhTuy"), 970);
    assert_progress(&ch, "constellation", 30);
    assert_progress(&ch, "lightning", 0);
    run(&state, &mut ch, "ttLuc", json!({})).unwrap();
    assert_eq!(ch["tt"]["luc"], 10);
    assert_eq!(owned_material(&ch, "tinhTuy"), 964);
    assert_progress(&ch, "constellation", 36);
}

#[test]
fn failed_temper_and_power_actions_never_consume_materials_or_award_event_progress() {
    let state = progress_state();
    for (msg, mut ch) in [
        ("lkTemper", {
            let mut ch = character();
            ch["inventory"][0]["qty"] = json!(4);
            ch
        }),
        ("ttLuc", {
            let mut ch = character();
            ch["inventory"][1]["locked"] = json!(true);
            ch
        }),
        ("lkTemper", {
            let mut ch = character();
            ch["linhThach"] = json!(0);
            ch
        }),
        ("ttLuc", {
            let mut ch = character();
            ch["tt"]["luc"] = json!(10);
            ch
        }),
        ("lkTemper", {
            let mut ch = character();
            ch["realm"] = json!(7);
            ch["layer"] = json!(9);
            ch
        }),
        ("ttLuc", {
            let mut ch = character();
            ch["realm"] = json!(8);
            ch["layer"] = json!(9);
            ch
        }),
    ] {
        let before = ch.clone();
        assert!(run(&state, &mut ch, msg, json!({"n":1})).is_err());
        assert_eq!(ch, before);
    }
    for msg in ["lkTemper", "ttLuc"] {
        for amount in [json!(0), json!(-1), json!(101), json!(1.5), json!("2")] {
            let mut ch = character();
            let before = ch.clone();
            assert!(run(&state, &mut ch, msg, json!({"n":amount})).is_err());
            assert_eq!(ch, before);
        }
    }
}

#[test]
fn acquiring_essence_or_spending_starlight_does_not_count_as_spending_essence() {
    let state = progress_state();
    let mut ch = character();
    run(&state, &mut ch, "ttDraw", json!({"n":1,"free":true})).unwrap();
    assert_eq!(owned_material(&ch, "tinhTuy"), 1030);
    assert_progress(&ch, "constellation", 0);
    run(&state, &mut ch, "ttLight", json!({"ph":"thanhLong","k":4})).unwrap();
    assert_eq!(ch["tt"]["n"]["thanhLong"], 8);
    assert_progress(&ch, "constellation", 0);
    ch["tt"]["n"] = json!({"thanhLong":28,"huyenVu":28,"bachHo":28,"chuTuoc":28});
    run(&state, &mut ch, "ttMelt", json!({"n":3})).unwrap();
    assert_eq!(owned_material(&ch, "tinhTuy"), 1033);
    assert_progress(&ch, "constellation", 0);
    assert_progress(&ch, "lightning", 0);
}

#[test]
fn catalog_lightning_and_constellation_events_remain_scheduled_in_the_future() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    run(&state, &mut ch, "lkTemper", json!({"n":1})).unwrap();
    run(&state, &mut ch, "ttLuc", json!({"n":1})).unwrap();
    for id in ["tuanLoiKiep", "tichLoiKiep", "tuanTinhTu", "tichTinhTu"] {
        assert!(ch["welfare"]["ev"][id].is_null());
    }
}

#[tokio::test]
async fn progression_spend_and_event_scores_rollback_together_and_persist_once_on_retry() {
    let state = progress_state();
    state.db.write().await.characters.insert(1, character());
    state.save_db().await.unwrap();
    let disk_path = state.data_dir.join("runtime_db.json");
    let disk_before = tokio::fs::read(&disk_path).await.unwrap();
    let before = state.db.read().await.characters[&1].clone();
    let obstruction = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&obstruction).await.unwrap();
    let apply = |db: &mut crate::state::PersistentDb| -> anyhow::Result<()> {
        let ch = db.characters.get_mut(&1).unwrap();
        run(&state, ch, "lkTemper", json!({"n":6}))?;
        run(&state, ch, "ttLuc", json!({"n":6}))?;
        Ok(())
    };
    assert!(state.mutate_persisted(apply).await.is_err());
    assert_eq!(state.db.read().await.characters[&1], before);
    assert_eq!(tokio::fs::read(&disk_path).await.unwrap(), disk_before);
    tokio::fs::remove_dir(&obstruction).await.unwrap();
    state.mutate_persisted(apply).await.unwrap();
    let committed = state.db.read().await.characters[&1].clone();
    assert_progress(&committed, "lightning", 36);
    assert_progress(&committed, "constellation", 30);
    assert_eq!(owned_material(&committed, "loiTuy"), 964);
    assert_eq!(owned_material(&committed, "tinhTuy"), 970);
    let saved: crate::state::PersistentDb =
        serde_json::from_slice(&tokio::fs::read(&disk_path).await.unwrap()).unwrap();
    assert_eq!(saved.characters[&1], committed);
    let reopened = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(reopened.db.read().await.characters[&1], committed);
}
