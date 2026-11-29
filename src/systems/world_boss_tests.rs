use super::*;
use crate::state::test_support;
use std::sync::Arc;

fn at(s: &str) -> i64 {
    chrono::DateTime::parse_from_rfc3339(s)
        .unwrap()
        .timestamp_millis()
}
fn now() -> i64 {
    at("2026-11-29T12:30:00+07:00")
}
fn room(line: u32) -> MapRoom {
    MapRoom {
        room_id: format!("room_huyetTrach_{line}"),
        map_id: "huyetTrach".into(),
        line,
        players: HashMap::new(),
        monsters: HashMap::new(),
        zones: HashMap::new(),
        next_short_n: 1,
        skill_pulses: Vec::new(),
        arena: None,
    }
}
fn fixture() -> (Arc<AppState>, PersistentDb, MapRoom) {
    let state = test_support::state();
    let mut db = PersistentDb::default();
    for aid in 1..=5 {
        db.characters.insert(
            aid,
            json!({"name":format!("Player{aid}"),"sect":"thaiHu",
            "realm":2,"layer":1,"hp":1000,"map":"huyetTrach","instance":"",
            "inventory":[],"mail":[],"tuVi":0,"linhThach":0,
            "root":{"elements":["kim"],"pure":{"kim":20}}}),
        );
        state.active_sessions.insert(aid, format!("session-{aid}"));
    }
    let mut room = room(1);
    sync_room(&state, &mut db, &mut room, now()).unwrap();
    (state, db, room)
}
fn boss(room: &MapRoom) -> MonsterInstance {
    room.monsters
        .values()
        .find(|m| m.kind == "huyetNguyetMaTon")
        .unwrap()
        .clone()
}
fn normal_mail_count(ch: &Value) -> usize {
    ch["mail"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|mail| mail["tuVi"].as_i64().unwrap_or(0) > 0)
        .count()
}
fn sole_contributor(round: &mut Round, level: i64) {
    round.hp = 0;
    round.contributors.insert(
        1,
        Contributor {
            damage: round.max_hp,
            level,
            sect: "thaiHu".into(),
            first: round.start,
            guild: None,
        },
    );
}

#[test]
fn native_cards_and_only_current_room_wine_affect_cultivation_before_receipt_once() {
    for t in [now(), now() + 1] {
        let (state, mut db, mut room) = fixture();
        let mut receivers = Vec::new();
        for aid in 1..=3 {
            let ch = db.characters.get_mut(&aid).unwrap();
            ch["party"] = json!("native-party");
            ch["svParty"] = json!({"id":"native-party","members":[1,2,3]});
            ch["line"] = json!(1);
            ch["effects"] = json!([{"id":"nuNhiHong","until":now()+1}]);
            if aid == 1 {
                ch["effects"].as_array_mut().unwrap().extend([
                    json!({"id":"theTuLuyen","until":now()+1}),
                    json!({"id":"tuLinh","until":now()+1}),
                    json!({"id":"hyKhi","until":now()+1}),
                    json!({"id":"thePhucDuyen","until":now()+1}),
                ]);
            }
            let (tx, rx) = tokio::sync::mpsc::unbounded_channel();
            receivers.push(rx);
            let mut p = test_support::player(aid, tx);
            p.session_id = format!("session-{aid}");
            db.accounts.insert(
                format!("native-{aid}"),
                crate::state::AccountRecord {
                    id: aid,
                    username: format!("native-{aid}"),
                    password: "unused".into(),
                    token: p.auth_token.clone(),
                    gamota_user_id: None,
                    gamota_real: false,
                    banned: false,
                    ban_reason: None,
                    created_at: 0,
                },
            );
            if aid < 3 {
                room.players.insert(p.session_id.clone(), p);
            }
        }
        let mut presence = super::super::consumables::room_reward_presence(&state, &db, &room);
        presence.sort();
        assert_eq!(presence, [1, 2]);
        let mut round = new_round(&state, "huyetTrach", "huyetNguyetMaTon", window(t)).unwrap();
        sole_contributor(&mut round, 18);
        round.contributors.insert(
            3,
            Contributor {
                damage: round.max_hp,
                level: 18,
                sect: "thaiHu".into(),
                first: t,
                guild: None,
            },
        );
        let mut ledgers = BTreeMap::new();
        settle_with_presence(
            &state,
            &mut db,
            &mut round,
            &mut ledgers,
            t,
            &presence,
            &mut || 0.99,
        )
        .unwrap();
        let base = cultivation(18, rank_kills(1));
        assert_eq!(
            round.receipts[&1].tu_vi,
            if t == now() {
                (base * 170 + 50) / 100
            } else {
                base
            }
        );
        assert_eq!(
            round.receipts[&3].tu_vi,
            cultivation(18, rank_kills(2)),
            "saved contributors do not become physical wine drinkers or remote wine recipients"
        );
        assert_eq!(
            db.characters[&1]["mail"][0]["tuVi"],
            round.receipts[&1].tu_vi
        );
        assert_eq!(reward_used(&db.characters[&1], "worldBoss", t).unwrap(), 1);
        let before = db.clone();
        settle_with_presence(
            &state,
            &mut db,
            &mut round,
            &mut ledgers,
            t,
            &presence,
            &mut || panic!("receipt replay cannot reroll a buffed reward"),
        )
        .unwrap();
        assert_eq!(db, before);
        let restored: Round = serde_json::from_slice(&serde_json::to_vec(&round).unwrap()).unwrap();
        assert_eq!(restored.receipts[&1].tu_vi, round.receipts[&1].tu_vi);
    }
}

