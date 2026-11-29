use super::*;

fn item(id: &str, slot: &str, q: usize) -> Value {
    json!({"uid":id,"slot":slot,"q":q,"lines":KEYS[..q].iter()
        .map(|key| json!({"k":key,"r":55})).collect::<Vec<_>>()})
}
fn character() -> Value {
    json!({"realm":2,"layer":1,"hp":100,"mp":100,"linhThach":0,
        "inventory":[{"id":"thuCuPhien","qty":1000},{"id":"linhThuTinh","qty":1000},{"id":"thanThuTinh","qty":1000}],
        "thuCu":{"list":[item("a","linhHoan",3)],"on":{},"fp":0,"tp":0,"wp":0}})
}
fn act(state: &AppState, ch: &mut Value, cmd: &str, data: Value) -> Result<()> {
    action(state, ch, cmd, &data, &mut || 0.5)
}
fn amount(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|it| it["id"] == id)
        .map(|it| it["qty"].as_i64().unwrap())
        .sum()
}

#[test]
fn tc_forge_node_oracle_pities_capacity_and_unique_uids() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["thuCu"]["fp"] = json!(24);
    act(
        &state,
        &mut ch,
        "tcForge",
        json!({"slot":"thuGiap","kind":"thuong","n":2,"q":5,"cost":0}),
    )
    .unwrap();
    let list = ch["thuCu"]["list"].as_array().unwrap();
    assert_eq!(list[1]["q"], 4);
    assert_eq!(list[2]["q"], 2);
    assert_eq!(
        list[1]["lines"],
        json!([{"k":"resPct","r":63},{"k":"defPct","r":63},{"k":"pvpDmgPct","r":63},{"k":"critDmg","r":63}])
    );
    assert_ne!(list[1]["uid"], list[2]["uid"]);
    assert_eq!(ch["thuCu"]["fp"], 1);
    assert_eq!(amount(&ch, "thuCuPhien"), 980);
    assert_eq!(amount(&ch, "linhThuTinh"), 990);
    ch["thuCu"]["tp"] = json!(29);
    act(
        &state,
        &mut ch,
        "tcForge",
        json!({"slot":"loiTrao","kind":"thuongPham"}),
    )
    .unwrap();
    assert_eq!(ch["thuCu"]["list"][3]["q"], 5);
    assert_eq!(ch["thuCu"]["tp"], 0);
    assert_eq!(amount(&ch, "thanThuTinh"), 998);
    ch["thuCu"]["list"] = json!((0..40)
        .map(|i| item(&format!("c{i}"), "linhHoan", 1))
        .collect::<Vec<_>>());
    let before = ch.clone();
    assert!(act(
        &state,
        &mut ch,
        "tcForge",
        json!({"slot":"linhHoan","kind":"thuong"})
    )
    .is_err());
    assert_eq!(ch, before);
}

