use super::*;

fn fixture() -> (Arc<AppState>, Value) {
    let state = crate::state::test_support::state();
    let ch = json!({
        "realm":1,
        "layer":7,
        "hp":500,
        "action":"idle",
        "trial":null,
        "linhThach":0,
        "inventory":[
            {"uid":"supply-1","id":"thuCuPhien","qty":40},
            {"uid":"supply-2","id":"linhThuTinh","qty":40},
            {"uid":"supply-3","id":"thanThuTinh","qty":20}
        ],
        "thuCu":{"list":[],"on":{},"fp":0,"tp":0,"wp":0}
    });
    (state, ch)
}

fn item(uid: &str, slot: &str, q: usize, keys: &[&str]) -> Value {
    json!({
        "uid":uid,
        "slot":slot,
        "q":q,
        "lines":keys.iter().map(|key| json!({"k":key,"r":80})).collect::<Vec<_>>()
    })
}

fn amount(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|item| item["id"] == id)
        .map(|item| item["qty"].as_i64().unwrap_or(0))
        .sum()
}

#[test]
fn forge_uses_fixed_material_cost_and_public_quality_tables() {
    let (state, mut ch) = fixture();
    let mut common = || 0.0;

    action(
        &state,
        &mut ch,
        "tcForge",
        &json!({"slot":"thuGiap","kind":"thuong","n":1}),
        &mut common,
    )
    .unwrap();

    assert_eq!(amount(&ch, "thuCuPhien"), 30);
    assert_eq!(amount(&ch, "linhThuTinh"), 35);
    assert_eq!(amount(&ch, "thanThuTinh"), 20);
    let first = &ch["thuCu"]["list"][0];
    assert_eq!(first["slot"], "thuGiap");
    assert_eq!(first["q"], 1);
    assert_eq!(first["lines"].as_array().unwrap().len(), 1);
    assert_eq!(first["lines"][0]["r"], 55);

    let mut premium = || 0.0;
    action(
        &state,
        &mut ch,
        "tcForge",
        &json!({"slot":"linhHoan","kind":"thuongPham","n":1}),
        &mut premium,
    )
    .unwrap();
    assert_eq!(amount(&ch, "thuCuPhien"), 20);
    assert_eq!(amount(&ch, "linhThuTinh"), 30);
    assert_eq!(amount(&ch, "thanThuTinh"), 18);
    let second = &ch["thuCu"]["list"][1];
    assert_eq!(second["slot"], "linhHoan");
    assert_eq!(second["q"], 2);
    assert_eq!(second["lines"].as_array().unwrap().len(), 2);
}

#[test]
fn forge_rejects_bad_slots_counts_kinds_levels_and_insufficient_materials_atomically() {
    let (state, baseline) = fixture();
    for (mode, data) in [
        ("slot", json!({"slot":"unknown","kind":"thuong","n":1})),
        ("kind", json!({"slot":"thuGiap","kind":"free","n":1})),
        ("too-many", json!({"slot":"thuGiap","kind":"thuong","n":11})),
        (
            "fraction",
            json!({"slot":"thuGiap","kind":"thuong","n":1.5}),
        ),
        (
            "string-count",
            json!({"slot":"thuGiap","kind":"thuong","n":"2"}),
        ),
    ] {
        let mut ch = baseline.clone();
        let before = ch.clone();
        let mut rng = || 0.0;
        assert!(
            action(&state, &mut ch, "tcForge", &data, &mut rng).is_err(),
            "{mode}"
        );
        assert_eq!(ch, before, "{mode}");
    }

    let mut underlevel = baseline.clone();
    underlevel["realm"] = json!(1);
    underlevel["layer"] = json!(6);
    let before = underlevel.clone();
    let mut rng = || 0.0;
    assert!(action(
        &state,
        &mut underlevel,
        "tcForge",
        &json!({"slot":"thuGiap","kind":"thuong","n":1}),
        &mut rng,
    )
    .is_err());
    assert_eq!(underlevel, before);

    let mut broke = baseline.clone();
    broke["inventory"] = json!([]);
    let before = broke.clone();
    let mut rng = || 0.0;
    assert!(action(
        &state,
        &mut broke,
        "tcForge",
        &json!({"slot":"thuGiap","kind":"thuong","n":1}),
        &mut rng,
    )
    .is_err());
    assert_eq!(broke, before);
}

#[test]
fn equip_is_owned_slot_checked_and_contributes_only_while_worn() {
    let (state, mut ch) = fixture();
    let tc = &mut ch["thuCu"];
    tc["list"] = json!([item("armor", "thuGiap", 2, &["maxHpPct", "dmgPct"])]);
    let mut rng = || 0.0;

    action(
        &state,
        &mut ch,
        "tcEquip",
        &json!({"uid":"armor"}),
        &mut rng,
    )
    .unwrap();
    assert_eq!(ch["thuCu"]["on"]["thuGiap"], "armor");
    assert!(modifiers(&ch)["maxHpPct"] > 0.0);

    action(
        &state,
        &mut ch,
        "tcEquip",
        &json!({"uid":"armor"}),
        &mut rng,
    )
    .unwrap();
    assert_eq!(ch["thuCu"]["on"]["thuGiap"], "");
    assert!(modifiers(&ch).is_empty());

    for bad in [json!({}), json!({"uid":"missing"}), json!({"uid":7})] {
        let before = ch.clone();
        assert!(action(&state, &mut ch, "tcEquip", &bad, &mut rng).is_err());
        assert_eq!(ch, before);
    }
}

#[test]
fn wash_pity_stages_then_claims_roll_and_rejects_invalid_locks_without_charge() {
    let (state, mut ch) = fixture();
    ch["inventory"][1]["qty"] = json!(10);
    ch["thuCu"]["wp"] = json!(39);
    ch["thuCu"]["list"] = json!([item("wash", "linhHoan", 3, &["maxHpPct", "dmgPct", "crit"])]);
    let mut rng = || 0.0;

    action(
        &state,
        &mut ch,
        "tcWash",
        &json!({"uid":"wash","locks":[]}),
        &mut rng,
    )
    .unwrap();
    assert_eq!(amount(&ch, "linhThuTinh"), 8);
    assert_eq!(ch["thuCu"]["wp"], 0);
    assert!(ch["thuCu"]["pend"].is_object());
    assert_eq!(ch["thuCu"]["list"][0]["lines"][0]["r"], 80);
    assert_eq!(ch["thuCu"]["pend"]["lines"][0]["r"], 95);

    action(&state, &mut ch, "tcKeep", &json!({"keep":false}), &mut rng).unwrap();
    assert!(ch["thuCu"]["pend"].is_null());
    assert_eq!(ch["thuCu"]["list"][0]["lines"][0]["r"], 95);

    let before = ch.clone();
    assert!(action(
        &state,
        &mut ch,
        "tcWash",
        &json!({"uid":"wash","locks":[1,1]}),
        &mut rng,
    )
    .is_err());
    assert_eq!(ch, before);
}

#[test]
fn inconsistent_owned_equipment_is_rejected_before_any_action() {
    let (state, mut ch) = fixture();
    ch["thuCu"]["list"] = json!([
        item("dup", "thuGiap", 1, &["maxHpPct"]),
        item("dup", "linhHoan", 1, &["dmgPct"])
    ]);
    let before = ch.clone();
    let mut rng = || 0.0;
    assert!(action(&state, &mut ch, "tcEquip", &json!({"uid":"dup"}), &mut rng,).is_err());
    assert_eq!(ch, before);
}
