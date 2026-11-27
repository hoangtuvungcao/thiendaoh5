//! Public UI contract: `med: { unit, n }`, partitioned by item, gear quality
//! and currency. Samples are actual, atomically settled local trades. The
//! public client does not specify retention: this server retains its latest
//! 20,000 completed sales, not asking prices or cancelled/failed purchases.
use crate::state::{AppState, PersistentDb};
use serde_json::{json, Value};

const MAX_SALES: usize = 20_000;

pub(super) fn record(db: &mut PersistentDb, listing: &Value, now: i64) {
    let Some(qty) = listing["item"]["qty"].as_i64().filter(|n| *n > 0) else {
        return;
    };
    let Some(total) = listing["total"].as_i64().filter(|n| *n > 0) else {
        return;
    };
    // Never trust an optional display `unit` over the amount actually paid.
    if total % qty != 0 {
        return;
    }
    db.market_sales.push(json!({
        "id": listing["item"]["id"],
        "q": listing["item"]["q"].as_i64().unwrap_or(0),
        "cur": listing["cur"], "unit": total / qty, "qty": qty, "at": now
    }));
    let excess = db.market_sales.len().saturating_sub(MAX_SALES);
    if excess > 0 {
        db.market_sales.drain(..excess);
    }
}

pub(super) fn median(
    state: &AppState,
    db: &PersistentDb,
    id: &str,
    quality: i64,
    currency: &str,
) -> Value {
    let Some(definition) = state.items_catalog.get(id) else {
        return Value::Null;
    };
    if !matches!(currency, "ngoc" | "ltt" | "td") || quality < 0 {
        return Value::Null;
    }
    let gear = definition["kind"] == "gear";
    let mut samples: Vec<i64> = db
        .market_sales
        .iter()
        .filter(|sale| {
            sale["id"].as_str() == Some(id)
                && sale["cur"].as_str() == Some(currency)
                && (!gear || sale["q"].as_i64().unwrap_or(0) == quality)
        })
        .filter_map(|sale| sale["unit"].as_i64().filter(|unit| *unit > 0))
        .collect();
    if samples.is_empty() {
        return Value::Null;
    }
    samples.sort_unstable();
    let n = samples.len();
    let unit = if n % 2 == 1 {
        json!(samples[n / 2])
    } else {
        // Widen before addition, including malformed legacy values near i64::MAX.
        json!((i128::from(samples[n / 2 - 1]) + i128::from(samples[n / 2])) as f64 / 2.0)
    };
    json!({"unit": unit, "n": n})
}

