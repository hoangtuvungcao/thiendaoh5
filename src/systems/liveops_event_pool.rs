//! Public Đồng Tâm event pools use the current instance's persisted characters.
//! This is deliberately not a cross-server leaderboard or client-supplied total.
use super::*;
use std::collections::HashMap;

pub(super) fn snapshot<'a>(
    event: &Value,
    characters: impl Iterator<Item = &'a Value>,
    now: i64,
) -> Result<Value> {
    let id = event["id"]
        .as_str()
        .filter(|id| !id.is_empty())
        .ok_or_else(|| anyhow!("Sự kiện không hợp lệ."))?;
    let minimum = event["pool"]["min"]
        .as_i64()
        .filter(|minimum| *minimum > 0)
        .ok_or_else(|| anyhow!("Sự kiện chưa có quy tắc góp điểm."))?;
    ensure!(event["kind"] == "task", "Sự kiện không có quỹ góp điểm.");
    let round = claim_window(event, now).map(|(start, _)| start);
    let mut sum = 0_i64;
    let mut heads = 0_i64;
    if let Some(round) = round {
        for ch in characters {
            let entry = &ch["welfare"]["ev"][id];
            if (event["weekly"].is_array() || event["rotate"].is_object())
                && entry["r"].as_i64() != Some(round)
            {
                continue;
            }
            let contributed = number(&entry["n"]);
            // Everyone contributes to the sum; only those passing the personal
            // gate count towards the per-contributor milestone multiplier.
            sum = sum.saturating_add(contributed);
            if contributed >= minimum {
                heads = heads.saturating_add(1);
            }
        }
    }
    Ok(json!({"ev":id,"sum":sum,"heads":heads,"r":round}))
}

pub(super) fn snapshots(state: &AppState, db: &PersistentDb, now: i64) -> HashMap<String, Value> {
    state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|event| event["pool"].is_object())
        .filter_map(|event| {
            let id = event["id"].as_str()?;
            let pool = snapshot(event, db.characters.values(), now).ok()?;
            Some((id.to_owned(), pool))
        })
        .collect()
}

/// Dated public pools keep their final aggregate after the personal claim grace
/// closes. Deliver every earned, unclaimed tier through the normal mailbox;
/// this runs inside the same persisted transaction as the settlement markers.
pub(super) fn sweep_expired(state: &AppState, db: &mut PersistentDb, now: i64) -> Result<bool> {
    let mut swept = false;
    for event in state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|event| event["pool"].is_object())
    {
        // No recurring public pool exists in the archive. Without an archived
        // shared-round ledger, never substitute a later season's totals.
        if event["weekly"].is_array() || event["rotate"].is_object() {
            continue;
        }
        let Some(id) = event["id"].as_str() else {
            continue;
        };
        let Some(end) = event["to"]
            .as_str()
            .and_then(|date| chrono::NaiveDateTime::parse_from_str(date, "%Y-%m-%d %H:%M").ok())
            .map(|date| date.and_utc().timestamp_millis() - 25_200_000 + 59_999)
            .filter(|end| now > end.saturating_add(86_400_000))
        else {
            continue;
        };
        if !db.characters.values().any(|ch| {
            ch["welfare"]["ev"][id].is_object()
                && ch["welfare"]["ev"][id]["poolSwept"].as_i64() != Some(end)
        }) {
            continue;
        }
        let pool = snapshot(event, db.characters.values(), end)?;
        for ch in db.characters.values_mut() {
            if !ch["welfare"]["ev"][id].is_object()
                || ch["welfare"]["ev"][id]["poolSwept"].as_i64() == Some(end)
            {
                continue;
            }
            for (premium, key) in ["tiers", "premium"].into_iter().enumerate() {
                for i in 0..event[key].as_array().map_or(0, Vec::len).min(63) {
                    let before = ch.clone();
                    let wallet = ch["wallet"].clone();
                    let reward = match set_event_claim_with_pool(
                        state,
                        ch,
                        &wallet,
                        &json!({"ev":id,"i":i,"p":premium}),
                        end,
                        Some(&pool),
                    ) {
                        Ok(reward) => reward,
                        Err(_) => {
                            *ch = before;
                            continue;
                        }
                    };
                    let receipt = format!("liveops:event:{id}:{end}:{premium}:{i}");
                    if !ch["mail"].is_array() {
                        ch["mail"] = json!([]);
                    }
                    let mail = ch["mail"].as_array_mut().unwrap();
                    if mail.iter().any(|row| row["id"] == receipt) {
                        continue;
                    }
                    let mut row = reward;
                    object(&mut row);
                    for (key, value) in [
                        ("id", json!(receipt)),
                        ("from", json!("Phúc Lợi")),
                        ("subject", json!("Phần thưởng góp điểm chưa nhận")),
                        ("body", json!("Máy chủ đã đạt mốc góp điểm; phần thưởng đủ điều kiện được tự động gửi vào hộp thư.")),
                        ("at", json!(now)),
                        ("expires", json!(now.saturating_add(30 * 86_400_000))),
                        ("claimed", json!(false)),
                        ("read", json!(false)),
                    ] {
                        row[key] = value;
                    }
                    mail.push(row);
                }
            }
            ch["welfare"]["ev"][id]["poolSwept"] = json!(end);
            swept = true;
        }
    }
    Ok(swept)
}

