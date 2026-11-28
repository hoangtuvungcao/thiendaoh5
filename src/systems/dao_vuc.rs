//! Đạo Vực is a generated skill: its authority is the persisted cultivation
//! state, rather than an ordinary learned-skill entry or a client definition.
use serde_json::{json, Value};
use std::borrow::Cow;

pub(crate) const SKILL_ID: &str = "daoVuc";
const ELEMENTS: [&str; 5] = ["kim", "moc", "thuy", "hoa", "tho"];

pub(crate) fn definition(ch: &Value) -> Option<Value> {
    if ch["realm"].as_i64()? < 7 {
        return None;
    }
    let dv = &ch["dv"];
    let el = dv["el"].as_str().filter(|el| ELEMENTS.contains(el))?;
    let lv = dv["lv"].as_i64().filter(|lv| *lv >= 0)?.min(90);
    let br = dv["br"].as_u64().filter(|br| *br <= 4)? as usize;
    let sub = dv["el2"]
        .as_str()
        .filter(|sub| ELEMENTS.contains(sub) && *sub != el && ch["root"]["elements"][1] == *sub);
    let stacks = 1 + lv / 10;
    let main = if sub.is_some() {
        (stacks * 3 + 4) / 5
    } else {
        stacks
    };
    let mut enemies = Vec::new();
    let mut allies = Vec::new();
    for (element, amount) in [(Some(el), main), (sub, stacks - main)] {
        let Some(element) = element.filter(|_| amount > 0) else {
            continue;
        };
        let hostile = matches!(element, "hoa" | "thuy");
        let effect_id = match element {
            "kim" => "dvKim",
            "moc" => "dvMoc",
            "thuy" => "dvThuy",
            "hoa" => "dvHoa",
            _ => "dvTho",
        };
        let mut spec = json!({"id":effect_id,"to":if hostile {"target"} else {"allies"},
            "durationMs":1500,"stacks":amount});
        if element == "hoa" {
            spec["power"] = json!(0.04);
        }
        if hostile {
            enemies.push(spec);
        } else {
            allies.push(spec);
        }
    }
    let radius = [5.0, 5.5, 6.0, 6.5, 7.0][br];
    let duration = [8000, 8500, 9000, 9500, 10000][br];
    let fx = format!(
        "dv:{el}:{}{}",
        br + 1,
        sub.map(|s| format!(":{s}")).unwrap_or_default()
    );
    Some(
        json!({"id":SKILL_ID,"sect":ch["sect"],"type":"active","element":el,
        "mp":0,"cooldownMs":90000,"range":0,"needTarget":false,
        "shape":{"kind":"circle","at":"self","radius":radius},
        "zone":{"radius":radius,"durationMs":duration,"tickMs":1000,
            "power":0,"effects":enemies,"allies":allies,"bossK":0.5,"dv":lv,"fx":fx}}),
    )
}

