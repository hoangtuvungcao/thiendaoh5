use super::*;
use crate::state::{test_support, AccountRecord};
use std::collections::HashMap;

async fn fixture(
    altar_owner: u64,
) -> (
    Arc<AppState>,
    PersistentDb,
    MapRoom,
    Vec<mpsc::UnboundedReceiver<String>>,
) {
    let state = test_support::state();
    let sample = state.get_or_create_room("bichThao", 1).await;
    let mut monster = sample
        .read()
        .await
        .monsters
        .values()
        .next()
        .unwrap()
        .clone();
    monster.id = "form-death-monster".into();
    monster.hp = 1;
    monster.max_hp = 1;
    monster.is_world_boss = false;
    monster.is_boss = false;
    monster.x = 12.;
    monster.y = 16.5;
    monster.effects.clear();
    monster.damage_contributors.clear();
    monster.respawn_at = 0;
    let mut room = MapRoom {
        room_id: "room_bichThao_1".into(),
        map_id: "bichThao".into(),
        line: 1,
        players: HashMap::new(),
        monsters: HashMap::from([(monster.id.clone(), monster)]),
        zones: HashMap::new(),
        next_short_n: 4,
        skill_pulses: vec![],
        arena: None,
    };
    let mut db = PersistentDb::default();
    let mut receivers = Vec::new();
    for aid in 1..=3 {
        let sid = format!("form-death-{aid}");
        let name = format!("FormDeath{aid}");
        let sect = if aid == 2 { "thaiHu" } else { "biNgan" };
        let mut ch = state
            .build_new_character(aid, &name, sect, &json!({}), "tho")
            .await;
        ch["map"] = json!("bichThao");
        ch["instance"] = json!("");
        ch["line"] = json!(1);
        ch["realm"] = json!(2);
        ch["layer"] = json!(1);
        ch["hp"] = json!(500);
        ch["skills"]["bn_vanHon"] = json!(1);
        ch["stats"] = json!({"maxHp":1000,"maxMp":1000,"patk":100,"matk":100,"range":6});
        ch["pk"] = json!({"mode":"party"});
        ch["party"] = json!(if aid == 3 { "enemy" } else { "couple" });
        if aid < 3 {
            ch["partner"] = json!(format!("FormDeath{}", 3 - aid));
            ch["svPartner"] = json!({"since":1,"love":100});
        }
        let (tx, rx) = mpsc::unbounded_channel();
        receivers.push(rx);
        let mut player = test_support::player(aid, tx);
        player.session_id = sid.clone();
        player.name = name.clone();
        player.sect = sect.into();
        player.realm = 2;
        player.hp = 500;
        player.max_hp = 1000;
        player.x = 12.;
        player.y = 16.5;
        db.accounts.insert(
            name.clone(),
            AccountRecord {
                id: aid,
                username: name,
                password: String::new(),
                token: player.auth_token.clone(),
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.active_sessions.insert(aid, sid.clone());
        room.players.insert(sid, player);
        db.characters.insert(aid, ch);
    }
    let sid = format!("form-death-{altar_owner}");
    super::super::combat::schedule_skill_zone(
        &mut room,
        &sid,
        altar_owner,
        "bn_duongHon",
        &state.skills_catalog["bn_duongHon"],
        1,
        12.,
        16.5,
        Utc::now().timestamp_millis(),
        &db.characters[&altar_owner],
    );
    assert_eq!(room.skill_pulses.len(), 1);
    (state, db, room, receivers)
}

fn waters(room: &MapRoom) -> i64 {
    room.skill_pulses[0].definition.as_ref().unwrap()["_altarState"]["waters"]
        .as_i64()
        .unwrap()
}

#[tokio::test]
async fn phap_tuong_monster_deaths_water_altar_and_count_hunt_once_including_special_rewards() {
    for special_reward in [false, true] {
        let (state, mut db, mut room, _receivers) = fixture(1).await;
        let now = Utc::now().timestamp_millis();
        room.monsters
            .get_mut("form-death-monster")
            .unwrap()
            .is_world_boss = special_reward;
        let source = room.players["form-death-1"].clone();
        let ch = db.characters[&1].clone();
        let mut events = Vec::new();
        let mut kills = Vec::new();
        for _ in 0..2 {
            strike(
                &state,
                &mut db,
                &mut room,
                &source,
                &ch,
                form("bachHo").unwrap(),
                &Talents::default(),
                "form-death-monster",
                1.,
                Some(json!({"id":"slow","chance":0})),
                now,
                1.,
                &mut events,
                &mut kills,
            )
            .unwrap();
        }
        assert_eq!(room.monsters["form-death-monster"].hp, 0);
        assert_eq!(waters(&room), 1);
        assert_eq!(db.characters[&1]["svPartner"]["love"], 101);
        assert_eq!(db.characters[&2]["svPartner"]["love"], 101);
        assert_eq!(room.players["form-death-2"].hp, 516);
        assert_eq!(kills.len(), usize::from(!special_reward));
        let cfg = state.config.read().await.clone();
        reward_kills(&state, &mut db, &room, kills, &cfg).unwrap();
        assert_eq!(db.characters[&1]["svPartner"]["love"], 101);
        assert_eq!(db.characters[&2]["svPartner"]["love"], 101);
    }
}

#[tokio::test]
async fn phap_tuong_player_kill_records_player_provenance_and_waters_altar_once() {
    let (state, mut db, mut room, _receivers) = fixture(1).await;
    let now = Utc::now().timestamp_millis();
    room.players.get_mut("form-death-3").unwrap().hp = 1;
    db.characters.get_mut(&3).unwrap()["hp"] = json!(1);
    db.characters.get_mut(&3).unwrap()["svDeath"] = json!({"at":now-100,"kind":"monster"});
    let source = room.players["form-death-1"].clone();
    let ch = db.characters[&1].clone();
    let mut events = Vec::new();
    for _ in 0..2 {
        strike_player(
            &state,
            &mut db,
            &mut room,
            &source,
            &ch,
            form("bachHo").unwrap(),
            &Talents::default(),
            "form-death-3",
            1.,
            Some(json!({"id":"slow","chance":0})),
            now,
            &mut events,
            true,
        )
        .unwrap();
    }
    assert_eq!(room.players["form-death-3"].dead_at, now);
    assert_eq!(db.characters[&3]["svDeath"]["kind"], "player");
    assert_eq!(db.characters[&3]["svDeath"]["at"], now);
    assert_eq!(db.characters[&3]["svDeath"]["map"], "bichThao");
    assert_eq!(db.characters[&3]["hp"], 0);
    assert_eq!(waters(&room), 1);
    assert_eq!(room.players["form-death-2"].hp, 516);
}

#[tokio::test]
async fn phap_tuong_reflection_death_records_player_provenance_for_enemy_altar() {
    let (state, mut db, mut room, _receivers) = fixture(3).await;
    let now = Utc::now().timestamp_millis();
    room.players.get_mut("form-death-1").unwrap().hp = 1;
    room.players.get_mut("form-death-3").unwrap().hp = 1000;
    db.characters.get_mut(&1).unwrap()["hp"] = json!(1);
    db.characters.get_mut(&3).unwrap()["hp"] = json!(1000);
    db.characters.get_mut(&3).unwrap()["stats"]["reflect"] = json!(1.);
    let source = room.players["form-death-1"].clone();
    let ch = db.characters[&1].clone();
    let mut events = Vec::new();
    strike_player(
        &state,
        &mut db,
        &mut room,
        &source,
        &ch,
        form("bachHo").unwrap(),
        &Talents::default(),
        "form-death-3",
        1.,
        Some(json!({"id":"slow","chance":0})),
        now,
        &mut events,
        true,
    )
    .unwrap();
    assert_eq!(room.players["form-death-1"].dead_at, now);
    assert_eq!(db.characters[&1]["svDeath"]["kind"], "player");
    assert_eq!(db.characters[&1]["svDeath"]["at"], now);
    assert_eq!(db.characters[&1]["hp"], 0);
    assert_eq!(waters(&room), 1);
    assert_eq!(room.players["form-death-3"].hp, 916);
}
