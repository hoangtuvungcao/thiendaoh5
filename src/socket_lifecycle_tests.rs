use super::*;
use std::time::Duration;

#[tokio::test]
async fn socket_drain_owns_pending_upgrades_and_stops_new_command_admission() {
    let lifecycle = SocketLifecycle::new();
    let pending_upgrade = lifecycle.try_register().unwrap();
    let shutdown = lifecycle.shutdown_receiver();
    lifecycle.begin_shutdown();
    assert!(*shutdown.borrow());
    assert!(lifecycle.try_register().is_none());
    assert!(lifecycle.try_start_command().is_none());
    assert!(
        tokio::time::timeout(Duration::from_millis(20), lifecycle.wait_drained())
            .await
            .is_err()
    );
    drop(pending_upgrade);
    tokio::time::timeout(Duration::from_secs(1), lifecycle.wait_drained())
        .await
        .unwrap()
        .unwrap();
}

#[tokio::test]
async fn socket_drain_keeps_an_admitted_command_owned_until_it_finishes() {
    let lifecycle = SocketLifecycle::new();
    let socket = lifecycle.try_register().unwrap();
    let command = lifecycle.try_start_command().unwrap();
    lifecycle.begin_shutdown();
    drop(socket);
    assert_eq!(lifecycle.counts(), (0, 1));
    assert!(
        tokio::time::timeout(Duration::from_millis(20), lifecycle.wait_drained())
            .await
            .is_err()
    );
    drop(command);
    lifecycle.wait_drained().await.unwrap();
}

#[tokio::test]
async fn socket_drain_reports_unconfirmed_disconnect_checkpoint() {
    let lifecycle = SocketLifecycle::new();
    let socket = lifecycle.try_register().unwrap();
    lifecycle.begin_shutdown();
    lifecycle.record_cleanup_error("database unavailable".into());
    drop(socket);
    let error = lifecycle.wait_drained().await.unwrap_err();
    assert!(error.to_string().contains("database unavailable"));
}
