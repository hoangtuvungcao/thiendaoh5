//! Public characterPowerGrowthAdvisor.js H/Q/$: compare actual power shares
//! against same-realm characters. This endpoint is read-only and grants nothing.
use crate::state::{AppState, PersistentDb};
use crate::ws::{reject_action, send_room_msg};
use serde_json::{json, Value};
use std::{
    collections::HashMap,
    sync::{Arc, LazyLock, Weak},
};
use tokio::sync::{mpsc, Mutex};

struct Cached {
    owner: Weak<AppState>,
    value: Option<(i64, Value)>,
}

type Cache = Arc<Mutex<Cached>>;
static BENCHMARKS: LazyLock<Mutex<HashMap<(usize, i64), Cache>>> =
    LazyLock::new(|| Mutex::new(HashMap::new()));
const CACHE_MS: i64 = 60_000;
const ACTIVE_WINDOW_MS: i64 = 7 * 24 * 60 * 60 * 1000;

const SYSTEMS: [&str; 25] = [
    "congPhap",
    "matTich",
    "kinhMach",
    "luyenThe",
    "nguyenThan",
    "linhCan",
    "daoVuc",
    "loiKiep",
    "tinhTu",
    "daoQua",
    "tamPhap",
    "linhNgo",
    "enhance",
    "refine",
    "gem",
    "jade",
    "pet",
    "nurture",
    "ring",
    "thuCu",
    "sword",
    "menhLuan",
    "giaVien",
    "guildArt",
    "look",
];

fn without(ch: &Value, system: &str) -> Value {
    let mut ch = ch.clone();
    match system {
        "congPhap" | "kinhMach" | "luyenThe" | "nguyenThan" | "matTich" => {
            let key = match system {
                "congPhap" => "cp",
                "kinhMach" => "km",
                "luyenThe" => "lt",
                "nguyenThan" => "nt",
                _ => "mt",
            };
            if let Some(tl) = ch["tuLuyen"].as_object_mut() {
                tl.remove(key);
            }
        }
        "linhCan" => {
            if ch["root"].is_object() {
                ch["root"]["elements"] = json!([]);
            }
        }
        "enhance" | "refine" | "gem" => {
            if let Some(eq) = ch["equipment"].as_object_mut() {
                for item in eq.values_mut().filter(|item| item.is_object()) {
                    match system {
                        "enhance" => item["plus"] = json!(0),
                        "refine" => item["star"] = json!(0),
                        _ => item["sock"] = json!([]),
                    }
                }
            }
        }
        "jade" => {
            if let Some(eq) = ch["equipment"].as_object_mut() {
                eq.remove("jade");
            }
        }
        "pet" => {
            if ch["pets"].is_object() {
                ch["pets"]["list"] = json!([]);
                ch["pets"]["out"] = Value::Null;
                ch["pets"]["guard"] = json!([]);
                ch["pets"]["book"] = json!([]);
            }
        }
        "nurture" => {
            if ch["pets"].is_object() {
                ch["pets"]["nurture"] = json!(0);
            }
        }
        "look" => {
            if let Some(ch) = ch.as_object_mut() {
                for key in ["titles", "avatar", "cos"] {
                    ch.remove(key);
                }
            }
        }
        _ => {
            let key = match system {
                "daoVuc" => "dv",
                "loiKiep" => "lk",
                "tinhTu" => "tt",
                "daoQua" => "dq",
                "tamPhap" => "tamPhap",
                "linhNgo" => "skills",
                "ring" => "ring",
                "thuCu" => "thuCu",
                "sword" => "sword",
                "menhLuan" => "ml",
                "giaVien" => "gv",
                "guildArt" => "guildArts",
                _ => return ch,
            };
            if let Some(ch) = ch.as_object_mut() {
                ch.remove(key);
            }
        }
    }
    ch
}

fn power(state: &AppState, ch: &mut Value) -> f64 {
    state.recalculate_character_stats(ch);
    ch["power"]
        .as_f64()
        .filter(|v| v.is_finite())
        .unwrap_or(0.0)
        .max(0.0)
}

