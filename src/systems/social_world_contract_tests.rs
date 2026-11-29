use super::*;

type Receiver = mpsc::UnboundedReceiver<String>;

async fn fixture() -> (
    Arc<AppState>,
    Vec<mpsc::UnboundedSender<String>>,
    Vec<Receiver>,
) {
    let state = crate::state::test_support::state();
    let room = state.get_or_create_room("vanKhe", 1).await;
    let mut senders = vec![];
    let mut receivers = vec![];
    for (id, n, realm, layer, friend) in [(1, "Master", 2, 2, "Beta"), (2, "Beta", 1, 2, "Master")]
    {
        let (tx, rx) = mpsc::unbounded_channel();
        let sid = format!("social-contract-{id}");
        state.active_sessions.insert(id, sid.clone());
        let mut player = crate::state::test_support::player(id, tx.clone());
        player.session_id = sid.clone();
        player.name = n.to_owned();
        room.write().await.players.insert(sid, player);
        state.db.write().await.characters.insert(id, json!({
            "name":n,"sect":"thaiHu","realm":realm,"layer":layer,
            "appearance":{"gender":"nam"},"friends":[{"name":friend,"intimacy":520}],
            "partner":null,"mentor":{"master":null,"seek":false,"cd":0},
            "map":"vanKhe","instance":"","x":11.5,"y":16.5,"hp":500,
            "stats":{"maxHp":500},"inventory":[{"id":"nhanDongTam","uid":format!("ring-{id}"),"qty":1}],
            "linhThach":1_000_000,"wallet":{"ngoc":0,"khoa":0}
        }));
        senders.push(tx);
        receivers.push(rx);
    }
    state.save_db().await.unwrap();
    (state, senders, receivers)
}

fn drain(rx: &mut Receiver) -> Vec<Value> {
    std::iter::from_fn(|| rx.try_recv().ok())
        .map(|raw| serde_json::from_str(&raw).unwrap())
        .collect()
}

fn data<'a>(packets: &'a [Value], kind: &str) -> &'a Value {
    &packets
        .iter()
        .rev()
        .find(|packet| packet["type"] == kind)
        .unwrap_or_else(|| panic!("Missing {kind}: {packets:?}"))["data"]
}

#[tokio::test]
async fn native_bounty_and_mentor_controls_receive_committed_views_for_both_sides() {
    let (state, tx, mut rx) = fixture().await;
    assert!(
        handle(
            &state,
            1,
            &tx[0],
            "bountyPost",
            &json!({"name":"Beta","tier":0})
        )
        .await
    );
    let a = drain(&mut rx[0]);
    let b = drain(&mut rx[1]);
    assert_eq!(data(&a, "bounties")["list"][0]["mine"], true);
    assert_eq!(data(&b, "bounties")["list"][0]["mine"], false);
    handle(&state, 1, &tx[0], "mentorSeek", &json!({"on":true})).await;
    assert_eq!(data(&drain(&mut rx[0]), "me")["mentorSeek"], true);
    handle(&state, 1, &tx[0], "mentorAsk", &json!({"name":"Beta"})).await;
    drain(&mut rx[0]);
    drain(&mut rx[1]);
    handle(
        &state,
        2,
        &tx[1],
        "inviteReply",
        &json!({"kind":"mentor","from":"Master","accept":true}),
    )
    .await;
    assert_eq!(
        data(&drain(&mut rx[0]), "friends")["list"][0]["mentor"],
        "pupil"
    );
    assert_eq!(
        data(&drain(&mut rx[1]), "friends")["list"][0]["mentor"],
        "master"
    );
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    assert_eq!(
        restored.db.read().await.characters[&2]["mentor"]["master"],
        1
    );
    handle(&state, 2, &tx[1], "mentorLeave", &json!({"name":"Master"})).await;
    for receiver in &mut rx {
        assert!(data(&drain(receiver), "friends")["list"][0]["mentor"].is_null());
    }
}