pub(super) fn require_progress(
    event: &Value,
    pool: Option<&Value>,
    round: i64,
    personal: i64,
    need: i64,
) -> Result<()> {
    let minimum = event["pool"]["min"]
        .as_i64()
        .filter(|minimum| *minimum > 0)
        .ok_or_else(|| anyhow!("Sự kiện chưa có quy tắc góp điểm."))?;
    ensure!(personal >= minimum, "Chưa đủ điểm đóng góp cá nhân.");
    let pool = pool.ok_or_else(|| anyhow!("Chưa có tổng điểm đóng góp của máy chủ."))?;
    ensure!(
        pool["ev"] == event["id"] && pool["r"].as_i64() == Some(round),
        "Tổng điểm đóng góp không thuộc mùa sự kiện này."
    );
    let heads = pool["heads"]
        .as_i64()
        .filter(|heads| *heads >= 0)
        .ok_or_else(|| anyhow!("Số người đóng góp không hợp lệ."))?;
    let sum = pool["sum"]
        .as_i64()
        .filter(|sum| *sum >= 0)
        .ok_or_else(|| anyhow!("Tổng điểm đóng góp không hợp lệ."))?;
    let threshold = need
        .checked_mul(heads.max(1))
        .ok_or_else(|| anyhow!("Mốc đóng góp quá lớn."))?;
    ensure!(
        sum >= threshold,
        "Máy chủ chưa đủ điểm đóng góp cho mốc này."
    );
    Ok(())
}

