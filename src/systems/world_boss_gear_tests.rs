use super::*;

fn node(script: &str) -> Value {
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("Node generic boss gear contract");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    serde_json::from_slice(&output.stdout).unwrap()
}

fn same_gear(actual: &Value, expected: &Value, label: &str) {
    let mut actual = actual.clone();
    let mut expected = expected.clone();
    let actual_aff = actual.as_object_mut().unwrap().remove("aff").unwrap();
    let expected_aff = expected.as_object_mut().unwrap().remove("aff").unwrap();
    assert_eq!(actual, expected, "{label}");
    let actual_aff = actual_aff.as_array().unwrap();
    let expected_aff = expected_aff.as_array().unwrap();
    assert_eq!(actual_aff.len(), expected_aff.len(), "{label}");
    for (actual, expected) in actual_aff.iter().zip(expected_aff) {
        assert_eq!(actual[0], expected[0], "{label}");
        assert_eq!(
            actual[1].as_f64(),
            expected[1].as_f64(),
            "{label}: {}",
            actual[0]
        );
    }
}

#[test]
fn every_public_gear_definition_matches_source_at_all_six_qualities_and_rng_counts() {
    let rows = node(
        r#"
        const m=await import('./web/src/game/data/maps.js');
        const i=await import('./web/src/game/data/tinhVuc.js');
        const ids=Object.values(m.Qs).filter(x=>x.kind==='gear').map(x=>x.id).sort();
        const rows=[];
        for(let index=0;index<ids.length;index++)for(const bonus of [0,1.5]) {
            const w=m.Cc.map((v,q)=>v*(1+bonus)**q),total=w.reduce((a,b)=>a+b,0);
            let lower=0;
            for(let q=0;q<6;q++) {
                const first=(lower+w[q]/2)/total;
                lower+=w[q];
                const seed=(Math.imul(index+1,2654435761)^Math.imul(q+1,2246822519))>>>0;
                let s=seed,draws=0;
                const rng=()=>{
                    if(draws++===0)return first;
                    s=(Math.imul(s,1664525)+1013904223)>>>0;
                    return s/4294967296;
                };
                const gear=i.Cc(ids[index],rng,i.Fc(rng,bonus));
                delete gear.uid;
                rows.push([ids[index],bonus,first,seed,gear,draws]);
            }
        }
        console.log(JSON.stringify(rows));
    "#,
    );
    let state = crate::state::test_support::state();
    let rows = rows.as_array().unwrap();
    assert_eq!(rows.len(), 2_579 * 12);
    for row in rows {
        let id = row[0].as_str().unwrap();
        let mut seed = row[3].as_u64().unwrap() as u32;
        let mut draws = 0u64;
        let actual = generate(&state, id, row[1].as_f64().unwrap(), &mut || {
            draws += 1;
            if draws == 1 {
                row[2].as_f64().unwrap()
            } else {
                seed = seed.wrapping_mul(1_664_525).wrapping_add(1_013_904_223);
                f64::from(seed) / 4_294_967_296.
            }
        })
        .unwrap_or_else(|e| panic!("{id}: {e:#}"));
        same_gear(
            &actual,
            &row[4],
            &format!("{id} bonus={} first={}", row[1], row[2]),
        );
        assert_eq!(draws, row[5].as_u64().unwrap(), "{id}");
    }
}

#[test]
fn public_weighted_quality_boundaries_and_repeated_draws_match_source() {
    let rows = node(
        r#"
        const m=await import('./web/src/game/data/maps.js');
        const i=await import('./web/src/game/data/tinhVuc.js');
        const rows=[];
        const view=new DataView(new ArrayBuffer(8));
        const bits=value=>{view.setFloat64(0,value);return view.getBigUint64(0).toString(16);};
        for(const bonus of [0,0.5,1,1.5,2]) {
            const w=m.Cc.map((v,q)=>v*(1+bonus)**q),total=w.reduce((a,b)=>a+b,0);
            let lower=0;
            const values=[0,1-Number.EPSILON/2];
            for(const weight of w){lower+=weight;const edge=lower/total;
                for(const v of [edge-Number.EPSILON,edge,edge+Number.EPSILON])
                    if(v>=0&&v<1)values.push(v);
            }
            for(let n=0;n<1000;n++)values.push(n/1000);
            for(const value of values)rows.push([bonus,bits(value),i.Fc(()=>value,bonus)]);
        }
        console.log(JSON.stringify(rows));
    "#,
    );
    for row in rows.as_array().unwrap() {
        let mut draws = 0;
        let actual = quality(row[0].as_f64().unwrap(), &mut || {
            draws += 1;
            // Decimal JSON parsing may round a next-to-one boundary to one;
            // retain the exact source double when checking strict inequalities.
            f64::from_bits(u64::from_str_radix(row[1].as_str().unwrap(), 16).unwrap())
        })
        .unwrap();
        assert_eq!(actual, row[2].as_i64().unwrap(), "{row}");
        assert_eq!(draws, 1);
    }
}

