//! Own every admitted socket through upgrade, command execution and cleanup.
//!
//! Registration and command admission share the shutdown mutex. Once draining
//! starts, no new durable command can begin, while already-started commands
//! retain their normal commit/publication boundary before disconnect cleanup.

use std::sync::{Arc, Mutex};
use tokio::sync::{watch, Notify};

#[derive(Default)]
struct Status {
    draining: bool,
    sockets: usize,
    commands: usize,
    cleanup_error: Option<String>,
}

struct Inner {
    status: Mutex<Status>,
    shutdown: watch::Sender<bool>,
    drained: Notify,
}

pub(crate) struct SocketLifecycle {
    inner: Arc<Inner>,
}

enum GuardKind {
    Socket,
    Command,
}

pub(crate) struct Guard {
    inner: Arc<Inner>,
    kind: GuardKind,
}

impl SocketLifecycle {
    pub(crate) fn new() -> Self {
        Self {
            inner: Arc::new(Inner {
                status: Mutex::new(Status::default()),
                shutdown: watch::channel(false).0,
                drained: Notify::new(),
            }),
        }
    }

    fn enter(&self, kind: GuardKind) -> Option<Guard> {
        let mut status = self.inner.status.lock().unwrap_or_else(|e| e.into_inner());
        if status.draining {
            return None;
        }
        match kind {
            GuardKind::Socket => status.sockets += 1,
            GuardKind::Command => status.commands += 1,
        }
        Some(Guard {
            inner: self.inner.clone(),
            kind,
        })
    }

    pub(crate) fn try_register(&self) -> Option<Guard> {
        self.enter(GuardKind::Socket)
    }

    pub(crate) fn try_start_command(&self) -> Option<Guard> {
        self.enter(GuardKind::Command)
    }

    pub(crate) fn begin_shutdown(&self) {
        self.inner
            .status
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .draining = true;
        self.inner.shutdown.send_replace(true);
    }

    pub(crate) fn shutdown_receiver(&self) -> watch::Receiver<bool> {
        self.inner.shutdown.subscribe()
    }

    pub(crate) fn record_cleanup_error(&self, error: String) {
        self.inner
            .status
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .cleanup_error
            .get_or_insert(error);
    }

    pub(crate) async fn wait_drained(&self) -> anyhow::Result<()> {
        loop {
            let notified = self.inner.drained.notified();
            tokio::pin!(notified);
            // Subscribe before inspecting the count; a final guard may drop
            // between that inspection and awaiting the notification.
            notified.as_mut().enable();
            {
                let status = self.inner.status.lock().unwrap_or_else(|e| e.into_inner());
                if status.sockets == 0 && status.commands == 0 {
                    if let Some(error) = &status.cleanup_error {
                        anyhow::bail!("WebSocket drain could not confirm cleanup: {error}");
                    }
                    return Ok(());
                }
            }
            notified.await;
        }
    }

    #[cfg(test)]
    pub(crate) fn counts(&self) -> (usize, usize) {
        let status = self.inner.status.lock().unwrap_or_else(|e| e.into_inner());
        (status.sockets, status.commands)
    }
}

impl Drop for Guard {
    fn drop(&mut self) {
        let mut status = self.inner.status.lock().unwrap_or_else(|e| e.into_inner());
        match self.kind {
            GuardKind::Socket => status.sockets -= 1,
            GuardKind::Command => status.commands -= 1,
        }
        let drained = status.sockets == 0 && status.commands == 0;
        drop(status);
        if drained {
            self.inner.drained.notify_waiters();
        }
    }
}

#[cfg(test)]
#[path = "socket_lifecycle_tests.rs"]
mod tests;