pub(crate) fn effect_for_boss<'a>(def: &Value, spec: &'a Value, boss: bool) -> Cow<'a, Value> {
    let Some(factor) = def["_zoneBossK"]
        .as_f64()
        .filter(|n| n.is_finite() && *n > 0.0 && *n < 1.0)
    else {
        return Cow::Borrowed(spec);
    };
    if !boss || !matches!(spec["id"].as_str(), Some("dvHoa" | "dvThuy")) {
        return Cow::Borrowed(spec);
    }
    let mut scaled = spec.clone();
    // Half stacks round up, so a newly unlocked one-stack domain still affects
    // a boss. This local rule is bounded by the authoritative effect catalog.
    scaled["stacks"] =
        json!((spec["stacks"].as_i64().unwrap_or(1).clamp(1, 10) as f64 * factor).ceil() as i64);
    Cow::Owned(scaled)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{
        state::test_support,
        systems::{combat, combat_effects},
    };
    use tokio::sync::mpsc;

    #[test]
    fn dao_vuc_definition_uses_authoritative_gates_and_split() {
        let mut ch = json!({"realm":7,"sect":"thaiHu","dv":{"el":"hoa","lv":90,"br":4,"el2":"moc"},
            "root":{"elements":["hoa","moc"]}});
        let skill = definition(&ch).unwrap();
        assert_eq!(skill["zone"]["effects"][0]["stacks"], 6);
        assert_eq!(skill["zone"]["allies"][0]["stacks"], 4);
        assert_eq!(skill["zone"]["durationMs"], 10000);
        assert_eq!(skill["zone"]["radius"], 7.0);
        ch["dv"]["el2"] = json!("tho");
        assert_eq!(definition(&ch).unwrap()["zone"]["effects"][0]["stacks"], 10);
        ch["realm"] = json!(6);
        assert!(definition(&ch).is_none());
        ch["realm"] = json!(7);
        ch["dv"]["el"] = json!("fake");
        assert!(definition(&ch).is_none());
    }

    #[tokio::test]
    async fn dao_vuc_cast_creates_live_zone_once_and_obeys_cooldown() {
        let state = test_support::state();
        let mut ch = state
            .build_new_character(1, "Vực chủ", "thaiHu", &json!({}), "kim")
            .await;
        ch["map"] = json!("bichThao");
        ch["realm"] = json!(7);
        ch["dv"] = json!({"el":"kim","lv":20,"br":1,"van":[]});
        ch["quests"] = json!({"done":["c7_huyenCoTu","dv_3"],"active":{"dv_4":[0]}});
        state.db.write().await.characters.insert(1, ch);
        let room = state.get_or_create_room("bichThao", 1).await;
        let (tx, mut rx) = mpsc::unbounded_channel();
        let mut player = test_support::player(1, tx.clone());
        player.session_id = "domain".into();
        player.realm = 7;
        room.write().await.players.insert("domain".into(), player);
        combat::execute_skill_cast(&state, &room, "domain", 1, &tx, SKILL_ID, None).await;
        let first = room.read().await;
        assert_eq!(first.zones.len(), 1);
        let due = first.skill_pulses[0].execute_at;
        assert_eq!(first.zones.values().next().unwrap()["fx"], "dv:kim:2");
        drop(first);
        let cooldown = state.db.read().await.characters[&1]["cooldowns"][SKILL_ID].clone();
        assert!(cooldown.as_i64().unwrap() > due + 80000);
        assert_eq!(
            state.db.read().await.characters[&1]["quests"]["active"]["dv_4"][0],
            1
        );
        combat::execute_pending_pulses(&state, &room, due + 1).await;
        assert_eq!(
            room.read().await.players["domain"].effects["dvKim"].stacks,
            3
        );
        combat::execute_pending_pulses(&state, &room, due + 1001).await;
        assert_eq!(
            room.read().await.players["domain"].effects["dvKim"].stacks,
            3,
            "an aura refresh cannot accumulate its own stacks"
        );
        combat::execute_skill_cast(&state, &room, "domain", 1, &tx, SKILL_ID, None).await;
        assert_eq!(room.read().await.zones.len(), 1);
        assert_eq!(
            state.db.read().await.characters[&1]["cooldowns"][SKILL_ID],
            cooldown
        );
        let mut quest_sent = false;
        while let Ok(packet) = rx.try_recv() {
            assert!(!packet.contains("Võ công không tồn tại"));
            let packet: Value = serde_json::from_str(&packet).unwrap();
            quest_sent |=
                packet["type"] == "me" && packet["data"]["quests"]["active"]["dv_4"][0] == 1;
        }
        assert!(
            quest_sent,
            "a successful domain cast must update the visible quest ledger"
        );
        assert_eq!(
            state.db.read().await.characters[&1]["quests"]["active"]["dv_4"][0],
            1,
            "cooldown retries and zone pulses cannot repeat the quest event"
        );
        combat::execute_pending_pulses(&state, &room, due + 10000).await;
        assert!(room.read().await.zones.is_empty());
    }

    #[tokio::test]
    async fn dao_vuc_enemy_zone_halves_boss_stacks_without_a_direct_hit() {
        let state = test_support::state();
        let mut ch = state
            .build_new_character(1, "Viêm vực", "thaiHu", &json!({}), "hoa")
            .await;
        ch["map"] = json!("bichThao");
        ch["realm"] = json!(7);
        ch["dv"] = json!({"el":"hoa","lv":90,"br":4,"van":[]});
        state.db.write().await.characters.insert(1, ch);
        let room = state.get_or_create_room("bichThao", 1).await;
        let (tx, _rx) = mpsc::unbounded_channel();
        let mut player = test_support::player(1, tx.clone());
        player.session_id = "domain".into();
        player.realm = 7;
        let mut locked = room.write().await;
        let mut monster = locked.monsters.values().next().unwrap().clone();
        locked.monsters.clear();
        monster.x = player.x + 1.0;
        monster.y = player.y;
        monster.hp = 100000;
        monster.max_hp = 100000;
        monster.effects.clear();
        for (id, boss) in [("ordinary", false), ("boss", true)] {
            monster.id = id.into();
            monster.is_boss = boss;
            locked.monsters.insert(id.into(), monster.clone());
        }
        locked.players.insert("domain".into(), player);
        drop(locked);
        combat::execute_skill_cast(&state, &room, "domain", 1, &tx, SKILL_ID, None).await;
        let due = room.read().await.skill_pulses[0].execute_at;
        combat::execute_pending_pulses(&state, &room, due + 1).await;
        let locked = room.read().await;
        assert_eq!(locked.monsters["ordinary"].effects["dvHoa"].stacks, 10);
        assert_eq!(locked.monsters["boss"].effects["dvHoa"].stacks, 5);
        assert_eq!(
            locked.monsters["boss"].effects["dvHoa"].dot_sources[0].stacks,
            5
        );
        assert_eq!(locked.monsters["ordinary"].hp, 100000);
        assert_eq!(locked.monsters["boss"].hp, 100000);
    }

    #[test]
    fn dao_vuc_overlapping_auras_keep_strongest_and_do_not_stack_dot_sources() {
        let state = test_support::state();
        let mut effects = combat_effects::Effects::new();
        let spec =
            |n| json!({"id":"dvHoa","to":"target","durationMs":1500,"stacks":n,"power":0.04});
        let source = combat_effects::DotSource {
            account_id: 1,
            name: "Vực chủ".into(),
            attack: 100.0,
            dot_pct: 0.0,
            power: 0.04,
            stacks: 0,
        };
        combat_effects::apply_from(
            &state,
            &mut effects,
            &spec(6),
            1,
            0,
            1000,
            Some(source.clone()),
        );
        combat_effects::apply_from(
            &state,
            &mut effects,
            &spec(2),
            1,
            0,
            1100,
            Some(source.clone()),
        );
        assert_eq!(effects["dvHoa"].stacks, 6);
        assert_eq!(effects["dvHoa"].until, 2500);
        combat_effects::apply_from(&state, &mut effects, &spec(6), 1, 0, 2000, Some(source));
        assert_eq!(effects["dvHoa"].stacks, 6);
        assert_eq!(effects["dvHoa"].dot_sources.len(), 1);
        assert_eq!(effects["dvHoa"].dot_sources[0].stacks, 6);
        let mut shorter = spec(6);
        shorter["durationMs"] = json!(200);
        combat_effects::apply(&state, &mut effects, &shorter, 1, 0, 2100);
        assert_eq!(
            effects["dvHoa"].until, 3500,
            "a shorter overlapping aura must not shorten equal-strength protection"
        );
    }
}
