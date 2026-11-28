//! Server-owned festival minigames, matching liveContent.js tt/At/Bt.
use super::*;

const KINDS: [&str; 3] = ["fish", "memory", "runner"];

/// The public `_n` generator uses JavaScript's 32-bit wrapping operations.
struct Mulberry32(u32);
impl Mulberry32 {
    fn next_u32(&mut self) -> u32 {
        self.0 = self.0.wrapping_add(1_831_565_813);
        let mut n = (self.0 ^ (self.0 >> 15)).wrapping_mul(self.0 | 1);
        n = n.wrapping_add((n ^ (n >> 7)).wrapping_mul(n | 61)) ^ n;
        n ^ (n >> 14)
    }
    fn next(&mut self) -> f64 {
        self.next_u32() as f64 / 4_294_967_296.
    }
}

fn cue_rng(session: &Value) -> Mulberry32 {
    Mulberry32(
        (num(&session["seed"]) as u32)
            ^ (num(&session["seq"]) as u32)
                .wrapping_add(1)
                .wrapping_mul(2_654_435_761),
    )
}

/// Only opened/matched memory faces and the next public prompt are disclosed.
pub(super) fn view(account: &Value) -> Value {
    let session = &account["session"];
    if !session.is_object() {
        return Value::Null;
    }
    let mut out = json!({});
    for key in [
        "id", "event", "round", "kind", "started", "ends", "seq", "score", "steps", "lane",
        "strikes",
    ] {
        out[key] = session[key].clone();
    }
    let includes = |key: &str, index: usize| {
        session[key]
            .as_array()
            .is_some_and(|values| values.contains(&json!(index)))
    };
    let cards: Vec<Value> = if session["kind"] == "memory" {
        session["cells"]
            .as_array()
            .into_iter()
            .flatten()
            .enumerate()
            .map(|(index, face)| {
                let matched = includes("matched", index);
                let mut card = json!({"i":index,"matched":matched});
                if matched || includes("opened", index) {
                    card["face"] = face.clone();
                }
                card
            })
            .collect()
    } else {
        Vec::new()
    };
    out["cards"] = json!(cards);
    let mut random = cue_rng(session);
    if session["kind"] == "runner" {
        out["obstacle"] = json!((random.next() * 3.).floor() as i64);
        out["pearl"] = json!((random.next() * 3.).floor() as i64);
    } else if session["kind"] == "fish" {
        out["beat"] = json!(i64::from(random.next() >= 0.5));
    }
    out
}

fn scheduled_kind(round: &Value, now: i64) -> Option<&'static str> {
    let slot = num(&round["event"]["slot"]);
    let index = if slot < 4 {
        slot - 1
    } else {
        // Preserve JS remainder semantics for custom fourth-slot schedules.
        (day(now).get(8..10)?.parse::<i64>().ok()? - 22) % 3
    };
    usize::try_from(index)
        .ok()
        .and_then(|index| KINDS.get(index).copied())
}

fn integer(value: &Value, min: i64, max: i64) -> Option<i64> {
    let n = value.as_i64().or_else(|| {
        value
            .as_f64()
            .filter(|n| n.is_finite() && n.fract() == 0. && n.abs() <= SAFE as f64)
            .map(|n| n as i64)
    })?;
    (n >= min && n <= max).then_some(n)
}

fn config<'a>(round: &'a Value, kind: &str) -> anyhow::Result<&'a Value> {
    ensure!(KINDS.contains(&kind), "session");
    round["minigames"][kind]
        .as_object()
        .map(|_| &round["minigames"][kind])
        .ok_or_else(|| anyhow!("invalid"))
}

fn roll(random: &mut impl FnMut() -> f64) -> anyhow::Result<f64> {
    let n = random();
    ensure!(n.is_finite() && (0. ..1.).contains(&n), "invalid");
    Ok(n)
}

fn indices(session: &Value, key: &str, max_len: usize) -> anyhow::Result<Vec<Value>> {
    let values = session[key]
        .as_array()
        .filter(|values| values.len() <= max_len)
        .ok_or_else(|| anyhow!("session"))?;
    ensure!(
        values.iter().all(|n| integer(n, 0, 11).is_some()),
        "session"
    );
    Ok(values.clone())
}

