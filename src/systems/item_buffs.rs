//! Server-owned consumable effects and their public monster-reward rules.
use serde_json::Value;

pub fn effect_id(item_id: &str) -> Option<&'static str> {
    match item_id {
        "tatHanhPhu" => Some("haste"),
        "hoThanDan" => Some("hoThan"),
        "lietHoaDan" => Some("lietHoa"),
        "tinhTamDan" => Some("tinhTam"),
        "hoiXuanDan" => Some("hoiXuan"),
        "tatPhongDan" => Some("tatPhong"),
        "thietCotDan" => Some("thietCot"),
        "tuLinhDan" => Some("tuLinh"),
        "chieuTaiDan" => Some("chieuTai"),
        "theTuLuyen7" | "theTuLuyen30" => Some("theTuLuyen"),
        "theUyThac7" | "theUyThac30" => Some("theUyThac"),
        "thePhucDuyen7" | "thePhucDuyen30" => Some("thePhucDuyen"),
        "theSanBoss7" | "theSanBoss30" => Some("theSanBoss"),
        "theBachYeu7" | "theBachYeu30" => Some("theBachYeu"),
        "nuNhiHong" => Some("nuNhiHong"),
        _ => None,
    }
}

#[derive(Clone, Copy, Debug, Default)]
pub struct RewardBonuses {
    tu_linh: bool,
    chieu_tai: bool,
    wedding_pct: i64,
    training: bool,
    fortune: bool,
    wine_pct: i64,
    tu_tam: bool,
}

impl RewardBonuses {
    pub fn from_character(character: &Value, now: i64) -> Self {
        let active = |effect: &Value, id: &str| {
            effect["id"].as_str() == Some(id)
                && effect["until"]
                    .as_i64()
                    .or_else(|| effect["ends"].as_i64())
                    .is_some_and(|until| until > now)
        };
        let has = |id: &str| {
            let saved = &character["effects"];
            saved
                .as_array()
                .is_some_and(|effects| effects.iter().any(|effect| active(effect, id)))
                || saved
                    .as_object()
                    .is_some_and(|effects| effects.values().any(|effect| active(effect, id)))
        };
        Self {
            tu_linh: has("tuLinh"),
            chieu_tai: has("chieuTai"),
            wedding_pct: crate::systems::social_wedding::experience_bonus_pct(character, now),
            training: has("theTuLuyen"),
            fortune: has("thePhucDuyen"),
            wine_pct: 0,
            tu_tam: crate::systems::ui_actions::tu_tam_active(character, now),
        }
    }

    pub fn with_party_wine(mut self, percent: i64) -> Self {
        self.wine_pct = percent.clamp(0, 25);
        self
    }

    pub fn tu_vi_gain(self, base: i64) -> i64 {
        increase(
            base,
            (if self.tu_linh { 25 } else { 0 })
                + self.wedding_pct
                + if self.training { 25 } else { 0 }
                + self.wine_pct
                + if self.tu_tam { 50 } else { 0 },
        )
    }

    pub fn linh_thach_gain(self, base: i64, is_world_boss: bool) -> i64 {
        increase(
            base,
            (if self.chieu_tai && !is_world_boss {
                30
            } else {
                0
            }) + if self.fortune { 20 } else { 0 },
        )
    }

    /// The public +15% applies to material/item rolls in the listed instance
    /// types. Equipment rolls use their existing chance without this modifier.
    pub fn nongear_drop_chance(self, base: f64, eligible_instance: bool) -> f64 {
        let base = if base.is_finite() { base } else { 0.0 };
        (base
            * (1.0
                + if self.chieu_tai && eligible_instance {
                    0.15
                } else {
                    0.0
                }
                + if self.fortune { 0.10 } else { 0.0 }))
        .clamp(0.0, 1.0)
    }

    pub fn gear_drop_chance(self, base: f64) -> f64 {
        let base = if base.is_finite() { base } else { 0.0 };
        (base * if self.fortune { 1.10 } else { 1.0 }).clamp(0.0, 1.0)
    }
}