#[test]
fn fixed_affixes_have_eighty_five_percent_floor_and_two_extra_lines() {
    let state = crate::state::test_support::state();
    for value in [0., 0.5, 0.9999999999999999] {
        let actual = generate(&state, "u_nhaVuong", 1.5, &mut || value).unwrap();
        assert_eq!(actual["q"], 5);
        assert_eq!(actual["aff"].as_array().unwrap().len(), 5);
        let base = state.items_catalog["u_nhaVuong"]["fixedAff"][0][1]
            .as_f64()
            .unwrap();
        assert_eq!(
            actual["aff"][0],
            json!(["maxHp", rounded(base * (0.85 + 0.15 * value))])
        );
        assert_eq!(actual["sock"], json!([""]));
        assert_eq!(actual["locked"], true);
        assert!(actual["bound"].is_null());
    }
}

#[test]
fn pham_gear_has_no_fake_lines_or_sockets_and_claim_preserves_real_rolls() {
    let state = crate::state::test_support::state();
    let low = generate(&state, "wp_thaiHu_5", 1.5, &mut || 0.).unwrap();
    assert_eq!(low["q"], 0);
    assert_eq!(low["aff"], json!([]));
    assert!(low["sock"].is_null() && low["locked"].is_null() && low["uid"].is_null());
    let high = generate(&state, "wp_thaiHu_5", 1.5, &mut || 0.999).unwrap();
    let mut ch = json!({"inventory":[],"wallet":{}});
    crate::systems::inventory_smith::insert_owned_item(&state, &mut ch, high.clone()).unwrap();
    let mut owned = ch["inventory"][0].clone();
    assert!(owned
        .as_object_mut()
        .unwrap()
        .remove("uid")
        .unwrap()
        .as_str()
        .is_some());
    assert_eq!(owned, high);
}

#[test]
fn invalid_inputs_fail_without_creating_items() {
    let state = crate::state::test_support::state();
    for id in ["invented_gear", "hoiKhiDan"] {
        assert!(generate(&state, id, 1.5, &mut || panic!("invalid catalog drew RNG")).is_err());
    }
    for value in [f64::NAN, f64::INFINITY, -0.1, 1.] {
        assert!(generate(&state, "wp_thaiHu_5", 1.5, &mut || value).is_err());
    }
    for bonus in [f64::NAN, f64::INFINITY, -1., f64::MAX] {
        assert!(generate(&state, "wp_thaiHu_5", bonus, &mut || panic!(
            "invalid bonus drew RNG"
        ))
        .is_err());
    }
}

#[test]
fn decimal_rounding_matches_public_to_fixed_including_signed_binary_ties() {
    let rows = node(
        r#"
        const values=[-.9995,-.1265,-.0625,-.0005,-.00049,0,.00049,.0005,.0625,.1265,.9995,
            -2.5,-1.5,1.5,2.5];
        let s=171;
        for(let n=0;n<10000;n++){s=(Math.imul(s,1664525)+1013904223)>>>0;values.push(s/2147483648-1);}
        console.log(JSON.stringify(values.map(v=>[v,Math.abs(v)>=1?Math.round(v):+v.toFixed(3)])));
    "#,
    );
    for row in rows.as_array().unwrap() {
        assert_eq!(
            rounded(row[0].as_f64().unwrap()),
            row[1].as_f64().unwrap(),
            "{row}"
        );
    }
}