fn goals(session: &Value, rules: &Value) -> Vec<Value> {
    let steps = num(&session["steps"]);
    let min_actions = num(&rules["minActions"]);
    let actions = json!({"key":"actions","have":steps,"need":min_actions,"ok":steps>=min_actions});
    if session["kind"] == "memory" {
        let pairs = session["matched"].as_array().map_or(0, Vec::len) / 2;
        let mut out = vec![
            json!({"key":"pairs","have":pairs,"need":6,"ok":pairs>=6}),
            json!({"key":"flips","have":steps,"need":28,"ok":steps<=28,"max":true}),
        ];
        if min_actions > 12 {
            out.push(actions);
        }
        return out;
    }
    let seq = num(&session["seq"]);
    let score = num(&session["score"]);
    let rate = if seq == 0 {
        0.
    } else if session["kind"] == "fish" {
        score as f64 / seq as f64
    } else {
        (seq - num(&session["strikes"])) as f64 / seq as f64
    };
    let need = if session["kind"] == "fish" { 0.6 } else { 0.8 };
    vec![
        actions,
        json!({"key":"score","have":score,"need":10,"ok":score>=10}),
        json!({"key":"rate","have":(rate*100.+1e-9).floor() as i64,"need":(need*100_f64).round() as i64,"ok":rate>=need}),
    ]
}

pub(super) fn action(
    account: &mut Value,
    round: &Value,
    data: &Value,
    now: i64,
    random: &mut impl FnMut() -> f64,
) -> anyhow::Result<Option<Value>> {
    let action = data["action"].as_str().unwrap_or_default();
    if !["miniStart", "miniInput", "miniFinish", "miniQuit"].contains(&action) {
        return Ok(None);
    }
    ensure!(account.is_object(), "invalid");
    if action == "miniQuit" {
        if !account["session"].is_null()
            && (data.get("session").is_none() || account["session"]["id"] == data["session"])
        {
            account.as_object_mut().unwrap().remove("session");
        }
        return Ok(Some(json!({})));
    }
    if action == "miniStart" {
        ensure!(
            ["exchange", "bounty", "craft", "journey"]
                .iter()
                .any(|kind| round["event"]["kind"] == *kind),
            "invalid"
        );
        ensure!(
            account["session"].is_null() || num(&account["session"]["ends"]) < now,
            "session"
        );
        let kind = data["choice"].as_str().ok_or_else(|| anyhow!("invalid"))?;
        ensure!(scheduled_kind(round, now) == Some(kind), "invalid");
        let rules = config(round, kind)?;
        let duration = integer(&rules["seconds"], 1, SAFE / 1_000)
            .and_then(|seconds| seconds.checked_mul(1_000))
            .ok_or_else(|| anyhow!("invalid"))?;
        let ends = now.checked_add(duration).ok_or_else(|| anyhow!("closed"))?;
        ensure!(
            ends.checked_add(5_000)
                .is_some_and(|deadline| deadline <= num(&round["to"])),
            "closed"
        );
        let id = data["request"].as_str().ok_or_else(|| anyhow!("invalid"))?;
        // Public Bt shuffles all twelve cells for every kind before drawing seed.
        let mut cells: Vec<i64> = (0..12).map(|index| index % 6).collect();
        for index in (1..cells.len()).rev() {
            let other = (roll(random)? * (index + 1) as f64).floor() as usize;
            cells.swap(index, other);
        }
        let seed = (roll(random)? * 2_147_483_647.).floor() as i64;
        account["session"] = json!({
            "id":id,"event":round["event"]["id"],"round":round["key"],"kind":kind,
            "started":now,"ends":ends,"seq":0,"lastAt":now,"steps":0,"score":0,
            "free":num(&account["day"]["miniRuns"])<num(&round["rules"]["miniRuns"]),
            "seed":seed,"lane":1,"strikes":0,"cells":cells,"opened":[],"matched":[],"trace":[]
        });
        return Ok(Some(json!({})));
    }

    let mut session = account["session"].clone();
    ensure!(
        session.is_object() && session["id"] == data["session"] && session["round"] == round["key"],
        "session"
    );
    let kind = session["kind"]
        .as_str()
        .ok_or_else(|| anyhow!("session"))?
        .to_owned();
    let rules = config(round, &kind)?;
    if action == "miniInput" {
        let seq = integer(&data["seq"], 1, 1_000).ok_or_else(|| anyhow!("session"))?;
        ensure!(
            seq == num(&session["seq"]) + 1 && now <= num(&session["ends"]),
            "session"
        );
        let interval = if kind == "memory" { 250 } else { 750 };
        ensure!(
            now.checked_sub(num(&session["lastAt"]))
                .is_some_and(|elapsed| elapsed >= interval),
            "early"
        );
        let value = integer(
            &data["value"],
            0,
            if kind == "memory" {
                11
            } else if kind == "fish" {
                1
            } else {
                2
            },
        )
        .ok_or_else(|| anyhow!("invalid"))?;
        if kind == "memory" {
            let cells = session["cells"]
                .as_array()
                .filter(|cells| cells.len() == 12)
                .ok_or_else(|| anyhow!("session"))?
                .clone();
            let mut opened = indices(&session, "opened", 2)?;
            let mut matched = indices(&session, "matched", 12)?;
            ensure!(
                !opened.contains(&json!(value)) && !matched.contains(&json!(value)),
                "invalid"
            );
            if opened.len() == 2 {
                opened.clear();
            }
            opened.push(json!(value));
            add(&mut session["steps"], 1)?;
            if opened.len() == 2
                && cells[integer(&opened[0], 0, 11).unwrap() as usize]
                    == cells[integer(&opened[1], 0, 11).unwrap() as usize]
            {
                matched.extend(opened.drain(..));
                add(&mut session["score"], 10)?;
            }
            session["opened"] = json!(opened);
            session["matched"] = json!(matched);
        } else {
            let prompt = view(account);
            if session["lane"] != value {
                add(&mut session["steps"], 1)?;
                let trace = session["trace"]
                    .as_array_mut()
                    .ok_or_else(|| anyhow!("session"))?;
                trace.push(json!(value));
            }
            session["lane"] = json!(value);
            if kind == "fish" {
                let key = if prompt["beat"] == value {
                    "score"
                } else {
                    "strikes"
                };
                add(&mut session[key], 1)?;
            } else if prompt["obstacle"] == value {
                add(&mut session["strikes"], 1)?;
            } else if prompt["pearl"] == value {
                add(&mut session["score"], 2)?;
            }
        }
        session["seq"] = json!(seq);
        session["lastAt"] = json!(now);
        account["session"] = session;
        return Ok(Some(json!({})));
    }

    let matched = session["matched"].as_array().map_or(0, Vec::len);
    ensure!(
        (kind == "memory" && matched == 12) || now >= num(&session["ends"]),
        "early"
    );
    let goals = goals(&session, rules);
    let won = goals.iter().all(|goal| goal["ok"] == true);
    let free = session["free"].as_bool().unwrap_or(false);
    let runs = num(&account["day"]["miniRuns"]);
    let eligible = won && free && runs < num(&round["rules"]["miniRuns"]);
    let award = if eligible {
        rules["rewardPoints"]
            .as_array()
            .and_then(|points| points.get(runs as usize))
            .map(num)
            .unwrap_or(0)
    } else {
        0
    };
    let result = json!({"score":num(&session["score"]),"practice":!free,"won":won,"goals":goals,"award":award,"awardEligible":eligible});
    account.as_object_mut().unwrap().remove("session");
    Ok(Some(result))
}