pub(super) async fn send_snapshot(
    state: &Arc<AppState>,
    account_id: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
    now: i64,
) -> Result<()> {
    let id = data["ev"]
        .as_str()
        .filter(|id| !id.is_empty())
        .ok_or_else(|| anyhow!("Sự kiện không hợp lệ."))?;
    let event = event_entry(state, id).ok_or_else(|| anyhow!("Không tìm thấy sự kiện."))?;
    let db = state.db.read().await;
    ensure!(
        db.characters.contains_key(&account_id),
        "Không tìm thấy nhân vật."
    );
    let pool = snapshot(event, db.characters.values(), now)?;
    drop(db);
    send_room_msg(tx, "eventPool", pool);
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn instant(date: &str) -> i64 {
        chrono::NaiveDateTime::parse_from_str(date, "%Y-%m-%d %H:%M")
            .unwrap()
            .and_utc()
            .timestamp_millis()
            - 25_200_000
    }

    fn event() -> Value {
        json!({
            "id":"together", "kind":"task", "count":"points", "pool":{"min":100},
            "from":"2026-11-27 00:00", "to":"2026-11-28 23:59",
            "tiers":[{"need":200,"reward":{"khoa":5}},{"need":400,"reward":{"khoa":10}}]
        })
    }

    fn character(points: i64) -> Value {
        json!({"name":format!("Contributor {points}"),"inventory":[],"wallet":{"khoa":0},
            "welfare":{"ev":{"together":{"n":points,"got":0}}}})
    }

    fn state() -> Arc<AppState> {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([event()]);
        state
    }

    #[test]
    fn pool_sums_all_contributions_but_counts_only_eligible_heads() {
        let characters = [
            character(100),
            character(300),
            character(50),
            character(-20),
            json!({}),
        ];
        let now = instant("2026-11-28 10:00");
        let pool = snapshot(&event(), characters.iter(), now).unwrap();
        assert_eq!(pool["sum"], 450);
        assert_eq!(pool["heads"], 2);
        let round = pool["r"].as_i64().unwrap();
        assert!(require_progress(&event(), Some(&pool), round, 100, 200).is_ok());
        assert!(require_progress(&event(), Some(&pool), round, 99, 200).is_err());
        assert!(require_progress(&event(), Some(&pool), round, 400, 400).is_err());
        assert!(require_progress(&event(), Some(&pool), round, 100, i64::MAX).is_err());
        assert!(require_progress(&event(), Some(&pool), round + 1, 100, 200).is_err());
        assert!(require_progress(&event(), None, round, 999, 200).is_err());
    }

    #[test]
    fn pool_obeys_event_window_grace_and_recurring_rounds() {
        let characters = [character(300)];
        for date in ["2026-11-26 23:59", "2026-11-30 00:00"] {
            let pool = snapshot(&event(), characters.iter(), instant(date)).unwrap();
            assert_eq!(pool["sum"], 0);
            assert_eq!(pool["heads"], 0);
            assert!(pool["r"].is_null());
        }
        let grace = snapshot(&event(), characters.iter(), instant("2026-11-29 12:00")).unwrap();
        assert_eq!(grace["sum"], 300);
        let weekly = json!({"id":"together","kind":"task","weekly":[1,2],"pool":{"min":100}});
        let now = instant("2026-11-23 12:00");
        let (round, _) = claim_window(&weekly, now).unwrap();
        let mut current = character(300);
        current["welfare"]["ev"]["together"]["r"] = json!(round);
        let mut previous = character(900);
        previous["welfare"]["ev"]["together"]["r"] = json!(round - 7 * 86_400_000);
        let pool = snapshot(&weekly, [&current, &previous].into_iter(), now).unwrap();
        assert_eq!(pool["sum"], 300);
        assert_eq!(pool["heads"], 1);
    }

    #[test]
    fn expiry_sweep_never_substitutes_personal_points_for_shared_pool_proof() {
        let mut state = state();
        let mut rotating = event();
        rotating["id"] = json!("rotating");
        rotating["rotate"] = json!({"from":"2026-11-09","every":2,"span":1});
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] =
            json!([event(), rotating]);
        let mut ch = character(1000);
        ch["welfare"]["ev"]["rotating"] = json!({
            "r":instant("2026-11-09 00:00"),"n":1000,"got":0,
            "old":{"r":instant("2026-10-26 00:00"),"n":1000,"got":0}
        });
        let progress = ch["welfare"]["ev"].clone();
        sweep_missed_rewards(&state, &mut ch, instant("2026-11-30 10:00"));
        assert_eq!(ch["welfare"]["ev"], progress);
        assert!(ch["mail"].as_array().is_none_or(Vec::is_empty));
        assert_eq!(ch["wallet"]["khoa"], 0);
    }

    #[test]
    fn shared_expiry_sweep_mails_only_earned_tiers_and_only_once() {
        let state = state();
        let mut db = PersistentDb::default();
        let mut claimed = character(300);
        claimed["welfare"]["ev"]["together"]["got"] = json!(1);
        db.characters.insert(1, character(100));
        db.characters.insert(2, claimed);
        db.characters.insert(3, character(50));
        sweep_expired(&state, &mut db, instant("2026-11-29 12:00")).unwrap();
        assert!(db.characters[&1]["mail"].is_null());
        let now = instant("2026-11-30 10:00");
        sweep_expired(&state, &mut db, now).unwrap();
        assert_eq!(db.characters[&1]["welfare"]["ev"]["together"]["got"], 1);
        let mail = db.characters[&1]["mail"].as_array().unwrap();
        assert_eq!(mail.len(), 1);
        assert_eq!(mail[0]["khoa"], 5);
        assert_eq!(mail[0]["claimed"], false);
        assert_eq!(db.characters[&1]["wallet"]["khoa"], 0);
        assert!(db.characters[&2]["mail"].is_null());
        assert!(db.characters[&3]["mail"].is_null());
        let saved = db.clone();
        sweep_expired(&state, &mut db, now + 86_400_000).unwrap();
        assert_eq!(db, saved);
    }

    #[test]
    fn shared_expiry_sweep_cannot_award_a_personally_met_but_globally_unmet_tier() {
        let state = state();
        let mut db = PersistentDb::default();
        db.characters.insert(1, character(400));
        db.characters.insert(2, character(100));
        sweep_expired(&state, &mut db, instant("2026-11-30 10:00")).unwrap();
        for account in [1, 2] {
            assert_eq!(
                db.characters[&account]["welfare"]["ev"]["together"]["got"],
                1
            );
            let mail = db.characters[&account]["mail"].as_array().unwrap();
            assert_eq!(mail.len(), 1);
            assert_eq!(mail[0]["khoa"], 5);
        }
    }

    #[tokio::test]
    async fn pooled_claim_uses_persisted_shared_points_and_is_durable_once() {
        let state = state();
        let now = instant("2026-11-28 10:00");
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character(100));
                db.characters.insert(2, character(300));
                db.characters.insert(3, character(50));
                Ok(())
            })
            .await
            .unwrap();
        let request = json!({"kind":"one","data":{"k":"event","ev":"together","i":0}});
        let (saved, rewards) = transact(&state, 1, &request, now).await.unwrap();
        assert_eq!(rewards, vec![json!({"khoa":5})]);
        assert_eq!(saved["wallet"]["khoa"], 5);
        assert_eq!(saved["welfare"]["ev"]["together"]["got"], 1);
        assert!(transact(&state, 1, &request, now).await.is_err());
        // A valid shared total still cannot bypass the individual's min gate.
        assert!(transact(&state, 3, &request, now).await.is_err());
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        let persisted = reopened.db.read().await;
        assert_eq!(persisted.characters[&1]["wallet"]["khoa"], 5);
        assert_eq!(
            persisted.characters[&1]["welfare"]["ev"]["together"]["got"],
            1
        );
    }

    #[tokio::test]
    async fn pooled_claim_all_keeps_ready_tiers_and_rejects_forged_totals() {
        let state = state();
        let now = instant("2026-11-28 10:00");
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character(400));
                db.characters.insert(2, character(100));
                Ok(())
            })
            .await
            .unwrap();
        let forged = json!({"kind":"one","data":{"k":"event","ev":"together","i":1,
            "sum":999999,"heads":1,"n":999999}});
        assert!(transact(&state, 1, &forged, now).await.is_err());
        let (saved, rewards) = transact(&state, 1, &json!({"kind":"all","win":"activity"}), now)
            .await
            .unwrap();
        assert_eq!(rewards, vec![json!({"khoa":5})]);
        assert_eq!(saved["wallet"]["khoa"], 5);
        assert_eq!(saved["welfare"]["ev"]["together"]["got"], 1);
    }

    #[tokio::test]
    async fn pooled_claim_rolls_back_reward_and_claim_bit_when_save_fails() {
        let state = state();
        let now = instant("2026-11-28 10:00");
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character(400));
                db.characters.insert(2, character(100));
                Ok(())
            })
            .await
            .unwrap();
        let original = state.db.read().await.characters[&1].clone();
        let tmp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&tmp).await.unwrap();
        let request = json!({"kind":"one","data":{"k":"event","ev":"together","i":0}});
        assert!(transact(&state, 1, &request, now).await.is_err());
        assert_eq!(state.db.read().await.characters[&1], original);
        tokio::fs::remove_dir(&tmp).await.unwrap();
        assert!(transact(&state, 1, &request, now).await.is_ok());
    }

    #[tokio::test]
    async fn central_pool_expiry_hook_rolls_back_and_retries_durably() {
        let mut state = state();
        let mut expired = event();
        expired["from"] = json!("2001-01-01 00:00");
        expired["to"] = json!("2001-01-02 23:59");
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([expired]);
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character(100));
                db.characters.insert(2, character(300));
                Ok(())
            })
            .await
            .unwrap();
        let original = state.db.read().await.characters.clone();
        let temporary = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&temporary).await.unwrap();
        assert!(state.mutate_persisted(|_| Ok(())).await.is_err());
        assert_eq!(state.db.read().await.characters, original);
        tokio::fs::remove_dir(&temporary).await.unwrap();

        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let settled = state.db.read().await.characters.clone();
        for account in [1, 2] {
            let ch = &settled[&account];
            assert_eq!(ch["welfare"]["ev"]["together"]["got"], 1);
            assert!(ch["welfare"]["ev"]["together"]["poolSwept"].is_i64());
            assert_eq!(ch["mail"].as_array().unwrap().len(), 1);
            assert_eq!(ch["mail"][0]["khoa"], 5);
            assert_eq!(ch["wallet"]["khoa"], 0);
        }
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        assert_eq!(state.db.read().await.characters, settled);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters, settled);
    }

    #[tokio::test]
    async fn pool_message_matches_client_contract_and_rejects_non_pool_events() {
        let state = state();
        let now = instant("2026-11-28 10:00");
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character(100));
                db.characters.insert(2, character(300));
                Ok(())
            })
            .await
            .unwrap();
        let (tx, mut rx) = mpsc::unbounded_channel();
        send_snapshot(&state, 1, &tx, &json!({"ev":"together","sum":1}), now)
            .await
            .unwrap();
        let wire = rx.try_recv().unwrap();
        assert!(wire.contains("eventPool"));
        assert!(wire.contains("\"sum\":400"));
        assert!(wire.contains("\"heads\":2"));
        assert!(send_snapshot(&state, 1, &tx, &json!({"ev":"missing"}), now)
            .await
            .is_err());
        assert!(
            send_snapshot(&state, 9, &tx, &json!({"ev":"together"}), now)
                .await
                .is_err()
        );
        let regular =
            json!({"id":"regular","kind":"task","from":"2026-11-27 00:00","to":"2026-11-28 23:59"});
        assert!(snapshot(&regular, std::iter::empty(), now).is_err());
    }
}
