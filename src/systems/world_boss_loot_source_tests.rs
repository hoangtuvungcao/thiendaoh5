use super::*;
use crate::state::test_support;

fn member(sect: &str) -> Contributor {
    Contributor {
        damage: 1,
        level: 18,
        sect: sect.into(),
        first: 0,
        guild: None,
    }
}

fn source(script: &str) -> Value {
    let result = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node is required for the shipped public loot contract");
    assert!(
        result.status.success(),
        "{}",
        String::from_utf8_lossy(&result.stderr)
    );
    serde_json::from_slice(&result.stdout).unwrap()
}

#[test]
fn public_level_rates_and_every_boss_sect_pool_match_shipped_node_modules() {
    let state = test_support::state();
    let mut sects: Vec<_> = state.sects_catalog.keys().cloned().collect();
    sects.sort();
    let script = r#"
        import * as m from './web/src/game/data/maps.js';
        import * as f from './web/src/game/data/farm.js';
        const ss = __SECTS__;
        const factors = Array.from({length:251}, (_,level) => f._({level,boss:true}));
        const bosses = m.h.filter(b => b.worldBoss).map(b => {
            const uniques = b.loot.uniques.map(r => f.S(b,r));
            const sects = ss.map(s => ({
                sect:s,
                pool:m.wc[b.loot.set.id].pieces.filter(id => m.Qs[id] && (!m.Qs[id].sect || m.Qs[id].sect === s)).sort(),
                uniques:b.loot.uniques.map(r => {
                    const d = m.Up.find(d => d.id === r.id);
                    return d.perSect ? `${d.id}_${s}` : d.id;
                })
            }));
            return {id:b.id, uniques, sects};
        });
        console.log(JSON.stringify({factors,bosses}));
    "#.replace("__SECTS__", &serde_json::to_string(&sects).unwrap());
    let expected = source(&script);
    for level in 0..251 {
        assert!(
            (level_factor(level) - expected["factors"][level as usize].as_f64().unwrap()).abs()
                < 1e-15,
            "level={level}"
        );
    }
    for boss in expected["bosses"].as_array().unwrap() {
        let def = &state.monsters_catalog[boss["id"].as_str().unwrap()];
        let factor = level_factor(def["level"].as_i64().unwrap());
        for (index, row) in def["loot"]["uniques"]
            .as_array()
            .unwrap()
            .iter()
            .enumerate()
        {
            assert!(
                (chance(row).unwrap() * factor
                    - boss["uniques"][index]["chance"].as_f64().unwrap())
                .abs()
                    < 1e-15
            );
            assert_eq!(
                (row["pity"].as_f64().unwrap() / factor).round() as u64,
                boss["uniques"][index]["pity"].as_u64().unwrap()
            );
        }
        for row in boss["sects"].as_array().unwrap() {
            let sect = row["sect"].as_str().unwrap();
            let pool = set_pool(&state, def["loot"]["set"]["id"].as_str().unwrap(), sect);
            assert_eq!(pool.len(), 8);
            assert_eq!(json!(pool), row["pool"]);
            let ids: Vec<_> = def["loot"]["uniques"]
                .as_array()
                .unwrap()
                .iter()
                .map(|u| unique_id(&state, u["id"].as_str().unwrap(), sect).unwrap())
                .collect();
            assert_eq!(json!(ids), row["uniques"]);
        }
    }
}