#[cfg(test)]
mod tests {
    use super::*;

    const NOW: i64 = 1_800_000_000_000;
    fn round(kind: &str) -> Value {
        json!({"key":"test:round","event":{"id":"testFestival","kind":"exchange","slot":KINDS.iter().position(|candidate|*candidate==kind).unwrap()+1},"to":NOW+1_000_000,"rules":{"miniRuns":3},"minigames":public()["festival"]["minigames"]})
    }
    fn start(kind: &str) -> (Value, Value) {
        let mut account = json!({"day":{"miniRuns":0}});
        let round = round(kind);
        action(
            &mut account,
            &round,
            &json!({"action":"miniStart","choice":kind,"request":"request-0001"}),
            NOW,
            &mut || 0.25,
        )
        .unwrap();
        (account, round)
    }
    fn input(
        account: &mut Value,
        round: &Value,
        value: Value,
        now: i64,
    ) -> anyhow::Result<Option<Value>> {
        let data = json!({"action":"miniInput","session":account["session"]["id"],"seq":num(&account["session"]["seq"])+1,"value":value});
        action(account, round, &data, now, &mut || {
            panic!("inputs must use the seeded prompt")
        })
    }
    fn finish(account: &mut Value, round: &Value, now: i64) -> anyhow::Result<Value> {
        let data = json!({"action":"miniFinish","session":account["session"]["id"]});
        Ok(action(account, round, &data, now, &mut || {
            panic!("finish must not roll")
        })?
        .unwrap())
    }
    fn winning_fish() -> (Value, Value) {
        let (mut account, round) = start("fish");
        account["session"]["seq"] = json!(20);
        account["session"]["steps"] = json!(12);
        account["session"]["score"] = json!(12);
        account["session"]["strikes"] = json!(8);
        (account, round)
    }