#[test]
fn capped_qualified_players_keep_half_rate_limited_rolls_without_pity_or_normal_claims() {
    let (state, mut db, _) = fixture();
    db.characters.get_mut(&1).unwrap()["bossDay"] = json!({"day":"2026-11-29","n":{"worldBoss":3}});
    let mut round = new_round(&state, "huyetTrach", "huyetNguyetMaTon", window(now())).unwrap();
    sole_contributor(&mut round, 18);
    let mut ledgers = BTreeMap::new();
    settle(&state, &mut db, &mut round, &mut ledgers, now(), &mut || 0.).unwrap();
    let receipt = &round.receipts[&1];
    assert!(receipt.qualified && receipt.capped);
    assert_eq!(
        (
            receipt.rolls,
            receipt.limited_rolls,
            receipt.kills,
            receipt.tu_vi
        ),
        (0, 3, 0, 0)
    );
    assert_eq!(receipt.items.len(), 15);
    assert!(receipt
        .items
        .iter()
        .all(|item| state.monsters_catalog[&round.kind]["drops"]
            .as_array()
            .unwrap()
            .iter()
            .any(|row| row["rare"] == true && row["item"] == item["id"])));
    assert_eq!(
        reward_used(&db.characters[&1], "worldBoss", now()).unwrap(),
        3
    );
    assert!(
        ledgers.is_empty(),
        "capped attempts cannot advance set/unique pity"
    );
    assert_eq!(db.characters[&1]["mail"][0]["items"], json!(receipt.items));
    let before = db.clone();
    settle(
        &state,
        &mut db,
        &mut round,
        &mut ledgers,
        now(),
        &mut || panic!("settled replay rolled again"),
    )
    .unwrap();
    assert_eq!(db, before);
}

#[test]
fn normal_own_rolls_deliver_additive_set_uniques_and_limited_rows_with_durable_pity() {
    let (state, mut db, _) = fixture();
    let mut round = new_round(&state, "huyetTrach", "huyetNguyetMaTon", window(now())).unwrap();
    sole_contributor(&mut round, 18);
    let mut ledgers = BTreeMap::new();
    settle(&state, &mut db, &mut round, &mut ledgers, now(), &mut || 0.).unwrap();
    let items = &round.receipts[&1].items;
    assert_eq!(items.len(), 27); // 3 ordinary + 3 set + 6 unique + 15 limited.
    assert_eq!(
        items
            .iter()
            .filter(|item| state.items_catalog[item["id"].as_str().unwrap()]["set"].is_string())
            .count(),
        3
    );
    assert_eq!(
        items
            .iter()
            .filter(|item| state.items_catalog[item["id"].as_str().unwrap()]["unique"] == true)
            .count(),
        6
    );
    assert!(items
        .iter()
        .all(|item| item["bound"] == false && item["uid"].is_null()));
    let mut book = Book::default();
    book.rounds
        .insert(key(&round.map, &round.kind, round.start), round);
    book.loot = ledgers;
    save(&mut db, &book).unwrap();
    assert_eq!(load(&db).unwrap().loot[&1].pity.len(), 2);
    assert!(load(&db).unwrap().loot[&1].pity.values().all(|n| *n == 0));
    let legacy: Book = serde_json::from_value(json!({"rounds":{}})).unwrap();
    assert!(legacy.loot.is_empty());
}

#[test]
fn rare_stone_lottery_has_one_weighted_winner_and_separate_vietnam_daily_eligibility() {
    let (state, mut db, _) = fixture();
    let mut round = new_round(&state, "coThanh", "huyetThanhHoang", window(now())).unwrap();
    round.hp = 0;
    let mut ranked: Vec<_> = (1..=4)
        .map(|aid| {
            (
                aid,
                Contributor {
                    damage: round.max_hp / 4,
                    level: 63,
                    sect: "thaiHu".into(),
                    first: now() + aid as i64,
                    guild: None,
                },
            )
        })
        .collect();
    for (target, winner) in [(0., 1), (0.5, 2), (0.8, 3), (0.99, 4)] {
        let mut draws = [0., target].into_iter();
        let result = stone_rewards(&state, &db, &round, &ranked, now(), &mut || {
            draws.next().unwrap()
        })
        .unwrap();
        assert_eq!(result.values().filter(|won| **won).count(), 1);
        assert_eq!(result[&winner], true);
    }
    db.characters.get_mut(&1).unwrap()["bossDay"] = json!({"day":"2026-11-29","n":{"wbChau":1}});
    ranked[1].1.level = 62;
    db.characters.get_mut(&3).unwrap()["bossDay"] = json!({"day":"2026-11-29","n":{"worldBoss":3}});
    ranked[3].1.damage = 1;
    let result = stone_rewards(&state, &db, &round, &ranked, now(), &mut || {
        panic!("no stone candidate remains")
    })
    .unwrap();
    assert_eq!(result, BTreeMap::from([(1, false)]));
    let result = stone_rewards(&state, &db, &round, &ranked, now() + DAY, &mut || 0.).unwrap();
    assert_eq!(
        result[&1], true,
        "wbChau and normal quota reset at Vietnam midnight"
    );
}

