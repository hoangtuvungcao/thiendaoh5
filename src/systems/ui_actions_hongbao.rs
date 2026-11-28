//! Guild red envelopes use the public maps.js totals, split counts and 24h
//! lifetime. The split is chosen once by the server, and every claim debits the
//! same durable budget as the recipient's locked-jade credit.
use super::*;
use crate::state::PersistentDb;
use rand::Rng;
use std::collections::BTreeSet;

const KEY: &str = "ui:guild-hongbao:v1";
const DAY: i64 = 86_400_000;
const SAFE: i64 = 9_007_199_254_740_991;

fn total(item: &str) -> Option<i64> {
    match item {
        "hongBao50" => Some(50),
        "hongBao62" => Some(62),
        "hongBao100" => Some(100),
        "hongBao125" => Some(125),
        "hongBao250" => Some(250),
        "hongBao500" => Some(500),
        "hongBao625" => Some(625),
        "hongBao1250" => Some(1250),
        "hongBao2500" => Some(2500),
        _ => None,
    }
}

fn split(amount: i64) -> Vec<i64> {
    let count = if amount >= 250 { 20 } else { 10 };
    let mut cuts = BTreeSet::from([0, amount]);
    let mut rng = rand::thread_rng();
    while cuts.len() < count + 1 {
        cuts.insert(rng.gen_range(1..amount));
    }
    let cuts: Vec<_> = cuts.into_iter().collect();
    cuts.windows(2).map(|pair| pair[1] - pair[0]).collect()
}

fn membership<'a>(db: &'a PersistentDb, who: u64) -> anyhow::Result<(&'a str, &'a Value)> {
    let ch = db
        .characters
        .get(&who)
        .ok_or_else(|| anyhow!("Không tìm thấy nhân vật."))?;
    let id = ch["guild"]
        .as_str()
        .filter(|id| !id.is_empty())
        .ok_or_else(|| anyhow!("Lì Xì chỉ dùng được trong tông môn."))?;
    let guild = db
        .guilds
        .iter()
        .find(|guild| guild["id"] == id)
        .ok_or_else(|| anyhow!("Tông môn không tồn tại."))?;
    let member = guild["members"]
        .as_array()
        .and_then(|members| {
            members
                .iter()
                .find(|member| member["aid"].as_u64() == Some(who))
        })
        .ok_or_else(|| anyhow!("Không phải thành viên tông môn."))?;
    Ok((id, member))
}

fn rows(db: &PersistentDb) -> Vec<Value> {
    db.liveops_state
        .get(KEY)
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default()
}

/// Reproject existing claim buttons for this authenticated member after join.
/// This never spends a share, creates an envelope, or emits guild-wide chat.
pub(super) fn pending(db: &PersistentDb, who: u64, now: i64) -> Vec<Value> {
    let Ok((guild, member)) = membership(db, who) else {
        return Vec::new();
    };
    if now <= 0 || crate::systems::inventory_smith::character_level(&db.characters[&who]) < 9 {
        return Vec::new();
    }
    let since = member["since"].as_i64().unwrap_or(i64::MAX);
    let receipt = who.to_string();
    let mut packets = db
        .liveops_state
        .get(KEY)
        .and_then(Value::as_array)
        .into_iter()
        .flatten()
        .filter_map(|entry| {
            let id = entry["id"]
                .as_str()
                .filter(|id| !id.is_empty() && id.len() <= 80)?;
            let created = entry["created"].as_i64()?;
            let amount = entry["total"].as_i64()?;
            let packet = &entry["packet"];
            if entry["guild"] != guild
                || entry["from"].as_u64() == Some(who)
                || created > now
                || since > created
                || entry["expires"].as_i64().unwrap_or(0) <= now
                || !entry["claims"].is_object()
                || entry["claims"].get(&receipt).is_some()
                || entry["parts"]
                    .as_array()
                    .and_then(|parts| parts.first())
                    .and_then(Value::as_i64)
                    .unwrap_or(0)
                    <= 0
                || ![50, 62, 100, 125, 250, 500, 625, 1250, 2500].contains(&amount)
                || packet["ch"] != "guild"
                || packet["hb"]["id"] != id
                || packet["hb"]["total"].as_i64() != Some(amount)
                || packet["time"].as_i64() != Some(created)
            {
                return None;
            }
            Some((
                created,
                id.to_owned(),
                json!({"ch":"guild","from":packet["from"],
                "sect":packet["sect"],"time":created,"text":packet["text"],
                "hb":{"id":id,"total":amount}}),
            ))
        })
        .collect::<Vec<_>>();
    packets.sort_by(|a, b| a.0.cmp(&b.0).then_with(|| a.1.cmp(&b.1)));
    packets
        .into_iter()
        .take(50)
        .map(|(_, _, packet)| packet)
        .collect()
}