    #[test]
    fn mulberry_matches_public_javascript_vectors_and_next_prompts() {
        for (seed, expected) in [
            (0, [1_144_304_738, 1_416_247, 958_946_056, 627_933_444]),
            (1, [2_693_262_067, 11_749_833, 2_265_367_787, 4_213_581_821]),
            (
                123_456_789,
                [1_107_202_814, 4_169_434_471, 3_372_958_138, 885_470_128],
            ),
            (
                u32::MAX,
                [3_850_105_811, 813_802_916, 3_073_704_848, 4_054_706_436],
            ),
        ] {
            let mut random = Mulberry32(seed);
            assert_eq!(
                (0..4).map(|_| random.next_u32()).collect::<Vec<_>>(),
                expected
            );
        }
        let (mut account, _) = start("runner");
        account["session"]["seed"] = json!(0);
        for (seq, (obstacle, pearl, beat)) in [(1, 1, 1), (2, 1, 1), (0, 1, 0), (2, 2, 1)]
            .into_iter()
            .enumerate()
        {
            account["session"]["seq"] = json!(seq);
            account["session"]["kind"] = json!("runner");
            assert_eq!(view(&account)["obstacle"], obstacle);
            assert_eq!(view(&account)["pearl"], pearl);
            account["session"]["kind"] = json!("fish");
            assert_eq!(view(&account)["beat"], beat);
        }
    }

    #[test]
    fn view_redacts_seed_deck_trace_and_unopened_faces() {
        assert!(view(&json!({})).is_null());
        let (mut account, _) = start("memory");
        account["session"]["opened"] = json!([1]);
        account["session"]["matched"] = json!([2, 3]);
        let public = view(&account);
        for key in [
            "seed", "cells", "trace", "free", "lastAt", "opened", "matched",
        ] {
            assert!(public.get(key).is_none(), "{key}");
        }
        for index in 0..12 {
            assert_eq!(public["cards"][index]["matched"], index == 2 || index == 3);
            assert_eq!(
                public["cards"][index].get("face").is_some(),
                [1, 2, 3].contains(&index)
            );
        }
        assert_eq!(public["cards"][1]["face"], account["session"]["cells"][1]);
        assert!(public.get("obstacle").is_none() && public.get("beat").is_none());
    }

