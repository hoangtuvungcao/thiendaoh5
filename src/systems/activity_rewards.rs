//! Source-derived base activity rewards shared by authoritative settlements.
//! `activityDrops.gl/xl` is the contract: stochastic rounding consumes a draw
//! even for integral amounts, followed by a draw for every wildcard item.
//! `items` exposes base rows; settlements use `items_at` to append configured
//! live exchange rates before the same rounding/RNG sequence. No active event
//! means no token and no extra RNG draw. The SQL seed has no active exchange
//! on 2026-11-28; Tuyết Dạ next opens on 2026-12-18 in UTC+7.
use crate::state::AppState;
use anyhow::{bail, ensure, Result};
use serde_json::{json, Value};

const ELEMENTS: [&str; 5] = ["kim", "moc", "thuy", "hoa", "tho"];
const BOOKS: [&str; 4] = ["Sat", "Ho", "Than", "Ngung"];

/// The contest material's daily rate, extracted from the public resolver for
/// every level 0..250. Its divisor is 1,400 abstract kills per day.
fn contest_stone_rate(level: i64) -> Option<f64> {
    Some(
        2. * match level {
            47..=51 => 3.7472873225354992,
            52..=55 => 4.266516333708816,
            56..=60 => 3.1981553209702964,
            61..=64 => 3.457297629172295,
            65..=69 => 2.362136935781508,
            70..=73 => 2.3750970693452644,
            74..=78 => 1.5305916253169627,
            79..=82 => 1.632234437757884,
            83..=87 => 1.1488992629240997,
            88..=91 => 1.3201644020563654,
            92..=96 => 0.9833783051992764,
            97.. => 2.068332273498335,
            _ => return None,
        },
    )
}

pub(crate) fn items<F: FnMut() -> f64>(
    act: &str,
    level: i64,
    kills: f64,
    element: Option<&str>,
    random: F,
) -> Result<Vec<Value>> {
    resolve(act, level, kills, element, &[], random)
}

/// Public activityDrops.gl calls liveops.at(at, "exchange"), adding
/// kills*exchange.chance to the expected item map. Use the actual SQL event
/// schedule and token catalog, never the client's clock or requested token.
/// maps.js defaults its semantic content region to "global"; server_zone is
/// only a display label and does not override that public content region.
pub(crate) fn items_at<F: FnMut() -> f64>(
    state: &AppState,
    act: &str,
    level: i64,
    kills: f64,
    element: Option<&str>,
    at: i64,
    random: F,
) -> Result<Vec<Value>> {
    let exchanges: Vec<_> = state.mechanics_raw["liveopsEvents"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|event| {
            event["kind"] == "exchange"
                && super::super::shop::event_window(event, at).is_some()
                && (event["regions"].is_null()
                    || event["regions"]
                        .as_array()
                        .is_some_and(|regions| regions.iter().any(|region| region == "global")))
        })
        .filter_map(|event| {
            let token = event["exchange"]["token"]
                .as_str()
                .filter(|token| state.items_catalog.contains_key(*token))?;
            let chance = event["exchange"]["chance"]
                .as_f64()
                .filter(|chance| chance.is_finite() && *chance >= 0. && *chance <= 1.)?;
            Some((token, kills * chance))
        })
        .collect();
    resolve(act, level, kills, element, &exchanges, random)
}

