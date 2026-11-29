use super::*;

const NOW: i64 = 1_795_913_600_000;

fn fixture() -> PersistentDb {
    let mut db = PersistentDb::default();
    for (id, realm, layer, master) in [(1, 3, 1, None), (2, 1, 2, Some(1))] {
        db.characters.insert(
            id,
            json!({"name":format!("Mentor{id}"),"realm":realm,"layer":layer,
            "map":"vanKhe","line":1,"instance":"","mentor":{"master":master},
            "party":"mentor-party","svParty":{"id":"mentor-party","members":[1,2]}}),
        );
    }
    db
}

#[test]
fn mentor_combat_constants_match_public_xp_and_daily_threshold() {
    let out = std::process::Command::new("node")
        .args(["--input-type=module", "-e", "const m=await import('./web/src/game/data/mentor.js');const l=(await import('./web/src/game/core/characterLabels.js')).default;console.log(JSON.stringify({xp:m.a,note:l['ui.mentor.shopNote']}));"])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output().unwrap();
    assert!(
        out.status.success(),
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
    let public: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(public["xp"], PUPIL_XP_BONUS);
    assert!(public["note"]
        .as_str()
        .unwrap()
        .contains(&format!("{DAILY_KILLS} quái")));
}

#[test]
fn mentor_combat_xp_requires_live_same_room_and_reciprocal_party_not_damage() {
    let mut db = fixture();
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.1);
    assert_eq!(kill_bonus(&db, 1, &[1, 2]), 0.);
    assert_eq!(kill_bonus(&db, 2, &[2]), 0.);
    db.characters.get_mut(&1).unwrap()["svParty"]["members"] = json!([1]);
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
    db.characters.get_mut(&1).unwrap()["svParty"]["members"] = json!([1, 2]);
    db.characters.get_mut(&1).unwrap()["instance"] = json!("another-copy");
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
}

#[test]
fn mentor_combat_graduated_self_and_chained_mentors_cannot_supply_bonus() {
    let mut db = fixture();
    db.characters.get_mut(&2).unwrap()["mentor"]["master"] = json!(2);
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
    db.characters.get_mut(&2).unwrap()["mentor"]["master"] = json!(1);
    db.characters.get_mut(&1).unwrap()["mentor"]["master"] = json!(3);
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
    db.characters.get_mut(&1).unwrap()["mentor"]["master"] = Value::Null;
    db.characters.get_mut(&2).unwrap()["mentor"]["masterDone"] = json!(1);
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
    db.characters.get_mut(&2).unwrap()["mentor"]["masterDone"] = Value::Null;
    db.characters.get_mut(&2).unwrap()["realm"] = json!(3);
    db.characters.get_mut(&2).unwrap()["layer"] = json!(1);
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
}

#[test]
fn mentor_combat_daily_requires_both_contributors_caps_and_rolls_at_vietnam_midnight() {
    let mut db = fixture();
    record_shared_kill(&mut db, &[2], &[1, 2], NOW, "solo", 10).unwrap();
    record_shared_kill(&mut db, &[1, 2], &[2], NOW, "absent", 10).unwrap();
    assert!(db.characters[&2]["svMentorDaily"].is_null());
    for n in 0..35 {
        record_shared_kill(
            &mut db,
            &[1, 2, 2],
            &[1, 2],
            NOW,
            &format!("monster:{n}"),
            10,
        )
        .unwrap();
    }
    let daily = db.characters[&2]["svMentorDaily"].clone();
    assert_eq!(daily["kills"], 30);
    assert_eq!(daily["readyAt"], NOW);
    assert_eq!(daily["xp"], 300);
    assert_eq!(
        db.characters[&1]["mail"][0]["items"],
        json!([{"id":"suDuc","qty":1,"bound":true}])
    );
    assert_eq!(db.characters[&2]["mail"][0]["tuVi"], 300);
    assert!(db.characters[&1]["svMentorDaily"].is_null());
    let next_day = ((NOW + 7 * 3_600_000) / 86_400_000 + 1) * 86_400_000 - 7 * 3_600_000;
    record_shared_kill(&mut db, &[1, 2], &[1, 2], next_day, "next-day", 10).unwrap();
    assert_eq!(db.characters[&2]["svMentorDaily"]["kills"], 1);
    assert!(db.characters[&2]["svMentorDaily"]["readyAt"].is_null());
}

