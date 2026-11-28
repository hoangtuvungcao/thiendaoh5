//! Catalog-backed item actions which do not use the garden/companion handlers.
//! The caller commits the effect and inventory debit in the same transaction.
use crate::state::{AppState, PersistentDb};
use anyhow::{anyhow, ensure, Result};
use serde_json::{json, Value};

const SAFE: i64 = 9_007_199_254_740_991;
const ATTRS: [&str; 4] = ["canCot", "lucDao", "thanPhap", "linhThuc"];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) struct Outcome {
    pub consumed: i64,
    pub recalculate: bool,
}

fn add(target: &mut Value, amount: i64) -> Result<()> {
    let current = target.as_i64().unwrap_or(0);
    ensure!(
        (0..=SAFE).contains(&current),
        "Giá trị hiện tại không hợp lệ."
    );
    let next = current
        .checked_add(amount)
        .filter(|n| (0..=SAFE).contains(n));
    *target = json!(next.ok_or_else(|| anyhow!("Giá trị đã vượt giới hạn."))?);
    Ok(())
}

/// Only the server catalog and the owned inventory row select an action.
/// Stage even standalone callers so a failed refund cannot partly reset state.
pub(crate) fn apply(
    state: &AppState,
    ch: &mut Value,
    item: &Value,
    requested: i64,
) -> Result<Option<Outcome>> {
    let id = item["id"].as_str().unwrap_or("");
    if !matches!(
        id,
        "tayTuyDan" | "tayKinhDan" | "tinhNghiepDan" | "linhThachLenh"
    ) {
        return Ok(None);
    }
    ensure!(
        (1..=999).contains(&requested),
        "Số lượng vật phẩm không hợp lệ."
    );
    let mut next = ch.clone();
    let consumed;
    let mut recalculate = false;
    match id {
        "tayTuyDan" => {
            ensure!(
                item["use"]["resetAttrs"] == true,
                "Thuộc tính vật phẩm không hợp lệ."
            );
            let mut refund = 0_i64;
            for key in ATTRS {
                let n = next["attrs"][key].as_i64().unwrap_or(0);
                ensure!((0..=SAFE).contains(&n), "Điểm thuộc tính không hợp lệ.");
                refund = refund
                    .checked_add(n)
                    .filter(|n| *n <= SAFE)
                    .ok_or_else(|| anyhow!("Điểm thuộc tính đã vượt giới hạn."))?;
            }
            ensure!(refund > 0, "Chưa cộng điểm thuộc tính để hoàn lại.");
            add(&mut next["attrPoints"], refund)?;
            for key in ATTRS {
                next["attrs"][key] = json!(0);
            }
            consumed = 1;
            recalculate = true;
        }
        "tayKinhDan" => {
            ensure!(
                item["use"]["resetSkills"] == true,
                "Thuộc tính vật phẩm không hợp lệ."
            );
            let learned = next["skills"]
                .as_object()
                .ok_or_else(|| anyhow!("Dữ liệu võ công không hợp lệ."))?;
            let mut refund = 0_i64;
            let mut reset = serde_json::Map::new();
            for (skill, value) in learned {
                let def = state
                    .skills_catalog
                    .get(skill)
                    .ok_or_else(|| anyhow!("Võ công đã học không có trong danh mục."))?;
                let level = value
                    .as_i64()
                    .filter(|n| (0..=100).contains(n))
                    .ok_or_else(|| anyhow!("Cấp võ công không hợp lệ."))?;
                let soft = if def["type"] == "ultimate" { 5 } else { 10 };
                let cost: i64 = (1..=level)
                    .map(|n| {
                        if def["basic"].is_object() && n == 1 {
                            0
                        } else if n > soft {
                            2
                        } else {
                            1
                        }
                    })
                    .sum();
                refund = refund
                    .checked_add(cost)
                    .filter(|n| *n <= SAFE)
                    .ok_or_else(|| anyhow!("Điểm võ công đã vượt giới hạn."))?;
                if def["basic"].is_object() && level > 0 {
                    reset.insert(skill.clone(), json!(1));
                }
            }
            ensure!(refund > 0, "Chưa tiêu điểm lĩnh ngộ để hoàn lại.");
            add(&mut next["skillPoints"], refund)?;
            if let Some(hotbar) = next["hotbar"].as_array_mut() {
                for slot in hotbar {
                    if slot["t"] == "skill"
                        && !slot["id"].as_str().is_some_and(|id| reset.contains_key(id))
                    {
                        *slot = Value::Null;
                    }
                }
            }
            next["skills"] = Value::Object(reset);
            consumed = 1;
            recalculate = true;
        }
        "tinhNghiepDan" => {
            ensure!(
                item["use"]["karma"] == 5,
                "Thuộc tính vật phẩm không hợp lệ."
            );
            let karma = next["pk"]["karma"].as_i64().unwrap_or(0).max(0);
            ensure!(karma > 0, "Không có nghiệp lực cần tịnh hóa.");
            consumed = requested.min(karma.saturating_add(4) / 5);
            let remaining = karma.saturating_sub(consumed * 5).max(0);
            next["pk"]["karma"] = json!(remaining);
            if remaining == 0 {
                next["pkColor"] = json!(0);
            }
        }
        "linhThachLenh" => {
            ensure!(
                item["use"]["ltHours"] == 10,
                "Thuộc tính vật phẩm không hợp lệ."
            );
            let level = super::inventory_smith::character_level(&next);
            ensure!((0..=200).contains(&level), "Cấp nhân vật không hợp lệ.");
            let amount = (super::inventory_smith::hourly_linh_thach(level) * 10.).round();
            ensure!(
                amount.is_finite() && amount > 0. && amount <= SAFE as f64,
                "Thu nhập linh thạch không hợp lệ."
            );
            let amount = (amount as i64)
                .checked_mul(requested)
                .filter(|n| *n <= SAFE)
                .ok_or_else(|| anyhow!("Linh thạch đã vượt giới hạn."))?;
            add(&mut next["linhThach"], amount)?;
            consumed = requested;
        }
        _ => unreachable!(),
    }
    *ch = next;
    Ok(Some(Outcome {
        consumed,
        recalculate,
    }))
}

