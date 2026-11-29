//! Room admission for the paid, private sect testing stage. Persistent changes
//! commit before leaving the source room or publishing travel/character state.
use super::*;

/// Reserved server-owned identities, rather than a visual monster kind, keep
/// practice kills out of every reward path even if a catalog changes later.
pub(crate) fn is_training_dummy(id: &str) -> bool {
    id.strip_prefix("sect_trial_dummy:")
        .is_some_and(|element| ["kim", "moc", "thuy", "hoa", "tho"].contains(&element))
}

/// Local trial rules: five stationary elemental targets, 100,000 HP each,
/// zero defense and a one-second respawn. Reuse Thi Quỷ's existing client art;
/// these are private practice targets and never award kills, loot or energy.
pub(super) fn seed_room(state: &AppState) -> std::collections::HashMap<String, MonsterInstance> {
    let kind = if state.monsters_catalog.contains_key("thiQuy") {
        "thiQuy"
    } else {
        // The normal SQL catalog contains Thi Quỷ. A reduced test/custom
        // catalog must still use a real client-known visual, never a fake ID.
        let mut kinds: Vec<_> = state.monsters_catalog.keys().map(String::as_str).collect();
        kinds.sort_unstable();
        let Some(kind) = kinds.first().copied() else {
            return Default::default();
        };
        kind
    };
    ["kim", "moc", "thuy", "hoa", "tho"]
        .into_iter()
        .enumerate()
        .map(|(i, element)| {
            let id = format!("sect_trial_dummy:{element}");
            let x = 8.5 + 5.0 * i as f64;
            let y = 14.5;
            let dummy = MonsterInstance {
                id: id.clone(),
                kind: kind.into(),
                element: element.into(),
                behavior: "passive".into(),
                is_boss: false,
                is_world_boss: false,
                is_elite: false,
                x,
                y,
                spawn_x: x,
                spawn_y: y,
                spawn_w: 0.0,
                spawn_h: 0.0,
                patrol_x: x,
                patrol_y: y,
                next_patrol_at: i64::MAX,
                hp: 100_000,
                max_hp: 100_000,
                atk: 0,
                def: 0,
                speed: 0.0,
                range: 0.0,
                aggro_range: 0.0,
                attack_ms: i64::MAX,
                respawn_ms: 1000,
                tu_vi: 0,
                linh_thach: (0, 0),
                drops: Vec::new(),
                gear_drop: None,
                loot_drop: None,
                abilities: Vec::new(),
                boss_phases: Vec::new(),
                triggered_phases: Vec::new(),
                ability_cooldowns: Default::default(),
                damage_contributors: Default::default(),
                pending_telegraph: None,
                enraged: false,
                action: "idle".into(),
                target_session: None,
                last_attack_at: 0,
                respawn_at: 0,
                last_killer: String::new(),
                effects: Default::default(),
            };
            (id, dummy)
        })
        .collect()
}

