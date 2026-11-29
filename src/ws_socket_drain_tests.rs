use super::*;
use axum::{routing::get, Router};
use std::time::Duration;
use tokio::net::TcpStream;
use tokio_tungstenite::{
    connect_async, tungstenite::Message as ClientMessage, MaybeTlsStream, WebSocketStream,
};

type Client = WebSocketStream<MaybeTlsStream<TcpStream>>;

async fn serve(state: Arc<AppState>) -> (String, tokio::task::JoinHandle<()>) {
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    let app = Router::new()
        .route("/room/:name", get(ws_handler))
        .with_state(state);
    let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    (format!("ws://{address}/room/world"), server)
}

async fn packet(socket: &mut Client, operation: &str) -> Value {
    tokio::time::timeout(Duration::from_secs(3), async {
        while let Some(Ok(message)) = socket.next().await {
            if let Ok(text) = message.to_text() {
                if let Ok(packet) = serde_json::from_str::<Value>(text) {
                    if packet["_op"] == operation {
                        return packet;
                    }
                }
            }
        }
        panic!("Socket closed before {operation}");
    })
    .await
    .expect("Expected packet before the socket deadline")
}

async fn wait_command_count(state: &AppState, expected: usize) {
    tokio::time::timeout(Duration::from_secs(3), async {
        while state.socket_lifecycle.counts().1 != expected {
            tokio::task::yield_now().await;
        }
    })
    .await
    .expect("Socket command must reach the expected admission boundary");
}

#[tokio::test]
async fn socket_drain_closes_pre_join_connections_and_refuses_new_upgrades() {
    let state = crate::state::test_support::state();
    let (url, server) = serve(state.clone()).await;
    let (mut idle, _) = connect_async(&url).await.unwrap();
    assert_eq!(state.socket_lifecycle.counts(), (1, 0));
    state.begin_socket_shutdown();
    tokio::time::timeout(Duration::from_secs(3), state.wait_for_sockets())
        .await
        .expect("An unjoined socket must not wait for its ten-second join deadline")
        .unwrap();
    assert_eq!(state.socket_lifecycle.counts(), (0, 0));
    tokio::time::timeout(Duration::from_secs(1), idle.next())
        .await
        .expect("The pre-join client must observe its socket close");
    match connect_async(&url).await {
        Err(tokio_tungstenite::tungstenite::Error::Http(response)) => {
            assert_eq!(response.status().as_u16(), 503);
        }
        other => panic!("A new upgrade after socket drain must be refused: {other:?}"),
    }
    server.abort();
}

#[tokio::test]
async fn socket_drain_finishes_inflight_command_and_cleanup_without_starting_queued_command() {
    let state = crate::state::test_support::state();
    let character = state
        .build_new_character(1, "Drain", "thaiHu", &json!({}), "kim")
        .await;
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, character);
        db.accounts.insert(
            "drain".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "drain".into(),
                password: "test".into(),
                token: "drain-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
                gamota_user_id: None,
                gamota_real: false,
            },
        );
    }
    state.token_to_account.insert("drain-token".into(), 1);
    let (url, server) = serve(state.clone()).await;
    let (mut socket, _) = connect_async(&url).await.unwrap();
    socket
        .send(ClientMessage::Text(
            json!({"_op":"join","options":{"token":"drain-token"}}).to_string(),
        ))
        .await
        .unwrap();
    let welcome = packet(&mut socket, "welcome").await;
    let sid = welcome["sessionId"].as_str().unwrap();
    let x = welcome["state"]["players"][sid]["x"].as_f64().unwrap();
    let y = welcome["state"]["players"][sid]["y"].as_f64().unwrap();
    wait_command_count(&state, 0).await;
    let commit_barrier = state.save_lock.lock().await;
    for next_x in [x + 0.125, x + 0.25] {
        socket
            .send(ClientMessage::Text(
                json!({"_op":"msg","type":"pos","data":{"x":next_x,"y":y}}).to_string(),
            ))
            .await
            .unwrap();
    }
    wait_command_count(&state, 1).await;
    state.begin_socket_shutdown();
    assert!(
        tokio::time::timeout(Duration::from_millis(20), state.wait_for_sockets())
            .await
            .is_err()
    );
    drop(commit_barrier);
    tokio::time::timeout(Duration::from_secs(3), state.wait_for_sockets())
        .await
        .expect("Drain must finish after the in-flight command and checkpoint commit")
        .unwrap();
    assert_eq!(state.socket_lifecycle.counts(), (0, 0));
    assert!(state.active_sessions.is_empty());
    let room = state.get_or_create_room("vanKhe", 1).await;
    assert!(!room.read().await.players.contains_key(sid));
    let durable: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(durable.characters[&1]["x"], json!(x + 0.125));
    assert_eq!(durable.characters[&1]["y"], json!(y));
    assert!(durable.characters[&1]["lastSeen"].as_i64().unwrap() > 0);
    assert_eq!(state.db.read().await.characters[&1], durable.characters[&1]);
    server.abort();
}