#[test]
fn rare_stone_winner_and_fallback_commit_with_independent_daily_counter() {
    let (state, mut db, _) = fixture();
    let mut ledgers = BTreeMap::new();
    for index in 0..2 {
        let t = if index == 0 {
            now()
        } else {
            window(window(now()).end).start
        };
        let mut round = new_round(&state, "coThanh", "huyetThanhHoang", window(t)).unwrap();
        sole_contributor(&mut round, 63);
        settle(&state, &mut db, &mut round, &mut ledgers, t, &mut || 0.).unwrap();
        let expected = if index == 0 {
            json!({"id":"daoVucChau","qty":1,"bound":false})
        } else {
            json!({"id":"vucThach","qty":20,"bound":false})
        };
        assert!(round.receipts[&1].items.contains(&expected));
        assert_eq!(reward_used(&db.characters[&1], "wbChau", t).unwrap(), 1);
        assert_eq!(
            reward_used(&db.characters[&1], "worldBoss", t).unwrap(),
            index + 1
        );
    }
}
fn hit(
    state: &AppState,
    db: &mut PersistentDb,
    m: &mut MonsterInstance,
    aid: u64,
    n: i64,
    t: i64,
) -> i64 {
    monster_damage(state, db, "huyetTrach", "", aid, m, n, t)
        .unwrap()
        .unwrap()
}
fn kill_in_map(
    state: &AppState,
    db: &mut PersistentDb,
    map: &str,
    kind: &str,
    line: u32,
    aid: u64,
    t: i64,
) -> MonsterInstance {
    db.characters.get_mut(&aid).unwrap()["map"] = json!(map);
    let mut current = room(line);
    current.map_id = map.into();
    current.room_id = format!("room_{map}_{line}");
    sync_room(state, db, &mut current, t).unwrap();
    let mut monster = current
        .monsters
        .values()
        .find(|m| m.kind == kind)
        .unwrap()
        .clone();
    assert_eq!(
        monster_damage(state, db, map, "", aid, &mut monster, i64::MAX, t).unwrap(),
        Some(monster.max_hp)
    );
    assert_eq!(monster.hp, 0);
    monster
}
fn source(script: &str) -> Value {
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .env("TZ", "Asia/Ho_Chi_Minh")
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node is needed for archived public source contracts");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    serde_json::from_slice(&output.stdout).unwrap()
}

#[test]
fn schedule_matches_every_public_slot_boundary_and_midnight() {
    let starts: Vec<_> = (-1..=2)
        .flat_map(|d| {
            SLOTS.into_iter().flat_map(move |minute| {
                let t = (20_786 + d) * DAY + minute * 60_000 - OFFSET;
                [-300_001, -300_000, -1, 0, DURATION - 1, DURATION].map(move |delta| t + delta)
            })
        })
        .collect();
    let script=format!("import * as p from './web/src/game/data/tongVan.js';const ts={};console.log(JSON.stringify(ts.map(t=>{{const w=p._t(t);return [w.phase,w.startsAt,w.endsAt]}})));",serde_json::to_string(&starts).unwrap());
    let expected = source(&script);
    let actual: Vec<_> = starts
        .into_iter()
        .map(|t| {
            let w = window(t);
            json!([w.phase, w.start, w.end])
        })
        .collect();
    assert_eq!(json!(actual), expected);
    assert_eq!(window(at("2026-11-29T00:24:59+07:00")).phase, "idle");
    assert_eq!(window(at("2026-11-29T00:25:00+07:00")).phase, "announce");
    assert_eq!(window(at("2026-11-29T00:30:00+07:00")).phase, "live");
    assert_eq!(
        window(at("2026-11-29T01:00:00+07:00")).start,
        at("2026-11-29T02:30:00+07:00")
    );
}

