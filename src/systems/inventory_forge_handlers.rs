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