pub(crate) fn active_effect(ch: &Value, id: &str, now: i64) -> bool {
    let active = |e: &Value| {
        e["id"] == id
            && e["until"]
                .as_i64()
                .or_else(|| e["ends"].as_i64())
                .is_some_and(|until| until > now)
    };
    ch["effects"]
        .as_array()
        .is_some_and(|e| e.iter().any(active))
        || ch["effects"]
            .as_object()
            .is_some_and(|e| e.values().any(active))
}

/// Same physical map/instance/line and reciprocal party membership are required.
/// Callers pass only authenticated live room accounts, including offline leases.
pub(crate) fn party_wine_pct(db: &PersistentDb, who: u64, live: &[u64], now: i64) -> i64 {
    let Some(ch) = db.characters.get(&who) else {
        return 0;
    };
    let Some(party) = ch["party"].as_str().filter(|id| !id.is_empty()) else {
        return 0;
    };
    let members = |character: &Value, aid: u64| {
        character["svParty"]["members"]
            .as_array()
            .is_some_and(|ids| ids.iter().any(|id| id.as_u64() == Some(aid)))
    };
    if ch["svParty"]["id"] != party || !members(ch, who) {
        return 0;
    }
    let mut unique = std::collections::HashSet::new();
    live.iter()
        .filter(|id| unique.insert(**id))
        .filter_map(|id| db.characters.get(id).map(|other| (*id, other)))
        .filter(|(id, other)| {
            other["party"] == party
                && other["svParty"]["id"] == party
                && members(ch, *id)
                && members(other, who)
                && members(other, *id)
                && other["map"] == ch["map"]
                && other["instance"].as_str().unwrap_or("") == ch["instance"].as_str().unwrap_or("")
                && other["line"].as_i64().unwrap_or(1) == ch["line"].as_i64().unwrap_or(1)
                && active_effect(other, "nuNhiHong", now)
        })
        .take(5)
        .count() as i64
        * 5
}

pub(crate) fn room_wine_pct(
    state: &AppState,
    db: &PersistentDb,
    room: &crate::state::MapRoom,
    who: u64,
    now: i64,
) -> i64 {
    party_wine_pct(db, who, &room_reward_presence(state, db, room), now)
}

