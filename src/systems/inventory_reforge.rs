//! Paid, durable two-phase reforge. A pending roll never overwrites the old line.
use super::{affixes, consume_fusion_material, gear_path, item_at, pay_cost, set_item};
use crate::state::AppState;
use anyhow::{ensure, Context};
use rand::Rng;
use serde_json::{json, Value};

const JS_SAFE: i64 = 9_007_199_254_740_991;

fn owned_path(ch: &Value, uid: &str) -> anyhow::Result<Vec<String>> {
    let count = ch["inventory"]
        .as_array()
        .context("Túi đồ không hợp lệ.")?
        .iter()
        .chain(
            ch["equipment"]
                .as_object()
                .context("Trang bị không hợp lệ.")?
                .values(),
        )
        .filter(|item| item["uid"].as_str() == Some(uid))
        .count();
    ensure!(count == 1, "Không sở hữu duy nhất trang bị này.");
    gear_path(ch, uid).context("Không sở hữu trang bị.")
}

fn uid(data: &Value) -> anyhow::Result<&str> {
    data["uid"]
        .as_str()
        .filter(|s| !s.is_empty() && s.len() <= 128)
        .context("UID trang bị không hợp lệ.")
}

pub(super) fn start(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let mut rng = rand::thread_rng();
    start_with_roll(state, ch, data, &mut || rng.gen::<f64>())
}

