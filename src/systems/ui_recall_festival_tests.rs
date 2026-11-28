use super::*;

fn timestamp(date: &str) -> i64 {
    chrono::DateTime::parse_from_rfc3339(date)
        .unwrap()
        .timestamp_millis()
}
fn fixture() -> Value {
    let state = crate::state::test_support::state();
    let mut ch = state.initial_char_template.clone();
    ch["realm"] = json!(2);
    ch["layer"] = json!(3);
    ch["inventory"] = json!([]);
    ch["cos"] = json!({"own":[]});
    ch["linhThach"] = json!(1_000_000_000);
    ch["wallet"] = json!({"ngoc":1_000_000,"phieu":1_000_000,"khoa":0});
    ch["root"] = json!({"elements":["kim"]});
    ch["welfare"] = json!({"online":{"day":"2026-11-28","min":30}});
    ch
}
fn request(event: &str, month: &str, action: &str, nonce: &str) -> Value {
    json!({"event":event,"round":format!("{event}:{month}"),"action":action,"request":nonce})
}
fn run(ch: &mut Value, data: &Value, now: i64) -> Value {
    festival::transaction(
        &crate::state::test_support::state(),
        ch,
        data,
        now,
        &json!({}),
        &mut || 0.37,
    )
    .unwrap()
}
fn view(ch: &mut Value, now: i64) -> Value {
    run(
        ch,
        &json!({"event":"festival","round":"festival","action":"view","request":"view00001"}),
        now,
    )
}

#[test]
fn recall_snapshot_uses_previous_server_day_before_reset_and_never_reopens_claims() {
    let now = timestamp("2026-11-29T01:00:00+07:00");
    let mut ch = fixture();
    ch["welfare"]["act"] = json!({"day":"2026-11-28","got":5});
    ch["vaults"] = json!({"day":"2026-11-28","runs":{"huyetYMatThat":2}});
    ch["arena"] = json!({"day":"2026-11-28","used":3});
    ch["thuongHoi"] = json!({"day":"2026-11-28","step":7});
    ch["warDay"] = json!({"day":"2026-11-28","used":1});
    assert!(prepare(&mut ch, now).unwrap());
    let rc = ch["welfare"]["rc"].clone();
    assert_eq!(rc["day"], "2026-11-28");
    assert_eq!(rc["act"], 26);
    assert_eq!(rc["v"], json!({"huyetYMatThat":1}));
    assert_eq!(rc["arena"], 2);
    assert_eq!(rc["th"], 3);
    assert!(rc["war"].is_null());
    ch["welfare"]["rc"]["got"] = json!(4);
    ch["arena"] = json!({"day":"2026-11-29","used":0});
    assert!(!prepare(&mut ch, now + 1000).unwrap());
    assert_eq!(ch["welfare"]["rc"]["got"], 4);
    assert!(!prepare(&mut ch, now - DAY).unwrap());
    let mut new = fixture();
    new["welfare"] = json!({});
    prepare(&mut new, now).unwrap();
    assert_eq!(new["welfare"]["rc"], json!({"day":"2026-11-28","got":0}));
}

#[test]
fn recall_activity_costs_and_half_reward_match_public_without_locked_jade() {
    let state = crate::state::test_support::state();
    let now = timestamp("2026-11-29T12:00:00+07:00");
    let mut ch = fixture();
    ch["welfare"]["rc"] = json!({"day":"2026-11-28","act":31,"got":0,"lv":20});
    let before = ch.clone();
    let full = recall(
        &state,
        &mut ch,
        &json!({"k":"act","pay":"ngoc","linhThach":999999999}),
        now,
        &mut || 0.5,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 999_950);
    assert_eq!(full["linhThach"], 6000);
    assert!(full["khoa"].is_null());
    assert_eq!(ch["wallet"]["khoa"], 0);
    assert_eq!(
        full["items"]
            .as_array()
            .unwrap()
            .iter()
            .find(|v| v["id"] == "linhThao")
            .unwrap()["qty"],
        6
    );
    let saved = ch.clone();
    assert!(recall(
        &state,
        &mut ch,
        &json!({"k":"act","pay":"ngoc"}),
        now,
        &mut || 0.
    )
    .is_err());
    assert_eq!(ch, saved);
    ch = before;
    let old = num(&ch["linhThach"]);
    let half = recall(
        &state,
        &mut ch,
        &json!({"k":"act","pay":"lt"}),
        now,
        &mut || 0.,
    )
    .unwrap();
    assert_eq!(half["linhThach"], 3000);
    assert!(!half["items"]
        .as_array()
        .unwrap()
        .iter()
        .any(|v| v["id"] == "tuLinhDan"));
    let price = (5. * 0.05 * crate::systems::inventory_smith::hourly_linh_thach(20)).round() as i64;
    assert_eq!(num(&ch["linhThach"]), old - price + 3000);
}

