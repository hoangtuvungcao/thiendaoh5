//! Public tinhVuc.js Mi/Li/Ri/Bi: persistent, shared nurture levels for pets,
//! flying swords and fate wheels. Costs and stat gains never come from clients.
use crate::state::AppState;
use crate::systems::{inventory_smith, liveops};
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::collections::HashMap;

const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;

struct Kind {
    path: &'static str,
    item: &'static str,
    counter: &'static str,
    unlock: i64,
    caps: &'static [(&'static str, f64)],
}

const KINDS: [Kind; 3] = [
    Kind {
        path: "pets",
        item: "boiLinhDan",
        counter: "boiLinh",
        unlock: 9,
        caps: &[
            ("maxHpPct", 0.12),
            ("defPct", 0.12),
            ("resPct", 0.12),
            ("dmgPct", 0.05),
        ],
    },
    Kind {
        path: "sword",
        item: "onKiemThach",
        counter: "onKiem",
        unlock: 15,
        caps: &[("dmgPct", 0.06), ("critDmg", 0.1), ("maxHpPct", 0.04)],
    },
    Kind {
        path: "ml",
        item: "boiLuanDan",
        counter: "boiLuan",
        unlock: 54,
        caps: &[("maxHpPct", 0.06), ("patkPct", 0.06), ("matkPct", 0.06)],
    },
];

fn cost(level: i64) -> i64 {
    (5.0 * 1.08_f64.powi((level / 10).min(20) as i32)).round() as i64
}

fn scale(level: i64) -> f64 {
    let level = level.max(0);
    let n = level.min(200);
    let decay = 0.95_f64.powi((n / 10) as i32);
    // The public formula deliberately uses the stage-12 slope after level 200.
    let tail = 0.95_f64.powi(12) * 0.050000000000000044;
    1.0 - decay
        + decay * 0.050000000000000044 * ((n % 10) as f64 / 10.0)
        + (level - n) as f64 * tail / 10.0
}

