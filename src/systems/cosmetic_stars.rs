//! Cosmetic ownership, collection bonuses and permanent stars use the same
//! rules as the shipped cosmetic.js. A request only supplies an id and its
//! expected old star count; costs and combat modifiers are server-owned.
use crate::state::{AppState, MapRoom};
use crate::ws::{
    broadcast_room_packet, character_matches_room, commit_room_change, reject_action,
    send_room_msg, serialize_player_entity,
};
use anyhow::{ensure, Context, Result};
use serde_json::{json, Value};
use std::{
    collections::{HashMap, HashSet},
    sync::Arc,
};
use tokio::sync::{mpsc, RwLock};

const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;
const CLOTH: &str = "thaiVanCam";

#[derive(Clone, Copy)]
enum Kind {
    Cosmetic,
    PetLook,
    Avatar,
    Sword,
}

struct Appearance<'a> {
    entry: &'a Value,
    kind: Kind,
}

fn rows<'a>(state: &'a AppState, key: &str) -> impl Iterator<Item = &'a Value> {
    state.mechanics_raw[key].as_array().into_iter().flatten()
}

fn appearance<'a>(state: &'a AppState, id: &str) -> Option<Appearance<'a>> {
    if let Some(entry) = rows(state, "cosmetics").find(|v| v["id"] == id) {
        return Some(Appearance {
            entry,
            kind: Kind::Cosmetic,
        });
    }
    let look = &crate::catalog::document("tkl_companion_public")["looks"][id];
    if look.is_object() {
        return Some(Appearance {
            entry: look,
            kind: Kind::PetLook,
        });
    }
    if let Some(entry) = rows(state, "avatars").find(|v| v["id"] == id) {
        return Some(Appearance {
            entry,
            kind: Kind::Avatar,
        });
    }
    rows(state, "flyingSwords")
        .find(|v| v["id"] == id && v["cosTier"].as_u64().is_some_and(|v| v > 0))
        .map(|entry| Appearance {
            entry,
            kind: Kind::Sword,
        })
}

fn owns(ch: &Value, entry: &Value, kind: Kind) -> bool {
    let Some(id) = entry["id"].as_str().filter(|id| !id.is_empty()) else {
        return false;
    };
    let (rule, owned) = match kind {
        Kind::Cosmetic => (&entry["src"], &ch["cos"]["own"]),
        Kind::Avatar => (&entry["unlock"], &ch["avatar"]["own"]),
        Kind::PetLook => return super::owns(&ch["pets"]["skins"], id),
        Kind::Sword => return super::owns(&ch["sword"]["owned"], id),
    };
    if matches!(kind, Kind::Avatar) {
        if entry["gender"].as_str().is_none()
            || entry["gender"].as_str() != ch["appearance"]["gender"].as_str()
        {
            return false;
        }
    } else if entry["gender"]
        .as_str()
        .is_some_and(|v| Some(v) != ch["appearance"]["gender"].as_str())
    {
        return false;
    }
    match rule["by"].as_str() {
        Some("free") => true,
        Some("realm") => rule["at"]
            .as_i64()
            .is_some_and(|v| ch["realm"].as_i64().unwrap_or(0) >= v),
        Some("title") => rule["id"]
            .as_str()
            .filter(|id| !id.is_empty())
            .is_some_and(|id| {
                crate::systems::consumables_identity::owns_title(
                    ch,
                    id,
                    chrono::Utc::now().timestamp_millis(),
                )
            }),
        _ => super::owns(owned, id),
    }
}

fn generic(slot: &str, tier: i64) -> Value {
    let at = match tier {
        2 => 0,
        3 => 1,
        4 => 2,
        5 => 3,
        _ => return json!({}),
    };
    let n = match slot {
        "frame" | "bg" => [0.001, 0.0015, 0.0025, 0.003][at],
        "outfit" => [0.0015, 0.0025, 0.004, 0.005][at],
        "back" | "spirit" => [0.0005, 0.00075, 0.00125, 0.0015][at],
        _ => return json!({}),
    };
    match slot {
        "frame" | "spirit" => json!({"dmgPct":n}),
        "bg" | "back" => json!({"maxHpPct":n}),
        _ => json!({"maxHpPct":n,"dmgPct":n}),
    }
}