#[test]
fn recall_atomic_wrapper_preserves_snapshot_and_money_on_full_bag_or_bad_payment() {
    let state = crate::state::test_support::state();
    let now = timestamp("2026-11-29T12:00:00+07:00");
    let mut ch = fixture();
    ch["welfare"]["rc"] = json!({"day":"2026-11-28","act":2,"got":0,"lv":20});
    ch["inventory"] = json!((0..240)
        .map(|i| json!({"uid":format!("slot{i}"),"id":"linhThao","qty":999_999,"locked":true}))
        .collect::<Vec<_>>());
    let before = ch.clone();
    assert!(transaction(
        &state,
        &mut ch,
        "recallClaim",
        &json!({"k":"act","pay":"ngoc"}),
        now,
        &json!({})
    )
    .is_err());
    assert_eq!(ch, before);
    assert!(transaction(
        &state,
        &mut ch,
        "recallClaim",
        &json!({"k":"__proto__","pay":"ngoc"}),
        now,
        &json!({})
    )
    .is_err());
    assert_eq!(ch, before);
    assert!(transaction(
        &state,
        &mut ch,
        "recallClaim",
        &json!({"k":"act","pay":"khoa"}),
        now,
        &json!({})
    )
    .is_err());
    assert_eq!(ch, before);
}

#[test]
fn recall_level_snapshot_and_weighted_vault_price_cannot_increase_after_leveling() {
    let state = crate::state::test_support::state();
    let now = timestamp("2026-11-29T12:00:00+07:00");
    let mut ch = fixture();
    ch["realm"] = json!(10);
    ch["layer"] = json!(9);
    ch["welfare"]["rc"] = json!({"day":"2026-11-28","v":{"tinhKhu":2},"got":0,"lv":54});
    let old = num(&ch["tuVi"]);
    let reward = recall(
        &state,
        &mut ch,
        &json!({"k":"vault","pay":"ngoc"}),
        now,
        &mut || 0.999999,
    )
    .unwrap();
    assert_eq!(ch["wallet"]["ngoc"], 999_940);
    assert_eq!(reward["tuVi"], 2 * tu_vi(54, 300));
    assert_eq!(num(&ch["tuVi"]), old + 2 * tu_vi(54, 300));
}

#[test]
fn festival_calendar_uses_vietnam_day_and_resets_free_banks_at_month_change() {
    let mut ch = fixture();
    let a = view(&mut ch, timestamp("2026-11-07T23:59:59.999+07:00"));
    assert_eq!(a["rounds"][0]["event"]["slot"], 1);
    let b = view(&mut ch, timestamp("2026-11-08T00:00:00+07:00"));
    assert_eq!(b["rounds"][0]["event"]["slot"], 2);
    let c = view(&mut ch, timestamp("2026-12-01T00:00:00+07:00"));
    assert_eq!(c["rounds"][0]["event"]["slot"], 1);
    assert_eq!(c["account"]["month"]["month"], "2026-12");
    assert!(c["rounds"][0]["event"]["offers"]
        .as_array()
        .unwrap()
        .iter()
        .any(|o| o["group"] == "set"));
}

#[test]
fn festival_payment_and_nonce_receipt_survive_restart_without_duplicate_spend() {
    let now = timestamp("2027-01-03T12:00:00+07:00");
    let mut ch = fixture();
    let mut req = request("leHoiThuThap", "2027-01", "buyPoints", "paid00001");
    req["n"] = json!(100);
    let first = run(&mut ch, &req, now);
    assert!(first["error"].is_null(), "{first}");
    assert_eq!(ch["wallet"]["ngoc"], 999_900);
    assert_eq!(ch["svFestival"]["banks"]["leHoiThuThap"]["paid"], 100);
    let saved = ch.clone();
    ch = serde_json::from_str(&serde_json::to_string(&ch).unwrap()).unwrap();
    let again = run(&mut ch, &req, now + 10_000);
    assert!(again["error"].is_null());
    assert_eq!(again["result"], first["result"]);
    assert_eq!(ch, saved);
    req["n"] = json!(101);
    let conflict = run(&mut ch, &req, now + 20_000);
    assert_eq!(conflict["error"], "invalid");
    assert_eq!(ch, saved);
}