fn quartiles(values: &mut [f64]) -> [f64; 3] {
    values.sort_unstable_by(f64::total_cmp);
    if values.is_empty() {
        return [0.0; 3];
    }
    [0.25, 0.5, 0.75].map(|q| {
        let index = (values.len() - 1) as f64 * q;
        let (lo, hi) = (index.floor() as usize, index.ceil() as usize);
        values[lo] + (values[hi] - values[lo]) * (index - lo as f64)
    })
}

fn benchmark(state: &AppState, db: &PersistentDb, realm: i64, now: i64) -> Value {
    let mut totals = Vec::new();
    let mut shares: [Vec<f64>; SYSTEMS.len()] = std::array::from_fn(|_| Vec::new());
    for ch in db.characters.values().filter(|ch| {
        ch["realm"].as_i64() == Some(realm)
            && ch["lastSeen"].as_i64().is_some_and(|at| {
                at > 0 && (now.saturating_sub(ACTIVE_WINDOW_MS)..=now).contains(&at)
            })
    }) {
        let mut normalized = ch.clone();
        let total = power(state, &mut normalized);
        if total <= 0.0 {
            continue;
        }
        totals.push(total);
        for (i, system) in SYSTEMS.iter().enumerate() {
            let removed = power(state, &mut without(&normalized, system));
            shares[i].push((total - removed).max(0.0) / total);
        }
    }
    let n = totals.len();
    let total = quartiles(&mut totals);
    let systems: serde_json::Map<String, Value> = SYSTEMS
        .iter()
        .zip(shares.iter_mut())
        .map(|(name, values)| ((*name).to_owned(), json!(quartiles(values))))
        .collect();
    // Public growth day cuts over at 05:00 local, not at midnight.
    json!({"realm":realm,"day":day(now),"n":n,"total":total,"sys":systems})
}

fn day(now: i64) -> String {
    chrono::DateTime::from_timestamp_millis(now + 7 * 3_600_000 - 18_000_000)
        .unwrap_or_else(chrono::Utc::now)
        .format("%Y-%m-%d")
        .to_string()
}

