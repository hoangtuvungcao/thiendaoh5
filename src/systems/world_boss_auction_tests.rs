use super::*;
use crate::state::test_support;
use crate::systems::world_boss::Contributor;
use serde_json::{json, Value};

const DAY: i64 = 86_400_000;
const START: i64 = 3 * DAY;
const NOW: i64 = START + 10_000;
const AUCTION: &str = "guild:auction:v1";

fn fixture() -> PersistentDb {
    let mut db = PersistentDb::default();
    db.full_realm_opening = true;
    for (guild, people) in [("g-a", vec![1, 2, 4, 5]), ("g-b", vec![3, 6, 7, 8])] {
        db.guilds
            .push(json!({"id":guild,"name":guild,"members":people.iter()
            .map(|aid|json!({"aid":aid,"since":START-DAY})).collect::<Vec<_>>()}));
        for aid in people {
            db.characters.insert(
                aid,
                json!({"name":format!("Player{aid}"),
                "guild":guild,"sect":"thaiHu","realm":2,"layer":1,
                "inventory":[],"mail":[],"wallet":{"ngoc":0,"khoa":0}}),
            );
        }
    }
    db
}

fn contributor(damage: i64, first: i64, guild: Option<&str>) -> Contributor {
    Contributor {
        damage,
        level: 18,
        sect: "thaiHu".into(),
        first,
        guild: guild.map(str::to_owned),
    }
}

fn round(people: Vec<(u64, Contributor)>) -> Round {
    Round {
        map: "huyetTrach".into(),
        kind: "huyetNguyetMaTon".into(),
        start: START,
        end: START + 1_800_000,
        level: 18,
        hp: 0,
        max_hp: 10_000,
        contributors: people.into_iter().collect(),
        settled: false,
        finished: 0,
        outcome: String::new(),
        receipts: BTreeMap::new(),
    }
}

fn lots(db: &PersistentDb) -> Vec<Value> {
    db.liveops_state
        .get(AUCTION)
        .and_then(|book| book["lots"].as_array())
        .cloned()
        .unwrap_or_default()
}

#[test]
fn snapshot_requires_real_matching_character_and_guild_membership() {
    let mut db = fixture();
    assert_eq!(snapshot_guild(&db, 1).as_deref(), Some("g-a"));
    assert_eq!(snapshot_guild(&db, 0), None);
    assert_eq!(snapshot_guild(&db, 99), None);
    db.characters.get_mut(&1).unwrap()["guild"] = json!("phantom");
    assert_eq!(snapshot_guild(&db, 1), None);
    db.characters.get_mut(&1).unwrap()["guild"] = json!("g-b");
    assert_eq!(snapshot_guild(&db, 1), None);
    db.characters.get_mut(&1).unwrap()["guild"] = json!("g-a");
    db.guilds[0]["members"] = json!([{"aid":"1","since":0}]);
    assert_eq!(snapshot_guild(&db, 1), None);
    db.guilds[0]["members"] = Value::Null;
    assert_eq!(snapshot_guild(&db, 1), None);
}

#[test]
fn sum_valid_snapshot_damage_and_award_only_actual_qualified_winner_contributors() {
    let state = test_support::state();
    let mut db = fixture();
    let battle = round(vec![
        (1, contributor(150, START + 2, Some("g-a"))),
        (2, contributor(100, START + 3, Some("g-a"))),
        (3, contributor(240, START + 1, Some("g-b"))),
        (4, contributor(50_000, START, Some("g-b"))), // Never a g-b member.
        (6, contributor(50_000, START, Some("g-a"))), // Changed/forged affiliation.
        (7, contributor(-1, START, Some("g-b"))),
        (8, contributor(50_000, START, None)), // Legacy/no first-hit affiliation.
        (99, contributor(50_000, START, Some("g-b"))), // Missing character.
    ]);
    settle(&state, &mut db, &battle, NOW).unwrap();
    let rows = lots(&db);
    assert_eq!(rows.len(), 1);
    let lot = &rows[0];
    assert_eq!(lot["guild"], "g-a");
    assert_eq!(lot["source"], "worldBoss");
    assert_eq!(lot["eligible"], json!([1, 2]));
    assert_eq!(lot["started_at"], START);
    assert_eq!(lot["ends_at"], NOW + 1_800_000);
    assert_eq!(lot["world"], true); // Existing helper owns the <5 fallback.
    assert!(state
        .items_catalog
        .contains_key(lot["item"].as_str().unwrap()));
    assert_eq!(
        db.liveops_state[AUCTION]["events"]
            .as_object()
            .unwrap()
            .len(),
        1
    );
}

#[test]
fn guild_ties_use_earliest_hit_then_guild_id_independent_of_account_order() {
    let state = test_support::state();
    for (a_first, b_first, expected) in [(START + 2, START + 1, "g-b"), (START, START, "g-a")] {
        let mut db = fixture();
        let battle = round(vec![
            (1, contributor(150, a_first, Some("g-a"))),
            (2, contributor(50, START + 3, Some("g-a"))),
            (3, contributor(200, b_first, Some("g-b"))),
        ]);
        settle(&state, &mut db, &battle, NOW).unwrap();
        assert_eq!(lots(&db)[0]["guild"], expected);
    }
}