fn resolve<F: FnMut() -> f64>(
    act: &str,
    level: i64,
    kills: f64,
    element: Option<&str>,
    exchanges: &[(&str, f64)],
    mut random: F,
) -> Result<Vec<Value>> {
    ensure!(
        kills.is_finite() && kills >= 0.,
        "Điểm thưởng hoạt động không hợp lệ."
    );
    let mut want = Vec::<(&str, f64)>::new();
    match act {
        "siege" => {
            let scale = kills / (900. * 3. / 7.);
            if level >= 36 {
                want.push(("thanTuongHon", scale * 0.2));
            }
            if level >= 50 {
                want.push(("gem_thanhDong_3", scale * 0.07));
                want.push(("gem_dinhSon_3", scale * 0.07));
            }
        }
        "contest" => {
            let scale = kills / 1400.;
            if let Some(rate) = contest_stone_rate(level) {
                want.push(("honNguyenThach", scale * rate));
            }
            if level >= 20 {
                want.push(("kinhVan", scale * 18.));
                want.push(("*biTich", scale * 0.36));
            }
        }
        "worldBoss" => {
            // activityDrops.qc/il: 270 daily abstract kills and 24 Hồn Tinh
            // from level 36. Its value already exceeds the activity floor,
            // so gl keeps m=1 and xl never creates a bound split.
            if level >= 36 {
                want.push(("honTinh", kills / 270. * 24.));
            }
        }
        "thiDau" => {
            // Public qc.thiDau = 750 * 2/7. Both explicitly sourced gems
            // enter il at level 50; this activity has no value floor.
            if level >= 50 {
                let scale = kills / (750. * (2. / 7.));
                want.push(("gem_voTuong_3", scale * 0.07));
                want.push(("gem_thienVong_3", scale * 0.07));
            }
        }
        _ => bail!("Chưa có công thức thưởng hoạt động này."),
    }
    if kills == 0. {
        return Ok(Vec::new());
    }
    // Aggregate duplicate IDs before rounding, as the public Map does. This
    // also preserves RNG order if a configured exchange shares a base ID.
    for &(id, expected) in exchanges {
        if let Some((_, amount)) = want.iter_mut().find(|(item, _)| *item == id) {
            *amount += expected;
        } else {
            want.push((id, expected));
        }
    }
    let mut out = Vec::<Value>::new();
    let mut give = |id: String, qty: i64| {
        if qty <= 0 {
            return;
        }
        if let Some(item) = out.iter_mut().find(|v| v["id"] == id) {
            item["qty"] = json!(item["qty"].as_i64().unwrap() + qty);
        } else {
            out.push(json!({"id":id,"qty":qty}));
        }
    };
    for (id, expected) in want {
        let qty = expected.floor() as i64 + i64::from(random() < expected.fract());
        if id == "*biTich" {
            let selected = element.and_then(|el| ELEMENTS.iter().position(|e| *e == el));
            for _ in 0..qty {
                let index = (random() * if selected.is_some() { 4. } else { 20. }).floor() as usize;
                let el = selected.unwrap_or((index / 4).min(4));
                give(format!("biTich_{}{}", ELEMENTS[el], BOOKS[index % 4]), 1);
            }
        } else {
            give(id.to_owned(), qty);
        }
    }
    Ok(out)
}

