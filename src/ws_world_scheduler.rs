//! Bounded, non-overlapping room work with one replaceable pending frame.
//!
//! A room retains its own commit/publication order. Waiting on that room or on
//! PostgreSQL must not make the dispatcher wait or accumulate catch-up work.

use std::collections::{HashMap, VecDeque};
use std::future::Future;
use tokio::task::{Id, JoinError, JoinSet};

const DEFAULT_MOTION_STEP_MS: i64 = 80;
const MAX_MOTION_STEP_MS: i64 = 240;

/// Make up a few delayed frames without teleporting after a stalled room.
fn motion_step_seconds(previous: Option<i64>, now_ms: i64) -> f64 {
    previous
        .map(|previous| now_ms.saturating_sub(previous))
        .unwrap_or(DEFAULT_MOTION_STEP_MS)
        .clamp(0, MAX_MOTION_STEP_MS) as f64
        / 1000.0
}

pub(super) struct RoomTickScheduler<R> {
    jobs: JoinSet<String>,
    active: HashMap<String, Id>,
    pending: VecDeque<(String, R)>,
    frame: Option<i64>,
    cursor: Option<String>,
    progression_at: HashMap<String, i64>,
    motion_at: HashMap<String, i64>,
    limit: usize,
    closed: bool,
}

impl<R: Send + 'static> RoomTickScheduler<R> {
    pub(super) fn new(limit: usize) -> Self {
        assert!(limit > 0);
        Self {
            jobs: JoinSet::new(),
            active: HashMap::new(),
            pending: VecDeque::new(),
            frame: None,
            cursor: None,
            progression_at: HashMap::new(),
            motion_at: HashMap::new(),
            limit,
            closed: false,
        }
    }

    pub(super) fn has_jobs(&self) -> bool {
        !self.jobs.is_empty()
    }

    fn finish(&mut self, result: Result<String, JoinError>) {
        match result {
            Ok(key) => {
                self.active.remove(&key);
            }
            Err(error) => {
                let id = error.id();
                self.active.retain(|_, active| *active != id);
                tracing::error!(%error, "Authoritative room tick failed");
            }
        }
    }

    pub(super) async fn join_next(&mut self) {
        if let Some(result) = self.jobs.join_next().await {
            self.finish(result);
        }
    }

    pub(super) fn dispatch<F, Fut>(&mut self, rooms: Vec<(String, R)>, now_ms: i64, start: &mut F)
    where
        F: FnMut(R, i64, bool, f64) -> Fut,
        Fut: Future<Output = ()> + Send + 'static,
    {
        while let Some(result) = self.jobs.try_join_next() {
            self.finish(result);
        }
        if self.closed {
            return;
        }
        let existing: std::collections::HashSet<_> =
            rooms.iter().map(|(key, _)| key.clone()).collect();
        self.progression_at
            .retain(|key, _| existing.contains(key) || self.active.contains_key(key));
        self.motion_at
            .retain(|key, _| existing.contains(key) || self.active.contains_key(key));
        let mut rooms: Vec<_> = rooms
            .into_iter()
            .filter(|(key, _)| !self.active.contains_key(key))
            .collect();
        rooms.sort_unstable_by(|a, b| a.0.cmp(&b.0));
        rooms.dedup_by(|a, b| a.0 == b.0);
        let first = self
            .cursor
            .as_ref()
            .and_then(|cursor| rooms.iter().position(|(key, _)| key > cursor))
            .unwrap_or(0);
        rooms.rotate_left(first);
        // Replace unstarted work; overloaded rooms never replay stale frames.
        self.pending = rooms.into();
        self.frame = Some(now_ms);
        self.fill_slots(start);
    }

    pub(super) fn fill_slots<F, Fut>(&mut self, start: &mut F)
    where
        F: FnMut(R, i64, bool, f64) -> Fut,
        Fut: Future<Output = ()> + Send + 'static,
    {
        if self.closed {
            self.pending.clear();
            return;
        }
        let Some(now_ms) = self.frame else {
            return;
        };
        while self.active.len() < self.limit {
            let Some((key, room)) = self.pending.pop_front() else {
                break;
            };
            if self.active.contains_key(&key) {
                continue;
            }
            // Track maintenance per room: a busy room cannot lose its only
            // one-second maintenance opportunity when the world frame changes.
            let previous = self.progression_at.entry(key.clone()).or_default();
            let progression_due = super::progression_tick_due(previous, now_ms);
            let previous_motion = self.motion_at.get(&key).copied();
            let motion_seconds = motion_step_seconds(previous_motion, now_ms);
            self.motion_at
                .insert(key.clone(), previous_motion.unwrap_or(now_ms).max(now_ms));
            let future = start(room, now_ms, progression_due, motion_seconds);
            let task_key = key.clone();
            let task = self.jobs.spawn(async move {
                future.await;
                task_key
            });
            self.active.insert(key.clone(), task.id());
            self.cursor = Some(key);
        }
    }

    pub(super) async fn drain(&mut self) {
        self.closed = true;
        self.pending.clear();
        while let Some(result) = self.jobs.join_next().await {
            self.finish(result);
        }
        debug_assert!(self.active.is_empty());
    }
}

#[cfg(test)]
#[path = "ws_world_scheduler_tests.rs"]
mod tests;