pub(super) fn view(
    state: &AppState,
    db: &PersistentDb,
    account_id: u64,
    data: &Value,
    mine_only: bool,
) -> Value {
    let mut result = super::market_rows(state, &db.market_listings, account_id, data, mine_only);
    if let Some(rows) = result["rows"].as_array_mut() {
        for row in rows {
            row["med"] = median(
                state,
                db,
                row["item"]["id"].as_str().unwrap_or(""),
                row["item"]["q"].as_i64().unwrap_or(0),
                row["cur"].as_str().unwrap_or("ngoc"),
            );
        }
    }
    result
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn median_uses_settled_unit_prices_separates_currency_and_gear_quality() {
        let state = crate::state::test_support::state();
        let mut db = PersistentDb::default();
        let add = |db: &mut PersistentDb, id: &str, q, cur, total, qty| {
            record(
                db,
                &json!({"item":{"id":id,"q":q,"qty":qty},"cur":cur,"total":total,"unit":999999}),
                100,
            );
        };
        assert!(median(&state, &db, "hoiKhiDan", 0, "ngoc").is_null());
        for total in [20, 200, 40] {
            add(&mut db, "hoiKhiDan", 0, "ngoc", total, 2);
        }
        add(&mut db, "hoiKhiDan", 0, "td", 800, 2);
        assert_eq!(
            median(&state, &db, "hoiKhiDan", 0, "ngoc"),
            json!({"unit":20,"n":3})
        );
        assert_eq!(
            median(&state, &db, "hoiKhiDan", 0, "td"),
            json!({"unit":400,"n":1})
        );
        add(&mut db, "wp_thaiHu_1", 1, "ngoc", 10, 1);
        add(&mut db, "wp_thaiHu_1", 1, "ngoc", 21, 1);
        add(&mut db, "wp_thaiHu_1", 2, "ngoc", 999, 1);
        assert_eq!(
            median(&state, &db, "wp_thaiHu_1", 1, "ngoc"),
            json!({"unit":15.5,"n":2})
        );
        assert!(median(&state, &db, "unknown", 0, "ngoc").is_null());
        assert!(median(&state, &db, "hoiKhiDan", 0, "khoa").is_null());
    }

    #[tokio::test]
    async fn market_history_commits_once_with_sale_and_survives_restart() {
        let state = crate::state::test_support::state();
        {
            let mut db = state.db.write().await;
            db.characters.insert(1,json!({"name":"Seller","inventory":[{"id":"hoiKhiDan","uid":"stock","qty":6}],"wallet":{"ngoc":0}}));
            db.characters.insert(
                2,
                json!({"name":"Buyer","inventory":[],"wallet":{"ngoc":1000}}),
            );
        }
        let trade = |db: &mut PersistentDb, who, cmd, data: Value| {
            super::super::market_transaction(&state, db, who, cmd, &data, 1000)
        };
        state
            .mutate_persisted(|db| {
                trade(
                    db,
                    1,
                    "marketSell",
                    json!({"uid":"stock","qty":2,"unit":17,"n":2}),
                )
            })
            .await
            .unwrap();
        let id = state.db.read().await.market_listings[0]["id"].clone();
        assert!(state.db.read().await.market_sales.is_empty());
        let before = state.db.read().await.clone();
        let file = state.data_dir.join("runtime_db.json");
        let backup = state.data_dir.join("history-test-backup.json");
        std::fs::rename(&file, &backup).unwrap();
        std::fs::create_dir(&file).unwrap();
        assert!(state
            .mutate_persisted(|db| trade(db, 2, "marketBuy", json!({"id":id})))
            .await
            .is_err());
        assert_eq!(state.db.read().await.market_sales, before.market_sales);
        assert_eq!(state.db.read().await.characters, before.characters);
        std::fs::remove_dir(&file).unwrap();
        std::fs::rename(&backup, &file).unwrap();
        state
            .mutate_persisted(|db| trade(db, 2, "marketBuy", json!({"id":id})))
            .await
            .unwrap();
        assert!(state
            .mutate_persisted(|db| trade(db, 2, "marketBuy", json!({"id":id})))
            .await
            .is_err());
        let db = state.db.read().await;
        assert_eq!(db.market_sales.len(), 1);
        let market = view(&state, &db, 2, &json!({}), false);
        assert!(market["rows"].as_array().unwrap().is_empty());
        assert_eq!(
            median(&state, &db, "hoiKhiDan", 0, "ngoc"),
            json!({"unit":17,"n":1})
        );
        drop(db);
        let restored = AppState::load(state.base_dir.clone()).unwrap();
        assert_eq!(
            median(
                &restored,
                &*restored.db.read().await,
                "hoiKhiDan",
                0,
                "ngoc"
            ),
            json!({"unit":17,"n":1})
        );
    }

    #[test]
    fn history_is_bounded_and_old_saves_need_no_migration() {
        let mut db = PersistentDb::default();
        let listing = json!({"item":{"id":"hoiKhiDan","qty":1},"cur":"ngoc","total":1});
        for at in 0..MAX_SALES + 2 {
            record(&mut db, &listing, at as i64);
        }
        assert_eq!(db.market_sales.len(), MAX_SALES);
        assert_eq!(db.market_sales[0]["at"], 2);
        let mut old = serde_json::to_value(PersistentDb::default()).unwrap();
        old.as_object_mut().unwrap().remove("market_sales");
        assert!(serde_json::from_value::<PersistentDb>(old)
            .unwrap()
            .market_sales
            .is_empty());
    }
}
