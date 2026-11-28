//! Server-observed Phong Thần firsts. Existing high-level characters are not
//! assigned fictional historical positions when this feature is enabled.
use super::*;

#[derive(Clone)]
struct Milestone {
    id: String,
    name: String,
    stat: &'static str,
    at: i64,
    slots: usize,
    final_realm: bool,
}

fn milestones(state: &AppState) -> Vec<Milestone> {
    let realms = state.mechanics_raw["realms"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or(&[]);
    let mut rows: Vec<_> = realms
        .iter()
        .enumerate()
        .skip(1)
        .map(|(i, realm)| Milestone {
            id: format!("realm{i}"),
            name: format!("Đột phá {}", realm["name"].as_str().unwrap_or("cảnh giới")),
            stat: "realm",
            at: i as i64,
            slots: 3,
            final_realm: i + 1 == realms.len(),
        })
        .collect();
    for (id, name, stat, at) in [
        ("tower50", "Qua tầng 50 Trấn Yêu Tháp", "tower", 50),
        ("tower100", "Qua tầng 100 Trấn Yêu Tháp", "tower", 100),
        ("sword30", "Phi Kiếm cấp 30", "sword", 30),
        ("sword50", "Phi Kiếm cấp 50", "sword", 50),
        ("dao50", "Đạo Quả đạt Quả Vị 50", "dao", 50),
        ("dao100", "Đạo Quả đạt Quả Vị 100", "dao", 100),
        ("luyenThe90", "Luyện thành Bất Diệt Thân", "lt", 90),
        ("kinhMach72", "Đại Chu Thiên", "km", 72),
        ("phapTuong10", "Pháp Tướng mười sao", "pt", 10),
    ] {
        rows.push(Milestone {
            id: id.into(),
            name: name.into(),
            stat,
            at,
            slots: 1,
            final_realm: false,
        });
    }
    rows
}

fn stat(ch: &Value, stat: &str) -> i64 {
    match stat {
        "realm" => number(&ch["realm"]),
        "tower" => number(&ch["tower"]["best"]),
        "sword" => number(&ch["sword"]["lv"]),
        "dao" => number(&ch["dq"]["vi"]),
        "lt" => number(&ch["tuLuyen"]["lt"]["s"]),
        "km" => ch["tuLuyen"]["km"]["n"]
            .as_array()
            .into_iter()
            .flatten()
            .map(number)
            .sum(),
        "pt" => ch["tuLuyen"]["nt"]["forms"]
            .as_object()
            .into_iter()
            .flat_map(|forms| forms.values())
            .map(number)
            .max()
            .unwrap_or(0),
        _ => 0,
    }
}

fn reward(state: &AppState, row: &Milestone, position: usize) -> Result<Value> {
    let title = state
        .items_catalog
        .iter()
        .find(|(_, item)| item["use"]["title"] == "tienPhong")
        .map(|(id, _)| id.as_str())
        .ok_or_else(|| anyhow!("Thiếu Lệnh Bài Tiên Lộ Tiên Phong."))?;
    ensure!(
        state.items_catalog.contains_key("tranhBaLenhPhu"),
        "Thiếu Tranh Bá Lệnh Phù."
    );
    let mut items = vec![
        json!({"id":title,"qty":1}),
        json!({"id":"tranhBaLenhPhu","qty":if position==0 {100} else {60}}),
    ];
    if row.final_realm && position == 0 {
        ensure!(
            state.items_catalog.contains_key("cos_khungPhongThan"),
            "Thiếu khung Phong Thần."
        );
        items.push(json!({"id":"cos_khungPhongThan","qty":1}));
    }
    Ok(json!({"khoa":if position==0 {500} else {300},"items":items}))
}

pub(super) fn capture(
    state: &AppState,
    before: &PersistentDb,
    after: &mut PersistentDb,
    now: i64,
) -> Result<()> {
    for milestone in milestones(state) {
        let key = format!("first:{}", milestone.id);
        let mut rows = after
            .liveops_state
            .get(&key)
            .and_then(|row| row["rows"].as_array())
            .cloned()
            .unwrap_or_default();
        if rows.len() >= milestone.slots {
            continue;
        }
        let mut crossed: Vec<_> = after
            .characters
            .iter()
            .filter_map(|(aid, ch)| {
                let previous = before.characters.get(aid)?;
                (stat(previous, milestone.stat) < milestone.at
                    && stat(ch, milestone.stat) >= milestone.at
                    && !rows.iter().any(|row| row["aid"].as_u64() == Some(*aid)))
                .then_some(*aid)
            })
            .collect();
        // Normal actions affect one character and are serialized by the DB.
        // A single administrative batch has no finer observable time ordering.
        crossed.sort_unstable();
        for aid in crossed.into_iter().take(milestone.slots - rows.len()) {
            let position = rows.len();
            let grant = reward(state, &milestone, position)?;
            let ch = after.characters.get_mut(&aid).unwrap();
            let mail_id = format!("liveops:first:{}:{aid}", milestone.id);
            let subject = format!("Phong Thần — {} (hạng {})", milestone.name, position + 1);
            super::ranks::send_reward(ch, &mail_id, &subject, &grant, now)?;
            rows.push(
                json!({"aid":aid,"name":ch["name"].as_str().unwrap_or("Đạo Hữu"),
                "sect":ch["sect"].as_str().unwrap_or("thaiHu"),
                "gender":ch["appearance"]["gender"].as_str().unwrap_or("nam"),
                "realm":number(&ch["realm"]),"at":now,"pos":position+1}),
            );
        }
        if !rows.is_empty() {
            after.liveops_state.insert(key, json!({"rows":rows}));
        }
    }
    Ok(())
}

pub(super) fn view(db: &PersistentDb) -> Value {
    let rows: serde_json::Map<_, _> = db
        .liveops_state
        .iter()
        .filter_map(|(key, value)| {
            let id = key.strip_prefix("first:")?;
            let rows = value["rows"].as_array()?;
            Some((id.to_owned(), Value::Array(rows.clone())))
        })
        .collect();
    Value::Object(rows)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn character(name: &str, realm: i64) -> Value {
        json!({"name":name,"sect":"thaiHu","appearance":{"gender":"nu"},"realm":realm,"mail":[]})
    }

    #[test]
    fn only_observed_crossings_occupy_slots_with_public_rewards() {
        let state = crate::state::test_support::state();
        let mut db = PersistentDb::default();
        db.characters.insert(99, character("Already there", 10));
        capture(&state, &PersistentDb::default(), &mut db, 1).unwrap();
        assert_eq!(view(&db), json!({}));
        for aid in [4, 3, 2, 1] {
            db.characters
                .insert(aid, character(&format!("Player{aid}"), 0));
            let before = db.clone();
            db.characters.get_mut(&aid).unwrap()["realm"] = json!(1);
            capture(&state, &before, &mut db, aid as i64 + 100).unwrap();
        }
        let data = view(&db);
        assert_eq!(data["realm1"].as_array().unwrap().len(), 3);
        assert_eq!(data["realm1"][0]["aid"], 4);
        assert_eq!(data["realm1"][2]["aid"], 2);
        assert!(data["realm1"][0]["mail"].is_null());
        assert_eq!(db.characters[&4]["mail"][0]["khoa"], 500);
        assert_eq!(db.characters[&3]["mail"][0]["khoa"], 300);
        assert!(db.characters[&1]["mail"].as_array().unwrap().is_empty());
        let before = db.clone();
        capture(&state, &before, &mut db, 200).unwrap();
        assert_eq!(db.characters[&4]["mail"].as_array().unwrap().len(), 1);
    }

    #[test]
    fn cultivation_and_final_realm_match_public_fields_and_frame() {
        let state = crate::state::test_support::state();
        let last = state.mechanics_raw["realms"].as_array().unwrap().len() as i64 - 1;
        let mut db = PersistentDb::default();
        db.characters.insert(1, character("First", last - 1));
        let before = db.clone();
        let ch = db.characters.get_mut(&1).unwrap();
        ch["realm"] = json!(last);
        ch["tuLuyen"] =
            json!({"km":{"n":[9,9,9,9,9,9,9,9]},"lt":{"s":90},"nt":{"forms":{"thanhLong":10}}});
        capture(&state, &before, &mut db, 10).unwrap();
        let data = view(&db);
        for id in ["kinhMach72", "luyenThe90", "phapTuong10"] {
            assert_eq!(data[id][0]["aid"], 1);
        }
        assert!(db.characters[&1]["mail"]
            .as_array()
            .unwrap()
            .iter()
            .any(|mail| mail["items"]
                .as_array()
                .unwrap()
                .iter()
                .any(|item| item["id"] == "cos_khungPhongThan")));
    }

    #[tokio::test]
    async fn crossing_mail_and_slots_commit_rollback_and_restart_together() {
        let state = crate::state::test_support::state();
        state
            .mutate_persisted(|db| {
                db.characters.insert(1, character("Durable", 0));
                Ok(())
            })
            .await
            .unwrap();
        let before = state.db.read().await.clone();
        let file = state.data_dir.join("runtime_db.json");
        let backup = state.data_dir.join("firsts-test-backup.json");
        std::fs::rename(&file, &backup).unwrap();
        std::fs::create_dir(&file).unwrap();
        assert!(state
            .mutate_persisted(|db| {
                db.characters.get_mut(&1).unwrap()["realm"] = json!(1);
                Ok(())
            })
            .await
            .is_err());
        assert_eq!(*state.db.read().await, before);
        std::fs::remove_dir(&file).unwrap();
        std::fs::rename(&backup, &file).unwrap();
        state
            .mutate_persisted(|db| {
                db.characters.get_mut(&1).unwrap()["realm"] = json!(1);
                Ok(())
            })
            .await
            .unwrap();
        let persisted = state.db.read().await.clone();
        assert_eq!(view(&persisted)["realm1"][0]["aid"], 1);
        assert_eq!(
            persisted.characters[&1]["mail"].as_array().unwrap().len(),
            1
        );
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            restored.db.read().await.liveops_state,
            persisted.liveops_state
        );
        assert_eq!(
            restored.db.read().await.characters[&1]["mail"],
            persisted.characters[&1]["mail"]
        );
    }
}