#[test]
fn tc_wash_all_lock_brackets_server_candidates_and_public_roll_oracle() {
    let state = crate::state::test_support::state();
    for locked in 0..=4 {
        let mut ch = character();
        ch["thuCu"]["list"][0] = item("a", "linhHoan", 5);
        let old = ch["thuCu"]["list"][0]["lines"].clone();
        ch["thuCu"]["wp"] = json!(39);
        act(&state,&mut ch,"tcWash",json!({"uid":"a","locks":(0..locked).collect::<Vec<_>>(),"lines":[{"k":"crit","r":100}]})).unwrap();
        let price = 2 * (1 + locked * (locked + 1) / 2) as i64;
        assert_eq!(amount(&ch, "linhThuTinh"), 1000 - price);
        assert_eq!(ch["thuCu"]["wp"], 0);
        assert_eq!(ch["thuCu"]["list"][0]["lines"], old);
        let candidate = ch["thuCu"]["pend"]["lines"].clone();
        for at in 0..locked {
            assert_eq!(candidate[at], old[at]);
        }
        assert!(candidate
            .as_array()
            .unwrap()
            .iter()
            .skip(locked)
            .any(|line| line["r"] == 98));
        let before = ch.clone();
        assert!(act(&state, &mut ch, "tcWash", json!({"uid":"a","locks":[]})).is_err());
        assert!(act(
            &state,
            &mut ch,
            "tcWashWish",
            json!({"uid":"a","key":"crit"})
        )
        .is_err());
        assert_eq!(ch, before);
        act(&state, &mut ch, "tcKeep", json!({"keep":true})).unwrap();
        assert_eq!(ch["thuCu"]["list"][0]["lines"], old);
        act(&state, &mut ch, "tcWash", json!({"uid":"a","locks":[]})).unwrap();
        let candidate = ch["thuCu"]["pend"]["lines"].clone();
        act(&state, &mut ch, "tcKeep", json!({"keep":false,"lines":[]})).unwrap();
        assert_eq!(ch["thuCu"]["list"][0]["lines"], candidate);
    }
    let old = vec![
        json!({"k":"maxHpPct","r":55}),
        json!({"k":"petPow","r":70}),
        json!({"k":"critDmg","r":90}),
    ];
    assert_eq!(
        wash(&old, &HashSet::from([1]), true, None, &mut || 0.5),
        vec![
            json!({"k":"defPct","r":63}),
            json!({"k":"petPow","r":70}),
            json!({"k":"resPct","r":98})
        ]
    );
}

#[test]
fn tc_wish_resets_changes_preserves_same_and_counts_material_at_roll_time() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    act(
        &state,
        &mut ch,
        "tcWashWish",
        json!({"uid":"a","key":"petPow"}),
    )
    .unwrap();
    ch["thuCu"]["list"][0]["wn"] = json!(796);
    act(
        &state,
        &mut ch,
        "tcWashWish",
        json!({"uid":"a","key":"petPow"}),
    )
    .unwrap();
    assert_eq!(ch["thuCu"]["list"][0]["wn"], 796);
    act(&state, &mut ch, "tcWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert!(ch["thuCu"]["pend"]["lines"]
        .as_array()
        .unwrap()
        .iter()
        .any(|line| line["k"] == "petPow" && line["r"] == 98));
    assert_eq!(ch["thuCu"]["list"][0]["wn"], 0);
    act(&state, &mut ch, "tcKeep", json!({"keep":true})).unwrap();
    act(
        &state,
        &mut ch,
        "tcWashWish",
        json!({"uid":"a","key":"maxHpPct"}),
    )
    .unwrap();
    ch["thuCu"]["list"][0]["wn"] = json!(796);
    act(&state, &mut ch, "tcWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert_eq!(ch["thuCu"]["list"][0]["wn"], 796);
    act(&state, &mut ch, "tcKeep", json!({"keep":true})).unwrap();
    let before = ch.clone();
    assert!(act(
        &state,
        &mut ch,
        "tcWashWish",
        json!({"uid":"a","key":"critRes"})
    )
    .is_err());
    assert_eq!(ch, before);
    act(
        &state,
        &mut ch,
        "tcWashWish",
        json!({"uid":"a","key":"petSpd"}),
    )
    .unwrap();
    assert_eq!(ch["thuCu"]["list"][0]["wn"], 0);
    act(&state, &mut ch, "tcWash", json!({"uid":"a","locks":[0]})).unwrap();
    assert_eq!(ch["thuCu"]["list"][0]["wn"], 4);
    act(&state, &mut ch, "tcKeep", json!({"keep":true})).unwrap();
    assert_eq!(ch["thuCu"]["list"][0]["wn"], 4);
    act(&state, &mut ch, "tcWashWish", json!({"uid":"a","key":null})).unwrap();
    assert!(ch["thuCu"]["list"][0].get("wt").is_none());
    assert!(ch["thuCu"]["list"][0].get("wn").is_none());
}