pub(super) async fn handle(state: &Arc<AppState>, aid: u64, tx: &mpsc::UnboundedSender<String>) {
    let db = state.db.read().await;
    let Some(ch) = db.characters.get(&aid) else {
        reject_action(tx, "Không tìm thấy nhân vật.");
        return;
    };
    let realm = ch["realm"].as_i64().unwrap_or(0);
    drop(db);
    let key = (Arc::as_ptr(state) as usize, realm);
    let entry = {
        let mut cache = BENCHMARKS.lock().await;
        cache.retain(|_, entry| {
            entry
                .try_lock()
                .map_or(true, |entry| entry.owner.strong_count() > 0)
        });
        cache
            .entry(key)
            .or_insert_with(|| {
                Arc::new(Mutex::new(Cached {
                    owner: Arc::downgrade(state),
                    value: None,
                }))
            })
            .clone()
    };
    // Serialize only this realm's calculation, including simultaneous requests.
    // No DB lock is held while computing the 25 counterfactual power shares.
    let mut entry = entry.lock().await;
    let now = chrono::Utc::now().timestamp_millis();
    if let Some((at, value)) = &entry.value {
        if now >= *at && now - *at < CACHE_MS && value["day"] == day(now) {
            send_room_msg(tx, "growBench", value.clone());
            return;
        }
    }
    let snapshot = {
        let db = state.db.read().await;
        PersistentDb {
            characters: db
                .characters
                .iter()
                .filter(|(_, ch)| ch["realm"].as_i64() == Some(realm))
                .map(|(aid, ch)| (*aid, ch.clone()))
                .collect(),
            ..PersistentDb::default()
        }
    };
    let owned_state = state.clone();
    let Ok(response) =
        tokio::task::spawn_blocking(move || benchmark(&owned_state, &snapshot, realm, now)).await
    else {
        reject_action(tx, "Chưa thể tính dữ liệu so sánh lực chiến.");
        return;
    };
    entry.value = Some((now, response.clone()));
    send_room_msg(tx, "growBench", response);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn growth_quartiles_match_public_interpolation_and_empty_cohorts() {
        assert_eq!(quartiles(&mut []), [0.0, 0.0, 0.0]);
        assert_eq!(quartiles(&mut [5.0]), [5.0, 5.0, 5.0]);
        assert_eq!(quartiles(&mut [4.0, 1.0, 3.0, 2.0]), [1.75, 2.5, 3.25]);
    }

    #[tokio::test]
    async fn growth_benchmark_uses_actual_same_realm_power_and_does_not_mutate_any_character() {
        let state = crate::state::test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-28T21:59:59Z")
            .unwrap()
            .timestamp_millis();
        let mut ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["pets"] = json!({"nurture":100});
        ch["lastSeen"] = json!(now);
        ch["power"] = json!(999_999_999); // Ignore stale persisted power.
        let mut peers = PersistentDb::default();
        peers.characters.insert(1, ch.clone());
        ch["realm"] = json!(3);
        peers.characters.insert(2, ch);
        let before = peers.clone();
        let result = benchmark(&state, &peers, 2, now);
        assert_eq!(result["n"], 1);
        assert_eq!(result["realm"], 2);
        assert_eq!(result["day"], "2026-11-28"); // 04:59:59 local.
        assert_eq!(result["sys"].as_object().unwrap().len(), SYSTEMS.len());
        assert!(result["total"][0].as_f64().unwrap() < 999_999_999.0);
        assert!(result["sys"]["nurture"][0].as_f64().unwrap() > 0.0);
        assert_eq!(result["sys"]["nurture"][0], result["sys"]["nurture"][2]);
        assert_eq!(peers, before);
        assert_eq!(
            benchmark(&state, &peers, 2, now + 1000)["day"],
            "2026-11-29"
        );
        assert_eq!(benchmark(&state, &peers, 4, now)["n"], 0);
    }

    #[tokio::test]
    async fn growth_benchmark_counts_only_verified_activity_within_seven_days() {
        let state = crate::state::test_support::state();
        let now = chrono::Utc::now().timestamp_millis();
        let mut ch = state
            .build_new_character(1, "Recent", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        let mut db = PersistentDb::default();
        for (i, last_seen) in [
            json!(now),
            json!(now - ACTIVE_WINDOW_MS),
            json!(now - ACTIVE_WINDOW_MS - 1),
            json!(now + 1),
            Value::Null,
            json!("recent"),
            json!(0),
        ]
        .into_iter()
        .enumerate()
        {
            let mut peer = ch.clone();
            peer["lastSeen"] = last_seen;
            db.characters.insert(i as u64 + 1, peer);
        }
        let before = db.clone();
        assert_eq!(benchmark(&state, &db, 2, now)["n"], 2);
        assert_eq!(db, before);
    }

    #[tokio::test]
    async fn growth_benchmark_reply_is_read_only_and_never_trusts_request_metrics() {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(1);
        ch["lastSeen"] = json!(chrono::Utc::now().timestamp_millis());
        state.db.write().await.characters.insert(1, ch);
        let before = state.db.read().await.clone();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(
            super::super::handle_cultivation_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "growBench",
                &json!({"realm":99,"n":999999,"power":1}),
            )
            .await
        );
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "growBench");
        assert_eq!(packet["data"]["realm"], 1);
        assert_eq!(packet["data"]["n"], 1);
        assert!(rx.try_recv().is_err());
        assert_eq!(*state.db.read().await, before);
        assert!(!state.data_dir.join("runtime_db.json").exists());

        // Reuse a completed realm result for the short cache period. Neither
        // a refresh request nor a client-supplied value can alter the sample.
        let cached = packet["data"].clone();
        state.db.write().await.characters.get_mut(&1).unwrap()["layer"] = json!(9);
        handle(&state, 1, &tx).await;
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["data"], cached);
        assert!(!state.data_dir.join("runtime_db.json").exists());
    }
}