pub(super) fn start_with_roll(
    state: &AppState,
    ch: &mut Value,
    data: &Value,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<()> {
    ensure!(
        ch.get("rfPend").is_none_or(Value::is_null),
        "Hãy chọn giữ hoặc lấy kết quả tái tạo trước."
    );
    let uid = uid(data)?;
    let path = owned_path(ch, uid)?;
    let mut gear = item_at(ch, &path).clone();
    ensure!(
        !gear["locked"].as_bool().unwrap_or(false),
        "Hãy mở khóa trang bị trước."
    );
    let row = affixes::reforge_row(
        state,
        gear["id"].as_str().context("Trang bị không hợp lệ.")?,
    )?;
    let aff = gear["aff"]
        .as_array()
        .context("Trang bị chưa có dòng tái tạo.")?;
    let line = data["line"]
        .as_u64()
        .and_then(|v| usize::try_from(v).ok())
        .filter(|v| *v >= row["fixed"].as_u64().unwrap() as usize && *v < aff.len())
        .context("Không thể tái tạo dòng cố định hoặc dòng không tồn tại.")?;
    ensure!(
        aff.iter()
            .all(|line| line[0].is_string() && line[1].as_f64().is_some_and(f64::is_finite)),
        "Dòng trang bị không hợp lệ."
    );
    let quality = gear
        .get("q")
        .map_or(Some(0), Value::as_i64)
        .filter(|q| (0..=5).contains(q))
        .context("Phẩm chất trang bị không hợp lệ.")?;
    let rf = match gear.get("rf") {
        None | Some(Value::Null) => 0,
        Some(v) => v
            .as_i64()
            .filter(|n| (0..JS_SAFE).contains(n))
            .context("Lượt tái tạo không hợp lệ.")?,
    };
    let hq = match data.get("hq") {
        None => false,
        Some(v) => v.as_bool().context("Chế độ tái tạo không hợp lệ.")?,
    };
    let special = row["special"] == true;
    let hq = hq && !special;
    let fee = if hq {
        0.
    } else {
        0.025
            * row["income"].as_f64().context("Thiếu phí tái tạo.")?
            * (1 + quality) as f64
            * (1. + 0.5 * rf.min(6) as f64)
    };
    ensure!(
        fee.is_finite() && (0. ..=JS_SAFE as f64).contains(&fee),
        "Phí tái tạo không hợp lệ."
    );
    let mut next = ch.clone();
    pay_cost(&mut next, (fee + 0.5).floor() as i64, &[])?;
    if special {
        consume_fusion_material(&mut next, "thienDaoTinh", 1)?;
    } else if hq {
        consume_fusion_material(&mut next, "canKhonTinh", 1)?;
    } else {
        consume_fusion_material(
            &mut next,
            "taiTaoTinh",
            2 * (1 + rf.min(6) + row["tier"].as_i64().unwrap() / 2),
        )?;
    }
    let proposed = affixes::reforge_line(state, &gear, line, hq, rng)?;
    gear["bound"] = json!(true);
    gear["rf"] = json!(rf + 1);
    let path = owned_path(&next, uid)?;
    set_item(&mut next, &path, gear.clone());
    next["rfPend"] = json!({"uid":uid,"at":rf+1,"line":line,"aff":proposed,
        "sourceId":gear["id"],"sourceAff":gear["aff"]});
    *ch = next;
    Ok(())
}

pub(super) fn pick(state: &AppState, ch: &mut Value, data: &Value) -> anyhow::Result<()> {
    let uid = uid(data)?;
    let take = data["take"]
        .as_bool()
        .context("Hãy chọn giữ dòng cũ hoặc lấy dòng mới.")?;
    let pending = &ch["rfPend"];
    ensure!(pending.is_object(), "Không có kết quả tái tạo đang chờ.");
    ensure!(
        pending["uid"].as_str() == Some(uid),
        "Kết quả tái tạo đã cũ."
    );
    ensure!(
        pending["at"].as_u64().is_some() && pending["at"].as_u64() == data["at"].as_u64(),
        "Kết quả tái tạo đã cũ."
    );
    let mut next = ch.clone();
    if take {
        let path = owned_path(&next, uid)?;
        let mut gear = item_at(&next, &path).clone();
        ensure!(
            !gear["locked"].as_bool().unwrap_or(false),
            "Hãy mở khóa trang bị trước."
        );
        ensure!(
            gear["id"] == pending["sourceId"] && gear["aff"] == pending["sourceAff"],
            "Trang bị đã thay đổi; hãy giữ dòng cũ để bỏ kết quả chờ."
        );
        let row = affixes::reforge_row(state, gear["id"].as_str().unwrap_or(""))?;
        let line = pending["line"]
            .as_u64()
            .and_then(|n| usize::try_from(n).ok())
            .filter(|n| *n >= row["fixed"].as_u64().unwrap() as usize)
            .context("Dòng tái tạo không hợp lệ.")?;
        let proposed = &pending["aff"];
        let key = proposed[0]
            .as_str()
            .context("Kết quả tái tạo không hợp lệ.")?;
        ensure!(
            proposed[1]
                .as_f64()
                .is_some_and(|v| v.is_finite() && v != 0.),
            "Kết quả tái tạo không hợp lệ."
        );
        let lines = gear["aff"]
            .as_array_mut()
            .context("Dòng trang bị không hợp lệ.")?;
        ensure!(
            line < lines.len()
                && !lines
                    .iter()
                    .enumerate()
                    .any(|(i, a)| i != line && a[0] == key),
            "Dòng tái tạo bị thiếu hoặc bị trùng."
        );
        lines[line] = proposed.clone();
        set_item(&mut next, &path, gear);
    }
    next["rfPend"] = Value::Null;
    *ch = next;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    fn character() -> Value {
        json!({"linhThach":100000000_i64,"equipment":{},"inventory":[
            {"id":"taiTaoTinh","uid":"essence","qty":100,"bound":true},
            {"id":"canKhonTinh","uid":"hq","qty":10,"bound":false},
            {"id":"thienDaoTinh","uid":"special","qty":10,"bound":true},
            {"id":"wp_thaiHu_3","uid":"gear","qty":1,"q":2,"plus":7,"star":3,
             "sock":["gem_kim_1"],"custom":{"keep":true},"aff":[["patk",30],["maxHp",100]]}]})
    }
    fn request() -> Value {
        json!({"uid":"gear","line":0})
    }
    fn gear(ch: &Value) -> &Value {
        item_at(ch, &gear_path(ch, "gear").unwrap())
    }
    #[test]
    fn public_oracles_cover_basic_hq_unique_and_jade_values() {
        let state = crate::state::test_support::state();
        for (item, line, hq, rolls, key, value) in [
            (
                json!({"id":"wp_thaiHu_3","aff":[["patk",30],["maxHp",100]]}),
                0,
                false,
                vec![0.1, 0.2],
                "patk",
                11.,
            ),
            (
                json!({"id":"wp_thaiHu_3","aff":[["patk",30],["maxHp",100]]}),
                0,
                true,
                vec![0.4],
                "patk",
                16.,
            ),
            (
                json!({"id":"u_nhaVuong","aff":[["maxHp",67],["dmgTakenPct",-0.03],["hpRegen",4],["res",5],["maxMp",12]]}),
                3,
                false,
                vec![0.6, 0.8],
                "mpRegen",
                1.,
            ),
            (
                json!({"id":"macNgoc","aff":[["patk",4],["cdr",0.005],["maxHp",10]]}),
                0,
                false,
                vec![0.3, 0.7],
                "patk",
                3.,
            ),
        ] {
            let mut rng = rolls.into_iter();
            let result =
                affixes::reforge_line(&state, &item, line, hq, &mut || rng.next().unwrap())
                    .unwrap();
            assert_eq!(result[0], key);
            assert_eq!(result[1].as_f64().unwrap(), value);
            assert!(rng.next().is_none());
        }
    }
    #[test]
    fn paid_pending_does_not_replace_old_line_and_pick_changes_only_selected_affix() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        let before = ch.clone();
        start_with_roll(&state, &mut ch, &request(), &mut || 0.1).unwrap();
        assert_eq!(ch["linhThach"], 100000000 - 2063);
        assert_eq!(ch["inventory"][0]["qty"], 96);
        assert_eq!(gear(&ch)["aff"], gear(&before)["aff"]);
        assert_eq!(gear(&ch)["rf"], 1);
        assert_eq!(gear(&ch)["bound"], true);
        let proposed = ch["rfPend"]["aff"].clone();
        let mut expected = gear(&ch).clone();
        expected["aff"][0] = proposed;
        let balance = ch["linhThach"].clone();
        pick(
            &state,
            &mut ch,
            &json!({"uid":"gear","at":1,"take":true,"aff":["patk",99999999]}),
        )
        .unwrap();
        assert_eq!(gear(&ch), &expected);
        assert_eq!(ch["linhThach"], balance);
        assert!(ch["rfPend"].is_null());
        let committed = ch.clone();
        assert!(pick(&state, &mut ch, &json!({"uid":"gear","at":1,"take":true})).is_err());
        assert_eq!(ch, committed);
    }
    #[test]
    fn reject_and_keep_do_not_refund_cost_or_permit_free_reroll() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        start_with_roll(&state, &mut ch, &request(), &mut || 0.2).unwrap();
        let paid = ch.clone();
        assert!(start_with_roll(&state, &mut ch, &request(), &mut || panic!(
            "pending reroll"
        ))
        .is_err());
        assert_eq!(ch, paid);
        assert!(pick(
            &state,
            &mut ch,
            &json!({"uid":"different","at":1,"take":true})
        )
        .is_err());
        assert_eq!(ch, paid);
        pick(&state, &mut ch, &json!({"uid":"gear","at":1,"take":false})).unwrap();
        assert_eq!(gear(&ch)["aff"], gear(&paid)["aff"]);
        assert_eq!(ch["linhThach"], paid["linhThach"]);
        start_with_roll(&state, &mut ch, &request(), &mut || 0.3).unwrap();
        assert_eq!(gear(&ch)["rf"], 2);
        assert_eq!(ch["inventory"][0]["qty"], 90);
    }
    #[test]
    fn missing_invalid_or_previous_roll_receipts_cannot_resolve_a_pending_roll() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        start_with_roll(&state, &mut ch, &request(), &mut || 0.2).unwrap();
        pick(&state, &mut ch, &json!({"uid":"gear","at":1,"take":false})).unwrap();
        start_with_roll(&state, &mut ch, &request(), &mut || 0.3).unwrap();
        let paid = ch.clone();
        for at in [Value::Null, json!(-1), json!(1), json!("2"), json!(2.5)] {
            for take in [true, false] {
                assert!(pick(&state, &mut ch, &json!({"uid":"gear","at":at,"take":take})).is_err());
                assert_eq!(ch, paid);
            }
        }
        assert!(pick(&state, &mut ch, &json!({"uid":"gear","take":true})).is_err());
        assert_eq!(ch, paid);
        pick(&state, &mut ch, &json!({"uid":"gear","at":2,"take":true})).unwrap();
        assert!(ch["rfPend"].is_null());
        assert_eq!(gear(&ch)["aff"][0], paid["rfPend"]["aff"]);
        assert_eq!(ch["linhThach"], paid["linhThach"]);
    }
    #[test]
    fn hq_is_paid_with_one_catalyst_and_preserves_the_stat_key() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        let before = ch.clone();
        start_with_roll(
            &state,
            &mut ch,
            &json!({"uid":"gear","line":0,"hq":true}),
            &mut || 0.4,
        )
        .unwrap();
        assert_eq!(ch["linhThach"], before["linhThach"]);
        assert_eq!(ch["inventory"][0], before["inventory"][0]);
        assert_eq!(ch["inventory"][1]["qty"], 9);
        assert_eq!(ch["rfPend"]["aff"][0], "patk");
        assert_eq!(ch["rfPend"]["aff"][1].as_f64().unwrap(), 16.);
    }
    #[test]
    fn fixed_lines_are_protected_and_special_rolls_use_thien_dao_not_ordinary_essence() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["inventory"][3] = json!({"id":"u_nhaVuong","uid":"gear","q":5,"aff":[["maxHp",67],["dmgTakenPct",-0.03],["hpRegen",4],["res",5],["maxMp",12]]});
        let before = ch.clone();
        assert!(
            start_with_roll(&state, &mut ch, &request(), &mut || panic!("fixed line")).is_err()
        );
        assert_eq!(ch, before);
        start_with_roll(
            &state,
            &mut ch,
            &json!({"uid":"gear","line":3,"hq":true}),
            &mut || 0.5,
        )
        .unwrap();
        assert_eq!(ch["inventory"][0], before["inventory"][0]);
        assert_eq!(ch["inventory"][1], before["inventory"][1]);
        assert_eq!(ch["inventory"][2]["qty"], 9);
        assert_eq!(ch["linhThach"], 100000000 - 750);
        for i in 0..3 {
            assert_eq!(gear(&ch)["aff"][i], gear(&before)["aff"][i]);
        }
    }
    #[test]
    fn invalid_costs_locks_overflow_bad_rng_and_affix_drift_are_atomic() {
        let state = crate::state::test_support::state();
        for condition in [
            "fee",
            "material",
            "locked",
            "rf",
            "line",
            "duplicate",
            "rng",
        ] {
            let mut ch = character();
            let mut req = request();
            match condition {
                "fee" => ch["linhThach"] = json!(0),
                "material" => ch["inventory"][0]["locked"] = json!(true),
                "locked" => ch["inventory"][3]["locked"] = json!(true),
                "rf" => ch["inventory"][3]["rf"] = json!(JS_SAFE),
                "line" => req["line"] = json!(-1),
                "duplicate" => {
                    let item = ch["inventory"][3].clone();
                    ch["inventory"].as_array_mut().unwrap().push(item);
                }
                _ => {}
            };
            let before = ch.clone();
            assert!(
                start_with_roll(&state, &mut ch, &req, &mut || if condition == "rng" {
                    f64::NAN
                } else {
                    panic!("invalid request consumed RNG")
                })
                .is_err(),
                "{condition}"
            );
            assert_eq!(ch, before, "{condition}");
        }
        let mut ch = character();
        start_with_roll(&state, &mut ch, &request(), &mut || 0.5).unwrap();
        ch["inventory"][3]["aff"][1][1] = json!(101);
        let before = ch.clone();
        assert!(pick(&state, &mut ch, &json!({"uid":"gear","at":1,"take":true})).is_err());
        assert_eq!(ch, before);
        pick(&state, &mut ch, &json!({"uid":"gear","at":1,"take":false})).unwrap();
        assert_eq!(gear(&ch)["aff"][1][1], 101);
    }
    #[test]
    fn consumption_relocates_owned_gear_and_an_equipped_move_can_still_take() {
        let state = crate::state::test_support::state();
        let mut ch = character();
        ch["inventory"][0]["qty"] = json!(4);
        start_with_roll(&state, &mut ch, &request(), &mut || 0.2).unwrap();
        assert_eq!(ch["inventory"][0]["id"], "canKhonTinh");
        let pos = gear_path(&ch, "gear").unwrap()[1].parse::<usize>().unwrap();
        let item = ch["inventory"].as_array_mut().unwrap().remove(pos);
        ch["equipment"]["weapon"] = item;
        pick(&state, &mut ch, &json!({"uid":"gear","at":1,"take":true})).unwrap();
        assert_eq!(ch["equipment"]["weapon"]["uid"], "gear");
        assert!(ch["rfPend"].is_null());
    }
}