#[test]
fn tc_feed_salvage_only_owned_spares_and_preserve_rolls() {
    let state = crate::state::test_support::state();
    let mut ch = character();
    ch["thuCu"]["list"] = json!([
        item("dst", "thuGiap", 3),
        item("d1", "linhHoan", 5),
        item("d2", "loiTrao", 4),
        item("d3", "linhDang", 1)
    ]);
    act(&state, &mut ch, "tcEquip", json!({"uid":"dst"})).unwrap();
    let old = ch["thuCu"]["list"][0]["lines"].clone();
    act(
        &state,
        &mut ch,
        "tcFeed",
        json!({"dst":"dst","uids":["d1","d2"]}),
    )
    .unwrap();
    assert_eq!(ch["thuCu"]["list"][0]["q"], 4);
    assert_eq!(ch["thuCu"]["list"][0]["f"], 10);
    assert_eq!(
        &ch["thuCu"]["list"][0]["lines"].as_array().unwrap()[..3],
        old.as_array().unwrap()
    );
    for request in [
        json!({"uids":["dst"]}),
        json!({"uids":["d3","d3"]}),
        json!({"uids":["foreign"]}),
    ] {
        let before = ch.clone();
        assert!(act(&state, &mut ch, "tcSalvage", request).is_err());
        assert_eq!(ch, before);
    }
    act(&state, &mut ch, "tcSalvage", json!({"uids":["d3"]})).unwrap();
    assert_eq!(amount(&ch, "linhThuTinh"), 1002);
    assert_eq!(ch["thuCu"]["list"].as_array().unwrap().len(), 1);
}

#[tokio::test]
async fn tc_stats_only_apply_with_valid_deployed_pet_and_equipped_items() {
    let state = crate::state::test_support::state();
    let mut ch = state
        .build_new_character(1, "Equipment", "thaiHu", &json!({}), "kim")
        .await;
    ch["realm"] = json!(2);
    ch["layer"] = json!(1);
    let sp = super::super::catalog()["species"]
        .as_object()
        .unwrap()
        .keys()
        .next()
        .unwrap()
        .clone();
    ch["pets"] = json!({"out":"pet","list":[{"uid":"pet","sp":sp,"apt":3,"lv":18,"star":0,"skills":[]}],"guard":[],"book":[]});
    state.recalculate_character_stats(&mut ch);
    let before = ch["stats"].clone();
    ch["thuCu"] = json!({"list":[item("a","linhHoan",5),item("b","thuGiap",5),item("c","loiTrao",5),item("d","linhDang",5)],"on":{"linhHoan":"a","thuGiap":"b","loiTrao":"c","linhDang":"d"}});
    let bonuses = pet_bonuses(&ch);
    assert!((bonuses.force - 0.12).abs() < 1e-12);
    assert!((bonuses.pow - 0.12).abs() < 1e-12);
    assert!((bonuses.spd - 0.1).abs() < 1e-12);
    assert!((modifiers(&ch)["maxHpPct"] - 0.031).abs() < 1e-12);
    state.recalculate_character_stats(&mut ch);
    assert!(ch["stats"]["maxHp"].as_i64().unwrap() > before["maxHp"].as_i64().unwrap());
    ch["pets"]["out"] = json!("");
    state.recalculate_character_stats(&mut ch);
    let unequipped = ch["stats"].clone();
    ch["thuCu"] = Value::Null;
    state.recalculate_character_stats(&mut ch);
    assert_eq!(ch["stats"], unequipped);
}