#[test]
fn rank_cultivation_roll_count_and_contribution_match_public_functions() {
    let expected=source("import * as t from './web/src/game/data/tongVan.js';import * as m from './web/src/game/data/maps.js';console.log(JSON.stringify(Array.from({length:99},(_,lv)=>Array.from({length:12},(_,i)=>{const rank=i+1,k=t.yt(rank,true,0);return [m.Ut(lv,k),t.Tt(rank),t.St(lv,62)]}))));");
    let actual: Vec<_> = (0..99)
        .map(|lv| {
            (1..=12)
                .map(|rank| {
                    json!([
                        cultivation(lv, rank_kills(rank)),
                        own_rolls(rank),
                        0.004
                            * (STANDARD_ATK[lv as usize] as f64 / STANDARD_ATK[62] as f64).min(1.)
                    ])
                })
                .collect::<Vec<_>>()
        })
        .collect();
    for (lv, rows) in actual.iter().enumerate() {
        for (i, row) in rows.iter().enumerate() {
            assert_eq!(
                row[0],
                expected[lv][i][0],
                "cultivation level={lv} rank={}",
                i + 1
            );
            assert_eq!(
                row[1],
                expected[lv][i][1],
                "roll count level={lv} rank={}",
                i + 1
            );
            assert!(
                (row[2].as_f64().unwrap() - expected[lv][i][2].as_f64().unwrap()).abs() < 1e-15,
                "threshold level={lv} rank={}",
                i + 1
            );
        }
    }
    assert_eq!(threshold(1_000_000, 62, 62), 4000);
    assert!(threshold(1_000_000, 18, 62) < 4000);
}

#[test]
fn daily_reward_cap_and_ledger_match_public_card_vip_and_vietnam_midnight_contract() {
    let (state, db, _) = fixture();
    let paid: Vec<_> = state.mechanics_raw["vipLevels"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|v| v["need"].as_i64())
        .collect();
    let expected = source(&format!(
        "import * as c from './web/src/game/data/contentRef.js';import * as l from './web/src/game/data/liveops.js';const paid={};console.log(JSON.stringify(paid.map(p=>[c.E(false,l.in(p).bossExtra),c.E(true,l.in(p).bossExtra)])));",
        json!(paid)
    ));
    for (i, paid) in paid.into_iter().enumerate() {
        for card in [false, true] {
            let mut ch = db.characters[&1].clone();
            ch["wallet"] = json!({"topupVnd":paid,"vip":99,"bossExtra":999});
            ch["effects"] = if card {
                json!([{"id":"theSanBoss","ends":now()+1}])
            } else {
                json!([])
            };
            assert_eq!(
                reward_cap(&state, &ch, now()),
                expected[i][usize::from(card)],
                "paid={paid} card={card}"
            );
            if card {
                assert_eq!(
                    reward_cap(&state, &ch, now() + 1),
                    expected[i][0],
                    "expired card must not extend the cap"
                );
            }
        }
    }
    let times = [
        at("2026-11-29T23:59:59.999+07:00"),
        at("2026-11-30T00:00:00+07:00"),
    ];
    let original = json!({"bossDay":{"day":"2026-11-29","n":{"worldBoss":2,"otherBoss":7},"g":11}});
    let expected = source(&format!(
        "import * as c from './web/src/game/data/contentRef.js';const ch={};console.log(JSON.stringify({}.map(t=>{{const before=c.O(ch,'worldBoss',t);c.A(ch,'worldBoss',t);return [before,c.D(ch,'worldBoss',t),structuredClone(ch.bossDay)]}})));",
        original, json!(times)
    ));
    let mut ch = original;
    for (i, time) in times.into_iter().enumerate() {
        let used = reward_used(&ch, "worldBoss", time).unwrap();
        assert_eq!(used, expected[i][0]);
        record_reward(&mut ch, "worldBoss", used, time);
        assert_eq!(
            (3 - reward_used(&ch, "worldBoss", time).unwrap()).max(0),
            expected[i][1]
        );
        assert_eq!(ch["bossDay"], expected[i][2]);
    }
}

