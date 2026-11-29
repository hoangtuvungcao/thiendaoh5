use super::*;
use futures::{SinkExt, StreamExt};
use tokio_tungstenite::{connect_async, tungstenite::Message as ClientMessage};

#[tokio::test]
async fn craft_over_real_socket_requires_actual_nearby_smith_and_commits_the_client_result_once() {
    use axum::{routing::get, Router};
    for scenario in ["wrong-npc", "far", "success"] {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "SocketCraft", "thaiHu", &json!({}), "kim")
            .await;
        let npc = state.maps["lacPhong"]["npcs"]
            .as_array()
            .unwrap()
            .iter()
            .find(|npc| npc["id"] == "luuThietThu")
            .unwrap();
        ch["map"] = json!("lacPhong");
        ch["x"] = npc["x"].clone();
        ch["y"] = npc["y"].clone();
        if scenario == "far" {
            ch["x"] = json!(npc["x"].as_f64().unwrap() + 10.);
        }
        ch["realm"] = json!(3);
        ch["layer"] = json!(1);
        ch["smithCrafted"] = json!(0);
        ch["smithSerial"] = json!(0);
        ch["linhThach"] = json!(1000000000_i64);
        ch["inventory"] = json!([{"id":"taiTaoTinh","uid":"essence","qty":1000,"bound":false}]);
        state.db.write().await.characters.insert(1, ch);
        state.db.write().await.accounts.insert(
            "smith".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "smith".into(),
                password: "test".into(),
                token: "smith-token".into(),
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.token_to_account.insert("smith-token".into(), 1);
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("ws://{}/room/world", listener.local_addr().unwrap());
        let app = Router::new()
            .route("/room/:name", get(crate::ws::ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let (mut connection, _) = connect_async(&url).await.unwrap();
        connection
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"smith-token"}}).to_string(),
            ))
            .await
            .unwrap();
        let _welcome = connection.next().await.unwrap().unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let id = if scenario == "wrong-npc" {
            "vuongPhu"
        } else {
            "luuThietThu"
        };
        let request = json!({"_op":"msg","type":"smithCraft","data":{"npc":id,"slot":"weapon","tier":3,"n":1,"at":0}});
        connection
            .send(ClientMessage::Text(request.to_string()))
            .await
            .unwrap();
        let packet = tokio::time::timeout(std::time::Duration::from_secs(5), async {
            loop {
                if let ClientMessage::Text(raw) = connection.next().await.unwrap().unwrap() {
                    let value: Value = serde_json::from_str(&raw).unwrap();
                    if value["type"] == "smithResult" {
                        break value;
                    }
                }
            }
        })
        .await
        .unwrap();
        if scenario == "success" {
            assert_eq!(packet["type"], "smithResult");
            assert_eq!(packet["data"]["at"], 0);
            assert_eq!(packet["data"]["ok"], true);
            let saved = state.db.read().await.characters[&1].clone();
            assert_eq!(saved["smithCrafted"], 1);
            assert_eq!(saved["smithSerial"], 1);
            assert!(saved["inventory"]
                .as_array()
                .unwrap()
                .contains(&packet["data"]["made"][0]));
            let disk: Value = serde_json::from_slice(
                &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                    .await
                    .unwrap(),
            )
            .unwrap();
            assert_eq!(
                disk["characters"]["1"],
                serde_json::from_slice::<Value>(&serde_json::to_vec(&saved).unwrap()).unwrap()
            );
            connection
                .send(ClientMessage::Text(request.to_string()))
                .await
                .unwrap();
            let failed = tokio::time::timeout(std::time::Duration::from_secs(5), async {
                loop {
                    if let ClientMessage::Text(raw) = connection.next().await.unwrap().unwrap() {
                        let value: Value = serde_json::from_str(&raw).unwrap();
                        if value["type"] == "smithResult" {
                            break value;
                        }
                    }
                }
            })
            .await
            .unwrap();
            assert_eq!(failed["data"]["ok"], false);
            assert_eq!(failed["data"]["made"], json!([]));
            assert_eq!(
                state.db.read().await.characters[&1],
                saved,
                "A replay cannot charge or craft twice"
            );
        } else {
            assert_eq!(packet["data"]["at"], 0);
            assert_eq!(packet["data"]["ok"], false);
            assert_eq!(packet["data"]["made"], json!([]));
            assert_eq!(state.db.read().await.characters[&1], before, "{scenario}");
        }
        connection.close(None).await.unwrap();
        server.abort();
    }
}
