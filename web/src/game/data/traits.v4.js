// Thiên Kiếp Lục — src/game/data/traits.v4.js
import { $o as e, $p as t, Cs as n, Ep as r, Eu as i, Gu as a, Hf as o, Hp as s, Ja as c, Ju as l, Na as u, Qf as ee, Qo as te, Qt as d, Rf as ne, Sp as re, Us as f, Ya as ie, af as ae, ar as oe, bp as se, co as ce, ds as le, dt as ue, fc as de, fo as fe, fp as pe, fr as me, fs as he, ir as ge, ka as _e, m as ve, mp as ye, no as be, pn as xe, ps as Se, qp as Ce, r as we, rf as Te, t as p, un as m, vs as Ee, xa as De, xf as Oe, zl as ke, zo as Ae } from "./maps.v3.js";
import { So as je, eo as Me, et as Ne, go as Pe, kn as Fe, oa as Ie, tt as h, wo as Le } from "./tongVan.v3.js";
import { M as Re } from "./contentRef.v3.js";
import { Cc as ze, In as g, Is as Be, Vn as _, Yr as Ve, Zl as v, Zs as He, _l as Ue, bn as We, kl as Ge, ln as Ke, nt as qe, r as Je, rc as Ye, zn as Xe } from "../core/preloadHelper.v2.js";
import { C as Ze, M as Qe, Nt as $e, On as et, Y as tt, m as nt, or as rt, ra as it, sa as at, sr as ot, w as st } from "./activityDrops.v3.js";
import { I as y, Ut as ct, Vt as lt, fn as ut, nn as dt } from "./liveops.v3.js";
import { o as b } from "../ui/builders.v2.js";
var x = { vulgar: `địt*.dit.dit me*.dit con*.dit cu.đit*.djt*.đjt*.loz.dkm.đkm.cặk.đụ.đéo.deo me.lồn.buồi.cặc.đm.đmm.dmm.đcm.dcm.vcl.vkl.vcc.clm.cmm.đĩ.óc chó.oc cho.mẹ mày.thằng chó.chó chết.đù má.đậu má.mả mẹ.*fu~ck*.fck.fuk.fuking.fvck*.phuck*.fack.motherfuck*.sh~it*.*bi~tch*.biatch*.cu~nt*.dick.dicks.dickhead.pu~ssy.pussies.ass~hole*.bas~tard*.whore*.slut*.*nig~ger*.*nig~ga*.*fag~got*.fag.fags.retard*.wanker*.bullshit.anjir.anjg.bangsat.*kontol*.kntl.me~mek.*ngentot*.entot.goblok.tolol.bajingan.jan~cok.jan~cuk.pepek.perek.lonte.kam~pret.babi lu.操你.肏.屄.傻逼.傻屄.煞笔.沙比.他妈的.他媽的.他吗的.草泥马.草泥馬.草你妈.草你媽.操尼玛.婊子.鸡巴.雞巴.狗日.幹你娘.干你娘.靠北.機掰.王八蛋.贱人.賤人.cnm.nmsl.tmd.死ね.クソ野郎.糞野郎.くそやろう.ちんこ.まんこ.きちがい.ファック.ビッチ.カス野郎.씨발.씨이발.씨팔.ㅅㅂ.ㅆㅂ.병신.ㅂㅅ.좆.개새끼.개색끼.개새기.개색기.존나.ㅈㄴ.썅.닥쳐.지랄.미친놈.미친년.미친 놈.미친 년.ควย.คอวอยอ.เหี้ย.สัส.เย็ด.ไอ้สัตว์.ไอ้ส้นตีน.ระยำ.ชิบหาย.แม่ง.อีดอก.ไอ้เวร.กะหรี่.khựa.chệt.chink*.jap.japs.ching chong.zipperhead*.slant eye*.towelhead*.raghead*.sandnigger*.spic.spics.kike*.wetback*.paki.dog eater*.yellow monkey*.cokin.cina babi.dasar cina.monyet papua.小日本.日本鬼子.高丽棒子.韩国棒子.高麗棒子.韓國棒子.越南猴.黑鬼.支那.倭奴.东亚病夫.東亞病夫.台巴子.チャンコロ.シナ人.チョン公.バカチョン.ジャップ.クロンボ.짱깨.짱개.쪽바리.쪽발이.왜놈.깜둥이.똥남아.섬숭이.조센징.ไอ้ยุ่น.ไอ้เจ๊ก.ไอ้ญวน.ไอ้ลาว.ไอ้เขมร.ไอ้มืด.ไอ้แขก.ไอ้พม่า.เจ๊กตาตี่`.split(`.`), politic: `phản động.phan dong.việt tân.viet tan.đảng cộng sản.dang cong san.đả đảo.biểu tình.bieu tinh.cờ vàng.đa đảng.chống đảng.chống phá nhà nước.bò đỏ.tàu cộng.communist party.ccp.tiananmen.free tibet.free taiwan.taiwan independence.hong kong independence.*hitler*.nazi.nazis.heil.isis.jihad*.pki.khilafah.papua merdeka.komunis.六四事件.八九六四.天安门.天安門.法轮功.法輪功.台独.台獨.藏独.藏獨.疆独.疆獨.港独.港獨.习近平.習近平.习大大.習大大.共产党.共產黨.毛泽东.毛澤東.打倒共.反共.天皇制.ネトウヨ.パヨク.在日特権.靖国参拝.빨갱이.일베.김정은.북괴.종북.ล้มเจ้า.ล้มสถาบัน.ปฏิรูปสถาบัน.สามกีบ.สลิ่ม`.split(`.`) }, ft = [`moby dick`, `chink in the armor`, `chink in his armor`, `chink in her armor`, `chink in their armor`, `chink in my armor`, `chink in your armor`, `chink in the armour`, `retardant`, `retardation`, `shiitake`, `shitara`, `snigger`, `niggard`, `hạt óc chó`, `quả óc chó`, `hat oc cho`, `qua oc cho`, `chó chết đuối`, `平台独`, `平臺獨`, `宝藏独`, `寶藏獨`, `舞台独`, `舞台獨`, `港独家`, `港獨家`, `藏独特`, `藏獨特`, `疆独特`, `疆獨特`, ...[`一`, `这`, `這`, `那`, `每`, `哪`].flatMap((e2) => [`么`, `麼`, `边`, `邊`, `天`, `些`, `里`, `裡`].map((t2) => `${e2}支那${t2}`)), ...[`体`, `體`, `做`, `早`].flatMap((e2) => [`呢`, `们`, `們`, `也`, `会`, `會`, `要`, `去`, `看`, `在`, `是`, `说`, `說`, `就`, `还`, `還`, `不`, `有`, `想`, `先`, `可`, `跟`, `和`, `吗`, `嗎`].map((t2) => `${e2}操你${t2}`)), `违反共`, `違反共`, `打倒共同`, `靠北边`, `靠北邊`, `靠北的位置`, `靠北的方向`, `靠北方`, `死ねない`, `死ねなかった`, `แกงกะหรี่`, `กะหรี่ปั๊บ`, `ผงกะหรี่`, `ข้าวกะหรี่`, `กะหรี่ไก่`, `แม่งาน`, `แม่งาม`, `แม่งู`, `ขนมสลิ่ม`, `ล้มเจ้าป่า`, `สัสดี`, `매일베`], S = `hoaTinhPhan`, pt = { taiTaoTinh: 20, cuongHoaThach: 11, duongThuDan: 20, thuCuPhien: 30, tangBaoDo: 20 }, mt = 99999, ht = [{ give: { items: [{ id: `tuLinhDan`, qty: 1 }] }, cost: 12, week: 3 }, { give: { items: [{ id: `chieuTaiDan`, qty: 1 }] }, cost: 15, week: 3 }, { give: { items: [{ id: `lietHoaDan`, qty: 1 }] }, cost: 18, week: 3 }, { give: { items: [{ id: `hoThanDan`, qty: 1 }] }, cost: 18, week: 3 }, { give: { khoa: 5 }, cost: 10, grow: 1.5 }];
function gt(e2, t2, n2 = 0) {
  let r2 = pt[e2];
  if (!r2 || !Number.isInteger(t2) || t2 < 1 || t2 > 99999) return null;
  let i2 = t2 * r2 + n2;
  return { phan: Math.floor(i2 / 100), frac: i2 % 100 };
}
var _t = (e2, t2, n2) => e2.hoaTinh?.wk === ut(n2) ? e2.hoaTinh.n[t2] ?? 0 : 0;
function vt(e2, t2, n2) {
  let r2 = ht[t2];
  if (!r2) return null;
  let i2 = _t(e2, t2, n2);
  return r2.week !== void 0 && i2 >= r2.week ? null : Math.ceil(r2.cost * (r2.grow ?? 1) ** i2);
}
function yt(e2, t2, n2) {
  let r2 = ut(n2);
  e2.hoaTinh?.wk !== r2 && (e2.hoaTinh = { wk: r2, n: {}, frac: e2.hoaTinh?.frac ?? 0 }), e2.hoaTinh.n[t2] = (e2.hoaTinh.n[t2] ?? 0) + 1;
}
var bt = [50, 60, 70, 90], xt = (e2) => 2 * bt.filter((t2) => e2 >= t2).length, St = { single: [{ name: `Trọng Thức`, rule: { when: `all`, power: 1.22, cd: 1.3 } }, { name: `Tật Thức`, rule: { when: `all`, power: 0.8, cd: 0.8 } }], aoe: [{ name: `Tụ Thức`, rule: { when: `all`, area: 0.75, power: 1.05 } }, { name: `Tán Thức`, rule: { when: `all`, area: 1.35, power: 0.85 } }], summon: [{ name: `Trường Thức`, rule: { when: `all`, summonDur: 1.3, power: 0.77 } }, { name: `Cương Thức`, rule: { when: `all`, power: 1.12, summonDur: 0.8 } }], ult: [{ name: `Bạo Thức`, rule: { when: `all`, power: 1.2, cd: 1.25 } }, { name: `Tốc Thức`, rule: { when: `all`, power: 0.8, cd: 0.8 } }] };
function Ct(e2) {
  let t2 = at(e2);
  return t2.has(`ult`) ? `ult` : t2.has(`summon`) ? `summon` : t2.has(`aoe`) ? `aoe` : `single`;
}
var wt = (e2) => e2.type !== `passive` && !e2.basic && (!!e2.power || !!e2.zone || !!e2.summon || !!e2.raise || !!e2.meteors);
function Tt(e2, t2) {
  return t2 === void 0 || !wt(e2) ? e2 : it(e2, [St[Ct(e2)][t2].rule]);
}
var Et = `tangBaoDo`, Dt = 2.5, Ot = 8, kt = (e2, t2) => e2.treasure?.day === _e(t2) ? e2.treasure.n : 0, At = (e2, t2) => e2.treasure?.day === _e(t2) ? e2.treasure.ccn ?? 0 : 0, jt = (e2, t2) => {
  let n2 = At(e2, t2);
  return { day: _e(t2), n: kt(e2, t2), ...n2 ? { ccn: n2 } : {} };
};
function Mt(e2) {
  let t2 = ot(e2).map((e3) => e3.level);
  return t2.length ? [Math.min(...t2), Math.max(...t2)] : null;
}
function Nt(e2, t2 = false) {
  let n2 = Object.values(p).filter((e3) => rt(e3) && (!t2 || !e3.peace)).map((e3) => ({ d: e3, lv: Mt(e3) })), r2 = n2.filter((t3) => t3.lv[0] <= e2 && t3.lv[1] >= e2 - Ot).map((e3) => e3.d);
  return r2.length ? r2 : [(n2.filter((t3) => t3.lv[0] <= e2).sort((e3, t3) => t3.lv[0] - e3.lv[0])[0] ?? n2.sort((e3, t3) => e3.lv[0] - t3.lv[0])[0]).d];
}
function Pt(e2, t2) {
  let n2 = new Set(ot(e2).map((e3) => e3.id)), r2 = e2.spawns.filter((e3) => n2.has(e3.monster)), i2 = Ve(e2.id);
  for (let e3 = 0; e3 < 40; e3++) {
    let e4 = r2[Math.floor(t2() * r2.length)], n3 = Math.floor(e4.x + t2() * e4.w) + 0.5, a2 = Math.floor(e4.y + t2() * e4.h) + 0.5;
    if (!ue(i2, n3, a2)) return { x: n3, y: a2 };
  }
  return { x: e2.spawn[0], y: e2.spawn[1] };
}
var C = [{ k: `mats`, w: 40 }, { k: `guard`, w: 25 }, { k: `rare`, w: 20 }, { k: `jackpot`, w: 15 }], Ft = (e2) => 1 + +(e2() < 0.5), It = 0.3, Lt = `tangBaoDoCC`;
function Rt(e2) {
  let t2 = e2() * C.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 of C) if ((t2 -= e3.w) < 0) return e3.k;
  return `mats`;
}
var zt = (e2) => [], Bt = { mats: 400, jackpot: 2e3, cc: 2e3 }, Vt = [`thuNoan`, `gem_kim_2`, `gem_moc_2`, `gem_thuy_2`, `gem_hoa_2`, `gem_tho_2`], w = { 2: 3, 3: 5, 4: 8 }, T = { khoa: 80 }, Ht = { khoa: 80, items: [{ id: `hopThienKhi`, qty: 1 }] }, E = { khoa: 100 }, Ut = { khoa: 100, items: [{ id: `hopBoTrang`, qty: 1 }] }, Wt = { khoa: 600, items: [{ id: `hopTienKhi`, qty: 2 }] }, Gt = w[2], D = w[3], Kt = w[4], O = { vip: Gt }, qt = [{ id: `knHoTien`, on: `kill`, mon: [`hoMi`], need: 400, p: 5e-3, pity: 300, ...O, reward: Ht }, { id: `knKimThan`, on: `kill`, rare: true, need: 5, p: 0.2, pity: 8, ...O, reward: T }, { id: `knBaiTrung`, on: `sparLose`, distinct: true, need: 10, p: 0.1, pity: 20, ...O, reward: T }, { id: `knBatTu`, on: `death`, need: 50, p: 0.05, pity: 40, ...O, reward: T }, { id: `knLinhDien`, on: `act`, key: `giaVien`, need: 60, p: 0.03, pity: 60, ...O, reward: T }, { id: `knTinhKhu`, on: `kill`, map: `tinhKhu`, need: 600, p: 5e-3, pity: 300, ...O, reward: T }, { id: `knThanhPhong`, on: `meditate`, map: `thienMon`, hours: [0, 2], need: 3, p: 0.15, pity: 20, vip: D, reward: E }, { id: `knTamBao`, on: `act`, key: `treasure`, need: 30, p: 0.03, pity: 60, vip: D, reward: E }, { id: `knDanDao`, on: `act`, key: `craft`, need: 30, p: 0.05, pity: 40, vip: D, reward: E }, { id: `knThienChuy`, on: `act`, key: `enhance`, need: 300, p: 0.01, pity: 200, vip: D, reward: Ut }, { id: `knThuTrieu`, on: `act`, key: `tide`, need: 10, p: 0.1, pity: 20, vip: D, reward: E }, { id: `knTrichTinh`, on: `act`, key: `tower`, need: 50, p: 0.05, pity: 40, vip: D, reward: E }, { id: `knHuyetNguyet`, on: `kill`, map: `coThanh`, hours: [22, 1], need: 500, p: 4e-3, pity: 300, vip: D, reward: Ut }, { id: `knPhaVan`, on: `kill`, map: `nvTuVan`, need: 800, p: 4e-3, pity: 400, vip: D, reward: E }, { id: `knNhatKiem`, on: `last`, need: 1, p: 0.5, pity: 3, vip: Kt, reward: Wt }, { id: `knHacMinh`, on: `kill`, mon: [`thienHac`], need: 3e3, p: 2e-3, pity: 1500, vip: Kt, reward: Wt }], Jt = Object.fromEntries(qt.map((e2) => [e2.id, e2])), Yt = d(1, 1), Xt = 0.1, Zt = [12, 24, 48], Qt = [`ngoc`, `td`, `ltt`], $t = { td: _ }, en = (e2, t2) => $t[t2] !== e2, tn = (e2) => e2.reduce((e3, t2) => e3 + (t2.id === `thienDaoTinh` && !t2.bound ? t2.qty : 0), 0), nn = 1e6, rn = 9999, an = 1e8, on = (e2) => e2 === `td` ? rn : e2 === `ltt` ? an : nn, k = (e2) => Math.max(1, Math.round(e2 / g[_])), sn = [0.3, 1];
function A(e2) {
  let t2 = 300;
  for (let n2 = 3; n2 < e2; n2++) {
    let e3 = He(s(`hamTran`, n2), 0);
    t2 = t2 * e3.need + e3.cat * (lt(`hongMongTinh`) ?? 0);
  }
  return t2;
}
function cn(e2, t2) {
  let n2 = f[e2]?.gem;
  if (!n2 || !Ye(e2)) return;
  let r2 = A(n2.grade), i2 = Math.ceil(r2 * sn[0]);
  return t2 === `ltt` ? void 0 : t2 === `td` ? [k(i2), k(r2)] : [i2, r2];
}
var ln = (e2, t2) => Math.max(1, Math.round(e2 * 100 / be(t2))), un = (e2, t2) => Math.max(1, Math.round(e2 * be(t2) / 100));
function dn(e2, t2) {
  let n2 = f[e2.id], r2 = e2.q ?? 0;
  if (!n2) return { ngoc: 1, src: `shop` };
  let i2 = Math.max(1, Math.floor(n2.price * (n2.kind === `gear` ? (1 + r2) * (1 + 0.15 * (e2.plus ?? 0)) : 1))), a2 = n2.kind === `gear` ? n2.set ? `hopBoTrang` : r2 >= 5 ? `hopTienKhi` : r2 === 4 ? `hopThienKhi` : void 0 : void 0, o2 = a2 && u[a2];
  if (o2) return { ngoc: o2, src: `box` };
  if (ze[n2.id]) return { ngoc: ze[n2.id], src: `box` };
  if (g[n2.id]) return { ngoc: g[n2.id], src: `ref` };
  if (n2.gem && Ye(n2.id)) return { ngoc: A(n2.gem.grade), src: `ref` };
  let s2 = n2.kind === `gear` ? void 0 : lt(n2.id);
  return s2 ? { ngoc: Math.max(1, Math.round(s2)), src: `tbc` } : { ngoc: ln(i2, t2), src: `shop` };
}
var fn = 0.5, j = (e2) => e2 && e2.n >= 3 ? Math.ceil(e2.unit * fn) : 0, pn = (e2, t2) => (t2 === `td` ? Math.ceil : Math.floor)(e2 * Xt), mn = (e2, t2) => e2 - pn(e2, t2);
function hn(e2, t2, n2) {
  let r2 = j(n2(M(e2)));
  return t2 === `ltt` ? j(n2(M(e2, `ltt`))) : t2 === `td` ? Math.max(j(n2(M(e2, `td`))), r2 ? k(r2) : 0) : r2;
}
var gn = 2592e6, _n = 31536e6, vn = [`new`, `price`, `priceDesc`], M = (e2, t2) => `${e2.id}|${e2.q ?? 0}${t2 === `td` || t2 === `ltt` ? `|${t2}` : ``}`, yn = 6048e5;
function bn(e2) {
  let t2 = [...e2].sort((e3, t3) => e3 - t3), n2 = t2.length >> 1;
  return t2.length % 2 ? t2[n2] : Math.round((t2[n2 - 1] + t2[n2]) / 2);
}
var N = (e2) => e2.replace(/[\u0000-\u001f\u007f]/g, ``).normalize(`NFD`).replace(/\p{M}/gu, ``).replace(/đ/g, `d`).replace(/Đ/g, `d`).toLowerCase().trim(), xn = 3500;
function Sn(e2, t2, n2 = () => true) {
  let r2 = N(e2), i2 = [], a2 = 0;
  for (let e3 in f) if (Be(e3) && n2(e3) && N(t2(e3)).includes(r2)) {
    if (i2.length >= 500 || (a2 += e3.length + 2) > 3500) break;
    i2.push(e3);
  }
  return i2;
}
var Cn = (e2, t2) => !e2 || e2 === t2, P = d(2, 1) - 1, F = d(2, 1), wn = 864e5, Tn = 0.1, En = [{ level: d(2, 1), pupil: { khoa: 30, items: [{ id: `tuLinhDan`, qty: 2 }, { id: `cuongHoaThach`, qty: 30 }] }, master: { khoa: 20, items: [{ id: `cuongHoaThach`, qty: 20 }, { id: `suDuc`, qty: 20 }] } }, { level: d(2, 5), pupil: { khoa: 40, items: [{ id: `taiTaoTinh`, qty: 30 }] }, master: { khoa: 30, items: [{ id: `taiTaoTinh`, qty: 20 }, { id: `suDuc`, qty: 30 }] } }, { level: d(3, 1), graduate: true, pupil: { khoa: 60, items: [{ id: `tuLinhDan`, qty: 3 }, { id: `cuongHoaThach`, qty: 50 }] }, master: { khoa: 60, items: [{ id: `chieuTaiDan`, qty: 2 }, { id: `suDuc`, qty: 60 }] } }], Dn = (e2) => xe(m(e2.level));
function On(e2) {
  if (e2.pairBusy) return { k: `msg.mentor.pairBusy` };
  if (e2.pupilLevel < 10 || e2.pupilLevel > P) return { k: `msg.mentor.pupilRange`, p: { from: b(m(10)), to: b(m(P)) } };
  if (e2.masterLevel < F) return { k: `msg.mentor.masterMin`, p: { realm: b(m(F)) } };
  if (e2.masterLevel - e2.pupilLevel < 9) return { k: `msg.mentor.gap`, p: { n: 1 } };
  if (e2.pupilHasMaster) return { k: `msg.mentor.hasMaster`, p: { name: e2.pupilName } };
  if (e2.masterHasMaster) return { k: `msg.mentor.stillLearning`, p: { name: e2.masterName } };
  if (e2.pupils >= 3) return { k: `msg.mentor.full`, p: { name: e2.masterName, n: 3 } };
  for (let [t2, n2] of [[e2.masterCd, e2.masterName], [e2.pupilCd, e2.pupilName]]) if (t2 && t2 > e2.now) return { k: `msg.mentor.cooldown`, p: { name: n2, h: Math.ceil((t2 - e2.now) / 36e5) } };
  return null;
}
var kn = `suDuc`, An = [`loot`, `party`, `boss`, `event`, `social`], jn = { "msg.first.announce": 3, "msg.legend.announce": 3, "msg.ml.tien": 3, "msg.race.settled": 3, "msg.kd.fxSkinAnnounce": 3, "msg.cultivation.breakthroughCongrats": 2, "msg.pet.aptAnnounce": 2, "msg.pet.starAnnounce": 2, "msg.pet.evoAnnounce": 2, "msg.loot.announceRare": 2, "msg.treasure.jackpot": 2, "msg.ml.red": 2, "msg.partner.wedJade": 2, "msg.war.weekChamp": 2, "msg.forge.ascendAnnounce": 2, "msg.bu.open": 3, "msg.seal.open": 2 }, Mn = (e2, t2) => !t2 || e2 >= 10 ? 3 : 2;
function Nn(e2, t2) {
  let n2 = p[e2]?.spawns.find((e3) => e3.monster === t2);
  return n2 ? { map: e2, x: Math.round(n2.x + n2.w / 2), y: Math.round(n2.y + n2.h / 2) } : null;
}
var Pn = (e2) => `${p[e2.map]?.name ?? e2.map} (${e2.x}, ${e2.y})`, Fn = [`game_session_start`, `game_engagement`, `screen_view`, `loading_start`, `loading_complete`, `perf_fps_low`, `network_disconnect`, `client_error`, `role_create_step`, `tutorial_step`, `tutorial_complete`, `auto_combat_toggle`, `leaderboard_view`, `shop_view`, `iap_click`, `payment_step`, `popup_action`, `race_open`, `race_action`, `map_load`], In = `account_bind.role_create_success.level_up.quest_accept.quest_complete.combat_start.boss_retry.breakthrough_attempt.afk_reward_claim.upgrade_feature.daily_milestone_claim.activity_join.activity_finish.build_change.talent_change.guild_join.guild_checkin.guild_donate.pvp_match_start.pvp_match_end.leaderboard_rank_change.open_world_pk.revenge_trigger.currency_change.shop_buy.gacha_draw.market_trade.payment_result.pack_claim.live_event_action.welfare_claim.giftcode_redeem.player_death.player_revive.vip_level_up.map_enter.feature_unlock.party_change.relation_change.guild_leave.item_change`.split(`.`), Ln = (e2) => +!!e2, Rn = (e2) => e2.open && !fe(e2.id) ? e2.open.from > 1 ? `pv` : `kt` : e2.cycle ? `cycle` : e2.weekly ? `week` : `cal`, I = (e2) => e2.count === `spend` || e2.count === `festSpend` || e2.count === `evChest`;
function zn(e2, t2, n2, r2) {
  return !t2 || e2.weekly && t2.r !== y(e2, r2).from ? 0 : Math.max(0, Math.floor((t2.n ?? 0) - (n2?.[ct(e2.id, t2.r ?? 0)] ?? 0)));
}
var Bn = (e2, t2) => (e2.rank?.top ?? []).map((e3) => t2[e3.upTo - 1] ?? null), Vn = (e2, t2) => t2 ? (e2.rank?.top ?? []).findIndex((e3) => t2 <= e3.upTo) : -1, Hn = (e2) => {
  if (e2 < 100) return e2;
  let t2 = 10 ** (Math.floor(Math.log10(e2)) - 1);
  return Math.floor(e2 / t2) * t2;
};
function Un(e2, t2, n2, r2, i2 = I(e2)) {
  let a2 = e2.rank?.top ?? [], o2 = e2.rank?.min ?? 0, s2 = Vn(e2, n2), c2 = s2 < 0 ? a2.length - 1 : s2 - 1;
  if (c2 < 0 || !a2[c2]) return;
  let l2 = a2[c2].upTo, u2 = t2[c2];
  if (i2 && l2 <= 3) return;
  let ee2 = Math.max(1, Math.max(o2 - r2, u2 == null ? 0 : u2 - r2 + 1));
  return [l2, i2 ? Hn(ee2) : ee2];
}
function Wn(e2, t2, n2, r2, i2) {
  let a2 = t2.findIndex((e3) => e3.aid === n2), o2 = a2 >= 0 ? a2 + 1 : i2, s2 = a2 >= 0 ? t2[a2].value : r2, c2 = Un(e2, Bn(e2, t2.map((e3) => e3.value)), o2, s2), l2 = o2 === 1 && t2[1] && !I(e2) ? s2 - t2[1].value : void 0;
  return { ev: e2.id, ...o2 ? { pos: o2 } : {}, v: s2, ...c2 ? { nx: c2 } : {}, ...l2 === void 0 ? {} : { lead: l2 } };
}
var Gn = (e2) => !!e2?.nx && e2.nx[1] <= 0.2 * (e2.v + e2.nx[1]);
function Kn(e2, t2, n2) {
  let r2 = e2.filter((e3) => y(e3, n2).live), i2 = (e3) => t2[e3.id], a2 = r2.filter((e3) => Gn(i2(e3)) && (!I(e3) || !!i2(e3)?.pos)), o2 = (e3) => i2(e3).nx[1] / (i2(e3).v + i2(e3).nx[1]), s2 = a2.filter((e3) => y(e3, n2).to - n2 <= 72e5).sort((e3, t3) => y(e3, n2).to - y(t3, n2).to);
  if (s2[0]) return s2[0].id;
  let c2 = [...a2].sort((e3, t3) => o2(e3) - o2(t3));
  if (c2[0]) return c2[0].id;
  let l2 = r2.filter((e3) => e3.count && !I(e3)), u2 = l2.find((e3) => i2(e3)?.pos);
  return u2 ? u2.id : l2.filter((e3) => (i2(e3)?.v ?? 0) > 0).sort((e3, t3) => i2(t3).v / (t3.rank?.min || 1) - i2(e3).v / (e3.rank?.min || 1))[0]?.id ?? e2[0]?.id;
}
var qn = /[\u0000-\u0008\u000e-\u001f\u007f­͏ᅟᅠ᠎​-‏‪-‮⁠-⁤⁦-⁩ㅤ﻿ﾠ]/g, Jn = /\P{M}[\p{M}ﾞﾟ]*|[\p{M}ﾞﾟ]+/gu, Yn = /[̀-ͯ᪰-᫿᷀-᷿⃐-⃿︠-︯]/g, Xn = /[̀-̛̣̃̆̉]/, Zn = { а: `a`, в: `b`, е: `e`, о: `o`, р: `p`, с: `c`, у: `y`, х: `x`, к: `k`, м: `m`, н: `h`, т: `t`, і: `i`, ј: `j`, ѕ: `s`, "ԁ": `d`, һ: `h`, ɡ: `g`, α: `a`, β: `b`, ε: `e`, η: `n`, ι: `i`, κ: `k`, μ: `u`, ν: `v`, ο: `o`, ρ: `p`, τ: `t`, υ: `u`, χ: `x`, ω: `w`, ς: `s`, ƒ: `f`, ſ: `s`, ı: `i`, ł: `l`, ø: `o`, ð: `d`, ɑ: `a`, ß: `ss`, "ᴀ": `a`, ʙ: `b`, "ᴄ": `c`, "ᴅ": `d`, "ᴇ": `e`, "ꜰ": `f`, ɢ: `g`, ʜ: `h`, ɪ: `i`, "ᴊ": `j`, "ᴋ": `k`, ʟ: `l`, "ᴍ": `m`, ɴ: `n`, "ᴏ": `o`, "ᴘ": `p`, ʀ: `r`, "ꜱ": `s`, "ᴛ": `t`, "ᴜ": `u`, "ᴠ": `v`, "ᴡ": `w`, ʏ: `y`, "ᴢ": `z` }, Qn = { 0: `o`, 1: `i`, 3: `e`, 4: `a`, 5: `s`, "@": `a`, $: `s` }, $n = /(^|[^\p{L}\p{N}\p{M}])((?:\p{L}[^\p{L}\p{N}\p{M}]+)+\p{L})(?![\p{L}\p{N}\p{M}])/gu, er = /[^\p{L}\p{N}\p{M}]/u, L = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}ー゙゚]/u, R = /\p{Script=Hangul}/u, z = /[가-힣]/, tr = `[^\\p{L}\\p{N}\\p{M}]?`, nr = `(?![\\p{L}\\p{N}])`, B = (e2) => e2.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`), V = /* @__PURE__ */ new Map();
function rr(e2) {
  let t2 = V.get(e2);
  if (t2 !== void 0) return t2;
  t2 = ``;
  let n2 = e2.replace(qn, ``).normalize(`NFKC`).toLowerCase().normalize(`NFD`).replace(/(\P{M}?)(\p{M}+)/gu, (e3, t3, n3) => t3 + n3.replace(Yn, (e4) => /[aeiouy]/.test(t3) && Xn.test(e4) ? e4 : ``));
  for (let e3 of n2.normalize(`NFC`)) {
    let n3 = e3.codePointAt(0);
    t2 += n3 >= 12353 && n3 <= 12438 ? String.fromCodePoint(n3 + 96) : Zn[e3] ?? e3;
  }
  return e2.length <= 8 && (V.size > 2e4 && V.clear(), V.set(e2, t2)), t2;
}
function H(e2, t2) {
  let n2 = { s: ``, a: [], b: [] };
  for (let r2 = 0; r2 < e2.s.length; ) {
    let i2 = String.fromCodePoint(e2.s.codePointAt(r2)), a2 = t2(i2, r2);
    if (a2 && (!/^\s$/.test(a2) || n2.s && !n2.s.endsWith(` `))) {
      let t3 = /^\s$/.test(a2) ? ` ` : a2;
      n2.s += t3;
      for (let a3 = 0; a3 < t3.length; a3++) n2.a.push(e2.a[r2]), n2.b.push(e2.b[r2 + i2.length - 1]);
    }
    r2 += i2.length;
  }
  return n2.s.endsWith(` `) && (n2.s = n2.s.slice(0, -1), n2.a.pop(), n2.b.pop()), n2;
}
function U(e2, t2 = true) {
  let n2 = { s: ``, a: [], b: [] };
  for (let t3 of e2.matchAll(Jn)) {
    let e3 = rr(t3[0]), r3 = t3.index;
    for (let i2 = 0; i2 < e3.length; i2++) n2.a.push(r3), n2.b.push(r3 + t3[0].length);
    n2.s += e3;
  }
  n2.s = n2.s.replace(/[013457@$]/g, (e3) => Qn[e3]), t2 && (n2.s = n2.s.replace(/(\p{L})[!|](?=\p{L})/gu, `$1i`));
  let r2 = /* @__PURE__ */ new Set();
  for (let e3 of n2.s.matchAll($n)) for (let t3 = e3.index + e3[1].length, i2 = t3 + e3[2].length; t3 < i2; ) {
    let e4 = String.fromCodePoint(n2.s.codePointAt(t3));
    if (er.test(e4) && !(/\s/.test(e4) && z.test(n2.s[t3 - 1]))) for (let n3 = 0; n3 < e4.length; n3++) r2.add(t3 + n3);
    t3 += e4.length;
  }
  return H(n2, (e3, t3) => r2.has(t3) ? `` : e3);
}
var ir = /* @__PURE__ */ new Map(), ar = (e2) => {
  if (e2 < `À`) return e2;
  let t2 = ir.get(e2);
  if (t2 === void 0) {
    if (!/\p{Script=Latin}/u.test(e2)) return e2;
    t2 = e2.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``), ir.set(e2, t2);
  }
  return t2;
};
function or(e2) {
  return [e2, H(e2, (e3) => L.test(e3) ? e3 : ``), H(e2, (t2, n2) => z.test(t2) || t2 === ` ` || R.test(t2) && !(z.test(e2.s[n2 - 1] ?? ``) && z.test(e2.s[n2 + 1] ?? ``)) ? t2 : ``), H(e2, ar)];
}
var sr = (e2) => (e2.match(/(.)\1*/gsu) ?? []).map((e3) => {
  let t2 = [...e3];
  return B(t2[0]) + (t2.length > 1 ? `{${t2.length},}` : `+`);
}).join(``), cr = /* @__PURE__ */ new WeakMap();
function lr(e2) {
  let t2 = cr.get(e2);
  return t2 || (t2 = [`vulgar`, `politic`].flatMap((t3) => {
    let n2 = [[], [], [], [], [], []];
    for (let r2 of e2[t3] ?? []) {
      let e3 = r2.length > 1 && r2.startsWith(`*`), t4 = r2.endsWith(`*`), i2 = U(r2.slice(+!!e3, t4 ? -1 : void 0));
      if (!/\p{L}/u.test(i2.s)) continue;
      let [, a2, o2] = or(i2);
      if (R.test(i2.s)) {
        n2[2].push([i2.s.length, B(o2.s)]);
        continue;
      }
      if (L.test(i2.s)) {
        n2[1].push([i2.s.length, B(a2.s)]);
        continue;
      }
      let s2 = t4 ? `` : nr;
      n2[e3 ? 4 : 0].push([i2.s.length, i2.s.split(` `).map((e4) => e4.split(`~`).map(sr).join(tr)).join(tr) + s2]), /^[a-z~]+$/.test(i2.s) && n2[e3 ? 5 : 3].push([i2.s.length, sr(i2.s.replace(/~/g, ``)) + s2]);
    }
    return n2.flatMap((e3, n3) => e3.length ? [{ kind: t3, view: n3 === 4 ? 0 : n3 === 5 ? 3 : n3, re: RegExp(`${n3 === 0 || n3 === 3 ? `(?:^|[^\\p{L}\\p{N}])` : ``}(${e3.sort((e4, t4) => t4[0] - e4[0]).map((e4) => e4[1]).join(`|`)})`, `gu`) }] : []);
  }), cr.set(e2, t2), t2);
}
var ur;
function dr(e2) {
  return ur ??= [0, 1, 2, 3].map((e3) => {
    let t2 = [...new Set(ft.map((t3) => or(U(t3))[e3].s).filter((e4) => /\p{L}/u.test(e4)))].sort((e4, t3) => t3.length - e4.length);
    return t2.length ? new RegExp(t2.map((t3) => B(t3) + (e3 === 0 || e3 === 3 ? nr : ``)).join(`|`), `gu`) : null;
  }), e2.map((e3, t2) => ur[t2] ? { ...e3, s: e3.s.replace(ur[t2], (e4) => `|`.repeat(e4.length)) } : e3);
}
function fr(e2, t2, n2) {
  let r2 = [], i2 = [[e2, true]];
  /\p{L}[!|]\p{L}/u.test(e2) && i2.push([e2, false]), /\d/.test(e2) && i2.push([e2.replace(/\d/g, ` `), true]);
  for (let [e3, a2] of i2) {
    let i3 = dr(or(U(e3, a2)));
    for (let e4 of t2 ? [x, t2] : [x]) for (let t3 of lr(e4)) {
      let e5 = i3[t3.view];
      t3.re.lastIndex = 0;
      for (let i4 = t3.re.exec(e5.s); i4; i4 = t3.re.exec(e5.s)) {
        let a3 = i4.index + i4[0].length;
        if (r2.push({ kind: t3.kind, word: i4[1], a: e5.a[a3 - i4[1].length], b: e5.b[a3 - 1] }), !n2) return r2;
      }
    }
  }
  return r2;
}
function W(e2, t2) {
  let n2 = fr(e2, t2, false)[0];
  return n2 ? { kind: n2.kind, word: n2.word } : null;
}
var pr = (e2, t2) => W(e2.replace(/(\p{Ll})(\p{Lu})/gu, `$1 $2`), t2) ?? (/[\uac00-\ud7a3]\s+[\uac00-\ud7a3]/.test(e2) ? W(e2.replace(/([\uac00-\ud7a3])\s+(?=[\uac00-\ud7a3])/g, `$1`), t2) : null);
function mr(e2, t2) {
  let n2 = ``, r2 = 0;
  for (let i2 of fr(e2, t2, true).sort((e3, t3) => e3.a - t3.a)) i2.a >= r2 ? (n2 += `${e2.slice(r2, i2.a)}***`, r2 = i2.b) : i2.b > r2 && (r2 = i2.b);
  return n2 + e2.slice(r2);
}
function hr(e2) {
  if (!e2 || typeof e2 != `object` || Array.isArray(e2)) return [`Danh sách từ chặn phải có hai nhóm: tục (vulgar) và chính trị (politic)`];
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2)) {
    if (n2 !== `vulgar` && n2 !== `politic`) {
      t2.push(`Nhóm lạ "${n2}" — chỉ vulgar / politic`);
      continue;
    }
    if (!Array.isArray(r2) || r2.length > 500) {
      t2.push(`${n2}: tối đa 500 từ`);
      continue;
    }
    r2.forEach((e3, r3) => {
      typeof e3 != `string` || e3.length > 40 || !/\p{L}/u.test(e3.replace(/[*~]/g, ``)) || !/\p{L}/u.test(U(e3.replace(/[*~]/g, ``)).s) ? t2.push(`${n2} dòng ${r3 + 1}: từ 1–40 ký tự, có ít nhất một chữ`) : /\p{Script=Latin}/u.test(e3) && (L.test(e3) || R.test(e3)) ? t2.push(`${n2} dòng ${r3 + 1}: không trộn chữ Latinh với chữ Hán / Nhật / Thái / Hàn trong một từ`) : e3.startsWith(`*`) && [...U(e3.replace(/[*~]/g, ``)).s.replace(/\s/g, ``)].length < 3 ? t2.push(`${n2} dòng ${r3 + 1}: từ có * đầu cần ít nhất 3 chữ`) : [...U(e3.replace(/[*~]/g, ``)).s.replace(/\s/g, ``)].length < 2 && !/[\p{Script=Han}\uac00-\ud7a3]/u.test(e3) ? t2.push(`${n2} dòng ${r3 + 1}: từ một chữ chỉ nhận chữ Hán / âm tiết Hàn`) : U(e3.replace(/\*/g, ``)).s.split(/[ ~]/).filter((e4) => /^(.)\1*$/u.test(e4)).length >= 2 && t2.push(`${n2} dòng ${r3 + 1}: quá nhiều phần chỉ một chữ lặp`);
    });
  }
  return t2;
}
var gr = `kimLoa`, _r = 1e4, vr = 6e4, yr = 3e4;
function br(e2, t2) {
  let n2 = e2.replace(/[\u0000-\u001f\u007f\u00ad\u034f\u115f\u1160\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\u3164\ufeff\uffa0]/g, ``).replace(/\s+/g, ` `).trim();
  if (!n2) return { err: `empty` };
  if ([...n2].length > 60) return { err: `long` };
  if (/https?:|www\.|\.(com|net|vn|io|gg|me|xyz|top)\b/i.test(n2)) return { err: `link` };
  if (/\b(zalo|za1o|fb|facebook|face|tele|telegram|tiktok|discord)\b/i.test(n2) || /\d[\d\s.\-]{6,}\d/.test(n2)) return { err: `contact` };
  let r2 = W(n2, t2);
  return r2 ? { err: r2.kind, word: r2.word } : { text: n2 };
}
function xr(e2, t2) {
  return dt(e2) < 1 ? `vip` : t2 < 1 ? `item` : null;
}
var Sr = 1500, Cr = /[ăâđêôơưĂÂĐÊÔƠƯàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
function wr(e2) {
  return /[฀-๿]/.test(e2) ? `th` : /[가-힯ᄀ-ᇿ]/.test(e2) ? `ko` : /[぀-ヿ]/.test(e2) ? `ja` : /[一-鿿]/.test(e2) ? `zh` : Cr.test(e2) ? `vi` : /[a-z]{2,}/i.test(e2) ? `latin` : null;
}
var Tr = { en: new Set(`the you your any anyone is are who what where when why how need sell selling buy want pls please help thanks thank lol join me my can team wtb wts and with this that im dont`.split(` `)), id: new Set(`yang ada mau siapa gak nggak bisa aku kamu dong sih ayo kak bang jual beli tolong dan ini itu sama lagi udah`.split(` `)), vi: new Set(`khong ko di ai nhe voi roi duoc minh ban choi cho la co thi nay dau gi oi a em anh chi vao`.split(` `)) };
function Er(e2) {
  let t2 = e2.toLowerCase().match(/[a-z]+/g) ?? [], n2 = null, r2 = 0, i2 = false;
  for (let e3 of [`en`, `id`, `vi`]) {
    let a2 = t2.filter((t3) => Tr[e3].has(t3)).length;
    a2 > r2 ? (n2 = e3, r2 = a2, i2 = false) : a2 === r2 && a2 > 0 && (i2 = true);
  }
  return i2 ? null : n2;
}
var Dr = { vi: `vi`, en: null, id: null, th: `th`, ko: `ko`, ja: `ja`, "zh-Hans": `zh`, "zh-Hant": `zh` };
function Or(e2, t2) {
  let n2 = wr(e2);
  if (!n2) return false;
  if (n2 !== `latin`) return n2 !== Dr[t2];
  let r2 = Er(e2);
  return r2 ? r2 !== (t2 === `en` || t2 === `id` || t2 === `vi` ? t2 : ``) : t2 !== `vi` && t2 !== `en` && t2 !== `id`;
}
var kr = [`move`, `quest`, `fight`, `auto`, `bag`], Ar = (1 << kr.length) - 1, jr = (e2) => 1 << kr.indexOf(e2), G = [`tp`, `tuTam`, `attr`, `skill`, `tamPhap`, `linhCan`, `congPhap`, `bt`], Mr = (e2) => 1 << 16 + G.indexOf(e2), Nr = G.reduce((e2, t2) => e2 | Mr(t2), Ar), Pr = `ltExchange`, Fr = [{ mult: 110, weight: 70 }, { mult: 120, weight: 27 }, { mult: 150, weight: 2 }, { mult: 200, weight: 1 }], Ir = () => ie.doiLt10k.price, Lr = (e2) => ce(ie.doiLt10k, e2).linhThach, Rr = (e2) => 10 + Math.min(n.length - 1, Math.max(0, Number.isFinite(e2) ? Math.trunc(e2) : 0));
function zr(e2, t2) {
  let n2 = t2();
  if (!(n2 >= 0 && n2 < 1)) throw RangeError(`RNG phải trong [0, 1)`);
  let r2 = Lr(e2), i2 = 0;
  for (let { mult: e3, weight: t3 } of Fr) if (i2 += t3, n2 * 100 < i2) return { base: r2, mult: e3, total: r2 * e3 / 100 };
  throw RangeError(`Tổng xác suất đổi Linh Thạch không đủ 100%`);
}
var K = { npc: `smith` }, q = { win: `giaVien` }, J = { win: `menhLuan` }, Y = { key: `gvHerb`, go: q }, Br = { [o]: { key: `eventShop`, go: { win: `events`, event: se } }, thanKhiTinh: { key: `uniqueAsc` }, boHon: { key: `sell` }, [S]: { key: `hoaTinh`, go: K }, cuongHoaThach: { key: `enhance`, go: K }, hoPhuThach: { key: `protect`, go: K }, taiTaoTinh: { key: `reroll`, go: K }, canKhonTinh: { key: `reforgeStone`, go: K }, thienDaoTinh: { key: `revalue`, go: K }, thangPhamThach: { key: `ascendStone`, go: K }, hoanBinhPhu: { key: `sectWeapon` }, honNguyenThach: { key: `refine`, go: K }, thanHoaTinh: { key: `godForge`, go: K }, hongMongTinh: { key: `gemUp`, go: { npc: `smith`, view: `fuse` } }, thuLinhChau: { key: `petStar`, go: { win: `companion` } }, boiLinhDan: { key: `petNurture`, go: { win: `companion`, nur: true } }, duongThuDan: { key: `petFeed`, go: { win: `companion` } }, thuNoan: { key: `petBreed`, go: { win: `companion` } }, thuHonThach: { key: `petTier`, go: { win: `companion` } }, nhanDongTam: { key: `ring`, go: { win: `companion` } }, nhanKimDuyen: { key: `ring`, go: { win: `companion` } }, nhanThienDuyen: { key: `ring`, go: { win: `companion` } }, duyenThach: { key: `ring`, go: { win: `companion` } }, thinhLeBao: { key: `wedding`, go: { npc: `wedding` } }, hoaHong: { key: `gift`, go: { win: `friends` } }, cuuCuuHong: { key: `gift`, go: { win: `friends` } }, kiemTinh: { key: `sword`, go: { win: `sword` } }, onKiemThach: { key: `swordWarm`, go: { win: `sword`, nur: true } }, thaiVanCam: { key: `avatarStar`, go: { win: `avatar` } }, tuTamAn: { key: `tuTam` }, hoaTuongHop: { key: `unlock` }, kimLoa: { key: `horn` }, ...Object.fromEntries(Object.keys(Ce).map((e2) => [e2, { key: `hongBao` }])), kyDuyenThiem: { key: `kdXam`, go: { win: `kyDuyen`, kdTab: `xam` } }, tuiMuLinhLung: { key: `kdTui`, go: { win: `kyDuyen`, kdTab: `tui` } }, vanThuHuong: { key: `kdThu`, go: { win: `kyDuyen`, kdTab: `thu` } }, thuCuPhien: { key: `tcForge`, go: { win: `thuCu` } }, linhThuTinh: { key: `tcWash`, go: { win: `thuCu` } }, thanThuTinh: { key: `tcForge`, go: { win: `thuCu` } }, kinhVan: { key: `congPhapUp`, go: { tu: `congPhap` } }, matTichTrang: { key: `matTichUp`, go: { tu: `matTich` } }, vanPhapBiTich: { key: `congPhapUp`, go: { tu: `congPhap` } }, thongMachDan: { key: `kinhMachUp`, go: { tu: `kinhMach` } }, thongMachDanTot: { key: `kinhMachUp`, go: { tu: `kinhMach` } }, yeuHuyet: { key: `luyenTheUp`, go: { tu: `luyenThe` } }, honTinh: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, thanThuAn: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, tayPhachDan: { key: `luyenTheUp`, go: { tu: `luyenThe` } }, thanTuongHon: { key: `nguyenThanUp`, go: { tu: `nguyenThan` } }, thaiSoLinhDich: { key: `linhCanMutate`, go: { tu: `linhCan` } }, ngocTuy: { key: `jade`, go: { win: `jade` } }, tayNgocThach: { key: `jadeWash`, go: { win: `jade` } }, hoMachDan: { key: `breakthrough`, go: { tu: `canhGioi` } }, chuyenMonLenh: { key: `sectSwap` }, tayCanDan: { key: `rootSwap` }, amDuongDan: { key: `genderSwap` }, tayTamDan: { key: `tpReset`, go: { win: `tamPhap` } }, hoanPhapDan: { key: `cpSwap`, go: { tu: `congPhap` } }, hoanTuongDan: { key: `ptSwap`, go: { tu: `nguyenThan` } }, hoanTheDan: { key: `ltTcSwap`, go: { tu: `luyenThe` } }, tayMachDan: { key: `kmTalSwap`, go: { tu: `kinhMach` } }, hoaDang: { key: `eventShop`, go: { win: `events`, event: `hoaDang` } }, quyHoaDang: { key: `eventShop`, go: { win: `events`, event: `bachQuy` } }, tuyetLien: { key: `eventShop`, go: { win: `events`, event: `tuyetDa` } }, locXuan: { key: `eventShop`, go: { win: `events`, event: `tetHoi` } }, thanhDoan: { key: `eventShop`, go: { win: `events`, event: `thanhMinh` } }, ngaiHuong: { key: `eventShop`, go: { win: `events`, event: `doanNgo` } }, xaoTuyen: { key: `eventShop`, go: { win: `events`, event: `thatTich` } }, nguyetBinh: { key: `eventShop`, go: { win: `events`, event: `trungThu` } }, thuDu: { key: `eventShop`, go: { win: `events`, event: `trungDuong` } }, banhLaDan: { key: `eventShop`, go: { win: `events`, event: `tanNguyet` } }, huongThuyBat: { key: `eventShop`, go: { win: `events`, event: `thuyHoi` } }, lyNguKy: { key: `eventShop`, go: { win: `events`, event: `lyNgu` } }, theUocNguyen: { key: `eventShop`, go: { win: `events`, event: `tinhNguyen` } }, lienThuyen: { key: `eventShop`, go: { win: `events`, event: `lienDang` } }, tuKhiDan: { key: `sell` }, phuSanBoss: { key: `sell` }, cungSanCu: { key: `sell` }, chinhTaLenh: { key: `warTicket`, go: { npc: `war` } }, chienHuan: { key: `warHuan`, go: { npc: `war` } }, tinhHuy: { key: `tinhHuy`, go: { win: `tinhVuc`, tvTab: `shop` } }, huyetLinhChi: Y, xichDuongQua: Y, thietCotDang: Y, tinhMucHoa: Y, phongVuDiep: Y, thanhTamThao: { key: `gvGuide`, go: q }, tuVanChi: { key: `gvSub`, go: q }, huyenSuongLan: { key: `gvSub`, go: q }, cuuDiepTienThao: { key: `gvSub`, go: q }, tienChung: { key: `gvSeed`, go: q }, thucLinhPhu: { key: `gvThuc`, go: q }, linhNgu: { key: `gvOrder`, go: q }, camLy: { key: `gvDecor`, go: q }, linhMoc: { key: `gvDecor`, go: q }, theQuanGia: { key: `gvCard`, go: q }, luanPhach: { key: `mlForge`, go: J }, menhTinh: { key: `mlForge`, go: J }, luanVanThach: { key: `mlLevel`, go: J }, tayLuanThach: { key: `mlWash`, go: J }, boiLuanDan: { key: `mlNurture`, go: { ...J, nur: true } }, danLoiPhu: { key: `lkStart`, go: { tu: `loiKiep` } }, loiTuy: { key: `lkTemper`, go: { tu: `loiKiep` } }, daoNguyenDan: { key: `dqUp`, go: { tu: `daoQua` } }, hoanQuaDan: { key: `dqSwap`, go: { tu: `daoQua` } }, tinhDang: { key: `ttLight`, go: { tu: `tinhTu` } }, tinhTuy: { key: `ttLuc`, go: { tu: `tinhTu` } }, quanTinhLenh: { key: `ttDraw`, go: { tu: `tinhTu`, qt: true } }, vucThach: { key: `dvUp`, go: { tu: `daoVuc` } }, vucVanThach: { key: `dvWash`, go: { tu: `daoVuc` } }, daoVucChau: { key: `dvBreak`, go: { tu: `daoVuc` } }, tayVucPhu: { key: `dvSwap`, go: { tu: `daoVuc` } }, phaTranLoi: { key: `siegeKit`, go: { win: `guildEvents` } }, hoMachPhu: { key: `siegeKit`, go: { win: `guildEvents` } }, chienKy: { key: `siegeKit`, go: { win: `guildEvents` } } }, Vr = [[`thanThuThu_`, { key: `petSkill`, go: { win: `companion` } }], [`thanThuTanTrang`, { key: `petSkill`, go: { win: `companion` } }], [`gc_`, { key: `gvGc`, go: q }], [`gs_`, { key: `gvTheme`, go: q }], [`tinhPhach_`, { key: `linhCanUp`, go: { tu: `linhCan` } }], [`biTich_`, { key: `congPhapUp`, go: { tu: `congPhap` } }], [`thuThu_`, { key: `petSkill`, go: { win: `companion` } }], [`noan_`, { key: `petBreed`, go: { win: `companion` } }], [`huyenHinh_`, { key: `unlock` }], [`kiemPho_`, { key: `unlock` }], [`hoaTuong_`, { key: `unlock` }], [`manh_`, { key: `avatarStar`, go: { win: `avatar` } }]], X = (e2) => (e2?.items ?? []).map((e3) => e3.id), Z = null, Hr = () => ({ mobs: [], elites: [], bosses: [], npcs: [], quests: [], shop: false, activity: false, acts: [], vip: [], events: [], exchanges: [], brewed: false, auction: false, thiDau: false, fieldLeader: false, tongVan: false, war: false, garden: false, salvage: false, stoneSalvage: false, release: false, petGod: false, hoaTinh: false, payMilestone: false, mentor: false, tinhVuc: false, guild: 0, topup: 0, fuse: 0, firstGift: false, vanThu: false, firsts: false, fund: false }), Ur = () => ({ system: null, brew: [], craft: false, quests: [], exchange: null });
function Wr() {
  let t2 = /* @__PURE__ */ new Map(), i2 = /* @__PURE__ */ new Map(), o2 = (e2) => {
    let n2 = t2.get(e2);
    return n2 || t2.set(e2, n2 = Hr()), n2;
  }, s2 = (e2) => {
    let t3 = i2.get(e2);
    return t3 || i2.set(e2, t3 = Ur()), t3;
  }, u2 = (e2, t3) => {
    e2.includes(t3) || e2.push(t3);
  };
  for (let e2 of Object.values(ve)) {
    if (e2.rare || e2.champ) continue;
    let t3 = !e2.boss && (e2.elite ? st(e2.id) : Ze(e2.id)), n2 = (t4) => e2.boss ? o2(t4).bosses : e2.elite ? o2(t4).elites : o2(t4).mobs;
    for (let r3 of e2.drops) {
      (!t3 || r3.quest) && !je(r3.item) && u2(n2(r3.item), e2.id);
      let i3 = de.get(r3.item);
      i3 && u2(n2(i3), e2.id);
    }
    let r2 = we.some((t4) => t4.outland && t4.spawns.some((t5) => t5.monster === e2.id));
    for (let [t4] of Qe(r2 ? $e(e2, 10) : e2)) u2(r2 ? n2(t4) : o2(t4).bosses, e2.id);
    nt(e2) && u2(o2(Xe).bosses, e2.id);
  }
  for (let e2 of Ge) if (e2.role === `shop` || e2.shop) for (let t3 of e2.shop ?? []) u2(o2(t3).npcs, e2.id);
  for (let e2 of Object.values(Ue)) {
    for (let t3 of X(e2.rewards)) u2(o2(t3).quests, e2.id);
    for (let t3 of e2.objectives) t3.kind === `collect` && u2(s2(t3.item).quests, e2.id);
  }
  for (let e2 of c) for (let t3 of X(e2.give)) o2(t3).shop = true;
  n.forEach((e2, t3) => {
    for (let n2 of X(e2.gift)) u2(o2(n2).vip, t3);
  });
  for (let e2 of Me) {
    let t3 = [...(e2.tiers ?? []).map((e3) => e3.reward), ...(e2.premium ?? []).map((e3) => e3.reward), ...(e2.rank?.top ?? []).map((e3) => e3.reward), ...(e2.exchange?.offers ?? []).map((e3) => e3.give)];
    for (let n2 of t3) for (let t4 of X(n2)) u2(o2(t4).events, e2.id);
    e2.exchange && u2(o2(e2.exchange.token).events, e2.id);
  }
  for (let e2 of Object.keys(f)) {
    let t3 = Le(e2);
    t3.length && !/^(hopChienHon|hopThuLang)_/.test(e2) && (o2(e2).acts = t3);
  }
  for (let e2 of Fe) o2(e2.id).auction = true;
  o2(Oe).thiDau = true, v.thiDau.offers.length && (o2(v.thiDau.token).thiDau = true), v.fieldLeader.offers.length && (o2(v.fieldLeader.token).fieldLeader = true), v.tongVan.offers.length && (o2(v.tongVan.token).tongVan = true), o2(qe).war = true;
  for (let e2 of [`vault`, `tower`, `tide`, `arena`]) u2(o2(v[e2].token).acts, e2);
  o2(kn).mentor = true, o2(Je).tinhVuc = true;
  for (let e2 of Object.keys(Ce)) o2(e2).topup = 100;
  o2(`tangBaoDoCC`).fuse = 5;
  for (let e2 of Ke) for (let t3 of e2.items) u2(o2(t3.id).acts, `tower`);
  for (let e2 of tt) for (let t3 of e2.items) u2(o2(t3.id).acts, `arena`);
  for (let e2 of te) for (let t3 of X(e2.reward)) o2(t3).firstGift = true;
  for (let e2 of ee) o2(pe(e2.id)).vanThu = true;
  for (let e2 of Re) for (let t3 of [e2.first, e2.rest]) for (let e3 of X(t3)) /^(lenhDh_|cos_)/.test(e3) && (o2(e3).firsts = true);
  for (let t3 of Object.values(e)) for (let e2 of t3.tiers) for (let t4 of X(e2.reward)) /^(lenhDh_|cos_)/.test(t4) && (o2(t4).fund = true);
  for (let e2 of Ne) u2(o2(h).bosses, e2);
  Object.values(e).some((e2) => e2.tiers.some((e3) => X(e3.reward).includes(h))) && (o2(h).fund = true);
  for (let e2 of Ie) {
    let t3 = o2(e2.item);
    t3.guild = t3.guild ? Math.min(t3.guild, e2.minLevel) : e2.minLevel;
  }
  for (let e2 of oe) o2(e2).garden = true;
  o2(a).salvage = true, o2(l).salvage = true, o2(We).stoneSalvage = true, o2(_).stoneSalvage = true, o2(`boiLinhDan`).release = true, o2(S).hoaTinh = true;
  for (let e2 of re) o2(r(e2)).petGod = true;
  o2(me).garden = true;
  for (let e2 of [`linhNgu`, `camLy`, `bachThaoLenh`, `linhMoc`]) o2(e2).garden = true;
  for (let e2 of [...le, ...Se.map((e3) => e3.reward), ...he.map((e3) => e3.reward), ...Ee.map((e3) => e3.reward)]) for (let t3 of X(e2)) o2(t3).payMilestone = true;
  for (let e2 of Ae) for (let t3 of X(e2.reward)) o2(t3).activity = true;
  for (let e2 of Ae) if (e2.gv) for (let t3 of X(e2.gv)) o2(t3).activity = true;
  for (let e2 of Object.values(v)) {
    for (let t3 of e2.herbs ? oe.filter((e3) => ge[e3].role === `main`) : [e2.token]) s2(t3).exchange = e2.id;
    for (let t3 of e2.offers) u2(o2(t3.id).exchanges, e2.id);
  }
  for (let e2 of et) {
    o2(e2.id).brewed = true;
    for (let t3 of e2.mats) u2(s2(t3.item).brew, e2.id);
  }
  for (let e2 of Object.keys(f)) {
    let t3 = Br[e2] ?? Vr.find(([t4]) => e2.startsWith(t4))?.[1];
    t3 && (s2(e2).system = t3);
  }
  for (let e2 of Pe) s2(e2).system ??= { key: `sell` };
  return { src: t2, use: i2 };
}
function Gr(e2) {
  return Z ??= Wr(), Z.src.get(e2) ?? Hr();
}
function Kr(e2) {
  return Z ??= Wr(), Z.use.get(e2) ?? Ur();
}
var qr = (e2) => {
  let t2 = f[e2];
  return !t2 || t2.kind === `gear` || !!t2.use || !!t2.box || !!t2.gem || !!t2.breakthrough;
}, Jr = (e2) => !!e2.system || e2.brew.length > 0 || e2.craft || e2.quests.length > 0 || !!e2.exchange, Yr = (e2) => !!ke(e2) || !!ye(e2) || !!i(e2, `nam`) || !!i(e2, `nu`) || !!ne(e2) || !!Ce[e2] || !!Te(e2) || !!ae(e2) || e2 === `theQuanGia`, Xr = `tuTamAn`, Zr = 0.5, Qr = 18e5, $r = 18e5, ei = 18e6, ti = (e2) => Math.floor((e2 + De()) / 864e5);
function ni(e2, t2, n2 = 0) {
  let r2 = e2 ? Math.max(0, t2 - e2.d) : 1;
  return Math.max(0, Math.min(ei - n2, (e2?.ms ?? 0) + r2 * Qr));
}
var ri = (e2, t2) => e2 + t2 + $r <= ei, ii = (e2, t2) => 50 + 10 * ai(e2, t2), ai = (e2, t2) => e2?.d === t2 ? e2.b ?? 0 : 0, oi = (e2, t2) => (e2.type === `ultimate` ? [3, 8] : [5, 15])[t2] ?? 1 / 0, si = (e2, t2) => (e2.traits ?? []).filter((n2, r2) => t2 >= oi(e2, r2)), Q = (e2, t2) => e2 === void 0 ? e2 : e2 * t2, $ = { pct: 0.08, cdMs: 8e3, ms: 5e3 };
function ci(e2, n2) {
  if (!n2.length) return e2;
  let r2 = { ...e2, shape: { ...e2.shape }, zone: e2.zone && { ...e2.zone }, summon: e2.summon && { ...e2.summon }, raise: e2.raise && { ...e2.raise }, burst: e2.burst && { ...e2.burst }, leap: e2.leap && { ...e2.leap }, bounce: e2.bounce && { ...e2.bounce }, effects: e2.effects?.map((e3) => ({ ...e3 })) };
  for (let i2 of n2) if (i2 === `cuong`) {
    r2.power = Q(r2.power, 1.2), r2.heal = Q(r2.heal, 1.2), r2.summon && (r2.summon.power = Q(r2.summon.power, 1.2)), r2.raise && (r2.raise.power *= 1.2), r2.leap && (r2.leap.power *= 1.2), r2.zone && (r2.zone.power *= 1.2, r2.zone.heal && (r2.zone.heal *= 1.2));
    for (let e3 of r2.effects ?? []) e3.shieldPct && (e3.shieldPct *= 1.2);
  } else if (i2 === `toc`) r2.cooldownMs = Math.round(r2.cooldownMs * 0.85);
  else if (i2 === `quang`) {
    let e3 = r2.shape;
    e3.kind === `circle` ? e3.radius *= 1.3 : (e3.kind === `line` || e3.kind === `cone`) && (e3.length *= 1.3), r2.needTarget && (r2.range *= 1.2), r2.zone && (r2.zone.radius *= 1.3), r2.meteors &&= { ...r2.meteors, radius: r2.meteors.radius * 1.3 }, r2.dash && (r2.dash *= 1.3), r2.burst && (r2.burst.r *= 1.3), r2.bounce && (r2.bounce.r *= 1.3);
  } else if (i2 === `lien`) {
    let e3 = r2.hits ?? 1;
    r2.bounce ? r2.bounce.n += 1 : r2.meteors ? r2.meteors = { ...r2.meteors, count: Math.ceil(r2.meteors.count * 1.3) } : r2.power && (r2.power = r2.power * (e3 + 1 / 3) / (e3 + 1), r2.hits = e3 + 1, r2.hitDelayMs = r2.hitDelayMs || 260);
  } else if (i2 === `an`) r2.imbue = true;
  else if (i2 === `hap`) r2.lifesteal = (r2.lifesteal ?? 0) + 0.1;
  else if (i2 === `bao`) r2.critBonus = (r2.critBonus ?? 0) + 0.2;
  else if (i2 === `tru`) r2.execute = r2.execute ? { ...r2.execute, mult: r2.execute.mult + 0.5 } : { below: 0.3, mult: 1.5 };
  else if (i2 === `ho`) r2.effects = [...r2.effects ?? [], { id: `shield`, to: `self`, durationMs: $.ms, shieldPct: $.pct * Math.min(1, e2.cooldownMs / $.cdMs) }];
  else if (i2 === `tri`) for (let e3 of r2.effects ?? []) e3.to === `target` && (t.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`) && (e3.durationMs = Math.round(e3.durationMs * 1.4));
  else if (i2 === `truong`) {
    for (let e3 of r2.effects ?? []) e3.to !== `target` && (e3.durationMs = Math.round(e3.durationMs * 1.4));
    r2.zone && (r2.zone.durationMs = Math.round(r2.zone.durationMs * 1.4)), r2.summon?.durationMs && (r2.summon.durationMs = Math.round(r2.summon.durationMs * 1.4)), r2.raise && (r2.raise.durationMs = Math.round(r2.raise.durationMs * 1.4));
  }
  return r2;
}
export { Gn as $, Jt as $t, kr as A, gt as An, xn as At, _r as B, mn as Bt, Lr as C, pt as Cn, Zt as Ct, Ar as D, _t as Dn, Qt as Dt, zr as E, ht as En, rn as Et, Er as F, A as Ft, pr as G, hn as Gt, br as H, pn as Ht, wr as I, ln as It, zn as J, M as Jt, W as K, en as Kt, yr as L, j as Lt, jr as M, x as Mn, Xt as Mt, Sr as N, Yt as Nt, G as O, yt as On, $t as Ot, Or as P, cn as Pt, Wn as Q, qt as Qt, gr as R, Sn as Rt, Fr as S, xt as Sn, fn as St, Ir as T, S as Tn, nn as Tt, hr as U, un as Ut, xr as V, dn as Vt, mr as W, k as Wt, Rn as X, tn as Xt, Bn as Y, N as Yt, I as Z, Cn as Zt, Gr as _, St as _n, Dn as _t, Xr as a, Vt as an, Ln as at, Yr as b, Ct as bn, _n as bt, ei as c, Mt as cn, Nn as ct, ri as d, At as dn, F as dt, w as en, Un as et, ti as f, Ft as fn, En as ft, Jr as g, zt as gn, kn as gt, Br as h, Nt as hn, Tn as ht, oi as i, Et as in, In as it, Mr as j, ft as jn, vn as jt, Nr as k, vt as kn, yn as kt, $r as l, Rt as ln, Mn as lt, ii as m, kt as mn, wn as mt, si as n, It as nn, Vn as nt, Zr as o, Bt as on, An as ot, ni as p, jt as pn, P as pt, Hn as q, bn as qt, ci as r, Dt as rn, Fn as rt, Qr as s, C as sn, jn as st, $ as t, Lt as tn, Kn as tt, ai as u, Pt as un, Pn as ut, Kr as v, bt as vn, On as vt, Rr as w, mt as wn, an as wt, Pr as x, Tt as xn, gn as xt, qr as y, wt as yn, sn as yt, vr as z, on as zt };