#[test]
fn daily_quota_is_shared_across_bosses_and_lines_without_blocking_helping_damage() {
    let (state, mut db, _) = fixture();
    let mut bosses: Vec<(String, String)> = state
        .maps
        .iter()
        .flat_map(|(map, def)| {
            def["spawns"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(|spawn| {
                    let kind = spawn["monster"].as_str()?;
                    is_kind(&state, kind).then(|| (map.clone(), kind.to_owned()))
                })
        })
        .collect();
    bosses.sort();
    bosses.dedup();
    assert_eq!(bosses.len(), 5, "cover every current source world boss");
    for (i, (map, kind)) in bosses.iter().enumerate() {
        assert_eq!(state.monsters_catalog[kind]["capKey"], "worldBoss");
        let monster = kill_in_map(
            &state,
            &mut db,
            map,
            kind,
            (i + 1) as u32,
            1,
            now() + i as i64,
        );
        let book = load(&db).unwrap();
        let receipt = &book.rounds[&key(map, kind, window(now()).start)].receipts[&1];
        assert!(receipt.qualified);
        assert_eq!(receipt.capped, i >= 3);
        assert_eq!(receipt.rolls, if i < 3 { 3 } else { 0 });
        assert_eq!(receipt.limited_rolls, 3);
        if i >= 3 {
            assert!(receipt
                .items
                .iter()
                .all(|item| state.monsters_catalog[kind]["drops"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|row| row["rare"] == true && row["item"] == item["id"])));
        }
        assert_eq!(receipt.tu_vi == 0, i >= 3);
        assert_eq!(
            reward_used(&db.characters[&1], "worldBoss", now()).unwrap(),
            (i + 1).min(3) as i64
        );
        assert_eq!(normal_mail_count(&db.characters[&1]), (i + 1).min(3));
        let before = db.characters[&1].clone();
        let mut stale = monster;
        assert_eq!(
            monster_damage(
                &state,
                &mut db,
                map,
                "",
                1,
                &mut stale,
                i64::MAX,
                now() + 10
            )
            .unwrap(),
            Some(0)
        );
        assert_eq!(
            db.characters[&1], before,
            "a replay cannot consume quota or issue mail"
        );
    }
    assert_eq!(
        db.characters[&1]["record"]["bosses"], 5,
        "capped players can still help defeat bosses"
    );
    let (map, kind) = &bosses[0];
    kill_in_map(
        &state,
        &mut db,
        map,
        kind,
        9,
        1,
        at("2026-11-30T00:30:00+07:00"),
    );
    assert_eq!(
        db.characters[&1]["bossDay"],
        json!({"day":"2026-11-30","n":{"worldBoss":1}})
    );
    assert_eq!(normal_mail_count(&db.characters[&1]), 4);
}

#[test]
fn only_qualified_unspent_rewards_consume_quota_and_bad_current_ledgers_fail_closed() {
    let (state, mut db, first) = fixture();
    let mut monster = boss(&first);
    let max = monster.max_hp;
    hit(&state, &mut db, &mut monster, 1, 1, now());
    hit(&state, &mut db, &mut monster, 2, max, now() + 1);
    assert!(db.characters[&1]["bossDay"].is_null());
    assert_eq!(
        reward_used(&db.characters[&2], "worldBoss", now()).unwrap(),
        1
    );
    assert_eq!(
        reward_used(
            &json!({"bossDay":{"day":"2026-11-29","n":{"worldBoss":-1}}}),
            "worldBoss",
            now()
        )
        .is_err(),
        true
    );
    assert!(reward_used(
        &json!({"bossDay":{"day":"2026-11-29","n":[]}}),
        "worldBoss",
        now()
    )
    .is_err());
    assert!(reward_used(&json!({"bossDay":"broken"}), "worldBoss", now()).is_err());
}

#[test]
fn active_card_and_paid_vip_extend_quota_but_expiry_cannot_restore_spent_claims() {
    let (state, mut db, _) = fixture();
    let paid = state.mechanics_raw["vipLevels"]
        .as_array()
        .unwrap()
        .iter()
        .find(|tier| tier["bossExtra"] == 1)
        .unwrap()["need"]
        .as_i64()
        .unwrap();
    let expired = at("2026-11-29T16:30:00+07:00");
    let ch = db.characters.get_mut(&1).unwrap();
    ch["wallet"] = json!({"topupVnd":paid});
    ch["bossDay"] = json!({"day":"2026-11-29","n":{"worldBoss":3}});
    ch["effects"] = json!([{"id":"theSanBoss","until":expired}]);
    for (t, used, mail) in [
        (now(), 4, 1),
        (at("2026-11-29T14:30:00+07:00"), 5, 2),
        (expired, 5, 2),
    ] {
        kill_in_map(&state, &mut db, "huyetTrach", "huyetNguyetMaTon", 1, 1, t);
        assert_eq!(
            reward_used(&db.characters[&1], "worldBoss", t).unwrap(),
            used
        );
        assert_eq!(normal_mail_count(&db.characters[&1]), mail);
    }
    db.characters.get_mut(&1).unwrap()["effects"] = json!([{"id":"theSanBoss","until":now()+DAY}]);
    for (t, used, mail) in [
        (at("2026-11-29T17:30:00+07:00"), 6, 3),
        (at("2026-11-29T21:30:00+07:00"), 6, 3),
    ] {
        kill_in_map(&state, &mut db, "huyetTrach", "huyetNguyetMaTon", 1, 1, t);
        assert_eq!(
            reward_used(&db.characters[&1], "worldBoss", t).unwrap(),
            used
        );
        assert_eq!(normal_mail_count(&db.characters[&1]), mail);
    }
}

#[test]
fn ordinary_raw_drop_filter_matches_all_public_worldboss_catalog_entries() {
    let source_rows=source("import * as m from './web/src/game/data/maps.js';import * as d from './web/src/game/data/activityDrops.js';console.log(JSON.stringify(m.h.filter(x=>x.worldBoss).flatMap(b=>b.drops.map(x=>[b.id,x.item,d.T('worldBoss',x.item),!!x.rare]))));");
    for row in source_rows.as_array().unwrap() {
        let id = row[1].as_str().unwrap();
        assert_eq!(catalog_drop_allowed(id), row[2].as_bool().unwrap(), "{id}");
        if catalog_drop_allowed(id) {
            assert_eq!(row[3], true, "limited rows must not enter normal loot");
        }
    }
}

#[test]
fn independent_gear_rolls_keep_quality_affixes_sockets_and_unbound_mail_payloads() {
    let (state, db, _) = fixture();
    let book = load(&db).unwrap();
    let r = book.rounds.values().next().unwrap();
    let member = Contributor {
        damage: r.max_hp,
        level: 18,
        sect: "thaiHu".into(),
        first: now(),
        guild: None,
    };
    let items = reward_items(
        &state,
        &db.characters[&1],
        r,
        &member,
        1,
        now(),
        &mut || 0.99999,
    )
    .unwrap();
    assert_eq!(items.len(), 3);
    for item in items {
        assert_eq!(item["id"], "pendant_5");
        assert_eq!(item["q"], 5);
        assert_eq!(item["bound"], false);
        assert_eq!(item["locked"], true);
        assert_eq!(item["sock"], json!([""]));
        assert_eq!(item["aff"].as_array().unwrap().len(), 5);
        let mut keys = std::collections::HashSet::new();
        assert!(item["aff"]
            .as_array()
            .unwrap()
            .iter()
            .all(|line| keys.insert(line[0].as_str().unwrap())));
    }
    let high = Contributor {
        level: 62,
        ..member
    };
    let items = reward_items(&state, &db.characters[&1], r, &high, 1, now(), &mut || {
        0.99999
    })
    .unwrap();
    let material = items.iter().find(|item| item["id"] == "honTinh").unwrap();
    assert_eq!(material["qty"], 17);
    assert_eq!(
        material["bound"], false,
        "mail defaults must not silently bind worldBoss material"
    );
}

#[test]
fn shared_hp_clips_stale_lines_and_individual_mail_is_ranked_once() {
    let (state, mut db, first) = fixture();
    let mut second = room(2);
    sync_room(&state, &mut db, &mut second, now()).unwrap();
    let mut a = boss(&first);
    let mut b = boss(&second);
    let max = a.max_hp;
    assert_eq!(hit(&state, &mut db, &mut a, 1, max / 2, now()), max / 2);
    assert_eq!(hit(&state, &mut db, &mut b, 2, max / 3, now() + 1), max / 3);
    assert_eq!(
        b.hp,
        max - max / 2 - max / 3,
        "line2 cannot use its stale full HP"
    );
    assert_eq!(
        hit(&state, &mut db, &mut a, 3, max / 10, now() + 2),
        max / 10
    );
    assert_eq!(hit(&state, &mut db, &mut a, 4, 1, now() + 3), 1);
    let remainder = max - max / 2 - max / 3 - max / 10 - 1;
    assert_eq!(
        hit(&state, &mut db, &mut b, 5, i64::MAX, now() + 4),
        remainder
    );
    assert_eq!(b.hp, 0);
    let book = load(&db).unwrap();
    let r = book.rounds.values().next().unwrap();
    assert!(r.settled);
    assert_eq!(r.contributors.values().map(|m| m.damage).sum::<i64>(), max);
    for (aid, rank, rolls) in [(1, 1, 3), (2, 2, 2), (3, 3, 2), (5, 4, 1)] {
        let receipt = &r.receipts[&aid];
        assert!(receipt.qualified);
        assert_eq!(receipt.rank, rank);
        assert_eq!(receipt.rolls, rolls);
        let mail = &db.characters[&aid]["mail"][0];
        assert_eq!(mail["tuVi"], cultivation(18, rank_kills(rank)));
        assert_eq!(
            mail["items"]
                .as_array()
                .unwrap()
                .iter()
                .filter(
                    |v| state.items_catalog[v["id"].as_str().unwrap()]["kind"] == "gear"
                        && state.items_catalog[v["id"].as_str().unwrap()]["set"].is_null()
                        && state.items_catalog[v["id"].as_str().unwrap()]["unique"] != true
                )
                .count(),
            rolls
        );
        assert!(mail["items"].as_array().unwrap().iter().all(|v| state
            .items_catalog
            .contains_key(v["id"].as_str().unwrap())
            && v["bound"] == false));
    }
    assert!(!r.receipts[&4].qualified);
    assert!(db.characters[&4]["mail"].as_array().unwrap().is_empty());
    let before = db.characters.clone();
    assert_eq!(hit(&state, &mut db, &mut a, 1, i64::MAX, now() + 5), 0);
    assert_eq!(db.characters, before);
    assert_eq!(
        view_in_db(&state, &db, "huyetTrach", &a.kind, now() + 5).unwrap()["alive"],
        false
    );
}

#[test]
fn withdrawal_grants_nothing_and_next_schedule_recreates_clean_projection() {
    let (state, mut db, mut current) = fixture();
    let mut m = boss(&current);
    let dmg = m.max_hp / 2;
    hit(&state, &mut db, &mut m, 1, dmg, now());
    let before = db.characters.clone();
    current.monsters.clear();
    let end = window(now()).end;
    sync_room(&state, &mut db, &mut current, end).unwrap();
    assert!(current.monsters.is_empty());
    assert_eq!(db.characters, before);
    let book = load(&db).unwrap();
    let r = book.rounds.values().next().unwrap();
    assert_eq!(r.outcome, "withdraw");
    assert!(r.receipts.is_empty());
    assert_eq!(hit(&state, &mut db, &mut m, 1, i64::MAX, end), 0);
    let next = window(end).start;
    sync_room(&state, &mut db, &mut current, next).unwrap();
    let fresh = boss(&current);
    assert_eq!(fresh.hp, fresh.max_hp);
    assert_ne!(fresh.id, m.id);
    assert!(fresh.effects.is_empty());
    assert!(fresh.damage_contributors.is_empty());
    assert_eq!(load(&db).unwrap().rounds.len(), 2);
}

#[test]
fn projection_cleanup_cannot_restore_health_and_instances_are_protected() {
    let (state, mut db, mut current) = fixture();
    let mut m = boss(&current);
    let before = m.hp;
    hit(&state, &mut db, &mut m, 1, 123, now());
    current.monsters.clear();
    sync_room(&state, &mut db, &mut current, now() + 1).unwrap();
    assert_eq!(boss(&current).hp, before - 123);
    current.room_id = "room_huyetTrach_personal_1".into();
    sync_room(&state, &mut db, &mut current, now() + 1).unwrap();
    assert!(current.monsters.is_empty());
    assert_eq!(
        monster_damage(
            &state,
            &mut db,
            "huyetTrach",
            "personal",
            1,
            &mut m,
            100,
            now()
        )
        .unwrap(),
        Some(0)
    );
}

#[test]
fn old_history_is_bounded_without_replaying_rewards_and_other_maps_skip_the_ledger() {
    let (state, mut db, mut current) = fixture();
    let mut book = load(&db).unwrap();
    let mut old = book.rounds.values().next().unwrap().clone();
    old.start -= 8 * DAY;
    old.end -= 8 * DAY;
    old.settled = true;
    let old_key = key(&old.map, &old.kind, old.start);
    book.rounds.insert(old_key.clone(), old);
    save(&mut db, &book).unwrap();
    sync_room(&state, &mut db, &mut current, now()).unwrap();
    assert!(!load(&db).unwrap().rounds.contains_key(&old_key));
    assert_eq!(load(&db).unwrap().rounds.len(), 1);
    db.liveops_state
        .insert(KEY.into(), json!({"rounds":"corrupted"}));
    current.map_id = "vanKhe".into();
    current.room_id = "room_vanKhe_1".into();
    assert!(!sync_room(&state, &mut db, &mut current, now()).unwrap());
    let view = view_in_db(&state, &db, "huyetTrach", "huyetNguyetMaTon", now()).unwrap();
    assert_eq!(
        view["alive"], false,
        "bad ledger must never fall back to a free live boss"
    );
}

#[test]
fn authoritative_guard_rejects_stale_sessions_dead_players_and_wrong_locations() {
    let (state, mut db, mut current) = fixture();
    let m = boss(&current);
    let (tx, _rx) = tokio::sync::mpsc::unbounded_channel();
    let mut player = test_support::player(1, tx);
    player.session_id = "session-1".into();
    current.players.insert("session-1".into(), player);
    assert_eq!(
        allow_monster_damage(&state, &db, &current, 1, &m.id, now()),
        Some(true)
    );
    state.active_sessions.insert(1, "replacement".into());
    assert_eq!(
        allow_monster_damage(&state, &db, &current, 1, &m.id, now()),
        Some(false)
    );
    state.active_sessions.insert(1, "session-1".into());
    current.players.get_mut("session-1").unwrap().dead_at = now();
    assert_eq!(
        allow_monster_damage(&state, &db, &current, 1, &m.id, now()),
        Some(false)
    );
    current.players.get_mut("session-1").unwrap().dead_at = 0;
    db.characters.get_mut(&1).unwrap()["map"] = json!("vanKhe");
    assert_eq!(
        allow_monster_damage(&state, &db, &current, 1, &m.id, now()),
        Some(false)
    );
    let mut forged = m.clone();
    assert_eq!(
        monster_damage(&state, &mut db, "vanKhe", "", 1, &mut forged, 100, now()).unwrap(),
        Some(0)
    );
    db.characters.get_mut(&1).unwrap()["map"] = json!("huyetTrach");
    forged.id = "forged-world-boss".into();
    assert_eq!(hit(&state, &mut db, &mut forged, 1, 100, now()), 0);
    state.active_sessions.remove(&1);
    let mut actual = m;
    assert_eq!(hit(&state, &mut db, &mut actual, 1, 100, now()), 0);
}

#[tokio::test]
async fn storage_failure_rolls_back_last_quota_claim_and_restart_keeps_the_daily_cap() {
    let (mut state, mut db, mut current) = fixture();
    for row in Arc::get_mut(&mut state)
        .unwrap()
        .monsters_catalog
        .get_mut("huyetNguyetMaTon")
        .unwrap()["drops"]
        .as_array_mut()
        .unwrap()
    {
        if row["rare"] == true {
            row["chance"] = json!(1.);
        }
    }
    db.full_realm_opening = true;
    db.guilds
        .push(json!({"id":"durableGuild","members":[{"aid":1,"since":now()-DAY}]}));
    db.characters.get_mut(&1).unwrap()["guild"] = json!("durableGuild");
    db.characters.get_mut(&1).unwrap()["bossDay"] = json!({"day":"2026-11-29","n":{"worldBoss":2}});
    let mut seeded = load(&db).unwrap();
    let ledger = seeded.loot.entry(1).or_default();
    for unique in ["u_huyetNguyet", "u_nguyetAn"] {
        ledger.pity.insert(format!("huyetNguyetMaTon:{unique}"), 49);
    }
    save(&mut db, &seeded).unwrap();
    *state.db.write().await = db;
    state.save_db().await.unwrap();
    let before = state.db.read().await.clone();
    let m = boss(&current);
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    tokio::fs::create_dir(&blocked).await.unwrap();
    let attempt = crate::ws::commit_room_change(&state, &mut current, |db, pending| {
        let monster = pending.monsters.get_mut(&m.id).unwrap();
        monster_damage(&state, db, "huyetTrach", "", 1, monster, i64::MAX, now())
    })
    .await;
    assert!(attempt.is_err());
    assert_eq!(*state.db.read().await, before);
    assert_eq!(current.monsters[&m.id].hp, m.max_hp);
    tokio::fs::remove_dir(&blocked).await.unwrap();
    crate::ws::commit_room_change(&state, &mut current, |db, pending| {
        let monster = pending.monsters.get_mut(&m.id).unwrap();
        monster_damage(&state, db, "huyetTrach", "", 1, monster, i64::MAX, now())
    })
    .await
    .unwrap();
    assert_eq!(current.monsters[&m.id].hp, 0);
    let committed = state.db.read().await.clone();
    let committed_pity = serde_json::to_value(&load(&committed).unwrap().loot).unwrap();
    assert!(load(&committed).unwrap().loot[&1]
        .pity
        .values()
        .all(|n| *n <= 2));
    assert_eq!(committed.characters[&1]["pity"]["u_huyetNguyet"], 0);
    assert_eq!(committed.characters[&1]["pity"]["u_nguyetAn"], 0);
    assert_eq!(
        committed.liveops_state["guild:auction:v1"]["lots"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    let committed_items = committed.characters[&1]["mail"][0]["items"]
        .as_array()
        .unwrap();
    assert!(committed_items
        .iter()
        .any(|item| item["id"] == "u_huyetNguyet_thaiHu"));
    assert!(committed_items
        .iter()
        .any(|item| item["id"] == "u_nguyetAn"));
    assert_eq!(
        committed_items
            .iter()
            .filter(|item| state.monsters_catalog[&m.kind]["drops"]
                .as_array()
                .unwrap()
                .iter()
                .any(|row| row["rare"] == true && row["item"] == item["id"]))
            .count(),
        15
    );
    assert_eq!(
        state.db.read().await.characters[&1]["bossDay"],
        json!({"day":"2026-11-29","n":{"worldBoss":3}}),
        "quota and reward mail commit together after the failed attempt"
    );
    assert_eq!(
        state.db.read().await.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    let reloaded = AppState::load(state.base_dir.clone()).unwrap();
    let mut restarted = room(2);
    let mut db = reloaded.db.write().await;
    assert_eq!(
        serde_json::to_value(&load(&db).unwrap().loot).unwrap(),
        committed_pity
    );
    assert_eq!(
        db.liveops_state["guild:auction:v1"],
        committed.liveops_state["guild:auction:v1"]
    );
    sync_room(&reloaded, &mut db, &mut restarted, now() + 1).unwrap();
    assert_eq!(
        view_in_db(&reloaded, &db, "huyetTrach", &m.kind, now() + 1).unwrap()["alive"],
        false
    );
    assert_eq!(normal_mail_count(&db.characters[&1]), 1);
    assert_eq!(
        reward_used(&db.characters[&1], "worldBoss", now() + 1).unwrap(),
        3
    );
    reloaded.active_sessions.insert(1, "restarted".into());
    kill_in_map(
        &reloaded,
        &mut db,
        "huyetTrach",
        &m.kind,
        2,
        1,
        window(window(now()).end).start,
    );
    assert_eq!(
        reward_used(&db.characters[&1], "worldBoss", now() + 1).unwrap(),
        3,
        "restart cannot restore spent quota before the next boss round"
    );
    assert_eq!(normal_mail_count(&db.characters[&1]), 1);
}

#[tokio::test]
async fn world_boss_forged_dot_reward_cannot_enter_generic_kill_pipeline() {
    let (state, db, _) = fixture();
    *state.db.write().await = db;
    let before = state.db.read().await.characters[&1].clone();
    let result = super::super::combat::grant_dot_kill(
        &state,
        super::super::combat::DotKill {
            monster_id: "forged".into(),
            kind: "huyetNguyetMaTon".into(),
            is_boss: true,
            tu_vi: 999999,
            linh_thach: (99999, 99999),
            drops: vec![json!({"item":"hoiKhiDan","chance":1.,"qty":[999,999]})],
            gear_drop: None,
            killer_account_id: 1,
            killer_name: "Player1".into(),
            damage_contributors: HashMap::new(),
        },
    )
    .await;
    assert!(result.is_none());
    assert_eq!(state.db.read().await.characters[&1], before);
}
