//! Short-lived voice chat storage with a fixed memory budget for small servers.
use axum::body::Bytes;
use std::collections::VecDeque;
use std::time::{Duration, Instant};

pub(crate) const MAX_RECORDING_BYTES: usize = 512 * 1024;
const MAX_CACHE_BYTES: usize = 32 * 1024 * 1024;
const MAX_RECORDINGS: usize = 128;
const RECORDING_TTL: Duration = Duration::from_secs(10 * 60);

struct Recording {
    id: String,
    account_id: u64,
    bytes: Bytes,
    expires_at: Instant,
}

#[derive(Default)]
pub(crate) struct VoiceCache {
    recordings: VecDeque<Recording>,
    bytes: usize,
}

impl VoiceCache {
    fn remove_at(&mut self, index: usize) {
        if let Some(recording) = self.recordings.remove(index) {
            self.bytes -= recording.bytes.len();
        }
    }

    fn expire(&mut self, now: Instant) {
        // Reads never extend a recording's lifetime. Insertions are ordered by
        // monotonic time, so expired entries always form a prefix.
        while self
            .recordings
            .front()
            .is_some_and(|recording| now >= recording.expires_at)
        {
            self.remove_at(0);
        }
    }

    /// Retain only the newest clip per account. Copy the exact accepted slice
    /// so a small clip cannot retain a much larger HTTP body allocation.
    pub(crate) fn insert(
        &mut self,
        account_id: u64,
        id: String,
        body: &[u8],
        now: Instant,
    ) -> bool {
        if body.is_empty() || body.len() > MAX_RECORDING_BYTES {
            return false;
        }
        self.expire(now);
        if let Some(index) = self
            .recordings
            .iter()
            .position(|recording| recording.account_id == account_id)
        {
            self.remove_at(index);
        }
        while self.recordings.len() >= MAX_RECORDINGS || self.bytes + body.len() > MAX_CACHE_BYTES {
            self.remove_at(0);
        }
        self.recordings.push_back(Recording {
            id,
            account_id,
            bytes: Bytes::copy_from_slice(body),
            expires_at: now + RECORDING_TTL,
        });
        self.bytes += body.len();
        true
    }

    pub(crate) fn get(&mut self, id: &str, now: Instant) -> Option<Bytes> {
        self.expire(now);
        self.recordings
            .iter()
            .find(|recording| recording.id == id)
            // Downloads share the same immutable allocation instead of
            // cloning up to 512 KiB for every listener.
            .map(|recording| recording.bytes.clone())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn newest_clip_replaces_only_its_account_and_preserves_shared_downloads() {
        let mut cache = VoiceCache::default();
        let now = Instant::now();
        assert!(cache.insert(1, "old".into(), b"old voice", now));
        assert!(cache.insert(2, "other".into(), b"other voice", now));
        let old_download = cache.get("old", now).unwrap();
        assert!(cache.insert(1, "new".into(), b"new voice", now));
        assert!(cache.get("old", now).is_none());
        assert_eq!(cache.get("new", now).unwrap(), b"new voice"[..]);
        assert_eq!(cache.get("other", now).unwrap(), b"other voice"[..]);
        assert_eq!(old_download, b"old voice"[..]);
        assert_eq!(cache.recordings.len(), 2);
        assert_eq!(cache.bytes, b"new voice".len() + b"other voice".len());
        let first = cache.get("new", now).unwrap();
        let second = cache.get("new", now).unwrap();
        assert_eq!(first.as_ptr(), second.as_ptr());
    }

    #[test]
    fn ttl_expires_at_its_boundary_without_refreshing_on_download() {
        let mut cache = VoiceCache::default();
        let now = Instant::now();
        assert!(cache.insert(1, "first".into(), b"first", now));
        assert!(cache.insert(2, "second".into(), b"second", now + Duration::from_secs(1)));
        assert!(cache
            .get("first", now + RECORDING_TTL - Duration::from_nanos(1))
            .is_some());
        assert!(cache.get("first", now + RECORDING_TTL).is_none());
        assert_eq!(cache.bytes, b"second".len());
        assert!(cache.get("second", now + RECORDING_TTL).is_some());
        assert!(cache
            .get("second", now + RECORDING_TTL + Duration::from_secs(1))
            .is_none());
        assert!(cache.recordings.is_empty());
        assert_eq!(cache.bytes, 0);
    }

    #[test]
    fn many_accounts_cannot_exceed_the_global_byte_budget() {
        let mut cache = VoiceCache::default();
        let now = Instant::now();
        let clip = vec![7; MAX_RECORDING_BYTES];
        let capacity = MAX_CACHE_BYTES / clip.len();
        for account in 0..capacity {
            assert!(cache.insert(account as u64, account.to_string(), &clip, now));
        }
        assert!(cache.get("0", now).is_some());
        assert!(cache.insert(capacity as u64, capacity.to_string(), &clip, now));
        assert!(cache.get("0", now).is_none());
        assert!(cache.get("1", now).is_some());
        assert!(cache.get(&capacity.to_string(), now).is_some());
        assert_eq!(cache.recordings.len(), capacity);
        assert_eq!(cache.bytes, MAX_CACHE_BYTES);
        // A replacement at the full byte budget must free its own clip first.
        assert!(cache.insert(1, "replacement".into(), &clip, now));
        assert!(cache.get("2", now).is_some());
        assert!(cache.get("1", now).is_none());
        assert_eq!(cache.recordings.len(), capacity);
        assert_eq!(cache.bytes, MAX_CACHE_BYTES);
    }

    #[test]
    fn tiny_clips_are_count_bounded_and_reads_do_not_protect_oldest_entries() {
        let mut cache = VoiceCache::default();
        let now = Instant::now();
        for account in 0..MAX_RECORDINGS {
            assert!(cache.insert(account as u64, account.to_string(), b"a", now));
        }
        assert!(cache.get("0", now).is_some());
        assert!(cache.insert(MAX_RECORDINGS as u64, "newest".into(), b"b", now));
        assert!(cache.get("0", now).is_none());
        assert!(cache.get("1", now).is_some());
        assert_eq!(cache.recordings.len(), MAX_RECORDINGS);
        assert_eq!(cache.bytes, MAX_RECORDINGS);
        assert!(cache.insert(1, "replacement".into(), b"c", now));
        assert!(cache.get("2", now).is_some());
        assert_eq!(cache.recordings.len(), MAX_RECORDINGS);
    }

    #[test]
    fn rejected_uploads_leave_previous_recording_intact_and_expired_uploads_reclaim_space() {
        let mut cache = VoiceCache::default();
        let now = Instant::now();
        assert!(cache.insert(1, "valid".into(), b"voice", now));
        assert!(!cache.insert(1, "empty".into(), b"", now));
        assert!(!cache.insert(1, "oversize".into(), &vec![0; MAX_RECORDING_BYTES + 1], now));
        assert_eq!(cache.get("valid", now).unwrap(), b"voice"[..]);
        assert_eq!(cache.recordings.len(), 1);
        assert_eq!(cache.bytes, b"voice".len());
        assert!(cache.insert(2, "fresh".into(), b"new", now + RECORDING_TTL));
        assert!(cache.get("valid", now + RECORDING_TTL).is_none());
        assert_eq!(cache.recordings.len(), 1);
        assert_eq!(cache.bytes, b"new".len());
    }
}