/// Snapshot the locked source room before a caller mutably borrows monsters.
/// The resulting accounts are room evidence, not the encounter's saved roster.
pub(crate) fn room_reward_presence(
    state: &AppState,
    db: &PersistentDb,
    room: &crate::state::MapRoom,
) -> Vec<u64> {
    room.players
        .values()
        .filter(|p| {
            p.hp > 0
                && p.dead_at == 0
                && !p.auth_token.is_empty()
                && state
                    .active_sessions
                    .get(&p.account_id)
                    .is_some_and(|sid| sid.value() == &p.session_id)
                && db.accounts.values().any(|account| {
                    account.id == p.account_id && !account.banned && account.token == p.auth_token
                })
                && db
                    .characters
                    .get(&p.account_id)
                    .is_some_and(|ch| crate::ws::character_matches_room(ch, room))
        })
        .map(|p| p.account_id)
        .collect()
}

pub(crate) fn sync_identity(
    state: &AppState,
    ch: &Value,
    p: &mut crate::state::PlayerRoomEntity,
    now: i64,
) {
    p.gender = ch["appearance"]["gender"]
        .as_str()
        .unwrap_or(&p.gender)
        .to_owned();
    p.look = format!(
        "{}.{}.{}.{}",
        p.gender,
        ch["appearance"]["hair"].as_i64().unwrap_or(0),
        ch["appearance"]["hairColor"].as_i64().unwrap_or(0),
        ch["appearance"]["skin"].as_i64().unwrap_or(0)
    );
    p.avatar = super::consumables_identity::visible_avatar(ch, &state.mechanics_raw, now);
    p.outfit =
        super::consumables_identity::visible_cosmetic(ch, &state.mechanics_raw, "outfit", now);
    p.frame = super::consumables_identity::visible_cosmetic(ch, &state.mechanics_raw, "frame", now);
    p.bg = super::consumables_identity::visible_cosmetic(ch, &state.mechanics_raw, "bg", now);
    p.back = super::consumables_identity::visible_cosmetic(ch, &state.mechanics_raw, "back", now);
    p.spirit =
        super::consumables_identity::visible_cosmetic(ch, &state.mechanics_raw, "spirit", now);
    p.fxs = super::companion_home::room_fxs(state, ch);
    p.title = super::consumables_identity::active_title(ch, now);
    p.pk = ch["pk"]["karma"].as_i64().unwrap_or(0);
}

/// Match bestiary.js: base variants count toward ordinary overworld species.
pub(crate) fn record_bestiary(state: &AppState, ch: &mut Value, kind: &str, now: i64) {
    let Some(monster) = state.monsters_catalog.get(kind) else {
        return;
    };
    let base = monster["base"].as_str().unwrap_or(kind);
    let Some(base_def) = state.monsters_catalog.get(base) else {
        return;
    };
    if base_def["boss"].is_object()
        || base_def["elite"] == true
        || base_def["rare"] == true
        || base_def["worldBoss"] == true
    {
        return;
    }
    let eligible = state
        .maps
        .values()
        .filter(|map| field_map(map))
        .flat_map(|map| map["spawns"].as_array().into_iter().flatten())
        .any(|spawn| spawn["monster"] == base);
    if !eligible {
        return;
    }
    if !ch["bestiary"].is_object() {
        ch["bestiary"] = json!({});
    }
    let count = if active_effect(ch, "theBachYeu", now) {
        2
    } else {
        1
    };
    ch["bestiary"][base] = json!(ch["bestiary"][base]
        .as_i64()
        .unwrap_or(0)
        .max(0)
        .saturating_add(count)
        .min(SAFE));
}

pub(crate) fn field_map(map: &Value) -> bool {
    !map["hidden"].as_bool().unwrap_or(false)
        && !map["safe"].as_bool().unwrap_or(false)
        && map["sect"].is_null()
        && map["outland"].is_null()
        && !map["vault"].is_object()
        && !map["war"].is_object()
        && map["spawns"].as_array().is_some_and(|s| !s.is_empty())
}

#[cfg(test)]
#[path = "consumables_tests.rs"]
mod tests;
