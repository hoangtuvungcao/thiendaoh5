use super::*;
fn at_smith(state: &crate::state::AppState, ch: &mut Value) {
    let npc = state.maps["lacPhong"]["npcs"]
        .as_array()
        .unwrap()
        .iter()
        .find(|npc| npc["id"] == "luuThietThu")
        .unwrap();
    ch["map"] = json!("lacPhong");
    ch["x"] = npc["x"].clone();
    ch["y"] = npc["y"].clone();
}

#[tokio::test]
async fn smith_craft_persists_server_output_and_save_fault_cannot_publish_items_or_touch_other_accounts(
) {
    let state = crate::state::test_support::state();
    let mut original = json!({"realm":3,"layer":1,"sect":"thaiHu","equipment":{},"smithCrafted":0,
        "linhThach":1000000000_i64,"wallet":{"ngoc":0},"inventory":[
        {"id":"taiTaoTinh","uid":"material","qty":1000,"bound":false}]});
    at_smith(&state, &mut original);
    state.db.write().await.characters.insert(1, original);
    let other = json!({"sentinel":"other-account","inventory":[]});
    state.db.write().await.characters.insert(2, other.clone());
    let (tx, mut rx) = mpsc::unbounded_channel();
    let mut data = json!({"slot":"weapon","tier":3,"n":1,"at":0,"npc":"luuThietThu"});
    assert!(handle_inventory_smith_message(&state, 1, &tx, "smithCraft", &data).await);
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["smithCrafted"], 1);
    let mut output = None;
    while let Ok(message) = rx.try_recv() {
        let message: Value = serde_json::from_str(&message).unwrap();
        if message["type"] == "smithResult" {
            output = Some(message["data"].clone());
        }
    }
    let output = output.expect("Client completion envelope");
    assert_eq!(output["at"], 0);
    assert_eq!(saved["smithSerial"], 1);
    assert_eq!(output["ok"], true);
    assert_eq!(output["made"].as_array().unwrap().len(), 1);
    assert!(saved["inventory"]
        .as_array()
        .unwrap()
        .contains(&output["made"][0]));
    assert_eq!(state.db.read().await.characters[&2], other);
    let path = state.data_dir.join("runtime_db.json");
    let bytes = tokio::fs::read(&path).await.unwrap();
    assert_eq!(
        serde_json::from_slice::<Value>(&bytes).unwrap()["characters"]["1"],
        serde_json::from_slice::<Value>(&serde_json::to_vec(&saved).unwrap()).unwrap()
    );
    data["at"] = json!(1);
    tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
        .await
        .unwrap();
    assert!(handle_inventory_smith_message(&state, 1, &tx, "smithCraft", &data).await);
    assert_eq!(state.db.read().await.characters[&1], saved);
    assert_eq!(state.db.read().await.characters[&2], other);
    assert_eq!(tokio::fs::read(path).await.unwrap(), bytes);
    let mut failures = 0;
    while let Ok(message) = rx.try_recv() {
        let message: Value = serde_json::from_str(&message).unwrap();
        assert_ne!(message["type"], "me");
        assert_ne!(message["type"], "wallet");
        if message["type"] == "smithResult" {
            failures += 1;
            assert_eq!(message["data"]["ok"], false);
            assert_eq!(message["data"]["made"], json!([]));
        }
    }
    assert_eq!(failures, 1);
}
#[tokio::test]
async fn failed_cost_level_and_locked_source_requests_leave_handler_memory_and_disk_unchanged() {
    for condition in ["fee", "level", "locked", "capacity"] {
        let state = crate::state::test_support::state();
        let mut ch = json!({"realm":3,"layer":1,"sect":"thaiHu","equipment":{},"smithCrafted":0,
            "linhThach":1000000000_i64,"wallet":{"ngoc":0},"inventory":[
            {"id":"taiTaoTinh","uid":"material","qty":1000,"bound":false}]});
        match condition {
            "fee" => ch["linhThach"] = json!(0),
            "level" => {
                ch["realm"] = json!(0);
                ch["layer"] = json!(1);
            }
            "locked" => ch["inventory"][0]["locked"] = json!(true),
            "capacity" => {
                for i in 0..63 {
                    ch["inventory"]
                        .as_array_mut()
                        .unwrap()
                        .push(json!({"id":"hoiKhiDan","uid":format!("fill-{i}"),"qty":99}));
                }
            }
            _ => unreachable!(),
        }
        at_smith(&state, &mut ch);
        state.db.write().await.characters.insert(1, ch);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "smithCraft",
                &json!({"slot":"weapon","tier":3,"n":1,"at":0,"npc":"luuThietThu"})
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], before, "{condition}");
        assert_eq!(tokio::fs::read(path).await.unwrap(), bytes, "{condition}");
        while let Ok(message) = rx.try_recv() {
            let message: Value = serde_json::from_str(&message).unwrap();
            assert_ne!(message["type"], "me");
            assert_ne!(message["type"], "wallet");
            if message["type"] == "smithResult" {
                assert_eq!(message["data"]["ok"], false);
                assert_eq!(message["data"]["made"], json!([]));
            }
        }
    }
}

