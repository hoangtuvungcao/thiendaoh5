use super::*;

fn wheel(id: &str, q: usize) -> Value {
    json!({"uid":id,"q":q,"lines":KEYS[..q].iter().map(|k|json!({"k":k,"r":55})).collect::<Vec<_>>()})
}
fn character() -> Value {
    json!({"realm":6,"layer":1,"hp":100,"mp":100,"linhThach":1_000_000_000,
    "inventory":[{"id":"luanPhach","qty":1000},{"id":"menhTinh","qty":1000},{"id":"luanVanThach","qty":1000},{"id":"tayLuanThach","qty":1000}],
    "ml":{"list":[wheel("a",3)],"on":"a","lv":0,"fp":0,"tp":0,"wp":0,"nurture":0}})
}
fn act(state: &AppState, ch: &mut Value, cmd: &str, data: Value) -> Result<()> {
    action(state, ch, cmd, &data, 1_800_000_000_000, &mut || 0.5)
}
fn amount(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|v| v["id"] == id)
        .map(|v| v["qty"].as_i64().unwrap())
        .sum()
}

#[test]
fn ml_forge_public_costs_pities_quality_capacity_and_unique_lines() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["ml"]["fp"] = json!(24);
    act(
        &state,
        &mut ch,
        "mlForge",
        json!({"kind":"thuong","n":2,"q":5,"cost":0}),
    )
    .unwrap();
    assert_eq!(ch["ml"]["list"][1]["q"], 4);
    assert_eq!(ch["ml"]["list"][2]["q"], 2);
    assert_eq!(ch["ml"]["fp"], 1);
    assert_ne!(ch["ml"]["list"][1]["uid"], ch["ml"]["list"][2]["uid"]);
    assert_eq!(amount(&ch, "luanPhach"), 980);
    assert_eq!(amount(&ch, "menhTinh"), 1000);
    ch["ml"]["tp"] = json!(59);
    act(&state, &mut ch, "mlForge", json!({"kind":"thuongPham"})).unwrap();
    assert_eq!(ch["ml"]["list"][3]["q"], 5);
    assert_eq!(ch["ml"]["tp"], 0);
    assert_eq!(amount(&ch, "menhTinh"), 998);
    for it in ch["ml"]["list"].as_array().unwrap() {
        lines(&it["lines"], it["q"].as_u64().unwrap() as usize).unwrap();
    }
    ch["ml"]["list"] = json!((0..50)
        .map(|i| wheel(&format!("c{i}"), 1))
        .collect::<Vec<_>>());
    ch["ml"]["on"] = json!("");
    let before = ch.clone();
    assert!(act(&state, &mut ch, "mlForge", json!({"kind":"thuong"})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn ml_level_uses_exact_hourly_material_curve_and_shared_level() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    let before = ch["linhThach"].as_i64().unwrap();
    let fee = (0.02 * hourly_linh_thach(54) / 100.).round() as i64 * 100;
    act(&state, &mut ch, "mlLevel", json!({"n":1,"cost":0})).unwrap();
    assert_eq!(ch["ml"]["lv"], 1);
    assert_eq!(amount(&ch, "luanVanThach"), 998);
    assert_eq!(ch["linhThach"], before - fee);
    ch["ml"]["list"].as_array_mut().unwrap().push(wheel("b", 1));
    act(&state, &mut ch, "mlEquip", json!({"uid":"b"})).unwrap();
    assert_eq!(ch["ml"]["lv"], 1);
    let before = ch.clone();
    assert!(act(&state, &mut ch, "mlLevel", json!({"n":30})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn ml_wash_preserves_locks_daily_free_pending_and_keep_semantics() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["ml"]["wp"] = json!(39);
    let old = ch["ml"]["list"][0]["lines"].clone();
    act(&state, &mut ch, "mlWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert_eq!(amount(&ch, "tayLuanThach"), 999);
    assert_eq!(ch["ml"]["pend"]["lines"][0], old[0]);
    assert_eq!(ch["ml"]["wp"], 0);
    assert!(ch["ml"]["pend"]["lines"]
        .as_array()
        .unwrap()
        .iter()
        .skip(1)
        .any(|v| v["r"] == 98));
    let before = ch.clone();
    for (cmd, data) in [
        ("mlWash", json!({"uid":"a","locks":[]})),
        ("mlWashWish", json!({"uid":"a","key":"crit"})),
        ("mlFeed", json!({"uids":["a"]})),
    ] {
        assert!(act(&state, &mut ch, cmd, data).is_err());
        assert_eq!(ch, before);
    }
    act(&state, &mut ch, "mlKeep", json!({"keep":true})).unwrap();
    assert_eq!(ch["ml"]["list"][0]["lines"], old);
    act(&state, &mut ch, "mlWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert_eq!(amount(&ch, "tayLuanThach"), 997);
    let candidate = ch["ml"]["pend"]["lines"].clone();
    act(&state, &mut ch, "mlKeep", json!({"keep":false,"lines":[]})).unwrap();
    assert_eq!(ch["ml"]["list"][0]["lines"], candidate);
}

#[test]
fn ml_wish_uses_base_units_with_free_discount_and_locked_wish_pauses() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    act(
        &state,
        &mut ch,
        "mlWashWish",
        json!({"uid":"a","key":"healPct"}),
    )
    .unwrap();
    ch["ml"]["list"][0]["wn"] = json!(398);
    act(&state, &mut ch, "mlWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert!(ch["ml"]["pend"]["lines"]
        .as_array()
        .unwrap()
        .iter()
        .any(|v| v["k"] == "healPct" && v["r"] == 98));
    assert_eq!(ch["ml"]["list"][0]["wn"], 0);
    act(&state, &mut ch, "mlKeep", json!({"keep":true})).unwrap();
    act(
        &state,
        &mut ch,
        "mlWashWish",
        json!({"uid":"a","key":"maxHpPct"}),
    )
    .unwrap();
    ch["ml"]["list"][0]["wn"] = json!(400);
    act(&state, &mut ch, "mlWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert_eq!(ch["ml"]["list"][0]["wn"], 400);
}

#[test]
fn ml_feed_worn_public_destination_promotes_and_salvage_pays_actual_phach() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["ml"]["list"][0] = wheel("a", 4);
    ch["ml"]["list"][0]["f"] = json!(239);
    ch["ml"]["list"].as_array_mut().unwrap().push(wheel("b", 1));
    act(&state, &mut ch, "mlFeed", json!({"uids":["b"],"dst":"b"})).unwrap();
    assert_eq!(ch["ml"]["list"][0]["q"], 5);
    assert!(ch["ml"]["list"][0]["f"].is_null());
    assert_eq!(ch["ml"]["list"].as_array().unwrap().len(), 1);
    ch["ml"]["list"].as_array_mut().unwrap().push(wheel("c", 2));
    act(&state, &mut ch, "mlSalvage", json!({"uids":["c"]})).unwrap();
    assert_eq!(amount(&ch, "luanPhach"), 1003);
    let before = ch.clone();
    assert!(act(&state, &mut ch, "mlSalvage", json!({"uids":["a"]})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn ml_invalid_input_never_partially_spends_or_mutates() {
    let state = crate::state::test_support::state();
    let base = character();
    for (cmd, data) in [
        ("mlForge", json!({"kind":"free"})),
        ("mlForge", json!({"kind":"thuong","n":1.5})),
        ("mlLevel", json!({"n":0})),
        ("mlEquip", json!({"uid":"no"})),
        ("mlWash", json!({"uid":"a","locks":[1,1]})),
        ("mlWash", json!({"uid":"a","locks":[0,1,2]})),
        ("mlWashWish", json!({"uid":"a","key":"godMode"})),
        ("mlSalvage", json!({"uids":["a","a"]})),
    ] {
        let mut ch = base.clone();
        assert!(act(&state, &mut ch, cmd, data).is_err());
        assert_eq!(ch, base);
    }
    let mut ch = base.clone();
    ch["realm"] = json!(5);
    ch["layer"] = json!(9);
    let before = ch.clone();
    assert!(act(&state, &mut ch, "mlForge", json!({"kind":"thuong"})).is_err());
    assert_eq!(ch, before);
}

#[test]
fn ml_native_stats_follow_public_base_line_formula_without_double_nurture() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["ml"]["list"][0] = wheel("a", 1);
    ch["ml"]["list"][0]["lines"] = json!([{"k":"atk","r":100}]);
    ch["ml"]["lv"] = json!(150);
    let mods = modifiers(&ch);
    assert!((mods["patkPct"] - (0.025 * 0.3 * 2.5 + 0.014 * 0.3)).abs() < 1e-12);
    assert_eq!(mods["patkPct"], mods["matkPct"]);
    let before = super::super::cultivation::cultivation_modifiers(&state, &ch);
    ch["ml"]["on"] = json!("");
    let after = super::super::cultivation::cultivation_modifiers(&state, &ch);
    assert!(
        (before["patkPct"] - after.get("patkPct").copied().unwrap_or(0.) - mods["patkPct"]).abs()
            < 1e-12
    );
}

#[tokio::test]
async fn ml_all_eight_native_commands_rollback_retry_and_restart() {
    for (cmd, data) in [
        ("mlForge", json!({"kind":"thuong"})),
        ("mlEquip", json!({"uid":"b"})),
        ("mlLevel", json!({"n":1})),
        ("mlWash", json!({"uid":"a","locks":[0]})),
        ("mlWashWish", json!({"uid":"a","key":"crit"})),
        ("mlKeep", json!({"keep":false})),
        ("mlFeed", json!({"uids":["b"]})),
        ("mlSalvage", json!({"uids":["b"]})),
    ] {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "MenhLuan", "thaiHu", &json!({}), "kim")
            .await;
        ch.as_object_mut()
            .unwrap()
            .extend(character().as_object().unwrap().clone());
        ch["ml"]["list"].as_array_mut().unwrap().push(wheel("b", 1));
        if cmd == "mlKeep" {
            ch["ml"]["pend"] = json!({"uid":"a","lines":[{"k":"crit","r":98},{"k":"hit","r":63},{"k":"pen","r":63}]});
        }
        state.recalculate_character_stats(&mut ch);
        let room = state
            .get_or_create_room(ch["map"].as_str().unwrap(), 1)
            .await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        room.write().await.players.insert(
            "test".into(),
            crate::state::test_support::player(1, tx.clone()),
        );
        state.db.write().await.characters.insert(1, ch);
        state.save_db().await.unwrap();
        let before = state.db.read().await.clone();
        let tmp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&tmp).await.unwrap();
        assert!(handle(&state, &room, "test", 1, &tx, cmd, &data).await);
        assert_eq!(*state.db.read().await, before, "{cmd}");
        while let Ok(p) = rx.try_recv() {
            let p: Value = serde_json::from_str(&p).unwrap();
            assert_ne!(p["type"], "me");
        }
        tokio::fs::remove_dir(&tmp).await.unwrap();
        handle(&state, &room, "test", 1, &tx, cmd, &data).await;
        let p: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(p["type"], "me", "{cmd}: {p}");
        assert_eq!(p["data"], state.db.read().await.characters[&1]);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], p["data"]);
    }
}