#[tokio::test]
async fn tc_pet_attack_pulses_consume_power_and_speed_bonuses_including_innate_speed() {
    let state = crate::state::test_support::state();
    for fast in [false, true] {
        let mut ch = state
            .build_new_character(1, "PetPulse", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        let species = super::super::catalog()["species"]
            .as_object()
            .unwrap()
            .iter()
            .find(|(_, row)| (row["innate"]["id"] == "truyPhong") == fast)
            .unwrap();
        let innate_speed = if fast {
            species.1["innate"]["v"][0].as_f64().unwrap()
        } else {
            0.0
        };
        ch["pets"] = json!({"out":"pet","list":[{"uid":"pet","sp":species.0,"apt":3,"lv":18,"star":0,"skills":[]}],"guard":[],"book":[]});
        let room = state
            .get_or_create_room(ch["map"].as_str().unwrap(), 1)
            .await;
        let mut room = room.write().await;
        let target = room.monsters.values_mut().next().unwrap();
        target.hp = target.max_hp;
        let (x, y) = (target.x, target.y);
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx);
        player.x = x;
        player.y = y;
        player.auto_combat = true;
        room.players.clear();
        room.players.insert("test".into(), player);
        room.skill_pulses.clear();
        ch["svPetAt"] = json!(0);
        let mut characters = HashMap::from([(1, ch)]);
        super::super::tick(&state, &mut room, &mut characters, 10_000);
        let basic_power = room.skill_pulses.pop().unwrap().definition.unwrap()["power"]
            .as_f64()
            .unwrap();
        let ch = characters.get_mut(&1).unwrap();
        ch["svPetAt"] = json!(0);
        let mut claw = item("claw", "loiTrao", 5);
        let mut bell = item("bell", "linhDang", 5);
        for gear in [&mut claw, &mut bell] {
            gear["lines"] = json!([{"k":"petPow","r":100},{"k":"petSpd","r":100},{"k":"maxHpPct","r":55},{"k":"dmgPct","r":55},{"k":"crit","r":55}]);
        }
        ch["thuCu"] = json!({"list":[claw,bell],"on":{"loiTrao":"claw","linhDang":"bell"}});
        super::super::tick(&state, &mut room, &mut characters, 20_000);
        let power = room.skill_pulses.pop().unwrap().definition.unwrap()["power"]
            .as_f64()
            .unwrap();
        assert!((power - basic_power * 1.18).abs() < 1e-12);
        let next = 20_000 + (1500.0 / (1.0 + innate_speed + 0.14)) as i64;
        assert_eq!(characters[&1]["svPetAt"], next);
        super::super::tick(&state, &mut room, &mut characters, next - 1);
        assert!(room.skill_pulses.is_empty());
        super::super::tick(&state, &mut room, &mut characters, next);
        assert_eq!(room.skill_pulses.len(), 1);
    }
}

#[tokio::test]
async fn tc_all_seven_handlers_roll_back_storage_failure_and_acknowledge_committed_save() {
    for (command, data) in [
        ("tcForge", json!({"slot":"linhHoan","kind":"thuong","n":1})),
        ("tcEquip", json!({"uid":"a"})),
        ("tcWash", json!({"uid":"a","locks":[0]})),
        ("tcWashWish", json!({"uid":"a","key":"petPow"})),
        ("tcKeep", json!({"keep":false,"lines":[]})),
        ("tcFeed", json!({"dst":"a","uids":["donor"]})),
        ("tcSalvage", json!({"uids":["donor"]})),
    ] {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Equipment", "thaiHu", &json!({}), "kim")
            .await;
        ch.as_object_mut()
            .unwrap()
            .extend(character().as_object().unwrap().clone());
        if command == "tcKeep" {
            ch["thuCu"]["pend"] = json!({"uid":"a","lines":[{"k":"petPow","r":98},{"k":"petSpd","r":63},{"k":"critDmg","r":63}]});
        }
        if matches!(command, "tcFeed" | "tcSalvage") {
            ch["thuCu"]["list"]
                .as_array_mut()
                .unwrap()
                .push(item("donor", "linhDang", 2));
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
        let temp = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&temp).await.unwrap();
        assert!(handle(&state, &room, "test", 1, &tx, command, &data).await);
        assert_eq!(*state.db.read().await, before, "{command}");
        while let Ok(packet) = rx.try_recv() {
            let packet: Value = serde_json::from_str(&packet).unwrap();
            assert_ne!(packet["type"], "me");
        }
        tokio::fs::remove_dir(&temp).await.unwrap();
        handle(&state, &room, "test", 1, &tx, command, &data).await;
        let packet: Value = serde_json::from_str(&rx.try_recv().unwrap()).unwrap();
        assert_eq!(packet["type"], "me", "{command}: {packet}");
        assert_eq!(packet["data"], state.db.read().await.characters[&1]);
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], packet["data"]);
    }
}