fn transfer_character(state: &crate::state::AppState) -> (Value, Value) {
    let row = affixes::reforge_row(state, "wp_thaiHu_3").unwrap();
    let key = affixes::keys(&row).unwrap()[0].0.clone();
    let max = affixes::base_value(&row, &key).unwrap();
    let before = max * 0.2;
    let after = max * 0.8;
    let mut ch = json!({"realm":3,"layer":1,"sect":"thaiHu","smithSerial":0,
        "linhThach":12345,"wallet":{"ngoc":9,"khoa":4},
        "inventory":[{"id":"taiTaoTinh","uid":"essence","qty":3,"bound":true},
            {"id":"wp_thaiHu_3","uid":"donor","qty":1,"q":2,"bound":false,"aff":[[key,after]]}],
        "equipment":{"weapon":{"id":"wp_thaiHu_3","uid":"target","qty":1,"q":2,"bound":false,"aff":[[key,before]]}}});
    at_smith(state, &mut ch);
    (
        ch,
        json!({"from":"donor","to":"target","key":key,"before":before,"after":after,"at":0,"npc":"luuThietThu"}),
    )
}

#[tokio::test]
async fn transfer_line_returns_correlated_completion_after_durable_commit_and_rejects_replay() {
    let state = crate::state::test_support::state();
    let (original, request) = transfer_character(&state);
    state
        .db
        .write()
        .await
        .characters
        .insert(1, original.clone());
    let other = json!({"sentinel":"other-account","inventory":[]});
    state.db.write().await.characters.insert(2, other.clone());
    let (tx, mut rx) = mpsc::unbounded_channel();
    assert!(handle_inventory_smith_message(&state, 1, &tx, "smithTransfer", &request).await);
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["smithSerial"], 1);
    assert_eq!(saved["inventory"], json!([]));
    assert_eq!(saved["equipment"]["weapon"]["uid"], "target");
    assert_eq!(saved["equipment"]["weapon"]["aff"][0][1], request["after"]);
    assert_eq!(saved["equipment"]["weapon"]["bound"], true);
    assert_eq!(saved["wallet"], original["wallet"]);
    assert_eq!(saved["linhThach"], original["linhThach"]);
    assert_eq!(state.db.read().await.characters[&2], other);
    let path = state.data_dir.join("runtime_db.json");
    let bytes = tokio::fs::read(&path).await.unwrap();
    let disk: Value = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(disk["characters"]["1"], saved);
    let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect();
    assert_eq!(packets.last().unwrap()["type"], "smithResult");
    assert_eq!(
        packets.last().unwrap()["data"],
        json!({"at":0,"ok":true,"made":[]})
    );
    assert!(packets.iter().any(|packet| packet["type"] == "me"));

    assert!(handle_inventory_smith_message(&state, 1, &tx, "smithTransfer", &request).await);
    assert_eq!(state.db.read().await.characters[&1], saved);
    assert_eq!(tokio::fs::read(path).await.unwrap(), bytes);
    let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect();
    assert!(packets
        .iter()
        .all(|packet| !["me", "wallet"].contains(&packet["type"].as_str().unwrap())));
    assert_eq!(packets.last().unwrap()["type"], "smithResult");
    assert_eq!(packets.last().unwrap()["data"]["at"], 0);
    assert_eq!(packets.last().unwrap()["data"]["ok"], false);
}