fn create(
    state: &AppState,
    db: &mut PersistentDb,
    who: u64,
    data: &Value,
    now: i64,
) -> anyhow::Result<(String, Value)> {
    ensure!(now > 0 && data.is_object(), "Yêu cầu Lì Xì không hợp lệ.");
    ensure!(
        data.get("n").is_none_or(|n| n.as_i64() == Some(1)),
        "Mỗi lần phát một bao Lì Xì."
    );
    let (guild, _) = membership(db, who)?;
    let guild = guild.to_owned();
    let ch = &db.characters[&who];
    let uid = data["uid"]
        .as_str()
        .filter(|uid| !uid.is_empty())
        .ok_or_else(|| anyhow!("Thiếu mã vật phẩm."))?;
    let at = ch["inventory"]
        .as_array()
        .and_then(|items| items.iter().position(|item| item["uid"] == uid))
        .ok_or_else(|| anyhow!("Không còn bao Lì Xì này trong túi."))?;
    let item = &ch["inventory"][at];
    let id = item["id"]
        .as_str()
        .ok_or_else(|| anyhow!("Bao Lì Xì không hợp lệ."))?;
    let amount = total(id).ok_or_else(|| anyhow!("Bao Lì Xì không hợp lệ."))?;
    ensure!(
        state
            .items_catalog
            .get(id)
            .is_some_and(|def| def["kind"] == "consumable"),
        "Bao Lì Xì không có trong danh mục."
    );
    ensure!(item["locked"] != true, "Bao Lì Xì đang khóa.");
    ensure!(
        item["refunded"] != true,
        "Gói kèm bao Lì Xì này đã được hoàn tiền."
    );
    let quantity = item["qty"]
        .as_i64()
        .filter(|n| *n > 0)
        .ok_or_else(|| anyhow!("Số lượng Lì Xì không hợp lệ."))?;
    let mut envelopes = rows(db);
    envelopes.retain(|entry| entry["expires"].as_i64().unwrap_or(0) > now);
    // The public client promises a full-queue refusal but supplies no numeric
    // cap. This server keeps at most fifty unclaimed envelopes per guild.
    ensure!(
        envelopes
            .iter()
            .filter(|entry| entry["guild"] == guild
                && entry["parts"]
                    .as_array()
                    .is_some_and(|parts| !parts.is_empty()))
            .count()
            < 50,
        "Tông môn đang có quá nhiều bao Lì Xì chưa nhận hết."
    );
    let name = ch["name"].as_str().unwrap_or("").to_owned();
    let sect = ch["sect"].clone();
    let envelope_id = format!("hb:{}", uuid::Uuid::new_v4());
    let packet = json!({"ch":"guild","from":name,"sect":sect,"time":now,
        "text":format!("{name} phát Lì Xì {amount} Tiên Ngọc khoá — mau mở nhận!"),
        "hb":{"id":envelope_id,"total":amount}});
    envelopes.push(
        json!({"id":envelope_id,"guild":guild,"from":who,"name":name,
        "created":now,"expires":now.saturating_add(DAY),"total":amount,
        "parts":split(amount),"claims":{},"packet":packet}),
    );
    let items = db.characters.get_mut(&who).unwrap()["inventory"]
        .as_array_mut()
        .unwrap();
    if quantity == 1 {
        items.remove(at);
    } else {
        items[at]["qty"] = json!(quantity - 1);
    }
    db.liveops_state.insert(KEY.into(), json!(envelopes));
    Ok((guild, packet))
}