#[test]
fn mentor_combat_daily_deduplicates_deaths_and_survives_mail_deletion_and_restart() {
    let mut db = fixture();
    for _ in 0..3 {
        record_shared_kill(&mut db, &[1, 2], &[1, 2], NOW, "one-life", 20).unwrap();
    }
    assert_eq!(db.characters[&2]["svMentorDaily"]["kills"], 1);
    assert_eq!(db.characters[&2]["svMentorDaily"]["xp"], 20);
    for n in 1..30 {
        record_shared_kill(&mut db, &[1, 2], &[1, 2], NOW, &format!("next:{n}"), 20).unwrap();
    }
    assert_eq!(db.characters[&2]["mail"][0]["tuVi"], 600);
    for aid in [1, 2] {
        db.characters.get_mut(&aid).unwrap()["mail"] = json!([]);
    }
    db.characters.get_mut(&2).unwrap()["svMentorDaily"] = Value::Null;
    let mut restored: PersistentDb =
        serde_json::from_slice(&serde_json::to_vec(&db).unwrap()).unwrap();
    for n in 0..31 {
        record_shared_kill(
            &mut restored,
            &[1, 2],
            &[1, 2],
            NOW,
            &format!("replay:{n}"),
            20,
        )
        .unwrap();
    }
    assert!(restored.characters[&1]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    assert!(restored.characters[&2]["mail"]
        .as_array()
        .unwrap()
        .is_empty());
    assert_eq!(
        restored.characters[&2]["svMentorTransmissionReceipts"]
            .as_object()
            .unwrap()
            .len(),
        1
    );
}

#[tokio::test]
async fn mentor_combat_real_direct_and_dot_rewards_apply_ten_percent_and_record_shared_credit() {
    use crate::state::AccountRecord;
    use crate::systems::combat::{self, DotKill};
    use std::collections::HashMap;
    use tokio::sync::mpsc;
    for (direct, layer_up) in [(true, false), (false, false), (false, true)] {
        let state = crate::state::test_support::state();
        let (tx, _rx) = mpsc::unbounded_channel();
        let room = state.get_or_create_room("vanKhe", 1).await;
        let mut r = room.write().await;
        let mut db = state.db.write().await;
        db.tu_vi_rate = 1.;
        for (aid, sid, realm, layer, master) in
            [(1, "master", 3, 1, None), (2, "pupil", 1, 2, Some(1))]
        {
            let mut ch = state
                .build_new_character(aid, sid, "thaiHu", &json!({}), "kim")
                .await;
            ch["realm"] = json!(realm);
            ch["layer"] = json!(layer);
            ch["mentor"] = json!({"master":master});
            ch["map"] = json!("vanKhe");
            ch["line"] = json!(1);
            ch["instance"] = json!("");
            ch["party"] = json!("mentor-party");
            ch["svParty"] = json!({"id":"mentor-party","members":[1,2]});
            ch["tuVi"] = json!(0);
            if aid == 2 && layer_up {
                ch["tuViReq"] = json!(50);
            }
            ch["linhThach"] = json!(0);
            ch["stats"]["hit"] = json!(100.);
            let mut p = crate::state::test_support::player(aid, tx.clone());
            p.session_id = sid.into();
            p.name = sid.into();
            p.realm = realm;
            p.layer = layer;
            db.accounts.insert(
                sid.into(),
                AccountRecord {
                    id: aid,
                    username: sid.into(),
                    password: String::new(),
                    token: p.auth_token.clone(),
                    gamota_user_id: None,
                    gamota_real: false,
                    banned: false,
                    ban_reason: None,
                    created_at: 0,
                },
            );
            db.characters.insert(aid, ch);
            state.active_sessions.insert(aid, sid.into());
            r.players.insert(sid.into(), p);
        }
        let mut cfg = state.config.read().await.clone();
        cfg.rates.tu_vi_kill_multiplier = 1.;
        cfg.rates.linh_thach_drop_multiplier = 1.;
        if direct {
            let (id, mon) = r.monsters.iter_mut().next().unwrap();
            mon.x = 12.;
            mon.y = 16.5;
            mon.hp = 1;
            mon.max_hp = 1000;
            mon.tu_vi = 100;
            mon.linh_thach = (0, 0);
            mon.drops.clear();
            mon.gear_drop = None;
            mon.damage_contributors.insert(1, 1000);
            let target = id.clone();
            drop(db);
            drop(r);
            *state.config.write().await = cfg.clone();
            combat::execute_skill_cast(
                &state,
                &room,
                "pupil",
                2,
                &tx,
                &state.find_basic_skill_for_sect("thaiHu"),
                Some(target.clone()),
            )
            .await;
            r = room.write().await;
            db = state.db.write().await;
            assert_eq!(r.monsters[&target].hp, 0);
        } else {
            let (id, mon) = r.monsters.iter_mut().next().unwrap();
            mon.hp = 0;
            mon.respawn_at = NOW + 30_000;
            let kill = DotKill {
                monster_id: id.clone(),
                kind: mon.kind.clone(),
                is_boss: false,
                tu_vi: 100,
                linh_thach: (0, 0),
                drops: vec![],
                gear_drop: None,
                killer_account_id: 2,
                killer_name: "pupil".into(),
                damage_contributors: HashMap::from([(1, 1000), (2, 1000)]),
            };
            let reward = combat::grant_dot_kill_with_room_credits_in_db(
                &state,
                &mut db,
                &r,
                kill,
                &cfg,
                &[1, 2],
            )
            .unwrap()
            .unwrap();
            assert_eq!(reward.character["svMentorDaily"]["kills"], 1);
            assert_eq!(reward.awarded_tu_vi, 110);
        }
        if layer_up {
            assert!(db.characters[&2]["layer"].as_i64().unwrap() > 2);
            assert!(db.characters[&2]["tuVi"].as_i64().unwrap() < 110);
        } else {
            assert_eq!(db.characters[&2]["tuVi"], 110, "direct={direct}");
        }
        assert_eq!(db.characters[&2]["svMentorDaily"]["xp"], 110);
        assert_eq!(
            db.characters[&2]["svMentorDaily"]["kills"], 1,
            "direct={direct}"
        );
    }
}

#[test]
fn mentor_combat_pre_reward_snapshot_keeps_the_final_graduating_kill() {
    let mut db = fixture();
    db.characters.get_mut(&2).unwrap()["realm"] = json!(2);
    db.characters.get_mut(&2).unwrap()["layer"] = json!(9);
    let snapshot = shared_kill_snapshot(&db, &[1, 2], &[1, 2], NOW);
    db.characters.get_mut(&2).unwrap()["realm"] = json!(3);
    db.characters.get_mut(&2).unwrap()["layer"] = json!(1);
    assert_eq!(kill_bonus(&db, 2, &[1, 2]), 0.);
    record_shared_kill_snapshot(&mut db, &snapshot, NOW, "last-student-kill", 110).unwrap();
    assert_eq!(db.characters[&2]["svMentorDaily"]["kills"], 1);
    assert_eq!(db.characters[&2]["svMentorDaily"]["xp"], 110);
    record_shared_kill(&mut db, &[1, 2], &[1, 2], NOW, "already-graduated", 110).unwrap();
    assert_eq!(db.characters[&2]["svMentorDaily"]["kills"], 1);
}

#[test]
fn mentor_combat_old_snapshot_cannot_cross_tick_or_lost_relationship_or_party() {
    for changed in ["tick", "master", "party"] {
        let mut db = fixture();
        let snapshot = shared_kill_snapshot(&db, &[1, 2], &[1, 2], NOW);
        if changed == "master" {
            db.characters.get_mut(&2).unwrap()["mentor"]["master"] = Value::Null;
        }
        if changed == "party" {
            db.characters.get_mut(&1).unwrap()["svParty"]["members"] = json!([1]);
        }
        record_shared_kill_snapshot(
            &mut db,
            &snapshot,
            if changed == "tick" { NOW + 1 } else { NOW },
            "old",
            110,
        )
        .unwrap();
        assert!(db.characters[&2]["svMentorDaily"].is_null(), "{changed}");
    }
}