#[tokio::test]
async fn transfer_line_save_fault_or_invalid_request_releases_ui_without_publishing_or_spending() {
    for condition in [
        "storage", "fee", "stale", "remote", "line", "locked", "pending",
    ] {
        let state = crate::state::test_support::state();
        let (mut original, mut request) = transfer_character(&state);
        match condition {
            "fee" => original["inventory"][0]["qty"] = json!(2),
            "stale" => request["at"] = json!(1),
            "remote" => original["x"] = json!(0),
            "line" => request["before"] = json!(0),
            "locked" => original["inventory"][1]["locked"] = json!(true),
            "pending" => original["rfPend"] = json!({"uid":"target"}),
            _ => (),
        }
        state
            .db
            .write()
            .await
            .characters
            .insert(1, original.clone());
        let other = json!({"sentinel":"other-account","inventory":[]});
        state.db.write().await.characters.insert(2, other.clone());
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let path = state.data_dir.join("runtime_db.json");
        let bytes = tokio::fs::read(&path).await.unwrap();
        if condition == "storage" {
            tokio::fs::create_dir(state.data_dir.join("runtime_db.json.tmp"))
                .await
                .unwrap();
        }
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "smithTransfer", &request).await);
        assert_eq!(state.db.read().await.characters[&1], before, "{condition}");
        assert_eq!(state.db.read().await.characters[&2], other, "{condition}");
        assert_eq!(tokio::fs::read(path).await.unwrap(), bytes, "{condition}");
        let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
            .map(|packet| serde_json::from_str(&packet).unwrap())
            .collect();
        assert!(packets
            .iter()
            .all(|packet| packet["type"] != "me" && packet["type"] != "wallet"));
        assert_eq!(
            packets.last().unwrap()["type"],
            "smithResult",
            "{condition}"
        );
        assert_eq!(packets.last().unwrap()["data"]["at"], request["at"]);
        assert_eq!(packets.last().unwrap()["data"]["ok"], false);
        assert_eq!(packets.last().unwrap()["data"]["made"], json!([]));
    }
}

#[tokio::test]
async fn transfer_line_improves_a_locked_recipient_without_removing_its_lock() {
    let state = crate::state::test_support::state();
    let (mut ch, request) = transfer_character(&state);
    ch["equipment"]["weapon"]["locked"] = json!(true);
    state.db.write().await.characters.insert(1, ch);
    let (tx, mut rx) = mpsc::unbounded_channel();
    assert!(handle_inventory_smith_message(&state, 1, &tx, "smithTransfer", &request).await);
    let saved = state.db.read().await.characters[&1].clone();
    assert_eq!(saved["equipment"]["weapon"]["locked"], true);
    assert_eq!(saved["equipment"]["weapon"]["uid"], "target");
    assert_eq!(saved["equipment"]["weapon"]["aff"][0][1], request["after"]);
    assert_eq!(saved["smithSerial"], 1);
    let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect();
    assert_eq!(packets.last().unwrap()["type"], "smithResult");
    assert_eq!(packets.last().unwrap()["data"]["ok"], true);
}

#[tokio::test]
async fn transfer_line_accepts_legacy_null_serial_as_the_native_client_zero() {
    let state = crate::state::test_support::state();
    let (mut ch, request) = transfer_character(&state);
    ch["smithSerial"] = Value::Null;
    state.db.write().await.characters.insert(1, ch);
    let (tx, mut rx) = mpsc::unbounded_channel();
    assert!(handle_inventory_smith_message(&state, 1, &tx, "smithTransfer", &request).await);
    assert_eq!(state.db.read().await.characters[&1]["smithSerial"], 1);
    let packets: Vec<Value> = std::iter::from_fn(|| rx.try_recv().ok())
        .map(|packet| serde_json::from_str(&packet).unwrap())
        .collect();
    assert_eq!(
        packets.last().unwrap()["data"],
        json!({"at":0,"ok":true,"made":[]})
    );
}