pub(super) fn claim(
    db: &mut PersistentDb,
    who: u64,
    data: &Value,
    now: i64,
) -> anyhow::Result<Value> {
    ensure!(now > 0 && data.is_object(), "Yêu cầu Lì Xì không hợp lệ.");
    let id = data["id"]
        .as_str()
        .filter(|id| id.len() <= 80)
        .ok_or_else(|| anyhow!("Mã Lì Xì không hợp lệ."))?;
    let (guild, member) = membership(db, who)?;
    let since = member["since"].as_i64().unwrap_or(i64::MAX);
    let ch = &db.characters[&who];
    // Trúc Cơ is the same local anti-alt gate used for guild creation. The
    // public messages establish a realm gate without exposing its threshold.
    ensure!(
        crate::systems::inventory_smith::character_level(ch) >= 9,
        "Cần đạt Trúc Cơ để nhận Lì Xì."
    );
    let mut envelopes = rows(db);
    let envelope = envelopes
        .iter_mut()
        .find(|entry| entry["id"] == id)
        .ok_or_else(|| anyhow!("Bao Lì Xì đã hết hạn hoặc không tồn tại."))?;
    ensure!(
        envelope["guild"] == guild,
        "Bao Lì Xì này của tông môn khác."
    );
    ensure!(
        envelope["from"].as_u64() != Some(who),
        "Lì Xì của chính mình thì để đồng môn nhận."
    );
    ensure!(
        envelope["expires"].as_i64().unwrap_or(0) > now,
        "Bao Lì Xì đã hết hạn."
    );
    ensure!(
        since <= envelope["created"].as_i64().unwrap_or(0),
        "Bạn vào tông sau lúc bao Lì Xì được phát."
    );
    let receipt = who.to_string();
    ensure!(
        envelope["claims"].get(&receipt).is_none(),
        "Bạn đã nhận bao Lì Xì này rồi."
    );
    let amount = envelope["parts"]
        .as_array()
        .and_then(|parts| parts.first())
        .and_then(Value::as_i64)
        .filter(|n| *n > 0)
        .ok_or_else(|| anyhow!("Chậm tay rồi — bao Lì Xì đã được nhận hết."))?;
    let balance = ch["wallet"]["khoa"].as_i64().unwrap_or(0);
    let next = balance
        .checked_add(amount)
        .filter(|n| (0..=SAFE).contains(n))
        .ok_or_else(|| anyhow!("Tiên Ngọc khoá đã vượt giới hạn."))?;
    envelope["parts"].as_array_mut().unwrap().remove(0);
    ensure!(envelope["claims"].is_object(), "Sổ Lì Xì không hợp lệ.");
    envelope["claims"][receipt] = json!(amount);
    let response = json!({"kind":"success","text":format!("Nhận được {amount} Tiên Ngọc khoá từ Lì Xì của {}.",envelope["name"].as_str().unwrap_or("đồng môn"))});
    db.characters.get_mut(&who).unwrap()["wallet"]["khoa"] = json!(next);
    db.liveops_state.insert(KEY.into(), json!(envelopes));
    Ok(response)
}