#[test]
fn every_adjusted_pity_boundary_counts_kills_and_projects_existing_ui_keys() {
    let state = test_support::state();
    for boss in state
        .monsters_catalog
        .values()
        .filter(|b| b["worldBoss"] == true)
    {
        let mut ledger = Ledger::default();
        let factor = level_factor(boss["level"].as_i64().unwrap());
        for row in boss["loot"]["uniques"].as_array().unwrap() {
            let limit = (row["pity"].as_f64().unwrap() / factor).round() as u64;
            ledger.pity.insert(
                format!(
                    "{}:{}",
                    boss["id"].as_str().unwrap(),
                    row["id"].as_str().unwrap()
                ),
                limit - 2,
            );
        }
        let misses = gear_rolls(&state, boss, &member("thaiHu"), &mut ledger, 3, &mut || {
            0.99999
        })
        .unwrap();
        assert!(misses.is_empty());
        let mut ch = json!({"pity":{"unrelatedUnique":7}});
        project_pity(&mut ch, boss, &ledger).unwrap();
        for row in boss["loot"]["uniques"].as_array().unwrap() {
            let base = row["id"].as_str().unwrap();
            let limit = (row["pity"].as_f64().unwrap() / factor).round() as u64;
            assert_eq!(
                ch["pity"][base],
                limit - 1,
                "three rolls still count one kill"
            );
        }
        assert_eq!(ch["pity"]["unrelatedUnique"], 7);
        let mut restored: Ledger =
            serde_json::from_value(serde_json::to_value(&ledger).unwrap()).unwrap();
        let forced = gear_rolls(
            &state,
            boss,
            &member("tinhLien"),
            &mut restored,
            3,
            &mut || 0.99999,
        )
        .unwrap();
        assert_eq!(
            forced.len(),
            2,
            "only the first roll guarantees each unique: {}",
            boss["id"]
        );
        assert!(forced
            .iter()
            .all(|item| state.items_catalog[item["id"].as_str().unwrap()]["unique"] == true));
        assert!(restored.pity.values().all(|n| *n == 0));
        assert!(forced
            .iter()
            .any(|item| item["id"].as_str().unwrap().ends_with("_tinhLien")));
        project_pity(&mut ch, boss, &restored).unwrap();
        for row in boss["loot"]["uniques"].as_array().unwrap() {
            assert_eq!(ch["pity"][row["id"].as_str().unwrap()], 0);
        }
    }
}

#[test]
fn set_and_both_uniques_become_owned_items_with_fresh_uids_and_preserved_rolls() {
    let state = test_support::state();
    let boss = &state.monsters_catalog["huyetNguyetMaTon"];
    let mut ledger = Ledger::default();
    let items = gear_rolls(&state, boss, &member("uMinh"), &mut ledger, 1, &mut || 0.).unwrap();
    assert_eq!(items.len(), 3);
    assert_eq!(items[0]["id"], "set_huyetNguyet_artifact");
    assert_eq!(items[1]["id"], "u_huyetNguyet_uMinh");
    assert_eq!(items[2]["id"], "u_nguyetAn");
    let mut ch = json!({"inventory":[]});
    for item in &items {
        assert!(item["uid"].is_null());
        assert_eq!(item["bound"], false);
        crate::systems::inventory_smith::insert_owned_item(&state, &mut ch, item.clone()).unwrap();
    }
    let owned = ch["inventory"].as_array().unwrap();
    assert_eq!(owned.len(), 3);
    let mut uids = std::collections::BTreeSet::new();
    for (saved, item) in owned.iter().zip(items) {
        let uid = saved["uid"].as_str().unwrap();
        assert!(uuid::Uuid::parse_str(uid).is_ok());
        assert!(uids.insert(uid));
        let mut expected = item;
        expected["uid"] = json!(uid);
        assert_eq!(*saved, expected);
    }
}

#[test]
fn all_public_limited_rows_keep_exact_quantities_and_capped_half_chances() {
    let state = test_support::state();
    for boss in state
        .monsters_catalog
        .values()
        .filter(|b| b["worldBoss"] == true)
    {
        let all = limited_roll(&state, boss, false, &mut || 0.).unwrap();
        assert_eq!(all.len(), 5);
        assert!(all.iter().all(|item| item["bound"] == false));
        assert_eq!(
            all.iter().find(|item| item["id"] == "thanThuAn").unwrap()["qty"],
            10
        );
        assert_eq!(
            limited_roll(&state, boss, false, &mut || 0.002)
                .unwrap()
                .len(),
            4
        );
        assert!(limited_roll(&state, boss, true, &mut || 0.002)
            .unwrap()
            .is_empty());
        assert_eq!(
            limited_roll(&state, boss, false, &mut || 0.0003)
                .unwrap()
                .len(),
            5
        );
        assert_eq!(
            limited_roll(&state, boss, true, &mut || 0.0003)
                .unwrap()
                .len(),
            4
        );
        assert_eq!(
            limited_roll(&state, boss, true, &mut || 0.).unwrap().len(),
            5
        );
    }
}
