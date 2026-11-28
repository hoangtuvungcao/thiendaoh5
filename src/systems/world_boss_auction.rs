//! Local world-boss auction caller policy. Public auction rules establish the
//! worldBoss source, participant tenure and loot pool, but not guild scoring
//! or lot count. One lot goes to the valid snapshot guild with most damage;
//! ties use its earliest contributing hit, then guild ID. Only its qualified
//! actual contributors are offered to the existing durable auction helper.
use super::{threshold, Round};
use crate::state::{AppState, PersistentDb};
use anyhow::{ensure, Result};
use std::collections::BTreeMap;

/// Capture affiliation only when both the character and real guild roster
/// agree. A character's client-shaped guild field alone cannot create a guild.
pub(super) fn snapshot_guild(db: &PersistentDb, aid: u64) -> Option<String> {
    if aid == 0 {
        return None;
    }
    let id = db.characters.get(&aid)?["guild"].as_str()?;
    if id.trim().is_empty() {
        return None;
    }
    db.guilds
        .iter()
        .any(|guild| {
            guild["id"] == id
                && guild["members"]
                    .as_array()
                    .is_some_and(|members| members.iter().any(|member| member["aid"] == aid))
        })
        .then(|| id.to_owned())
}

#[derive(Default)]
struct Score {
    damage: u128,
    first: Option<i64>,
    qualified: Vec<u64>,
}

/// Called inside the same durable mutation as personal rewards and the round
/// receipt. Existing auction code owns catalog selection, tenure, permanent
/// event replay receipts, and the small-guild world-auction fallback.
pub(super) fn settle(
    state: &AppState,
    db: &mut PersistentDb,
    round: &Round,
    now: i64,
) -> Result<()> {
    if round.settled {
        return Ok(());
    }
    ensure!(
        round.hp == 0 && now >= round.start && now < round.end,
        "Đợt Yêu Vương chưa kết thúc hợp lệ."
    );
    let mut scores: BTreeMap<&str, Score> = BTreeMap::new();
    for (&aid, member) in &round.contributors {
        if member.damage <= 0 {
            continue;
        }
        let Some(guild) = member.guild.as_deref() else {
            continue;
        };
        if snapshot_guild(db, aid).as_deref() != Some(guild) {
            continue;
        }
        let score = scores.entry(guild).or_default();
        score.damage = score.damage.saturating_add(member.damage as u128);
        score.first = Some(
            score
                .first
                .map_or(member.first, |first| first.min(member.first)),
        );
        if member.damage >= threshold(round.max_hp, member.level, round.level) {
            score.qualified.push(aid);
        }
    }
    let winner = scores.into_iter().min_by(|(a_id, a), (b_id, b)| {
        b.damage
            .cmp(&a.damage)
            .then(a.first.cmp(&b.first))
            .then(a_id.cmp(b_id))
    });
    let Some((guild, score)) = winner else {
        return Ok(());
    };
    let event_id = format!("{}:{}:{}", round.map, round.kind, round.start);
    crate::systems::guild_auction::create_from_event_in_db(
        state,
        db,
        &event_id,
        "worldBoss",
        guild,
        &score.qualified,
        1,
        round.start,
        now,
    )?;
    Ok(())
}

#[cfg(test)]
#[path = "world_boss_auction_tests.rs"]
mod tests;
