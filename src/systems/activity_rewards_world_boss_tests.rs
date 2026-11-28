use super::*;

#[test]
fn world_boss_rewards_match_public_source_for_all_levels_ranks_and_rng_draws() {
    // Include every source rank (200/150/120/90), fractional abstract kills,
    // zero kills and varying rolls to catch both formula and draw-order drift.
    let script = r#"const m=await import('./web/src/game/data/activityDrops.js');const rows=[];for(let lv=0;lv<=250;lv++)for(const el of ['kim','moc','thuy','hoa','tho',null,'invalid'])for(const kills of [0,.5,90,120,150,200,270,2025])for(const start of [0,1,2,3]){const rolls=[0,.18,.49999999999999994,.9999999999999999];let draws=0;const result=m.f('worldBoss',lv,kills,()=>rolls[(start+draws++)%rolls.length],el??undefined,0);rows.push([lv,el,kills,start,result,draws]);}console.log(JSON.stringify(rows));"#;
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node world boss reward contract test");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let rows: Value = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(rows.as_array().unwrap().len(), 56_224);
    for row in rows.as_array().unwrap() {
        let start = row[3].as_u64().unwrap() as usize;
        let rolls = [0., 0.18, 0.49999999999999994, 0.9999999999999999];
        let mut draws = 0usize;
        let actual = items(
            "worldBoss",
            row[0].as_i64().unwrap(),
            row[2].as_f64().unwrap(),
            row[1].as_str(),
            || {
                let value = rolls[(start + draws) % rolls.len()];
                draws += 1;
                value
            },
        )
        .unwrap();
        assert_eq!(
            actual,
            *row[4].as_array().unwrap(),
            "lv={} el={} kills={} start={}",
            row[0],
            row[1],
            row[2],
            row[3]
        );
        assert_eq!(draws, row[5].as_u64().unwrap() as usize);
        assert!(actual.iter().all(|item| item["bound"].is_null()));
    }
}

#[test]
fn world_boss_rewards_reject_invalid_points_without_drawing_rng() {
    for kills in [f64::NAN, f64::INFINITY, -1.] {
        assert!(items("worldBoss", 36, kills, None, || panic!(
            "invalid points drew RNG"
        ))
        .is_err());
    }
}