    #[test]
    fn start_enforces_kind_closing_margin_active_session_and_rng_order() {
        let mut account = json!({"day":{"miniRuns":0}});
        let mut round = round("fish");
        let data = json!({"action":"miniStart","choice":"fish","request":"request-0001"});
        round["to"] = json!(NOW + 94_999);
        assert_eq!(
            action(&mut account, &round, &data, NOW, &mut || panic!())
                .unwrap_err()
                .to_string(),
            "closed"
        );
        round["to"] = json!(NOW + 95_000);
        let mut draws = 0;
        action(&mut account, &round, &data, NOW, &mut || {
            draws += 1;
            0.25
        })
        .unwrap();
        assert_eq!(draws, 12);
        assert_eq!(account["session"]["seed"], 536_870_911);
        assert_eq!(account["session"]["ends"], NOW + 90_000);
        assert_eq!(
            action(&mut account, &round, &data, NOW + 90_000, &mut || panic!())
                .unwrap_err()
                .to_string(),
            "session"
        );
        round["to"] = json!(NOW + 1_000_000);
        action(&mut account, &round, &data, NOW + 90_001, &mut || 0.).unwrap();
        assert_eq!(account["session"]["started"], NOW + 90_001);
        let mut empty = json!({"day":{"miniRuns":3}});
        assert_eq!(
            action(
                &mut empty,
                &round,
                &json!({"action":"miniStart","choice":"runner","request":"request-0001"}),
                NOW,
                &mut || panic!()
            )
            .unwrap_err()
            .to_string(),
            "invalid"
        );
        action(&mut empty, &round, &data, NOW, &mut || 0.).unwrap();
        assert_eq!(empty["session"]["free"], false);
        let mut cells = empty["session"]["cells"]
            .as_array()
            .unwrap()
            .iter()
            .map(|n| num(n))
            .collect::<Vec<_>>();
        cells.sort();
        assert_eq!(cells, vec![0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
    }

    #[test]
    fn input_rejects_replays_wrong_session_too_early_late_and_bad_values_atomically() {
        let (mut account, round) = start("fish");
        let original = account.clone();
        assert_eq!(
            input(&mut account, &round, json!(0), NOW + 749)
                .unwrap_err()
                .to_string(),
            "early"
        );
        assert_eq!(account, original);
        assert_eq!(
            input(&mut account, &round, json!(1.5), NOW + 750)
                .unwrap_err()
                .to_string(),
            "invalid"
        );
        assert_eq!(account, original);
        let data = json!({"action":"miniInput","session":"wrong-session","seq":1,"value":0});
        assert_eq!(
            action(&mut account, &round, &data, NOW + 750, &mut || panic!())
                .unwrap_err()
                .to_string(),
            "session"
        );
        assert_eq!(account, original);
        let beat = view(&account)["beat"].clone();
        input(&mut account, &round, beat, NOW + 750).unwrap();
        assert_eq!(account["session"]["score"], 1);
        assert_eq!(account["session"]["seq"], 1);
        let after = account.clone();
        let replay =
            json!({"action":"miniInput","session":account["session"]["id"],"seq":1,"value":0});
        assert_eq!(
            action(&mut account, &round, &replay, NOW + 1_500, &mut || panic!())
                .unwrap_err()
                .to_string(),
            "session"
        );
        assert_eq!(account, after);
        assert_eq!(
            input(&mut account, &round, json!(0), NOW + 90_001)
                .unwrap_err()
                .to_string(),
            "session"
        );
        assert_eq!(account, after);
        let mut other = round.clone();
        other["key"] = json!("other-round");
        assert_eq!(
            input(&mut account, &other, json!(0), NOW + 1_500)
                .unwrap_err()
                .to_string(),
            "session"
        );
        assert_eq!(account, after);
    }

    #[test]
    fn memory_mismatch_clearing_matches_and_quarter_second_gate_follow_source() {
        let (mut account, round) = start("memory");
        account["session"]["cells"] = json!([0, 1, 0, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
        input(&mut account, &round, json!(0), NOW + 250).unwrap();
        assert_eq!(
            input(&mut account, &round, json!(1), NOW + 499)
                .unwrap_err()
                .to_string(),
            "early"
        );
        input(&mut account, &round, json!(1), NOW + 500).unwrap();
        assert_eq!(account["session"]["opened"], json!([0, 1]));
        let previous = account.clone();
        assert_eq!(
            input(&mut account, &round, json!(0), NOW + 750)
                .unwrap_err()
                .to_string(),
            "invalid"
        );
        assert_eq!(account, previous);
        input(&mut account, &round, json!(2), NOW + 750).unwrap();
        assert_eq!(account["session"]["opened"], json!([2]));
        input(&mut account, &round, json!(0), NOW + 1_000).unwrap();
        assert_eq!(account["session"]["matched"], json!([2, 0]));
        assert_eq!(account["session"]["opened"], json!([]));
        assert_eq!(account["session"]["score"], 10);
        assert_eq!(account["session"]["steps"], 4);
        assert_eq!(
            input(&mut account, &round, json!(2), NOW + 1_250)
                .unwrap_err()
                .to_string(),
            "invalid"
        );
    }

    #[test]
    fn runner_scores_server_prompts_with_obstacle_priority_and_real_lane_changes() {
        let (mut account, round) = start("runner");
        account["session"]["seed"] = json!(0);
        input(&mut account, &round, json!(1), NOW + 750).unwrap();
        assert_eq!(account["session"]["strikes"], 1);
        assert_eq!(account["session"]["score"], 0);
        input(&mut account, &round, json!(1), NOW + 1_500).unwrap();
        assert_eq!(account["session"]["score"], 2);
        assert_eq!(account["session"]["steps"], 0);
        input(&mut account, &round, json!(0), NOW + 2_250).unwrap();
        assert_eq!(account["session"]["strikes"], 2);
        assert_eq!(account["session"]["steps"], 1);
        assert_eq!(account["session"]["trace"], json!([0]));
    }

    #[test]
    fn finish_uses_exact_end_goals_free_snapshot_current_cap_and_zero_award_eligibility() {
        let (mut account, round) = winning_fish();
        let previous = account.clone();
        assert_eq!(
            finish(&mut account, &round, NOW + 89_999)
                .unwrap_err()
                .to_string(),
            "early"
        );
        assert_eq!(account, previous);
        let result = finish(&mut account, &round, NOW + 90_000).unwrap();
        assert_eq!(result["won"], true);
        assert_eq!(result["practice"], false);
        assert_eq!(result["award"], 15);
        assert_eq!(result["awardEligible"], true);
        assert_eq!(
            result["goals"][2],
            json!({"key":"rate","have":60,"need":60,"ok":true})
        );
        assert!(account.get("session").is_none());
        assert_eq!(account["day"]["miniRuns"], 0);
        assert!(finish(&mut account, &round, NOW + 90_000).is_err());
        for (runs, free, steps, eligible, practice) in [
            (3, true, 12, false, false),
            (0, false, 12, false, true),
            (0, true, 11, false, false),
        ] {
            let (mut account, round) = winning_fish();
            account["day"]["miniRuns"] = json!(runs);
            account["session"]["free"] = json!(free);
            account["session"]["steps"] = json!(steps);
            let result = finish(&mut account, &round, NOW + 90_000).unwrap();
            assert_eq!(result["awardEligible"], eligible);
            assert_eq!(result["award"], 0);
            assert_eq!(result["practice"], practice);
        }
        let (mut account, mut round) = winning_fish();
        account["day"]["miniRuns"] = json!(2);
        round["minigames"]["fish"]["rewardPoints"] = json!([15, 15, 0]);
        let result = finish(&mut account, &round, NOW + 90_000).unwrap();
        assert_eq!(result["awardEligible"], true);
        assert_eq!(result["award"], 0);
    }

    #[test]
    fn memory_can_finish_early_only_with_all_pairs_and_checks_flip_limit() {
        let (mut account, round) = start("memory");
        assert_eq!(
            finish(&mut account, &round, NOW + 10_000)
                .unwrap_err()
                .to_string(),
            "early"
        );
        account["session"]["matched"] = json!((0..12).collect::<Vec<_>>());
        account["session"]["steps"] = json!(12);
        account["session"]["score"] = json!(60);
        let ready = account.clone();
        let result = finish(&mut account, &round, NOW + 10_000).unwrap();
        assert_eq!(result["won"], true);
        assert_eq!(result["goals"].as_array().unwrap().len(), 2);
        let mut account = ready.clone();
        account["session"]["steps"] = json!(29);
        assert_eq!(
            finish(&mut account, &round, NOW + 10_000).unwrap()["won"],
            false
        );
        let mut account = ready;
        let mut strict = round;
        strict["minigames"]["memory"]["minActions"] = json!(13);
        let result = finish(&mut account, &strict, NOW + 10_000).unwrap();
        assert_eq!(result["won"], false);
        assert_eq!(result["goals"][2]["key"], "actions");
    }

    #[test]
    fn fourth_slot_uses_vietnam_day_rotation_and_quit_is_id_scoped() {
        let mut round = round("fish");
        round["event"]["slot"] = json!(4);
        for (date, kind) in [(22, "fish"), (23, "memory"), (24, "runner"), (25, "fish")] {
            let now = Utc
                .with_ymd_and_hms(2026, 11, date, 0, 0, 0)
                .single()
                .unwrap()
                .timestamp_millis()
                - VN;
            assert_eq!(scheduled_kind(&round, now), Some(kind));
        }
        let (mut account, round) = start("fish");
        let previous = account.clone();
        action(
            &mut account,
            &round,
            &json!({"action":"miniQuit","session":"other-session"}),
            NOW,
            &mut || panic!(),
        )
        .unwrap();
        assert_eq!(account, previous);
        action(
            &mut account,
            &round,
            &json!({"action":"miniQuit"}),
            NOW,
            &mut || panic!(),
        )
        .unwrap();
        assert!(account.get("session").is_none());
        let previous = account.clone();
        assert!(action(
            &mut account,
            &round,
            &json!({"action":"claim"}),
            NOW,
            &mut || panic!()
        )
        .unwrap()
        .is_none());
        assert_eq!(account, previous);
    }
}