impl Appearance<'_> {
    fn slot(&self) -> &str {
        match self.kind {
            Kind::Cosmetic => self.entry["slot"].as_str().unwrap_or(""),
            Kind::Avatar => "frame",
            _ => "outfit",
        }
    }
    fn tier(&self) -> i64 {
        self.entry[if matches!(self.kind, Kind::Sword) {
            "cosTier"
        } else {
            "tier"
        }]
        .as_i64()
        .unwrap_or(1)
    }
    fn base(&self) -> Value {
        match self.kind {
            Kind::Cosmetic => {
                if let Some(mods) = self.entry.get("mods").filter(|v| v.is_object()) {
                    return mods.clone();
                }
                let factor = match self.entry["src"]["by"].as_str() {
                    Some("rank" | "first") => 1.5,
                    Some("phieu") => 1.25,
                    Some("gacha") => {
                        let banners = &crate::catalog::document("tkl_ky_duyen_public")["banners"];
                        let banner = banners
                            .as_array()
                            .into_iter()
                            .flatten()
                            .find(|v| v["id"] == self.entry["src"]["banner"]);
                        match banner.and_then(|v| v.get("prem")).filter(|v| v.is_object()) {
                            Some(prem) if prem["top"] == true => 3.0,
                            Some(_) => 2.0,
                            None => 1.5,
                        }
                    }
                    _ => 1.0,
                };
                let mut mods = generic(self.slot(), self.tier());
                for n in mods.as_object_mut().unwrap().values_mut() {
                    *n = json!(n.as_f64().unwrap_or(0.0) * factor);
                }
                mods
            }
            Kind::PetLook => {
                if matches!(self.entry["src"].as_str(), Some("boss" | "acc")) {
                    return json!({});
                }
                match self.tier() {
                    2 => json!({"maxHpPct":0.003,"dmgPct":0.002}),
                    3 => json!({"maxHpPct":0.004,"dmgPct":0.003}),
                    4 => json!({"maxHpPct":0.0055,"dmgPct":0.0045}),
                    5 => json!({"maxHpPct":0.0065,"dmgPct":0.0055}),
                    _ => json!({}),
                }
            }
            _ => self
                .entry
                .get("mods")
                .filter(|v| v.is_object())
                .cloned()
                .unwrap_or_else(|| json!({})),
        }
    }
    fn eligible(&self, ch: &Value) -> bool {
        owns(ch, self.entry, self.kind)
            && self.base().as_object().is_some_and(|m| !m.is_empty())
            && generic(self.slot(), self.tier())
                .as_object()
                .is_some_and(|m| !m.is_empty())
    }
    fn star_mods(&self, stars: i64) -> Value {
        let mut mods = generic(self.slot(), self.tier());
        for n in mods.as_object_mut().unwrap().values_mut() {
            *n = json!(
                (n.as_f64().unwrap_or(0.0) * 0.4 * stars as f64 * 100_000.0).round() / 100_000.0
            );
        }
        mods
    }
}

fn stars(ch: &Value, id: &str) -> Result<i64> {
    ch["cos"]["star"]
        .get(id)
        .filter(|v| !v.is_null())
        .map_or(Some(0), Value::as_i64)
        .filter(|v| (0..=MAX_SAFE_INTEGER).contains(v))
        .context("Số sao ngoại trang không hợp lệ.")
}

fn available(ch: &Value, id: &str) -> i64 {
    ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|v| v["id"] == id && v["locked"] != true)
        .fold(0_i64, |n, v| {
            n.saturating_add(v["qty"].as_i64().unwrap_or(1).max(0))
        })
}

pub(super) fn upgrade(state: &AppState, ch: &mut Value, data: &Value, now: i64) -> Result<i64> {
    let id = data["id"]
        .as_str()
        .filter(|id| !id.is_empty())
        .context("Ngoại trang không hợp lệ.")?;
    let expected = data["at"]
        .as_i64()
        .filter(|v| (0..MAX_SAFE_INTEGER).contains(v))
        .context("Số sao yêu cầu không hợp lệ.")?;
    let entry = appearance(state, id).context("Không tìm thấy ngoại trang.")?;
    ensure!(
        entry.eligible(ch),
        "Ngoại trang chưa sở hữu hoặc không thể thăng tinh."
    );
    let current = stars(ch, id)?;
    ensure!(
        current == expected,
        "Số sao đã thay đổi, hãy cập nhật ngoại trang."
    );
    let next = current
        .checked_add(1)
        .filter(|n| *n <= MAX_SAFE_INTEGER)
        .context("Số sao quá lớn.")?;
    let cost = next
        .checked_mul(if entry.slot() == "outfit" { 3 } else { 2 })
        .filter(|v| *v <= MAX_SAFE_INTEGER)
        .context("Chi phí thăng tinh quá lớn.")?;
    let fragment = format!("manh_{id}");
    let fragments = if matches!(entry.kind, Kind::Cosmetic)
        && entry.entry["src"]["by"] == "seal"
        && state.items_catalog.contains_key(&fragment)
    {
        available(ch, &fragment).min(cost)
    } else {
        0
    };
    let cloth = cost - fragments;
    super::super::inventory_smith::pay_cost(
        ch,
        0,
        &[(fragment.as_str(), fragments), (CLOTH, cloth)],
    )?;
    if !ch["cos"].is_object() {
        ch["cos"] = json!({});
    }
    if !ch["cos"]["star"].is_object() {
        ch["cos"]["star"] = json!({});
    }
    ch["cos"]["star"][id] = json!(next);
    super::super::liveops::record_progress(state, ch, "cosStar", cloth, now);
    Ok(cloth)
}