#[test]
fn below_threshold_damage_counts_for_guild_but_not_auction_roster() {
    let state = test_support::state();
    let mut db = fixture();
    let mut battle = round(vec![
        (1, contributor(500, START + 2, Some("g-a"))),
        (2, contributor(200, START + 3, Some("g-a"))),
        (3, contributor(650, START + 1, Some("g-b"))),
        (4, contributor(0, START, Some("g-a"))),
    ]);
    battle.max_hp = 100_000; // Same-level qualification is 400 damage.
    settle(&state, &mut db, &battle, NOW).unwrap();
    assert_eq!(lots(&db)[0]["guild"], "g-a");
    assert_eq!(lots(&db)[0]["eligible"], json!([1]));
}

#[test]
fn stale_membership_is_never_reattributed_and_phantom_guild_cannot_win() {
    let state = test_support::state();
    let mut db = fixture();
    let battle = round(vec![
        (1, contributor(50_000, START, Some("g-a"))),
        (2, contributor(50_000, START, Some("g-a"))),
        (3, contributor(100, START + 3, Some("g-b"))),
        (4, contributor(50_000, START, Some("phantom"))),
    ]);
    db.characters.get_mut(&1).unwrap()["guild"] = json!("g-b");
    db.guilds[0]["members"]
        .as_array_mut()
        .unwrap()
        .retain(|m| m["aid"] != 2);
    settle(&state, &mut db, &battle, NOW).unwrap();
    assert_eq!(lots(&db)[0]["guild"], "g-b");
    assert_eq!(lots(&db)[0]["eligible"], json!([3]));
}

#[test]
fn existing_helper_enforces_twenty_four_hours_before_round_start() {
    let state = test_support::state();
    let mut db = fixture();
    db.guilds[0]["members"][1]["since"] = json!(START - DAY + 1);
    let battle = round(vec![
        (1, contributor(100, START, Some("g-a"))),
        (2, contributor(100, START, Some("g-a"))),
    ]);
    settle(&state, &mut db, &battle, NOW).unwrap();
    assert_eq!(lots(&db)[0]["eligible"], json!([1]));
    assert_eq!(lots(&db)[0]["started_at"], START);
}

#[test]
fn winner_without_aged_qualified_roster_does_not_award_runner_up() {
    let state = test_support::state();
    let mut db = fixture();
    db.guilds[0]["members"][0]["since"] = json!(START - DAY + 1);
    let battle = round(vec![
        (1, contributor(200, START, Some("g-a"))),
        (3, contributor(100, START, Some("g-b"))),
    ]);
    settle(&state, &mut db, &battle, NOW).unwrap();
    assert!(lots(&db).is_empty());
    let events = db.liveops_state[AUCTION]["events"].as_object().unwrap();
    assert_eq!(events.len(), 1);
    assert_eq!(events.values().next().unwrap(), &json!([]));
}

#[test]
fn serialized_replay_preserves_one_lot_and_permanent_event_receipt() {
    let state = test_support::state();
    let mut db = fixture();
    let battle = round(vec![(1, contributor(100, START, Some("g-a")))]);
    settle(&state, &mut db, &battle, NOW).unwrap();
    let saved = db.liveops_state[AUCTION].clone();
    let mut restored: PersistentDb =
        serde_json::from_value(serde_json::to_value(&db).unwrap()).unwrap();
    let replay: Round = serde_json::from_value(serde_json::to_value(&battle).unwrap()).unwrap();
    settle(&state, &mut restored, &replay, NOW + 500).unwrap();
    assert_eq!(restored.liveops_state[AUCTION], saved);
    assert_eq!(lots(&restored).len(), 1);
    let event = serde_json::to_string(&(
        "worldBoss",
        format!("{}:{}:{}", battle.map, battle.kind, START),
        "g-a",
    ))
    .unwrap();
    assert_eq!(restored.liveops_state[AUCTION]["events"][event], json!([1]));
}

#[test]
fn absent_valid_guild_or_already_settled_round_mints_nothing() {
    let state = test_support::state();
    let mut db = fixture();
    let mut battle = round(vec![(1, contributor(100, START, None))]);
    settle(&state, &mut db, &battle, NOW).unwrap();
    assert!(!db.liveops_state.contains_key(AUCTION));
    battle.contributors.get_mut(&1).unwrap().guild = Some("g-a".into());
    battle.settled = true;
    settle(&state, &mut db, &battle, NOW).unwrap();
    assert!(!db.liveops_state.contains_key(AUCTION));
}

#[test]
fn invalid_finish_and_malformed_auction_ledger_fail_without_minting() {
    let state = test_support::state();
    let mut db = fixture();
    let mut battle = round(vec![(1, contributor(100, START, Some("g-a")))]);
    battle.hp = 1;
    assert!(settle(&state, &mut db, &battle, NOW).is_err());
    assert!(!db.liveops_state.contains_key(AUCTION));
    battle.hp = 0;
    assert!(settle(&state, &mut db, &battle, battle.end).is_err());
    db.liveops_state.insert(AUCTION.into(), json!({"bad":true}));
    let before = db.clone();
    assert!(settle(&state, &mut db, &battle, NOW).is_err());
    assert_eq!(db, before);
}