#[test]
fn festival_insufficient_funds_and_inventory_failure_roll_back_all_limits_and_receipts() {
    let now = timestamp("2027-01-03T12:00:00+07:00");
    let mut ch = fixture();
    let mut req = request("leHoiThuThap", "2027-01", "packDay", "pack00001");
    ch["wallet"]["phieu"] = json!(0);
    let before = ch.clone();
    let result = run(&mut ch, &req, now);
    assert_eq!(result["error"], "poor");
    assert_eq!(ch, before);
    ch["wallet"]["phieu"] = json!(100);
    ch["inventory"] = json!((0..240)
        .map(|i| json!({"uid":format!("slot{i}"),"id":"linhThao","qty":999_999,"locked":true}))
        .collect::<Vec<_>>());
    let before = ch.clone();
    let result = run(&mut ch, &req, now);
    assert_eq!(result["error"], "Túi đồ đã đầy.");
    assert_eq!(ch, before);
    ch["inventory"] = json!([]);
    let result = run(&mut ch, &req, now);
    assert!(result["error"].is_null(), "{result}");
    assert_eq!(ch["wallet"]["phieu"], 80);
    req["event"] = json!("leHoiPhucDuyen");
    req["round"] = json!("leHoiPhucDuyen:2027-01");
    req["request"] = json!("pack00002");
    let before = ch.clone();
    assert_eq!(run(&mut ch, &req, now)["error"], "limit");
    assert_eq!(ch, before);
}

#[test]
fn festival_real_progress_uses_daily_cap_bounded_days_and_shared_free_ticket() {
    let state = crate::state::test_support::state();
    let now = timestamp("2027-01-03T12:00:00+07:00");
    let mut ch = fixture();
    record_progress(&state, &mut ch, "boss", 100, now);
    assert_eq!(ch["svFestival"]["day"]["boss"], 60);
    assert_eq!(ch["svFestival"]["day"]["total"], 60);
    assert_eq!(ch["svFestival"]["banks"]["leHoiPhucDuyen"]["tickets"], 1);
    assert_eq!(
        ch["svFestival"]["rounds"]["leHoiPhucDuyen:2027-01"]["earned"],
        60
    );
    record_progress(&state, &mut ch, "hoangLang", 100, now);
    assert_eq!(ch["svFestival"]["day"]["total"], 100);
    assert_eq!(ch["svFestival"]["day"]["hoangLang"], 40);
    let saved = ch.clone();
    record_progress(&state, &mut ch, "spend", 999_999, now);
    assert_eq!(ch, saved);
    let req = request("leHoiThuThap", "2027-01", "earn", "fake00001");
    assert_eq!(run(&mut ch, &req, now)["error"], "invalid");
    assert_eq!(ch, saved);
}

#[test]
fn festival_community_needs_real_own_earned_and_global_persisted_community() {
    let now = timestamp("2027-01-25T12:00:00+07:00");
    let mut ch = fixture();
    view(&mut ch, now);
    ch["svFestival"]["rounds"]["leHoiDongTam:2027-01"] =
        json!({"earned":100,"sources":{},"tasks":{},"bought":{},"days":[],"got":[]});
    let mut db = PersistentDb::default();
    db.characters.insert(1, ch.clone());
    let context = festival::context(&db, now);
    assert_eq!(context["leHoiDongTam:2027-01"]["community"], 100);
    assert_eq!(context["leHoiDongTam:2027-01"]["members"], 1);
    let mut req = request("leHoiDongTam", "2027-01", "claim", "comm00001");
    req["value"] = json!(0);
    let result = festival::transaction(
        &crate::state::test_support::state(),
        &mut ch,
        &req,
        now,
        &context,
        &mut || 0.,
    )
    .unwrap();
    assert!(result["error"].is_null(), "{result}");
    req["request"] = json!("comm00002");
    let before = ch.clone();
    assert_eq!(
        festival::transaction(
            &crate::state::test_support::state(),
            &mut ch,
            &req,
            now,
            &context,
            &mut || 0.
        )
        .unwrap()["error"],
        "limit"
    );
    assert_eq!(ch, before);
}

#[test]
fn festival_grid_packet_never_exposes_prize_cell_or_internal_account() {
    let now = timestamp("2027-01-10T12:00:00+07:00");
    let mut ch = fixture();
    let mut req = request("leHoiCuuCung", "2027-01", "grid", "grid00001");
    req["value"] = json!(0);
    let result = run(&mut ch, &req, now);
    assert!(result["error"].is_null(), "{result}");
    let secret = &ch["svFestival"]["banks"]["leHoiCuuCung"]["grid"];
    assert!(secret.as_array().unwrap().iter().any(|v| v == &json!(-2)));
    assert!(!result["account"]["banks"]["leHoiCuuCung"]["grid"]
        .as_array()
        .unwrap()
        .contains(&json!(-2)));
    assert!(result["account"]["session"].is_null());
    assert!(result["svFestivalReceipts"].is_null());
}