pub(super) fn action(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<()> {
    let kind = match data["kind"].as_str() {
        Some("pet") => &KINDS[0],
        Some("sword") => &KINDS[1],
        Some("ml") => &KINDS[2],
        _ => anyhow::bail!("Loại bồi dưỡng không hợp lệ."),
    };
    let n = data
        .get("n")
        .map_or(Some(1), Value::as_i64)
        .filter(|n| (1..=1000).contains(n))
        .context("Số lần bồi dưỡng không hợp lệ.")?;
    ensure!(
        inventory_smith::character_level(ch) >= kind.unlock && ch[kind.path].is_object(),
        "Chưa mở tính năng bồi dưỡng này."
    );
    let trial = match &ch["trial"] {
        Value::Null | Value::Bool(false) => false,
        Value::Number(n) => n.as_f64().is_some_and(|n| n != 0.0),
        Value::String(s) => !s.is_empty(),
        _ => true,
    };
    ensure!(!trial, "Không thể bồi dưỡng trong thử luyện.");
    let old = ch[kind.path]
        .get("nurture")
        .filter(|value| !value.is_null())
        .map_or(Some(0), Value::as_i64)
        .filter(|level| (0..=MAX_SAFE_INTEGER - n).contains(level))
        .context("Cấp bồi dưỡng không hợp lệ.")?;
    let price = (old..old + n).map(cost).sum();
    inventory_smith::pay_cost(ch, 0, &[(kind.item, price)])?;
    ch[kind.path]["nurture"] = json!(old + n);
    // Event progress counts material spent, not the number of level advances.
    liveops::record_progress(state, ch, kind.counter, price, now);
    Ok(())
}

pub(super) fn modifiers(ch: &Value) -> HashMap<String, f64> {
    let mut sum = HashMap::new();
    for kind in KINDS {
        let Some(level) = ch[kind.path]["nurture"]
            .as_i64()
            .filter(|level| (1..=MAX_SAFE_INTEGER).contains(level))
        else {
            continue;
        };
        let factor = scale(level);
        for (key, value) in kind.caps {
            *sum.entry((*key).into()).or_default() += value * factor;
        }
    }
    sum
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run(state: &AppState, ch: &mut Value, req: Value) -> Result<()> {
        let mut next = ch.clone();
        action(state, &mut next, &req, 1_795_835_600_000)?;
        *ch = next;
        Ok(())
    }

    fn character() -> Value {
        json!({
            "realm":6,"layer":1,"linhThach":0,
            "pets":{"list":[]},"sword":{"lv":1,"off":true},"ml":{"list":[]},
            "inventory":[
                {"id":"boiLinhDan","qty":1000},
                {"id":"onKiemThach","qty":1000},
                {"id":"boiLuanDan","qty":1000}
            ]
        })
    }

    fn owned(ch: &Value, id: &str) -> i64 {
        ch["inventory"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|item| item["id"] == id)
            .map(|item| item["qty"].as_i64().unwrap())
            .sum()
    }

    #[test]
    fn nurture_public_costs_batch_and_independent_levels() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        // Empty pets and unequipped swords/wheels still share nurture bonuses.
        for (name, kind) in ["pet", "sword", "ml"].into_iter().zip(KINDS) {
            run(
                &state,
                &mut ch,
                json!({"kind":name,"n":11,"cost":0,"level":900}),
            )
            .unwrap();
            assert_eq!(ch[kind.path]["nurture"], 11);
            assert_eq!(owned(&ch, kind.item), 945); // Stage 2 still rounds to 5.
        }
        run(&state, &mut ch, json!({"kind":"pet"})).unwrap();
        assert_eq!(ch["pets"]["nurture"], 12);
        assert_eq!(owned(&ch, "boiLinhDan"), 940);
        assert_eq!(ch["sword"]["nurture"], 11);
        assert_eq!(ch["ml"]["nurture"], 11);
        ch["pets"]["nurture"] = json!(199);
        run(&state, &mut ch, json!({"kind":"pet","n":3})).unwrap();
        assert_eq!(ch["pets"]["nurture"], 202);
        assert_eq!(owned(&ch, "boiLinhDan"), 872); // 22 + 23 + 23.
        assert_eq!(cost(200), 23);
        assert_eq!(cost(100_000), 23);
    }

    #[test]
    fn nurture_rejects_bad_inputs_and_insufficient_or_locked_materials_atomically() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        for req in [
            json!({}),
            json!({"kind":"pets"}),
            json!({"kind":"unknown"}),
            json!({"kind":"pet","n":0}),
            json!({"kind":"pet","n":-1}),
            json!({"kind":"pet","n":1001}),
            json!({"kind":"pet","n":1.5}),
            json!({"kind":"pet","n":"2"}),
            json!({"kind":"pet","n":null}),
        ] {
            let before = ch.clone();
            assert!(run(&state, &mut ch, req).is_err());
            assert_eq!(ch, before);
        }
        for malformed in [json!(-1), json!(1.5), json!("2"), json!(MAX_SAFE_INTEGER)] {
            ch["pets"]["nurture"] = malformed;
            let before = ch.clone();
            assert!(run(&state, &mut ch, json!({"kind":"pet"})).is_err());
            assert_eq!(ch, before);
        }
        ch["pets"]["nurture"] = json!(0);
        ch["inventory"][0]["qty"] = json!(4);
        let before = ch.clone();
        assert!(run(&state, &mut ch, json!({"kind":"pet"})).is_err());
        assert_eq!(ch, before);
        ch["inventory"][0]["qty"] = json!(1000);
        ch["inventory"][0]["locked"] = json!(true);
        let before = ch.clone();
        assert!(run(&state, &mut ch, json!({"kind":"pet"})).is_err());
        assert_eq!(ch, before);
    }

    #[test]
    fn nurture_checks_unlock_and_trial_without_requiring_a_deployed_companion() {
        let state = crate::state::test_support::state();
        for (name, kind) in ["pet", "sword", "ml"].into_iter().zip(KINDS) {
            let mut ch = character();
            let level = kind.unlock - 1;
            ch["realm"] = json!(level / 9);
            ch["layer"] = json!(level % 9 + 1);
            let before = ch.clone();
            assert!(run(&state, &mut ch, json!({"kind":name})).is_err());
            assert_eq!(ch, before);
            ch["realm"] = json!(kind.unlock / 9);
            ch["layer"] = json!(kind.unlock % 9 + 1);
            run(&state, &mut ch, json!({"kind":name})).unwrap();
            for trial in [json!({}), json!(true), json!("trial")] {
                ch["trial"] = trial;
                let before = ch.clone();
                assert!(run(&state, &mut ch, json!({"kind":name})).is_err());
                assert_eq!(ch, before);
            }
            ch["trial"] = Value::Null;
            ch[kind.path] = Value::Null;
            let before = ch.clone();
            assert!(run(&state, &mut ch, json!({"kind":name})).is_err());
            assert_eq!(ch, before);
        }
    }

    #[test]
    fn nurture_modifiers_match_public_decay_tail_and_authoritative_stats() {
        assert_eq!(scale(0), 0.0);
        assert!((scale(1) - 0.005).abs() < 1e-12);
        assert!((scale(10) - 0.05).abs() < 1e-12);
        assert!((scale(200) - (1.0 - 0.95_f64.powi(20))).abs() < 1e-12);
        assert!((scale(210) - scale(200) - 0.95_f64.powi(12) * 0.05).abs() < 1e-12);
        let state = crate::state::test_support::state();
        let mut ch = character();
        state.recalculate_character_stats(&mut ch);
        let before = ch["stats"].clone();
        for path in ["pets", "sword", "ml"] {
            ch[path]["nurture"] = json!(10);
        }
        let mods = modifiers(&ch);
        for (key, expected) in [
            ("maxHpPct", 0.011),
            ("defPct", 0.006),
            ("resPct", 0.006),
            ("dmgPct", 0.0055),
            ("critDmg", 0.005),
            ("patkPct", 0.003),
            ("matkPct", 0.003),
        ] {
            assert!((mods[key] - expected).abs() < 1e-12, "{key}");
        }
        state.recalculate_character_stats(&mut ch);
        assert!(ch["stats"]["maxHp"].as_i64().unwrap() > before["maxHp"].as_i64().unwrap());
        assert!(ch["stats"]["patk"].as_i64().unwrap() > before["patk"].as_i64().unwrap());
        assert!(ch["stats"]["matk"].as_i64().unwrap() > before["matk"].as_i64().unwrap());
    }

    #[test]
    fn nurture_liveops_counts_only_server_calculated_material_consumption() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
            {"id":"petNurture","kind":"rank","count":"boiLinh","weekly":[0,1,2,3,4,5,6]},
            {"id":"swordNurture","kind":"rank","count":"onKiem","weekly":[0,1,2,3,4,5,6]},
            {"id":"wheelNurture","kind":"rank","count":"boiLuan","weekly":[0,1,2,3,4,5,6]}
        ]);
        let mut ch = character();
        for (name, id) in [
            ("pet", "petNurture"),
            ("sword", "swordNurture"),
            ("ml", "wheelNurture"),
        ] {
            run(
                &state,
                &mut ch,
                json!({"kind":name,"n":11,"spent":1_000_000}),
            )
            .unwrap();
            assert_eq!(ch["welfare"]["ev"][id]["n"], 55);
            let before = ch.clone();
            assert!(run(&state, &mut ch, json!({"kind":name,"n":1000})).is_err());
            assert_eq!(ch, before);
        }
    }

    #[tokio::test]
    async fn nurture_handler_persists_costs_stats_and_events_and_rolls_back_failed_save() {
        let mut state = crate::state::test_support::state();
        Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([
            {"id":"petNurture","kind":"rank","count":"boiLinh","weekly":[0,1,2,3,4,5,6]}
        ]);
        let mut ch = state
            .build_new_character(1, "Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(1);
        ch["layer"] = json!(1);
        ch["pets"] = json!({"list":[],"nurture":0});
        ch["inventory"] = json!([{"id":"boiLinhDan","qty":1000}]);
        state.recalculate_character_stats(&mut ch);
        state.db.write().await.characters.insert(1, ch);
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        let path = state.data_dir.join("runtime_db.json");
        let room = state.get_or_create_room("vanKhe", 1).await;
        let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
        room.write().await.players.insert(
            "test".into(),
            crate::state::test_support::player(1, tx.clone()),
        );
        let original = state.db.read().await.characters[&1].clone();
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        std::fs::create_dir(&blocked).unwrap();
        assert!(
            super::super::handle_cultivation_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "nurture",
                &json!({"kind":"pet","n":10}),
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], original);
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "toast");
        assert!(rx.try_recv().is_err());
        std::fs::remove_dir(blocked).unwrap();

        assert!(
            super::super::handle_cultivation_message(
                &state,
                &room,
                "test",
                1,
                &tx,
                "nurture",
                &json!({"kind":"pet","n":10}),
            )
            .await
        );
        let committed = state.db.read().await.characters[&1].clone();
        assert_eq!(committed["pets"]["nurture"], 10);
        assert_eq!(owned(&committed, "boiLinhDan"), 950);
        assert_eq!(committed["welfare"]["ev"]["petNurture"]["n"], 50);
        assert!(
            committed["stats"]["maxHp"].as_i64().unwrap()
                > original["stats"]["maxHp"].as_i64().unwrap()
        );
        let saved: crate::state::PersistentDb =
            serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
        assert_eq!(saved.characters[&1], committed);
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "me");
        assert_eq!(packet["data"], committed);
        assert!(rx.try_recv().is_err());

        for action in ["breakthrough", "tribulation", "dead"] {
            let mut guard = room.write().await;
            let player = guard.players.get_mut("test").unwrap();
            player.action = action.into();
            player.dead_at = i64::from(action == "dead");
            drop(guard);
            assert!(
                super::super::handle_cultivation_message(
                    &state,
                    &room,
                    "test",
                    1,
                    &tx,
                    "nurture",
                    &json!({"kind":"pet"}),
                )
                .await
            );
            assert_eq!(state.db.read().await.characters[&1], committed);
            let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
            assert_eq!(packet["type"], "toast");
            assert!(rx.try_recv().is_err());
        }
    }

    use std::sync::Arc;
}