pub fn eligible_drop_map(map: &Value) -> bool {
    map["vault"].is_object()
        || map["tower"] == true
        || map["hoangLang"].is_number()
        || map["war"].is_object()
        || map["battlefield"] == true
}

fn increase(base: i64, percent: i64) -> i64 {
    // Integer rounding preserves large balances and cannot overflow i64.
    let scaled = (i128::from(base.max(0)) * i128::from(100 + percent) + 50) / 100;
    scaled.min(i128::from(i64::MAX)) as i64
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn public_reward_bonuses_are_active_until_expiry_and_do_not_stack() {
        let character = json!({"effects":[
            {"id":"tuLinh","until":2000,"stacks":999},
            {"id":"tuLinh","until":2000},
            {"id":"chieuTai","ends":2000}
        ]});
        let active = RewardBonuses::from_character(&character, 1999);
        assert_eq!(active.tu_vi_gain(100), 125);
        assert_eq!(active.linh_thach_gain(100, false), 130);
        assert_eq!(active.linh_thach_gain(100, true), 100);
        assert!((active.nongear_drop_chance(0.4, true) - 0.46).abs() < 1e-10);
        assert_eq!(active.nongear_drop_chance(0.4, false), 0.4);
        let expired = RewardBonuses::from_character(&character, 2000);
        assert_eq!(expired.tu_vi_gain(100), 100);
        assert_eq!(expired.linh_thach_gain(100, false), 100);
        assert_eq!(expired.nongear_drop_chance(0.4, true), 0.4);
    }

    #[test]
    fn canonical_effect_maps_and_invalid_expiry_are_handled_like_combat_effects() {
        let character = json!({"effects":{
            "tuLinh":{"id":"tuLinh","ends":2000},
            "chieuTai":{"id":"chieuTai","until":999,"ends":2000}
        }});
        let bonuses = RewardBonuses::from_character(&character, 1000);
        assert_eq!(bonuses.tu_vi_gain(100), 125);
        assert_eq!(bonuses.linh_thach_gain(100, false), 100);
        assert_eq!(
            RewardBonuses::from_character(&json!({}), 1000).tu_vi_gain(100),
            100
        );
    }

    #[test]
    fn wedding_blessing_gives_ten_percent_until_expiry_without_duplicate_stacking() {
        let character = json!({"effects":[
            {"id":"hyKhi","until":2000},
            {"id":"hyKhi","ends":2000},
            {"id":"tuLinh","until":2000}
        ]});
        let active = RewardBonuses::from_character(&character, 1999);
        assert_eq!(active.tu_vi_gain(100), 135);
        assert_eq!(active.linh_thach_gain(100, false), 100);
        assert_eq!(
            RewardBonuses::from_character(&character, 2000).tu_vi_gain(100),
            100
        );
        let only_wedding = json!({"effects":{"hyKhi":{"id":"hyKhi","until":2000}}});
        assert_eq!(
            RewardBonuses::from_character(&only_wedding, 1999).tu_vi_gain(100),
            110
        );
    }

    #[test]
    fn reward_arithmetic_is_bounded_and_drops_only_cover_public_instance_types() {
        let bonuses = RewardBonuses {
            tu_linh: true,
            chieu_tai: true,
            wedding_pct: 0,
            ..Default::default()
        };
        assert_eq!(bonuses.tu_vi_gain(i64::MAX), i64::MAX);
        assert_eq!(bonuses.linh_thach_gain(i64::MAX, false), i64::MAX);
        assert_eq!(bonuses.tu_vi_gain(2), 3);
        assert_eq!(bonuses.tu_vi_gain(-1), 0);
        assert_eq!(bonuses.nongear_drop_chance(1.0, true), 1.0);
        assert_eq!(bonuses.nongear_drop_chance(f64::NAN, true), 0.0);
        for map in [
            json!({"vault":{}}),
            json!({"tower":true}),
            json!({"hoangLang":0}),
            json!({"war":{}}),
            json!({"battlefield":true}),
        ] {
            assert!(eligible_drop_map(&map));
        }
        assert!(!eligible_drop_map(&json!({"instanced":true})));
        assert!(!eligible_drop_map(&json!({})));
    }
}