#[tokio::test]
async fn native_partner_controls_commit_day_anniversary_ring_and_leave_views() {
    let (state, tx, mut rx) = fixture().await;
    state
        .mutate_persisted(|db| {
            db.characters.get_mut(&1).unwrap()["inventory"][0] =
                json!({"id":"nhanKimDuyen","uid":"ring-1","qty":2});
            Ok(())
        })
        .await
        .unwrap();
    handle(
        &state,
        1,
        &tx[0],
        "partnerAsk",
        &json!({"name":"Beta","ring":"ring-1"}),
    )
    .await;
    for receiver in &mut rx {
        drain(receiver);
    }
    handle(
        &state,
        2,
        &tx[1],
        "inviteReply",
        &json!({"kind":"partner","from":"Master","accept":true}),
    )
    .await;
    for receiver in &mut rx {
        let packets = drain(receiver);
        assert!(data(&packets, "partner")["partner"]["name"].is_string());
        assert_eq!(data(&packets, "friends")["list"][0]["bond"], true);
        assert_eq!(data(&packets, "me")["partnerMs"]["got"], 0);
        assert_eq!(data(&packets, "me")["ring"]["tier"], 2);
    }
    handle(&state, 1, &tx[0], "partnerGift", &json!({})).await;
    let a = drain(&mut rx[0]);
    let b = drain(&mut rx[1]);
    assert_eq!(data(&a, "partner")["love"], 10);
    assert_eq!(data(&b, "partner")["love"], 10);
    assert_eq!(data(&a, "me")["partnerDay"]["gift"], true);
    let before_unearned = state.db.read().await.characters[&1].clone();
    handle(&state, 1, &tx[0], "partnerDaily", &json!({})).await;
    assert_eq!(state.db.read().await.characters[&1], before_unearned);
    assert!(drain(&mut rx[0])
        .iter()
        .all(|p| p["type"] != "me" && p["type"] != "partner"));
    let now = chrono::Utc::now().timestamp_millis();
    state
        .mutate_persisted(|db| {
            let ch = db.characters.get_mut(&1).unwrap();
            ch["svPartnerDailyNearAt"] = json!(now);
            for _ in 0..30 {
                super::super::super::social_relationships::record_partner_kill(ch, now);
            }
            ch["svPartner"]["since"] = json!(now - 100 * 86_400_000);
            Ok(())
        })
        .await
        .unwrap();
    handle(&state, 1, &tx[0], "partnerDaily", &json!({})).await;
    let a = drain(&mut rx[0]);
    assert_eq!(data(&a, "me")["partnerDay"]["done"], true);
    assert_eq!(data(&a, "partner")["love"], 40);
    handle(&state, 1, &tx[0], "ringUp", &json!({})).await;
    assert_eq!(data(&drain(&mut rx[0]), "me")["ring"]["lv"], 2);
    handle(&state, 1, &tx[0], "partnerMilestone", &json!({"i":2})).await;
    assert_eq!(data(&drain(&mut rx[0]), "me")["partnerMs"]["got"], 4);
    let restored = AppState::load(state.base_dir.clone()).unwrap();
    let db = restored.db.read().await;
    assert_eq!(db.characters[&1]["partnerMs"]["got"], 4);
    assert!(db.characters[&1]["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .any(|item| item["id"] == "nhanKimDuyen" && item["uid"] == "ring-1" && item["qty"] == 1));
    assert!(db.characters[&1]["inventory"]
        .as_array()
        .unwrap()
        .iter()
        .any(|item| item["id"] == "cuuCuuHong" && item["qty"] == 1));
    drop(db);
    for receiver in &mut rx {
        drain(receiver);
    }
    handle(&state, 1, &tx[0], "partnerLeave", &json!({})).await;
    for receiver in &mut rx {
        let packets = drain(receiver);
        assert!(data(&packets, "partner")["partner"].is_null());
        assert_eq!(data(&packets, "friends")["list"][0]["bond"], false);
        assert!(data(&packets, "me")["partnerDay"].is_null());
    }
}

#[tokio::test]
async fn native_partner_accept_failure_restores_both_sides_and_ring_then_retry_commits_once() {
    let (state, tx, mut rx) = fixture().await;
    handle(
        &state,
        1,
        &tx[0],
        "partnerAsk",
        &json!({"name":"Beta","ring":"ring-1"}),
    )
    .await;
    for receiver in &mut rx {
        drain(receiver);
    }
    let before = state.db.read().await.characters.clone();
    let saved = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    let accept = json!({"kind":"partner","from":"Master","accept":true});
    handle(&state, 2, &tx[1], "inviteReply", &accept).await;
    assert_eq!(state.db.read().await.characters, before);
    assert_eq!(
        std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
        saved
    );
    for receiver in &mut rx {
        assert!(drain(receiver)
            .iter()
            .all(|p| !matches!(p["type"].as_str(), Some("me" | "friends" | "partner"))));
    }
    std::fs::remove_dir(blocked).unwrap();
    handle(&state, 2, &tx[1], "inviteReply", &accept).await;
    for receiver in &mut rx {
        assert!(data(&drain(receiver), "partner")["partner"]["name"].is_string());
    }
    let committed = state.db.read().await.characters.clone();
    assert!(committed[&1]["inventory"].as_array().unwrap().is_empty());
    handle(&state, 2, &tx[1], "inviteReply", &accept).await;
    assert_eq!(state.db.read().await.characters, committed);
}

#[tokio::test]
async fn native_social_failed_saves_publish_no_success_and_preserve_both_characters() {
    let (state, tx, mut rx) = fixture().await;
    let before = state.db.read().await.characters.clone();
    let saved = std::fs::read(state.data_dir.join("runtime_db.json")).unwrap();
    let blocked = state.data_dir.join("runtime_db.json.tmp");
    std::fs::create_dir(&blocked).unwrap();
    for (cmd, args) in [
        ("bountyPost", json!({"name":"Beta","tier":0})),
        ("mentorSeek", json!({"on":true})),
        ("partnerAsk", json!({"name":"Beta","ring":"ring-1"})),
    ] {
        assert!(handle(&state, 1, &tx[0], cmd, &args).await);
        assert_eq!(state.db.read().await.characters, before);
        for receiver in &mut rx {
            assert!(drain(receiver).iter().all(|p| !matches!(
                p["type"].as_str(),
                Some("me" | "friends" | "partner" | "bounties" | "invite")
            )));
        }
        assert_eq!(
            std::fs::read(state.data_dir.join("runtime_db.json")).unwrap(),
            saved
        );
    }
    std::fs::remove_dir(blocked).unwrap();
}

#[test]
fn native_partner_day_rolls_over_caps_progress_and_migrates_legacy_flags() {
    let now = 1_800_000_000_000;
    let mut solo = json!({"partner":"Beta"});
    super::super::super::social_relationships::record_partner_kill(&mut solo, now);
    assert!(solo["partnerDay"].is_null());
    solo["svPartnerDailyNearAt"] = json!(now - 2001);
    super::super::super::social_relationships::record_partner_kill(&mut solo, now);
    assert!(solo["partnerDay"].is_null());
    let mut ch = json!({"partner":"Beta","svPartnerDailyNearAt":now,"svPartner":{"day":day(now),"gift":true,"daily":true}});
    for _ in 0..40 {
        super::super::super::social_relationships::record_partner_kill(&mut ch, now);
    }
    assert_eq!(
        ch["partnerDay"],
        json!({"day":day(now),"gift":true,"done":true,"kills":30})
    );
    ch["svPartnerDailyNearAt"] = json!(now + 86_400_000);
    super::super::super::social_relationships::record_partner_kill(&mut ch, now + 86_400_000);
    assert_eq!(
        ch["partnerDay"],
        json!({"day":day(now+86_400_000),"gift":false,"done":false,"kills":1})
    );
    ch["partner"] = Value::Null;
    let before = ch.clone();
    super::super::super::social_relationships::record_partner_kill(&mut ch, now + 86_400_000);
    assert_eq!(ch, before);
}