#[cfg(test)]
mod persistence_tests {
    use super::*;
    use crate::systems::inventory_smith::handle_inventory_smith_message;
    use futures::{SinkExt, StreamExt};
    use std::sync::Arc;
    use tokio::sync::mpsc;
    use tokio_tungstenite::{connect_async, tungstenite::Message};

    async fn setup() -> (Arc<AppState>, Value) {
        let state = crate::state::test_support::state();
        let mut ch = state
            .build_new_character(1, "ReforgeTest", "thaiHu", &json!({}), "kim")
            .await;
        let npc = state.maps["lacPhong"]["npcs"]
            .as_array()
            .unwrap()
            .iter()
            .find(|n| n["id"] == "luuThietThu")
            .unwrap();
        ch["map"] = json!("lacPhong");
        ch["x"] = npc["x"].clone();
        ch["y"] = npc["y"].clone();
        ch["linhThach"] = json!(100000000_i64);
        ch["inventory"] = json!([
            {"id":"taiTaoTinh","uid":"essence","qty":100,"bound":true},
            {"id":"wp_thaiHu_3","uid":"gear","qty":1,"q":2,"plus":7,"aff":[["patk",30],["maxHp",100]]}]);
        state.db.write().await.characters.insert(1, ch.clone());
        state
            .db
            .write()
            .await
            .characters
            .insert(2, json!({"inventory":[],"equipment":{},"sentinel":"other"}));
        state.mutate_persisted(|_| Ok(())).await.unwrap();
        (state, ch)
    }
    fn start_data() -> Value {
        json!({"uid":"gear","line":0,"npc":"luuThietThu"})
    }
    fn has_me(rx: &mut mpsc::UnboundedReceiver<String>) -> bool {
        let mut found = false;
        while let Ok(raw) = rx.try_recv() {
            let v: Value = serde_json::from_str(&raw).unwrap();
            found |= v["type"] == "me";
        }
        found
    }
    #[tokio::test]
    async fn reforge_pending_survives_reload_and_only_owner_can_take_once() {
        let (state, before) = setup().await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "reforge", &start_data()).await);
        assert!(has_me(&mut rx));
        let paid = state.db.read().await.characters[&1].clone();
        assert_eq!(paid["inventory"][1]["aff"], before["inventory"][1]["aff"]);
        let disk = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            disk.db.read().await.characters[&1]["rfPend"],
            paid["rfPend"]
        );
        let other = state.db.read().await.characters[&2].clone();
        assert!(
            handle_inventory_smith_message(
                &state,
                2,
                &tx,
                "reforgePick",
                &json!({"uid":"gear","at":paid["rfPend"]["at"],"take":true})
            )
            .await
        );
        assert!(!has_me(&mut rx));
        assert_eq!(state.db.read().await.characters[&2], other);
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "reforgePick",
                &json!({"uid":"gear","at":paid["rfPend"]["at"],"take":true,"aff":["patk",999999]})
            )
            .await
        );
        assert!(has_me(&mut rx));
        let chosen = state.db.read().await.characters[&1].clone();
        assert!(chosen["rfPend"].is_null());
        assert_eq!(chosen["inventory"][1]["aff"][0], paid["rfPend"]["aff"]);
        assert_eq!(chosen["linhThach"], paid["linhThach"]);
        assert!(
            handle_inventory_smith_message(
                &state,
                1,
                &tx,
                "reforgePick",
                &json!({"uid":"gear","at":paid["rfPend"]["at"],"take":true})
            )
            .await
        );
        assert!(!has_me(&mut rx));
        assert_eq!(state.db.read().await.characters[&1], chosen);
    }
    #[tokio::test]
    async fn failed_persistence_keeps_both_paid_roll_and_pick_atomic() {
        let (state, before) = setup().await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        let path = state.data_dir.join("runtime_db.json");
        let temporary = state.data_dir.join("runtime_db.json.tmp");
        let bytes = tokio::fs::read(&path).await.unwrap();
        tokio::fs::create_dir(&temporary).await.unwrap();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "reforge", &start_data()).await);
        assert!(!has_me(&mut rx));
        assert_eq!(state.db.read().await.characters[&1], before);
        assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        tokio::fs::remove_dir(&temporary).await.unwrap();
        assert!(handle_inventory_smith_message(&state, 1, &tx, "reforge", &start_data()).await);
        assert!(has_me(&mut rx));
        let paid = state.db.read().await.characters[&1].clone();
        let bytes = tokio::fs::read(&path).await.unwrap();
        tokio::fs::create_dir(&temporary).await.unwrap();
        for take in [true, false] {
            assert!(
                handle_inventory_smith_message(
                    &state,
                    1,
                    &tx,
                    "reforgePick",
                    &json!({"uid":"gear","at":paid["rfPend"]["at"],"take":take})
                )
                .await
            );
            assert!(!has_me(&mut rx));
            assert_eq!(state.db.read().await.characters[&1], paid);
            assert_eq!(tokio::fs::read(&path).await.unwrap(), bytes);
        }
    }
    #[tokio::test]
    async fn reforge_and_pick_use_the_actual_websocket_me_pending_protocol() {
        use axum::{routing::get, Router};
        let (state, _) = setup().await;
        state.db.write().await.accounts.insert(
            "reforge".into(),
            crate::state::AccountRecord {
                id: 1,
                username: "reforge".into(),
                password: "test".into(),
                token: "reforge-token".into(),
                gamota_user_id: None,
                gamota_real: false,
                banned: false,
                ban_reason: None,
                created_at: 0,
            },
        );
        state.token_to_account.insert("reforge-token".into(), 1);
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("ws://{}/room/world", listener.local_addr().unwrap());
        let app = Router::new()
            .route("/room/:name", get(crate::ws::ws_handler))
            .with_state(state.clone());
        let server = tokio::spawn(async move {
            axum::serve(listener, app).await.unwrap();
        });
        let (mut ws, _) = connect_async(url).await.unwrap();
        ws.send(Message::Text(
            json!({"_op":"join","options":{"token":"reforge-token"}}).to_string(),
        ))
        .await
        .unwrap();
        let _ = ws.next().await;
        let mut pending_at = Value::Null;
        for take in [None, Some(true)] {
            let (kind, data) = if let Some(take) = take {
                (
                    "reforgePick",
                    json!({"uid":"gear","at":pending_at,"take":take}),
                )
            } else {
                ("reforge", start_data())
            };
            ws.send(Message::Text(
                json!({"_op":"msg","type":kind,"data":data}).to_string(),
            ))
            .await
            .unwrap();
            let me = tokio::time::timeout(std::time::Duration::from_secs(5), async {
                loop {
                    if let Message::Text(raw) = ws.next().await.unwrap().unwrap() {
                        let v: Value = serde_json::from_str(&raw).unwrap();
                        if v["type"] == "me"
                            && if take.is_none() {
                                v["data"]["rfPend"]["uid"] == "gear"
                            } else {
                                v["data"]["rfPend"].is_null()
                                    && v["data"]["inventory"][1]["rf"] == 1
                            }
                        {
                            break v["data"].clone();
                        }
                    }
                }
            })
            .await
            .unwrap();
            if take.is_none() {
                assert_eq!(me["rfPend"]["uid"], "gear");
                assert_eq!(me["rfPend"]["line"], 0);
                pending_at = me["rfPend"]["at"].clone();
                assert_eq!(pending_at, 1);
                assert!(me["rfPend"]["aff"][1].as_f64().unwrap() != 0.);
            } else {
                assert!(me["rfPend"].is_null());
                assert_eq!(me["inventory"][1]["rf"], 1);
            }
        }
        let saved = state.db.read().await.characters[&1].clone();
        let disk: Value = serde_json::from_slice(
            &tokio::fs::read(state.data_dir.join("runtime_db.json"))
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(disk["characters"]["1"], saved);
        ws.close(None).await.unwrap();
        server.abort();
    }
}