/// Only this one useItem family needs the whole database for the guild ledger.
/// The caller invokes it before the generic per-character consumable branch.
pub(super) async fn use_item(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    data: &Value,
) -> bool {
    let room = room_arc.write().await;
    let candidate = {
        let db = state.db.read().await;
        db.characters
            .get(&who)
            .and_then(|ch| ch["inventory"].as_array())
            .and_then(|items| items.iter().find(|item| item["uid"] == data["uid"]))
            .and_then(|item| item["id"].as_str())
            .and_then(total)
            .is_some()
    };
    if !candidate {
        return false;
    }
    let Some(player) = room
        .players
        .get(sid)
        .filter(|p| {
            p.account_id == who && p.session_id == sid && p.tx.same_channel(tx) && !tx.is_closed()
        })
        .cloned()
    else {
        reject_action(tx, "Phiên nhân vật không hợp lệ.");
        return true;
    };
    if player.hp <= 0
        || player.dead_at != 0
        || matches!(
            player.action.as_str(),
            "dead" | "breakthrough" | "tribulation"
        )
    {
        reject_action(tx, "Đang bận hoặc tử trận.");
        return true;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let result = state
        .mutate_persisted_finalized(
            |db| {
                authorize(state, db, &room, &player, sid, who)?;
                let (guild, packet) = create(state, db, who, data, now)?;
                Ok((guild, packet, Value::Null))
            },
            |db, (_, _, ch)| *ch = db.characters[&who].clone(),
        )
        .await;
    match result {
        Err(error) => reject_action(tx, &error.to_string()),
        Ok((guild, packet, ch)) => {
            if state
                .active_sessions
                .get(&who)
                .is_some_and(|active| active.value() == sid)
            {
                send_room_msg(tx, "me", ch);
            }
            drop(room);
            let recipients = {
                let db = state.db.read().await;
                db.characters
                    .iter()
                    .filter(|(_, ch)| ch["guild"] == guild)
                    .map(|(id, _)| *id)
                    .collect::<std::collections::HashSet<_>>()
            };
            let rooms: Vec<_> = state
                .rooms
                .iter()
                .map(|room| room.value().clone())
                .collect();
            for room in rooms {
                let room = room.read().await;
                for p in room
                    .players
                    .values()
                    .filter(|p| recipients.contains(&p.account_id))
                {
                    if state
                        .active_sessions
                        .get(&p.account_id)
                        .is_some_and(|active| active.value() == &p.session_id)
                    {
                        send_room_msg(&p.tx, "chat", packet.clone());
                    }
                }
            }
        }
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    fn fixture() -> PersistentDb {
        let mut db = PersistentDb::default();
        for who in 1..=25 {
            db.characters.insert(
                who,
                json!({"name":format!("P{who}"),"guild":"g","realm":1,"layer":1,
                "wallet":{"khoa":0},"inventory":[{"uid":"envelope","id":"hongBao250","qty":1}]}),
            );
        }
        db.guilds.push(json!({"id":"g","members":(1..=25).map(|aid|json!({"aid":aid,"since":1})).collect::<Vec<_>>()}));
        db
    }

    #[test]
    fn split_is_positive_and_conserves_every_public_total() {
        for id in [
            "hongBao50",
            "hongBao62",
            "hongBao100",
            "hongBao125",
            "hongBao250",
            "hongBao500",
            "hongBao625",
            "hongBao1250",
            "hongBao2500",
        ] {
            let total = total(id).unwrap();
            for _ in 0..20 {
                let parts = split(total);
                assert_eq!(parts.len(), if total >= 250 { 20 } else { 10 });
                assert!(parts.iter().all(|n| *n > 0));
                assert_eq!(parts.iter().sum::<i64>(), total);
            }
        }
    }

    #[test]
    fn guild_claims_reject_forgery_replays_own_late_and_exhaustion() {
        let state = crate::state::test_support::state();
        let mut db = fixture();
        let (_, packet) = create(&state, &mut db, 1, &json!({"uid":"envelope"}), 100).unwrap();
        assert!(db.characters[&1]["inventory"]
            .as_array()
            .unwrap()
            .is_empty());
        let request = json!({"id":packet["hb"]["id"],"amount":9999999,"guild":"fake"});
        for who in [1, 22, 23, 24] {
            if who == 22 {
                db.characters.get_mut(&who).unwrap()["guild"] = json!("other");
            }
            if who == 23 {
                db.guilds[0]["members"][22]["since"] = json!(101);
            }
            if who == 24 {
                db.characters.get_mut(&who).unwrap()["realm"] = json!(0);
            }
            assert!(claim(&mut db, who, &request, 101).is_err());
        }
        for who in 2..=21 {
            claim(&mut db, who, &request, 101).unwrap();
            let before = db.clone();
            assert!(claim(&mut db, who, &request, 101).is_err());
            assert_eq!(db, before);
        }
        assert_eq!(
            (2..=21)
                .map(|who| db.characters[&who]["wallet"]["khoa"].as_i64().unwrap())
                .sum::<i64>(),
            250
        );
        assert!(claim(&mut db, 25, &request, 101).is_err());
        let before = db.clone();
        assert!(claim(&mut db, 25, &json!({"id":"hb:forged","amount":9999}), 101).is_err());
        assert_eq!(db, before);
    }

    #[test]
    fn failed_creation_and_expired_claim_leave_assets_unchanged() {
        let state = crate::state::test_support::state();
        let mut db = fixture();
        let before = db.clone();
        assert!(create(&state, &mut db, 1, &json!({"uid":"envelope","n":2}), 100).is_err());
        assert_eq!(db, before);
        let (_, packet) = create(&state, &mut db, 1, &json!({"uid":"envelope"}), 100).unwrap();
        let before = db.clone();
        assert!(claim(&mut db, 2, &json!({"id":packet["hb"]["id"]}), 100 + DAY).is_err());
        assert_eq!(db, before);
    }

    #[test]
    fn pending_projection_preserves_ledger_and_only_shows_current_eligible_unclaimed_buttons() {
        let state = crate::state::test_support::state();
        let mut db = fixture();
        let (_, packet) = create(&state, &mut db, 1, &json!({"uid":"envelope"}), 100).unwrap();
        let before = db.clone();
        assert_eq!(pending(&db, 2, 101), vec![packet.clone()]);
        assert_eq!(db, before);
        assert!(pending(&db, 1, 101).is_empty());
        assert!(pending(&db, 2, 100 + DAY).is_empty());
        db.characters.get_mut(&22).unwrap()["guild"] = json!("other");
        db.guilds[0]["members"][22]["since"] = json!(101);
        db.characters.get_mut(&24).unwrap()["realm"] = json!(0);
        for who in [22, 23, 24] {
            assert!(pending(&db, who, 101).is_empty());
        }
        claim(&mut db, 2, &json!({"id":packet["hb"]["id"]}), 101).unwrap();
        assert!(pending(&db, 2, 101).is_empty());
        for who in 3..=21 {
            claim(&mut db, who, &json!({"id":packet["hb"]["id"]}), 101).unwrap();
        }
        assert!(pending(&db, 25, 101).is_empty());
    }
}