#[test]
fn festival_input_retries_do_not_overwrite_paid_nonce_namespace_or_advance_twice() {
    let now = timestamp("2027-01-10T12:00:00+07:00");
    let mut ch = fixture();
    let paid = request("leHoiSanVuong", "2027-01", "packDay", "mini:request-0001");
    assert!(run(&mut ch, &paid, now)["error"].is_null());
    let receipt = ch["svFestivalReceipts"]["requests"]["mini:request-0001"].clone();
    let mut start = request("leHoiSanVuong", "2027-01", "miniStart", "request-0001");
    start["choice"] = json!("memory");
    assert!(run(&mut ch, &start, now)["error"].is_null());
    let mut input = request("leHoiSanVuong", "2027-01", "miniInput", "input00001");
    input["session"] = json!("request-0001");
    input["seq"] = json!(1);
    input["value"] = json!(0);
    assert!(run(&mut ch, &input, now + 250)["error"].is_null());
    assert_eq!(ch["svFestival"]["session"]["seq"], 1);
    assert_eq!(
        ch["svFestivalReceipts"]["requests"]["mini:request-0001"],
        receipt
    );
    let saved = ch.clone();
    ch = serde_json::from_str(&serde_json::to_string(&ch).unwrap()).unwrap();
    assert!(run(&mut ch, &input, now + 500)["error"].is_null());
    assert_eq!(ch, saved);
    assert!(run(&mut ch, &paid, now + 1000)["error"].is_null());
    assert_eq!(ch, saved);
    let mut quit = request("leHoiSanVuong", "2027-01", "miniQuit", "quit00001");
    quit["session"] = json!("request-0001");
    assert!(run(&mut ch, &quit, now + 1500)["error"].is_null());
    let count = ch["svFestivalReceipts"]["requests"]
        .as_object()
        .unwrap()
        .len();
    for i in 0..10 {
        quit["request"] = json!(format!("quitnew{i:02}"));
        assert!(run(&mut ch, &quit, now + 2000)["error"].is_null());
    }
    assert_eq!(
        ch["svFestivalReceipts"]["requests"]
            .as_object()
            .unwrap()
            .len(),
        count
    );
}

fn normalize(value: &Value) -> Value {
    match value {
        Value::Object(o) => Value::Object(
            o.iter()
                .filter_map(|(k, v)| {
                    if k == "bound" {
                        return None;
                    }
                    let v = normalize(v);
                    if v.is_null()
                        || v == 0
                        || v == false
                        || v.as_object().is_some_and(|v| v.is_empty())
                        || v.as_array().is_some_and(Vec::is_empty)
                    {
                        None
                    } else {
                        Some((k.clone(), v))
                    }
                })
                .collect(),
        ),
        Value::Array(a) => json!(a.iter().map(normalize).collect::<Vec<_>>()),
        _ => value.clone(),
    }
}