#[cfg(test)]
#[path = "activity_rewards_world_boss_tests.rs"]
mod world_boss_tests;

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn base_rewards_match_public_for_every_level_and_element_and_rng_order() {
        let script = r#"const m=await import('./web/src/game/data/activityDrops.js');const rows=[];for(const act of ['siege','contest'])for(let lv=0;lv<=250;lv++)for(const el of ['kim','moc','thuy','hoa','tho',null,'invalid'])for(const kills of [0,650,700,945,1350,2025])for(const start of [0,1,2,3]){const rolls=[0,.18,.49999999999999994,.9999999999999999];let i=start;rows.push([act,lv,el,kills,start,m.f(act,lv,kills,()=>rolls[i++%rolls.length],el??undefined,0)]);}console.log(JSON.stringify(rows));"#;
        let output = std::process::Command::new("node")
            .args(["--input-type=module", "-e", script])
            .current_dir(env!("CARGO_MANIFEST_DIR"))
            .output()
            .expect("Node source contract test");
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
        for row in rows.as_array().unwrap() {
            let mut index = row[4].as_u64().unwrap() as usize;
            let rolls = [0., 0.18, 0.49999999999999994, 0.9999999999999999];
            let got = items(
                row[0].as_str().unwrap(),
                row[1].as_i64().unwrap(),
                row[3].as_f64().unwrap(),
                row[2].as_str(),
                || {
                    let n = rolls[index % rolls.len()];
                    index += 1;
                    n
                },
            )
            .unwrap();
            assert_eq!(
                got,
                *row[5].as_array().unwrap(),
                "act={} lv={} el={} kills={} start={}",
                row[0],
                row[1],
                row[2],
                row[3],
                row[4]
            );
        }
    }

    #[test]
    fn invalid_points_and_unknown_activity_fail_closed() {
        for kills in [f64::NAN, f64::INFINITY, -1.] {
            assert!(items("siege", 50, kills, None, || 0.).is_err());
        }
        assert!(items("forged", 50, 1000., None, || 0.).is_err());
    }

    #[test]
    fn timed_rewards_match_public_exchange_calendars_boundaries_and_rng_order() {
        let state = crate::state::test_support::state();
        let script = r#"const m=await import('./web/src/game/data/activityDrops.js');const fs=await import('node:fs');const parts=fs.readFileSync('database.sql','utf8').split('$h5_doc$');let events=[];for(let i=1;i<parts.length;i+=2)if(parts[i-1].includes("VALUES ('tkl_full_mechanics'"))events=JSON.parse(parts[i]).liveopsEvents.filter(e=>e.kind==='exchange');const parse=s=>Date.parse(s.replace(' ','T')+':00+07:00');const dates=[Date.parse('2026-11-28T12:00:00+07:00')];for(const e of events){const a=parse(e.from),b=parse(e.to)+59999;dates.push(a-1,a,a+1,b,b+1);}const rows=[];for(const act of ['siege','contest'])for(const lv of [0,50])for(const kills of [700,945])for(const at of dates)for(const start of [0,1,2,3]){const rolls=[0,.18,.49999999999999994,.9999999999999999];let i=start;const expected=m.f(act,lv,kills,()=>rolls[i++%rolls.length],'kim',at);rows.push([act,lv,kills,at,start,expected,i]);}console.log(JSON.stringify(rows));"#;
        let output = std::process::Command::new("node")
            .args(["--input-type=module", "-e", script])
            .current_dir(env!("CARGO_MANIFEST_DIR"))
            .output()
            .expect("Node timed exchange source contract");
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
        for row in rows.as_array().unwrap() {
            let mut index = row[4].as_u64().unwrap() as usize;
            let rolls = [0., 0.18, 0.49999999999999994, 0.9999999999999999];
            let actual = items_at(
                &state,
                row[0].as_str().unwrap(),
                row[1].as_i64().unwrap(),
                row[2].as_f64().unwrap(),
                Some("kim"),
                row[3].as_i64().unwrap(),
                || {
                    let value = rolls[index % rolls.len()];
                    index += 1;
                    value
                },
            )
            .unwrap();
            assert_eq!(
                actual,
                *row[5].as_array().unwrap(),
                "timed reward contract: {row}"
            );
            assert_eq!(
                index as u64,
                row[6].as_u64().unwrap(),
                "timed RNG contract: {row}"
            );
        }
    }

    #[test]
    fn no_configured_active_exchange_emits_no_token_or_extra_random_draw() {
        let mut state = crate::state::test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-28T12:00:00+07:00")
            .unwrap()
            .timestamp_millis();
        let mut expected_draws = 0;
        let expected = items("contest", 50, 945., Some("kim"), || {
            expected_draws += 1;
            0.2
        })
        .unwrap();
        let mut actual_draws = 0;
        assert_eq!(
            items_at(&state, "contest", 50, 945., Some("kim"), now, || {
                actual_draws += 1;
                0.2
            })
            .unwrap(),
            expected
        );
        assert_eq!(actual_draws, expected_draws);
        std::sync::Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!([]);
        let mut empty_draws = 0;
        assert_eq!(
            items_at(&state, "contest", 50, 945., Some("kim"), now, || {
                empty_draws += 1;
                0.2
            })
            .unwrap(),
            expected
        );
        assert_eq!(empty_draws, expected_draws);
    }

    #[test]
    fn timed_adapter_uses_only_enabled_live_configured_catalog_tokens() {
        let mut state = crate::state::test_support::state();
        let now = chrono::DateTime::parse_from_rfc3339("2026-11-28T12:00:00+07:00")
            .unwrap()
            .timestamp_millis();
        let base = json!({"kind":"exchange","from":"2026-11-28 00:00","to":"2026-11-28 23:59","exchange":{"token":"hoaDang","chance":0.005}});
        let mut events = vec![base.clone(), base.clone()];
        for (key, value) in [
            ("off", json!(true)),
            ("kind", json!("task")),
            ("regions", json!(["vn"])),
            ("from", json!("invalid")),
            ("to", json!("2026-11-27 23:59")),
        ] {
            let mut invalid = base.clone();
            invalid[key] = value;
            events.push(invalid);
        }
        for exchange in [
            json!({"token":"unknown_token","chance":1}),
            json!({"token":"hoaDang","chance":-1}),
            json!({"token":"hoaDang","chance":2}),
            json!({"token":"hoaDang","chance":"0.05"}),
        ] {
            let mut invalid = base.clone();
            invalid["exchange"] = exchange;
            events.push(invalid);
        }
        std::sync::Arc::get_mut(&mut state).unwrap().mechanics_raw["liveopsEvents"] = json!(events);
        let mut draws = 0;
        assert_eq!(
            items_at(&state, "siege", 0, 100., None, now, || {
                draws += 1;
                0.
            })
            .unwrap(),
            vec![json!({"id":"hoaDang","qty":1})]
        );
        assert_eq!(
            draws, 1,
            "same token expectations must merge before rounding"
        );
        assert!(items_at(&state, "siege", 0, 0., None, now, || panic!(
            "zero rewards must not consume RNG"
        ))
        .unwrap()
        .is_empty());
    }
}
