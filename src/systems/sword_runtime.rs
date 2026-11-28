//! Sword travel utilities have no combat-power contribution. Incoming combat
//! has a separate timestamp so taking damage never extends a cast's GCD.
use crate::state::{AppState, PlayerRoomEntity};
use crate::ws::{send_room_msg, serialize_player_entity};
use serde_json::{json, Value};

pub(crate) fn last_combat(ch: &Value) -> i64 {
    ch["lastCombatAt"]
        .as_i64()
        .unwrap_or(0)
        .max(ch["lastHurtAt"].as_i64().unwrap_or(0))
}

pub(crate) fn mounted(ch: &Value, now: i64) -> bool {
    ch["sword"]["lv"]
        .as_i64()
        .is_some_and(|lv| (1..=9_007_199_254_740_991).contains(&lv))
        && ch["sword"]["off"] != true
        && ch["sword"]["skin"]
            .as_str()
            .is_some_and(|skin| !skin.is_empty())
        && ch["hp"].as_i64().unwrap_or(1) > 0
        && ch["map"] != "luanKiemDai"
        && now.saturating_sub(last_combat(ch)) >= super::super::cultivation::sword_remount_ms(ch)
}

pub(crate) fn speed_multiplier(ch: &Value, now: i64) -> f64 {
    if mounted(ch, now) {
        1.0 + super::super::cultivation::sword_ride_speed_bonus(ch)
    } else {
        1.0
    }
}

/// Called within the same durable world transaction as health and location.
/// No offline catch-up regeneration; meditation keeps its separate cadence.
pub(crate) fn tick(
    state: &AppState,
    ch: &mut Value,
    player: &mut PlayerRoomEntity,
    now: i64,
) -> Option<Value> {
    let on = mounted(ch, now);
    let expected = if on {
        ch["sword"]["skin"].as_str().unwrap_or("")
    } else {
        ""
    }
    .to_owned();
    let changed = expected != player.ride || ch["_swordMounted"].as_bool() != Some(on);
    if changed {
        ch["_swordMounted"] = json!(on);
        state.recalculate_character_stats(ch);
        player.ride = expected;
    }
    let previous = (player.hp, player.mp);
    let regen_at = ch["_regenAt"].as_i64().unwrap_or(now);
    if now.saturating_sub(regen_at) >= 1000 {
        ch["_regenAt"] = json!(now);
        if player.hp > 0
            && player.dead_at == 0
            && !player.meditate
            && now.saturating_sub(last_combat(ch)) >= 5000
            && !matches!(
                player.action.as_str(),
                "dead" | "breakthrough" | "tribulation"
            )
        {
            let multiplier = super::super::cultivation::sword_regen_multiplier(ch);
            let hp = (ch["stats"]["hpRegen"].as_f64().unwrap_or(0.0).max(0.0) * multiplier)
                .round()
                .clamp(0.0, i64::MAX as f64) as i64;
            let mp = ch["stats"]["mpRegen"].as_i64().unwrap_or(0).max(0);
            player.hp = player.hp.saturating_add(hp).min(player.max_hp);
            player.mp = player.mp.saturating_add(mp).min(player.max_mp);
        }
    } else if ch["_regenAt"].is_null() || regen_at > now {
        ch["_regenAt"] = json!(now);
    }
    ch["hp"] = json!(player.hp);
    ch["mp"] = json!(player.mp);
    if changed || previous != (player.hp, player.mp) {
        send_room_msg(
            &player.tx,
            "me",
            json!({"stats":ch["stats"],"hp":player.hp,"mp":player.mp,"now":now}),
        );
        Some(serialize_player_entity(player))
    } else {
        None
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn combat_remount_and_speed_never_change_power() {
        let state = crate::state::test_support::state();
        let now = chrono::Utc::now().timestamp_millis();
        let mut ch = state.initial_char_template.clone();
        ch["sword"] = json!({"lv":10,"skin":"thanhPhong","off":false});
        ch["hp"] = json!(100);
        ch["lastHurtAt"] = json!(now);
        state.recalculate_character_stats(&mut ch);
        let power = ch["power"].clone();
        let speed = ch["stats"]["speed"].as_f64().unwrap();
        assert!(!mounted(&ch, now));
        assert!(!mounted(&ch, now + 4999));
        assert!(mounted(&ch, now + 5000));
        assert!(speed_multiplier(&ch, now + 5000) > 1.0);
        ch["lastHurtAt"] = json!(now - 5001);
        state.recalculate_character_stats(&mut ch);
        assert_eq!(ch["power"], power);
        assert!(ch["stats"]["speed"].as_f64().unwrap() > speed);
        ch["sword"]["off"] = json!(true);
        assert_eq!(speed_multiplier(&ch, now), 1.0);
    }
    #[test]
    fn higher_sword_levels_keep_riding_while_only_speed_gain_is_capped() {
        let mut ch = json!({"hp":100,"map":"vanKhe","sword":{"lv":50,"skin":"tienKiem"}});
        let capped = speed_multiplier(&ch, 100_000);
        for level in [51_i64, 999, 9_007_199_254_740_991] {
            ch["sword"]["lv"] = json!(level);
            assert!(mounted(&ch, 100_000));
            assert_eq!(speed_multiplier(&ch, 100_000), capped);
        }
        for level in [0_i64, -1, 9_007_199_254_740_992] {
            ch["sword"]["lv"] = json!(level);
            assert!(!mounted(&ch, 100_000));
        }
    }

    #[test]
    fn regen_has_no_offline_catchup_and_hurt_blocks_it() {
        let state = crate::state::test_support::state();
        let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
        let mut p = crate::state::test_support::player(1, tx);
        p.hp = 10;
        p.mp = 10;
        let mut ch = state.initial_char_template.clone();
        ch["hp"] = json!(10);
        ch["mp"] = json!(10);
        state.recalculate_character_stats(&mut ch);
        p.max_hp = ch["stats"]["maxHp"].as_i64().unwrap();
        p.max_mp = ch["stats"]["maxMp"].as_i64().unwrap();
        tick(&state, &mut ch, &mut p, 100_000);
        assert_eq!(p.hp, 10);
        ch["lastHurtAt"] = json!(100_000);
        tick(&state, &mut ch, &mut p, 101_000);
        assert_eq!(p.hp, 10);
        tick(&state, &mut ch, &mut p, 105_000);
        let hp = p.hp;
        assert!(hp > 10);
        tick(&state, &mut ch, &mut p, 100_000_000);
        assert_eq!(
            p.hp - hp,
            hp - 10,
            "one pulse after a gap, no catch-up burst"
        );
        assert!(rx.try_recv().is_ok());
    }
}
