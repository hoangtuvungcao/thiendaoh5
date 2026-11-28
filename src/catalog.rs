//! SQL-backed immutable rules shared by synchronous gameplay systems.
use anyhow::{Context, Result};
use serde_json::Value;
use std::{collections::HashMap, sync::OnceLock};

pub const REQUIRED_DOCUMENTS: &[&str] = &[
    "tkl_full_maps_monsters_quests_npcs",
    "tkl_full_mechanics",
    "tkl_full_items",
    "initial_character_template",
    "inventory_affix_data",
    "inventory_reforge_data",
    "liveops_public_data",
    "shop_public_data",
    "progression_tam_phap_data",
    "tkl_arena_public",
    "tkl_garden_public",
    "tkl_companion_public",
    "tkl_ky_duyen_public",
];

static DOCUMENTS: OnceLock<HashMap<String, Value>> = OnceLock::new();

pub fn validate(documents: &HashMap<String, Value>) -> Result<()> {
    for name in REQUIRED_DOCUMENTS {
        let value = documents
            .get(*name)
            .with_context(|| format!("SQL catalog {name} is missing; apply database.sql"))?;
        anyhow::ensure!(
            value.as_object().is_some_and(|value| !value.is_empty())
                || value.as_array().is_some_and(|value| !value.is_empty()),
            "SQL catalog {name} must be a nonempty object or array"
        );
    }
    for (document, fields) in [
        (
            "tkl_full_maps_monsters_quests_npcs",
            &["maps", "monsters", "quests", "npcs"][..],
        ),
        ("tkl_full_mechanics", &["sects", "realms", "skills"][..]),
        ("tkl_full_items", &["items"][..]),
    ] {
        for field in fields {
            let value = &documents[document][*field];
            anyhow::ensure!(
                value.as_object().is_some_and(|value| !value.is_empty())
                    || value.as_array().is_some_and(|value| !value.is_empty()),
                "SQL catalog {document} is missing nonempty field {field}"
            );
        }
    }
    Ok(())
}

pub fn initialize(documents: HashMap<String, Value>) -> Result<()> {
    validate(&documents)?;
    DOCUMENTS
        .set(documents)
        .map_err(|_| anyhow::anyhow!("SQL catalogs were already initialized"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sql_fixtures_include_every_required_gameplay_catalog() {
        validate(&test_documents()).unwrap();
    }

    #[test]
    fn missing_or_empty_sql_catalog_fails_without_file_fallback() {
        let mut documents = test_documents();
        documents.remove("tkl_arena_public");
        assert!(validate(&documents).is_err());
        documents.insert("tkl_arena_public".into(), serde_json::json!({}));
        assert!(validate(&documents).is_err());
        let mut documents = test_documents();
        documents.get_mut("tkl_full_items").unwrap()["items"] = serde_json::json!([]);
        assert!(validate(&documents).is_err());
    }
}

pub fn document(name: &str) -> &'static Value {
    #[cfg(test)]
    let documents = DOCUMENTS.get_or_init(test_documents);
    #[cfg(not(test))]
    let documents = DOCUMENTS
        .get()
        .expect("SQL catalogs must be initialized before gameplay");
    documents
        .get(name)
        .unwrap_or_else(|| panic!("Required SQL catalog {name} is missing"))
}

/// Test fixtures come from the same SQL seed as deployed servers.
#[cfg(test)]
pub(crate) fn test_documents() -> HashMap<String, Value> {
    static FIXTURES: OnceLock<HashMap<String, Value>> = OnceLock::new();
    FIXTURES
        .get_or_init(|| {
            let sql = include_str!("../database.sql");
            let mut parts = sql.split("$h5_doc$");
            let mut documents = HashMap::new();
            while let Some(prefix) = parts.next() {
                let Some(payload) = parts.next() else { break };
                let name = prefix
                    .rsplit_once("VALUES ('")
                    .expect("SQL catalog insert prefix")
                    .1
                    .split('\'')
                    .next()
                    .unwrap();
                if REQUIRED_DOCUMENTS.contains(&name) {
                    documents.insert(
                        name.to_owned(),
                        serde_json::from_str(payload).expect("valid SQL catalog fixture"),
                    );
                }
            }
            assert!(
                documents.len() == REQUIRED_DOCUMENTS.len(),
                "database.sql must contain every H5 catalog fixture"
            );
            documents
        })
        .clone()
}
