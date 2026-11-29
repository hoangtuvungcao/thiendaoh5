//! Remaining paid gear/box/conversion flows. Values come from the server
//! catalog; requests identify owned UIDs and never supply rolled items.
use super::{
    affixes, character_level, consume_fusion_material, forge, gear_path, insert_owned_item,
    item_at, pay_cost, set_item,
};
use crate::state::AppState;
use anyhow::{ensure, Context};
use chrono::{Datelike, Duration, Utc};
use serde_json::{json, Value};

pub(super) fn handles(msg: &str) -> bool {
    matches!(
        msg,
        "ascend"
            | "uniqueAscend"
            | "pkUpgrade"
            | "weaponSect"
            | "smithTransfer"
            | "hoaTinh"
            | "hoaTinhBuy"
            | "openBox"
            | "buyUse"
    )
}
fn object(value: &mut Value) {
    if !value.is_object() {
        *value = json!({});
    }
}
fn count(data: &Value, key: &str, max: i64) -> anyhow::Result<i64> {
    data[key]
        .as_i64()
        .filter(|n| (1..=max).contains(n))
        .context("Số lượng không hợp lệ.")
}
fn uid<'a>(data: &'a Value, key: &str) -> anyhow::Result<&'a str> {
    data[key]
        .as_str()
        .filter(|v| !v.is_empty() && v.len() <= 128)
        .context("UID vật phẩm không hợp lệ.")
}
fn owned(ch: &Value, id: &str) -> anyhow::Result<Vec<String>> {
    let n = ch["inventory"]
        .as_array()
        .into_iter()
        .flatten()
        .chain(
            ch["equipment"]
                .as_object()
                .into_iter()
                .flat_map(|v| v.values()),
        )
        .filter(|v| v["uid"] == id)
        .count();
    ensure!(n == 1, "Không sở hữu duy nhất vật phẩm này.");
    gear_path(ch, id).context("Không sở hữu vật phẩm.")
}
fn editable(ch: &Value, id: &str) -> anyhow::Result<(Vec<String>, Value)> {
    let path = owned(ch, id)?;
    let item = item_at(ch, &path).clone();
    ensure!(
        item["locked"] != true && item["shop"] != true,
        "Hãy mở khóa vật phẩm trước."
    );
    ensure!(
        ch["rfPend"]["uid"] != id,
        "Hãy hoàn tất tái tạo trang bị trước."
    );
    Ok((path, item))
}
fn quality(item: &Value) -> anyhow::Result<i64> {
    item.get("q")
        .map_or(Some(0), Value::as_i64)
        .filter(|v| (0..=5).contains(v))
        .context("Phẩm chất trang bị không hợp lệ.")
}
fn tier_for_level(state: &AppState, level: i64) -> i64 {
    state
        .items_catalog
        .values()
        .filter(|d| {
            d["kind"] == "gear"
                && d["unique"] != true
                && d["reqLevel"].as_i64().unwrap_or(0) <= level
        })
        .filter_map(|d| d["tier"].as_i64())
        .max()
        .unwrap_or(1)
        .clamp(1, 23)
}
fn keys(item: &Value) -> Vec<String> {
    item["aff"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|a| a[0].as_str().map(str::to_owned))
        .collect()
}
fn append(state: &AppState, item: &mut Value, rng: &mut impl FnMut() -> f64) -> anyhow::Result<()> {
    let row = affixes::reforge_row(
        state,
        item["id"].as_str().context("Trang bị không hợp lệ.")?,
    )?;
    let line = affixes::new_affix(&row, &keys(item), rng)?;
    if !item["aff"].is_array() {
        item["aff"] = json!([]);
    }
    item["aff"].as_array_mut().unwrap().push(line);
    Ok(())
}
fn make_gear(
    state: &AppState,
    id: &str,
    q: i64,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<Value> {
    let def = state
        .items_catalog
        .get(id)
        .context("Trang bị không tồn tại.")?;
    let mut item = json!({"id":id,"qty":1,"q":q,"plus":0,"star":0,"bound":true,"aff":[]});
    if let Some(fixed) = def["fixedAff"].as_array() {
        for line in fixed {
            let value = line[1].as_f64().context("Dòng thần khí không hợp lệ.")?
                * (0.4 + 0.6 * affixes::checked_roll(rng)?);
            item["aff"].as_array_mut().unwrap().push(json!([
                line[0],
                if value.abs() >= 1. {
                    value.round()
                } else {
                    (value * 1000.).round() / 1000.
                }
            ]));
        }
    }
    let fixed = item["aff"].as_array().unwrap().len();
    for _ in fixed..q as usize {
        append(state, &mut item, rng)?;
    }
    if q >= 4 {
        item["sock"] = json!([""]);
    }
    Ok(item)
}
pub(super) fn action(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<bool> {
    if !handles(msg) {
        return Ok(false);
    }
    let mut next = ch.clone();
    action_inner(state, &mut next, msg, data, now, rng)?;
    *ch = next;
    Ok(true)
}
fn action_inner(
    state: &AppState,
    ch: &mut Value,
    msg: &str,
    data: &Value,
    now: i64,
    rng: &mut impl FnMut() -> f64,
) -> anyhow::Result<()> {
    match msg {
        "ascend" | "uniqueAscend" => {
            let id = uid(data, "uid")?;
            let (_, mut item) = editable(ch, id)?;
            let def = state
                .items_catalog
                .get(item["id"].as_str().unwrap_or(""))
                .context("Trang bị không hợp lệ.")?;
            let row = affixes::reforge_row(state, item["id"].as_str().unwrap())?;
            if msg == "uniqueAscend" {
                ensure!(def["unique"] == true, "Chỉ thần khí mới trưởng thành.");
                let tg = item
                    .get("tg")
                    .map_or(Some(0), Value::as_i64)
                    .filter(|v| (0..5).contains(v))
                    .context("Thần khí đã trưởng thành tối đa.")?;
                let fixed = def["fixedAff"]
                    .as_array()
                    .filter(|v| !v.is_empty())
                    .context("Thần khí không có dòng cố định.")?;
                ensure!(
                    fixed.iter().enumerate().any(|(i, line)| {
                        let original = item["aff"][i][1].as_f64().unwrap_or(0.);
                        let max = line[1].as_f64().unwrap_or(0.).abs();
                        original.abs() + max * 0.03 * (tg as f64) < max - 0.0001
                    }),
                    "Dòng thần khí đã đạt giới hạn."
                );
                pay_cost(ch, 0, &[("thanKhiTinh", tg + 1)])?;
                item["tg"] = json!(tg + 1);
            } else {
                let q = quality(&item)?;
                let tier = row["tier"].as_i64().unwrap();
                ensure!(
                    def["unique"] != true
                        && def["fixedRarity"].is_null()
                        && q < 5
                        && (q < 3 || tier >= 10),
                    "Trang bị này không thể thăng phẩm."
                );
                let cost = (0.25
                    * row["income"].as_f64().context("Thiếu phí thăng phẩm.")?
                    * (q + 1) as f64)
                    .round() as i64;
                if q >= 3 {
                    pay_cost(ch, cost, &[("thangPhamThach", 1)])?;
                } else {
                    pay_cost(
                        ch,
                        cost,
                        &[
                            (
                                "taiTaoTinh",
                                (3. * (q + 1) as f64 * (1. + tier as f64 / 2.)).round() as i64,
                            ),
                            ("cuongHoaThach", 2 * (q + 1)),
                        ],
                    )?;
                }
                let chance = if q < 3 {
                    [0.85_f64, 0.6, 0.4][q as usize]
                } else {
                    let i = (q - 3) as usize;
                    [0.4_f64, 0.25][i]
                        * ([0.08_f64, 0.04][i] / [0.4, 0.25][i])
                            .powf(((tier - 12) as f64 / 11.).clamp(0., 1.))
                };
                if affixes::checked_roll(rng)? < chance {
                    append(state, &mut item, rng)?;
                    item["q"] = json!(q + 1);
                    if q + 1 >= 4 && item["sock"].as_array().is_none_or(Vec::is_empty) {
                        item["sock"] = json!([""]);
                    }
                }
            }
            item["bound"] = json!(true);
            let path = owned(ch, id)?;
            set_item(ch, &path, item);
        }
        "weaponSect" => {
            let id = uid(data, "uid")?;
            let (_, mut item) = editable(ch, id)?;
            let from = state
                .items_catalog
                .get(item["id"].as_str().unwrap_or(""))
                .context("Vũ khí không hợp lệ.")?;
            ensure!(
                from["slot"] == "weapon" && from["unique"] != true && from["sect"] != ch["sect"],
                "Không thể đổi vũ khí này sang phái hiện tại."
            );
            let target = state
                .items_catalog
                .values()
                .find(|d| {
                    d["slot"] == "weapon"
                        && d["unique"] != true
                        && d["sect"] == ch["sect"]
                        && d["tier"] == from["tier"]
                        && d["set"] == from["set"]
                })
                .context("Chưa có vũ khí tương ứng của phái.")?;
            let from_row = affixes::reforge_row(state, from["id"].as_str().unwrap())?;
            let to_row = affixes::reforge_row(state, target["id"].as_str().unwrap())?;
            let physical = |d: &Value| {
                d["base"]["patk"].as_f64().unwrap_or(0.) > d["base"]["matk"].as_f64().unwrap_or(0.)
            };
            if let Some(lines) = item["aff"].as_array_mut() {
                for line in lines {
                    let key = line[0]
                        .as_str()
                        .context("Dòng vũ khí không hợp lệ.")?
                        .to_owned();
                    let next = if physical(from) != physical(target) {
                        match key.as_str() {
                            "patk" => "matk",
                            "matk" => "patk",
                            _ => &key,
                        }
                    } else {
                        &key
                    };
                    let before = affixes::base_value(&from_row, &key)?;
                    let after = affixes::base_value(&to_row, next)?;
                    let value =
                        line[1].as_f64().context("Dòng vũ khí không hợp lệ.")? * after / before;
                    line[0] = json!(next);
                    line[1] = json!(if value.abs() >= 1. {
                        value.round()
                    } else {
                        (value * 1000.).round() / 1000.
                    });
                }
            }
            pay_cost(ch, 0, &[("hoanBinhPhu", 1)])?;
            item["id"] = target["id"].clone();
            item["bound"] = json!(true);
            let path = owned(ch, id)?;
            set_item(ch, &path, item);
        }
        "smithTransfer" => {
            forge::validate_npc(state, ch, data)?;
            let serial = match ch.get("smithSerial") {
                None | Some(Value::Null) => 0,
                Some(value) => value.as_u64().context("Số lượt luyện khí không hợp lệ.")?,
            };
            ensure!(
                serial < 9_007_199_254_740_991 && data["at"].as_u64() == Some(serial),
                "Yêu cầu luyện khí đã cũ."
            );
            let from_uid = uid(data, "from")?;
            let to_uid = uid(data, "to")?;
            ensure!(from_uid != to_uid, "Hai trang bị phải khác nhau.");
            let (from_path, from) = editable(ch, from_uid)?;
            let to_path = owned(ch, to_uid)?;
            let mut to = item_at(ch, &to_path).clone();
            // Public tongVan.js zt protects the consumed donor's lock. The
            // recipient survives unchanged except for its improved line, so
            // a locked recipient remains eligible and keeps that lock.
            ensure!(to["shop"] != true, "Trang bị nhận không hợp lệ.");
            ensure!(
                ch["rfPend"]["uid"] != to_uid,
                "Hãy hoàn tất tái tạo trang bị trước."
            );
            ensure!(
                from_path[0] == "inventory"
                    && from["sock"]
                        .as_array()
                        .is_none_or(|v| v.iter().all(|v| v == "")),
                "Phôi phải trong túi và đã tháo ngọc."
            );
            let a = state
                .items_catalog
                .get(from["id"].as_str().unwrap_or(""))
                .context("Phôi không hợp lệ.")?;
            let b = state
                .items_catalog
                .get(to["id"].as_str().unwrap_or(""))
                .context("Trang bị không hợp lệ.")?;
            ensure!(
                a["kind"] == "gear"
                    && b["kind"] == "gear"
                    && a["slot"] == b["slot"]
                    && a["sect"] == b["sect"]
                    && a["tier"].as_i64().unwrap_or(99) <= b["tier"].as_i64().unwrap_or(0)
                    && a["unique"] != true
                    && b["unique"] != true
                    && !from["id"].as_str().unwrap_or("").starts_with("macNgoc")
                    && !to["id"].as_str().unwrap_or("").starts_with("macNgoc")
                    && from.get("qty").is_none_or(|qty| qty.as_i64() == Some(1))
                    && to.get("qty").is_none_or(|qty| qty.as_i64() == Some(1)),
                "Phôi không cùng ô/phái/bậc hoặc là thần khí."
            );
            let key = data["key"].as_str().context("Dòng chuyển không hợp lệ.")?;
            let row = affixes::reforge_row(state, to["id"].as_str().unwrap())?;
            ensure!(
                affixes::keys(&row)?.iter().any(|(k, _)| k == key),
                "Dòng không hợp trang bị đích."
            );
            let line = to["aff"]
                .as_array()
                .context("Đích chưa có dòng.")?
                .iter()
                .position(|v| v[0] == key)
                .context("Đích chưa có dòng này.")?;
            ensure!(
                line >= b["fixedAff"].as_array().map_or(0, Vec::len),
                "Không chuyển dòng cố định."
            );
            let before = to["aff"][line][1]
                .as_f64()
                .context("Dòng đích không hợp lệ.")?;
            let after = from["aff"]
                .as_array()
                .and_then(|v| v.iter().find(|v| v[0] == key))
                .and_then(|v| v[1].as_f64())
                .context("Phôi không có dòng này.")?;
            let max = affixes::base_value(&row, key)?;
            ensure!(
                after.is_finite()
                    && after * max.signum() > before * max.signum()
                    && after.abs() <= max.abs() + 0.001
                    && data["before"].as_f64() == Some(before)
                    && data["after"].as_f64() == Some(after),
                "Dòng chuyển đã thay đổi hoặc không tốt hơn."
            );
            let bound = consume_fusion_material(ch, "taiTaoTinh", b["tier"].as_i64().unwrap())?;
            ch["inventory"]
                .as_array_mut()
                .unwrap()
                .retain(|v| v["uid"] != from_uid);
            to["aff"][line][1] = json!(after);
            if bound || from["bound"] == true {
                to["bound"] = json!(true);
            }
            let path = owned(ch, to_uid)?;
            set_item(ch, &path, to);
            ch["smithSerial"] = json!(serial + 1);
        }
        "pkUpgrade" => {
            let id = uid(data, "uid")?;
            let (_, mut item) = editable(ch, id)?;
            let from = state
                .items_catalog
                .get(item["id"].as_str().unwrap_or(""))
                .context("Trang bị không hợp lệ.")?;
            let set = from["set"]
                .as_str()
                .filter(|s| ["chienHon", "thuLang"].contains(s))
                .context("Chỉ nâng bậc bộ Chiến Hồn/Thủ Lăng.")?;
            let tier = tier_for_level(state, character_level(ch));
            let old = from["tier"].as_i64().unwrap_or(0);
            ensure!(tier > old, "Trang bị đã đạt bậc hiện tại.");
            let to = state
                .items_catalog
                .values()
                .find(|d| {
                    d["set"] == set
                        && d["tier"] == tier
                        && d["slot"] == from["slot"]
                        && d["sect"] == from["sect"]
                })
                .context("Không có bộ ở bậc này.")?;
            let row = affixes::reforge_row(state, to["id"].as_str().unwrap())?;
            if let Some(lines) = item["aff"].as_array_mut() {
                for line in lines {
                    *line = affixes::rolled_affix(
                        &row,
                        line[0]
                            .as_str()
                            .context("Dòng trang bị không hợp lệ.")?
                            .to_owned(),
                        rng,
                    )?;
                }
            }
            let (token, scale) = if set == "chienHon" {
                ("chienHuan", 3.)
            } else {
                ("longVanNgocBich", 9.6)
            };
            pay_cost(
                ch,
                0,
                &[(
                    token,
                    ((scale * tier as f64).round() - (scale * old as f64).round()) as i64,
                )],
            )?;
            item["id"] = to["id"].clone();
            item["bound"] = json!(true);
            let path = owned(ch, id)?;
            set_item(ch, &path, item);
        }
        "openBox" => {
            let id = uid(data, "uid")?;
            let (path, item) = editable(ch, id)?;
            ensure!(path[0] == "inventory", "Hộp phải ở trong túi.");
            let spec = &state
                .items_catalog
                .get(item["id"].as_str().unwrap_or(""))
                .context("Hộp không hợp lệ.")?["box"];
            ensure!(spec.is_object(), "Vật phẩm không phải hộp trang bị.");
            let slot = data["slot"].as_str().context("Hãy chọn ô trang bị.")?;
            let allowed = spec["slots"].as_array().map_or_else(
                || {
                    if spec["unique"] == true {
                        vec!["weapon", "robe", "belt", "boots", "pendant", "artifact"]
                    } else {
                        vec![
                            "weapon", "robe", "belt", "boots", "pendant", "artifact", "wrist",
                            "ring",
                        ]
                    }
                },
                |v| v.iter().filter_map(Value::as_str).collect(),
            );
            ensure!(allowed.contains(&slot), "Hộp không có ô trang bị này.");
            let tier = spec["tier"]
                .as_i64()
                .unwrap_or_else(|| tier_for_level(state, character_level(ch)));
            let sect = ch["sect"].as_str().unwrap_or("thaiHu");
            let mut candidates: Vec<_> = state
                .items_catalog
                .values()
                .filter(|d| {
                    d["kind"] == "gear"
                        && d["slot"] == slot
                        && (slot != "weapon" || d["sect"] == sect)
                        && if spec["unique"] == true {
                            d["unique"] == true && d["tier"].as_i64().unwrap_or(99) <= tier
                        } else {
                            d["unique"] != true
                                && d["tier"] == tier
                                && if let Some(set) = spec["set"].as_str() {
                                    d["set"] == set
                                } else if spec["set"] == true {
                                    d["set"].is_string() && d["fixedRarity"].is_null()
                                } else {
                                    d["set"].is_null()
                                }
                        }
                })
                .collect();
            candidates.sort_by(|a, b| {
                b["tier"]
                    .as_i64()
                    .cmp(&a["tier"].as_i64())
                    .then_with(|| a["id"].as_str().cmp(&b["id"].as_str()))
            });
            let def = candidates
                .first()
                .context("Không có trang bị phù hợp trong hộp.")?;
            let made = make_gear(
                state,
                def["id"].as_str().unwrap(),
                spec["q"].as_i64().unwrap_or(4).clamp(0, 5),
                rng,
            )?;
            let pos = path[1].parse::<usize>()?;
            let qty = item["qty"].as_i64().unwrap_or(1);
            ensure!(qty > 0, "Hộp không hợp lệ.");
            if qty == 1 {
                ch["inventory"].as_array_mut().unwrap().remove(pos);
            } else {
                ch["inventory"][pos]["qty"] = json!(qty - 1);
            }
            insert_owned_item(state, ch, made).map_err(anyhow::Error::msg)?;
        }
        "hoaTinh" | "hoaTinhBuy" => {
            forge::validate_npc(state, ch, data)?;
            let date = chrono::DateTime::from_timestamp_millis(now)
                .context("Thời gian không hợp lệ.")?
                + Duration::hours(7);
            let week = (date.date_naive()
                - Duration::days(date.weekday().num_days_from_monday() as i64))
            .to_string();
            object(&mut ch["hoaTinh"]);
            if ch["hoaTinh"]["wk"] != week {
                let frac = ch["hoaTinh"]["frac"].as_i64().unwrap_or(0).clamp(0, 99);
                ch["hoaTinh"] = json!({"wk":week,"n":{},"frac":frac});
            }
            object(&mut ch["hoaTinh"]["n"]);
            if msg == "hoaTinh" {
                let id = data["id"]
                    .as_str()
                    .context("Nguyên liệu Hóa Tinh không hợp lệ.")?;
                let rate = match id {
                    "taiTaoTinh" | "duongThuDan" | "tangBaoDo" => 20,
                    "cuongHoaThach" => 11,
                    "thuCuPhien" => 30,
                    _ => anyhow::bail!("Nguyên liệu không thể Hóa Tinh."),
                };
                let qty = count(data, "qty", 99_999)?;
                let total = qty * rate + ch["hoaTinh"]["frac"].as_i64().unwrap_or(0);
                consume_fusion_material(ch, id, qty)?;
                ch["hoaTinh"]["frac"] = json!(total % 100);
                if total / 100 > 0 {
                    insert_owned_item(
                        state,
                        ch,
                        json!({"id":"hoaTinhPhan","qty":total/100,"bound":true}),
                    )
                    .map_err(anyhow::Error::msg)?;
                }
            } else {
                let i = data["i"]
                    .as_u64()
                    .filter(|v| *v < 5)
                    .context("Vật phẩm Hóa Tinh không hợp lệ.")? as usize;
                let key = i.to_string();
                let bought = ch["hoaTinh"]["n"][&key].as_i64().unwrap_or(0).max(0);
                ensure!(i == 4 || bought < 3, "Đã đổi đủ hạn tuần.");
                let fee = ([12., 15., 18., 18., 10.][i]
                    * if i == 4 {
                        1.5_f64.powf(bought as f64)
                    } else {
                        1.
                    })
                .ceil();
                ensure!(
                    fee.is_finite() && fee <= 9_007_199_254_740_991.,
                    "Phí đổi quá lớn."
                );
                pay_cost(ch, 0, &[("hoaTinhPhan", fee as i64)])?;
                if i == 4 {
                    object(&mut ch["wallet"]);
                    ch["wallet"]["khoa"] =
                        json!(ch["wallet"]["khoa"].as_i64().unwrap_or(0).saturating_add(5));
                } else {
                    insert_owned_item(state,ch,json!({"id":(["tuLinhDan","chieuTaiDan","lietHoaDan","hoThanDan"][i]),"qty":1,"bound":true})).map_err(anyhow::Error::msg)?;
                }
                ch["hoaTinh"]["n"][&key] = json!(bought + 1);
            }
        }
        "buyUse" => {
            ensure!(data["k"] == "jade", "Loại lượt mua không hợp lệ.");
            let day = (chrono::DateTime::from_timestamp_millis(now).unwrap_or_else(Utc::now)
                + Duration::hours(7))
            .format("%Y-%m-%d")
            .to_string();
            if ch["uses"]["day"] != day {
                ch["uses"] = json!({"day":day,"n":{}});
            }
            let n = ch["uses"]["n"]["jade"].as_i64().unwrap_or(0).max(0);
            ensure!(n < 2, "Chỉ mua thêm hai lượt Mặc Ngọc mỗi ngày.");
            let currency = if n == 0 { "khoa" } else { "ngoc" };
            let fee = 10 * (n + 1);
            ensure!(
                ch["wallet"][currency].as_i64().unwrap_or(0) >= fee,
                "Không đủ Tiên Ngọc."
            );
            ch["wallet"][currency] = json!(ch["wallet"][currency].as_i64().unwrap() - fee);
            ch["uses"]["n"]["jade"] = json!(n + 1);
        }
        _ => unreachable!(),
    }
    Ok(())
}