#[tokio::test]
async fn socket_drain_reports_failed_arena_disconnect_checkpoint() {
    let state = crate::state::test_support::state();
    let character = state
        .build_new_character(1, "ArenaDrain", "thaiHu", &json!({}), "kim")
        .await;
    {
        let mut db = state.db.write().await;
        db.characters.insert(1, character.clone());
        db.accounts.insert(
            "arena-drain".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "arena-drain".into(),
                password: "test".into(),
                token: "arena-drain-token".into(),
                banned: false,
                ban_reason: None,
                created_at: 0,
                gamota_user_id: None,
                gamota_real: false,
            },
        );
    }
    state.token_to_account.insert("arena-drain-token".into(), 1);
    let (url, server) = serve(state.clone()).await;
    let (mut socket, _) = connect_async(&url).await.unwrap();
    socket
        .send(ClientMessage::Text(
            json!({"_op":"join","options":{"token":"arena-drain-token"}}).to_string(),
        ))
        .await
        .unwrap();
    let welcome = packet(&mut socket, "welcome").await;
    let sid = welcome["sessionId"].as_str().unwrap().to_owned();
    wait_command_count(&state, 0).await;
    let now = Utc::now().timestamp_millis();
    let room = state.get_or_create_room("vanKhe", 1).await;
    {
        let mut room = room.write().await;
        room.map_id = crate::systems::arena::MAP.into();
        room.players.get_mut(&sid).unwrap().hp = 37;
        let (foe_tx, _foe_rx) = mpsc::unbounded_channel();
        let mut foe = crate::state::test_support::player(0, foe_tx);
        foe.session_id = "arena-drain-foe".into();
        room.players.insert(foe.session_id.clone(), foe);
        room.arena = Some(crate::systems::arena::ArenaBattle {
            owner: 1,
            owner_sid: sid.clone(),
            foe_sid: "arena-drain-foe".into(),
            instance: "arena-drain-instance".into(),
            attacker: character.clone(),
            foe: character,
            starts_at: now,
            ends_at: now + 90_000,
            settled: false,
            return_at: 0,
            announced: false,
            last_ai_at: 0,
            ai_step: 0,
        });
    }
    let before = state
        .mutate_persisted(|db| {
            let character = db.characters.get_mut(&1).unwrap();
            character["map"] = json!(crate::systems::arena::MAP);
            character["instance"] = json!("arena-drain-instance");
            character["arena"]["_battle"] = json!({
                "id": "arena-drain-instance", "done": false, "live": []
            });
            Ok(character.clone())
        })
        .await
        .unwrap();
    state.set_test_persist_failure(true);
    state.begin_socket_shutdown();
    let error = tokio::time::timeout(Duration::from_secs(3), state.wait_for_sockets())
        .await
        .expect("An arena socket must finish cleanup even when its checkpoint fails")
        .expect_err("A failed arena checkpoint must make the socket drain fail");
    assert!(
        error.to_string().contains("arena account 1"),
        "The drain must identify the failed arena cleanup: {error}"
    );
    assert_eq!(state.socket_lifecycle.counts(), (0, 0));
    assert!(!room.read().await.players.contains_key(&sid));
    assert_eq!(state.db.read().await.characters[&1], before);
    let durable: crate::state::PersistentDb = serde_json::from_slice(
        &tokio::fs::read(state.data_dir.join("runtime_db.json"))
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(durable.characters[&1], before);
    server.abort();
}