#[test]
fn festival_native_actions_match_actual_public_engine_across_all_economy_branches() {
    let script = r#"
const m=await import('./web/src/game/data/liveContent.js');const out=[];
const scenes=[['exchange','leHoiThuThap',3,{choice:'biTich',value:3,n:1}],['material','leHoiThuThap',3,{choice:'cuongHoaThach',n:2}],['buyPoints','leHoiGhepBao',18,{n:60}],['packDay','leHoiThuThap',3,{}],['packRound','leHoiSanVuong',10,{value:2}],['draw','leHoiPhucDuyen',3,{n:10}],['grid','leHoiCuuCung',10,{value:0}],['board','leHoiLinhBan',18,{n:10}],['craft','leHoiGhepBao',18,{n:3}],['swap','leHoiGhepBao',18,{choice:'0',value:1,n:2}],['claim','leHoiHanhTrinh',25,{value:1}],['premium','leHoiHanhTrinh',25,{}],['bounty','leHoiSanVuong',10,{choice:'matTich',n:2}],['community','leHoiDongTam',25,{value:0}]];
for(let i=0;i<scenes.length;i++){const[tag,id,d,extra]=scenes[i],now=Date.parse(`2027-01-${String(d).padStart(2,'0')}T12:00:00+07:00`),event=m.W.events.find(e=>e.id===id),round=m.wt(event,m.W,now),account=m.Mt(now),b=m.nt(account,id,round.key,round),p=m.xt(account,round.key);Object.assign(b,{free:3000,paid:2000,tickets:5,paidTickets:2,pity:99,fragments:[7,9,11],crafted:50,position:22,laps:4});Object.assign(p,{earned:400,sources:{boss:60}});account.month.materialCredit={cuongHoaThach:100};round.community=1000;round.members=1;const action=tag==='material'||tag==='bounty'?'exchange':tag==='community'?'claim':tag,req={event:id,round:round.key,action,request:`source00${String(i).padStart(2,'0')}`,...extra},result=m.tt(account,round,req,now,()=>.37,{own:[],countryAllowed:true,dailyNeed:{},community:1000});out.push({now,round,account,req,result});}console.log(JSON.stringify(out));
"#;
    let out = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("public festival contract");
    assert!(
        out.status.success(),
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
    let rows: Value = serde_json::from_slice(&out.stdout).unwrap();
    for row in rows.as_array().unwrap() {
        assert_eq!(row["result"]["ok"], true, "{}", row["req"]);
        let mut ch = fixture();
        ch["svFestival"] = row["account"].clone();
        let mut context = json!({});
        let key = row["round"]["key"].as_str().unwrap();
        context[key] = json!({"community":1000,"members":1});
        let old_ngoc = num(&ch["wallet"]["ngoc"]);
        let old_phieu = num(&ch["wallet"]["phieu"]);
        let got = festival::transaction(
            &crate::state::test_support::state(),
            &mut ch,
            &row["req"],
            num(&row["now"]),
            &context,
            &mut || 0.37,
        )
        .unwrap();
        assert!(got["error"].is_null(), "{} => {got}", row["req"]);
        assert_eq!(
            old_ngoc - num(&ch["wallet"]["ngoc"]),
            num(&row["result"]["ngoc"]),
            "{}",
            row["req"]
        );
        assert_eq!(
            old_phieu - num(&ch["wallet"]["phieu"]),
            num(&row["result"]["phieu"]),
            "{}",
            row["req"]
        );
        assert_eq!(
            normalize(&ch["svFestival"]),
            normalize(&row["result"]["account"]),
            "{}",
            row["req"]
        );
        assert_eq!(
            normalize(&got["result"]),
            normalize(&row["result"]["result"]),
            "{}",
            row["req"]
        );
    }
}

#[test]
fn extracted_public_config_vaults_sets_and_activity_rates_match_current_source() {
    let script = r#"const a=await import('./web/src/game/data/activityDrops.js'),m=await import('./web/src/game/data/liveContent.js'),v=await import('./web/src/game/data/tinhVuc.js');const samples=[];for(let lv=0;lv<=98;lv++)for(const el of [null,'kim','moc','thuy','hoa','tho']){const row={need:a.g(lv,el??undefined)};for(const act of ['vault','tinhKhu','tinhKieu','arena','war','daily']){const items=[...a._(act,lv,1,el??undefined,0)],raw=Object.entries(a.D(lv,el??undefined)[act]??{}).map(([id,n])=>[id,n/(a.c(lv)[act]??1)]),value=a.j(new Map(raw),el??undefined),floor=a.r[act]?a.n*a.o*a.r[act].min/a.r[act].kills():0;row[act]={items,m:value>0&&value<floor?floor/value:1};}samples.push([lv,el,row]);}console.log(JSON.stringify({config:m.W,samples,vaults:v.nu.filter(x=>x.dailyRuns&&!x.guild).map(x=>({id:x.id,minLevel:x.minLevel,dailyRuns:x.dailyRuns,kills:a._n(x),act:a.xn(x),since:x.since,reward:a.O(a.xn(x),a.Cn(x,0,0,'normal'))}))}));"#;
    let output = std::process::Command::new("node")
        .args(["--input-type=module", "-e", script])
        .current_dir(env!("CARGO_MANIFEST_DIR"))
        .output()
        .expect("public recall contract");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let values: Value = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(public()["festival"], values["config"]);
    assert_eq!(public()["vaults"], values["vaults"]);
    let initial = fixture();
    for sample in values["samples"].as_array().unwrap() {
        let mut ch = initial.clone();
        ch["root"] = if sample[1].is_null() {
            Value::Null
        } else {
            json!({"elements":[sample[1]]})
        };
        assert_eq!(
            *rate(&ch, num(&sample[0])),
            sample[2],
            "lv={} el={}",
            sample[0],
            sample[1]
        );
    }
}
