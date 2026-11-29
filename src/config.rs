use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
#[cfg(test)]
use std::path::Path;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RatesConfig {
    pub tu_vi_kill_multiplier: f64,
    pub tu_vi_meditate_multiplier: f64,
    pub tu_vi_quest_multiplier: f64,
    pub linh_thach_drop_multiplier: f64,
    pub item_drop_chance_multiplier: f64,
    pub enhance_success_bonus: f64,
    pub breakthrough_chance_bonus: f64,
}

impl Default for RatesConfig {
    fn default() -> Self {
        Self {
            tu_vi_kill_multiplier: 2.0,
            tu_vi_meditate_multiplier: 2.5,
            tu_vi_quest_multiplier: 1.5,
            linh_thach_drop_multiplier: 2.0,
            item_drop_chance_multiplier: 1.5,
            enhance_success_bonus: 0.15,
            breakthrough_chance_bonus: 0.20,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StarterConfig {
    pub linh_thach: i64,
    pub ngoc: i64,
    pub khoa: i64,
    pub phieu: i64,
    pub xu: i64,
    pub realm: i64,
    pub layer: i64,
    pub skill_points: i64,
    pub attr_points: i64,
    pub items: Vec<Value>,
}

impl Default for StarterConfig {
    fn default() -> Self {
        Self {
            linh_thach: 5000,
            ngoc: 500,
            khoa: 1000,
            phieu: 100,
            xu: 0,
            realm: 0,
            layer: 1,
            skill_points: 3,
            attr_points: 5,
            items: vec![
                json!({"id": "hoiKhiDan", "qty": 20}),
                json!({"id": "ngungThanDan", "qty": 20}),
                json!({"id": "tuLinhDan", "qty": 5}),
            ],
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CombatConfig {
    pub element_counter_bonus: f64,
    pub element_resist_penalty: f64,
    pub base_crit_damage: f64,
    pub auto_combat_tick_ms: u64,
    pub monster_respawn_multiplier: f64,
    pub pvp_enabled: bool,
}

impl Default for CombatConfig {
    fn default() -> Self {
        Self {
            element_counter_bonus: 0.25,
            element_resist_penalty: 0.20,
            base_crit_damage: 1.5,
            auto_combat_tick_ms: 350,
            monster_respawn_multiplier: 1.0,
            pvp_enabled: true,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WorldConfig {
    pub full_realm_opening: bool,
    pub meditate_base_tu_vi_per_tick: i64,
    pub meditate_hp_regen_pct: f64,
    pub meditate_mp_regen_pct: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
pub struct CommunityConfig {
    pub zalo_url: String,
    pub discord_url: String,
}

impl Default for CommunityConfig {
    fn default() -> Self {
        Self {
            // Preserve the existing Zalo destination for configurations created
            // before community links became editable. Discord has no distinct
            // legacy destination, so leave it disabled until an admin sets it.
            zalo_url: "https://zalo.me/g/lwriby190".to_owned(),
            discord_url: String::new(),
        }
    }
}

fn valid_community_url(value: &str) -> bool {
    if value.is_empty() {
        return true;
    }
    if value.len() > 2048 || value.trim() != value {
        return false;
    }
    let Ok(url) = reqwest::Url::parse(value) else {
        return false;
    };
    url.scheme() == "https"
        && url.host_str().is_some()
        && url.username().is_empty()
        && url.password().is_none()
}

impl Default for WorldConfig {
    fn default() -> Self {
        Self {
            full_realm_opening: true,
            meditate_base_tu_vi_per_tick: 150,
            meditate_hp_regen_pct: 0.05,
            meditate_mp_regen_pct: 0.08,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ServerConfig {
    pub server_id: String,
    pub server_name: String,
    pub server_zone: String,
    pub max_players_per_line: usize,
    pub lines_per_map: u32,
    pub rates: RatesConfig,
    pub starter: StarterConfig,
    pub combat: CombatConfig,
    pub world: WorldConfig,
    #[serde(default)]
    pub community: CommunityConfig,
}

impl Default for ServerConfig {
    fn default() -> Self {
        Self {
            server_id: "s1".to_string(),
            server_name: "S1 · Thiên Kiếp".to_string(),
            server_zone: "Việt Nam".to_string(),
            max_players_per_line: 100,
            lines_per_map: 5,
            rates: RatesConfig::default(),
            starter: StarterConfig::default(),
            combat: CombatConfig::default(),
            world: WorldConfig::default(),
            community: CommunityConfig::default(),
        }
    }
}

impl ServerConfig {
    pub fn validate(&self) -> anyhow::Result<()> {
        anyhow::ensure!(
            (1..=10000).contains(&self.max_players_per_line)
                && (1..=100).contains(&self.lines_per_map)
                && (0..=10).contains(&self.starter.realm)
                && (1..=9).contains(&self.starter.layer)
                && [
                    self.starter.linh_thach,
                    self.starter.ngoc,
                    self.starter.khoa,
                    self.starter.phieu,
                    self.starter.xu,
                    self.starter.skill_points,
                    self.starter.attr_points
                ]
                .iter()
                .all(|amount| *amount >= 0)
                && (50..=60_000).contains(&self.combat.auto_combat_tick_ms)
                && self.combat.monster_respawn_multiplier.is_finite()
                && self.combat.monster_respawn_multiplier > 0.0
                && self.combat.element_counter_bonus.is_finite()
                && (0.0..=1.0).contains(&self.combat.element_counter_bonus)
                && self.combat.element_resist_penalty.is_finite()
                && (0.0..=1.0).contains(&self.combat.element_resist_penalty)
                && self.combat.base_crit_damage.is_finite()
                && self.combat.base_crit_damage >= 1.0
                && self.world.meditate_base_tu_vi_per_tick >= 0
                && [
                    self.world.meditate_hp_regen_pct,
                    self.world.meditate_mp_regen_pct
                ]
                .iter()
                .all(|rate| rate.is_finite() && (0.0..=1.0).contains(rate))
                && [
                    self.rates.tu_vi_kill_multiplier,
                    self.rates.tu_vi_meditate_multiplier,
                    self.rates.tu_vi_quest_multiplier,
                    self.rates.linh_thach_drop_multiplier,
                    self.rates.item_drop_chance_multiplier,
                    self.rates.enhance_success_bonus,
                    self.rates.breakthrough_chance_bonus
                ]
                .iter()
                .all(|rate| rate.is_finite() && (0.0..=1000.0).contains(rate)),
            "Invalid server configuration"
        );
        anyhow::ensure!(
            valid_community_url(&self.community.zalo_url)
                && valid_community_url(&self.community.discord_url),
            "Community links must be blank or valid HTTPS URLs without embedded credentials"
        );
        Ok(())
    }

    #[cfg(test)]
    pub fn load_or_default(path: &Path) -> anyhow::Result<Self> {
        let cfg: Self = if path.exists() {
            serde_json::from_str(&std::fs::read_to_string(path)?)?
        } else {
            Self::default()
        };
        cfg.validate()?;
        if !path.exists() {
            cfg.save(path)?;
        }
        Ok(cfg)
    }

    #[cfg(test)]
    pub fn save(&self, path: &Path) -> anyhow::Result<()> {
        use std::io::Write;
        self.validate()?;
        let temporary = path.with_extension(format!("{}.tmp", uuid::Uuid::new_v4().simple()));
        let mut file = std::fs::File::create(&temporary)?;
        file.write_all(&serde_json::to_vec_pretty(self)?)?;
        file.sync_all()?;
        drop(file);
        std::fs::rename(temporary, path)?;
        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn legacy_config_defaults_community_links_without_losing_existing_values() {
        let legacy = serde_json::to_value(ServerConfig::default()).unwrap();
        let mut legacy = legacy.as_object().unwrap().clone();
        legacy.remove("community");
        let loaded: ServerConfig = serde_json::from_value(legacy.into()).unwrap();
        assert_eq!(loaded.community.zalo_url, "https://zalo.me/g/lwriby190");
        assert!(loaded.community.discord_url.is_empty());
        loaded.validate().unwrap();
    }

    #[test]
    fn community_urls_allow_blank_or_https_but_reject_unsafe_values() {
        for url in [
            "",
            "https://discord.gg/example",
            "https://zalo.me/g/example",
        ] {
            assert!(valid_community_url(url), "{url}");
        }
        for url in [
            "javascript:alert(1)",
            "//discord.gg/example",
            "http://discord.gg/example",
            "https://user:password@example.com",
            "https://example.com ",
            "https://example.com/\n",
            &format!("https://example.com/{}", "x".repeat(2048)),
        ] {
            assert!(!valid_community_url(url), "{url}");
        }
    }
}
