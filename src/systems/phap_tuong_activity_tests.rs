use super::*;
use crate::state::test_support;
use std::collections::HashMap;

fn instant() -> i64 {
    chrono::DateTime::parse_from_rfc3339("2026-11-29T15:00:00+07:00")
        .unwrap()
        .timestamp_millis()
}

fn fixture(
    map: &str,
    instance: &str,
    count: u64,
) -> (
    Arc<AppState>,
    PersistentDb,
    MapRoom,
    Vec<mpsc::UnboundedReceiver<String>>,
) {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    let mut room = MapRoom {
        room_id: format!("room_{map}_{instance}_1"),
        map_id: map.into(),
        line: 1,
        players: HashMap::new(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: vec![],
        arena: None,
    };
    let mut receivers = Vec::new();
    for aid in 1..=count {
        let mut ch = state.initial_char_template.clone();
        ch["accountId"] = json!(aid);
        ch["name"] = json!(format!("FormPlayer{aid}"));
        ch["sect"] = json!("thaiHu");
        ch["realm"] = json!(2);
        ch["layer"] = json!(7);
        ch["map"] = json!(map);
        ch["instance"] = json!(instance);
        ch["line"] = json!(1);
        ch["x"] = json!(32.5);
        ch["y"] = json!(33.);
        ch["hp"] = json!(1000);
        ch["mp"] = json!(100);
        ch["inventory"] = json!([]);
        ch["mail"] = json!([]);
        ch["breakthrough"] = Value::Null;
        ch["trial"] = Value::Null;
        ch["tribulation"] = Value::Null;
        ch["pk"] = json!({"mode":"party"});
        ch["stats"] = json!({"maxHp":1000,"maxMp":100,"patk":100,"matk":100,
            "range":6,"dmgTakenPct":0,"reflect":0});
        ch["svActivity"] = json!({"kind":"hoangLangSecret","id":instance,
            "map":map,"settled":false,"ends":instant()+600_000,"safeUntil":instant()});
        let (tx, rx) = mpsc::unbounded_channel();
        receivers.push(rx);
        let mut p = test_support::player(aid, tx);
        p.session_id = format!("form-session-{aid}");
        p.short_n = aid as u32;
        p.name = format!("FormPlayer{aid}");
        p.realm = 2;
        p.layer = 7;
        p.hp = 1000;
        p.max_hp = 1000;
        p.x = 40. + aid as f64;
        p.y = 28.;
        p.action = "idle".into();
        p.target_id = Some("form-session-2".into());
        state.active_sessions.insert(aid, p.session_id.clone());
        room.players.insert(p.session_id.clone(), p);
        db.characters.insert(aid, ch);
    }
    (state, db, room, receivers)
}

fn hit(
    state: &AppState,
    db: &mut PersistentDb,
    room: &mut MapRoom,
    source: u64,
    target: u64,
    power: f64,
    now: i64,
    pvp_enabled: bool,
) -> Vec<Value> {
    let source = room.players[&format!("form-session-{source}")].clone();
    let ch = db.characters[&source.account_id].clone();
    let mut events = Vec::new();
    strike_player(
        state,
        db,
        room,
        &source,
        &ch,
        form("thanhLong").unwrap(),
        &Talents::default(),
        &format!("form-session-{target}"),
        power,
        None,
        now,
        &mut events,
        pvp_enabled,
    )
    .unwrap();
    events
}

fn war_fixture(
    count: u64,
) -> (
    Arc<AppState>,
    PersistentDb,
    MapRoom,
    Vec<mpsc::UnboundedReceiver<String>>,
) {
    let (state, mut db, mut room, receivers) = fixture("lacPhong", "", count);
    for aid in 1..=count {
        super::super::war::transaction(
            &state,
            &mut db,
            aid,
            "warJoin",
            &json!({}),
            instant() - 60_000,
        )
        .unwrap();
    }
    let instance = db.characters[&1]["instance"].as_str().unwrap();
    room.map_id = "chienTruong".into();
    room.room_id = format!("room_chienTruong_{instance}_1");
    (state, db, room, receivers)
}

fn round(db: &PersistentDb) -> &Value {
    &db.liveops_state[&format!("war:v1:{}", instant())]
}

#[test]
fn secret_form_respects_full_forty_five_second_immunity_before_any_effects() {
    let (state, mut db, mut room, _receivers) = fixture("hoangLangBiKho", "wlh-form", 2);
    db.characters.get_mut(&2).unwrap()["svActivity"]["safeUntil"] = json!(instant() + 45_000);
    db.characters.get_mut(&2).unwrap()["stats"]["reflect"] = json!(1.0);
    let before = db.characters[&2].clone();

    let events = hit(
        &state,
        &mut db,
        &mut room,
        1,
        2,
        0.3,
        instant() + 44_999,
        true,
    );

    assert!(events.is_empty());
    assert_eq!(room.players["form-session-1"].hp, 1000);
    assert_eq!(room.players["form-session-2"].hp, 1000);
    assert!(room.players["form-session-2"].effects.is_empty());
    assert_eq!(db.characters[&2], before);

    hit(
        &state,
        &mut db,
        &mut room,
        1,
        2,
        0.3,
        instant() + 45_000,
        true,
    );
    assert_eq!(room.players["form-session-2"].hp, 970);
    assert!(room.players["form-session-2"]
        .effects
        .contains_key("poison"));
}

#[test]
fn secret_form_breaks_attacker_protection_only_after_actual_outgoing_hp_loss() {
    let (state, mut db, mut room, _receivers) = fixture("hoangLangBiKho", "wlh-form", 2);
    let now = instant() + 1000;
    db.characters.get_mut(&1).unwrap()["svActivity"]["safeUntil"] = json!(instant() + 45_000);
    let target = room.players.get_mut("form-session-2").unwrap();
    assert!(effects::apply(
        &state,
        &mut target.effects,
        &json!({"id":"shield","durationMs":60_000,"shieldPct":0.1}),
        1,
        target.max_hp,
        now,
    ));
    assert_eq!(target.effects["shield"].shield, 100.);

    let events = hit(&state, &mut db, &mut room, 1, 2, 0.3, now, true);

    assert_eq!(room.players["form-session-2"].hp, 1000);
    assert!(events.iter().any(|e| e["k"] == "hit" && e["dmg"] == 0));
    assert_eq!(
        db.characters[&1]["svActivity"]["safeUntil"],
        instant() + 45_000
    );
    assert!(super::super::hoang_lang_secret::protected(
        &db.characters[&1],
        now
    ));

    room.players
        .get_mut("form-session-2")
        .unwrap()
        .effects
        .clear();
    hit(&state, &mut db, &mut room, 1, 2, 0.3, now + 1, true);

    assert_eq!(room.players["form-session-2"].hp, 970);
    assert_eq!(db.characters[&1]["svActivity"]["safeUntil"], now + 1);
    assert!(!super::super::hoang_lang_secret::protected(
        &db.characters[&1],
        now + 1
    ));
    let restored: PersistentDb = serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    assert!(!super::super::hoang_lang_secret::protected(
        &restored.characters[&1],
        now + 1
    ));
}

#[test]
fn war_form_uses_event_admission_scale_and_reflection_receipts_with_global_pvp_off() {
    let (state, mut db, mut room, _receivers) = war_fixture(2);
    let now = instant() + 40_000;
    db.characters.get_mut(&2).unwrap()["stats"]["reflect"] = json!(0.4);
    let source = room.players["form-session-1"].clone();
    let targets = player_targets(
        &state,
        &db,
        &room,
        &source,
        &db.characters[&1],
        form("thanhLong").unwrap(),
        &Talents::default(),
        None,
        now,
        false,
    );
    assert_eq!(targets, vec!["form-session-2"]);
    assert_eq!(
        super::super::war::damage_multiplier(&db, &room, 1, 2, now),
        0.5
    );

    hit(&state, &mut db, &mut room, 1, 2, 0.3, now, false);

    assert_eq!(room.players["form-session-2"].hp, 985);
    assert_eq!(room.players["form-session-1"].hp, 994);
    assert_eq!(db.characters[&2]["hp"], 985);
    assert_eq!(db.characters[&1]["hp"], 994);
    let instance = db.characters[&1]["instance"].as_str().unwrap();
    let hits = &round(&db)["rooms"][instance]["hits"];
    assert_eq!(hits["2"]["1"]["damage"], 15);
    assert_eq!(hits["1"]["2"]["damage"], 6);
    assert_eq!(round(&db)["members"]["1"]["kills"], 0);
}

#[test]
fn war_nonlethal_form_hit_earns_assist_when_teammate_finishes_target() {
    let (state, mut db, mut room, _receivers) = war_fixture(3);
    let now = instant() + 40_000;
    assert_eq!(
        round(&db)["members"]["1"]["side"],
        round(&db)["members"]["3"]["side"]
    );
    let hp = room.players["form-session-3"].hp;
    assert!(hit(&state, &mut db, &mut room, 1, 3, 0.3, now, false).is_empty());
    assert_eq!(room.players["form-session-3"].hp, hp);

    hit(&state, &mut db, &mut room, 1, 2, 0.3, now, false);
    assert!(room.players["form-session-2"].hp < 1000);
    assert!(room.players["form-session-2"].hp > 0);
    assert_eq!(round(&db)["members"]["1"]["points"], 0);
    hit(&state, &mut db, &mut room, 3, 2, 100., now + 1, false);

    assert_eq!(room.players["form-session-2"].hp, 0);
    assert_eq!(round(&db)["members"]["1"]["assists"], 1);
    assert_eq!(round(&db)["members"]["1"]["points"], 3);
    assert_eq!(round(&db)["members"]["3"]["kills"], 1);
}