fn allowed(msg: &str) -> bool {
    matches!(
        msg,
        "ping"
            | "pos"
            | "move"
            | "m"
            | "target"
            | "auto"
            | "cast"
            | "attack"
            | "attr"
            | "learn"
            | "hotbar"
            | "tpApply"
            | "tpReset"
            | "tpRefund"
            | "tpBuyPage"
            | "tpPage"
            | "inspect"
            | "walletGet"
            | "bossList"
            | "rank"
            | "growBench"
            | "chat"
            | "meditate"
            | "reviveHere"
            | "soulInfo"
            | "partyInfo"
            | "guildInfo"
            | "friendsInfo"
            | "partnerInfo"
            | "vaultInfo"
            | "tinhVucInfo"
            | "hoangLangInfo"
            | "thiDauInfo"
            | "shopInfo"
            | "ltExchangeInfo"
            | "tideInfo"
            | "arenaInfo"
            | "exInfo"
            | "daoHoaInfo"
    )
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    aid: u64,
    tx: &mpsc::UnboundedSender<String>,
    msg: &str,
    data: &Value,
) -> bool {
    // These packets pass through in both ordinary rooms and the private stage.
    // In particular, movement/combat/ping must not take the global DB lock just
    // to discover that this gateway has no work to do.
    if allowed(msg) {
        return false;
    }
    let stage = {
        let db = state.db.read().await;
        db.characters
            .get(&aid)
            .is_some_and(crate::systems::sect_trial::active)
    };
    let action = matches!(msg, "changeSect" | "trialSect") || (stage && msg == "eventLeave");
    if !action {
        if stage && !allowed(msg) {
            reject_action(tx, "Hãy rời Chuyển Môn Đài để thực hiện thao tác này.");
            return true;
        }
        return false;
    }
    let mut room = room_arc.write().await;
    let result = state
        .mutate_persisted_finalized(
            |db| {
                anyhow::ensure!(
                    state
                        .active_sessions
                        .get(&aid)
                        .is_some_and(|s| s.value() == sid),
                    "Phiên đăng nhập đã thay đổi."
                );
                let player = room
                    .players
                    .get(sid)
                    .filter(|p| p.account_id == aid)
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật trong bản đồ."))?;
                anyhow::ensure!(tx.same_channel(&player.tx), "Phiên đăng nhập đã thay đổi.");
                anyhow::ensure!(
                    player.hp > 0
                        && player.dead_at == 0
                        && !matches!(
                            player.action.as_str(),
                            "dead" | "breakthrough" | "tribulation"
                        ),
                    "Đang bận hoặc tử trận, không thể chuyển môn."
                );
                let ch = db
                    .characters
                    .get_mut(&aid)
                    .ok_or_else(|| anyhow::anyhow!("Không tìm thấy nhân vật."))?;
                anyhow::ensure!(character_matches_room(ch, &room), "Nhân vật đã đổi bản đồ.");
                ch["hp"] = json!(player.hp);
                ch["mp"] = json!(player.mp);
                ch["x"] = json!(player.x);
                ch["y"] = json!(player.y);
                if msg == "eventLeave" {
                    anyhow::ensure!(
                        crate::systems::sect_trial::exit(state, ch)?,
                        "Không ở Chuyển Môn Đài."
                    );
                } else {
                    anyhow::ensure!(
                        crate::systems::sect_trial::action(
                            state,
                            ch,
                            msg,
                            data,
                            Utc::now().timestamp_millis(),
                        )?,
                        "Lệnh chuyển môn không hợp lệ."
                    );
                }
                state.recalculate_character_stats(ch);
                Ok(Value::Null)
            },
            |db, ch| *ch = db.characters[&aid].clone(),
        )
        .await;
    match result {
        Err(error) => reject_action(tx, &error.to_string()),
        Ok(ch) => {
            let moved = !character_matches_room(&ch, &room);
            if moved {
                room.players.remove(sid);
                room.skill_pulses.retain(|pulse| pulse.session_id != sid);
                let removed_zones: Vec<_> = room
                    .zones
                    .iter()
                    .filter(|(_, zone)| zone["owner"] == sid)
                    .map(|(id, _)| id.clone())
                    .collect();
                room.zones.retain(|_, zone| zone["owner"] != sid);
                broadcast_room_packet(
                    &room,
                    &json!({"_op":"patch",
                    "removedPlayers":[sid],"removedZones":removed_zones}),
                );
            } else if let Some(player) = room.players.get_mut(sid) {
                player.sect = ch["sect"].as_str().unwrap_or(&player.sect).to_owned();
                player.target_id = None;
                player.auto_combat = false;
                player.skill_cooldowns.clear();
                player.max_hp = combat_effects::effective_max_hp(
                    state,
                    ch["stats"]["maxHp"].as_i64().unwrap_or(player.max_hp),
                    &player.effects,
                    Utc::now().timestamp_millis(),
                );
                player.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(player.max_mp);
                // Stat recalculation has already finalized resource clamps in
                // the committed character. Publish that same result even when
                // a temporary max-HP buff makes the room ceiling higher.
                player.hp = ch["hp"]
                    .as_i64()
                    .unwrap_or(player.hp)
                    .clamp(0, player.max_hp);
                player.mp = ch["mp"]
                    .as_i64()
                    .unwrap_or(player.mp)
                    .clamp(0, player.max_mp);
                let patch = serialize_player_entity(player);
                broadcast_room_packet(&room, &json!({"_op":"patch","players":{sid:patch}}));
            }
            send_room_msg(tx, "me", ch.clone());
            if moved {
                send_room_msg(
                    tx,
                    "travel",
                    json!({"map":ch["map"],"instance":ch["instance"],"line":1}),
                );
            }
        }
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    async fn fixture() -> (
        Arc<AppState>,
        Arc<RwLock<MapRoom>>,
        mpsc::UnboundedSender<String>,
        mpsc::UnboundedReceiver<String>,
    ) {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "Sect Test", "thaiHu", &json!({}), "kim")
            .await;
        ch["realm"] = json!(4);
        ch["inventory"] = json!([{"id":"chuyenMonLenh","uid":"stage-token","qty":2}]);
        state.recalculate_character_stats(&mut ch);
        let (tx, rx) = mpsc::unbounded_channel();
        let mut player = crate::state::test_support::player(1, tx.clone());
        player.hp = ch["hp"].as_i64().unwrap();
        player.mp = ch["mp"].as_i64().unwrap();
        player.max_hp = ch["stats"]["maxHp"].as_i64().unwrap();
        player.max_mp = ch["stats"]["maxMp"].as_i64().unwrap();
        state.db.write().await.characters.insert(1, ch);
        state.active_sessions.insert(1, "test".into());
        let room = state.get_or_create_room("vanKhe", 1).await;
        room.write().await.players.insert("test".into(), player);
        (state, room, tx, rx)
    }

    fn drain(rx: &mut mpsc::UnboundedReceiver<String>) -> Vec<Value> {
        std::iter::from_fn(|| rx.try_recv().ok())
            .map(|text| serde_json::from_str(&text).unwrap())
            .collect()
    }

    async fn enter_and_join(
        state: &Arc<AppState>,
        source: &Arc<RwLock<MapRoom>>,
        tx: &mpsc::UnboundedSender<String>,
    ) -> Arc<RwLock<MapRoom>> {
        let mut player = source.read().await.players["test"].clone();
        super::super::handle_client_message(
            state,
            source,
            "test",
            1,
            tx,
            "changeSect",
            json!({"uid":"stage-token"}),
        )
        .await;
        let ch = state.db.read().await.characters[&1].clone();
        assert!(crate::systems::sect_trial::active(&ch));
        let stage =
            get_character_room(state, "chuyenMonDai", 1, ch["instance"].as_str().unwrap()).await;
        player.x = ch["x"].as_f64().unwrap();
        player.y = ch["y"].as_f64().unwrap();
        stage.write().await.players.insert("test".into(), player);
        stage
    }

    #[test]
    fn practice_targets_have_known_art_all_elements_and_no_reward_payload() {
        let state = crate::state::test_support::state();
        let targets = seed_room(&state);
        assert_eq!(targets.len(), 5);
        for (id, target) in &targets {
            assert!(is_training_dummy(id));
            assert_eq!(*id, target.id);
            assert_eq!(*id, format!("sect_trial_dummy:{}", target.element));
            assert!(state.monsters_catalog.contains_key(&target.kind));
            assert_eq!(target.behavior, "passive");
            assert_eq!(target.hp, 100_000);
            assert_eq!(target.max_hp, 100_000);
            assert_eq!((target.atk, target.def, target.tu_vi), (0, 0, 0));
            assert_eq!(target.linh_thach, (0, 0));
            assert_eq!((target.speed, target.aggro_range), (0., 0.));
            assert_eq!(target.respawn_ms, 1000);
            assert!(
                target.drops.is_empty() && target.gear_drop.is_none() && target.loot_drop.is_none()
            );
            assert!(target.abilities.is_empty() && target.boss_phases.is_empty());
            assert!(!target.is_boss && !target.is_world_boss && !target.is_elite);
            assert!(target.x > 0. && target.x < 36. && target.y > 0. && target.y < 28.);
        }
        for id in [
            "m1",
            "thiQuy",
            "sect_trial_dummy:",
            "sect_trial_dummy:kim:forged",
            "sect_trial_dummy:unknown",
        ] {
            assert!(!is_training_dummy(id), "{id}");
        }
    }

    #[tokio::test]
    async fn stage_gateway_denies_dead_busy_wrong_channel_and_room_before_charging() {
        for problem in [
            "hp",
            "deadAt",
            "dead",
            "breakthrough",
            "tribulation",
            "room",
            "channel",
        ] {
            let (state, room, tx, mut rx) = fixture().await;
            match problem {
                "hp" => room.write().await.players.get_mut("test").unwrap().hp = 0,
                "deadAt" => room.write().await.players.get_mut("test").unwrap().dead_at = 1,
                "dead" | "breakthrough" | "tribulation" => {
                    room.write().await.players.get_mut("test").unwrap().action = problem.into();
                }
                "room" => {
                    state.db.write().await.characters.get_mut(&1).unwrap()["map"] =
                        json!("lacPhong")
                }
                _ => {}
            }
            let before = state.db.read().await.characters[&1].clone();
            let live = serialize_room_state(&*room.read().await);
            let (forged, mut forged_rx) = mpsc::unbounded_channel();
            let channel = if problem == "channel" { &forged } else { &tx };
            assert!(
                handle(
                    &state,
                    &room,
                    "test",
                    1,
                    channel,
                    "changeSect",
                    &json!({"uid":"stage-token"})
                )
                .await
            );
            assert_eq!(state.db.read().await.characters[&1], before, "{problem}");
            assert_eq!(serialize_room_state(&*room.read().await), live, "{problem}");
            let packets = if problem == "channel" {
                drain(&mut forged_rx)
            } else {
                drain(&mut rx)
            };
            assert!(packets.iter().any(|p| p["type"] == "toast"), "{problem}");
            assert!(!packets
                .iter()
                .any(|p| p["type"] == "travel" || p["type"] == "me"));
        }
    }

    #[tokio::test]
    async fn private_stage_isolated_reused_and_locks_inventory_trade_and_travel() {
        let (state, source, tx, mut rx) = fixture().await;
        let stage = enter_and_join(&state, &source, &tx).await;
        let ch = state.db.read().await.characters[&1].clone();
        let own =
            get_character_room(&state, "chuyenMonDai", 5, ch["instance"].as_str().unwrap()).await;
        assert!(Arc::ptr_eq(&stage, &own));
        let other = get_character_room(
            &state,
            "chuyenMonDai",
            1,
            &format!("sect-{}", Uuid::new_v4()),
        )
        .await;
        assert!(!Arc::ptr_eq(&stage, &other));
        assert_eq!(stage.read().await.monsters.len(), 5);
        let id = "sect_trial_dummy:kim";
        stage.write().await.monsters.get_mut(id).unwrap().hp = 123;
        assert_eq!(own.read().await.monsters[id].hp, 123);
        assert_eq!(other.read().await.monsters[id].hp, 100_000);
        drain(&mut rx);
        for command in [
            "useItem",
            "equip",
            "unequip",
            "sortBag",
            "travel",
            "lineChange",
            "tradeInvite",
            "marketList",
            "mailClaim",
            "eventJoin",
            "phapTuong",
            "fakeInfo",
        ] {
            let before = state.db.read().await.characters[&1].clone();
            let live = serialize_room_state(&*stage.read().await);
            super::super::handle_client_message(
                &state,
                &stage,
                "test",
                1,
                &tx,
                command,
                json!({"uid":"stage-token","map":"lacPhong","line":2,"amount":99999}),
            )
            .await;
            assert_eq!(state.db.read().await.characters[&1], before, "{command}");
            assert_eq!(
                serialize_room_state(&*stage.read().await),
                live,
                "{command}"
            );
            let packets = drain(&mut rx);
            assert!(packets.iter().any(|p| p["type"] == "toast"), "{command}");
            assert!(!packets
                .iter()
                .any(|p| p["type"] == "travel" || p["type"] == "me"));
        }
        for command in [
            "attr",
            "learn",
            "hotbar",
            "tpApply",
            "tpReset",
            "tpRefund",
            "tpBuyPage",
            "tpPage",
            "soulInfo",
            "tideInfo",
        ] {
            assert!(
                !handle(&state, &stage, "test", 1, &tx, command, &json!({})).await,
                "{command}"
            );
        }
        assert!(!allowed("willMutateInfo"));
    }

    #[tokio::test]
    async fn refunded_attributes_and_skill_points_work_through_dispatch_with_public_caps() {
        let (state, source, tx, mut rx) = fixture().await;
        {
            let mut db = state.db.write().await;
            let ch = db.characters.get_mut(&1).unwrap();
            ch["attrs"] = json!({"canCot":4,"lucDao":0,"thanPhap":0,"linhThuc":0});
            ch["attrFree"] = json!(0);
            ch["attrPoints"] = json!(7);
            ch["skillFree"] = json!(40);
            ch["skillPoints"] = json!(9);
            ch["hotbar"] = json!([null, null, null, null]);
        }
        let stage = enter_and_join(&state, &source, &tx).await;
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "trialSect",
            json!({"sect":"tinhLien"}),
        )
        .await;
        assert_eq!(state.db.read().await.characters[&1]["attrFree"], 4);
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "attr",
            json!({"key":"canCot","n":6}),
        )
        .await;
        let after = state.db.read().await.characters[&1].clone();
        assert_eq!(after["attrs"]["canCot"], 6);
        assert_eq!(after["attrFree"], 0);
        assert_eq!(after["attrPoints"], 5);
        let active = state
            .skills_catalog
            .values()
            .find(|def| {
                def["sect"] == "tinhLien"
                    && def["type"] == "active"
                    && def["unlock"].as_i64().unwrap_or(100) <= 36
            })
            .unwrap()["id"]
            .as_str()
            .unwrap()
            .to_owned();
        let ultimate = state
            .skills_catalog
            .values()
            .find(|def| {
                def["sect"] == "tinhLien"
                    && def["type"] == "ultimate"
                    && def["unlock"].as_i64().unwrap_or(100) <= 36
            })
            .unwrap()["id"]
            .as_str()
            .unwrap()
            .to_owned();
        let free_before = after["skillFree"].as_i64().unwrap();
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "learn",
            json!({"id":active,"n":12}),
        )
        .await;
        let after = state.db.read().await.characters[&1].clone();
        assert_eq!(after["skills"][&active], 12);
        assert_eq!(after["skillFree"], free_before - 14);
        assert_eq!(after["skillPoints"], 9);
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "learn",
            json!({"id":ultimate,"n":6}),
        )
        .await;
        let learned = state.db.read().await.characters[&1].clone();
        assert_eq!(learned["skills"][&ultimate], 6);
        assert_eq!(learned["skillFree"], free_before - 21);
        assert_eq!(learned["skillPoints"], 9);
        for id in [
            &active,
            &ultimate,
            &state.find_basic_skill_for_sect("thaiHu"),
        ] {
            super::super::handle_client_message(
                &state,
                &stage,
                "test",
                1,
                &tx,
                "learn",
                json!({"id":id,"n":1}),
            )
            .await;
            assert_eq!(
                state.db.read().await.characters[&1],
                learned,
                "over-cap/foreign {id}"
            );
        }
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "hotbar",
            json!({"slot":3,"entry":{"t":"skill","id":ultimate}}),
        )
        .await;
        assert_eq!(
            state.db.read().await.characters[&1]["hotbar"][3],
            json!({"t":"skill","id":ultimate})
        );
        assert!(drain(&mut rx).iter().any(|p| p["type"] == "me"));
    }

    #[tokio::test]
    async fn sect_gateway_hot_packets_do_not_wait_for_global_db() {
        let (state, room, tx, mut rx) = fixture().await;
        let _blocked = state.db.write().await;
        for msg in ["pos", "ping", "cast", "attack", "target", "auto"] {
            assert!(!tokio::time::timeout(
                std::time::Duration::from_millis(100),
                handle(&state, &room, "test", 1, &tx, msg, &json!({})),
            )
            .await
            .expect("pass-through packet never waits for DB"));
        }
        assert!(drain(&mut rx).is_empty());
    }

    #[tokio::test]
    async fn paid_stage_runs_over_real_websocket_reconnects_privately_and_returns_once() {
        use axum::{routing::get, Router};
        use tokio_tungstenite::{
            connect_async, tungstenite::Message as ClientMessage, MaybeTlsStream, WebSocketStream,
        };
        type Client = WebSocketStream<MaybeTlsStream<tokio::net::TcpStream>>;
        async fn packet(socket: &mut Client, kind: &str) -> Value {
            tokio::time::timeout(std::time::Duration::from_secs(4), async {
                loop {
                    if let ClientMessage::Text(raw) =
                        socket.next().await.expect("socket open").unwrap()
                    {
                        let value: Value = serde_json::from_str(&raw).unwrap();
                        if value["_op"] == kind || value["_op"] == "msg" && value["type"] == kind {
                            return value;
                        }
                    }
                }
            })
            .await
            .unwrap_or_else(|_| panic!("waiting for {kind}"))
        }
        async fn send(socket: &mut Client, msg: &str, data: Value) {
            socket
                .send(ClientMessage::Text(
                    json!({"_op":"msg","type":msg,"data":data}).to_string(),
                ))
                .await
                .unwrap();
        }
        async fn closed(state: &AppState, socket: &mut Client, aid: u64) {
            socket.close(None).await.unwrap();
            tokio::time::timeout(std::time::Duration::from_secs(2), async {
                while state.active_sessions.contains_key(&aid) {
                    tokio::task::yield_now().await;
                }
            })
            .await
            .unwrap();
        }
        let (state, source, _tx, _rx) = fixture().await;
        source.write().await.players.clear();
        state.active_sessions.remove(&1);
        let other = state
            .build_new_character(2, "Other Sect Test", "thaiHu", &json!({}), "kim")
            .await;
        {
            let mut db = state.db.write().await;
            db.characters.get_mut(&1).unwrap()["x"] = json!(13.5);
            db.characters.get_mut(&1).unwrap()["y"] = json!(17.5);
            db.characters.insert(2, other);
            for aid in 1..=2 {
                let token = format!("sect-socket-{aid}");
                db.accounts.insert(
                    format!("sect-{aid}"),
                    crate::state::AccountRecord {
                        id: aid,
                        username: format!("sect-{aid}"),
                        password: "test".into(),
                        token: token.clone(),
                        banned: false,
                        ban_reason: None,
                        created_at: 0,
                        gamota_user_id: None,
                        gamota_real: false,
                    },
                );
                state.token_to_account.insert(token, aid);
            }
        }
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("ws://{}/room/world", listener.local_addr().unwrap());
        let app = Router::new()
            .route("/room/:name", get(ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"sect-socket-1"}}).to_string(),
            ))
            .await
            .unwrap();
        packet(&mut socket, "welcome").await;
        send(&mut socket, "changeSect", json!({"uid":"stage-token"})).await;
        let travel = packet(&mut socket, "travel").await;
        assert_eq!(travel["data"]["map"], "chuyenMonDai");
        let instance = travel["data"]["instance"].as_str().unwrap().to_owned();
        assert_eq!(
            state.db.read().await.characters[&1]["inventory"][0]["qty"],
            1
        );
        closed(&state, &mut socket, 1).await;

        // A second account cannot select somebody else's paid private room by
        // copying its instance into a forged join packet.
        let (mut outsider, _) = connect_async(&url).await.unwrap();
        outsider
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{
            "token":"sect-socket-2","mapId":"chuyenMonDai","instance":instance}})
                .to_string(),
            ))
            .await
            .unwrap();
        let outside = packet(&mut outsider, "welcome").await;
        assert!(!outside["roomId"].as_str().unwrap().contains(&instance));
        assert_eq!(state.db.read().await.characters[&2]["map"], "vanKhe");
        closed(&state, &mut outsider, 2).await;

        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{
            "token":"sect-socket-1","mapId":"lacPhong","instance":"sect-forged"}})
                .to_string(),
            ))
            .await
            .unwrap();
        let joined = packet(&mut socket, "welcome").await;
        assert!(joined["roomId"].as_str().unwrap().contains(&instance));
        assert_eq!(joined["state"]["monsters"].as_object().unwrap().len(), 5);
        send(&mut socket, "trialSect", json!({"sect":"tinhLien"})).await;
        let me = packet(&mut socket, "me").await;
        assert_eq!(me["data"]["sect"], "tinhLien");
        let switched = state.db.read().await.characters[&1].clone();
        for (msg, data) in [
            ("trialSect", json!({"sect":"tinhLien"})),
            ("changeSect", json!({"uid":"stage-token"})),
            ("travel", json!({"map":"lacPhong"})),
        ] {
            send(&mut socket, msg, data).await;
            packet(&mut socket, "toast").await;
            assert_eq!(state.db.read().await.characters[&1], switched, "{msg}");
        }
        closed(&state, &mut socket, 1).await;
        let (mut socket, _) = connect_async(&url).await.unwrap();
        socket
            .send(ClientMessage::Text(
                json!({"_op":"join","options":{"token":"sect-socket-1"}}).to_string(),
            ))
            .await
            .unwrap();
        let rejoined = packet(&mut socket, "welcome").await;
        assert!(rejoined["roomId"].as_str().unwrap().contains(&instance));
        assert_eq!(state.db.read().await.characters[&1]["sect"], "tinhLien");
        send(&mut socket, "eventLeave", json!({})).await;
        let returned = packet(&mut socket, "travel").await;
        assert_eq!(returned["data"]["map"], "vanKhe");
        let final_ch = state.db.read().await.characters[&1].clone();
        assert!(!crate::systems::sect_trial::active(&final_ch));
        assert_eq!(final_ch["sect"], "tinhLien");
        assert_eq!(final_ch["inventory"][0]["qty"], 1);
        assert_eq!(
            (final_ch["x"].as_f64(), final_ch["y"].as_f64()),
            (Some(13.5), Some(17.5))
        );
        let saved = AppState::load(state.base_dir.clone()).unwrap();
        let loaded = saved.db.read().await.characters[&1].clone();
        // Catalog-derived floating point stats can be recalculated on load;
        // paid state, chosen loadout and every spendable balance are exact.
        for key in [
            "sect",
            "map",
            "instance",
            "inventory",
            "_sectTrial",
            "skills",
            "attrFree",
            "skillFree",
            "attrs",
            "tamPhap",
            "x",
            "y",
            "linhThach",
            "wallet",
        ] {
            assert_eq!(loaded[key], final_ch[key], "durable {key}");
        }
        assert_eq!(loaded["stats"]["maxHp"], final_ch["stats"]["maxHp"]);
        assert!(
            (loaded["stats"]["crit"].as_f64().unwrap()
                - final_ch["stats"]["crit"].as_f64().unwrap())
            .abs()
                < 1e-12
        );
        closed(&state, &mut socket, 1).await;
        server.abort();
    }

    #[tokio::test]
    async fn sect_gateway_entry_switch_and_exit_publish_only_committed_state() {
        let (mut state, source, tx, mut rx) = fixture().await;
        Arc::get_mut(&mut state).unwrap().mechanics_raw["effects"]["gateway_health_test"] =
            json!({"mods":{"maxHpPct":1.0}});
        let player = source.read().await.players["test"].clone();
        super::super::handle_client_message(
            &state,
            &source,
            "test",
            1,
            &tx,
            "changeSect",
            json!({"uid":"stage-token"}),
        )
        .await;
        let entered = state.db.read().await.characters[&1].clone();
        assert_eq!(entered["map"], "chuyenMonDai");
        assert_eq!(entered["inventory"][0]["qty"], 1);
        assert!(crate::systems::sect_trial::active(&entered));
        assert!(source.read().await.players.is_empty());
        let packets = drain(&mut rx);
        assert!(packets
            .iter()
            .any(|p| p["type"] == "travel" && p["data"]["instance"] == entered["instance"]));
        let reopened = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(reopened.db.read().await.characters[&1], entered);

        let stage = get_character_room(
            &state,
            "chuyenMonDai",
            1,
            entered["instance"].as_str().unwrap(),
        )
        .await;
        let mut player = player;
        player.x = entered["x"].as_f64().unwrap();
        player.y = entered["y"].as_f64().unwrap();
        player.hp = 1_000_000;
        player.max_hp = 1_000_000;
        player.effects.insert(
            "gateway_health_test".into(),
            combat_effects::CombatEffect {
                id: "gateway_health_test".into(),
                until: Utc::now().timestamp_millis() + 60_000,
                stacks: 1,
                shield: 0.0,
                next_tick: 0,
                dot_sources: Vec::new(),
            },
        );
        stage.write().await.players.insert("test".into(), player);
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "trialSect",
            json!({"sect":"tinhLien"}),
        )
        .await;
        let switched = state.db.read().await.characters[&1].clone();
        assert_eq!(switched["sect"], "tinhLien");
        assert_eq!(stage.read().await.players["test"].sect, "tinhLien");
        assert_eq!(
            stage.read().await.players["test"].hp,
            switched["hp"].as_i64().unwrap(),
            "room HP and committed me agree after lowering base max under a positive buff"
        );
        assert_eq!(switched["inventory"][0]["qty"], 1);
        let packets = drain(&mut rx);
        assert!(packets
            .iter()
            .any(|p| p["type"] == "me" && p["data"]["sect"] == "tinhLien"));
        assert!(!packets.iter().any(|p| p["type"] == "travel"));
        super::super::handle_client_message(
            &state,
            &stage,
            "test",
            1,
            &tx,
            "eventLeave",
            json!({}),
        )
        .await;
        let left = state.db.read().await.characters[&1].clone();
        assert_eq!(left["map"], "vanKhe");
        assert_eq!(left["sect"], "tinhLien");
        assert!(!crate::systems::sect_trial::active(&left));
        assert!(stage.read().await.players.is_empty());
        assert!(drain(&mut rx)
            .iter()
            .any(|p| p["type"] == "travel" && p["data"]["map"] == "vanKhe"));
    }

    #[tokio::test]
    async fn sect_gateway_rejects_failed_save_and_stale_session_without_spending() {
        let (state, room, tx, mut rx) = fixture().await;
        state.save_db().await.unwrap();
        let before = state.db.read().await.characters[&1].clone();
        let room_before = serialize_room_state(&*room.read().await);
        let blocked = state.data_dir.join("runtime_db.json.tmp");
        tokio::fs::create_dir(&blocked).await.unwrap();
        assert!(
            handle(
                &state,
                &room,
                "test",
                1,
                &tx,
                "changeSect",
                &json!({"uid":"stage-token"})
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(serialize_room_state(&*room.read().await), room_before);
        let packets = drain(&mut rx);
        assert!(packets.iter().any(|p| p["type"] == "toast"));
        assert!(!packets
            .iter()
            .any(|p| p["type"] == "me" || p["type"] == "travel"));
        tokio::fs::remove_dir(&blocked).await.unwrap();
        state
            .active_sessions
            .insert(1, "replacement-session".into());
        assert!(
            handle(
                &state,
                &room,
                "test",
                1,
                &tx,
                "changeSect",
                &json!({"uid":"stage-token"})
            )
            .await
        );
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(serialize_room_state(&*room.read().await), room_before);
        assert!(!drain(&mut rx)
            .iter()
            .any(|p| p["type"] == "me" || p["type"] == "travel"));
    }
}