pub(super) fn modifiers(state: &AppState, ch: &Value) -> HashMap<String, f64> {
    let mut sum = HashMap::<String, f64>::new();
    let mut add = |mods: Value| {
        for (key, n) in mods.as_object().into_iter().flatten() {
            if let Some(n) = n.as_f64().filter(|n| n.is_finite()) {
                *sum.entry(key.clone()).or_default() += n;
            }
        }
    };
    let points = |tier: i64| match tier {
        2 => 1,
        3 => 2,
        4 => 4,
        5 => 6,
        _ => 0,
    };
    let mut score = 0;
    for (key, kind) in [
        ("cosmetics", Kind::Cosmetic),
        ("avatars", Kind::Avatar),
        ("flyingSwords", Kind::Sword),
    ] {
        for entry in rows(state, key).filter(|v| owns(ch, v, kind)) {
            let item = Appearance { entry, kind };
            add(item.base());
            if let Some(id) = entry["id"].as_str() {
                if let Ok(n) = stars(ch, id) {
                    if n > 0 && item.eligible(ch) {
                        add(item.star_mods(n));
                    }
                }
            }
            if matches!(kind, Kind::Avatar) || entry["fest"].is_null() {
                score += points(item.tier());
            }
        }
    }
    for id in ch["pets"]["skins"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(Value::as_str)
        .collect::<HashSet<_>>()
    {
        let Some(item) = appearance(state, id).filter(|v| matches!(v.kind, Kind::PetLook)) else {
            continue;
        };
        score += points(item.tier());
        add(item.base());
        if let Ok(n) = stars(ch, id) {
            if n > 0 && item.eligible(ch) {
                add(item.star_mods(n));
            }
        }
    }
    for at in [10, 25, 45, 70] {
        if score >= at {
            add(json!({"maxHpPct":0.0025,"dmgPct":0.0025}));
        }
    }
    let sets = ["2026-12", "2027-01", "2027-02"]
        .into_iter()
        .filter(|fest| {
            let mut items = rows(state, "cosmetics")
                .filter(|v| v["fest"] == *fest && v["src"]["by"] == "fest")
                .peekable();
            items.peek().is_some() && items.all(|v| owns(ch, v, Kind::Cosmetic))
        })
        .count();
    for at in [3, 6, 12] {
        if sets >= at {
            add(json!({"maxHpPct":0.002,"dmgPct":0.002}));
        }
    }
    let mut series = rows(state, "flyingSwords")
        .filter(|v| v["series"] == "linhLung" && v["hidden"] != true)
        .peekable();
    if series.peek().is_some() && series.all(|v| owns(ch, v, Kind::Sword)) {
        add(json!({"maxHpPct":0.004,"dmgPct":0.004}));
    }
    sum
}

pub(super) async fn handle(
    state: &Arc<AppState>,
    room_arc: &Arc<RwLock<MapRoom>>,
    sid: &str,
    who: u64,
    tx: &mpsc::UnboundedSender<String>,
    cmd: &str,
    data: &Value,
) -> bool {
    if cmd != "cosStar" {
        return false;
    }
    let now = chrono::Utc::now().timestamp_millis();
    let mut room = room_arc.write().await;
    let result = commit_room_change(state, &mut room, |db, room| {
        ensure!(
            state
                .active_sessions
                .get(&who)
                .is_none_or(|v| v.value() == sid),
            "Phiên nhân vật đã thay đổi."
        );
        ensure!(
            room.map_id != crate::systems::arena::MAP,
            "Không thể thăng tinh trong Luận Kiếm Đài."
        );
        let ch = db
            .characters
            .get_mut(&who)
            .context("Không tìm thấy nhân vật.")?;
        ensure!(character_matches_room(ch, room), "Bản đồ đã thay đổi.");
        let p = room
            .players
            .get_mut(sid)
            .filter(|p| p.account_id == who && p.hp > 0 && p.dead_at == 0)
            .context("Không thể thăng tinh khi tử trận.")?;
        ensure!(
            !matches!(p.action.as_str(), "breakthrough" | "tribulation"),
            "Đang bận, không thể thăng tinh."
        );
        let trial = match &ch["trial"] {
            Value::Null | Value::Bool(false) => false,
            Value::Number(v) => v.as_f64().is_some_and(|v| v != 0.0),
            Value::String(v) => !v.is_empty(),
            _ => true,
        };
        ensure!(!trial, "Không thể thăng tinh trong thử luyện.");
        upgrade(state, ch, data, now)?;
        state.recalculate_character_stats(ch);
        p.max_hp = super::super::combat_effects::effective_max_hp(
            state,
            ch["stats"]["maxHp"].as_i64().unwrap_or(p.max_hp),
            &p.effects,
            now,
        );
        p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap_or(p.max_mp).max(0);
        p.hp = p.hp.clamp(0, p.max_hp);
        p.mp = p.mp.clamp(0, p.max_mp);
        ch["hp"] = json!(p.hp);
        ch["mp"] = json!(p.mp);
        let patch = serialize_player_entity(p);
        broadcast_room_packet(room, &json!({"_op":"patch","players":{sid:patch}}));
        Ok(ch.clone())
    })
    .await;
    match result {
        Ok(ch) => {
            send_room_msg(tx, "me", ch.clone());
            send_room_msg(tx, "wallet", ch["wallet"].clone());
        }
        Err(error) => reject_action(tx, &error.to_string()),
    }
    true
}

#[cfg(test)]
#[path = "cosmetic_stars_tests.rs"]
mod tests;
