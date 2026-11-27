// Thiên Kiếp Lục — src/game/data/tongVan.v5.js
import { Wt as e, _n as t, fn as n, n as r, t as i, xt as a } from "./nguyenThan.js";
import { Ad as o, Af as s, Ag as c, Al as l, As as u, Ba as d, Bl as f, Bo as p, Bp as ee, Cg as m, Cs as te, Ct as ne, Ds as re, Ea as ie, Eg as ae, El as h, Ff as oe, Fp as se, Fs as ce, Fu as le, Ga as ue, Gf as de, Go as fe, Gp as pe, Hf as me, Hl as he, Ia as g, If as ge, Io as _e, Ip as ve, Ja as ye, Jf as be, Jp as xe, Ko as Se, La as Ce, Lo as we, Ml as Te, Ms as Ee, Mt as De, Ns as Oe, Oa as ke, Oc as Ae, Pc as je, Po as Me, Pp as Ne, Ps as Pe, Q as Fe, Qp as Ie, Qs as _, Qu as Le, Rf as Re, Rp as ze, Rs as Be, Ru as Ve, Sa as v, So as He, Sp as Ue, Ta as We, Tn as Ge, Ts as Ke, Tt as qe, Uf as Je, Uo as Ye, Ut as Xe, Uu as Ze, Vf as Qe, Vo as $e, Vu as et, Wl as tt, Wo as nt, X as rt, Xa as it, Xf as at, Xl as y, Yo as ot, Zf as st, Zl as ct, _n as lt, _p as ut, _s as dt, ad as ft, an as pt, as as mt, au as ht, bo as gt, bs as _t, do as vt, dp as yt, ds as bt, dt as xt, el as St, eo as Ct, ep as wt, eu as Tt, gg as Et, gp as Dt, gs as Ot, gt as kt, h as At, ha as jt, hn as Mt, it as b, iu as Nt, jd as Pt, jf as Ft, jl as It, js as Lt, kc as Rt, kg as zt, kl as Bt, kp as Vt, l_ as Ht, lo as Ut, lp as x, lt as Wt, m as Gt, ma as Kt, mp as qt, nd as Jt, nl as Yt, nm as Xt, np as Zt, oa as Qt, om as $t, oo as en, os as tn, ou as nn, pg as rn, po as an, ps as on, qa as sn, qf as cn, ql as ln, qo as un, rd as dn, rp as fn, ru as pn, sa as mn, sd as hn, sg as gn, sn as S, sp as _n, t as vn, to as yn, tp as bn, ua as xn, ud as Sn, uo as Cn, vl as C, vn as wn, vo as Tn, vp as w, wa as En, wp as Dn, ws as On, xp as kn, ys as An, zl as jn, zo as Mn, zs as Nn } from "./worldMapsAndMonstersCatalog.js";
import { $s as Pn, Cn as Fn, Cs as In, Es as Ln, Gs as Rn, Ho as zn, Ia as Bn, Ir as Vn, Ja as Hn, Jc as Un, Ko as Wn, Pn as Gn, Qo as Kn, Rc as qn, Rn as Jn, Si as Yn, Yr as Xn, Zo as Zn, is as Qn, oc as $n, ts as er, wn as tr, yn as nr } from "./tinhVuc.v2.js";
var rr = { thuSinh: { id: `thuSinh`, name: `Thư sinh nghèo`, lore: `Bạn là người duy nhất trong thôn biết chữ, đêm đêm chép sách dưới đèn dầu, mơ một ngày lên kinh ứng thí.`, perk: `+3 Linh Thức, +1 Căn Cốt. Tốc độ đả tọa +10%.`, attrs: { linhThuc: 3, canCot: 1 }, meditateBonus: 0.1, linhThach: 20, items: [{ id: `hoiKhiDan`, qty: 5 }, { id: `ngungThanDan`, qty: 3 }] }, thoSan: { id: `thoSan`, name: `Con thợ săn`, lore: `Cha bạn là thợ săn giỏi nhất Vân Khê Thôn. Từ năm bảy tuổi bạn đã theo ông vào rừng, nghe tiếng lá động là biết thú ở đâu.`, perk: `+3 Thân Pháp, +1 Lực Đạo. Mang theo cung săn của cha.`, attrs: { thanPhap: 3, lucDao: 1 }, linhThach: 30, items: [{ id: `cungSanCu`, qty: 1 }, { id: `hoiKhiDan`, qty: 5 }] }, duocDong: { id: `duocDong`, name: `Dược đồng`, lore: `Bạn học việc ở hiệu thuốc của lão lang trung đầu thôn, ngửi mùi là phân biệt được trăm loại thảo dược.`, perk: `+3 Căn Cốt, +1 Linh Thức. Đan dược hồi phục +20%.`, attrs: { canCot: 3, linhThuc: 1 }, potionBonus: 0.2, linhThach: 20, items: [{ id: `hoiKhiDan`, qty: 10 }, { id: `ngungThanDan`, qty: 5 }] }, coNhi: { id: `coNhi`, name: `Cô nhi đầu đường`, lore: `Không cha không mẹ, bạn lớn lên nhờ bát cơm của cả thôn. Bạn biết đánh nhau, biết chạy, và biết giấu một đồng tiền vào đâu.`, perk: `+3 Lực Đạo, +1 Thân Pháp. Khởi đầu với 120 linh thạch.`, attrs: { lucDao: 3, thanPhap: 1 }, linhThach: 120, items: [{ id: `hoiKhiDan`, qty: 5 }] }, theGia: { id: `theGia`, name: `Hậu duệ thế gia sa sút`, lore: `Tổ tiên bạn từng là đại gia tộc tu tiên. Nay chỉ còn căn nhà cũ, vài cuốn gia phả và miếng ngọc bội gia truyền.`, perk: `+1 mọi thuộc tính. Mang ngọc bội gia truyền.`, attrs: { canCot: 1, lucDao: 1, thanPhap: 1, linhThuc: 1 }, linhThach: 50, items: [{ id: `giaTruyenBoi`, qty: 1 }, { id: `hoiKhiDan`, qty: 5 }] } }, ir = Object.keys(rr), ar = 0.9, or = 5e3, sr = 1500, cr = (e2) => Math.min(4, Math.floor((Math.max(1, e2) - 1) / 10)), lr = () => ({ lv: 1, skin: `thanhPhong`, owned: [] }), ur = (e2) => 0.35 + 6e-3 * (Math.min(50, e2.lv) - 1) + Sr(e2).speed, dr = (e2) => {
  if (e2 <= 50) return Math.max(0, e2);
  let t2 = e2 - 50, n2 = Math.floor(t2 / 10), r2 = ar;
  return 50 + 10 * r2 * (1 - r2 ** n2) / 0.09999999999999998 + t2 % 10 * r2 ** (n2 + 1);
}, fr = { maxHpPct: 6e-4, dmgPct: 3e-4 }, pr = (e2) => {
  if (!e2) return {};
  let t2 = dr(e2.lv), n2 = Object.fromEntries(Object.entries(fr).map(([e3, n3]) => [e3, n3 * t2]));
  return a([n2, ...e2.owned.map((e3) => cn[e3]?.mods ?? {}), ...at(e2.owned).map((e3) => de[e3])]);
}, mr = (e2) => {
  let t2 = e2 % 10 == 0 ? 2 : 1;
  return { kiemTinh: t2 * (2 + Math.floor(e2 / 3)), linhThach: t2 * Math.round((400 * e2 + 17 * e2 ** 2.75) / 100) * 100 };
}, hr = (e2, t2, n2 = false) => {
  let r2 = cn[t2];
  return !!r2 && (r2.src === `tier` ? cr(e2.lv) >= r2.tier : r2.src === `lord` ? n2 : e2.owned.includes(t2));
}, gr = (e2, t2 = false) => hr(e2, e2.skin, t2) ? e2.skin : _r(e2.lv), _r = (e2) => be.find((t2) => t2.src === `tier` && t2.tier === cr(e2)).id, vr = `kiemTinh`, yr = { minLevel: 15, normal: 0.015, elite: [1, 2], boss: [3, 6] }, br = [[{ kind: `speed`, v: 0.05 }, { kind: `calm`, v: 1500 }, { kind: `regen`, v: 0.5 }], [{ kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.05 }, { kind: `regen`, v: 0.5 }], [{ kind: `calm`, v: 1500 }, { kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.06 }], [{ kind: `regen`, v: 1 }, { kind: `speed`, v: 0.06 }, { kind: `tp`, v: 0.2 }], [{ kind: `speed`, v: 0.08 }, { kind: `calm`, v: 1e3 }, { kind: `regen`, v: 1 }]], xr = 1e3;
function Sr(e2) {
  let t2 = { speed: 0, calm: 0, regen: 0, tp: 0 };
  if (!e2?.kq) return t2;
  let n2 = cr(e2.lv);
  return e2.kq.forEach((e3, r2) => {
    let i2 = r2 <= n2 ? br[r2]?.[e3] : void 0;
    i2 && (t2[i2.kind] += i2.v);
  }), t2.tp = Math.min(0.6, t2.tp), t2;
}
var Cr = (e2) => Math.max(xr, or - Sr(e2).calm), wr = (e2, t2) => Math.round(e2 * (1 - Sr(t2).tp)), Tr = [`weapon`, `robe`, `belt`, `boots`, `pendant`], Er = (e2) => Tr.includes(e2), Dr = { weapon: 1.5, robe: 1.25, belt: 1, boots: 1, pendant: 1 }, Or = [`thuBi`, `langNha`, `nhamTinh`, `docNang`, `docNang`, `docNang`, `honPhach`, `bangTinh`, `bangTinh`, `vanKhi`, `loiPhach`, `kiepTinh`, `thienTinh`, `huTinh`, `honDonTinh`, `lietTinh`, `nguyetTinh`, `loiNgucTinh`, `kiepHoaTinh`, `tienMonTinh`, `thienHaTinh`, `quangHanTinh`, `huyetNguyetTinh`], kr = `taiTaoTinh`, Ar = { levels: Et, mul: c };
function jr(e2, t2, n2, r2 = Ar) {
  if (!Number.isInteger(e2) || e2 < 1 || e2 > r2.levels.length || !Er(t2)) return null;
  let i2 = Dr[t2];
  return { tier: e2, slot: t2, out: t2 === `weapon` ? `wp_${n2}_${e2}` : `${t2}_${e2}`, mats: [{ item: Ht(Or, e2 - 1, `nguyên liệu luyện khí`), qty: Math.round(i2 * (6 + 5.5 * e2)) }, { item: kr, qty: Math.round(i2 * (6 + 4 * e2)) }], fee: Math.round(160 * r2.mul(e2) ** 1.5 * i2 / 10) * 10, minLevel: r2.levels[e2 - 1] };
}
var Mr = `boHon`, Nr = rn.filter((e2) => e2 !== `artifact`), Pr = [45, 40, 14.6, 0.4], Fr = Pr.length;
function Ir(e2) {
  let t2 = e2() * 100, n2 = 0;
  for (let [e3, r2] of Pr.entries()) if (n2 += r2, t2 < n2) return e3 + 1;
  return Fr;
}
function Lr(e2, t2, n2, r2, i2) {
  if (!Number.isInteger(e2) || e2 < 1 || e2 > Et.length || !Nr.some((e3) => e3 === t2) || r2 < 1 || !zt(t2, r2, i2)) return null;
  let a2 = t2 === `weapon` ? `wp_${n2}_${e2}` : `${t2}_${e2}`, o2 = _[a2];
  if (!o2 || (o2.reqLevel ?? 0) > r2) return null;
  let s2 = { uid: ``, id: a2, qty: 1, q: Fr }, c2 = Vn({ ...s2, q: 2 }).essence + Math.ceil(e2 / 5), l2 = Vn(s2), u2 = qn({ uid: ``, id: kr, qty: Math.max(0, l2.essence - c2) }), d2 = qn({ uid: ``, id: `cuongHoaThach`, qty: l2.stones });
  return { id: a2, essence: c2, fee: Math.max(Math.ceil(1.08 * qn(s2)), 1 + u2 + d2), keys: Rt(o2).map(([e3]) => e3) };
}
function Rr(e2, t2, n2, r2) {
  let i2 = _[e2.id], a2 = _[t2.id];
  if (!i2?.slot || !a2?.slot || i2.slot !== a2.slot || i2.sect !== a2.sect || !i2.tier || !a2.tier || i2.tier > a2.tier || e2.uid === t2.uid || e2.locked || e2.shop || e2.sock?.some(Boolean) || r2 === e2.uid || r2 === t2.uid || i2.unique || a2.unique || je(e2.id) || je(t2.id) || !Rt(a2).some(([e3]) => e3 === n2)) return null;
  let o2 = t2.aff?.findIndex(([e3]) => e3 === n2) ?? -1, s2 = t2.aff?.[o2]?.[1], c2 = e2.aff?.find(([e3]) => e3 === n2)?.[1];
  if (s2 === void 0 || c2 === void 0) return null;
  let l2 = ae(Ae(n2, a2.tier, a2.slot)), u2 = Math.sign(l2);
  return u2 * c2 > u2 * s2 && u2 * c2 <= Math.abs(l2) ? { line: o2, before: s2, after: c2, essence: a2.tier } : null;
}
var zr = `yeuDan`, Br = 0.4, Vr = [2, 1, 1, 1], Hr = (e2) => Vr[e2 === 1 ? 0 : e2 >= 2 && e2 <= 3 ? 1 : e2 >= 4 && e2 <= 10 ? 2 : 3], Ur = [`linhThao`, `langNha`, `thuBi`, `nhamTinh`, `thuTam`, `docNang`], Wr = { vault: [`cuongHoaThach`, `hoPhuThach`, hn], tinhKhu: [Jt], tinhKieu: [Ze], hoangLang: [`tayNgocThach`], tide: [`thuLinhChau`, `thuNoan`, Sn], arena: [vr, `onKiemThach`], war: [Pt, o], tower: [`thanTuongHon`], fieldLeader: [s, Ft, dn], thiDau: [oe], thuongHoi: [kr], daily: [...Ur], gboss: [`thaiSoLinhDich`, zr], contest: [Fn, Qe], siege: [`thanTuongHon`], tongVan: [`boiLinhDan`, `thuHonThach`], worldBoss: [zr, i, `thanThuAn`, `thuCuPhien`, `linhThuTinh`, `thanThuTinh`], boss: [zr, `ngocTuy`, ft], field: [`tangBaoDo`] }, Gr = [[`gem_hamTran_`, `arena`], [`gem_amHuyet_`, `arena`], [`gem_voTuong_`, `thiDau`], [`gem_thienVong_`, `thiDau`], [`gem_thanhDong_`, `siege`], [`gem_dinhSon_`, `siege`], [`gem_`, `fieldLeader`], [`tinhPhach_`, `gboss`], [`thuThu_`, `tide`], [`biTich_`, `contest`], [`hopChienHon_`, `war`], [`hopThuLang_`, `hoangLang`]], Kr = /* @__PURE__ */ new Set([`hoangLang`, `daoHoa`, `vault`, `gboss`, `tide`, `arena`, `war`, `tinhVuc`, `siege`, `contest`, `thiDau`, `thuongHoi`, `tongVan`, `fieldLeader`, `worldBoss`, `boss`, `daily`, `tower`]), qr = /* @__PURE__ */ new Map();
for (let [e2, t2] of Object.entries(Wr)) for (let n2 of t2) qr.set(n2, [...qr.get(n2) ?? [], e2]);
function Jr(e2) {
  let t2 = qr.get(e2);
  if (t2) return t2;
  let n2 = Gr.find(([t3]) => e2.startsWith(t3));
  return n2 ? [n2[1]] : [];
}
var Yr = (e2) => Jr(e2).length > 0, Xr = (e2, t2) => {
  let n2 = Jr(t2);
  return !n2.length || !!e2 && n2.includes(e2);
}, Zr = { thuLinhLenh: { per: 8, give: (e2) => `gem_${e2}_2` }, monPhaiHieuBai: { per: 5, give: () => oe }, tieuKyLenh: { per: 18, give: () => `thuHonThach` } }, Qr = new Set(Or.filter((e2) => !Ur.includes(e2)));
function $r(e2, t2) {
  let n2 = 0, r2 = 0;
  for (let i2 of e2) for (let e3 = i2.length - 1; e3 >= 0; e3--) Qr.has(i2[e3].id) && (n2 += i2[e3].qty, r2 += t2(i2[e3]), i2.splice(e3, 1));
  return { n: n2, lt: r2 };
}
var ei = { boHon: { per: 0.5, give: () => `taiTaoTinh` } };
function ti(e2, t2, n2 = Zr) {
  let r2 = [];
  for (let [i2, a2] of Object.entries(n2)) {
    let n3 = 0;
    for (let t3 of e2) for (let e3 = t3.length - 1; e3 >= 0; e3--) t3[e3].id === i2 && (n3 += t3[e3].qty, t3.splice(e3, 1));
    n3 > 0 && r2.push({ id: a2.give(t2), qty: Math.ceil(n3 / a2.per) });
  }
  return r2;
}
var ni = [`level`, `power`, `sword`, `pet`, `tower`, `guild`, `cos`, `dv`, `lk`, `tt`, `dq`], ri = { from: `2026-10-05 00:00`, to: `2026-11-04 23:59` }, ii = [`vn`], ai = [`global`], oi = { open: { from: 1, to: 30, at: `23:59` } }, si = 864e5, T = (e2, t2 = 1) => ({ id: e2, qty: t2 }), E = (e2, t2) => ({ key: e2, need: t2, pts: 75 }), D = { lenhBai0: [E(`vault`, 20), E(`worldBoss`, 15), E(`war`, 8), E(`tide`, 8), E(`arenaWin`, 20), E(`thuongHoi`, 60), E(`treasure`, 15), E(`boss`, 30)], lenhBai1: [E(`kill`, 3e3), E(`tower`, 10), E(`hoangLang`, 10), E(`warKill`, 40), E(`tidePts`, 600), E(`craft`, 15), E(`thuongHoi`, 80), E(`gboss`, 6)], lenhBai2: [E(`vault`, 25), E(`daoHoa`, 3), E(`tienMinh`, 3), E(`arena`, 60), E(`treasure`, 20), E(`enhance`, 60), E(`worldBoss`, 20), E(`thuongHoi`, 60)], lenhBai3: [E(`boss`, 40), E(`war`, 10), E(`tide`, 10), E(`refine`, 20), E(`enhance`, 60), E(`thuongHoi`, 80), E(`hoangLang`, 12), E(`arenaWin`, 25)], lenhBai4: [E(`kill`, 4e3), E(`vault`, 25), E(`warKill`, 50), E(`tidePts`, 800), E(`treasure`, 20), E(`giaVien`, 60), E(`thuongHoi`, 70), E(`worldBoss`, 15)], lenhBai5: [E(`tower`, 12), E(`siege`, 2), E(`thanTuong`, 3), E(`arena`, 60), E(`boss`, 35), E(`craft`, 20), E(`thuongHoi`, 80), E(`tide`, 10)], lenhBai6: [E(`vault`, 30), E(`war`, 12), E(`arenaWin`, 30), E(`tidePts`, 800), E(`treasure`, 25), E(`worldBoss`, 20), E(`thuongHoi`, 90), E(`enhance`, 80)] }, ci = { lenhBai0: T(`thuNoan`), lenhBai1: T(`thanThuAn`, 10), lenhBai2: T(`onKiemThach`, 3), lenhBai3: T(`thuLinhChau`, 5), lenhBai4: T(`boiLinhDan`, 5), lenhBai5: T(`thuNoan`), lenhBai6: T(`thanThuAn`, 10) };
function O(e2, t2) {
  if (!e2 && t2 !== `lenhBai0` && t2 !== `lenhBai1`) return li();
  let n2 = e2 ? [{ khoa: 5, items: [T(`cuongHoaThach`, 20)] }, { khoa: 5, items: [T(`taiTaoTinh`, 25)] }, { khoa: 5, items: [T(`tuLinhDan`)] }, { khoa: 5, items: [T(`chieuTaiDan`)] }] : [{ items: [T(`cuongHoaThach`, 10)] }, { items: [T(`taiTaoTinh`, 10)] }, { items: [T(`hoiKhiDan`, 20)] }, { items: [T(`cuongHoaThach`, 10)] }];
  return Array.from({ length: 30 }, (r2, i2) => {
    let a2 = i2 + 1, o2 = a2 * 100;
    if (a2 % 10 == 0) {
      let n3 = a2 === 30 ? l.filter((n4) => n4.src.by === `pass` && n4.src.premium === e2 && !n4.src.dx && (!e2 || n4.src.ev === t2)).map((e3) => T(y(e3.id))) : [];
      return { need: o2, reward: e2 ? { khoa: 100, items: [T(a2 === 30 ? `hopTienKhi` : `hopBoTrang`), T(`hoPhuThach`, 3), ...n3] } : { khoa: 30, items: [T(`tuLinhDan`), ...n3, ...a2 === 30 && ci[t2] ? [ci[t2]] : []] } };
    }
    return a2 % 5 == 0 ? { need: o2, reward: e2 ? { khoa: 40, items: [T(`hopThienKhi`), T(`hoPhuThach`, 2)] } : { items: [T(`hoPhuThach`)] } } : { need: o2, reward: n2[i2 % n2.length] };
  });
}
function li() {
  let e2 = [{ items: [T(`tuLinhDan`)] }, { items: [T(`chieuTaiDan`)] }, { items: [T(`kyDuyenThiem`)] }, { items: [T(`boiLuanDan`, 2)] }];
  return Array.from({ length: 30 }, (t2, n2) => {
    let r2 = n2 + 1, i2 = r2 * 100;
    return r2 === 30 ? { need: i2, reward: { khoa: 30, items: [T(`tuLinhDan`), ...l.filter((e3) => e3.src.by === `pass` && !e3.src.premium && !e3.src.dx).map((e3) => T(y(e3.id))), T(`linhThachLenh`)] } } : r2 % 10 == 0 ? { need: i2, reward: { khoa: 30, items: [T(`tuLinhDan`), T(`chieuTaiDan`)] } } : r2 % 5 == 0 ? { need: i2, reward: { khoa: 10, items: [T(`vanThuHuong`, 2)] } } : { need: i2, reward: e2[n2 % e2.length] };
  });
}
var ui = [`kim`, `moc`, `thuy`, `hoa`, `tho`].map((e2) => T(`gem_${e2}_2`)), di = (e2) => l.flatMap((t2) => t2.src.by === `event` && t2.src.ev === e2 ? [{ cost: t2.src.cost, give: { items: [T(y(t2.id))] }, limit: 1 }] : []), fi = (e2) => [...di(e2), { cost: 100, give: { items: [T(`kyDuyenThiem`)] }, limit: 20 }, { cost: 100, give: { items: [T(`vanThuHuong`)] }, limit: 20 }, { cost: 120, give: { items: [T(`boiLuanDan`, 5)] }, limit: 10 }, { cost: 200, give: { khoa: 60 }, limit: 5 }, { cost: 600, give: { items: [T(`hoaTuongHop`)] }, limit: 1 }], k = `tranhBaLenhPhu`;
function A(e2, t2) {
  let n2 = e2.slice(2), r2 = tt[e2], i2 = l.filter((t3) => t3.src.by === `rank` && t3.src.ev === e2 && Bt.includes(t3.slot)).map((e3) => T(y(e3.id)));
  return [{ upTo: 1, reward: { khoa: 2e3, items: [T(y(`khung${n2}Kim`)), T(y(`khung${n2}Dong`)), T(C(t2)), T(k, 300), ...r2 ? [T(y(r2))] : [], ...i2] } }, { upTo: 3, reward: { khoa: 1200, items: [T(y(`khung${n2}Ngoc`)), T(y(`khung${n2}Dong`)), T(C(`tranhBaKiet`)), T(k, 200)] } }, { upTo: 10, reward: { khoa: 600, items: [T(y(`khung${n2}Dong`)), T(C(`tranhBaKiet`)), T(k, 120), T(`hoPhuThach`, 5)] } }, { upTo: 50, reward: { khoa: 300, items: [T(k, 60), T(`hoPhuThach`, 3)] } }, { upTo: 100, reward: { khoa: 150, items: [T(k, 30), T(`cuongHoaThach`, 30)] } }];
}
function pi() {
  let e2 = A(`ktThienKieu`, `thienHaNhat`);
  return [...[[1, `hopThanKhi`, 3], [2, `hopThanKhi`, 2], [3, `hopThanKhi`, 1], [4, `hopTienKhi`, 3], [5, `hopTienKhi`, 2], [10, `hopTienKhi`, 1], [50, `hopThienKhi`, 3]].map(([t2, n2, r2]) => {
    let i2 = e2.find((e3) => e3.upTo >= t2);
    return { upTo: t2, reward: { ...i2.reward, items: [...i2.reward.items, T(n2, r2)] } };
  }), ...e2.filter((e3) => e3.upTo > 50)];
}
var mi = [10, 6, 4, 2, 0], hi = (e2) => [{ upTo: 1, reward: { khoa: 1500, items: [T(C(e2)), T(k, 400), T(`linhThachLenh`)] } }, { upTo: 3, reward: { khoa: 900, items: [T(k, 240), T(`kyDuyenThiem`, 20)] } }, { upTo: 10, reward: { khoa: 450, items: [T(k, 120), T(`kyDuyenThiem`, 10)] } }, { upTo: 50, reward: { khoa: 150, items: [T(k, 40)] } }, { upTo: 100, reward: { items: [T(k, 15)] } }], gi = (e2, t2 = true) => [{ upTo: 1, reward: { khoa: 500, items: [T(C(e2)), T(k, 120)] } }, { upTo: 3, reward: { khoa: 300, items: [T(k, 80)] } }, { upTo: 10, reward: { khoa: 150, items: [T(k, 50)] } }, { upTo: 50, reward: { khoa: 60, items: [T(k, 20)] } }, { upTo: 100, reward: { items: [T(k, 10)] } }].map((e3, n2) => t2 && mi[n2] ? { ...e3, reward: { ...e3.reward, items: [...e3.reward.items, T(`thanThuAn`, mi[n2])] } } : e3), _i = [{ id: `ktThienKieu`, kind: `rank`, name: `Thiên Kiêu Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, desc: `Bảng lớn nhất: đua lực chiến lúc chốt 22:00 ngày thứ 8. Hạng 1 nhận ngoại trang Cửu Thiên Đế Bào, khung Kim, danh hiệu Thiên Hạ Đệ Nhất và 3 Thần Khí Hạp (tự chọn thần khí); hạng 2–3 Thần Khí Hạp, hạng 4–10 Tiên Khí Hạp, hạng 11–50 Thiên Khí Hạp.`, rank: { by: `power`, min: 1, top: pi() } }, { id: `ktDangTien`, kind: `rank`, name: `Đăng Tiên Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, desc: `Đua cấp độ (cảnh giới → tầng → Đạo Hạnh → tu vi) lúc chốt. Hạng 1 nhận ngoại trang Đăng Tiên Vũ Y, khung Kim và danh hiệu Đăng Tiên Đệ Nhất.`, rank: { by: `level`, min: 15, top: A(`ktDangTien`, `dangTienNhat`) } }, { id: `ktNguKiem`, kind: `rank`, name: `Ngự Kiếm Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, desc: `Đua cấp phi kiếm lúc chốt (kiếm từ cấp 5 mới có tên).`, rank: { by: `sword`, min: 5, top: A(`ktNguKiem`, `nguKiemNhat`) } }, { id: `ktThanBinh`, kind: `rank`, name: `Thần Binh Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, count: `refine`, desc: `Đua điểm tinh luyện trong khung: mỗi lần thử lên ★n tính n điểm, cả Thần Luyện ★11–20 (ít nhất 20 điểm).`, rank: { min: 20, top: A(`ktThanBinh`, `thanBinhNhat`) } }, { id: `ktLinhThu`, kind: `rank`, name: `Vạn Thú Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, desc: `Đua thú lực của linh thú mạnh nhất lúc chốt.`, rank: { by: `pet`, min: 1, top: A(`ktLinhThu`, `vanThuNhat`) } }, { id: `ktLuanKiem`, kind: `rank`, name: `Luận Kiếm Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, count: `arenaWin`, desc: `Đua số trận thắng ở Luận Kiếm Đài trong khung (ít nhất 5 trận).`, rank: { min: 5, top: A(`ktLuanKiem`, `luanKiemNhat`) } }, { id: `ktSanVuong`, kind: `rank`, name: `Săn Vương Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, count: `boss`, desc: `Đua số Yêu Vương hạ trong cả tuần khai mở (Yêu Vương bãi, Yêu Vương thế giới, Yêu Vương bí cảnh; Yêu Vương thấp hơn bạn quá 8 cấp không tính; ít nhất 5).`, rank: { min: 5, top: A(`ktSanVuong`, `sanVuongNhat`) } }, { id: `ktTongMon`, kind: `rank`, name: `Tông Môn Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, desc: `Đua kinh nghiệm tông môn lúc chốt (từ cấp 2). Thưởng phát cho mọi thành viên đã ở tông ít nhất 24 giờ lúc chốt, theo hạng của tông; tông hạng 1 nhận nền Tông Môn Bá Chủ.`, rank: { by: `guild`, min: 2e3, top: [{ upTo: 1, reward: { khoa: 1e3, items: [T(y(`nenTongMonBaChu`)), T(C(`tongMonBaChu`)), T(k, 150)] } }, { upTo: 3, reward: { khoa: 600, items: [T(k, 100), T(`hoPhuThach`, 3)] } }, { upTo: 10, reward: { khoa: 300, items: [T(k, 50)] } }] } }, { id: `ktTranBao`, kind: `rank`, name: `Trân Bảo Bảng`, art: `art/ev-duatop`, open: { from: 1, to: 8 }, count: `spend`, desc: `Đua Tiên Ngọc thường đã tiêu ở mọi chỗ trong trò chơi (Trân Bảo Các, Kỳ Duyên Các, Lễ Hội Tháng, Đạo Hỏa…) trong tuần khai mở, ít nhất 500 Tiên Ngọc. Mua ở Thương Hội không tính, Tiên Ngọc thu từ bán ở Thương Hội bị trừ lại; Tiên Ngọc khoá không tính.`, rank: { min: 500, top: A(`ktTranBao`, `tranBaoChu`) } }, { id: `tuanSanVuong`, kind: `rank`, name: `Săn Vương Tuần`, art: `art/ev-duatop`, weekly: [1, 2, 3, 4, 5, 6], count: `boss`, desc: `Đua số Yêu Vương hạ từ Thứ 2 tới hết Thứ 7, tuần nào cũng có (Yêu Vương thấp hơn bạn quá 8 cấp không tính). 100 hạng đầu nhận Tranh Bá Lệnh Phù và Tiên Ngọc khoá, 50 hạng đầu thêm Thần Thú Ấn (hạng 1 được 10), hạng 1 thêm danh hiệu Săn Vương Tuần Quán; cần ít nhất 5 Yêu Vương.`, rank: { min: 5, top: gi(`tuanSanVuong`) } }, { id: `tuanThanBinh`, kind: `rank`, name: `Thần Binh Tuần`, art: `art/ev-duatop`, weekly: [1, 2, 3, 4, 5, 6], count: `refine`, desc: `Đua điểm tinh luyện từ Thứ 2 tới hết Thứ 7: mỗi lần thử lên ★n tính n điểm, cả Thần Luyện ★11–20; tuần nào cũng có. 50 hạng đầu nhận Thần Thú Ấn (hạng 1 được 10), hạng 1 thêm danh hiệu Thần Binh Tuần Quán. Cần ít nhất 20 điểm.`, rank: { min: 20, top: gi(`tuanThanBinh`) } }, { id: `tuanTranBao`, kind: `rank`, name: `Trân Bảo Tuần`, art: `art/ev-duatop`, weekly: [1, 2, 3, 4, 5, 6], count: `spend`, desc: `Đua Tiên Ngọc thường đã tiêu ở mọi chỗ trong trò chơi (Trân Bảo Các, Kỳ Duyên Các, Lễ Hội Tháng, Gia Viên…) từ Thứ 2 tới hết Thứ 7, tuần nào cũng có. Mua ở Thương Hội không tính, Tiên Ngọc thu từ bán ở Thương Hội (cả 7 ngày trước khi bảng mở) bị trừ lại; Tiên Ngọc khoá không tính. Hạng 1 nhận danh hiệu Trân Bảo Tuần Quán và được dựng tượng ở Lạc Phong Trấn cả tuần sau. Cần ít nhất 1.000 Tiên Ngọc.`, rank: { min: 1e3, top: hi(`tuanTranBao`) } }, { id: `tuanTuLuyen`, kind: `rank`, name: `Tu Luyện Tuần`, art: `art/ev-duatop`, weekly: [1, 2, 3, 4, 5, 6], count: `tuLuyen`, desc: `Đua số lần tẩy Thể Phách, thử đột phá Mạch Cảnh và Thỉnh Thần từ Thứ 2 tới hết Thứ 7 (lượt miễn phí và lần hỏng cũng tính), tuần nào cũng có. 50 hạng đầu nhận Thần Thú Ấn (hạng 1 được 10), hạng 1 thêm danh hiệu Tu Luyện Tuần Quán. Cần ít nhất 20 lần.`, rank: { min: 20, top: gi(`tuanTuLuyen`) } }];
function vi(e2, t2) {
  let n2 = (t3) => l.filter((n3) => n3.src.by === `rank` && n3.src.ev === e2 && n3.src.top === t3).map((e3) => T(y(e3.id))), r2 = n2(10);
  return [{ upTo: 1, reward: { khoa: 2e3, items: [...n2(1), ...r2, T(C(t2)), T(k, 300)] } }, { upTo: 3, reward: { khoa: 1200, items: [...r2, T(C(`tranhBaKiet`)), T(k, 200)] } }, { upTo: 10, reward: { khoa: 600, items: [...r2, T(C(`tranhBaKiet`)), T(k, 120), T(`hoPhuThach`, 5)] } }, ...A(e2, t2).filter((e3) => e3.upTo > 10)];
}
var yi = { from: 7, to: 14 }, bi = [{ id: `pvSatThan`, kind: `rank`, name: `Sát Thần Bảng`, art: `art/ev-duatop`, open: yi, count: `warKill`, desc: `Đua số địch hạ ở Chính Tà Chi Chiến từ ngày 7 tới 22:00 ngày 14 (hạ lại cùng một người trong 30 giây không tính; ít nhất 10). Hạng 1 nhận trọn bộ Bá Vương — ngoại trang Bá Vương Trĩ Linh, Luân Ảnh Chiến Kỳ, Linh Khí Hổ Phù — và danh hiệu Sát Thần Đệ Nhất; cả 10 hạng đầu nhận Linh Khí Chiến Cổ.`, rank: { min: 10, top: vi(`pvSatThan`, `satThanNhat`) } }, { id: `pvPhongHoa`, kind: `rank`, name: `Phong Hoa Bảng`, art: `art/ev-duatop`, open: yi, desc: `Đua điểm Tàng Phẩm (Ngoại Quan và chân dung đã mở) lúc chốt 22:00 ngày 14, ít nhất 20 điểm. Hạng 1 nhận trọn bộ Khổng Tước — ngoại trang Song Nhãn Hoa Linh, Luân Ảnh Khai Bình, Linh Khí Sơn Hà Xã Tắc Đồ — và danh hiệu Phong Hoa Tuyệt Đại; cả 10 hạng đầu nhận ngoại trang Điểm Thúy Mai Thoa.`, rank: { by: `cos`, min: 20, top: vi(`pvPhongHoa`, `phongHoaNhat`) } }, { id: `pvBinhTrieu`, kind: `rank`, name: `Bình Triều Bảng`, art: `art/ev-duatop`, open: yi, count: `tidePts`, desc: `Đua điểm Thú Triều cộng dồn mọi đợt từ ngày 7 tới 22:00 ngày 14 (quái triều 1 điểm, góp sức hạ Thú Vương 10 điểm; ít nhất 100). Hạng 1 nhận trọn bộ Định Hải — ngoại trang Ngư Vượt Long Môn, Luân Ảnh Bình Triều Hải Luân, Linh Khí Hao Thiên Khuyển — và danh hiệu Bình Triều Đệ Nhất; cả 10 hạng đầu nhận Linh Khí Pháp Loa.`, rank: { min: 100, top: vi(`pvBinhTrieu`, `binhTrieuNhat`) } }, { id: `ktTranYeu`, kind: `rank`, name: `Trấn Yêu Bảng`, art: `art/ev-duatop`, open: yi, desc: `Đua tầng Trấn Yêu Tháp cao nhất đã qua một mình lúc chốt 22:00 ngày 14 (từ tầng 10). Hạng 1 nhận ngoại trang Trấn Yêu Thiên Sư, khung Kim và danh hiệu Trấn Yêu Đệ Nhất.`, rank: { by: `tower`, min: 10, top: A(`ktTranYeu`, `tranYeuNhat`) } }], xi = (e2) => [{ upTo: 1, reward: { khoa: 1e3, items: [T(C(e2)), T(k, 240), T(`hopTienKhi`)] } }, { upTo: 3, reward: { khoa: 600, items: [T(k, 160), T(`hopBoTrang`)] } }, { upTo: 10, reward: { khoa: 300, items: [T(k, 100), T(`hopThienKhi`)] } }, { upTo: 50, reward: { khoa: 120, items: [T(k, 40)] } }, { upTo: 100, reward: { items: [T(k, 20)] } }], Si = [{ need: 1, reward: { khoa: 20, items: [T(`tuLinhDan`, 2)] } }, { need: 2, reward: { items: [T(`boiLuanDan`, 3)] } }, { need: 3, reward: { khoa: 30, items: [T(`chieuTaiDan`)] } }, { need: 4, reward: { items: [T(`kyDuyenThiem`), T(`boiLuanDan`, 2)] } }, { need: 5, reward: { khoa: 40, items: [T(`tuLinhDan`, 2)] } }, { need: 6, reward: { khoa: 30, items: [T(`kyDuyenThiem`)] } }, { need: 7, reward: { khoa: 80, items: [T(`vanThuHuong`, 2)] } }], Ci = { DaiThua: { by: `dv`, min: 1, what: `Vực Cấp Đạo Vực (bằng Vực Cấp thì cảnh giới cao hơn xếp trên), cần Vực Cấp 1 trở lên` }, DoKiep: { by: `lk`, min: 1, what: `số kiếp Lôi Kiếp đã qua (bằng kiếp thì cảnh giới cao hơn xếp trên), cần qua ít nhất 1 kiếp` }, ChanTien: { by: `tt`, min: 1, what: `điểm Tinh Tú Đồ (sao đã thắp × 1.000 + Tinh Lực; bằng điểm thì cảnh giới cao hơn xếp trên), cần thắp ít nhất 1 sao` }, KimTien: { by: `dq`, min: 1, what: `Quả Vị Đạo Quả (bằng Quả Vị thì cảnh giới cao hơn xếp trên), cần Quả Vị 1 trở lên` } }, wi = Tn.flatMap(({ realm: t2, key: n2, title: r2 }) => {
  let i2 = e[t2], a2 = i2.openDay ?? 1, o2 = Ci[n2];
  return [{ id: gt(n2), kind: `login`, name: `Phá Phong ${i2.name} — Đăng nhập`, short: `Phá Phong ${i2.name}`, art: `art/ev-phongan`, open: { from: a2, to: a2 + 9, at: `23:59` }, desc: `Thiên Đạo gỡ phong ấn ${i2.name}: mỗi ngày đăng nhập nhận một phần quà, đủ 7 ngày. Lễ Bao Phá Phong ${i2.name} bán ngay trong trang này, mỗi người một lần.`, tiers: Si }, { id: `${gt(n2)}Top`, kind: `rank`, name: `Phá Phong ${i2.name} — Tranh Bá`, art: `art/ev-phongan`, open: { from: a2, to: a2 + 6 }, desc: o2 ? `Đua ${o2.what} — chốt 22:00 ngày thứ ${a2 + 6} của máy chủ. Hạng 1 nhận danh hiệu ${i2.name} Đệ Nhất và Tiên Khí Hạp; 10 hạng đầu có hạp trang bị, 100 hạng đầu có Tranh Bá Lệnh Phù.` : `Đua cấp độ (cảnh giới → tầng → Đạo Hạnh → tu vi) lúc chốt 22:00 ngày thứ ${a2 + 6} của máy chủ, cần từ ${e[t2 - 1].name} trở lên. Hạng 1 nhận danh hiệu ${i2.name} Đệ Nhất và Tiên Khí Hạp; 10 hạng đầu có hạp trang bị, 100 hạng đầu có Tranh Bá Lệnh Phù.`, rank: o2 ? { by: o2.by, min: o2.min, top: xi(r2) } : { by: `level`, min: (t2 - 1) * 9, top: xi(r2) } }];
}), Ti = (e2) => [{ upTo: 1, reward: { khoa: 1e3, items: [T(C(e2)), T(k, 240)] } }, { upTo: 3, reward: { khoa: 600, items: [T(k, 160)] } }, { upTo: 10, reward: { khoa: 300, items: [T(k, 100)] } }, { upTo: 50, reward: { khoa: 120, items: [T(k, 40)] } }, { upTo: 100, reward: { items: [T(k, 20)] } }], Ei = (e2) => e2.map(([e3, t2, n2]) => ({ need: e3, reward: { khoa: t2, items: [T(k, n2)] } })), Di = [1, 2, 3, 4, 5, 6], Oi = Ei([[100, 50, 20], [300, 100, 40], [1e3, 350, 120], [3e3, 1e3, 400]]), ki = Ei([[30, 30, 10], [100, 70, 30], [300, 200, 80], [1e3, 600, 250]]), Ai = Ei([[20, 20, 10], [60, 40, 20], [120, 60, 30], [240, 120, 60]]), ji = Ei([[10, 60, 30], [30, 120, 60], [60, 240, 120], [120, 480, 240]]), Mi = (e2, t2, n2, r2, i2, a2) => ({ id: e2, kind: `rank`, name: t2, art: `art/ev-duatop`, weekly: Di, cycle: { n: 4, at: n2 }, count: r2, desc: a2, rank: { min: i2, top: Ti(e2) } }), Ni = (e2, t2, n2, r2, i2, a2) => ({ id: e2.replace(/^tuan/, `tich`), kind: `task`, name: `${t2} · Mốc tích luỹ`, short: t2, art: `art/ev-duatop`, weekly: Di, cycle: { n: 4, at: n2 }, count: r2, tiers: i2, desc: `Mốc tích luỹ của ${t2} (cùng tuần, Thứ 2 tới hết Thứ 7): ${a2} đủ ${i2.map((e3) => String(e3.need).replace(/\B(?=(\d{3})+$)/g, `.`)).join(` / `)} nhận Tiên Ngọc khoá và Tranh Bá Lệnh Phù. Đếm lại từ đầu mỗi đợt.` }), j = `100 hạng đầu nhận Tranh Bá Lệnh Phù, 50 hạng đầu thêm Tiên Ngọc khoá`, Pi = [Mi(`tuanBoiLinh`, `Bồi Linh Tuần`, [0], `boiLinh`, 100, `Tuần Linh Thú: đua số Bồi Linh Đan đã dùng để Bồi Linh cho linh thú từ Thứ 2 tới hết Thứ 7. Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Bồi Linh Tuần Quán. Cần ít nhất 100 viên.`), Mi(`tuanVanThu`, `Vạn Thú Tuần`, [0], `thuDraw`, 30, `Tuần Linh Thú: đua số lượt rút Vạn Thú Đàn từ Thứ 2 tới hết Thứ 7 (lượt miễn phí và lượt bằng Tiên Ngọc khoá cũng tính). Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Vạn Thú Tuần Quán. Cần ít nhất 30 lượt.`), Mi(`tuanOnKiem`, `Ôn Kiếm Tuần`, [1], `onKiem`, 100, `Tuần Phi Kiếm: đua số Ôn Kiếm Thạch đã dùng để Ôn Kiếm từ Thứ 2 tới hết Thứ 7. Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Ôn Kiếm Tuần Quán. Cần ít nhất 100 viên.`), Mi(`tuanThienKieu`, `Thiên Kiêu Tuần`, [1], `powerUp`, 1e3, `Tuần Phi Kiếm: đua lực chiến tăng thêm từ Thứ 2 tới hết Thứ 7 — mỗi lần nâng cấp thành công đẩy lực chiến vượt mức cao nhất của bạn trong tuần thì phần vượt được tính. Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Thiên Kiêu Tuần Quán. Cần ít nhất 1.000.`), Mi(`tuanThangTinh`, `Thăng Tinh Tuần`, [2], `cosStar`, 20, `Tuần Phong Hoa: đua số Thải Vân Cẩm đã dùng để Thăng Tinh Ngoại Quan từ Thứ 2 tới hết Thứ 7. Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Thăng Tinh Tuần Quán. Cần ít nhất 20 tấm.`), Mi(`tuanKyDuyen`, `Kỳ Duyên Tuần`, [2], `kdDraw`, 30, `Tuần Phong Hoa: đua số lượt Xin Xăm và Túi Mù ở Kỳ Duyên Các từ Thứ 2 tới hết Thứ 7 (lượt miễn phí và lượt bằng Tiên Ngọc khoá cũng tính). Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Kỳ Duyên Tuần Quán. Cần ít nhất 30 lượt.`), Mi(`tuanBoiLuan`, `Bồi Luân Tuần`, [3], `boiLuan`, 100, `Tuần Mệnh Luân: đua số Bồi Luân Đan đã dùng để Bồi Luân từ Thứ 2 tới hết Thứ 7. Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Bồi Luân Tuần Quán. Cần ít nhất 100 viên.`), Mi(`tuanLuyenNgoc`, `Luyện Ngọc Tuần`, [3], `hongMong`, 10, `Mở cùng tuần với Bồi Luân Tuần: đua số Hồng Mông Tinh đã dùng để luyện ngọc khảm ở Lò rèn từ Thứ 2 tới hết Thứ 7. Chỉ tính lần luyện ra viên liên kết — viên bán được ở Thương Hội không tính. Bảng luân phiên — mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Luyện Ngọc Tuần Quán. Cần ít nhất 10 viên.`)], Fi = $e(Me), Ii = { every: 4, at: 0, span: 1, from: Fi }, Li = Ei([[50, 50, 20], [150, 100, 40], [500, 350, 120], [1500, 1e3, 400]]), Ri = [{ id: `tuanLoiKiep`, kind: `rank`, name: `Lôi Kiếp Tuần`, art: `art/ev-duatop`, weekly: [0, 1, 2, 3, 4, 5, 6], rotate: Ii, count: `lkTuy`, desc: `Đua số Lôi Tủy đã dùng để Tôi Lôi Thể trong tuần (Thứ 2 tới hết Chủ Nhật), mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Lôi Kiếp Tuần Quán. Cần ít nhất 50 Lôi Tủy.`, rank: { min: 50, top: Ti(`tuanLoiKiep`) } }, { id: `tichLoiKiep`, kind: `task`, name: `Lôi Kiếp Tuần · Mốc tích luỹ`, short: `Lôi Kiếp Tuần`, art: `art/ev-duatop`, weekly: [0, 1, 2, 3, 4, 5, 6], rotate: Ii, count: `lkTuy`, tiers: Li, desc: `Mốc tích luỹ của Lôi Kiếp Tuần (cùng tuần): dùng đủ ${Li.map((e2) => String(e2.need).replace(/\B(?=(\d{3})+$)/g, `.`)).join(` / `)} Lôi Tủy để Tôi Lôi Thể nhận Tiên Ngọc khoá và Tranh Bá Lệnh Phù. Đếm lại từ đầu mỗi đợt.` }], zi = { every: 4, at: 2, span: 1, from: Fi }, Bi = Ei([[150, 50, 20], [450, 100, 40], [1500, 350, 120], [4500, 1e3, 400]]), Vi = [{ id: `tuanTinhTu`, kind: `rank`, name: `Tinh Tú Tuần`, art: `art/ev-duatop`, weekly: [0, 1, 2, 3, 4, 5, 6], rotate: zi, count: `ttTuy`, desc: `Đua số Tinh Tủy đã dùng để nâng Tinh Lực trong tuần (Thứ 2 tới hết Chủ Nhật), mỗi 4 tuần mở một lần. ${j}, hạng 1 thêm danh hiệu Tinh Tú Tuần Quán. Cần ít nhất 150 Tinh Tủy.`, rank: { min: 150, top: Ti(`tuanTinhTu`) } }, { id: `tichTinhTu`, kind: `task`, name: `Tinh Tú Tuần · Mốc tích luỹ`, short: `Tinh Tú Tuần`, art: `art/ev-duatop`, weekly: [0, 1, 2, 3, 4, 5, 6], rotate: zi, count: `ttTuy`, tiers: Bi, desc: `Mốc tích luỹ của Tinh Tú Tuần (cùng tuần): dùng đủ ${Bi.map((e2) => String(e2.need).replace(/\B(?=(\d{3})+$)/g, `.`)).join(` / `)} Tinh Tủy để nâng Tinh Lực nhận Tiên Ngọc khoá và Tranh Bá Lệnh Phù. Đếm lại từ đầu mỗi đợt.` }], Hi = [Ni(`tuanBoiLinh`, `Bồi Linh Tuần`, [0], `boiLinh`, Oi, `dùng Bồi Linh Đan`), Ni(`tuanVanThu`, `Vạn Thú Tuần`, [0], `thuDraw`, ki, `rút Vạn Thú Đàn`), Ni(`tuanOnKiem`, `Ôn Kiếm Tuần`, [1], `onKiem`, Oi, `dùng Ôn Kiếm Thạch`), Ni(`tuanThangTinh`, `Thăng Tinh Tuần`, [2], `cosStar`, Ai, `dùng Thải Vân Cẩm`), Ni(`tuanKyDuyen`, `Kỳ Duyên Tuần`, [2], `kdDraw`, ki, `rút Xin Xăm / Túi Mù`), Ni(`tuanBoiLuan`, `Bồi Luân Tuần`, [3], `boiLuan`, Oi, `dùng Bồi Luân Đan`), Ni(`tuanLuyenNgoc`, `Luyện Ngọc Tuần`, [3], `hongMong`, ji, `dùng Hồng Mông Tinh luyện ra ngọc liên kết`)];
function Ui(e2) {
  let [t2, n2] = e2.split(`-`).map(Number), r2 = new Date(Date.UTC(t2, n2, 0)).getUTCDate(), i2 = l.find((t3) => t3.fest === e2 && t3.src.by === `rank`), a2 = be.find((t3) => t3.fest === e2), o2 = i2 ? [T(y(i2.id))] : [], s2 = a2 ? [T(st(a2.id))] : [];
  return { id: Tt(e2), kind: `rank`, name: `Lễ Hội Bảng`, art: `art/ev-duatop`, from: `${e2}-01 00:00`, to: `${e2}-${r2} 23:59`, count: `festSpend`, desc: `Đua Tiên Ngọc thường đã tiêu ở Lễ Hội Tháng và Vạn Bảo Rương trong tháng (mua điểm, lượt rút, ô Cửu Cung, bước Linh Bàn, rương sự kiện; lễ bao Kim Phiếu tính 1 Kim Phiếu = 5 Tiên Ngọc), cần ít nhất 3.000. Tiên Ngọc khoá và điểm hoạt động không tính. Tiên Ngọc thu từ bán ở Thương Hội (cả 7 ngày trước khi bảng mở) bị trừ lại. Hạng 1 nhận ngoại trang Độc Tôn ${i2?.name ?? ``} và vật cưỡi ${a2?.name ?? ``}, hạng 2–3 nhận vật cưỡi; 10 hạng đầu có danh hiệu, 50 hạng đầu có Tiên Ngọc khoá.`, rank: { min: 3e3, top: [{ upTo: 1, reward: { khoa: 1e3, items: [...o2, ...s2, T(C(`leHoiChiChu`))] } }, { upTo: 3, reward: { khoa: 600, items: [...s2, T(C(`leHoiThuongKhach`))] } }, { upTo: 10, reward: { khoa: 300, items: [T(C(`leHoiThuongKhach`))] } }, { upTo: 50, reward: { khoa: 120 } }] } };
}
var Wi = [{ need: 1e3, reward: { khoa: 50, items: [T(`kyDuyenThiem`, 7)] } }, { need: 3e3, reward: { items: [T(`vanThuHuong`, 10), T(`boiLinhDan`, 30)] } }, { need: 6e3, reward: { items: [T(`thanThuAn`, 4), T(`thaiVanCam`, 17)] } }, { need: 1e4, hero: true, reward: { items: [T(C(`ttNguyetKhach`)), T(`thuHonThach`, 5), T(`vanThuHuong`, 36)] } }, { need: 2e4, reward: { khoa: 500, items: [T(`boiLinhDan`, 100), T(`onKiemThach`, 70), T(`boiLuanDan`, 70)] } }, { need: 35e3, hero: true, reward: { items: [T(C(`ttNguyetTon`)), T(`thanThuAn`, 20), T(`vanThuHuong`, 100)] } }, { need: 6e4, reward: { items: [T(`thaiVanCam`, 150), T(`kyDuyenThiem`, 150)] } }, { need: 1e5, reward: { khoa: 2e3, items: [T(`thuHonThach`, 12), T(`vanThuHuong`, 120), T(`thanThuAn`, 15), T(`gem_hamTran_3`)] } }, { need: 15e4, reward: { items: [T(`boiLinhDan`, 400), T(`onKiemThach`, 400), T(`boiLuanDan`, 400)] } }, { need: 25e4, hero: true, reward: { khoa: 5e3, items: [T(C(`ttVanKim`)), T(`thanThuAn`, 60), T(`kyDuyenThiem`, 150), T(`vanThuHuong`, 450)] } }], Gi = [{ need: 1e3, reward: { khoa: 50, items: [T(`kyDuyenThiem`, 10)] } }, { need: 3e3, reward: { items: [T(`vanThuHuong`, 15), T(`boiLinhDan`, 30)] } }, { need: 6e3, reward: { items: [T(`thanThuAn`, 8), T(`thaiVanCam`, 21)] } }, ...Wi.slice(3)], Ki = Array.from({ length: 14 }, (e2, t2) => new Date(Date.UTC(2026, 10 + t2, 1)).toISOString().slice(0, 7)), qi = { "2026-11": `2026-11-05 00:00`, "2027-02": `2027-02-15 00:00` }, Ji = { "2027-01": `2027-01-29 23:59` };
function Yi(e2) {
  let [t2, n2] = e2.split(`-`).map(Number), r2 = new Date(Date.UTC(t2, n2, 0)).getUTCDate();
  return { id: Nt(e2), kind: `spend`, name: `Tiêu Tiên Ngọc Tháng`, short: `Tiêu Tiên Ngọc`, art: `art/ev-khaimotieu`, ...Ye(qi[e2] ?? `${e2}-01 00:00`, Ji[e2] ?? `${e2}-${r2} 23:59`), desc: `Tiêu Tiên Ngọc thường ở bất cứ đâu trong tháng (Trân Bảo Các, Kỳ Duyên Các, Lễ Hội Tháng, góp Tiên Ngọc cho tông, Đạo Hỏa…) — đạt mốc là nhận quà. Mốc 10.000, 35.000 và 250.000 có danh hiệu 30 ngày, tháng sau đạt lại thì gia hạn; tháng có khung và nền riêng thì mốc 35.000 tặng khung, mốc 250.000 tặng nền — chỉ có trong tháng đó. Cùng số tiêu vẫn tính vào Tích Tiêu Tuần. Tiên Ngọc khoá không tính; Tiên Ngọc thu về khi bán ở Thương Hội bị trừ lại.`, tiers: (e2 === `2026-11` ? Gi : Wi).map((t3) => {
    let n3 = l.filter((n4) => n4.src.by === `acc` && n4.src.ev === Nt(e2) && n4.src.need === t3.need);
    return n3.length ? { ...t3, reward: { ...t3.reward, items: [...t3.reward.items ?? [], ...n3.map((e3) => T(y(e3.id)))] } } : t3;
  }) };
}
var Xi = [{ need: 15e6, reward: { items: [T(`boiLuanDan`, 300), T(`kyDuyenThiem`, 100), T(`linhThachLenh`, 2)] } }, { need: 2e7, reward: { items: [T(`onKiemThach`, 300), T(`vanThuHuong`, 100), T(`linhThachLenh`, 2)] } }];
function Zi(e2) {
  return [{ need: 5e4, reward: { items: [T(`kyDuyenThiem`, 3)] } }, { need: 1e5, hero: true, reward: { items: [T(C(e2[0])), T(`vanThuHuong`, 3)] } }, { need: 3e5, reward: { items: [T(`kyDuyenThiem`, 15)] } }, { need: 5e5, hero: true, reward: { items: [T(C(e2[1])), T(`thanThuAn`, 5), T(`vanThuHuong`, 5)] } }, { need: 1e6, reward: { items: [T(`vanThuHuong`, 30)] } }, { need: 2e6, hero: true, reward: { items: [T(C(e2[2])), T(`linhThachLenh`), T(`kyDuyenThiem`, 30)] } }, { need: 3e6, reward: { items: [T(`boiLuanDan`, 80), T(`vanThuHuong`, 30)] } }, { need: 5e6, reward: { items: [T(`onKiemThach`, 120), T(`kyDuyenThiem`, 50), T(`thanThuAn`, 10)] } }, { need: 1e7, reward: { khoa: 400, items: [T(`boiLinhDan`, 300), T(`vanThuHuong`, 100), T(`linhThachLenh`), T(`gem_hamTran_3`), T(`gem_thanhDong_3`)] } }, ...Xi].map((e3) => ({ ...e3, reward: Pe(e3.reward) }));
}
var Qi = Array.from({ length: 11 }, (e2, t2) => new Date(Date.UTC(2027, 1 + t2, 1)).toISOString().slice(0, 7)), $i = { "2027-02": `2027-02-15 00:00` };
function ea(e2) {
  let [t2, n2] = e2.split(`-`).map(Number), r2 = new Date(Date.UTC(t2, n2, 0)).getUTCDate();
  return { id: `tichDuyen${e2.replace(`-`, ``)}`, kind: `topup`, name: `Tích Duyên Tháng`, art: `art/ev-tichduyen`, ...Ye($i[e2] ?? `${e2}-01 00:00`, `${e2}-${r2} 23:59`), desc: `Tổng Tiên Ngọc đã thỉnh trong tháng đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 500, 2.500 và 10.000 Tiên Ngọc có danh hiệu 30 ngày, tháng sau đạt lại thì gia hạn.`, tiers: Zi([`tdNguyetKhach`, `tdNguyetTon`, `tdNguyetChu`]) };
}
function ta(e2) {
  return [{ need: 2e4, reward: { khoa: 50, items: [T(`boiLuanDan`, 8)] } }, { need: 1e5, reward: { khoa: 100, items: [T(`hopThienKhi`)] } }, { need: 3e5, hero: true, reward: { khoa: 150, items: [T(Vt(e2)), T(`thaiVanCam`, 40)] } }, { need: 5e5, reward: { items: [T(`hopBoTrang`), T(`kyDuyenThiem`, 18)] } }, { need: 1e6, reward: { khoa: 500, items: [T(`hopBoTrang`, 2), T(`boiLuanDan`, 150)] } }, { need: 2e6, reward: { items: [T(`boiLinhDan`, 500)] } }, { need: 3e6, reward: { items: [T(`onKiemThach`, 550)] } }, { need: 5e6, reward: { khoa: 1e3, items: [T(`vanThuHuong`, 150), T(`kyDuyenThiem`, 50), T(`gem_hamTran_3`), T(`gem_thanhDong_3`)] } }, { need: 8e6, reward: { items: [T(`thanThuAn`, 100)] } }, { need: 1e7, reward: { khoa: 2e3, items: [T(`boiLinhDan`, 400), T(`onKiemThach`, 400), T(`vanThuHuong`, 100), T(`thanKhiTinh`, 10), T(`gem_thienVong_3`), T(`gem_amHuyet_3`)] } }, { need: 15e6, reward: { khoa: 2e3, items: [T(`boiLuanDan`, 400), T(`onKiemThach`, 300), T(`kyDuyenThiem`, 100), T(`linhThachLenh`, 2), T(`gem_voTuong_3`), T(`gem_dinhSon_3`)] } }, { need: 2e7, reward: { khoa: 2e3, items: [T(`boiLinhDan`, 400), T(`boiLuanDan`, 300), T(`vanThuHuong`, 100), T(`linhThachLenh`, 2), T(`gem_hamTran_3`), T(`gem_thanhDong_3`)] } }].map((e3) => ({ ...e3, reward: Pe(e3.reward) }));
}
var na = { ttNguyetKhach: `tlHaoKhach`, ttNguyetTon: `tlHaoTon`, ttVanKim: `tlVanKim` }, ra = `Thiên Liệt · Tứ Kiếp`, ia = (e2) => `${p(Me, e2)} 23:59`, aa = [{ id: `tlLogin`, kind: `login`, name: `${ra} — Quà Bản Lớn`, short: `Quà Bản Lớn`, art: `art/ev-thienliet`, from: _e, to: ia(9), desc: `Mừng bản lớn ${ra}: mỗi ngày đăng nhập nhận một phần quà, đủ 7 ngày. Phần thứ 7 có danh hiệu Thiên Liệt Tiên Phong — chỉ có trong đợt này.`, tiers: [{ need: 1, reward: { khoa: 50, items: [T(`tuLinhDan`, 3)] } }, { need: 2, reward: { items: [T(`boiLuanDan`, 10)] } }, { need: 3, reward: { khoa: 60, items: [T(`chieuTaiDan`, 3)] } }, { need: 4, reward: { items: [T(`kyDuyenThiem`, 3)] } }, { need: 5, reward: { khoa: 80, items: [T(`tuLinhDan`, 3), T(`boiLuanDan`, 5)] } }, { need: 6, reward: { items: [T(`vanThuHuong`, 3)] } }, { need: 7, hero: true, reward: { khoa: 150, items: [T(C(`tlTienPhong`)), T(`vanThuHuong`, 3), T(`kyDuyenThiem`, 3)] } }] }, { id: `tlDongTam`, kind: `task`, name: `${ra} — Đồng Tâm Phá Kiếp`, short: `Đồng Tâm Phá Kiếp`, art: `art/ev-thienliet`, from: _e, to: Mn, count: `points`, pool: { min: 100 }, desc: `14 ngày đầu bản lớn: cả máy chủ cùng góp điểm Năng động. Mốc tính theo số người đã góp từ 100 điểm — mỗi người góp trung bình đủ số mốc là cả máy chủ đạt; bạn tự góp đủ 100 điểm thì nhận quà mọi mốc đã đạt.`, tiers: [{ need: 200, reward: { khoa: 30, items: [T(`kyDuyenThiem`, 2)] } }, { need: 400, reward: { items: [T(`tuLinhDan`, 2), T(`boiLuanDan`, 5)] } }, { need: 600, reward: { khoa: 50, items: [T(`vanThuHuong`, 2)] } }, { need: 800, reward: { khoa: 80, items: [T(`kyDuyenThiem`, 3), T(`vanThuHuong`, 3)] } }] }, { id: `tlBoost`, kind: `boost`, name: `${ra} — Ba Ngày Đầu`, short: `Ba Ngày Bản Lớn`, art: `art/ev-thienliet`, from: _e, to: ia(2), desc: `Ba ngày đầu bản lớn: tu vi từ quái +50%, linh thạch rơi ×1,3.`, mult: { tuVi: 1.5, linhThach: 1.3 } }, { id: `tlNap`, kind: `topup`, name: `${ra} — Tích Duyên`, short: `Tích Duyên Bản Lớn`, art: `art/ev-thienliet`, from: _e, to: Mn, desc: `14 ngày đầu bản lớn: tổng Tiên Ngọc đã thỉnh đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 500, 2.500 và 10.000 Tiên Ngọc có danh hiệu Thiên Liệt — chỉ có trong đợt này. Tích Duyên Tháng nghỉ trong những ngày này.`, tiers: Zi([`tlDuyenKhach`, `tlDuyenTon`, `tlDuyenChu`]) }, { id: `tlTieu`, kind: `spend`, name: `${ra} — Tiêu Tiên Ngọc`, short: `Tiêu Tiên Ngọc Bản Lớn`, art: `art/ev-thienliet`, from: _e, to: Mn, desc: `14 ngày đầu bản lớn: tiêu Tiên Ngọc thường ở bất cứ đâu (Trân Bảo Các, Kỳ Duyên Các, Vạn Bảo Rương, góp Tiên Ngọc cho tông, Đạo Hỏa…) — đạt mốc là nhận quà. Mốc 10.000, 35.000 và 250.000 có danh hiệu Thiên Liệt — chỉ có trong đợt này. Tiêu Tiên Ngọc Tháng nghỉ trong những ngày này; cùng số tiêu vẫn tính vào Tích Tiêu Tuần. Tiên Ngọc khoá không tính; Tiên Ngọc thu về khi bán ở Thương Hội bị trừ lại.`, tiers: Wi.map((e2) => ({ ...e2, reward: { ...e2.reward, items: (e2.reward.items ?? []).map((e3) => {
  let t2 = Object.keys(na).find((t3) => e3.id === C(t3));
  return t2 ? T(C(na[t2])) : e3;
}) } })) }], oa = [[`thanhMinh`, `Thanh Minh Đạp Thanh`, `art/ev-thanhminh`, `2027-03-28 00:00`, `2027-04-12 23:59`], [`doanNgo`, `Đoan Ngọ Ngải Hương`, `art/ev-doanngo`, `2027-06-03 00:00`, `2027-06-18 23:59`], [`thatTich`, `Thất Tịch Khất Xảo`, `art/ev-thattich`, `2027-08-02 00:00`, `2027-08-17 23:59`], [`trungThu`, `Trung Thu Nguyệt Hội`, `art/ev-trungthu`, `2027-09-09 00:00`, `2027-09-24 23:59`], [`trungDuong`, `Trùng Dương Đăng Cao`, `art/ev-trungduong`, `2027-10-02 00:00`, `2027-10-17 23:59`]], sa = ([e2, t2, n2, r2, i2]) => [{ id: `${e2}Tram`, kind: `task`, name: `${t2} — Trảm Yêu Lệnh`, short: `Trảm Yêu Lệnh`, art: n2, count: `kill`, from: r2, to: i2, desc: `Trong dịp ${t2}, hạ đủ số yêu quái (đếm mọi con) để nhận Trảm Yêu Lệnh các mốc — mỗi ngày tính thêm một phần, nghỉ vài hôm thì hạ bù được.`, tiers: [{ need: 1e3, reward: { khoa: 20, items: [T(`boiLuanDan`, 3)] } }, { need: 3e3, reward: { items: [T(`chieuTaiDan`, 2), T(`kyDuyenThiem`)] } }, { need: 8e3, reward: { items: [T(`tuLinhDan`, 2), T(`boiLuanDan`, 5)] } }, { need: 15e3, reward: { khoa: 40, items: [T(`vanThuHuong`, 2)] } }, { need: 3e4, reward: { items: [T(`kyDuyenThiem`, 5)] } }, { need: 6e4, reward: { khoa: 60, items: [T(`kyDuyenThiem`, 3)] } }, { need: 1e5, reward: { items: [T(`tuLinhDan`, 3), T(`boiLuanDan`, 10)] } }, { need: 16e4, reward: { khoa: 80, items: [T(`vanThuHuong`, 3)] } }, { need: 24e4, reward: { khoa: 50, items: [T(`vanThuHuong`, 5), T(`chieuTaiDan`, 2)] } }, { need: 32e4, reward: { khoa: 100, items: [T(`kyDuyenThiem`, 5), T(`vanThuHuong`, 5)] } }] }, { id: `${e2}Login`, kind: `login`, name: `${t2} — Điểm Danh`, short: `Điểm Danh`, art: n2, from: r2, to: i2, desc: `Trong dịp ${t2}: mỗi ngày đăng nhập nhận một phần quà, đủ 7 ngày.`, tiers: Si }], ca = [[`tanNguyet`, `Tân Nguyệt Đoàn Viên`, `art/ev-tannguyet`, `2027-03-06 00:00`, `2027-03-21 23:59`, `banhLaDan`, `Trăng non báo hết tháng chay, nhà nhà sum họp ngày Lebaran`], [`thuyHoi`, `Thủy Hội Tân Niên`, `art/ev-thuyhoi`, `2027-04-13 00:00`, `2027-04-28 23:59`, `huongThuyBat`, `Tết Songkran té nước chúc phúc năm mới`], [`lyNgu`, `Hoàng Kim Lý Ngư`, `art/ev-lyngu`, `2027-04-29 00:00`, `2027-05-14 23:59`, `lyNguKy`, `Tuần lễ Hoàng Kim, cờ cá chép tung bay mừng ngày thiếu nhi`], [`tinhNguyen`, `Trúc Tinh Ước Nguyện`, `art/ev-tinhnguyen`, `2027-07-01 00:00`, `2027-07-16 23:59`, `theUocNguyen`, `Đêm Tanabata, buộc thẻ ước nguyện lên cành trúc`], [`lienDang`, `Liên Đăng Hạ Thủy`, `art/ev-liendang`, `2027-11-06 00:00`, `2027-11-21 23:59`, `lienThuyen`, `Rằm Loy Krathong, thả bè sen trôi sông`]], la = { banhLaDan: `Bánh Lá Đan`, huongThuyBat: `Hương Thủy Bát`, lyNguKy: `Lý Ngư Kỳ`, theUocNguyen: `Thẻ Ước Nguyện`, lienThuyen: `Liên Thuyền` }, ua = ca.flatMap(([e2, t2, n2, r2, i2, a2, o2]) => [{ id: e2, kind: `exchange`, name: t2, art: n2, from: r2, to: i2, regions: ai, desc: `${o2}: tinh anh, Yêu Vương bãi (tối đa 100 ${la[a2]} mỗi ngày) và các hoạt động rơi ${la[a2]}. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện).`, exchange: { token: a2, chance: 0.05, boss: [4, 8], offers: fi(e2) } }, ...sa([e2, t2, n2, r2, i2]).map((e3) => ({ ...e3, regions: ai }))]), da = [...sa([`bachQuy27`, `Bách Quỷ Dạ Hành`, `art/ev-bachquy`, `2027-10-22 00:00`, `2027-11-05 23:59`]), { id: `thienBao27`, kind: `boost`, name: `Thiên Bảo Giáng Lâm 2027`, short: `Thiên Bảo Giáng Lâm`, art: `art/ev-thienbao`, from: `2027-11-26 00:00`, to: `2027-11-28 23:59`, desc: `Ba ngày trời giáng bảo vật: tỉ lệ rơi đồ của quái thường ×1,5 (Yêu Vương, bộ và thần khí không đổi).`, mult: { drop: 1.5 } }, { id: `vuLan27`, kind: `login`, name: `Vu Lan Báo Hiếu`, art: `art/ev-vulan`, from: `2027-08-14 00:00`, to: `2027-08-20 23:59`, regions: ii, desc: `Mùa Vu Lan báo hiếu (rằm tháng Bảy, 16/8): mỗi ngày đăng nhập nhận một phần quà, đủ 7 ngày.`, tiers: Si }], fa = { alchemy: `tranhBaLuyenDan`, smith: `tranhBaLuyenKhi` }, pa = (e2) => e2 === fa.alchemy || e2 === fa.smith, ma = [...[`alchemy`, `smith`].map((e2) => {
  let t2 = e2 === `alchemy`, n2 = fa[e2], r2 = t2 ? `Luyện Đan` : `Luyện Khí`, i2 = (e3, r3 = 0) => ({ items: [{ id: C(n2 + e3), qty: 1 }, ...r3 ? [{ id: t2 ? `tatPhongDan` : `hoThanDan`, qty: t2 ? r3 : r3 / 2 }] : []] });
  return { id: n2, kind: `rank`, name: `Tranh Bá ` + r2, short: r2, from: t2 ? `2026-01-09 00:00` : `2026-01-23 00:00`, to: t2 ? `2026-01-11 23:59` : `2026-01-25 23:59`, desc: t2 ? `Từ Trúc Cơ và 10 mẻ đã luyện. Đạt 20 Năng động mỗi ngày để mở 3 đơn Tay nghề. Mỗi đơn 1 điểm, đổi công thức trong ngày được thêm 1 điểm một lần. Cùng điểm, cùng hạng.` : `Từ Trúc Cơ. Mỗi đơn rèn ở bậc cao nhất tốn 1 Hỏa Tủy liên kết. Tối đa 3 đơn mỗi ngày. Mỗi đơn 1 điểm, đổi ô trang bị trong ngày được thêm 1 điểm một lần. Cùng điểm, cùng hạng.`, count: t2 ? `alchemyOrder` : `smithOrder`, tiers: [{ need: 3, reward: i2(`HuyHieu`) }, { need: 6, reward: i2(`ThanhTu`) }, { need: 9, reward: { items: [{ id: y(n2 + `Khung`), qty: 1 }] }, hero: true }], rank: { min: 9, top: [{ upTo: 1, reward: i2(`QuanQuan`, 6) }, { upTo: 3, reward: i2(`TinhAnh`, 4) }, { upTo: 10, reward: i2(`VinhDanh`, 2) }] } };
}), { id: Ne, kind: `task`, name: `Vạn Thú Thần Thư`, art: `art/ev-van-thu-than-thu`, weekly: [5, 6, 0], count: `tide`, desc: `Thứ Sáu–Chủ nhật: mang linh thú theo hầu làm 5 nhiệm vụ ngày, tối đa 60 Vạn Thú Lệnh/ngày, 180/đợt để đổi ở Quầy Thần Thư. Lệnh không mua bằng ngọc hay đổi từ tàn trang. Thú Triều đạt 20 điểm/trận: mốc 1/3/6 trận tự nhận tổng 8 Thần Thú Tàn Trang, không cần mang thú. Lệnh và tàn trang giữ qua đợt; túi đầy chuyển Kho tạm. Gom 100 trang chọn một Thú Thư Thần cấp.`, tiers: se.map((e2) => ({ need: e2.need, reward: { items: [{ id: ze, qty: e2.pages }] } })), exchange: { token: Zt, chance: 0, boss: [0, 0], offers: wt.map((e2) => ({ cost: e2.cost, limit: e2.limit, give: { items: [{ id: e2.id, qty: e2.qty }] } })) } }, { id: `songTu`, kind: `boost`, name: `Song Tu Cuối Tuần`, art: `art/ev-songtu`, weekly: [6, 0], desc: `Thứ bảy và Chủ nhật: tu vi từ quái +50% (cộng cùng tăng ích tu vi), linh thạch rơi ×1,2.`, mult: { tuVi: 1.5, linhThach: 1.2 } }, { id: `khaiMo`, kind: `login`, name: `Khai Mở Tiên Lộ — Đăng nhập`, short: `Khai Mở Tiên Lộ`, art: `art/ev-khaimo`, ...oi, desc: `Mừng Tiên Lộ khai mở: mỗi ngày đăng nhập trong sự kiện nhận một phần quà.`, tiers: [{ need: 1, reward: { khoa: 30, items: [{ id: `hoiKhiDan`, qty: 30 }] } }, { need: 2, reward: { items: [{ id: `vanThuHuong`, qty: 1 }, { id: `tuLinhDan`, qty: 1 }] } }, { need: 3, reward: { khoa: 50, items: [{ id: `tuLinhDan`, qty: 2 }] } }, { need: 4, reward: { items: [{ id: `boiLuanDan`, qty: 3 }] } }, { need: 5, reward: { khoa: 80, items: [{ id: `chieuTaiDan`, qty: 2 }] } }, { need: 6, reward: { items: [{ id: `kyDuyenThiem`, qty: 6 }] } }, { need: 7, reward: { khoa: 150, items: [{ id: `tuLinhDan`, qty: 2 }, { id: `chieuTaiDan`, qty: 3 }] } }] }, { id: `khaiMoNap`, kind: `topup`, name: `Khai Mở Tiên Lộ — Tích Duyên`, short: `Khai Mở Tích Duyên`, art: `art/ev-khaimonap`, ...oi, desc: `Tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần).`, tiers: [{ need: 2e4, reward: { khoa: 50, items: [T(`hoPhuThach`, 5)] } }, { need: 5e4, reward: { items: [T(`hopThienKhi`), T(`hoPhuThach`, 5)] } }, { need: 1e5, hero: true, reward: { khoa: 200, items: [T(C(`tlHanhGia`)), T(`hopBoTrang`)] } }, { need: 2e5, reward: { items: [T(`hopTienKhi`), T(`hoPhuThach`, 10)] } }, { need: 3e5, reward: { items: [T(`hongMongTinh`, 15)] } }, { need: 5e5, hero: true, reward: { khoa: 500, items: [T(y(`khungKhaiMo`)), T(`hopBoTrang`, 2), T(`vanPhapBiTich`), T(`thanHoaTinh`, 50)] } }, { need: 8e5, reward: { items: [T(`thaiVanCam`, 120)] } }, { need: 1e6, hero: true, reward: { khoa: 1e3, items: [T(y(`nenKhaiMo`)), T(`hopTienKhi`), T(`hopBoTrang`), T(`thanHoaTinh`, 150)] } }, { need: 15e5, reward: { items: [T(`thanHoaTinh`, 350)] } }, { need: 2e6, reward: { items: [T(`hongMongTinh`, 30)] } }, { need: 3e6, reward: { items: [T(`hongMongTinh`, 36)] } }, { need: 5e6, hero: true, reward: { khoa: 5e3, items: [T(C(`tlKhaiTong`)), T(`hopTienKhi`, 2), T(`hopBoTrang`, 6), T(`vanPhapBiTich`, 2), T(`thanHoaTinh`, 300), T(`thaiVanCam`, 100)] } }, { need: 8e6, reward: { items: [T(`thanHoaTinh`, 1e3)] } }, { need: 1e7, hero: true, reward: { khoa: 5e3, items: [T(C(`tlChiTon`)), T(`hopTienKhi`, 2), T(`hopBoTrang`, 6), T(`thanHoaTinh`, 500), T(`thaiVanCam`, 250)] } }, { need: 15e6, reward: { items: [T(`hongMongTinh`, 140)] } }, { need: 2e7, reward: { khoa: 8e3, items: [T(`hopTienKhi`, 2), T(`hopBoTrang`, 8), T(`thanHoaTinh`, 1e3), T(`thaiVanCam`, 500), T(`hongMongTinh`, 30)] } }].map((e2) => ({ ...e2, reward: Pe(e2.reward) })) }, { id: `khaiMoTieu`, kind: `spend`, name: `Khai Mở Tiên Lộ — Tiêu Tiên Ngọc`, short: `Khai Mở Tiêu Tiên Ngọc`, art: `art/ev-khaimotieu`, ...oi, desc: `Tiêu Tiên Ngọc thường ở Trân Bảo Các, góp Tiên Ngọc cho tông, thắp Đạo Hỏa trong thời gian sự kiện — đạt mốc là nhận quà. Tiên Ngọc khoá và mua bán ở Thương Hội / đấu giá không tính.`, tiers: [{ need: 300, reward: { khoa: 30, items: [T(`hoPhuThach`, 5)] } }, { need: 600, reward: { items: [T(`hopThienKhi`)] } }, { need: 1e3, reward: { items: [T(`hopBoTrang`)] } }, { need: 2e3, reward: { items: [T(`hopTienKhi`), T(`hoPhuThach`, 5)] } }, { need: 3e3, reward: { items: [T(`thaiVanCam`, 110)] } }, { need: 5e3, hero: true, reward: { items: [T(C(`tranBaoKhach`)), T(`hopBoTrang`, 2), T(`hoPhuThach`, 10), T(`hongMongTinh`, 5)] } }, { need: 8e3, reward: { items: [T(`hongMongTinh`, 16)] } }, { need: 1e4, reward: { items: [T(`hongMongTinh`, 18)] } }, { need: 15e3, reward: { items: [T(`thanHoaTinh`, 250)] } }, { need: 2e4, hero: true, reward: { items: [T(C(`tranBaoQuy`)), T(`hopTienKhi`), T(`hopBoTrang`, 3), T(`hongMongTinh`, 10), T(`thaiVanCam`, 50), T(`vanPhapBiTich`, 2), T(`thanHoaTinh`, 100)] } }, { need: 3e4, reward: { items: [T(`thanHoaTinh`, 500)] } }, { need: 5e4, hero: true, reward: { khoa: 1e3, items: [T(C(`vanKimKhach`)), T(`hopTienKhi`, 2), T(`hopBoTrang`, 5), T(`hongMongTinh`, 10), T(`thanHoaTinh`, 300)] } }].map((e2) => ({ ...e2, reward: Pe(e2.reward) })) }, { id: `hoaDang`, kind: `exchange`, name: `Hội Hoa Đăng`, art: `art/ev-hoadang`, from: `2026-10-10 00:00`, to: `2026-10-16 23:59`, desc: `Tinh anh, Yêu Vương bãi (tối đa 100 Hoa Đăng mỗi ngày) và bí cảnh, Thú Triều, các hoạt động khác rơi Hoa Đăng. Mang Hoa Đăng tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện).`, exchange: { token: `hoaDang`, chance: 0.06, boss: [5, 10], offers: [{ cost: 20, give: { items: [{ id: `cuongHoaThach`, qty: 10 }] }, limit: 30 }, { cost: 40, give: { items: [{ id: `taiTaoTinh`, qty: 15 }] }, limit: 20 }, { cost: 60, give: { items: [{ id: `hoPhuThach`, qty: 1 }] }, limit: 15 }, { cost: 120, give: { items: [{ id: `tuLinhDan`, qty: 1 }] }, limit: 5 }, { cost: 200, give: { khoa: 60 }, limit: 5 }, { cost: 500, give: { items: [`kim`, `moc`, `thuy`, `hoa`, `tho`].map((e2) => ({ id: `gem_${e2}_2`, qty: 1 })) }, limit: 2 }, { cost: 30, give: { items: [{ id: `kiemTinh`, qty: 5 }] }, limit: 20 }, { cost: 800, give: { items: [{ id: `kiemPho_phuongVu`, qty: 1 }] }, limit: 1 }, { cost: 600, give: { items: [{ id: `hoaTuongHop`, qty: 1 }] }, limit: 1 }, ...di(`hoaDang`)] } }, { id: `bachQuy`, kind: `exchange`, name: `Bách Quỷ Dạ Hành`, art: `art/ev-bachquy`, from: `2026-10-31 18:00`, to: `2026-11-14 23:59`, desc: `Đêm trăm quỷ đi đêm: tinh anh, Yêu Vương bãi (tối đa 100 Quỷ Hỏa Đăng mỗi ngày) và các hoạt động rơi Quỷ Hỏa Đăng. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện).`, exchange: { token: `quyHoaDang`, chance: 0.05, boss: [4, 8], offers: [{ cost: 20, give: { items: [T(`cuongHoaThach`, 10)] }, limit: 30 }, { cost: 40, give: { items: [T(`taiTaoTinh`, 15)] }, limit: 20 }, { cost: 60, give: { items: [T(`hoPhuThach`)] }, limit: 15 }, { cost: 80, give: { items: [T(`chieuTaiDan`)] }, limit: 10 }, { cost: 100, give: { items: [T(`tangBaoDo`)] }, limit: 5 }, { cost: 120, give: { items: [T(`tuLinhDan`)] }, limit: 5 }, { cost: 200, give: { khoa: 60 }, limit: 5 }, { cost: 500, give: { items: ui }, limit: 2 }, { cost: 600, give: { items: [T(`hoaTuongHop`)] }, limit: 1 }, { cost: 100, give: { items: [T(`vanThuHuong`)] }, limit: 20 }, { cost: 100, give: { items: [T(`kyDuyenThiem`)] }, limit: 20 }, { cost: 150, give: { items: [T(`thaiVanCam`, 5)] }, limit: 10 }, { cost: 120, give: { items: [T(`boiLuanDan`, 5)] }, limit: 10 }, ...di(`bachQuy`)] } }, { id: `bachQuyTram`, kind: `task`, name: `Bách Quỷ Dạ Hành — Trảm Yêu Lệnh`, short: `Trảm Yêu Lệnh`, art: `art/ev-bachquy`, count: `kill`, from: `2026-10-31 18:00`, to: `2026-11-14 23:59`, desc: `Trong đêm trăm quỷ, hạ đủ số yêu quái (đếm mọi con, không giới hạn mỗi ngày) để nhận Trảm Yêu Lệnh các mốc.`, tiers: [{ need: 500, reward: { items: [T(`cuongHoaThach`, 30)] } }, { need: 1500, reward: { khoa: 40, items: [T(`taiTaoTinh`, 40)] } }, { need: 3e3, reward: { items: [T(`hoPhuThach`, 2), T(`chieuTaiDan`, 2)] } }, { need: 6e3, reward: { khoa: 80, items: [T(`tuLinhDan`, 2)] } }, { need: 1e4, reward: { khoa: 150, items: [T(`hoPhuThach`, 5), T(`tuLinhDan`, 2)] } }, { need: 25e3, reward: { items: [T(`vanThuHuong`, 5)] } }, { need: 5e4, reward: { khoa: 50, items: [T(`kyDuyenThiem`, 5)] } }, { need: 1e5, reward: { items: [T(`thaiVanCam`, 10), T(`vanThuHuong`, 5)] } }, { need: 16e4, reward: { khoa: 100, items: [T(`vanThuHuong`, 10)] } }, { need: 24e4, reward: { khoa: 150, items: [T(`kyDuyenThiem`, 10)] } }, { need: 32e4, reward: { khoa: 100, items: [T(`hongMongTinh`), T(`vanThuHuong`, 15)] } }] }, { id: `lenhBai0`, kind: `task`, name: `Lệnh Bài Tu Hành · Khai Mở`, short: `Lệnh Bài · Khai Mở`, art: `art/ev-lenhbai`, count: `points`, ...ri, desc: `Mỗi điểm Năng động kiếm được là một bước trên Lệnh Bài. 30 mốc quà; mua Lệnh Bài Tôn Quý ở Trân Bảo Các để mở thêm hàng quà có hạp trang bị.`, tiers: O(false, `lenhBai0`), premium: O(true, `lenhBai0`), challenges: D.lenhBai0 }, { id: `lenhBai1`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa 1`, short: `Lệnh Bài · Mùa 1`, art: `art/ev-lenhbai`, count: `points`, from: `2026-11-05 00:00`, to: `2026-12-04 23:59`, desc: `Mỗi điểm Năng động kiếm được là một bước trên Lệnh Bài. 30 mốc quà; mua Lệnh Bài Tôn Quý ở Trân Bảo Các để mở thêm hàng quà thứ hai.`, tiers: O(false, `lenhBai1`), premium: O(true, `lenhBai1`), challenges: D.lenhBai1 }, { id: `sanVuongTB`, kind: `rank`, name: `Săn Vương Tranh Bá`, art: `art/ev-duatop`, count: `boss`, from: `2026-11-05 00:00`, to: `2026-11-18 23:59`, desc: `Đua số Yêu Vương hạ (Yêu Vương bãi, Yêu Vương thế giới, Yêu Vương bí cảnh đều tính). Hết sự kiện, 100 hạng đầu của máy chủ nhận thưởng qua thư; cần hạ ít nhất 5 Yêu Vương.`, rank: { min: 5, top: [{ upTo: 1, reward: { khoa: 1e3, items: [T(`vanPhapBiTich`), T(`thanThuAn`, 5), T(`hoPhuThach`, 10)] } }, { upTo: 3, reward: { khoa: 600, items: [T(`hoPhuThach`, 8), T(`tuLinhDan`, 3)] } }, { upTo: 10, reward: { khoa: 300, items: [T(`hoPhuThach`, 5), T(`tuLinhDan`, 2)] } }, { upTo: 50, reward: { khoa: 150, items: [T(`hoPhuThach`, 2)] } }, { upTo: 100, reward: { khoa: 60, items: [T(`cuongHoaThach`, 30)] } }] } }, { id: `tonSu`, kind: `login`, name: `Tôn Sư Trọng Đạo`, art: `art/ev-tonsu`, regions: ii, from: `2026-11-14 00:00`, to: `2026-11-20 23:59`, desc: `Tuần tri ân người dẫn đường: mỗi ngày đăng nhập nhận một phần quà. Riêng ngày 20/11, tu vi từ quái +30%.`, tiers: [{ need: 1, reward: { khoa: 20, items: [T(`hoiKhiDan`, 20)] } }, { need: 2, reward: { items: [T(`vanThuHuong`)] } }, { need: 3, reward: { khoa: 30, items: [T(`kyDuyenThiem`, 3)] } }, { need: 4, reward: { items: [T(`tuLinhDan`, 2)] } }, { need: 5, reward: { khoa: 40, items: [T(`boiLuanDan`, 3)] } }, { need: 6, reward: { items: [T(`chieuTaiDan`, 2)] } }, { need: 7, reward: { items: [T(`tuLinhDan`, 2)] } }] }, { id: `tonSuBoost`, kind: `boost`, name: `Tôn Sư Trọng Đạo — Ngày 20/11`, short: `Ngày 20/11`, art: `art/ev-tonsu`, regions: ii, from: `2026-11-20 00:00`, to: `2026-11-20 23:59`, desc: `Ngày Nhà giáo: tu vi từ quái +30% cả ngày.`, mult: { tuVi: 1.3 } }, { id: `thienBao`, kind: `boost`, name: `Thiên Bảo Giáng Lâm`, art: `art/ev-thienbao`, from: `2026-11-27 00:00`, to: `2026-11-29 23:59`, desc: `Ba ngày trời giáng bảo vật: tỉ lệ rơi đồ của quái thường ×1,5 (Yêu Vương, bộ và thần khí không đổi).`, mult: { drop: 1.5 } }, { id: `lapDongNap`, kind: `topup`, name: `Lập Đông Tích Duyên`, short: `Tích Duyên`, art: `art/ev-lapdong`, from: `2026-11-05 00:00`, to: `2026-11-20 23:59`, desc: `Từ 5/11 tới hết 20/11: tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 500, 2.500 và 10.000 Tiên Ngọc có danh hiệu Lập Đông — chỉ có trong đợt này.`, tiers: Zi([`ldTanKhach`, `ldHanMai`, `ldBangPhong`]) }, { id: `daiTuyetNap`, kind: `topup`, name: `Đại Tuyết Tích Duyên`, short: `Tích Duyên`, art: `art/ev-daituyet`, ...Ye(`2026-11-30 00:00`, `2026-12-17 23:59`), desc: `Tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 500, 2.500 và 10.000 Tiên Ngọc có danh hiệu Đại Tuyết — chỉ có trong đợt này.`, tiers: Zi([`dtTamMai`, `dtHanGiang`, `dtThienSon`]) }, { id: `thienBaoNap`, kind: `topup`, name: `Thiên Bảo Giáng Lâm — Tích Duyên`, short: `Tích Duyên`, art: `art/ev-thienbao`, ...Ye(`2026-11-21 00:00`, `2026-11-29 23:59`), desc: `Tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 1.500 Tiên Ngọc có ngoại hình linh thú Chiêu Tài Kim Thiềm — hàng giới hạn của đợt, năm nay không mở lại.`, tiers: ta(`kimThiem`) }, { id: `lenhBai2`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa 2`, short: `Lệnh Bài · Mùa 2`, art: `art/ev-lenhbai`, count: `points`, from: `2026-12-05 00:00`, to: `2027-01-03 23:59`, desc: `Mùa thứ hai của Lệnh Bài: mỗi điểm Năng động là một bước. Lệnh Bài Tôn Quý mùa 2 bán riêng ở Trân Bảo Các.`, tiers: O(false, `lenhBai2`), premium: O(true, `lenhBai2`), challenges: D.lenhBai2 }, { id: `tuyetDaNap`, kind: `topup`, name: `Tuyết Dạ Đông Chí — Tích Duyên`, short: `Tích Duyên`, art: `art/ev-tuyetda`, ...Ye(`2026-12-18 00:00`, `2027-01-03 23:59`), desc: `Tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 1.500 Tiên Ngọc có ngoại hình linh thú Tuyết Dạ Tiểu Điêu — hàng giới hạn của đợt, năm nay không mở lại.`, tiers: ta(`tuyetDieu`) }, { id: `tuyetDa`, kind: `exchange`, name: `Tuyết Dạ Đông Chí`, art: `art/ev-tuyetda`, from: `2026-12-18 00:00`, to: `2027-01-03 23:59`, desc: `Đông chí tuyết phủ: tinh anh, Yêu Vương bãi (tối đa 100 Tuyết Liên mỗi ngày) và các hoạt động rơi Tuyết Liên. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện).`, exchange: { token: `tuyetLien`, chance: 0.05, boss: [4, 8], offers: [{ cost: 20, give: { items: [T(`cuongHoaThach`, 10)] }, limit: 30 }, { cost: 40, give: { items: [T(`taiTaoTinh`, 15)] }, limit: 20 }, { cost: 60, give: { items: [T(`hoPhuThach`)] }, limit: 15 }, { cost: 80, give: { items: [T(`chieuTaiDan`)] }, limit: 10 }, { cost: 100, give: { items: [T(`tangBaoDo`)] }, limit: 5 }, { cost: 120, give: { items: [T(`tuLinhDan`)] }, limit: 5 }, { cost: 200, give: { khoa: 60 }, limit: 5 }, { cost: 500, give: { items: ui }, limit: 2 }, { cost: 30, give: { items: [T(`kiemTinh`, 5)] }, limit: 20 }, { cost: 800, give: { items: [T(`kiemPho_bangTinh`)] }, limit: 1 }, { cost: 600, give: { items: [T(`hoaTuongHop`)] }, limit: 1 }, ...di(`tuyetDa`)] } }, { id: `tuyetDaTrieu`, kind: `task`, name: `Tuyết Dạ Đông Chí — Trấn Thú Triều`, short: `Trấn Thú Triều`, art: `art/ev-tuyetda`, count: `tide`, from: `2026-12-18 00:00`, to: `2027-01-03 23:59`, desc: `Mỗi lần Thú Triều mà đạo hữu đạt mốc thưởng đầu (10 điểm) là một lần trấn giữ (Thú Triều mở lúc 0, 6, 12, 18 giờ). Đủ số lần nhận quà các mốc; mốc 30 lần có danh hiệu Đông Chí Trấn Triều — chỉ có trong đợt này.`, tiers: [{ need: 2, reward: { khoa: 30, items: [T(`boiLuanDan`, 5)] } }, { need: 5, reward: { items: [T(`kyDuyenThiem`, 2), T(`chieuTaiDan`, 2)] } }, { need: 10, reward: { items: [T(`vanThuHuong`, 3), T(`boiLuanDan`, 10)] } }, { need: 15, reward: { khoa: 60, items: [T(`tuLinhDan`, 3)] } }, { need: 20, reward: { items: [T(`kyDuyenThiem`, 4), T(`vanThuHuong`, 5)] } }, { need: 25, reward: { items: [T(`vanThuHuong`, 5), T(`boiLuanDan`, 15)] } }, { need: 30, hero: true, reward: { khoa: 100, items: [T(C(`tdTranTrieu`)), T(`kyDuyenThiem`, 5)] } }] }, { id: `tanNien`, kind: `login`, name: `Tân Niên 2027`, art: `art/ev-tannien`, from: `2026-12-31 00:00`, to: `2027-01-06 23:59`, desc: `Mừng năm mới: mỗi ngày đăng nhập nhận một phần quà. Ngày 1/1, tu vi +50% và linh thạch ×1,3.`, tiers: [{ need: 1, reward: { khoa: 30, items: [T(`hoiKhiDan`, 30)] } }, { need: 2, reward: { items: [T(`vanThuHuong`), T(`tuLinhDan`)] } }, { need: 3, reward: { khoa: 50, items: [T(`tuLinhDan`, 2)] } }, { need: 4, reward: { items: [T(`boiLuanDan`, 3)] } }, { need: 5, reward: { khoa: 60, items: [T(`chieuTaiDan`, 2)] } }, { need: 6, reward: { items: [T(`kyDuyenThiem`, 6)] } }, { need: 7, reward: { khoa: 120, items: [T(`tuLinhDan`, 2), T(`chieuTaiDan`, 3)] } }] }, { id: `tanNienBoost`, kind: `boost`, name: `Tân Niên 2027 — Mùng 1`, short: `Mùng 1 Tân Niên`, art: `art/ev-tannien`, from: `2027-01-01 00:00`, to: `2027-01-01 23:59`, desc: `Ngày đầu năm: tu vi từ quái +50%, linh thạch rơi ×1,3.`, mult: { tuVi: 1.5, linhThach: 1.3 } }, { id: `lenhBai3`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa 3`, short: `Lệnh Bài · Mùa 3`, art: `art/ev-lenhbai`, count: `points`, from: `2027-01-04 00:00`, to: `2027-02-02 23:59`, desc: `Mùa thứ ba của Lệnh Bài: mỗi điểm Năng động là một bước. Lệnh Bài Tôn Quý mùa 3 bán riêng ở Trân Bảo Các.`, tiers: O(false, `lenhBai3`), premium: O(true, `lenhBai3`), challenges: D.lenhBai3 }, { id: `lenhBai4`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa Tết`, short: `Lệnh Bài · Tết`, art: `art/ev-lenhbai`, count: `points`, from: `2027-02-03 00:00`, to: `2027-03-04 23:59`, desc: `Mùa Lệnh Bài đón Tết Đinh Mùi: mỗi điểm Năng động là một bước. Lệnh Bài Tôn Quý mùa Tết bán riêng ở Trân Bảo Các.`, tiers: O(false, `lenhBai4`), premium: O(true, `lenhBai4`), challenges: D.lenhBai4 }, { id: `lenhBai5`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa Xuân`, short: `Lệnh Bài · Xuân`, art: `art/ev-lenhbai`, count: `points`, from: `2027-03-05 00:00`, to: `2027-04-03 23:59`, desc: `Mùa Lệnh Bài tiết xuân: mỗi điểm Năng động là một bước. Lệnh Bài Tôn Quý mùa Xuân bán riêng ở Trân Bảo Các.`, tiers: O(false, `lenhBai5`), premium: O(true, `lenhBai5`), challenges: D.lenhBai5 }, { id: `lenhBai6`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa Thanh Minh`, short: `Lệnh Bài · Thanh Minh`, art: `art/ev-lenhbai`, count: `points`, from: `2027-04-04 00:00`, to: `2027-05-03 23:59`, desc: `Mùa Lệnh Bài tiết Thanh Minh: mỗi điểm Năng động là một bước. Lệnh Bài Tôn Quý mùa Thanh Minh bán riêng ở Trân Bảo Các.`, tiers: O(false, `lenhBai6`), premium: O(true, `lenhBai6`), challenges: D.lenhBai6 }, ...nn.map((e2) => ({ id: `lenhBai${e2.n}`, kind: `task`, name: `Lệnh Bài Tu Hành · Mùa ${e2.name}`, short: `Lệnh Bài · ${e2.name}`, art: `art/ev-lenhbai`, count: `points`, from: e2.from, to: e2.to, desc: `Mùa Lệnh Bài tiết ${e2.name}: mỗi điểm Năng động là một bước. Lệnh Bài Tôn Quý mùa ${e2.name} bán riêng ở Trân Bảo Các.`, tiers: O(false, `lenhBai${e2.n}`), premium: O(true, `lenhBai${e2.n}`), challenges: D[`lenhBai${(e2.n - 1) % 6 + 1}`] })), { id: `lenhBaiR`, kind: `task`, name: `Lệnh Bài Tu Hành`, art: `art/ev-lenhbai`, count: `points`, weekly: [0, 1, 2, 3, 4, 5, 6], rotate: { every: 4, at: 0, span: 4, from: `2028-01-03` }, desc: `Mỗi 4 tuần một mùa mới: mỗi điểm Năng động là một bước trên 30 mốc quà; tiến độ và Lệnh Bài Tôn Quý đếm lại từ đầu mỗi mùa — mốc đã đạt mà chưa nhận được gửi qua thư khi mùa đóng.`, tiers: O(false, `lenhBaiR`), premium: O(true, `lenhBaiR`), challenges: D.lenhBai1 }, { id: `tetLogin`, kind: `login`, name: `Tết Đinh Mùi — Lì Xì`, short: `Lì Xì Tết`, art: `art/ev-tet`, from: `2027-02-05 00:00`, to: `2027-02-13 23:59`, desc: `Từ ngày cuối năm Bính Ngọ (5/2) tới Mùng 8 Tết: mỗi ngày đăng nhập mở một bao lì xì. Mùng 1 tới Mùng 3, tu vi +50% và linh thạch ×1,3.`, tiers: [{ need: 1, reward: { khoa: 30, items: [T(`hoiKhiDan`, 30)] } }, { need: 2, reward: { items: [T(`vanThuHuong`), T(`tuLinhDan`)] } }, { need: 3, reward: { khoa: 50, items: [T(`tuLinhDan`, 2)] } }, { need: 4, reward: { items: [T(`boiLuanDan`, 3)] } }, { need: 5, reward: { khoa: 60, items: [T(`chieuTaiDan`, 2)] } }, { need: 6, reward: { items: [T(`kyDuyenThiem`, 6)] } }, { need: 7, reward: { khoa: 80, items: [T(`tuLinhDan`, 2)] } }, { need: 8, reward: { khoa: 120, items: [T(`tuLinhDan`, 2), T(`chieuTaiDan`, 3)] } }] }, { id: `tetBoost`, kind: `boost`, name: `Tết Đinh Mùi — Mùng 1 tới Mùng 3`, short: `Ba Ngày Tết`, art: `art/ev-tet`, from: `2027-02-06 00:00`, to: `2027-02-08 23:59`, desc: `Ba ngày Tết: tu vi từ quái +50%, linh thạch rơi ×1,3.`, mult: { tuVi: 1.5, linhThach: 1.3 } }, { id: `tieuHanNap`, kind: `topup`, name: `Tiểu Hàn Tích Duyên`, short: `Tích Duyên`, art: `art/ev-tieuhan`, ...Ye(`2027-01-04 00:00`, `2027-01-29 23:59`), desc: `Tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 500, 2.500 và 10.000 Tiên Ngọc có danh hiệu Tiểu Hàn — chỉ có trong đợt này.`, tiers: Zi([`thNoanTuu`, `thLapNguyet`, `thNghenhXuan`]) }, { id: `tetNap`, kind: `topup`, name: `Tết Đinh Mùi — Tích Duyên`, short: `Tích Duyên`, art: `art/ev-tet`, from: `2027-01-30 00:00`, to: `2027-02-14 23:59`, desc: `Từ 30/1 tới hết Mùng 9 Tết (14/2): tổng Tiên Ngọc đã thỉnh trong thời gian sự kiện đạt mốc là nhận quà mốc đó (cộng dồn, mỗi mốc nhận một lần). Mốc 2.500 Tiên Ngọc có ngoại hình linh thú Cát Tường Tiểu Dương — hàng giới hạn của đợt, năm nay không mở lại.`, tiers: [{ need: 2e4, reward: { khoa: 60, items: [T(`hoPhuThach`, 5)] } }, { need: 5e4, reward: { items: [T(`hopThienKhi`), T(`hoPhuThach`, 5)] } }, { need: 1e5, hero: true, reward: { khoa: 200, items: [T(C(`tetNhuY`)), T(`hopBoTrang`)] } }, { need: 2e5, reward: { items: [T(`hopTienKhi`), T(`hoPhuThach`, 10)] } }, { need: 5e5, hero: true, reward: { khoa: 500, items: [T(Vt(`catDuong`)), T(`hopBoTrang`, 2), T(`thanHoaTinh`, 50)] } }, { need: 1e6, hero: true, reward: { khoa: 1e3, items: [T(C(`tetPhuQuy`)), T(`hopTienKhi`), T(`hopBoTrang`), T(`thanHoaTinh`, 150), T(`gem_hamTran_3`)] } }, { need: 2e6, reward: { items: [T(`hongMongTinh`, 30), T(`gem_thanhDong_3`), T(`gem_thienVong_3`)] } }, { need: 5e6, reward: { khoa: 3e3, items: [T(`hopTienKhi`, 2), T(`hopBoTrang`, 4), T(`thanHoaTinh`, 300), T(`thaiVanCam`, 100), T(`gem_voTuong_3`), T(`gem_dinhSon_3`), T(`gem_amHuyet_3`)] } }, { need: 8e6, reward: { items: [T(`boiLinhDan`, 950), T(`onKiemThach`, 950)] } }, { need: 1e7, reward: { khoa: 4e3, items: [T(`thanThuAn`, 100), T(`kyDuyenThiem`, 100), T(`vanThuHuong`, 310), T(`thanKhiTinh`, 10), T(`gem_hamTran_3`)] } }, { need: 15e6, reward: { items: [T(`kyDuyenThiem`, 500), T(`vanThuHuong`, 500)] } }, { need: 2e7, reward: { khoa: 5e3, items: [T(`boiLinhDan`, 800), T(`onKiemThach`, 800), T(`thanThuAn`, 60), T(`kyDuyenThiem`, 100), T(`vanThuHuong`, 160), T(`thuHonThach`, 12), T(`gem_voTuong_3`), T(`gem_dinhSon_3`), T(`gem_amHuyet_3`)] } }].map((e2) => ({ ...e2, reward: Pe(e2.reward) })) }, { id: `tetHoi`, kind: `exchange`, name: `Hội Xuân Tết Đinh Mùi`, short: `Hội Xuân`, art: `art/ev-tet`, from: `2027-01-30 00:00`, to: `2027-02-14 23:59`, desc: `Xuân Đinh Mùi: tinh anh, Yêu Vương bãi (tối đa 100 Lộc Xuân mỗi ngày) và các hoạt động rơi Lộc Xuân. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện). Khung và nền Xuân Đinh Mùi chỉ có ở đây.`, exchange: { token: `locXuan`, chance: 0.05, boss: [4, 8], offers: [...di(`tetHoi`), { cost: 100, give: { items: [T(`kyDuyenThiem`)] }, limit: 20 }, { cost: 100, give: { items: [T(`vanThuHuong`)] }, limit: 20 }, { cost: 120, give: { items: [T(`boiLuanDan`, 5)] }, limit: 10 }, { cost: 200, give: { khoa: 60 }, limit: 5 }, { cost: 600, give: { items: [T(`hoaTuongHop`)] }, limit: 1 }] } }, { id: `tetTieu`, kind: `spend`, name: `Tết Đinh Mùi — Tiêu Tiên Ngọc`, short: `Tiêu Tiên Ngọc`, art: `art/ev-tet`, from: `2027-01-30 00:00`, to: `2027-02-14 23:59`, desc: `Tiêu Tiên Ngọc thường ở Trân Bảo Các, Kỳ Duyên Các, Gia Viên, góp Tiên Ngọc cho tông, thắp Đạo Hỏa, thêm lượt, Tìm Lại trong thời gian sự kiện — đạt mốc là nhận quà. Tiên Ngọc khoá và mua bán ở Thương Hội / đấu giá không tính.`, tiers: [{ need: 300, reward: { khoa: 30, items: [T(`hoPhuThach`, 5)] } }, { need: 1e3, reward: { items: [T(`hopThienKhi`)] } }, { need: 3e3, reward: { items: [T(`hopBoTrang`), T(`thaiVanCam`, 50)] } }, { need: 8e3, reward: { items: [T(`hopTienKhi`), T(`hongMongTinh`, 8), T(`gem_hamTran_3`)] } }, { need: 2e4, hero: true, reward: { items: [T(C(`tetKhaiLoc`)), T(`hopTienKhi`), T(`hopBoTrang`, 2), T(`hongMongTinh`, 10), T(`kyDuyenThiem`, 60), T(`gem_thanhDong_3`), T(`gem_thienVong_3`)] } }, { need: 3e4, reward: { items: [T(`boiLinhDan`, 400), T(`onKiemThach`, 400)] } }, { need: 5e4, hero: true, reward: { khoa: 1e3, items: [T(C(`tetTaiThinh`)), T(`thanThuAn`, 60), T(`vanThuHuong`, 120), T(`kyDuyenThiem`, 50), T(`gem_voTuong_3`), T(`gem_dinhSon_3`)] } }, { need: 8e4, reward: { items: [T(`boiLinhDan`, 525), T(`onKiemThach`, 525)] } }, { need: 12e4, reward: { khoa: 1500, items: [T(`thanThuAn`, 60), T(`vanThuHuong`, 300), T(`thuHonThach`, 12), T(`gem_amHuyet_3`)] } }, { need: 2e5, hero: true, reward: { items: [T(C(`tetVanPhuc`)), T(`kyDuyenThiem`, 500), T(`vanThuHuong`, 500)] } }] }, { id: `thanhMinh`, kind: `exchange`, name: `Thanh Minh Đạp Thanh`, art: `art/ev-thanhminh`, from: `2027-03-28 00:00`, to: `2027-04-12 23:59`, desc: `Tiết Thanh Minh trời trong gió nhẹ: tinh anh, Yêu Vương bãi (tối đa 100 Thanh Đoàn mỗi ngày) và các hoạt động rơi Thanh Đoàn. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện). Khung Phong Tranh Hoàn và nền Đạp Thanh Phong Tranh chỉ có ở đây.`, exchange: { token: `thanhDoan`, chance: 0.05, boss: [4, 8], offers: fi(`thanhMinh`) } }, { id: `doanNgo`, kind: `exchange`, name: `Đoan Ngọ Ngải Hương`, art: `art/ev-doanngo`, from: `2027-06-03 00:00`, to: `2027-06-18 23:59`, desc: `Tết Đoan Ngọ: tinh anh, Yêu Vương bãi (tối đa 100 Ngải Hương Bao mỗi ngày) và các hoạt động rơi Ngải Hương Bao. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện). Khung Ngũ Sắc Hương Bao Hoàn và nền Đoan Dương Dược Viên chỉ có ở đây.`, exchange: { token: `ngaiHuong`, chance: 0.05, boss: [4, 8], offers: fi(`doanNgo`) } }, { id: `thatTich`, kind: `exchange`, name: `Thất Tịch Khất Xảo`, art: `art/ev-thattich`, from: `2027-08-02 00:00`, to: `2027-08-17 23:59`, desc: `Đêm Thất Tịch: tinh anh, Yêu Vương bãi (tối đa 100 Khất Xảo Tuyến mỗi ngày) và các hoạt động rơi Khất Xảo Tuyến. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện). Khung Thất Xảo Kim Châm Hoàn và nền Chức Nữ Vân Cẩm Lâu chỉ có ở đây.`, exchange: { token: `xaoTuyen`, chance: 0.05, boss: [4, 8], offers: fi(`thatTich`) } }, { id: `trungThu`, kind: `exchange`, name: `Trung Thu Nguyệt Hội`, art: `art/ev-trungthu`, from: `2027-09-09 00:00`, to: `2027-09-24 23:59`, desc: `Rằm tháng Tám: tinh anh, Yêu Vương bãi (tối đa 100 Nguyệt Bính mỗi ngày) và các hoạt động rơi Nguyệt Bính. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện). Khung Lý Ngư Đăng Hoàn và nền Nguyệt Hạ Đăng Viên chỉ có ở đây.`, exchange: { token: `nguyetBinh`, chance: 0.05, boss: [4, 8], offers: fi(`trungThu`) } }, { id: `trungDuong`, kind: `exchange`, name: `Trùng Dương Đăng Cao`, art: `art/ev-trungduong`, from: `2027-10-02 00:00`, to: `2027-10-17 23:59`, desc: `Tiết Trùng Dương: tinh anh, Yêu Vương bãi (tối đa 100 Thù Du mỗi ngày) và các hoạt động rơi Thù Du. Mang tới cửa sổ Sự Kiện để đổi quà (mỗi mục có giới hạn lượt trong cả sự kiện). Khung Thù Du Hồ Lô Hoàn và nền Thù Du Đăng Cao Lộ chỉ có ở đây.`, exchange: { token: `thuDu`, chance: 0.05, boss: [4, 8], offers: fi(`trungDuong`) } }, ...oa.flatMap(sa), ...ua, ...da, ..._i, ...bi, ...wi, ...aa, ...Pi, ...Hi, ...Ri, ...Vi, ...Object.keys(jn).map(Ui), ...Ki.map(Yi), ...Qi.map(ea), ...He], ha = `2026-10-21 00:00`, ga = (e2) => vt(e2) || vt(e2.replace(/_\d+$/, `_1`)), _a = /* @__PURE__ */ new Set([`thanThuAn`]), va = /* @__PURE__ */ new Set([`thaiVanCam`]);
function ya(e2, t2 = /* @__PURE__ */ new Set(), n2 = false) {
  let r2 = (e3) => Yr(e3) && !t2.has(e3) || !n2 && va.has(e3);
  if (!e2.items?.some((e3) => r2(e3.id))) return e2;
  let i2 = e2.items.filter((e3) => r2(e3.id)).reduce((e3, t3) => e3 + ga(t3.id) * t3.qty * 0.5, 0), a2 = e2.items.filter((e3) => !r2(e3.id)), o2 = i2 < 100 ? 5 : 10;
  return { ...e2, items: a2, khoa: (e2.khoa ?? 0) + Math.max(o2, Math.ceil(i2 / o2) * o2) };
}
var ba = (e2) => {
  if (e2.from && e2.from < ha) return e2;
  let t2 = e2.kind === `topup` || e2.kind === `spend` || e2.count === `festSpend` || e2.count === `evChest`;
  return { ...e2, ...e2.tiers && !t2 ? { tiers: e2.tiers.map((e3) => ({ ...e3, reward: ya(e3.reward) })) } : {}, ...e2.rank ? { rank: { ...e2.rank, top: e2.rank.top.map((n2) => ({ ...n2, reward: ya(n2.reward, e2.weekly ? _a : void 0, t2 || e2.count === `spend`) })) } } : {}, ...e2.exchange ? { exchange: { ...e2.exchange, offers: e2.exchange.offers.filter((t3) => !(t3.give.items ?? []).some((t4) => Yr(t4.id) && !fn(e2.id, t4.id))).map((e3) => (e3.give.items ?? []).some((e4) => va.has(e4.id)) ? { ...e3, give: ya(e3.give, new Set((e3.give.items ?? []).map((e4) => e4.id).filter((e4) => !va.has(e4)))) } : e3) } } : {} };
}, M = ma.map(ba), N = Object.fromEntries(M.map((e2) => [e2.id, e2])), xa = [{ id: `activity`, name: `Hoạt động` }, { id: `combat`, name: `Chiến đấu` }, { id: `craft`, name: `Chế tạo` }, { id: `growth`, name: `Tu luyện & tiến trình` }, { id: `social`, name: `Xã hội` }], Sa = [{ id: `ltExchange`, name: `Đổi Linh Thạch`, group: `growth` }, { id: `festival`, name: `Lễ Hội Tháng`, group: `activity` }, { id: `festivalFish`, name: `Lễ hội · Câu Linh Ngư`, group: `activity` }, { id: `festivalMemory`, name: `Lễ hội · Lật Ngọc Ghi Nhớ`, group: `activity` }, { id: `festivalRunner`, name: `Lễ hội · Ngự Kiếm Vượt Trận`, group: `activity` }, { id: `vault`, name: `Bí cảnh`, group: `activity` }, { id: `phongLo`, name: `Phong Lô`, group: `activity` }, { id: `tower`, name: `Trấn Yêu Tháp`, group: `activity` }, { id: `gboss`, name: `Yêu Vương tông môn`, group: `activity` }, { id: `treasure`, name: `Tàng Bảo Đồ`, group: `activity` }, { id: `hoangLang`, name: `Nhân Hoàng Cổ Lăng`, group: `activity` }, { id: `ngoaiVuc`, name: `Ngoại Vực Thiên Ma`, group: `activity` }, { id: `tienMinh`, name: `Tiên Minh Tranh Bá`, group: `activity` }, { id: `thanTuong`, name: `Thần Tướng Giáng Thế`, group: `activity` }, { id: `daoHoa`, name: `Đạo Hỏa Truyền Công`, group: `activity` }, { id: `tide`, name: `Thú Triều`, group: `activity` }, { id: `war`, name: `Chính Tà Chi Chiến`, group: `activity` }, { id: `xwar`, name: `Chiến Trường Liên Đấu`, group: `activity` }, { id: `crossLine`, name: `Tuyến Liên Server`, group: `social` }, { id: `tinhVuc`, name: `Tinh Vực Chiến`, group: `activity` }, { id: `tinhVucJoin`, name: `Tinh Vực — gia nhập / đổi vực`, group: `social` }, { id: `tinhVucSeat`, name: `Tinh Vực — chức tuần`, group: `social` }, { id: `tinhVucHall`, name: `Tinh Vực — mở Sảnh`, group: `social` }, { id: `tinhVucHail`, name: `Tinh Vực — loa chức`, group: `social` }, { id: `loud`, name: `Biển cả máy chủ (Hỷ Báo · Đại Cáo)`, group: `social` }, { id: `siege`, name: `Tranh Đoạt Địa Mạch`, group: `activity` }, { id: `arena`, name: `Tham gia Luận Kiếm`, group: `activity` }, { id: `thiDau`, name: `Thi Đấu Môn Phái`, group: `activity` }, { id: `fieldLeader`, name: `Thủ Lĩnh Dã Ngoại`, group: `activity` }, { id: `tongVan`, name: `Tông Vận`, group: `activity` }, { id: `arenaWin`, name: `Thắng Luận Kiếm`, group: `activity` }, { id: `quest`, name: `Hoàn thành nhiệm vụ`, group: `activity` }, { id: `daily`, name: `Nhiệm vụ ngày / tuần`, group: `activity` }, { id: `thuongHoi`, name: `Lệnh Thương Hội`, group: `activity` }, { id: `guildWar`, name: `Tông Đấu`, group: `activity` }, { id: `sign`, name: `Điểm danh Phúc Lợi`, group: `activity` }, { id: `guildSign`, name: `Điểm danh tông môn`, group: `activity` }, { id: `online`, name: `Online`, group: `activity` }, { id: `market`, name: `Thương Hội`, group: `activity` }, { id: `trade`, name: `Giao dịch`, group: `social` }, { id: `ltThuong`, name: `Linh thạch thường · cung từ Yêu Vương`, group: `growth` }, { id: `spend`, name: `Tiêu Tiên Ngọc`, group: `activity` }, { id: `festSpend`, name: `Lễ Hội Tháng · tiêu cho Lễ Hội Bảng`, group: `activity` }, { id: `evChest`, name: `Vạn Bảo Rương · Tiên Ngọc mua rương`, group: `activity` }, { id: `wheel`, name: `Vòng Quay Tiên Duyên`, group: `activity` }, { id: `kyDuyen`, name: `Kỳ Duyên Các · Xin Xăm`, group: `activity` }, { id: `tuiMu`, name: `Kỳ Duyên Các · Túi Mù`, group: `activity` }, { id: `vanThu`, name: `Kỳ Duyên Các · Vạn Thú Đàn`, group: `activity` }, { id: `afk`, name: `Treo máy khi thoát`, group: `activity` }, { id: `tuTam`, name: `Tu Tâm Ấn · bật tu vi +50% / mua thêm`, group: `activity` }, { id: `race`, name: `Tranh Bá · chốt bảng đua top`, group: `activity` }, { id: `alchemyOrder`, name: `Tranh Bá · đơn Luyện Đan`, group: `activity` }, { id: `smithOrder`, name: `Tranh Bá · đơn Luyện Khí`, group: `activity` }, { id: `points`, name: `Điểm Năng động`, group: `activity`, derived: true }, { id: `kill`, name: `Hạ quái thường`, group: `combat` }, { id: `elite`, name: `Hạ tinh anh`, group: `combat` }, { id: `rare`, name: `Hạ Kim Thân`, group: `combat` }, { id: `boss`, name: `Hạ Yêu Vương bãi`, group: `combat` }, { id: `groundLoot`, name: `Đồ rơi đất Yêu Vương bãi`, group: `combat` }, { id: `tranMon`, name: `Yêu Vương Trấn Môn`, group: `combat` }, { id: `worldBoss`, name: `Yêu Vương thế giới`, group: `combat` }, { id: `tideLeader`, name: `Thú Vương (Thú Triều)`, group: `combat` }, { id: `pk`, name: `PK ngoài bản đồ`, group: `combat` }, { id: `duel`, name: `Trận Luận Kiếm Đài`, group: `combat` }, { id: `thiDauMatch`, name: `Trận Thi Đấu Môn Phái`, group: `combat` }, { id: `warKill`, name: `Hạ địch Chính Tà · Địa Mạch`, group: `combat` }, { id: `tidePts`, name: `Điểm Thú Triều`, group: `combat` }, { id: `breakthrough`, name: `Đột phá cảnh giới`, group: `growth` }, { id: `loiKiep`, name: `Cửu Cửu Lôi Kiếp`, group: `growth` }, { id: `meditate`, name: `Đả tọa · bế quan`, group: `growth` }, { id: `companion`, name: `Trợ chiến · đồng hành`, group: `growth` }, { id: `fires`, name: `Lửa Trại`, group: `growth` }, { id: `sectSwap`, name: `Đổi phái (Chuyển Môn Lệnh)`, group: `growth` }, { id: `sonMon`, name: `Về Sơn Môn (truyền tống miễn phí về sơn môn phái mình)`, group: `growth` }, { id: `rootSwap`, name: `Trùng tu linh căn (Tẩy Căn Đan)`, group: `growth` }, { id: `genderSwap`, name: `Đổi giới (Âm Dương Đan)`, group: `growth` }, { id: `tpReset`, name: `Tâm Pháp: tẩy trang (Tẩy Tâm Đan / lượt miễn phí)`, group: `growth` }, { id: `tpRefund`, name: `Tâm Pháp: rút lẻ một điểm`, group: `growth` }, { id: `tpPageBuy`, name: `Tâm Pháp: mở trang mới`, group: `growth` }, { id: `tpKey`, name: `Tâm Pháp: lĩnh ngộ Ngộ Đạo (theo lối)`, group: `growth` }, { id: `cpSwap`, name: `Công Pháp: đổi tầng hai bí tịch (Hoán Pháp Đan)`, group: `growth` }, { id: `cpPageBuy`, name: `Công Pháp: mở trang bộ ô mới`, group: `growth` }, { id: `ptSwap`, name: `Pháp Tướng: đổi sao hai hình (Hoán Tướng Đan)`, group: `growth` }, { id: `ltTcSwap`, name: `Luyện Thể: chọn lại thể chất (Hoán Thể Đan)`, group: `growth` }, { id: `kmTalSwap`, name: `Kinh Mạch: đổi thiên phú thêm lượt (Tẩy Mạch Đan)`, group: `growth` }, { id: `enhance`, name: `Cường hóa`, group: `craft` }, { id: `inherit`, name: `Kế thừa cường hóa`, group: `craft` }, { id: `reforge`, name: `Tái tạo`, group: `craft` }, { id: `reforgeTake`, name: `Tái tạo: lấy dòng mới (còn lại là giữ dòng cũ)`, group: `craft` }, { id: `revalue`, name: `Tái tạo thần khí (Thiên Đảo Tinh)`, group: `craft` }, { id: `weaponSect`, name: `Đổi vũ khí sang phái mình (Hoán Binh Phù)`, group: `craft` }, { id: `ascend`, name: `Thăng phẩm`, group: `craft` }, { id: `refine`, name: `Tinh luyện`, group: `craft` }, { id: `jadeOd`, name: `Mặc Ngọc: ôn dưỡng (theo giai)`, group: `craft` }, { id: `jadeHeart`, name: `Mặc Ngọc: Ngọc Tâm (mốc · hướng, Tẩy Tâm)`, group: `craft` }, { id: `jadeWash`, name: `Mặc Ngọc: Tẩy Ngọc (lượt miễn phí / trả đá · đá đốt · số khoá · dòng đỏ · bảo hiểm nổ · đá rơi Hoàng Lăng)`, group: `craft` }, { id: `craft`, name: `Luyện đan`, group: `craft` }, { id: `craftGear`, name: `Luyện khí`, group: `craft` }, { id: `transferLine`, name: `Truyền Dòng`, group: `craft` }, { id: `gem`, name: `Ngọc khảm`, group: `craft` }, { id: `sword`, name: `Phi kiếm`, group: `craft` }, { id: `root`, name: `Linh căn`, group: `craft` }, { id: `luyenThe`, name: `Luyện thể`, group: `craft` }, { id: `nguyenThan`, name: `Nguyên Thần`, group: `craft` }, { id: `congPhap`, name: `Công Pháp`, group: `craft` }, { id: `matTich`, name: `Mật Tịch Môn Phái`, group: `craft` }, { id: `tayPhach`, name: `Thể Phách · tẩy`, group: `craft` }, { id: `machCanh`, name: `Kinh Mạch · Mạch Cảnh`, group: `craft` }, { id: `thinhThan`, name: `Thỉnh Thần`, group: `growth` }, { id: `giacTinh`, name: `Pháp Tướng · Giác Tỉnh`, group: `craft` }, { id: `mlForge`, name: `Mệnh Luân · đúc`, group: `craft` }, { id: `mlLevel`, name: `Mệnh Luân · Cường Luân`, group: `craft` }, { id: `mlWash`, name: `Mệnh Luân · Tẩy Luyện`, group: `craft` }, { id: `thuCu`, name: `Thú Cụ · rèn`, group: `craft` }, { id: `tcWash`, name: `Thú Cụ · Tẩy Luyện`, group: `craft` }, { id: `mlFeed`, name: `Mệnh Luân · Thôn Phệ`, group: `craft` }, { id: `mlSalvage`, name: `Mệnh Luân · phân giải luân`, group: `craft` }, { id: `boxSalvage`, name: `Mệnh Luân · phân giải hạp`, group: `craft` }, { id: `dvPick`, name: `Đạo Vực · chọn hệ`, group: `growth` }, { id: `dvUp`, name: `Đạo Vực · Tế Vực`, group: `craft` }, { id: `dvWash`, name: `Đạo Vực · Khắc Văn`, group: `craft` }, { id: `dvBreak`, name: `Đạo Vực · đột phá`, group: `craft` }, { id: `dvCast`, name: `Đạo Vực · bật vực`, group: `combat` }, { id: `ttLight`, name: `Tinh Tú Đồ · thắp sao`, group: `craft` }, { id: `ttDraw`, name: `Tinh Tú Đồ · Quan Tinh`, group: `craft` }, { id: `ttLuc`, name: `Tinh Tú Đồ · Tinh Lực`, group: `craft` }, { id: `ttMelt`, name: `Tinh Tú Đồ · Hoá Tủy`, group: `craft` }, { id: `dqPick`, name: `Đạo Quả · chọn quả`, group: `growth` }, { id: `dqSwap`, name: `Đạo Quả · đổi nhánh`, group: `growth` }, { id: `dqUp`, name: `Đạo Quả · Ngưng Quả`, group: `craft` }, { id: `dqTuVi`, name: `Đạo Quả · Đạo Nguyên từ tu vi`, group: `growth` }, { id: `dqMigrate`, name: `Đạo Quả · quy đổi Đạo Hạnh`, group: `growth` }, { id: `dqDrop`, name: `Đạo Quả · Đạo Nguyên Đan rơi`, group: `growth` }, { id: `tuLuyen`, name: `Tu Luyện Tuần · lượt đếm`, group: `growth` }, { id: `boiLinh`, name: `Bồi Linh · đan đã dùng`, group: `growth` }, { id: `onKiem`, name: `Ôn Kiếm · đá đã dùng`, group: `growth` }, { id: `boiLuan`, name: `Bồi Luân · đan đã dùng`, group: `growth` }, { id: `thuDraw`, name: `Vạn Thú Đàn · lượt rút (đua)`, group: `growth` }, { id: `kdDraw`, name: `Kỳ Duyên Các · lượt rút (đua)`, group: `growth` }, { id: `cosStar`, name: `Ngoại Quan Thăng Tinh · Thải Vân đã dùng`, group: `growth` }, { id: `powerUp`, name: `Lực chiến vượt đỉnh tuần`, group: `growth` }, { id: `hongMong`, name: `Khảm ngọc · Hồng Mông đã luyện`, group: `growth` }, { id: `lkTuy`, name: `Lôi Kiếp · Lôi Tủy đã dùng Tôi Lôi Thể`, group: `growth` }, { id: `ttTuy`, name: `Tinh Tú · Tinh Tủy đã dùng nâng Tinh Lực`, group: `growth` }, { id: `giaVien`, name: `Gia Viên · thu hoạch`, group: `growth` }, { id: `gvBrew`, name: `Gia Viên · luyện Đan`, group: `craft` }, { id: `gvOrder`, name: `Gia Viên · Dược Hội`, group: `growth` }, { id: `gvFish`, name: `Gia Viên · vớt Linh Ngư`, group: `growth` }, { id: `gvEvent`, name: `Gia Viên · sự kiện vườn`, group: `growth` }, { id: `gvDecor`, name: `Gia Viên · bày trí`, group: `growth` }, { id: `gvVisit`, name: `Gia Viên · tham quan (tán thưởng, lưu bút)`, group: `social` }, { id: `gvShop`, name: `Gia Viên · hàng Động Phủ (trả phí)`, group: `growth` }, { id: `exchange`, name: `Quầy đổi ấn`, group: `craft` }, { id: `gearBox`, name: `Hạp trang bị · đổi / mở`, group: `craft` }, { id: `hoaTinh`, name: `Lò Hóa Tinh`, group: `craft` }, { id: `kyNgo`, name: `Kỳ Ngộ`, group: `growth` }, { id: `dex`, name: `Bách Yêu Lục · quà trang`, group: `growth` }, { id: `trader`, name: `Tiên Thương · mở ưu đãi`, group: `growth` }, { id: `push`, name: `Web Push · nhắc cá nhân`, group: `growth` }, { id: `cards`, name: `Thẻ ngọc khoá (Tuần · Nguyệt · Trường Sinh) · mua`, group: `growth` }, { id: `horn`, name: `Kim Loa · câu đã gửi`, group: `social` }, { id: `useBuy`, name: `Mua thêm lượt (bí cảnh · Luận Kiếm)`, group: `growth` }, { id: `reviveHere`, name: `Hồi sinh tại chỗ`, group: `growth` }, { id: `recall`, name: `Tìm Lại Cơ Duyên`, group: `growth` }, { id: `hongBao`, name: `Lì Xì Tông Môn`, group: `social` }, { id: `pass`, name: `Lệnh Bài · Tôn Quý · Thượng Phẩm · Thăng Mốc`, group: `growth` }, { id: `topupPack`, name: `Gói Tiên Ngọc · đổi Kim Phiếu`, group: `growth` }, { id: `fund`, name: `Quỹ · mua + nhận mốc`, group: `growth` }, { id: `eventTier`, name: `Mốc sự kiện · lượt nhận`, group: `growth` }, { id: `spendWash`, name: `Tiêu ngọc vòng · ngọc bán chợ trừ khỏi bảng tiêu`, group: `growth` }, { id: `eventDrop`, name: `Đồ sự kiện đổi quà · rơi + trần ngày`, group: `growth` }, { id: `wedding`, name: `Hôn lễ`, group: `social` }, { id: `partner`, name: `Đạo lữ`, group: `social` }, { id: `pet`, name: `Linh thú`, group: `social` }, { id: `mentor`, name: `Sư đồ`, group: `social` }, { id: `guildGo`, name: `Truyền Tống Trận (tông)`, group: `social` }, { id: `sworn`, name: `Kết Nghĩa`, group: `social` }, { id: `auction`, name: `Tông Môn Đấu Bảo`, group: `social` }, { id: `spar`, name: `Tỉ thí`, group: `social` }, { id: `gvCare`, name: `Gia Viên · chăm hộ`, group: `social` }, { id: `gvSteal`, name: `Gia Viên · hái trộm`, group: `social` }], Ca = Object.fromEntries(Sa.map((e2) => [e2.id, e2])), wa = (e2) => Ca[e2]?.name ?? e2, Ta = { n: `lượt`, tuvi: `tu vi`, lt: `linh thạch`, items: `vật phẩm`, minutes: `phút`, win: `thắng`, lose: `thua`, draw: `hòa`, fail: `thất bại`, ok: `thành công`, guarded: `được cứu`, kill: `hạ được`, withdraw: `rút đi (chưa hạ)`, empty: `không ai đánh`, early: `về sớm (< 10 phút)`, full: `hết quỹ giờ`, end: `kết thúc`, ko: `hạ gục`, out: `ra khỏi vòng`, quit: `nhận thua`, gone: `bỏ trận`, dead: `ngã giữa trận`, time: `hết giờ`, hit: `bị chen ngang`, champ: `quán quân`, runner: `á quân`, semi: `bán kết`, top8: `tứ kết`, none: `vòng loại`, bye: `miễn đấu`, void: `huỷ (deploy)`, idle: `không ra tay`, stones: `ra linh thạch`, mats: `ra nguyên liệu`, jackpot: `trúng bảo vật`, guard: `gặp yêu thú giữ của`, rare: `gặp Kim Thân`, open: `mở ưu đãi`, buy: `mua`, ngoc: `Tiên Ngọc tiêu`, auto: `mở tự động`, ask: `mở khi chạm báo thiếu`, skip: `muốn mời mà bị chặn`, show: `tấm hiện ra`, quiet: `chỉ hiện huy hiệu`, close: `đóng tấm`, reopen: `mở lại tấm`, poor: `bấm Thỉnh Ngọc vì thiếu`, push: `tin nhắc gửi`, met: `gặp`, ripe: `đã chín (thiếu Tiên Duyên)`, star1: `lên 1 sao`, star2: `lên 2 sao`, star3: `lên 3 sao`, page: `đủ sao một trang`, title: `đạt danh hiệu`, card: `mua Bách Yêu Lệnh`, sent: `đã gửi`, back: `vào lại ≤ 1 giờ`, capped: `bị trần 2 tin / ngày chặn`, "back:open": `Hồi Quy · mở khung (vắng 7–13 ngày)`, "catch:open": `Hồi Quy Đuổi Kịp · mở khung (vắng ≥ 14 ngày)`, catch: `Hồi Quy Đuổi Kịp · nhận mốc`, "catch:khoa": `Hồi Quy Đuổi Kịp · ngọc khoá phát ra`, claim: `nhận mỗi ngày`, khoa: `ngọc khoá`, paid: `tiền thu`, deny: `bị chặn`, throw: `ném`, grab: `giật`, grant: `phát kèm gói nạp`, expired: `hết hạn còn phần`, wasted: `ngọc khoá bỏ phí`, passLv: `mốc mua thêm`, act: `rương Năng động`, vault: `bí cảnh`, arena: `Luận Kiếm`, avail: `có phần lỡ (đơn vị)`, phieu: `Kim Phiếu`, firstPay: `lần nạp đầu`, khoaGrab: `ngọc khoá đã giật`, pay: `thỉnh khi còn ưu đãi`, capHit: `bị trần ngày chặn`, capCut: `ngọc khoá trần cắt (để lại bao)`, refundBlock: `chặn ném (gói đã hoàn tiền)`, field: `ngoài bãi`, room: `phòng hoạt động`, boughtRun: `lượt bí cảnh mua thêm`, cut: `bị trần ngày cắt`, pill: `tốn đan`, hon: `ra Thần Tướng Hồn`, crit: `Bạo Thể (+1 bậc)`, ngocSpent: `Tiên Ngọc đã tiêu`, free: `lượt miễn phí`, pts: `đổi điểm`, thuc: `Thúc Linh`, dl: `dược lực`, repelled: `bị đẩy lùi`, revenge: `báo thù`, ha: `Hạ phẩm`, trung: `Trung phẩm`, thuong: `Thượng phẩm`, cuc: `Cực phẩm` }, Ea = [`sat`, `ho`, `thuat`], Da = [0, 0, 5, 15, 30, 45], Oa = [0, 1, 5, 10, 15, 20], ka = [0, 1, 4, 5, 10, 10], Aa = (e2, t2, n2, r2) => ({ on: e2, chance: t2, icd: n2, ...r2 }), ja = { sat: 0, ho: 120, thuat: 240 }, P = (e2, t2, n2) => [ja[e2] + t2, n2], F = [0, 13.5, 22, 30, 37, 44], Ma = [{ id: `root`, icon: `yin-yang`, kind: `root`, ring: 0, at: [0, 0], max: 0 }, ...[0, 1, 2, 3, 4, 5].map((e2) => ({ id: `core${e2}`, icon: ``, kind: `core`, ring: 1, at: [30 + e2 * 60, F[1]], max: 5, req: [`root`] })), { id: `satY`, icon: `tpg-satY`, kind: `minor`, branch: `sat`, ring: 1, at: P(`sat`, 0, F[2]), max: 8, req: [`root`], per: { atkPct: 6e-3 } }, { id: `baoTam`, icon: `tpg-baoTam`, kind: `minor`, branch: `sat`, ring: 2, at: P(`sat`, -17, F[3]), max: 8, req: [`satY`], per: { crit: 3e-3 } }, { id: `tocKich`, icon: `tpg-tocKich`, kind: `minor`, branch: `sat`, ring: 2, at: P(`sat`, 17, F[3]), max: 5, req: [`satY`], per: { aspdPct: 75e-4 } }, { id: `cuongKich`, icon: `tpg-cuongKich`, kind: `minor`, branch: `sat`, ring: 3, at: P(`sat`, 0, F[4] - 1.5), max: 8, any: [`baoTam`, `tocKich`], per: { critDmg: 0.0125 } }, { id: `tuyetSat`, icon: `tpg-tuyetSat`, kind: `notable`, branch: `sat`, ring: 3, at: P(`sat`, -33, F[4] + 2), max: 1, req: [`baoTam`], skill: { when: `single`, power: 1.06 } }, { id: `baoLiet`, icon: `tpg-baoLiet`, kind: `notable`, branch: `sat`, ring: 3, at: P(`sat`, 33, F[4] + 2), max: 1, req: [`tocKich`], skill: { when: `aoe`, power: 1.05, area: 1.1 } }, { id: `doanHon`, icon: `tpg-doanHon`, kind: `notable`, branch: `sat`, ring: 4, at: P(`sat`, -16, F[5]), max: 1, req: [`tuyetSat`, `cuongKich`], skill: { when: `single`, execute: { below: 0.3, mult: 1.25 } } }, { id: `huyetAn`, icon: `tpg-huyetAn`, kind: `notable`, branch: `sat`, ring: 4, at: P(`sat`, 16, F[5]), max: 1, req: [`baoLiet`, `cuongKich`], proc: Aa(`crit`, 1, 0, { effect: { id: `satTam`, to: `self`, durationMs: 6e3 }, desc: `Bạo kích: +1 tầng Sát Tâm (tối đa 5, 6 giây) — mỗi tầng sát thương +1%.` }) }, { id: `satDao`, icon: `tp-sat-dao`, kind: `key`, branch: `sat`, ring: 5, at: P(`sat`, 0, F[5] + 4), max: 1, any: [`doanHon`, `huyetAn`], mods: { critDmg: 0.25, dmgTakenPct: 0.15 } }, { id: `kimThan`, icon: `tpg-kimThan`, kind: `minor`, branch: `ho`, ring: 1, at: P(`ho`, 0, F[2]), max: 8, req: [`root`], per: { maxHpPct: 75e-4 } }, { id: `thietBich`, icon: `tpg-thietBich`, kind: `minor`, branch: `ho`, ring: 2, at: P(`ho`, -17, F[3]), max: 8, req: [`kimThan`], per: { defPct: 75e-4, resPct: 75e-4 } }, { id: `hoiXuan`, icon: `tpg-hoiXuan`, kind: `minor`, branch: `ho`, ring: 2, at: P(`ho`, 17, F[3]), max: 8, req: [`kimThan`], per: { healPct: 0.0125 } }, { id: `hapHuyet`, icon: `tpg-hapHuyet`, kind: `minor`, branch: `ho`, ring: 3, at: P(`ho`, 0, F[4] - 1.5), max: 5, any: [`thietBich`, `hoiXuan`], per: { lifesteal: 5e-3 } }, { id: `hoThe`, icon: `tpg-hoThe`, kind: `notable`, branch: `ho`, ring: 3, at: P(`ho`, -33, F[4] + 2), max: 1, req: [`thietBich`], proc: Aa(`hurt`, 1, 12e3, { effect: { id: `shield`, to: `self`, durationMs: 5e3, shieldPct: 0.06 }, desc: `Bị đánh: dựng khiên 6% khí huyết (5 giây, mỗi 12 giây một lần).` }) }, { id: `phanChan`, icon: `tpg-phanChan`, kind: `notable`, branch: `ho`, ring: 3, at: P(`ho`, 33, F[4] + 2), max: 1, req: [`hoiXuan`], mods: { reflect: 0.05 } }, { id: `batKhuat`, icon: `tpg-batKhuat`, kind: `notable`, branch: `ho`, ring: 4, at: P(`ho`, -16, F[5]), max: 1, req: [`hoThe`, `hapHuyet`], lowHp: true, mods: { dmgTakenPct: -0.15 } }, { id: `hoMenh`, icon: `tpg-hoMenh`, kind: `notable`, branch: `ho`, ring: 4, at: P(`ho`, 16, F[5]), max: 1, req: [`phanChan`, `hapHuyet`], proc: Aa(`hurt`, 0.15, 6e3, { heal: 0.03, desc: `Bị đánh: 15% hồi 3% khí huyết (mỗi 6 giây tối đa một lần).` }) }, { id: `hoDao`, icon: `tp-ho-dao`, kind: `key`, branch: `ho`, ring: 5, at: P(`ho`, 0, F[5] + 4), max: 1, any: [`batKhuat`, `hoMenh`], mods: { dmgTakenPct: -0.2, dmgPct: -0.1 } }, { id: `linhHai`, icon: `tpg-linhHai`, kind: `minor`, branch: `thuat`, ring: 1, at: P(`thuat`, 0, F[2]), max: 8, req: [`root`], per: { maxMpPct: 0.01, dmgPct: 2e-3 } }, { id: `ngungThan`, icon: `tpg-ngungThan`, kind: `minor`, branch: `thuat`, ring: 2, at: P(`thuat`, -17, F[3]), max: 8, req: [`linhHai`], per: { cdr: 4e-3 } }, { id: `thanPhap`, icon: `tpg-thanPhap`, kind: `minor`, branch: `thuat`, ring: 2, at: P(`thuat`, 17, F[3]), max: 8, req: [`linhHai`], per: { dodge: 25e-4 } }, { id: `thanToc`, icon: `tpg-thanToc`, kind: `minor`, branch: `thuat`, ring: 3, at: P(`thuat`, 0, F[4] - 1.5), max: 5, any: [`ngungThan`, `thanPhap`], per: { speedPct: 0.01 } }, { id: `tranHon`, icon: `tpg-tranHon`, kind: `notable`, branch: `thuat`, ring: 3, at: P(`thuat`, -33, F[4] + 2), max: 1, req: [`ngungThan`], skill: { when: `cc`, ccDur: 1.25 } }, { id: `trienMien`, icon: `tpg-trienMien`, kind: `notable`, branch: `thuat`, ring: 3, at: P(`thuat`, 33, F[4] + 2), max: 1, req: [`thanPhap`], skill: { when: `dot`, dotDur: 1.3 } }, { id: `khoiLoi`, icon: `tpg-khoiLoi`, kind: `notable`, branch: `thuat`, ring: 4, at: P(`thuat`, -16, F[5]), max: 1, req: [`tranHon`, `thanToc`], skill: { when: `summon`, power: 1.1, summonDur: 1.3 } }, { id: `huyenDieu`, icon: `tpg-huyenDieu`, kind: `notable`, branch: `thuat`, ring: 4, at: P(`thuat`, 16, F[5]), max: 1, req: [`trienMien`, `thanToc`], skill: { when: `ult`, cd: 0.85 } }, { id: `thuatDao`, icon: `tp-thuat-dao`, kind: `key`, branch: `thuat`, ring: 5, at: P(`thuat`, 0, F[5] + 4), max: 1, any: [`khoiLoi`, `huyenDieu`], skill: { when: `all`, cd: 0.8, mp: 1.4, paidPower: 1.08 } }, { id: `phaQuan`, icon: `tpg-phaQuan`, kind: `minor`, branch: `sat`, ring: 2, at: P(`sat`, -45, 28), max: 8, req: [`satY`], per: { pen: 5e-3 } }, { id: `chuanTam`, icon: `tpg-chuanTam`, kind: `minor`, branch: `sat`, ring: 2, at: P(`sat`, 45, 28), max: 8, req: [`satY`], per: { hit: 6e-3 } }, { id: `kimCuong`, icon: `tpg-kimCuong`, kind: `minor`, branch: `ho`, ring: 2, at: P(`ho`, -45, 28), max: 8, req: [`kimThan`], per: { critRes: 2e-3, critDmgRes: 4e-3 } }, { id: `dieuThu`, icon: `tpg-dieuThu`, kind: `minor`, branch: `ho`, ring: 2, at: P(`ho`, 45, 28), max: 8, req: [`kimThan`], per: { healOut: 0.0125 } }, { id: `dinhTam`, icon: `tpg-dinhTam`, kind: `minor`, branch: `thuat`, ring: 2, at: P(`thuat`, -45, 28), max: 8, req: [`linhHai`], per: { effRes: 5e-3, elemRes: 3e-3 } }, { id: `nguHanh`, icon: `tpg-nguHanh`, kind: `minor`, branch: `thuat`, ring: 2, at: P(`thuat`, 45, 28), max: 8, req: [`linhHai`], per: { effHit: 8e-3, dotPct: 8e-3, elemAtk: 3e-3 } }, { id: `huyetChien`, icon: `tpg-huyetChien`, kind: `bridge`, bridge: [`sat`, `ho`], ring: 4, at: [60, F[4] + 4.5], max: 1, proc: Aa(`crit`, 1, 1500, { heal: 0.02, desc: `Bạo kích: hồi 2% khí huyết (mỗi 1,5 giây tối đa một lần).` }) }, { id: `tinhTam`, icon: `tpg-tinhTam`, kind: `bridge`, bridge: [`ho`, `thuat`], ring: 4, at: [180, F[4] + 4.5], max: 1, mpGuard: 0.15 }, { id: `lienHoan`, icon: `tpg-lienHoan`, kind: `bridge`, bridge: [`thuat`, `sat`], ring: 4, at: [300, F[4] + 4.5], max: 1, skill: { when: `multi`, power: 1.05 } }], Na = Object.fromEntries(Ma.map((e2) => [e2.id, e2])), Pa = Ma.filter((e2) => e2.kind === `key`).map((e2) => e2.id), Fa = (e2) => typeof e2 == `string` && Object.hasOwn(Na, e2) && e2 !== `root`, I = [[`core0`, 3], [`core1`, 3], [`core2`, 3]], L = [[`core3`, 3], [`core4`, 3], [`core5`, 3], [`core0`, 5], [`core1`, 5], [`core2`, 5], [`core3`, 5], [`core4`, 5], [`core5`, 5]], R = [[`satY`, 8], [`baoTam`, 8], [`cuongKich`, 8], [`tuyetSat`, 1], [`doanHon`, 1], [`satDao`, 1]], Ia = [[`satY`, 8], [`tocKich`, 5], [`cuongKich`, 4], [`baoLiet`, 1], [`huyetAn`, 1]], La = [[`kimThan`, 8], [`thietBich`, 8], [`hapHuyet`, 3], [`hoThe`, 1], [`batKhuat`, 1], [`hoDao`, 1]], Ra = [[`kimThan`, 5], [`hoiXuan`, 8], [`hapHuyet`, 5], [`phanChan`, 1], [`hoMenh`, 1]], za = [[`linhHai`, 8], [`ngungThan`, 8], [`thanToc`, 2], [`tranHon`, 1], [`khoiLoi`, 1]], Ba = [[`linhHai`, 8], [`thanPhap`, 6], [`thanToc`, 2], [`trienMien`, 1], [`huyenDieu`, 1], [`thuatDao`, 1]], Va = [[`kimThan`, 8], [`satY`, 8], [`linhHai`, 8], [`thietBich`, 8], [`ngungThan`, 8], [`hoiXuan`, 8], [`baoTam`, 8], [`thanPhap`, 8], [`tocKich`, 5], [`thanToc`, 5], [`hapHuyet`, 5], [`cuongKich`, 8]], z = (...e2) => [...e2.flat(), ...Va], Ha = { thaiHu: { pve: z(I, R, [[`tocKich`, 5], [`baoLiet`, 1], [`huyetAn`, 1]], L), pvp: z(I, R, [[`kimThan`, 6], [`huyetChien`, 1]], L) }, tinhLien: { pve: z(I, La, [[`hoiXuan`, 4], [`phanChan`, 1], [`satY`, 6]], L), pvp: z(I, Ra, [[`thietBich`, 6], [`hoThe`, 1]], L) }, viemHoang: { pve: z(I, Ia, [[`linhHai`, 6], [`ngungThan`, 4]], L), pvp: z(I, Ba, [[`satY`, 6], [`lienHoan`, 1]], L) }, uMinh: { pve: z(I, Ia, Ra, L), pvp: z(I, R.slice(0, 4), Ra, [[`huyetChien`, 1]], L) }, vanCo: { pve: z(I, Ba, [[`satY`, 6]], L), pvp: z(I, Ba.slice(0, 4), [[`ngungThan`, 6], [`tranHon`, 1]], L) }, miAnh: { pve: z(I, R, [[`tocKich`, 5]], L), pvp: z(I, R, [[`linhHai`, 4], [`thanPhap`, 6], [`lienHoan`, 1]], L) }, thienCo: { pve: z(I, za, [[`satY`, 6], [`ngungThan`, 8]], L), pvp: z(I, za, [[`kimThan`, 6], [`thietBich`, 6]], L) }, tuLa: { pve: z(I, Ia, [[`kimThan`, 6], [`hapHuyet`, 3]], L), pvp: z(I, Ia, La.slice(0, 4), [[`huyetChien`, 1]], L) }, bangTam: { pve: z(I, za.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], L), pvp: z(I, za.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], L) }, biNgan: { pve: z(I, Ra, [[`linhHai`, 6], [`ngungThan`, 6]], L), pvp: z(I, Ra, La.slice(0, 2), [[`tinhTam`, 1]], L) }, batCuc: { pve: z(I, R.slice(0, 4), [[`kimThan`, 6], [`hapHuyet`, 3]], L), pvp: z(I, R.slice(0, 4), La.slice(0, 3), [[`huyetChien`, 1]], L) }, nguThi: { pve: z(I, Ia, [[`linhHai`, 6], [`ngungThan`, 4]], L), pvp: z(I, za.slice(0, 4), Ra.slice(0, 3), [[`tinhTam`, 1]], L) }, thanhTruc: { pve: z(I, R, [[`tocKich`, 5], [`lienHoan`, 1]], L), pvp: z(I, R.slice(0, 4), [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], L) }, hacGiao: { pve: z(I, Ia, [[`kimThan`, 6], [`hapHuyet`, 3]], L), pvp: z(I, La.slice(0, 4), R.slice(0, 3), [[`huyetChien`, 1]], L) }, minhDuc: { pve: z(I, za.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], L), pvp: z(I, za.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], L) }, thaiAm: { pve: z(I, Ia, [[`linhHai`, 6], [`ngungThan`, 4]], L), pvp: z(I, R, [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], L) } }, Ua = [0, 300, 600], Wa = Ua.length, Ga = 3e4, Ka = 5e3, qa = `tayTamDan`, Ja = String.raw`\p{Script=Latin}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー가-힣\p{Script=Thai}\p{N}_`, Ya = RegExp(`^[${Ja}]+(?: [${Ja}]+)*$`, `u`), Xa = /(?:^| )\p{M}|\p{M}{3}|[⺀-⿿]/u, Za = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]/u, Qa = (e2) => [...e2].reduce((e3, t2) => e3 + (Za.test(t2) ? 2 : +!/\p{M}/u.test(t2)), 0), $a = (e2) => e2.normalize(`NFC`).trim(), eo = (e2, t2 = 12, n2 = 2) => {
  let r2 = $a(e2), i2 = r2.replace(/ำ/g, ``);
  return [...r2].length >= n2 && Qa(r2) <= t2 && Ya.test(r2) && !Xa.test(r2) && i2 === i2.normalize(`NFKC`);
}, to = [`linhHoan`, `thuGiap`, `loiTrao`, `linhDang`], no = { thuong: Zn.thuong, thuongPham: [0, 0, 25, 40, 28, 7] }, ro = 25, io = { linhHoan: { k: `force`, v: 0.12 }, thuGiap: { k: `maxHpPct`, v: 0.02 }, loiTrao: { k: `pow`, v: 0.12 }, linhDang: { k: `spd`, v: 0.1 } }, ao = { maxHpPct: 5e-3, dmgPct: 45e-4, crit: 4e-3, critDmg: 0.01, defPct: 8e-3, resPct: 8e-3, pvpDmgPct: 0.012, pvpTakenPct: -0.012, petPow: 0.03, petSpd: 0.02 }, oo = Object.keys(ao), so = (e2) => Math.max(1, Math.min(5, e2)), co = (e2, t2) => ao[e2.k] * (Kn[t2] ?? 0) * (e2.r / 100), lo = { thuong: { phien: 10, tinh: 5, than: 0 }, thuongPham: { phien: 10, tinh: 5, than: 2 } }, uo = (e2) => 2 * In(e2), fo = 40, po = 200, mo = Wn, ho = [0, 6, 18, 60, 160, 1 / 0], go = er, _o = (e2, t2) => e2.q >= 5 ? `max` : t2 === e2.uid ? `pending` : null;
function vo(e2, t2, n2, r2, i2) {
  let a2 = Ln(r2, t2, 5, no), { fp: o2, tp: s2 } = n2;
  return t2 === `thuong` ? (o2 + 1 >= ro && (a2 = Math.max(a2, 4)), o2 = a2 >= 4 ? 0 : o2 + 1) : (s2 + 1 >= 30 && (a2 = 5), s2 = a2 >= 5 ? 0 : s2 + 1), { inst: { uid: i2, slot: e2, q: a2, lines: Qn(oo, [], so(a2), r2) }, fp: o2, tp: s2 };
}
function yo(e2, t2, n2) {
  let r2 = (e2.f ?? 0) + t2, i2 = 0;
  for (; e2.q < 5 && r2 >= ho[e2.q]; ) r2 -= ho[e2.q], e2.q++, i2++, e2.lines = Qn(oo, e2.lines, so(e2.q), n2);
  return e2.q >= 5 && (r2 = 0), r2 > 0 ? e2.f = r2 : delete e2.f, i2;
}
function bo(e2, t2, n2) {
  if (!e2 || !t2) return `none`;
  if (e2.pend) return `pending`;
  let r2 = t2.lines.length;
  return new Set(n2).size !== n2.length || n2.some((e3) => !Number.isInteger(e3) || e3 < 0 || e3 >= r2) || n2.length >= r2 ? `lock` : null;
}
var xo = (e2) => e2 ? to.map((t2) => e2.list.find((n2) => n2.uid === e2.on[t2])).filter((e3) => !!e3) : [];
function So(e2) {
  let t2 = { force: 0, pow: 0, spd: 0 };
  for (let n2 of xo(e2.thuCu)) {
    let e3 = io[n2.slot], r2 = Kn[n2.q] ?? 0;
    e3.k !== `maxHpPct` && (t2[e3.k] += e3.v * r2);
    for (let e4 of n2.lines) e4.k === `petPow` ? t2.pow += co(e4, n2.q) : e4.k === `petSpd` && (t2.spd += co(e4, n2.q));
  }
  return t2;
}
function Co(e2) {
  let t2 = io[e2.slot];
  return a([t2.k === `maxHpPct` ? { maxHpPct: t2.v * (Kn[e2.q] ?? 0) } : {}, ...e2.lines.filter((e3) => e3.k !== `petPow` && e3.k !== `petSpd`).map((t3) => ({ [t3.k]: co(t3, e2.q) }))]);
}
var wo = (e2) => e2.pets?.out ? a(xo(e2.thuCu).map(Co)) : {}, To = (e2) => e2.r >= 95;
function Eo(e2, t2) {
  let n2 = e2 === 1 ? 0 : e2 >= 2 && e2 <= 3 ? 1 : e2 >= 4 && e2 <= 10 ? 2 : 3, r2 = [{ id: Ue, qty: [4, 3, 2, 2][n2] }, { id: _n, qty: [3, 2, 1, 1][n2] }];
  return t2() < (n2 <= 1 ? 0.1 : 0.05) && r2.push({ id: kn, qty: 1 }), r2;
}
var Do = [80, 100, 150, 200, 250, 300, 400, 500, 650, 800], Oo = (e2) => 10 + Math.min(10, Math.max(0, e2.pets?.extra ?? 0)), ko = (e2) => Do[Math.max(0, e2.pets?.extra ?? 0)], Ao = 2e3, jo = [0, 1, 0.4, 0.2, 0.04], Mo = [0, 1, 5, 10, 50], No = (e2) => (e2.aptTry ?? 0) + 1 >= (Mo[e2.apt] ?? 1), Po = 0.5, Fo = (e2) => Math.max(10, Math.round(Ge(e2) * 0.3)), Io = 0.12, Lo = (e2) => 1 + Io * Math.min(5, e2.star ?? 0), Ro = `thuLinhChau`, zo = [2, 4, 6, 9, 12], Bo = (e2) => zo[Math.min(e2, zo.length - 1)];
function Vo(e2) {
  let t2 = e2.normalize(`NFC`).replace(/\s+/g, ` `).trim();
  return t2 ? t2.length <= 24 && eo(t2, 12, 1) ? t2 : null : ``;
}
var Ho = 0.2, Uo = (e2) => 1 + +(e2.apt >= 3) + +(e2.apt >= 5) + +((e2.star ?? 0) >= 5), Wo = [0, 1, 1.25, 1.5], Go = (e2, t2) => Math.max(1, Math.min(3, e2.skillLv?.[t2] ?? 1)), Ko = (e2) => e2, qo = { lietDiemMult: 1.5, hanBangMs: 3e3, hapHuyetPct: 0.3, phaGiapMs: 4e3, doanSinhMs: 5e3, hoChuHp: 0.4, hoChuShield: 0.12, hoChuCdMs: 3e4 };
function Jo(e2, t2 = 1) {
  let n2 = Wo[Math.max(1, Math.min(3, t2))];
  return { mods: ss(Dt[e2]?.mods ?? {}, n2), chance: Math.min(1, (Dt[e2]?.chance ?? 0) * n2), healPct: qo.hapHuyetPct * n2, shieldPct: qo.hoChuShield * n2 };
}
var Yo = [{ n: 2, mods: { maxHpPct: 0.01 } }, { n: 4, mods: { dmgPct: 0.01 } }, { n: 7, mods: { dmgPct: 0.01, defPct: 0.02, resPct: 0.02 } }, { n: 11, mods: { resPct: 3e-3 } }, { n: 15, mods: { dmgPct: 3e-3 } }], Xo = [{ n: 2, mods: { maxHpPct: 2e-3 } }, { n: 4, mods: { dmgPct: 2e-3 } }], Zo = 3e4, Qo = 0.5, $o = /* @__PURE__ */ new Set([`cuuVanLy`, `lietNhat`]), es = { star: 5, lv: 60, apt: 4, eggs: 5, pearls: 30 }, ts = 1.08, ns = (e2) => e2.evo ? [`done`] : [...(e2.star ?? 0) < es.star ? [`star`] : [], ...e2.lv < es.lv ? [`lv`] : [], ...e2.apt < es.apt ? [`apt`] : []], rs = (e2) => x[e2.sp]?.innate.v[+!!e2.evo] ?? 0, is = 0.75, as = (e2) => is * (0.4 + 0.15 * e2.apt) * (e2.lv / 10) * Lo(e2) * (e2.evo ? ts : 1), os = (e2) => {
  let t2 = x[e2.sp];
  if (!t2) return {};
  let n2 = as(e2);
  return Object.fromEntries(Object.entries(t2.mods).map(([e3, t3]) => [e3, t3 * n2]));
}, ss = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2])), cs = (e2) => a([...(e2.skills ?? []).map((t2) => Dt[t2]?.kind === `passive` ? Jo(t2, Go(e2, t2)).mods : {}), x[e2.sp]?.innate.id === `thachThe` ? { dmgTakenPct: -rs(e2) } : {}]), ls = (e2, t2) => !!e2.skills?.includes(t2);
function us(e2, t2, n2) {
  return t2.lock ? `lock` : n2 === `donor` && (t2.uid === e2?.out || e2?.guard?.includes(t2.uid)) ? `busy` : null;
}
var ds = (e2) => e2.pets?.out ? e2.pets.list.find((t2) => t2.uid === e2.pets.out) : void 0;
function fs(e2, t2) {
  if (!e2 || e2.guard?.includes(t2)) return null;
  if (t2 === e2.out) return `out`;
  let n2 = (e2.guard ?? []).filter((t3) => e2.list.some((e3) => e3.uid === t3));
  if (n2.length >= 2) return `full`;
  let r2 = e2.list.find((e3) => e3.uid === t2)?.sp;
  return [e2.out, ...n2].some((t3) => t3 && e2.list.find((e3) => e3.uid === t3)?.sp === r2) ? `sameSp` : null;
}
var ps = (e2) => {
  let t2 = ds(e2), n2 = new Set(t2 ? [t2.sp] : []), r2 = [];
  for (let i2 of (e2.pets?.guard ?? []).slice(0, 2)) {
    let a2 = e2.pets.list.find((e3) => e3.uid === i2);
    a2 && a2.uid !== t2?.uid && !n2.has(a2.sp) && (n2.add(a2.sp), r2.push(a2));
  }
  return r2;
}, ms = (e2) => {
  let t2 = ds(e2);
  if (!t2) return {};
  let n2 = 1 + So(e2).force, r2 = os(t2);
  return a([Object.fromEntries(Object.entries(r2).map(([e3, t3]) => [e3, t3 * n2])), cs(t2)]);
}, hs = (e2) => {
  let t2 = a(ps(e2).map(os));
  return Object.fromEntries(Object.entries(t2).map(([e3, t3]) => [e3, t3 * Ho]));
}, gs = (e2) => [.../* @__PURE__ */ new Set([...e2.pets?.book ?? [], ...(e2.pets?.list ?? []).map((e3) => e3.sp)])].filter((e3) => x[e3]), _s = (e2) => {
  let t2 = gs(e2).length;
  return a(Yo.filter((e3) => t2 >= e3.n).map((e3) => e3.mods));
}, vs = (e2) => {
  let t2 = {};
  for (let n2 of new Set((e2.pets?.list ?? []).map((e3) => e3.sp))) {
    let e3 = x[n2]?.chung;
    e3 && (t2[e3] = (t2[e3] ?? 0) + 1);
  }
  return t2;
}, ys = (e2) => a(Object.values(vs(e2)).flatMap((e3) => Xo.filter((t2) => e3 >= t2.n).map((e4) => e4.mods))), bs = (e2) => {
  let t2 = ds(e2);
  return t2 && x[t2.sp]?.innate.id === `thonBao` ? rs(t2) : 0;
}, xs = (e2) => Object.values(w).flatMap((t2) => t2.ride && e2.pets?.skins?.includes(t2.id) ? [t2.ride] : []), Ss = (e2, t2) => {
  let n2 = w[e2]?.stages, r2 = n2 && t2 !== void 0 ? n2.findIndex((e3) => t2 < e3) : -1;
  return r2 < 0 ? `` : `-s${r2 + 1}`;
}, Cs = (e2, t2) => e2.look && w[e2.look] ? `skin-${e2.look}${Ss(e2.look, t2)}` : e2.evo ? `${e2.sp}-evo` : e2.sp, ws = (e2 = ``) => {
  let t2 = e2.split(`:`)[3] ?? ``;
  return t2.startsWith(`skin-`) ? t2.slice(5).replace(/-s\d+$/, ``) : ``;
}, Ts = (e2, t2) => e2 && w[ws(t2)]?.ride || ``, Es = (e2) => (e2.evo ? x[e2.sp]?.evoName : x[e2.sp]?.name) ?? e2.sp, Ds = { same: 0.25, sinh: 0.1, skill: 0.1 }, Os = (e2, t2) => {
  let r2 = x[e2.sp]?.element;
  if (!r2 || !t2?.elements?.length) return null;
  let i2 = n(t2);
  return r2 === i2 ? `same` : Bn[r2] === i2 ? `sinh` : null;
}, ks = (e2, t2) => t2?.elements?.length ? (e2.skills ?? []).filter((e3) => Dt[e3]?.element === n(t2)).slice(0, 2) : [], As = (e2, t2) => {
  let n2 = Os(e2, t2);
  return 1 + (n2 ? Ds[n2] : 0) + Ds.skill * ks(e2, t2).length;
}, js = (e2, t2) => !x[t2.sp]?.tier || e2.sp === t2.sp;
function Ms(e2, t2) {
  let n2 = js(e2, t2) ? Math.max(t2.star ?? 0, (e2.star ?? 0) - 1) : t2.star ?? 0, r2 = Math.max(t2.lv, e2.lv), i2 = Uo({ ...t2, star: n2 }), a2 = [], o2 = {};
  for (let [n3, r3] of [...(e2.skills ?? []).map((t3) => [e2, t3]), ...(t2.skills ?? []).map((e3) => [t2, e3])]) {
    if (!Dt[r3]) continue;
    let e3 = Go(n3, r3);
    a2.includes(r3) || a2.push(r3), e3 > (o2[r3] ?? 1) && (o2[r3] = e3);
  }
  let s2 = a2.slice(0, i2), c2 = a2.slice(i2);
  for (let e3 of Object.keys(o2)) s2.includes(e3) || delete o2[e3];
  return { lv: r2, star: n2, skills: s2, skillLv: o2, lost: c2 };
}
var Ns = (e2) => Math.round(e2.lv * (4 + 2 * e2.apt) * Lo(e2) * (e2.evo ? ts : 1) + 60 * (e2.skills ?? []).filter((e3) => Dt[e3]).reduce((t2, n2) => t2 + Go(e2, n2), 0)), Ps = (e2) => (e2.pets?.list ?? []).reduce((e3, t2) => !e3 || Ns(t2) > Ns(e3) ? t2 : e3, void 0), Fs = (e2) => ({ ...e2, uid: `` }), Is = (e2) => Math.max(0, ...(e2.pets?.list ?? []).map(Ns)), Ls = (e2, t2) => (0.1 + 0.04 * e2.apt) * (0.6 + 0.4 * Math.min(1, e2.lv / Math.max(1, t2))) * Lo(e2), Rs = (e2, t2, n2) => Ls(e2, t2) * As(e2, n2.root) * (1 + So(n2).pow);
function zs(e2, t2, n2) {
  if (t2 <= 0) return 0;
  let r2 = 0;
  for (e2.exp += t2; e2.lv < n2 && e2.exp >= Fo(e2.lv); ) e2.exp -= Fo(e2.lv), e2.lv++, r2++;
  return e2.lv >= n2 && (e2.exp = Math.min(e2.exp, Fo(e2.lv))), e2.exp = Math.floor(e2.exp), r2;
}
var Bs = (e2, t2, n2) => {
  let r2 = e2.reduce((e3, n3) => e3 + t2(n3), 0), i2 = n2() * r2;
  for (let n3 of e2) if (i2 -= t2(n3), i2 < 0) return n3;
  return e2[e2.length - 1];
};
function Vs(e2, t2, n2) {
  let r2 = n2 && x[n2] ? n2 : Bs(qt, (e3) => e3.weight, t2).id;
  return { uid: e2, sp: r2, apt: x[r2].tier === `than` ? 4 : Bs([1, 2, 3, 4, 5], (e3) => yt[e3 - 1], t2), lv: 1, exp: 0, star: 0, skills: [] };
}
var Hs = (e2) => 1 + Math.floor(e2.lv / 10), Us = [1, 1, 2, 3, 5], Ws = (e2) => Us[Math.min(5, Math.max(1, e2.apt)) - 1], Gs = 9e5, Ks = 1600, qs = 0.35, Js = [`tinhLien`, `bangTam`, `biNgan`], Ys = 0.04, Xs = 3e3, Zs = { partner: `Đạo lữ`, friend: `Bạn bè`, guild: `Đồng môn`, peer: `Đạo hữu` }, Qs = (e2, t2) => e2.allyDay?.day === t2 ? e2.allyDay : { day: t2, used: 0, partner: false, lent: 0 }, $s = { elite: 3, boss: 10, act: 10 }, ec = [`vault`, `tower`, `tide`, `war`, `hoangLang`, `tienMinh`, `thanTuong`, `daoHoa`, `siege`, `gboss`], tc = [100, 300, 520, 1e3, 2e3], nc = (e2) => tc.filter((t2) => e2 >= t2).length, rc = 4e-3, ic = 0.5, ac = 6e5, oc = [0, 100, 300, 700, 1500, 3e3, 6e3, 1e4, 16e3, 25e3], sc = (e2) => oc.filter((t2) => e2 >= t2).length, cc = (e2) => oc.find((t2) => t2 > e2) ?? null, lc = { dmgPct: 5e-3, maxHpPct: 5e-3 }, uc = { maxHpPct: 3e-3, dmgPct: 15e-4 }, dc = [0, 1, 1.6, 2.5], fc = (e2) => e2, pc = (e2) => {
  if (!e2 || !e2.with) return {};
  let t2 = (dc[e2.tier] ?? 0) * Math.min(10, e2.lv);
  return Object.fromEntries(Object.entries(uc).map(([e3, n2]) => [e3, n2 * t2]));
}, mc = `nguyetLao`, hc = [null, { fee: 2e4, item: null, pool: 1e4, guests: 20, rose: false }, { fee: 131400, item: null, pool: 66e3, guests: 30, rose: false }, { fee: 0, item: `thinhLeBao`, pool: 4e4, guests: 60, rose: true }], gc = (e2) => e2 === 1 || e2 === 2 || e2 === 3, _c = 3e5, vc = 18e5, yc = 0.1, bc = [{ id: `tamY`, love: 1, icon: `portal` }, { id: `dongSinh`, love: 3, icon: `linked-rings` }, { id: `songKiem`, love: 5, icon: `crossed-swords` }], xc = (e2) => bc.find((t2) => t2.id === e2).love, Sc = { hp: 0.3, ms: 2e3, cdMs: 6e5 }, Cc = { range: 15, ms: 15e3, cdMs: 3e5 }, wc = (e2, t2) => e2.partnerDay?.day === t2 ? e2.partnerDay : { day: t2, gift: false, kills: 0, done: false }, Tc = { kills: 30, love: 30, stones: 2 }, Ec = [{ days: 7, items: [{ id: `duyenThach`, qty: 3 }], linhThach: 2e4 }, { days: 30, items: [{ id: `duyenThach`, qty: 8 }], linhThach: 5e4 }, { days: 100, items: [{ id: `duyenThach`, qty: 15 }, { id: `cuuCuuHong`, qty: 1 }], linhThach: 1e5 }, { days: 365, items: [{ id: `duyenThach`, qty: 30 }, { id: `cuuCuuHong`, qty: 3 }], linhThach: 3e5 }], Dc = 5e4, Oc = 2592e6, kc = 2592e5, Ac = (e2) => a([ms(e2), hs(e2), _s(e2), ys(e2), wo(e2), pc(e2.ring), pr(e2.sword), Rn(e2)]), jc = [`Tông chủ`, `Phó tông chủ`, `Trưởng lão`, `Nội môn`, `Ngoại môn`], Mc = { 0: 1, 1: 2, 2: 4 }, Nc = 5e3, Pc = [0, 2e3, 6e3, 14e3, 3e4, 6e4, 11e4, 19e4, 32e4, 52e4];
function Fc(e2) {
  let t2 = 1;
  for (let n2 = 1; n2 < Pc.length; n2++) e2 >= Pc[n2] && (t2 = n2 + 1);
  return t2;
}
var Ic = (e2) => e2 >= 10 ? null : Pc[e2] ?? null, Lc = (e2) => Pc[e2 - 1] ?? 0, Rc = (e2) => 25, zc = (e2) => e2 > 0 ? { maxHpPct: 0.01 * e2, dmgPct: 5e-3 * e2 } : {}, Bc = (e2) => e2 > 0 ? 0.02 * e2 : 0, Vc = { contrib: 100, exp: 3e3 }, Hc = (e2) => Math.round(Ut(e2) * 1 / 100) * 100, Uc = (e2) => Math.ceil(e2 / Vc.contrib);
function Wc(e2, t2, n2) {
  let r2 = (e3, t3) => Math.floor(Math.min(e3, n2) * t3 / n2);
  return { contrib: r2(t2, Vc.contrib) - r2(e2, Vc.contrib), exp: r2(t2, Vc.exp) - r2(e2, Vc.exp) };
}
var Gc = { cost: 100, exp: 3e3, contrib: 150 }, Kc = (e2) => Math.floor(e2 * 20 / Vc.contrib);
function qc(e2, t2, n2) {
  let r2 = Kc(n2), i2 = Math.min(r2, t2 + qn(e2));
  return { worth: Math.max(0, i2 - t2), ...Wc(Math.min(t2, r2), i2, n2) };
}
var Jc = (e2) => `guild.${e2.key ?? e2.item}`, Yc = [{ item: `daiHoanDan`, qty: 10, cost: 70, minLevel: 1, limit: { per: `week`, n: 5 } }, { item: `duongThuDan`, qty: 5, cost: 100, minLevel: 2, limit: { per: `week`, n: 5 } }, { item: `phaTranLoi`, qty: 1, cost: 50, minLevel: 3, limit: { per: `week`, n: 9 } }, { item: `hoMachPhu`, qty: 1, cost: 50, minLevel: 3, limit: { per: `week`, n: 9 } }, { item: `chienKy`, qty: 1, cost: 150, minLevel: 3, limit: { per: `week`, n: 6 } }, { item: `duongThuDan`, qty: 5, cost: 100, minLevel: 10, limit: { per: `week`, n: 5 }, hall: `quay`, key: `duongThuDan.quay` }, { item: `daiHoanDan`, qty: 10, cost: 70, minLevel: 10, limit: { per: `week`, n: 5 }, hall: `quay`, key: `daiHoanDan.quay` }, ...l.flatMap((e2) => e2.src.by === `guild` ? [{ item: y(e2.id), qty: 1, cost: e2.src.cost, minLevel: e2.src.lv }] : [])], Xc = [{ id: `rong`, name: `Kim Long`, art: `a golden-yellow Chinese dragon coiled in a ring around a glowing red pearl, rim gold with small red studs` }, { id: `phuong`, name: `Hỏa Phượng`, art: `a coral-red phoenix with spread wings and a long curling tail feather, rim warm orange` }, { id: `ho`, name: `Bạch Hổ`, art: `a cute white tiger head facing front with soft blue stripes and a small golden forehead mark made of three plain bars, rim sky blue` }, { id: `hac`, name: `Tiên Hạc`, art: `a white crane with a red crown flying over a small round pine and a puff of cloud, rim mint green` }, { id: `quy`, name: `Huyền Vũ`, art: `a round jade-green tortoise with a small purple snake coiled around its shell, rim plum purple` }, { id: `lan`, name: `Kỳ Lân`, art: `a cute jade-green qilin (Chinese unicorn) head with one small golden horn, a curly mane and a little flame at its cheek, rim jade green` }, { id: `kiem`, name: `Kiếm Môn`, art: `two crossed silver flying swords with gold guards over a small cloud, rim sky blue and white` }, { id: `thap`, name: `Bảo Tháp`, art: `a nine-eaved golden pagoda with red pillars on a small cloud base, rim crimson red` }, { id: `thaiCuc`, name: `Thái Cực`, art: `a taiji yin-yang disc encircled by an eight-trigram ring drawn as plain bold bars, rim white and navy` }, { id: `sen`, name: `Liên Hoa`, art: `one big pink lotus blossom on a green leaf with a tiny golden halo behind it, rim soft pink` }, { id: `hoLo`, name: `Hồ Lô`, art: `a golden calabash gourd with a red tassel and two xiangyun cloud scrolls beside it, rim amber` }, { id: `ngoc`, name: `Ngọc Bích`, art: `a round white-jade bi disc with a hole in the middle and a red Chinese knot with short tassels, rim jade green` }, { id: `nguyet`, name: `Nguyệt Quang`, art: `a lavender crescent moon cradling a small star over layered clouds, rim lavender` }, { id: `nhat`, name: `Thái Dương`, art: `a round golden sun disc with a black three-legged golden crow (Jin Wu) inside, NO rays, rim orange-gold` }, { id: `loi`, name: `Lôi Vân`, art: `a violet storm cloud shooting two golden lightning bolts, rim violet` }, { id: `son`, name: `Linh Sơn`, art: `three jade-green mountain peaks with a small waterfall and a plain sun disc half hidden behind a cloud (NO rays), rim forest green` }, { id: `bang`, name: `Băng Liên`, art: `a pale-blue ice lotus made of crystal petals with tiny snow sparkles, rim ice blue` }, { id: `quat`, name: `Mai Phiến`, art: `a folding fan with a plum-blossom branch painted on it, a red tassel on the handle, rim rose pink` }], Zc = (e2) => Xc.some((t2) => t2.id === e2), Qc = (e2, t2) => Zc(t2) ? t2 : Xc[Math.abs(e2) % Xc.length].id, $c = { invite: (e2) => e2 <= 2, notice: (e2) => e2 <= 1, emblem: (e2) => e2 <= 1, kick: (e2, t2) => e2 <= 1 && e2 < t2, setRank: (e2, t2, n2) => e2 === 0 ? n2 >= 1 : e2 === 1 && t2 > 1 && n2 > 1, disband: (e2) => e2 === 0, auto: (e2) => e2 <= 1 }, el = (e2, t2, n2) => !!e2 && t2 >= e2.realm && n2 >= e2.power, tl = (e2) => e2 <= 2, nl = [`12:00`, `17:00`, `22:00`], rl = nl.map((e2) => En(e2, 20)), il = 18e5;
function al(e2) {
  let t2 = [];
  for (let n2 = e2 + il; t2.length < 3; ) {
    let e3 = ie(n2, rl), r2 = e3.phase === `live` ? ie(e3.endsAt, rl).startsAt : e3.startsAt;
    t2.push(r2), n2 = r2 + 1;
  }
  return t2;
}
var ol = (e2, t2) => e2.startsAt <= t2 && t2 < e2.endsAt, sl = 0.5, cl = (e2, t2) => Math.min(e2, 20) + (t2 === `win` ? 10 : t2 === `draw` && e2 > 0 ? 3 : 0), ll = (e2) => e2 === 1 ? { exp: 3e4, contrib: 300 } : e2 === 2 ? { exp: 2e4, contrib: 200 } : e2 === 3 ? { exp: 15e3, contrib: 150 } : { exp: 8e3, contrib: 80 }, ul = 12e5, dl = (e2) => 3 + +!!gl(e2, `dai`), fl = 3e5, pl = 3e3, ml = (e2) => e2 <= 1, hl = [{ id: `kho`, exp: 9e5 }, { id: `tran`, exp: 14e5 }, { id: `quay`, exp: 2e6 }, { id: `dai`, exp: 28e5 }], gl = (e2, t2) => e2 >= hl.find((e3) => e3.id === t2).exp, _l = (e2, t2) => e2.guildGoDay?.day === g(t2) ? e2.guildGoDay.n : 0, vl = { kimCuong: { name: `Kim Cương Quyết`, desc: `Khí huyết tối đa`, mods: { maxHpPct: 0.01 } }, lietDuong: { name: `Liệt Dương Quyết`, desc: `Sát thương`, mods: { dmgPct: 8e-3 } }, huyenGiap: { name: `Huyền Giáp Quyết`, desc: `Phòng ngự và kháng phép`, mods: { defPct: 0.015, resPct: 0.015 } }, linhXu: { name: `Linh Xu Quyết`, desc: `Bạo kích`, mods: { crit: 4e-3 } } }, yl = Object.keys(vl), bl = (e2) => 30 * e2 * e2, xl = (e2) => typeof e2 == `string` && Object.hasOwn(vl, e2), Sl = (e2) => {
  let t2 = {};
  for (let n2 of yl) {
    let r2 = e2?.[n2] ?? 0;
    if (r2 > 0) for (let [e3, i2] of Object.entries(vl[n2].mods)) t2[e3] = (t2[e3] ?? 0) + i2 * r2;
  }
  return t2;
}, Cl = [{ key: `kill`, need: 80 }, { key: `boss`, need: 1 }, { key: `daily`, need: 2 }, { key: `enhance`, need: 3 }, { key: `craft`, need: 1 }, { key: `market`, need: 1 }, { key: `tide`, need: 1 }, { key: `treasure`, need: 2 }, { key: `vault`, need: 1, minLevel: 15 }, { key: `arena`, need: 2, minLevel: 9 }, { key: `war`, need: 1, minLevel: 9 }], wl = { contrib: 30, exp: 50 }, Tl = [{ id: `daiHoanDan`, qty: 10 }];
function El(e2, t2, n2) {
  let r2 = Cl.filter((e3) => n2 >= (e3.minLevel ?? 0)).map((e3) => e3.key), i2 = 2166136261;
  for (let n3 of `${e2}|${t2}`) i2 = Math.imul(i2 ^ n3.charCodeAt(0), 16777619) >>> 0;
  let a2 = [];
  for (; a2.length < 3 && r2.length; ) i2 = Math.imul(i2 ^ i2 >>> 13, 2654435761) >>> 0, a2.push(r2.splice(i2 % r2.length, 1)[0]);
  return a2;
}
var Dl = (e2) => Cl.find((t2) => t2.key === e2)?.need ?? 1;
function Ol(e2, t2) {
  return e2.guildTask?.day === t2 ? e2.guildTask : { day: t2, keys: El(e2.name, t2, S({ realm: e2.realm, layer: e2.layer, tuVi: 0 })), n: [0, 0, 0], got: 0 };
}
function kl(e2, t2) {
  let n2 = le[t2];
  if (!n2 || n2.gender !== e2.appearance.gender) return false;
  let r2 = n2.unlock;
  switch (r2.by) {
    case `free`:
      return true;
    case `realm`:
      return e2.realm >= r2.at;
    case `title`:
      return !!e2.titles?.own.includes(r2.id);
    default:
      return !!e2.avatar?.own.includes(t2);
  }
}
var Al = (e2) => a(Ve.filter((t2) => t2.mods && kl(e2, t2.id)).map((e3) => e3.mods)), jl = (e2) => e2.avatar?.on && kl(e2, e2.avatar.on) ? e2.avatar.on : void 0, Ml = 0.4, Nl = `thaiVanCam`, Pl = (e2, t2) => t2 * (e2.slot === `outfit` ? 3 : 2), Fl = (e2, t2) => e2.cos?.star?.[t2] ?? 0, Il = (e2, t2 = 1) => Object.fromEntries(Object.entries(ln({ slot: e2.slot, tier: e2.tier })).map(([e3, n2]) => [e3, +(n2 * Ml * t2).toFixed(5)])), Ll = (e2, t2) => t2 > 0 ? a([ln(e2), Il(e2, t2)]) : ln(e2);
function Rl(e2) {
  let t2 = h[e2];
  if (t2) return t2;
  let n2 = w[e2], r2 = le[e2], i2 = cn[e2];
  return n2 ? { id: e2, slot: `outfit`, tier: n2.tier } : r2 ? { id: e2, slot: `frame`, tier: r2.tier } : i2?.cosTier ? { id: e2, slot: `outfit`, tier: i2.cosTier } : void 0;
}
var zl = (e2, t2) => h[t2] ? Gl(e2, t2) : w[t2] ? Ul(e2, t2) : le[t2] ? kl(e2, t2) : !!e2.sword?.owned.includes(t2), Bl = (e2) => h[e2] ? ln(h[e2]) : w[e2] ? Wl(e2) : (le[e2] ?? cn[e2])?.mods ?? {}, Vl = (e2, t2) => {
  let n2 = Rl(t2);
  return !!n2 && zl(e2, t2) && Object.keys(Bl(t2)).length > 0 && Object.keys(Il(n2)).length > 0;
}, Hl = { 2: { maxHpPct: 3e-3, dmgPct: 2e-3 }, 3: { maxHpPct: 4e-3, dmgPct: 3e-3 }, 4: { maxHpPct: 55e-4, dmgPct: 45e-4 }, 5: { maxHpPct: 65e-4, dmgPct: 55e-4 } }, Ul = (e2, t2) => !!w[t2] && !!e2.pets?.skins?.includes(t2);
function Wl(e2, t2 = 0) {
  let n2 = w[e2], r2 = n2 && n2.src !== `boss` && n2.src !== `acc` ? Hl[n2.tier] : void 0;
  return r2 ? t2 > 0 ? a([r2, Il(Rl(e2), t2)]) : r2 : {};
}
function Gl(e2, t2) {
  let n2 = h[t2];
  if (!n2 || n2.gender && n2.gender !== e2.appearance.gender) return false;
  let r2 = n2.src;
  switch (r2.by) {
    case `free`:
      return true;
    case `realm`:
      return e2.realm >= r2.at;
    case `title`:
      return !!e2.titles?.own.includes(r2.id);
    default:
      return !!e2.cos?.own.includes(t2);
  }
}
function Kl(e2) {
  let t2 = e2.cos;
  if (!t2) return false;
  let n2 = false, r2 = (e3) => t2.own.includes(e3), i2 = (e3) => t2.star?.[e3] ?? 0;
  for (let a2 of he) {
    let [o2, s2] = h[a2[0]]?.gender === e2.appearance.gender ? a2 : [a2[1], a2[0]];
    if (r2(s2)) {
      if (!r2(o2) || i2(s2) > i2(o2)) {
        let e3 = r2(o2), i3 = t2.star ??= {}, a3 = i3[o2], c2 = i3[s2];
        t2.own = t2.own.filter((e4) => e4 !== o2 && e4 !== s2).concat(e3 ? [o2, s2] : [o2]), c2 ? i3[o2] = c2 : delete i3[o2], a3 ? i3[s2] = a3 : delete i3[s2], n2 = true;
      }
      t2.on.outfit === s2 && (t2.on.outfit = o2, n2 = true);
    }
  }
  return n2;
}
var ql = (e2, t2) => {
  let n2 = e2.cos?.on[t2];
  return n2 && h[n2]?.slot === t2 && Gl(e2, n2) ? n2 : void 0;
};
function Jl(e2) {
  let t2 = e2?.cos?.on;
  t2 && typeof t2 == `object` && delete t2.head;
}
function Yl(e2) {
  let t2 = 0;
  for (let n2 of Ve) kl(e2, n2.id) && (t2 += Te[n2.tier] ?? 0);
  for (let n2 of l) !n2.fest && Gl(e2, n2.id) && (t2 += Te[n2.tier] ?? 0);
  for (let n2 of new Set(e2.pets?.skins)) t2 += Te[w[n2]?.tier ?? 1] ?? 0;
  for (let n2 of new Set(e2.sword?.owned)) {
    let e3 = cn[n2];
    e3 && !e3.fest && (t2 += Te[e3.cosTier ?? 1] ?? 0);
  }
  return t2;
}
var Xl = (e2, t2) => !!jn[t2] && pn(t2).every((t3) => Gl(e2, t3.id)), Zl = (e2) => Object.keys(jn).filter((t2) => Xl(e2, t2)).length, Ql = (e2) => f.filter((t2) => e2 >= t2.at).map((e3) => e3.mods), $l = (e2, t2, n2) => n2 || !e2.fest || new Date(t2 + ke()).toISOString().slice(0, 7) >= e2.fest, eu = (e2) => tu.has(e2), tu = /* @__PURE__ */ new Set([...l.filter((e2) => e2.fest).map((e2) => y(e2.id)), ...be.filter((e2) => e2.fest).map((e2) => st(e2.id)), ...Yt.map(C)]);
function nu(e2) {
  let t2 = `${e2.realm}|${e2.appearance.gender}|${e2.titles?.own.join() ?? ``}|${e2.avatar?.own.join() ?? ``}|${e2.cos?.own.join() ?? ``}|${e2.pets?.skins?.join() ?? ``}|${e2.sword?.owned.join() ?? ``}|${e2.cos?.star ? JSON.stringify(e2.cos.star) : ``}`, n2 = ru.get(e2);
  if (n2?.sig === t2) return n2.mods;
  let r2 = Yl(e2), i2 = a([...l.filter((t3) => Gl(e2, t3.id)).map((t3) => Ll(t3, Fl(e2, t3.id))), ...[...new Set(e2.pets?.skins)].map((t3) => Wl(t3, Fl(e2, t3))), ...Object.entries(e2.cos?.star ?? {}).filter(([t3, n3]) => n3 > 0 && (le[t3] || cn[t3]) && Vl(e2, t3)).map(([e3, t3]) => Il(Rl(e3), t3)), ...It.filter((e3) => r2 >= e3.at).map((e3) => e3.mods), ...Ql(Zl(e2))]);
  return ru.set(e2, { sig: t2, mods: i2 }), i2;
}
var ru = /* @__PURE__ */ new WeakMap(), iu = (e2, t2) => !t2.gender || t2.gender === e2.appearance.gender, au = (e2) => ({ avatar: jl(e2) ?? ``, frame: ql(e2, `frame`) ?? ``, outfit: ql(e2, `outfit`) ?? `` }), ou = (e2) => ({ outfit: ql(e2, `outfit`) ?? ``, bg: ql(e2, `bg`) ?? ``, back: ql(e2, `back`) ?? ``, spirit: ql(e2, `spirit`) ?? `` }), su = [12, 18, 36], cu = su[0], lu = 0.4, uu = 1.25, du = [4, 8, 12], fu = { 9: 1, 10: 1, 11: 2, 12: 2 }, pu = Math.min(...Object.keys(fu).map(Number)), mu = 5e3, hu = `hoanPhapDan`, gu = Ua, _u = gu.length, vu = Ga, yu = { sat: { patkPct: 0.02, matkPct: 0.02, dmgPct: 5e-3 }, ho: { maxHpPct: 0.03, defPct: 0.025, resPct: 0.025 }, than: { crit: 8e-3, critDmg: 0.03, aspdPct: 0.01 }, ngung: { maxMpPct: 0.05, cdr: 0.015, healPct: 0.03 } }, bu = (e2) => Math.min(12, e2 + 2), xu = (e2) => su.filter((t2) => e2 >= t2).length, Su = (e2) => du.filter((t2) => e2 >= t2).length;
function Cu(e2) {
  return { kinhVan: Math.round(5 * 1.45 ** (e2 - 1)), linhThach: Math.round(3e4 * 2.28 ** (e2 - 3) / 100) * 100, dupes: fu[e2] ?? 0 };
}
var wu = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2 + 1; r2 <= t2; r2++) n2 += fu[r2] ?? 0;
  return n2;
}, Tu = (e2, t2) => {
  let n2 = ge[e2[0] ?? ``], r2 = ge[e2[t2] ?? ``];
  return t2 > 0 && !!n2 && !!r2 && Bn[r2.el] === n2.el;
};
function Eu(e2, t2, n2, r2) {
  let i2 = ge[e2];
  if (!i2 || t2 <= 0) return {};
  let a2 = t2 / 12 * (r2 === 0 ? 1 : lu * (Tu(n2, r2) ? uu : 1)), o2 = {};
  for (let [e3, t3] of Object.entries(yu[i2.role])) o2[e3] = t3 * a2;
  return o2;
}
function Du(e2) {
  return e2 ? a(e2.on.map((t2, n2) => t2 ? Eu(t2, e2.lv[t2] ?? 0, e2.on, n2) : void 0)) : {};
}
var Ou = Object.fromEntries(Re.map((e2) => [e2.id, [1, 2, 3].map((t2) => {
  let n2 = e2.qy(t2);
  return { ...n2, procs: n2.procs?.map((t3) => ({ ...t3, desc: n2.desc, src: `cp:${e2.id}` })) };
})]));
function ku(e2) {
  let t2 = e2?.on[0], n2 = t2 ? Su(e2.lv[t2] ?? 0) : 0;
  return n2 ? Ou[t2][n2 - 1] : void 0;
}
var Au = (e2, t2) => Ou[e2]?.[t2 - 1], ju = (e2) => ku(e2)?.procs ?? [], Mu = (e2) => {
  let t2 = ku(e2)?.vs;
  return t2 ? [[t2.ids, t2.dmg]] : [];
}, Nu = { minLevel: 10, boss: [1, 3], elite: 0.08, book: 0.03, bookActivity: 0.06 };
function Pu(e2, t2, n2) {
  if (!Array.isArray(t2) || t2.length > xu(n2)) return false;
  let r2 = t2.filter((e3) => e3 !== ``);
  return t2.some((t3) => typeof t3 != `string` || t3 !== `` && !e2.lv[t3]) || new Set(r2).size !== r2.length ? false : t2[0] !== `` || r2.length === 0;
}
var Fu = (e2) => e2?.pages?.length ?? 1, Iu = (e2) => e2?.cur ?? 0, Lu = (e2, t2) => t2 === Iu(e2) ? e2.on : e2.pages?.[t2] ?? [];
function Ru(e2, t2, n2) {
  let r2 = Iu(e2);
  if (!Number.isInteger(t2) || t2 < 0 || t2 >= Fu(e2) || t2 === r2) return false;
  let i2 = e2.pages ??= [[]];
  i2[r2] = [...e2.on];
  let a2 = (i2[t2] ?? []).slice(0, xu(n2)).map((t3, n3, r3) => e2.lv[t3] && r3.indexOf(t3) === n3 ? t3 : ``), o2 = a2[0] || !a2.some(Boolean) ? a2 : a2.filter(Boolean);
  for (; o2.length && !o2[o2.length - 1]; ) o2.pop();
  return e2.on = o2, e2.cur = t2, true;
}
function zu(e2) {
  (e2.pages ??= [[...e2.on]]).push([...e2.on]);
}
var Bu = (e2, t2) => e2 === `vucThach` && t2 < 63, Vu = [`kim`, `moc`, `thuy`, `hoa`, `tho`], Hu = (e2) => Vu.includes(e2), Uu = 1e5, Wu = 1e3, Gu = (e2, t2) => ({ stone: 4 + Math.floor(e2 / 4), linhThach: Math.round(0.02 * Ut(t2) * (1 + e2 / 30) / 100) * 100 }), Ku = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += Gu(r2, 63).stone;
  return n2;
}, qu = (e2) => e2 >= 4 ? 1 / 0 : 18 * (e2 + 1), Ju = [1, 2, 3, 4], Yu = (e2, t2) => Ju.slice(e2?.br ?? 0).reduce((e3, t3) => e3 + t3, 0) - t2, Xu = (e2) => e2 ? e2.br >= 4 ? `max` : e2.lv < qu(e2.br) ? `lv` : null : `none`, Zu = [5, 5.5, 6, 6.5, 7], Qu = [8e3, 8500, 9e3, 9500, 1e4], $u = 9e4, ed = `daoVuc`, td = (e2) => 1 + Math.floor(Math.max(0, Math.min(90, e2)) / 10), nd = 0.6, rd = { kim: { id: `dvKim`, to: `allies` }, moc: { id: `dvMoc`, to: `allies` }, thuy: { id: `dvThuy`, to: `target` }, hoa: { id: `dvHoa`, to: `target`, power: 0.04 }, tho: { id: `dvTho`, to: `allies` } }, id = 1500;
function ad(e2) {
  let t2 = td(e2.lv);
  if (!e2.el2) return { main: t2, sub: 0 };
  let n2 = Math.ceil(t2 * nd);
  return { main: n2, sub: t2 - n2 };
}
function od(e2) {
  let { main: t2, sub: n2 } = ad(e2), r2 = [], i2 = [];
  for (let [a2, o2] of [[e2.el, t2], [e2.el2, n2]]) {
    if (!a2 || o2 <= 0) continue;
    let e3 = rd[a2], t3 = { id: e3.id, to: e3.to, durationMs: id, stacks: o2, ...e3.power ? { power: e3.power } : {} };
    (e3.to === `target` ? r2 : i2).push(t3);
  }
  return { foe: r2, ally: i2 };
}
function sd(e2) {
  let t2 = Math.min(4, e2.br), n2 = od(e2), r2 = `dv:${e2.el}:${t2 + 1}${e2.el2 ? `:${e2.el2}` : ``}`;
  return { id: ed, name: ed, icon: `dao-vuc`, desc: ``, fx: r2, type: `active`, unlock: 0, maxLevel: 1, element: e2.el, mp: 0, cooldownMs: $u, range: 0, needTarget: false, shape: { kind: `circle`, radius: Zu[t2], at: `self` }, zone: { radius: Zu[t2], durationMs: Qu[t2], tickMs: 1e3, power: 0, effects: n2.foe, allies: n2.ally, bossK: 0.5, dv: e2.lv, fx: r2 } };
}
var cd = { maxHpPct: 0.08, patkPct: 0.08, matkPct: 0.08 }, ld = { atk: 43e-4, maxHpPct: 43e-4, defPct: 7e-3, resPct: 7e-3, crit: 37e-4, critDmg: 93e-4, dmgPct: 37e-4, dmgTakenPct: -31e-4, hit: 56e-4, critRes: 37e-4, pen: 56e-4, effRes: 78e-4, elemAtk: 56e-4, healPct: 0.011 }, ud = { kim: [`atk`, `pen`, `crit`, `defPct`, `critRes`, `hit`], moc: [`maxHpPct`, `healPct`, `critDmg`, `resPct`, `dmgTakenPct`, `effRes`], thuy: [`atk`, `hit`, `critDmg`, `resPct`, `effRes`, `critRes`], hoa: [`atk`, `elemAtk`, `critDmg`, `maxHpPct`, `defPct`, `dmgPct`], tho: [`maxHpPct`, `defPct`, `crit`, `resPct`, `dmgTakenPct`, `critRes`] }, dd = [0, 0.3, 0.45, 0.6, 0.8, 1], fd = [0, 40, 30, 18, 10, 2], pd = (e2) => Math.min(9, Math.ceil(Math.max(0, e2) / 10)), md = (e2, t2) => e2 === `atk` ? { patkPct: t2, matkPct: t2 } : { [e2]: t2 }, hd = (e2) => ld[e2.k] * (dd[e2.q] ?? 0), gd = (e2) => md(e2.k, hd(e2));
function _d(e2) {
  let t2 = e2() * 100;
  for (let e3 = 1; e3 <= 5; e3++) if (t2 -= fd[e3], t2 < 0) return e3;
  return 1;
}
var vd = (e2, t2, n2 = _d(t2)) => ({ k: ud[e2][Math.floor(t2() * ud[e2].length)], q: n2 });
function yd(e2, t2, n2, r2) {
  let i2 = [];
  for (; e2.length + i2.length < pd(n2); ) i2.push(vd(t2, r2));
  return e2.push(...i2), i2;
}
var bd = (e2) => 1 + e2 * (e2 + 1) / 2;
function xd(e2, t2) {
  if (!e2 || !e2.van.length) return `none`;
  if (e2.pend) return `pending`;
  let n2 = e2.van.length;
  return new Set(t2).size !== t2.length || t2.some((e3) => !Number.isInteger(e3) || e3 < 0 || e3 >= n2) || t2.length >= n2 ? `lock` : null;
}
function Sd(e2, t2, n2, r2 = false) {
  let i2 = new Set(t2), a2 = e2.van.map((e3, t3) => t3).filter((e3) => !i2.has(e3)), o2 = r2 && a2.length ? a2[Math.floor(n2() * a2.length)] : -1;
  return e2.van.map((t3, r3) => i2.has(r3) ? t3 : vd(e2.el, n2, r3 === o2 ? 5 : void 0));
}
var Cd = (e2, t2) => e2.filter((e3, n2) => !t2.includes(n2) && e3.q >= 5).length, wd = (e2, t2, n2) => e2.map((e3) => ({ k: ud[n2][Math.max(0, ud[t2].indexOf(e3.k))], q: e3.q })), Td = (e2) => {
  let t2 = Math.max(0, e2);
  return t2 <= 90 ? t2 / 90 : 1 + (t2 - 90) / 270;
};
function Ed(e2) {
  if (!e2) return {};
  let t2 = Td(e2.lv), n2 = Object.fromEntries(Object.entries(cd).map(([e3, n3]) => [e3, n3 * t2]));
  return a([n2, ...e2.van.map(gd)]);
}
var Dd = [{ id: `thanhLong`, tu: [`horn`, `neck`, `root`, `room`, `heart`, `tail`, `basket`] }, { id: `huyenVu`, tu: [`dipper`, `ox`, `girl`, `emptiness`, `rooftop`, `encampment`, `wall`] }, { id: `bachHo`, tu: [`legs`, `bond`, `stomach`, `hairyHead`, `net`, `turtleBeak`, `threeStars`] }, { id: `chuTuoc`, tu: [`well`, `ghost`, `willow`, `star`, `extendedNet`, `wings`, `chariot`] }], Od = Dd.map((e2) => e2.id), kd = (e2) => Od.includes(e2), Ad = () => ({ n: { thanhLong: 0, huyenVu: 0, bachHo: 0, chuTuoc: 0 }, luc: 0, wp: 0 }), jd = (e2) => e2 ? Od.reduce((t2, n2) => t2 + (e2.n[n2] ?? 0), 0) : 0, Md = (e2) => 3 + Math.floor(e2 / 8), Nd = (e2, t2) => {
  let n2 = 0;
  for (let r2 = 0; r2 < t2; r2++) n2 += Md(e2 + r2);
  return n2;
}, Pd = (e2) => e2 ? Od.reduce((t2, n2) => t2 + Math.floor((e2.n[n2] ?? 0) / 4), 0) : 0;
function Fd(e2, t2) {
  let n2 = e2?.n[t2] ?? 0;
  return n2 >= 28 ? null : { tu: Dd.find((e3) => e3.id === t2).tu[Math.floor(n2 / 4)], sao: n2 % 4 + 1 };
}
var Id = (e2, t2, n2) => (e2?.n[t2] ?? 0) >= 28 ? `full` : !Number.isInteger(n2) || n2 < 1 || (e2?.n[t2] ?? 0) + n2 > 28 ? `k` : null, Ld = { thanhLong: { patkPct: 45e-5, matkPct: 45e-5 }, huyenVu: { maxHpPct: 15e-4, defPct: 9e-4, resPct: 9e-4 }, bachHo: { critDmg: 125e-5 }, chuTuoc: { dmgPct: 4e-4 } }, Rd = { thanhLong: { patkPct: 7e-3, matkPct: 7e-3 }, huyenVu: { maxHpPct: 9e-3, dmgTakenPct: -9e-3 }, bachHo: { crit: 9e-3 }, chuTuoc: { pen: 0.013 } }, zd = { maxHpPct: 25e-4, patkPct: 25e-4, matkPct: 25e-4, defPct: 25e-4, resPct: 25e-4 }, Bd = 1e5, Vd = (e2, t2) => ({ tuy: 4 + Math.floor(e2 / 4), linhThach: Math.round(0.02 * Ut(t2) * (1 + e2 / 30) / 100) * 100 }), Hd = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += 4 + Math.floor(r2 / 4);
  return n2;
}, Ud = (e2, t2 = 0) => {
  let n2 = t2;
  for (; e2 >= 4 + Math.floor(n2 / 4); ) e2 -= 4 + Math.floor(n2 / 4), n2++;
  return n2;
}, Wd = { maxHpPct: 25e-5, patkPct: 25e-5, matkPct: 25e-5, defPct: 25e-5, resPct: 25e-5 }, Gd = (e2) => jd(e2) >= 112 ? 1 / 0 : 10 * Pd(e2), Kd = [{ w: 62, dang: 2, tuy: 0 }, { w: 25, dang: 5, tuy: 0 }, { w: 10, dang: 0, tuy: 10 }, { w: 3, dang: 30, tuy: 30, top: true }], qd = Kd.findIndex((e2) => e2.top);
function Jd(e2, t2) {
  let n2 = qd;
  if (t2 + 1 < 40) {
    let t3 = e2() * 100;
    for (let e3 = 0; e3 < Kd.length; e3++) if ((t3 -= Kd[e3].w) < 0) {
      n2 = e3;
      break;
    }
  }
  return { i: n2, wp: n2 === qd ? 0 : t2 + 1 };
}
var Yd = (e2, t2) => e2?.free === g(t2) ? 0 : 1, Xd = 9999, Zd = (e2) => jd(e2) >= 112, Qd = (e2, t2) => Math.max(0, et.day - (e2?.drop?.day === g(t2) ? e2.drop.n : 0));
function $d(e2, t2) {
  let n2 = g(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var ef = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2]));
function tf(e2) {
  if (!e2) return {};
  let t2 = [], n2 = 0;
  for (let r2 of Od) {
    let i2 = Math.max(0, Math.min(28, e2.n[r2] ?? 0));
    i2 && t2.push(ef(Ld[r2], i2)), i2 >= 28 && (t2.push(Rd[r2]), n2++);
  }
  return n2 === Od.length && t2.push(zd), e2.luc > 0 && t2.push(ef(Wd, e2.luc)), a(t2);
}
var nf = (e2) => e2 ? jd(e2) * 1e3 + e2.luc : 0;
function rf(e2, t2, n2, r2) {
  if (e2.crossHome || !Number.isSafeInteger(n2) || n2 <= 0 || S(e2) < 9 || !ds(e2)) return false;
  let i2 = bn.findIndex((e3) => e3.key === t2), a2 = bn[i2];
  if (!a2) return false;
  let o2 = g(r2), s2 = e2.pets.event;
  if (s2?.day === o2 && (s2.got ?? 0) & 1 << i2) return false;
  let c2 = N[Ne];
  if (!c2 || !V(c2, r2).live) return false;
  let l2 = e2.pets.event ??= {};
  l2.day !== o2 && (l2.day = o2, l2.n = bn.map(() => 0), l2.got = 0);
  let u2 = l2.n ??= bn.map(() => 0);
  return u2[i2] = Math.min(a2.need, (u2[i2] ?? 0) + n2), u2[i2] >= a2.need && (l2.got = (l2.got ?? 0) | 1 << i2, l2.owed = (l2.owed ?? 0) + a2.give), true;
}
function af(e2, t2, n2) {
  let r2 = e2?.event?.shop;
  return !r2 || n2 !== void 0 && r2.r !== n2 ? 0 : wt[t2]?.group === `skills` ? r2.ex.reduce((e3, t3, n3) => e3 + (wt[n3]?.group === `skills` ? t3 : 0), 0) : r2.ex[t2] ?? 0;
}
var of = [`00:30`, `02:30`, `04:30`, `06:30`, `07:30`, `08:30`, `09:30`, `12:30`, `14:30`, `16:30`, `17:30`, `21:30`], sf = of.map((e2) => En(e2, 30)), cf = (e2, t2 = sf) => ie(e2, t2);
function lf(e2, t2 = sf) {
  let n2 = cf(e2, t2);
  return n2.phase === `live` ? cf(n2.endsAt, t2).startsAt : n2.startsAt;
}
function uf(e2 = sf) {
  let t2 = 0, n2 = cf(0, e2).startsAt;
  for (let r2 = 0; r2 < e2.length * 2 + 2; r2++) {
    let r3 = lf(n2, e2);
    t2 = Math.max(t2, r3 - n2), n2 = r3;
  }
  return t2;
}
var df = 0.02, ff = 0.1, pf = 4e-3, mf = 48e4, hf = 15e3, gf = (e2, t2, n2, r2 = mf) => e2 > 0 ? Math.max(1, t2 * (r2 - n2) / e2) : 1, _f = (e2, t2) => pf * Math.min(1, rt(Math.max(0, e2)) / rt(t2)), vf = At.filter((e2) => e2.worldBoss).map((e2) => e2.level).sort((e2, t2) => e2 - t2), yf = 5;
function bf(e2, t2) {
  if (jt() === void 0) return e2.level;
  let n2 = vf.find((t3) => t3 > e2.level) ?? De + 1;
  return Math.max(e2.level, Math.min(pt(Math.max(0, Qt(t2) - 1), yf), n2 - 1));
}
var xf = /* @__PURE__ */ new Map();
function Sf(e2, t2) {
  let n2 = bf(e2, t2);
  if (n2 === e2.level) return e2;
  let r2 = `${e2.id}:${n2}`, i2 = xf.get(r2);
  if (!i2) {
    let t3 = Fe(e2, n2), a2 = e2.loot?.uniques?.[0];
    i2 = { ...t3, loot: t3.loot && (a2 && t3.loot.uniques ? { ...t3.loot, uniques: t3.loot.uniques.map((e3) => ({ ...e3, chance: a2.chance, pity: a2.pity })) } : t3.loot) }, xf.set(r2, i2);
  }
  return i2;
}
function Cf(e2, t2) {
  let n2 = Gt[e2];
  if (n2?.worldBoss) return Sf(n2, t2);
  if (n2 && e2 === `yeuVuongTranMon` && jt() !== void 0) {
    let r2 = Math.max(n2.level, pt(Math.max(0, Qt(ne(t2).startsAt) - 1), yf)), i2 = `${e2}:${r2}`;
    return xf.has(i2) || xf.set(i2, Fe(n2, r2)), xf.get(i2);
  }
  return n2;
}
var wf = { join: 90, ranks: [[1, 200], [3, 150], [10, 120]] }, Tf = 3 * wf.join, Ef = vf[0] ?? De;
function Df(e2, t2, n2) {
  return t2 ? wf.ranks.find(([t3]) => e2 >= 1 && e2 <= t3)?.[1] ?? wf.join : wf.join * n2;
}
var Of = 0.25, kf = (e2) => e2 === 1 ? 3 : e2 >= 2 && e2 <= 3 ? 2 : 1, Af = /* @__PURE__ */ new Set([`huyetThanhHoang`, `phanHaHanBat`]), jf = Le, Mf = `wbChau`, Nf = 63, Pf = { join: 0.06, ranks: [[1, 1], [3, 0.5], [10, 0.25]] }, Ff = (e2) => Pf.ranks.find(([t2]) => e2 >= 1 && e2 <= t2)?.[1] ?? Pf.join, If = (e2, t2, n2, r2) => Af.has(e2) && t2 && n2 >= Nf && r2 < 1, Lf = (e2) => e2 > 0 ? { id: Le, qty: 1 } : { id: Jt, qty: 20 }, Rf = [{ n: 2, k: 1 }, { n: 5, k: 1 }, { n: 9, k: 1 }, { n: 14, k: 2 }];
function zf(e2, t2) {
  let n2 = e2.welfare?.wbWk, r2 = B(t2);
  return n2?.wk === r2 ? n2 : { wk: r2, n: 0, got: 0 };
}
function Bf(e2, t2) {
  let n2 = zf(e2, t2);
  (e2.welfare ??= {}).wbWk = { ...n2, n: n2.n + 1 };
}
function Vf(e2, t2) {
  let n2 = Rf[t2];
  if (n2) return { items: [...lt(e2).realm < lt(De).realm ? [{ id: zr, qty: Hr(0) }] : [], ...e2 >= 15 ? Eo(0, () => 1) : [], ...e2 >= r.minLevel ? [{ id: i, qty: 8 }] : []].map((e3) => ({ id: e3.id, qty: e3.qty * n2.k })) };
}
var Hf = (e2, t2) => {
  let n2 = zf(e2, t2);
  return Rf.filter((e3, t3) => n2.n >= e3.n && !(n2.got >> t3 & 1)).length;
}, Uf = { ngoc: 0, khoa: 0, ltThuong: 0, phieu: 0, topupVnd: 0, topupN: 0, firstPkgs: [], cardUntil: 0, events: {} }, Wf = (e2) => {
  let t2 = 0;
  for (let n2 = 0; n2 < u.length; n2++) e2 >= u[n2].need && (t2 = n2);
  return t2;
}, Gf = (e2) => u[Wf(e2)], Kf = (e2) => u[e2]?.bagSlots ?? 0, qf = (e2) => Math.round(e2 * 5 / 1e3), Jf = (e2) => Math.round(e2 * 1 / 1e3), Yf = (() => {
  let e2 = { ...d };
  for (let t2 of yn) {
    let n2 = t2.give.items;
    n2?.length === 1 && !t2.give.linhThach && !t2.vip && !t2.stock && !t2.event && !t2.tier && !t2.offer && !n2[0].id.startsWith(`gem_thai_`) && (e2[n2[0].id] = Math.min(e2[n2[0].id] ?? 1 / 0, t2.price / n2[0].qty));
  }
  for (let t2 of [`kim`, `moc`, `thuy`, `hoa`, `tho`]) e2[`gem_${t2}_3`] = 9 * e2[`gem_${t2}_1`];
  e2.hopTienBinh = e2.hopSoDuyen1 = e2.hopSoDuyen2 = e2.hopSoDuyen3 = e2.hopTienKhi, e2.thanTuongHon = 215, e2.linhThachLenh = 1e3, e2.thuCuPhien = e2.linhThuTinh / 2, e2.thanThuTinh = 5 * e2.linhThuTinh, e2[ze] = 100;
  for (let t2 of ve) e2[ee(t2)] = 1e4;
  return e2;
})(), Xf = (e2) => !!e2.give.items?.some((e3) => Object.hasOwn(d, e3.id)), Zf = (e2) => Yf[e2], Qf = (e2, t2 = yn) => {
  if (Object.hasOwn(d, e2)) return d[e2];
  let n2 = $f(e2, t2).map((e3) => e3.price / e3.give.items[0].qty);
  return n2.length ? Math.min(...n2) : 1 / 0;
}, $f = (e2, t2) => t2.filter((t3) => !t3.vip && !t3.event && !t3.bt && !t3.offer && t3.tab !== `limit` && t3.pay.includes(`ngoc`) && t3.give.items?.length === 1 && t3.give.items[0].id === e2 && !t3.give.khoa && !t3.give.linhThach), ep = (e2, t2) => $f(e2, t2).filter((e3) => !(e3.unlimited && t2.find((t3) => t3.id === e3.afterOf)?.ramp)).reduce((e3, t3) => e3 + (t3.unlimited ? 1 / 0 : t3.give.items[0].qty * t3.limit.n * (t3.limit.per === `day` ? 7 : 1)), 0), tp = (e2) => {
  let t2 = (e2.give.khoa ?? 0) + (e2.give.linhThach ?? 0) * it + (e2.give.items ?? []).reduce((e3, t3) => e3 + vt(t3.id) * t3.qty, 0);
  return e2.pay.length === 1 && e2.pay[0] === `phieu` ? t2 / sn : t2;
};
function np(e2 = yn) {
  let t2 = [], n2 = (t3) => ue[t3] ?? Qf(t3, e2);
  for (let r2 of new Set(e2.flatMap((e3) => e3.offer && Cn(e3.offer) ? [e3.offer] : []))) {
    let i2 = jp(r2, e2), a2 = `thang ${r2}`, o2 = {}, s2 = !!en[r2]?.kp, c2 = i2.filter((e3) => e3.tier <= 4), l2 = i2.filter((e3) => e3.tier === 5);
    if (e2.some((e3) => e3.offer === r2 && !e3.tier) || l2.length > 1) {
      t2.push(`${a2}: mỗi tầng một mục, tầng 1–5`);
      continue;
    }
    if (s2 ? c2.length || !l2.length : c2.length !== 4 || c2.some((e3, t3) => e3.tier !== t3 + 1)) {
      t2.push(s2 ? `${a2}: dòng Kim Phiếu chỉ có tầng 5` : `${a2}: cần đúng 4 tầng 1–4 (+ tầng 5 Kim Phiếu tuỳ chọn)`);
      continue;
    }
    c2.forEach((n3, r3) => {
      let i3 = n3.was ?? 0, s3 = n3.price / i3, l3 = c2[r3 - 1];
      (n3.limit.per !== `week` || n3.limit.n !== 1 || n3.pay.length !== 1 || n3.pay[0] !== `ngoc` || n3.seg !== void 0) && t2.push(`${a2} tầng ${r3 + 1}: 1 lần / tuần, chỉ ngọc thường, không seg`), (r3 === 0 ? !(s3 >= 0.35 && s3 <= 0.5) : !(s3 >= 0.5 && s3 <= 0.7)) && t2.push(`${a2} tầng ${r3 + 1}: giá / giá gạch ${s3.toFixed(2)} ngoài dải`), l3 && (n3.price <= l3.price || i3 <= l3.was || n3.price > 3 * l3.price || s3 < l3.price / l3.was) && t2.push(`${a2} tầng ${r3 + 1}: giá + giá gạch tăng ngặt, bước giá ≤ ×3, tỉ lệ không giảm`);
      let u3 = (n3.give.items ?? []).reduce((t3, n4) => t3 + Qf(n4.id, e2) * n4.qty, 0);
      Math.abs(i3 - u3) <= u3 * 0.02 || t2.push(`${a2} tầng ${r3 + 1}: giá gạch ${i3} ≠ giá lẻ ${Math.round(u3)}`);
      for (let e3 of n3.give.items ?? []) o2[e3.id] = (o2[e3.id] ?? 0) + e3.qty;
    });
    for (let [n3, r3] of Object.entries(o2)) {
      let i3 = ep(n3, e2);
      r3 > i3 && t2.push(`${a2}: ${n3} ${r3} > lượng bán lẻ một tuần ${i3}`);
    }
    if (!s2) {
      let e3 = en[r2]?.deep, [n3, i3] = [c2[0].price, c2[1].price];
      (e3 ? n3 > 250 : n3 > 98 || n3 + i3 > 200) && t2.push(`${a2}: giá tầng đầu vượt trần (${e3 ? `tầng 1 ≤ 250` : `tầng 1 ≤ 98, tầng 1 + 2 ≤ 200`})`);
    }
    let u2 = l2[0];
    if (!u2) continue;
    let d2 = u2.was ?? 0, f2 = u2.price / d2, p2 = c2[3], ee2 = (u2.give.items ?? []).reduce((e3, t3) => e3 + n2(t3.id) * t3.qty, 0) / sn;
    (u2.limit.per !== `week` || u2.limit.n !== 1 || u2.pay.length !== 1 || u2.pay[0] !== `phieu` || u2.seg !== void 0) && t2.push(`${a2} tầng 5: 1 lần / tuần, chỉ Kim Phiếu, không seg`), Math.abs(d2 - ee2) <= ee2 * 0.02 || t2.push(`${a2} tầng 5: giá gạch ${d2} ≠ giá lẻ ${Math.round(ee2)} Kim Phiếu`), f2 >= 0.55 && f2 <= 0.65 || t2.push(`${a2} tầng 5: giá / giá gạch ${f2.toFixed(2)} ngoài dải 0,55–0,65`), p2 && (u2.price * sn <= p2.price || u2.price * sn > 3 * p2.price || u2.price * ye / (d2 * sn) < p2.price / p2.was) && t2.push(`${a2} tầng 5: quy ngọc phải > tầng 4, bước ≤ ×3, tỉ lệ theo gói tốt nhất ≥ tầng 4`);
    for (let n3 of u2.give.items ?? []) {
      let r3 = ep(n3.id, e2), i3 = (o2[n3.id] ?? 0) + n3.qty;
      r3 > 0 && r3 < 1 / 0 && i3 > 2 * r3 && t2.push(`${a2}: ${n3.id} ${i3} (5 tầng) > 2 × lượng bán lẻ một tuần ${r3}`);
    }
  }
  return t2;
}
var rp = (e2) => (e2.khoa ?? 0) + (e2.items ?? []).reduce((e3, t2) => e3 + (Yf[t2.id] ?? 0) * t2.qty, 0), ip = (e2) => re.some((t2) => t2.life && (e2.events?.[ce(t2.id)] ?? 0) > 0), ap = (e2, t2) => `pw:${e2}:${Yn(t2)}`, op = (e2, t2, n2) => e2.week ? Math.max(0, e2.week - (t2.events?.[ap(e2.id, n2)] ?? 0)) : 1 / 0, sp = (e2) => !!e2.items?.length && !e2.week;
function cp(e2, t2) {
  let n2 = !t2.includes(e2.id) && !e2.cardDays && !e2.life && !e2.items;
  return { ngoc: e2.ngoc + (n2 ? 0 : e2.bonus), khoa: n2 ? e2.ngoc : 0, first: n2 };
}
var lp = /* @__PURE__ */ new Map(), up = (e2) => {
  let t2 = lp.get(e2);
  return t2 === void 0 && lp.set(e2, t2 = Date.parse(`${e2.replace(` `, `T`)}:00Z`)), t2 - ke();
}, dp = (e2) => g(e2).slice(0, 7), fp = (e2) => new Date(e2 + ke()).getUTCDay(), pp = (e2) => {
  let [, t2, n2] = g(e2).split(`-`);
  return `${n2}/${t2}`;
}, mp = 0.15, hp = 0.5;
function gp(e2, t2, n2 = jt() ?? null) {
  let r2 = Qt(t2, n2);
  if (n2 === null || mn(r2) <= 1) return 0;
  let i2 = Math.max(0, (r2 - 1) * 9 - e2) * mp;
  return Math.min(3, i2 + Math.min(hp, i2));
}
function _p(e2, t2) {
  return e2.limit.per === `ever` || e2.vip || e2.stock || e2.event || e2.unlimited || e2.gv || e2.offer ? e2.limit.n : Math.ceil(e2.limit.n * (u[t2]?.shopMult ?? 1));
}
var vp = [1, 1.5, 2, 3], yp = (e2, t2) => _p(e2, t2) * (e2.ramp ? Math.min(vp.length, e2.ramp === true ? vp.length : e2.ramp) : 1);
function bp(e2, t2, n2) {
  let r2 = _p(e2, t2), i2 = e2.ramp ? Math.floor(n2 / r2) : 0, a2 = vp[i2];
  return n2 >= yp(e2, t2) || a2 === void 0 ? null : { price: Math.ceil(e2.price * a2), mult: a2, step: i2, end: (i2 + 1) * r2 };
}
var xp = (e2) => {
  let t2 = m(S(e2)), n2 = /* @__PURE__ */ new Map();
  for (let e3 of pe) !e3.retired && e3.tier <= t2 && e3.tier > (n2.get(e3.slot)?.tier ?? 0) && n2.set(e3.slot, e3);
  return rn.flatMap((e3) => n2.get(e3) ?? []);
}, Sp = (e2, t2) => {
  let n2 = _[e2]?.box;
  return n2 ? n2.unique ? t2 ? xp(t2).map((e3) => e3.slot) : [...gn] : n2.slots ?? [...rn] : [];
};
function Cp(e2, t2, n2) {
  let r2 = _[t2]?.box;
  if (!r2 || !Sp(t2, e2).includes(n2)) return null;
  if (r2.unique) {
    let t3 = xp(e2).find((e3) => e3.slot === n2);
    return t3.perSect ? `${t3.id}_${e2.sect}` : t3.id;
  }
  let i2 = r2.tier ?? m(S(e2)), a2 = typeof r2.set == `string` ? r2.set : r2.set ? $t.find((e3) => e3.tier === i2)?.id : void 0;
  if (r2.set && !a2) return null;
  let o2 = a2 ? St(a2, n2, e2.sect, i2) : n2 === `weapon` ? `wp_${e2.sect}_${i2}` : `${n2}_${i2}`;
  return _[o2]?.slot === n2 ? o2 : null;
}
function wp(e2, t2, n2) {
  if (_[t2]?.box?.tier) return null;
  let r2 = Et[m(S(e2))];
  if (r2 === void 0) return null;
  let i2 = Cp({ ...e2, ...lt(r2) }, t2, n2);
  return i2 ? { id: i2, at: r2 } : null;
}
function Tp(e2, t2, n2) {
  let r2 = _[Cp(e2, t2, n2) ?? ``], i2 = r2?.reqLevel ?? 0;
  return r2 && ((r2.tier ?? 0) < m(S(e2)) || lt(i2).realm < e2.realm) ? { req: i2 } : null;
}
var Ep = (e2, t2, n2, r2) => e2.welfare?.offers?.find((e3) => e3.k === t2 && e3.until > n2 && (r2 === void 0 || (e3.e ?? an(t2, 1)?.id) === r2))?.until;
function Dp(e2, t2, n2, r2, i2 = Cn(t2) ? 2 : 3) {
  let a2 = e2.welfare, o2 = a2?.ofDay?.day === g(n2) ? a2.ofDay.k : [];
  if (Ct.includes(t2) && a2?.ofOnce?.includes(Np(t2, r2))) return `once`;
  if (o2.includes(t2)) return `today`;
  let s2 = Op(t2);
  return s2 === `kp` ? null : o2.filter((e3) => Op(e3) === s2).length >= i2 || s2 === `up` && (a2?.offers ?? []).filter((e3) => Op(e3.k) === `up` && e3.until > n2).length >= i2 ? `day` : s2 === `up` && a2?.offers?.some((e3) => !Cn(e3.k) && e3.until > n2) ? `joy` : null;
}
var Op = (e2) => Cn(e2) ? en[e2]?.kp ? `kp` : `up` : `joy`, kp = (e2, t2, n2, r2, i2) => !Dp(e2, t2, n2, r2, i2), Ap = (e2, t2) => $n(e2.inventory, t2) + $n(e2.bank?.items ?? [], t2), jp = (e2, t2 = yn) => t2.filter((t3) => t3.offer === e2 && t3.tier).sort((e3, t3) => e3.tier - t3.tier), Mp = (e2, t2) => jp(e2).find((e3) => (t2[e3.id] ?? 0) < e3.limit.n), Np = (e2, t2) => t2 && yn.find((e3) => e3.id === t2)?.seg === 0 ? `${e2}.s0` : e2;
function Pp(e2, t2, n2, r2, i2 = {}) {
  if (!kp(e2, t2, n2, r2, i2.max)) return null;
  let a2 = e2.welfare ??= {}, o2 = g(n2), s2 = Ct.includes(t2);
  a2.ofDay = { day: o2, k: [...(a2.ofDay?.day === o2 ? a2.ofDay : { day: o2, k: [] }).k, t2] }, s2 && (a2.ofOnce = [...a2.ofOnce ?? [], Np(t2, r2)]);
  let c2 = n2 + (i2.ms ?? 36e5);
  return a2.offers = [...(a2.offers ?? []).filter((e3) => e3.until > n2 && e3.k !== t2), { k: t2, until: c2, ...r2 ? { e: r2 } : {} }], c2;
}
var Fp = (e2, t2) => {
  let n2 = e2.welfare?.bt;
  return n2 && n2.until > t2 ? n2 : void 0;
}, Ip = (e2) => `pay:${e2}`, Lp = (e2, t2) => e2.events[Ip(g(t2))] ?? 0, B = (e2) => g(v(e2) - (fp(e2) + 6) % 7 * 864e5), Rp = (e2) => B(e2 - 24192e5);
function zp(e2, t2) {
  let n2 = v(t2) - (fp(t2) + 6) % 7 * 864e5;
  return Array.from({ length: 7 }, (t3, r2) => e2.events[Ip(g(n2 + r2 * 864e5))] ?? 0);
}
var Bp = (e2, t2) => zp(e2, t2).filter((e3) => e3 >= dt).length, Vp = (e2, t2) => zp(e2, t2).reduce((e3, t3) => e3 + t3, 0), Hp = (e2) => `spend:${e2}`, Up = (e2, t2) => e2.events[Hp(B(t2))] ?? 0, Wp = (e2) => [...cm(e2, `spend`).map((e3) => e3.id), Hp(B(e2))], Gp = (e2, t2) => `sold:${e2}:${t2}`, Kp = (e2) => [...Wp(e2), ...new Set(M.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend` || e3.count === `evChest`)).flatMap((t2) => {
  let n2 = V(t2, e2);
  return (Number.isFinite(n2.to) ? [n2, V(t2, n2.to + 1)] : [n2]).filter((t3) => e2 >= t3.from - 6048e5 && e2 <= t3.to).map((e3) => Gp(t2.id, t2.weekly ? e3.from : 0));
}))], qp = 6048e5;
function Jp(e2, t2, n2) {
  let r2 = M.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend`)), i2 = (t3) => {
    let n3 = {}, i3 = (e3, t4) => {
      t4 > 0 && (n3[e3] = (n3[e3] ?? 0) + t4);
    };
    for (let n4 = e2.length - 1, a3 = t3; n4 >= 0 && a3 > 0; n4--) {
      let t4 = e2[n4], o3 = Math.min(a3, t4.ngoc + t4.phieu * 5), s3 = Math.min(o3, t4.ngoc);
      a3 -= o3;
      for (let e3 of Wp(t4.at)) i3(e3, s3);
      for (let e3 of r2) {
        let n5 = V(e3, t4.at);
        n5.live && i3(Gp(e3.id, e3.weekly ? n5.from : 0), e3.count === `festSpend` ? o3 : s3);
      }
    }
    return n3;
  }, a2 = (e3) => Object.entries(e3).every(([e4, t3]) => {
    let r3 = e4.startsWith(`spend:`) ? Ke : e4.startsWith(`sold:`) ? void 0 : N[e4]?.tiers, i3 = n2[e4] ?? 0, a3 = Math.max(0, ...(r3 ?? []).filter((e5) => e5.need <= i3).map((e5) => e5.need));
    return a3 === 0 || i3 - t3 >= a3;
  }), o2 = 0, s2 = Math.max(0, Math.floor(t2));
  for (; o2 < s2; ) {
    let e3 = Math.ceil((o2 + s2) / 2);
    a2(i2(e3)) ? o2 = e3 : s2 = e3 - 1;
  }
  return { ngoc: o2, back: i2(o2) };
}
var Yp = (e2, t2) => e2 === `day` ? g(t2) : e2 === `week` ? Yn(t2) : `ever`;
function Xp(e2, t2) {
  if (e2 === `ever`) return 1 / 0;
  let n2 = v(t2) + 864e5;
  return e2 === `day` ? n2 : n2 + (7 - fp(t2)) % 7 * 864e5;
}
function V(e2, t2) {
  if (e2.off || !xn(e2)) return { live: false, from: 1 / 0, to: 1 / 0 };
  if (e2.open) {
    let n3 = Zp(e2.open);
    return n3 ? { live: t2 >= n3.from && t2 <= n3.to, ...n3 } : { live: false, from: 1 / 0, to: 1 / 0 };
  }
  if (e2.weekly) {
    if (e2.rotate) {
      let n4 = Qp(e2.rotate, t2), r4 = e2.rotate.every * H, i3 = (t3) => e2.kind === `task` && (e2.rotate.span ?? 1) === 1 && rm(t3);
      if (!i3(n4.from)) return n4;
      for (let e3 = 1; e3 <= 60; e3++) if (!i3(n4.from + e3 * r4)) return { live: false, from: n4.from + e3 * r4, to: n4.to + e3 * r4 };
      return { live: false, from: 1 / 0, to: 1 / 0 };
    }
    let n3 = tm(e2.weekly, t2), r3 = e2.cycle;
    if (!r3) return n3;
    let i2 = (t3) => im(r3, t3) && !(e2.kind === `task` && rm(t3));
    if (i2(n3.from)) return n3;
    for (let e3 = 1; e3 <= 60; e3++) if (i2(n3.from + e3 * H)) return { live: false, from: n3.from + e3 * H, to: n3.to + e3 * H };
    return { live: false, from: 1 / 0, to: 1 / 0 };
  }
  let n2 = up(e2.from), r2 = up(e2.to) + 59999;
  if (e2.kind === `topup` || e2.kind === `spend`) {
    let e3 = Zp(oi.open), t3 = e3 && v(e3.to) + 864e5;
    if (e3 && t3 && n2 < t3 && r2 >= e3.from) {
      let i2 = e3.from - n2, a2 = r2 - t3;
      if (i2 <= 0 && a2 < 0) return { live: false, from: 1 / 0, to: 1 / 0 };
      i2 > a2 ? r2 = e3.from - 1 : n2 = t3;
    }
  }
  return { live: t2 >= n2 && t2 <= r2, from: n2, to: r2 };
}
function Zp(e2) {
  let t2 = jt();
  if (t2 === void 0) return null;
  let n2 = v(t2), [r2, i2] = (e2.at ?? `22:00`).split(`:`).map(Number);
  return { from: Math.max(t2, n2 + (e2.from - 1) * 864e5), to: n2 + (e2.to - 1) * 864e5 + ((r2 ?? 22) * 60 + (i2 ?? 0)) * 6e4 - 1 };
}
var H = 6048e5;
function Qp(e2, t2) {
  let n2 = e2.every * H, r2 = (e2.span ?? 1) * H, i2 = up(`${e2.from} 00:00`) + e2.at * H, a2 = i2 + Math.max(0, Math.floor((t2 - i2) / n2)) * n2;
  return t2 < a2 + r2 ? { live: t2 >= a2, from: a2, to: a2 + r2 - 1 } : { live: false, from: a2 + n2, to: a2 + n2 + r2 - 1 };
}
var $p = (e2) => !!e2.weekly && (e2.weekly.length < 7 || !!e2.rotate);
function em(e2, t2, n2) {
  let r2 = (W(e2).ev ??= {})[t2.id] ??= { got: 0 };
  return !t2.weekly || r2.r === n2 ? r2 : (t2.rotate && (r2.r !== void 0 && ((r2.n ?? 0) > 0 || r2.pass) && (r2.old = { r: r2.r, n: r2.n ?? 0, got: r2.got, ...r2.pass ? { pass: true, pg: r2.pg ?? 0 } : {} }), delete r2.pass, delete r2.pg, delete r2.ch, delete r2.last), r2.r = n2, r2.n = 0, r2.got = 0, r2);
}
function tm(e2, t2) {
  let n2 = new Set(e2), r2 = v(t2), i2 = (e3) => n2.has(((fp(t2) + e3) % 7 + 7) % 7);
  if (i2(0)) {
    let e3 = 0, t3 = 0;
    for (; e3 > -7 && i2(e3 - 1); ) e3--;
    for (; t3 < 7 && i2(t3 + 1); ) t3++;
    return { live: true, from: r2 + e3 * 864e5, to: r2 + (t3 + 1) * 864e5 };
  }
  let a2 = 1;
  for (; a2 < 8 && !i2(a2); ) a2++;
  let o2 = a2;
  for (; o2 < a2 + 7 && i2(o2 + 1); ) o2++;
  return { live: false, from: r2 + a2 * 864e5, to: r2 + (o2 + 1) * 864e5 };
}
var nm = `2026-11-09 00:00`, rm = (e2) => M.some((t2) => {
  if (t2.kind !== `spend` || t2.weekly || ht(t2) || we.has(t2.id)) return false;
  let n2 = V(t2, e2);
  return n2.from < e2 + H && n2.to > e2;
});
function im(e2, t2) {
  let n2 = Math.floor((t2 - up(nm)) / H);
  if (n2 < 0 || !e2.at.includes(n2 % e2.n)) return false;
  let r2 = jt();
  return r2 === void 0 || t2 >= v(r2) + 12096e5;
}
function am(e2, t2) {
  if (!e2.weekly) {
    let n2 = V(e2, t2);
    return n2.to < t2 ? n2 : void 0;
  }
  for (let n2 = 0; n2 <= 8; n2++) {
    let r2 = V(e2, t2 - n2 * 864e5);
    if (r2.live && r2.to < t2) return r2;
  }
}
function om(e2, t2, n2, r2) {
  let i2 = M.find((e3) => e3.kind === `rank` && e3.count === `powerUp` && V(e3, r2).live);
  if (!i2) return 0;
  let a2 = V(i2, r2).from, o2 = e2.welfare ??= {}, s2 = Math.max(o2.pw?.r === a2 ? o2.pw.v : t2, t2);
  return o2.pw = { r: a2, v: Math.max(s2, n2) }, Math.max(0, Math.floor(n2 - s2));
}
var sm = (e2, t2) => {
  let n2 = N[e2];
  return !!n2 && V(n2, t2).live;
}, cm = (e2, t2) => M.filter((n2) => (!t2 || n2.kind === t2) && V(n2, e2).live), lm = 864e5, um = /* @__PURE__ */ new Map(), dm = (e2, t2) => {
  um.set(e2, t2);
}, fm = (e2) => um.get(e2), pm = (e2, t2) => e2 * Math.max(1, t2);
function mm(e2, t2) {
  e2.off && (e2 = { ...e2, off: void 0 });
  let n2 = V(e2, t2);
  if (t2 >= n2.from) return t2 <= n2.to + 864e5 ? n2 : null;
  if (!e2.weekly) return null;
  let r2 = V(e2, t2 - lm);
  return r2.live && t2 <= r2.to + 864e5 ? r2 : null;
}
function hm(e2, t2, n2) {
  let r2 = e2.welfare?.ev?.[t2.id];
  if (!$p(t2) || !r2 || t2.kind === `topup` || t2.kind === `spend`) return r2;
  let i2 = mm(t2, n2) ?? V(t2, n2);
  return r2.r === i2.from ? r2 : void 0;
}
function gm(e2, t2, n2) {
  let r2 = g(n2);
  e2.evDay?.day !== r2 && (e2.evDay = { day: r2, n: 0 });
  let i2 = Math.max(0, Math.min(t2, 100 - e2.evDay.n));
  return e2.evDay.n += i2, i2;
}
function _m(e2) {
  let t2 = 1, n2 = 1, r2 = 1;
  for (let i2 of cm(e2, `boost`)) t2 += (i2.mult?.tuVi ?? 1) - 1, n2 *= i2.mult?.linhThach ?? 1, r2 *= i2.mult?.drop ?? 1;
  return { tuVi: Math.min(2, t2), linhThach: Math.min(2, n2), drop: Math.min(2, r2) };
}
var vm = (e2, t2) => 1 + e2 + (_m(t2).tuVi - 1);
function ym(e2, t2) {
  return e2.rank?.top.find((e3) => t2 <= e3.upTo)?.reward;
}
var bm = (e2) => e2.rank?.top.at(-1)?.upTo ?? 0, xm = (e2, t2) => !e2.event || sm(e2.event, t2), Sm, Cm = (e2) => (Sm ??= Object.fromEntries([[cu, [`kinhVan`, `vanPhapBiTich`, `hoanPhapDan`]], [15, [`kiemTinh`, `onKiemThach`]], [18, [`thongMachDan`, `thongMachDanTot`, `tayMachDan`]], [24, [`yeuHuyet`, `tayPhachDan`, `hoanTheDan`]], [36, [`honTinh`, `thanThuAn`, `hoanTuongDan`]], [54, [`luanVanThach`, `tayLuanThach`, `boiLuanDan`]]].flatMap(([e3, t2]) => t2.map((t3) => [t3, e3]))))[e2] ?? 0, wm = (e2) => e2.lv ?? (e2.give.items?.length === 1 ? Cm(e2.give.items[0].id) : 0), Tm = (e2) => `${e2}@dip`, Em = (e2, t2) => Math.max(0, Math.min(e2.limit.n - (t2[e2.id] ?? 0), (e2.chest?.cap ?? 1 / 0) - (t2[Tm(e2.id)] ?? 0))), U = (e2, t2) => (e2 ?? 0) >> t2 & 1, Dm = (e2, t2) => !!U(e2.welfare?.firstGot, t2) || t2 === 0 && !!e2.welfare?.first, Om = (e2) => mt.every((t2, n2) => Dm(e2, n2)), W = (e2) => e2.welfare ??= {}, km = { level: { open: 0, now: (e2) => S(e2) }, pet: { open: 9, now: (e2) => Is(e2) }, sword: { open: 15, now: (e2) => e2.sword?.lv ?? 0 }, km: { open: 18, now: (e2) => zn(e2.tuLuyen?.km) }, lt: { open: 24, now: (e2) => e2.tuLuyen?.lt?.s ?? 0 }, nt: { open: 36, now: (e2) => e2.tuLuyen?.nt?.lv ?? 0 }, dv: { open: 63, now: (e2) => e2.dv?.lv ?? 0 }, dvHi: { open: 72, now: (e2) => e2.dv?.lv ?? 0 }, dqVi: { open: 90, now: (e2) => e2.dq?.vi ?? 0 }, lk: { open: 72, now: (e2) => e2.lk?.n ?? 0 }, lkt: { open: 72, now: (e2) => e2.lk?.tl ?? 0 }, ttSao: { open: 81, now: (e2) => jd(e2.tt) }, ttLuc: { open: 81, now: (e2) => e2.tt?.luc ?? 0 }, ml: { open: 54, now: (e2) => e2.ml?.lv ?? 0 } }, Am = (e2) => Object.hasOwn(tn, e2) ? tn[e2] : void 0, jm = (e2) => (e2.give.items ?? []).some((e3) => e3.id === `quanTinhLenh`) || !!e2.fund && !!Am(e2.id)?.tiers.some((e3) => e3.reward.items?.some((e4) => e4.id === `quanTinhLenh`)), Mm = (e2, t2) => km[tn[t2].metric].now(e2), Nm = (e2) => km[tn[e2].metric].open, Pm = (e2) => Object.keys(tn).filter((t2) => e2 >= Nm(t2)), Fm = (e2, t2) => t2 === `quyTruongThanh` ? !!e2.welfare?.fund : Object.hasOwn(e2.welfare?.funds ?? {}, t2), Im = (e2, t2) => (t2 === `quyTruongThanh` ? e2.welfare?.fundGot : e2.welfare?.funds?.[t2]) ?? 0;
function Lm(e2, t2) {
  let n2 = W(e2);
  t2 === `quyTruongThanh` ? n2.fund = true : (n2.funds ??= {})[t2] ??= 0;
}
function Rm(e2, t2, n2) {
  let r2 = W(e2);
  t2 === `quyTruongThanh` ? r2.fundGot = (r2.fundGot ?? 0) | 1 << n2 : (r2.funds ??= {})[t2] = (r2.funds[t2] ?? 0) | 1 << n2;
}
var zm = (e2, t2 = tn[e2].tiers) => Math.round(t2.reduce((e3, t3) => e3 + (t3.reward.khoa ?? 0) + (t3.reward.items ?? []).reduce((e4, t4) => {
  let n2 = Qf(t4.id);
  return e4 + (Number.isFinite(n2) ? n2 : 0) * t4.qty;
}, 0), 0)), Bm = (e2) => qf(Be({ phieu: e2 }));
function Vm(e2, t2) {
  let n2 = W(e2), r2 = g(t2), i2 = Km(e2, n2, t2), a2 = n2.login ??= { n: 0, last: ``, got: 0 };
  a2.last !== r2 && a2.n < on.length && (a2.n++, a2.last = r2, i2 = true);
  for (let e3 of cm(t2, `login`)) {
    let a3 = (n2.ev ??= {})[e3.id] ??= { got: 0 }, o2 = $p(e3) ? V(e3, t2).from : void 0;
    o2 !== void 0 && a3.r === void 0 ? (a3.r = o2, i2 = true) : o2 !== void 0 && a3.r !== o2 && (a3.r = o2, a3.n = 0, a3.got = 0, delete a3.last, i2 = true), a3.last !== r2 && (a3.n ?? 0) < (e3.tiers?.length ?? 0) && (a3.n = (a3.n ?? 0) + 1, a3.last = r2, i2 = true);
  }
  return i2;
}
function Hm(e2) {
  return [e2.online?.day, e2.act?.day, e2.sign?.last, e2.login?.last, e2.back?.last].reduce((e3, t2) => t2 && t2 > e3 ? t2 : e3, ``);
}
var Um = (e2, t2) => {
  let n2 = e2.welfare?.back;
  return !!n2 && t2 - n2.at < 864e6;
}, Wm = (e2) => (e2?.owe ?? 0) | (e2?.long ? un.reduce((t2, n2, r2) => (e2.pts ?? 0) >= n2 && !U(e2.cg, r2) ? t2 | 1 << r2 : t2, 0) : 0), Gm = (e2, t2) => !!e2.welfare?.back?.long && Um(e2, t2);
function Km(e2, t2, n2) {
  let r2 = g(n2), i2 = Hm(t2), a2 = false, o2 = i2 ? Math.round((Date.parse(r2) - Date.parse(i2)) / 864e5) : 0;
  if (o2 >= 7 && S(e2) >= 20 && !(t2.back && n2 - t2.back.at < 5184e6)) {
    let e3 = Wm(t2.back);
    t2.back = { at: n2, away: o2, n: 0, last: ``, got: 0, ...o2 >= 14 ? { long: true, pts: 0, cg: 0 } : {}, ...e3 ? { owe: e3 } : {} }, a2 = true;
  }
  let s2 = t2.back;
  return s2 && n2 - s2.at < 864e6 && s2.last !== r2 && s2.n < ot.length && (s2.n++, s2.last = r2, a2 = true), a2;
}
function qm(e2, t2, n2) {
  let r2 = W(e2), i2 = g(n2);
  r2.online?.day !== i2 && (r2.online = { day: i2, min: 0, got: 0 }), r2.online.min += t2, Jm(e2, `online`, t2, n2);
}
function Jm(e2, t2, n2, r2) {
  if (!(n2 > 0)) return false;
  let i2 = $m(e2, t2, n2, r2), a2 = Object.hasOwn(fe, t2) ? fe[t2] : void 0;
  if (!a2) return i2;
  let o2 = W(e2), s2 = g(r2);
  o2.act?.day !== s2 && (o2.act = { day: s2, n: {}, got: 0 });
  let c2 = o2.act.n[a2.key] ?? 0;
  if (c2 >= a2.need) return i2;
  if (o2.act.n[a2.key] = Math.min(a2.need, c2 + n2), o2.act.n[a2.key] >= a2.need) {
    $m(e2, `points`, a2.points, r2), Gm(e2, r2) && (o2.back.pts = (o2.back.pts ?? 0) + a2.points);
    let t3 = e2.tuLuyen ??= {};
    t3.cn = (t3.cn ?? 0) + a2.points * 2;
  }
  return true;
}
var Ym = 0.8, Xm = `2026-11-03 00:00`, Zm = /* @__PURE__ */ new Set([`points`, `spend`, `festSpend`, `evChest`, `boiLinh`, `onKiem`, `boiLuan`, `thuDraw`, `kdDraw`, `cosStar`, `lkTuy`, `ttTuy`]);
function Qm(e2, t2, n2 = V(e2, t2).from) {
  let r2 = e2.tiers?.at(-1)?.need;
  if (e2.kind !== `task` || !e2.count || !r2 || e2.premium?.length || e2.id === `vanThuThanThu` || Zm.has(e2.count) || e2.from && e2.from < Xm) return 1 / 0;
  let i2 = e2.rotate ? (e2.rotate.span ?? 1) * 7 : e2.weekly ? e2.weekly.length : e2.open ? e2.open.to - e2.open.from + 1 : Math.max(1, Math.round((up(e2.to) - up(e2.from)) / 864e5)), a2 = Math.round((v(t2) - v(n2)) / 864e5) + 1;
  return Math.min(r2, Math.max(1, Math.floor(r2 * a2 / (Ym * i2))));
}
function $m(e2, t2, n2, r2) {
  let i2 = false, a2 = Ol(e2, g(r2)), o2 = a2.keys.indexOf(t2);
  o2 >= 0 && a2.n[o2] < Dl(t2) && (a2.n[o2] = Math.min(Dl(t2), a2.n[o2] + n2), e2.guildTask = a2, i2 = true);
  for (let a3 of M) {
    if (a3.kind !== `task` && a3.kind !== `rank`) continue;
    let o3 = a3.challenges?.findIndex((e3) => e3.key === t2) ?? -1;
    if (a3.count !== t2 && o3 < 0) continue;
    let s2 = V(a3, r2);
    if (!s2.live) continue;
    let c2 = em(e2, a3, s2.from);
    if (a3.count === t2) {
      let e3 = a3.premium?.length && t2 === `points` ? n2 * th : n2, i3 = Qm(a3, r2, s2.from);
      i3 < 1 / 0 && (e3 = Math.min(e3, Math.max(0, i3 - (c2.n ?? 0)))), c2.n = (c2.n ?? 0) + e3;
    }
    if (o3 >= 0) for (let [e3, r3] of a3.challenges.entries()) {
      if (r3.key !== t2) continue;
      let i3 = c2.ch ??= a3.challenges.map(() => 0), o4 = i3[e3] ?? 0;
      i3[e3] = Math.min(r3.need, o4 + n2), o4 < r3.need && i3[e3] >= r3.need && (c2.n = Math.min(a3.tiers?.at(-1)?.need ?? 1 / 0, (c2.n ?? 0) + r3.pts));
    }
    if (a3.id === `vanThuThanThu`) {
      for (let [t3, n3] of (a3.tiers ?? []).entries()) if ((c2.n ?? 0) >= n3.need && !U(c2.got, t3)) {
        let r3 = (n3.reward.items ?? []).filter((e3) => e3.id === ze).reduce((e3, t4) => e3 + t4.qty, 0), i3 = e2.pets ??= { list: [] };
        i3.divineOwed = (i3.divineOwed ?? 0) + r3, c2.got |= 1 << t3;
      }
    }
    c2.at = r2, i2 = true;
  }
  return i2;
}
function eh(e2, t2, n2, r2) {
  let i2 = false;
  if (!(n2 > 0)) return false;
  for (let a2 of M) {
    if (a2.kind !== `task` && a2.kind !== `rank` || a2.count !== t2) continue;
    let o2 = V(a2, r2), s2 = e2.welfare?.ev?.[a2.id];
    !o2.live || !s2?.n || a2.weekly && s2.r !== o2.from || (s2.n = Math.max(0, s2.n - n2), i2 = true);
  }
  return i2;
}
var th = 0.8, nh = (e2) => M.find((t2) => t2.kind === `task` && t2.premium?.length && V(t2, e2).live), rh = (e2, t2, n2) => Math.max(0, (t2.tiers?.at(-1)?.need ?? 0) - ((n2 === void 0 ? e2.welfare?.ev?.[t2.id] : hm(e2, t2, n2))?.n ?? 0));
function ih(e2, t2, n2, r2) {
  let i2 = em(e2, t2, V(t2, r2).from);
  i2.n = Math.min(t2.tiers?.at(-1)?.need ?? 0, (i2.n ?? 0) + n2), i2.at = r2;
}
function ah(e2, t2) {
  let n2 = e2.welfare?.act;
  return !n2 || n2.day !== g(t2) ? 0 : nt.reduce((e3, t3) => e3 + ((n2.n[t3.key] ?? 0) >= t3.need ? t3.points : 0), 0);
}
function oh(e2, t2) {
  let n2 = ah(e2, t2), r2 = Ee.filter((e3) => n2 >= e3).length, i2 = e2.welfare?.wheel, a2 = i2?.day === g(t2) ? i2.used : 0;
  return { earned: r2, left: Math.max(0, r2 - a2) };
}
var sh = (e2) => 60 - (e2.welfare?.wheel?.pity ?? 0);
function ch(e2, t2) {
  let n2 = Lt.length - 1;
  if (sh(e2) <= 1) return n2;
  let r2 = t2() * Lt.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 = 0; e3 < Lt.length; e3++) if (r2 -= Lt[e3].w, r2 < 0) return e3;
  return n2;
}
function lh(e2, t2, n2) {
  let r2 = W(e2), i2 = g(n2), a2 = r2.wheel;
  r2.wheel = { day: i2, used: (a2?.day === i2 ? a2.used : 0) + 1, pity: t2 === Lt.length - 1 ? 0 : (a2?.pity ?? 0) + 1 };
}
var uh = [`sign`, `signBox`, `login7`, `online`, `level`, `card`, `life`, `vip`, `first`, `vipGift`, `act`, `event`, `fund`, `payDay`, `payWeek`, `payTotal`, `spendWeek`, `back`, `backCatch`, `wbWeek`], G = (e2, t2) => ({ err: t2 ? { k: `msg.liveops.no.${e2}`, p: t2 } : { k: `msg.liveops.no.${e2}` } }), K = (e2, t2) => t2 !== void 0 && Number.isInteger(t2) && t2 >= 0 && t2 < e2.length ? e2[t2] : void 0;
function dh(e2, t2, n2, r2) {
  let i2 = e2.welfare ?? {}, a2 = g(n2);
  if ((t2.phieu < 0 || t2.ngoc < 0) && (r2.k === `card` || r2.k === `life` || r2.k === `fund` || r2.k === `payDay` || r2.k === `payWeek` || r2.k === `payTotal` || r2.k === `spendWeek` || r2.k === `event` && r2.ev && (N[r2.ev]?.kind === `topup` || N[r2.ev]?.kind === `spend` || N[r2.ev]?.count === `festSpend` || N[r2.ev]?.count === `evChest`))) return G(`refunded`);
  switch (r2.k) {
    case `sign`: {
      let e3 = dp(n2), t3 = i2.sign?.month === e3 ? i2.sign : { month: e3, n: 0, last: ``, box: 0 };
      return t3.last === a2 ? G(`signedToday`) : { err: null, reward: On[Math.min(t3.n, On.length - 1)], label: { k: `msg.liveops.label.sign`, p: { n: t3.n + 1 } }, mark: (r3) => {
        W(r3).sign = { month: e3, n: t3.n + 1, last: a2, box: t3.box }, Jm(r3, `sign`, 1, n2);
      } };
    }
    case `signBox`: {
      let e3 = K(te, r2.i), t3 = i2.sign;
      return e3 ? !t3 || t3.month !== dp(n2) || t3.n < e3.need ? G(`signNeed`, { n: e3.need }) : U(t3.box, r2.i) ? G(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.signBox`, p: { n: e3.need } }, mark: (e4) => {
        W(e4).sign.box |= 1 << r2.i;
      } } : G(`noBox`);
    }
    case `login7`: {
      let e3 = K(on, r2.i), t3 = i2.login;
      return e3 ? (t3?.n ?? 0) <= r2.i ? G(`loginNeed`, { n: r2.i + 1 }) : U(t3?.got, r2.i) ? G(`got`) : { err: null, reward: e3, label: { k: `msg.liveops.label.login`, p: { n: r2.i + 1 } }, mark: (e4) => {
        W(e4).login.got |= 1 << r2.i;
      } } : G(`noGift`);
    }
    case `online`: {
      let e3 = K(Ot, r2.i), t3 = i2.online?.day === a2 ? i2.online : void 0;
      return e3 ? (t3?.min ?? 0) < e3.min ? G(`onlineNeed`, { min: e3.min }) : U(t3?.got, r2.i) ? G(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.online`, p: { min: e3.min } }, mark: (e4) => {
        W(e4).online.got |= 1 << r2.i;
      } } : G(`noGift`);
    }
    case `level`: {
      let t3 = K(bt, r2.i);
      return t3 ? S(e2) < t3.level ? G(`realmLow`) : U(i2.level, r2.i) ? G(`got`) : { err: null, reward: mh(e2, r2.i), label: { k: `msg.liveops.label.level` }, mark: (e3) => {
        let t4 = W(e3);
        t4.level = (t4.level ?? 0) | 1 << r2.i;
      } } : G(`noGift`);
    }
    case `card`:
      return t2.cardUntil <= n2 ? G(`noCard`) : i2.card === a2 ? G(`gotToday`) : { err: null, reward: { khoa: 100 }, label: { k: `msg.liveops.label.card` }, mark: (e3) => {
        W(e3).card = a2;
      } };
    case `life`:
      return ip(t2) ? i2.life === a2 ? G(`gotToday`) : { err: null, reward: { khoa: 50 }, label: { k: `msg.liveops.label.life` }, mark: (e3) => {
        W(e3).life = a2;
      } } : G(`noLife`);
    case `vip`: {
      let e3 = Wf(t2.topupVnd);
      return e3 < 1 ? G(`vipNeed`, { n: 1 }) : i2.vip === a2 ? G(`gotToday`) : { err: null, reward: u[e3].daily, label: { k: `msg.liveops.label.vip`, p: { n: e3 } }, mark: (e4) => {
        W(e4).vip = a2;
      } };
    }
    case `first`: {
      let i3 = K(mt, r2.i);
      return i3 ? Dm(e2, r2.i) ? G(`got`) : t2.topupN < 1 ? G(`firstTopup`) : t2.topupVnd < i3.need ? G(`firstNeed`, { n: { $num: Jf(i3.need) } }) : jt() !== void 0 && Kt(n2) < i3.day ? G(`serverDay`, { n: i3.day }) : { err: null, reward: i3.reward, label: { k: `msg.liveops.label.first`, p: { n: i3.day } }, mark: (e3) => {
        let t3 = W(e3);
        t3.firstGot = (t3.firstGot ?? 0) | 1 << r2.i, r2.i === 0 && (t3.first = true);
      } } : G(`noTier`);
    }
    case `vipGift`: {
      let e3 = K(u, r2.i);
      return !e3 || r2.i === 0 ? G(`noTier`) : Wf(t2.topupVnd) < r2.i ? G(`vipNeed`, { n: r2.i }) : U(i2.vipGift, r2.i) ? G(`got`) : { err: null, reward: e3.gift, label: { k: `msg.liveops.label.vipGift`, p: { n: r2.i } }, mark: (e4) => {
        let t3 = W(e4);
        t3.vipGift = (t3.vipGift ?? 0) | 1 << r2.i;
      } };
    }
    case `fund`: {
      let t3 = r2.ev ?? `quyTruongThanh`, n3 = Am(t3), i3 = n3 && K(n3.tiers, r2.i);
      return !n3 || !i3 ? G(`noTier`) : Fm(e2, t3) ? Mm(e2, t3) < i3.need ? G(n3.metric === `level` ? `realmLow` : `notYet`) : U(Im(e2, t3), r2.i) ? G(`got`) : { err: null, reward: i3.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `shop`, id: t3 } } }, mark: (e3) => Rm(e3, t3, r2.i) } : G(`buyFund`, { name: { $: `shop`, id: t3 } });
    }
    case `payDay`:
      return Lp(t2, n2) < 2e4 ? G(`payDayNeed`, { n: { $num: qf(dt) } }) : i2.payDay === a2 ? G(`gotToday`) : { err: null, reward: Nn(a2), label: { k: `msg.liveops.label.payDay` }, mark: (e3) => {
        W(e3).payDay = a2;
      } };
    case `payWeek`: {
      let e3 = K(_t, r2.i), a3 = B(n2), o2 = i2.payWeek?.wk === a3 ? i2.payWeek.got : 0;
      return e3 ? Bp(t2, n2) < e3.days ? G(`payWeekNeed`, { n: e3.days }) : U(o2, r2.i) ? G(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payWeek`, p: { n: e3.days } }, mark: (e4) => {
        W(e4).payWeek = { wk: a3, got: o2 | 1 << r2.i };
      } } : G(`noBox`);
    }
    case `payTotal`: {
      let e3 = K(An, r2.i), a3 = B(n2), o2 = i2.payTotal?.wk === a3 ? i2.payTotal.got : 0;
      return e3 ? Vp(t2, n2) < e3.need ? G(`payTotalNeed`) : U(o2, r2.i) ? G(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payTotal` }, mark: (e4) => {
        W(e4).payTotal = { wk: a3, got: o2 | 1 << r2.i };
      } } : G(`noTier`);
    }
    case `back`: {
      let t3 = K(ot, r2.i), a3 = i2.back;
      return t3 ? !a3 || !Um(e2, n2) ? G(`backExpired`) : a3.n <= r2.i ? G(`loginNeed`, { n: r2.i + 1 }) : U(a3.got, r2.i) ? G(`got`) : { err: null, reward: t3, label: { k: `msg.liveops.label.back`, p: { n: r2.i + 1 } }, mark: (e3) => {
        W(e3).back.got |= 1 << r2.i;
      } } : G(`noGift`);
    }
    case `backCatch`: {
      let t3 = K(un, r2.i), a3 = Oe(S(e2), r2.i ?? -1), o2 = i2.back;
      return t3 === void 0 || !a3 ? G(`noGift`) : !o2?.long || !Um(e2, n2) ? G(`backExpired`) : (o2.pts ?? 0) < t3 ? G(`backCatchNeed`, { n: t3 }) : U(o2.cg, r2.i) ? G(`got`) : { err: null, reward: a3, label: { k: `msg.liveops.label.backCatch`, p: { n: t3 } }, mark: (e3) => {
        W(e3).back.cg = (W(e3).back.cg ?? 0) | 1 << r2.i;
      } };
    }
    case `spendWeek`: {
      let e3 = K(Ke, r2.i), a3 = B(n2), o2 = i2.spendWk?.wk === a3 ? i2.spendWk.got : 0;
      return e3 ? Up(t2, n2) < e3.need ? G(`spendNeed`) : U(o2, r2.i) ? G(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.spendWeek` }, mark: (e4) => {
        W(e4).spendWk = { wk: a3, got: o2 | 1 << r2.i };
      } } : G(`noTier`);
    }
    case `wbWeek`: {
      let t3 = K(Rf, r2.i), i3 = zf(e2, n2);
      return t3 ? i3.n < t3.n ? G(`wbWeekNeed`, { n: t3.n }) : U(i3.got, r2.i) ? G(`got`) : { err: null, reward: Vf(S(e2), r2.i), label: { k: `msg.liveops.label.wbWeek`, p: { n: t3.n } }, mark: (e3) => {
        let t4 = zf(e3, n2);
        W(e3).wbWk = { ...t4, got: t4.got | 1 << r2.i };
      } } : G(`noTier`);
    }
    case `act`: {
      let t3 = K(Se, r2.i);
      return t3 ? ah(e2, n2) < t3.need ? G(`actNeed`, { n: t3.need }) : U(i2.act?.got, r2.i) ? G(`boxOpened`) : { err: null, reward: hh(e2, r2.i), label: { k: `msg.liveops.label.act`, p: { n: t3.need } }, mark: (e3) => {
        W(e3).act.got |= 1 << r2.i;
      } } : G(`noBox`);
    }
    case `event`: {
      let i3 = r2.ev && Object.hasOwn(N, r2.ev) ? N[r2.ev] : void 0, a3 = i3 && K((r2.p ? i3.premium : i3.tiers) ?? [], r2.i);
      if (!i3 || !a3 || pa(i3.id)) return G(`noGift`);
      if (!mm(i3, n2)) return { err: { k: `msg.liveops.eventClosed` } };
      let o2 = hm(e2, i3, n2);
      if (r2.p && !o2?.pass) return G(`passNeed`);
      let s2 = i3.kind === `login` || i3.kind === `task` ? o2?.n ?? 0 : t2.events[i3.id] ?? 0, c2 = i3.pool && fm(i3.id);
      return (i3.pool ? s2 < i3.pool.min || !c2 || c2.sum < pm(a3.need, c2.heads) : s2 < a3.need) ? G(`notYet`) : U(r2.p ? o2?.pg : o2?.got, r2.i) ? G(`got`) : { err: null, reward: a3.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: i3.id } } }, mark: (e3) => {
        let t3 = (W(e3).ev ??= {})[i3.id] ??= { got: 0 };
        r2.p ? t3.pg = (t3.pg ?? 0) | 1 << r2.i : t3.got |= 1 << r2.i;
      } };
    }
  }
}
function fh(e2, t2) {
  let n2 = { titles: [], cos: [] }, r2 = Wf(t2.topupVnd), i2 = e2.titles?.own ?? [];
  for (let t3 = 1; t3 <= r2 && t3 < u.length; t3++) if (U(e2.welfare?.vipGift, t3)) for (let r3 of u[t3].gift.items ?? []) {
    if (e2.inventory.some((e3) => e3.id === r3.id)) continue;
    let t4 = _[r3.id]?.use?.title, a2 = ct(r3.id);
    t4 && !i2.includes(t4) ? n2.titles.push(t4) : a2 && iu(e2, h[a2]) && !Gl(e2, a2) && n2.cos.push(a2);
  }
  return n2;
}
function ph(e2, t2, n2) {
  let r2 = [], i2 = (i3) => {
    dh(e2, t2, n2, i3).err === null && r2.push(i3);
  };
  i2({ k: `sign` }), te.forEach((e3, t3) => i2({ k: `signBox`, i: t3 })), on.forEach((e3, t3) => i2({ k: `login7`, i: t3 })), Ot.forEach((e3, t3) => i2({ k: `online`, i: t3 })), bt.forEach((e3, t3) => i2({ k: `level`, i: t3 }));
  for (let e3 of [`card`, `life`, `vip`]) i2({ k: e3 });
  mt.forEach((e3, t3) => i2({ k: `first`, i: t3 }));
  for (let e3 = 1; e3 < u.length; e3++) i2({ k: `vipGift`, i: e3 });
  for (let [e3, t3] of Object.entries(tn)) t3.tiers.forEach((t4, n3) => i2({ k: `fund`, ev: e3, i: n3 }));
  i2({ k: `payDay` }), _t.forEach((e3, t3) => i2({ k: `payWeek`, i: t3 })), An.forEach((e3, t3) => i2({ k: `payTotal`, i: t3 })), Ke.forEach((e3, t3) => i2({ k: `spendWeek`, i: t3 })), ot.forEach((e3, t3) => i2({ k: `back`, i: t3 })), un.forEach((e3, t3) => i2({ k: `backCatch`, i: t3 })), Se.forEach((e3, t3) => i2({ k: `act`, i: t3 }));
  for (let e3 of M) (e3.tiers ?? []).forEach((t3, n3) => i2({ k: `event`, ev: e3.id, i: n3 })), (e3.premium ?? []).forEach((t3, n3) => i2({ k: `event`, ev: e3.id, i: n3, p: 1 }));
  return r2;
}
function mh(e2, t2) {
  let r2 = bt[t2];
  return r2 && (r2.phach ? gh([r2.reward, { items: [{ id: Hn(n(e2.root)), qty: r2.phach }] }]) : r2.reward);
}
function hh(e2, t2) {
  let n2 = Se[t2];
  return n2 && (n2.gv && e2.gv ? gh([n2.reward, n2.gv]) : n2.reward);
}
function gh(e2) {
  let t2 = {};
  for (let n2 of e2) {
    n2.khoa && (t2.khoa = (t2.khoa ?? 0) + n2.khoa), n2.linhThach && (t2.linhThach = (t2.linhThach ?? 0) + n2.linhThach);
    for (let e3 of n2.items ?? []) {
      let n3 = (t2.items ??= []).find((t3) => t3.id === e3.id);
      n3 ? n3.qty += e3.qty : t2.items.push({ ...e3 });
    }
  }
  return t2;
}
function _h(e2, t2, n2) {
  let r2 = e2.welfare ?? {}, i2 = g(n2 - 864e5), a2 = B(n2 - 6048e5), o2 = [], s2 = [];
  if ((r2.paySwept ?? ``) < i2) {
    let e3 = [r2.payDay ?? ``, r2.paySwept ?? ``, Rp(n2)].reduce((e4, t3) => e4 > t3 ? e4 : t3);
    for (let [n3, a3] of Object.entries(t2.events)) {
      let t3 = n3.startsWith(`pay:`) ? n3.slice(4) : ``;
      t3 && t3 <= i2 && t3 >= e3 && t3 !== r2.payDay && t3 !== r2.paySwept && a3 >= 2e4 && o2.push({ label: { k: `msg.liveops.label.payDay` }, reward: Nn(t3) });
    }
    s2.push((e4) => {
      W(e4).paySwept = i2;
    });
  }
  if ((r2.payWkSwept ?? ``) < a2) {
    let i3 = v(n2) - (fp(n2) + 6) % 7 * 864e5, c3 = Rp(n2);
    for (let n3 = 4; n3 >= 1; n3--) {
      let a3 = i3 - (n3 - 1) * 7 * 864e5 - 1, s3 = B(a3);
      if (!(s3 < c3 || s3 <= (r2.payWkSwept ?? ``))) for (let [n4, i4] of [[`payWeek`, _t], [`payTotal`, An], [`spendWeek`, Ke]]) {
        let c4 = n4 === `spendWeek` ? r2.spendWk : r2[n4];
        c4 && s3 < c4.wk || i4.forEach((r3, i5) => {
          let s4 = dh(e2, t2, a3, { k: n4, i: i5 });
          s4.err === null && o2.push({ label: s4.label, reward: s4.reward });
        });
      }
    }
    s2.push((e3) => {
      W(e3).payWkSwept = a2;
    });
  }
  for (let t3 of M) {
    if (!t3.rotate || !t3.tiers) continue;
    let r3 = e2.welfare?.ev?.[t3.id], i3 = (t3.rotate.span ?? 1) * H;
    for (let [e3, a3] of [[`old`, r3?.old], [`cur`, r3]]) {
      if (!a3 || a3.r === void 0 || n2 <= a3.r + i3 - 1 + 864e5) continue;
      let r4 = 0, c3 = 0;
      t3.tiers.forEach((e4, n3) => {
        (a3.n ?? 0) >= e4.need && !U(a3.got, n3) && (o2.push({ label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: t3.id } } }, reward: e4.reward }), r4 |= 1 << n3);
      }), a3.pass && (t3.premium ?? []).forEach((e4, n3) => {
        (a3.n ?? 0) >= e4.need && !U(a3.pg, n3) && (o2.push({ label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: t3.id } } }, reward: e4.reward }), c3 |= 1 << n3);
      }), s2.push((n3) => {
        let i4 = n3.welfare?.ev?.[t3.id];
        i4 && (e3 === `old` ? delete i4.old : (i4.got |= r4, i4.pg = (i4.pg ?? 0) | c3, i4.n = 0, delete i4.r));
      });
    }
  }
  {
    let t3 = r2.back, i3 = (t3 && n2 - t3.at >= 864e6 ? Wm(t3) : 0) | (t3?.owe ?? 0);
    i3 && (un.forEach((t4, n3) => {
      let r3 = U(i3, n3) ? Oe(S(e2), n3) : void 0;
      r3 && o2.push({ label: { k: `msg.liveops.label.backCatch`, p: { n: t4 } }, reward: r3 });
    }), s2.push((e3) => {
      let t4 = e3.welfare?.back;
      t4 && (n2 - t4.at >= 864e6 && t4.long && (t4.cg = (t4.cg ?? 0) | i3), delete t4.owe);
    }));
  }
  for (let r3 of M) {
    if (r3.weekly || !(r3.tiers || r3.premium)) continue;
    let i3 = V(r3.off ? { ...r3, off: void 0 } : r3, n2);
    if (!(n2 <= i3.to + 864e5)) for (let [n3, a3] of [[0, r3.tiers], [1, r3.premium]]) (a3 ?? []).forEach((a4, c3) => {
      let l3 = dh(e2, t2, i3.to, { k: `event`, ev: r3.id, i: c3, ...n3 ? { p: 1 } : {} });
      l3.err === null && (o2.push({ label: l3.label, reward: l3.reward }), s2.push(l3.mark));
    });
  }
  if (!s2.length) return null;
  let c2 = (e3) => s2.forEach((t3) => t3(e3));
  if (!o2.length) return { label: { $list: [] }, reward: null, mark: c2 };
  let l2 = gh(o2.map((e3) => e3.reward));
  return { label: { $list: [...new Map(o2.map((e3) => [JSON.stringify(e3.label), e3.label])).values()] }, reward: l2, mark: c2 };
}
var vh = (e2) => e2.k === `first` || e2.k === `vipGift` || e2.k === `fund` || e2.k === `payDay` || e2.k === `payWeek` || e2.k === `payTotal` || e2.k === `spendWeek` || e2.k === `event` && (N[e2.ev]?.kind === `topup` || N[e2.ev]?.kind === `spend`) ? `topup` : e2.k === `act` || e2.k === `event` ? `activity` : `welfare`, yh = (e2, t2, n2, r2) => t2 === `vanThuThanThu` ? af(e2.pets, n2, r2 === void 0 ? void 0 : V(N[Ne], r2).from) : e2.welfare?.ev?.[t2]?.ex?.[n2] ?? 0;
function bh(e2, t2, n2) {
  let r2 = t2.exchange;
  if (!r2) return 0;
  let i2 = r2.offers.reduce((r3, i3, a2) => r3 + (i3.give.items?.some((e3) => n2(e3.id)) ? 0 : Math.max(0, i3.limit - yh(e2, t2.id, a2)) * i3.cost), 0);
  return Math.max(0, i2 - $n(e2.inventory, r2.token) - $n(e2.overflow ?? [], r2.token));
}
function xh(e2, t2, n2, r2, i2 = 1) {
  let a2 = e2.chest?.tok && sm(e2.chest.tok.ev, r2) ? N[e2.chest.tok.ev] : void 0;
  if (!a2?.exchange) return;
  let o2 = Math.min(e2.chest.tok.qty * i2, bh(t2, a2, n2));
  return o2 > 0 ? { id: a2.exchange.token, qty: o2 } : void 0;
}
var Sh = (e2, t2 = 1) => (e2.items ?? []).map((e3) => ({ id: e3.id, qty: e3.qty * t2 }));
function Ch(e2, t2, n2, r2, i2 = 1, a2) {
  let o2 = Un(e2);
  for (let e3 of Sh(t2, i2)) if (!Pn(o2, e3.id, e3.qty, n2, r2, a2)) return false;
  return e2.splice(0, e2.length, ...o2), true;
}
function wh(e2, t2 = 1) {
  let n2 = Sh(e2, t2).map((e3) => `${_[e3.id]?.name ?? e3.id}${e3.qty > 1 ? ` ×${e3.qty}` : ``}`);
  return e2.khoa && n2.push(`${(e2.khoa * t2).toLocaleString(`vi-VN`)} Tiên Ngọc khoá`), e2.linhThach && n2.push(`${(e2.linhThach * t2).toLocaleString(`vi-VN`)} linh thạch`), n2.join(` · `);
}
var q = { tienMinh: { id: `tienMinh`, name: `Tiên Minh Tranh Bá`, map: `tienMinhDai`, slots: [En(`13:30`, 15), En(`19:30`, 15)], bosses: [{ monster: `minhChuLangTieu`, at: [32, 20] }], stay: 0.6, deathless: true, tuViMult: 0.55 }, thanTuong: { id: `thanTuong`, name: `Thần Tướng Giáng Thế`, map: `phongThanCoDia`, allLevels: true, tuViMult: 0.8, stay: 0.4, keep: true, slots: [En(`15:30`, 30), ...[0, 1, 3, 5].map((e2) => Ce(e2, `21:00`, 30))], bosses: [{ monster: `thanTuongThietKy`, at: [14, 12] }, { monster: `thanTuongXaNhat`, at: [50, 12] }, { monster: `thanTuongPhaTran`, at: [8, 30] }, { monster: `thanTuongSongThuong`, at: [56, 30] }, { monster: `thanTuongHuyenGiap`, at: [18, 44] }, { monster: `thanTuongNguLoi`, at: [46, 44] }] } }, Th = Object.keys(q), Eh = (e2) => q[e2].slots[0].durationMs / 6e4, Dh, Oh = (e2) => (Dh ??= new Map(Th.map((e3) => [q[e3].map, q[e3]]))).get(e2), kh = (e2, t2) => ie(e2, t2), Ah = [[20, 39], [40, 59], [60, 79], [80, 98]];
function jh(e2) {
  if (e2 < 20) return -1;
  let t2 = Ah.findIndex(([, t3]) => e2 <= t3);
  return t2 < 0 ? Ah.length - 1 : t2;
}
var Mh = (e2) => `t${e2 + 1}`, Nh = (e2) => {
  let t2 = Number(e2.slice(1)) - 1;
  return e2[0] === `t` && t2 >= 0 && t2 < Ah.length ? t2 : -1;
}, Ph = (e2) => `${wn(lt(Ah[e2][0]))} – ${wn(lt(Ah[e2][1]))}`;
function Fh(e2, t2) {
  let [n2, r2] = Ah[e2];
  return t2.length ? Math.min(r2, Math.max(n2, Math.round(t2.reduce((e3, t3) => e3 + t3, 0) / t2.length))) : Math.round((n2 + r2) / 2);
}
var Ih = (e2, t2) => q[e2].allLevels ? 0 : jh(t2), Lh = (e2, t2) => q[e2].allLevels ? `all` : Mh(t2), Rh = (e2, t2) => q[e2].allLevels ? t2 === `all` ? 0 : -1 : Nh(t2), zh = (e2, t2) => q[e2].allLevels ? `Mọi cảnh giới` : Ph(t2);
function Bh(e2) {
  let t2 = [...e2].sort((e3, t3) => e3 - t3);
  return t2[Math.min(t2.length - 1, Math.floor(t2.length * 0.75))] ?? 20;
}
var Vh = (e2, t2) => e2 / rt(t2), Hh = (e2) => e2 < 0.3 ? 3 : e2 < 0.6 ? 2 : 1, Uh = { base: 2400, perPlayer: 700 }, Wh = { base: 300, perPlayer: 200, maxPlayers: 100 }, Gh = q.thanTuong.stay, Kh = q.tienMinh.stay, qh = (e2, t2, n2) => e2.stay * Math.max(0, n2 - t2), Jh = 1e3, Yh = 6e4, Xh = 0.1, Zh = 9e4, Qh = 18e4, $h = 3e4, eg = 18e4, tg = [[1, 1.5], [2, 1.35], [3, 1.2], [10, 1], [1 / 0, 0.8]], ng = (e2) => Math.round(qe.contest * (tg.find(([t2]) => e2 >= 1 && e2 <= t2)?.[1] ?? 0.8)), rg = (e2, t2, n2, r2) => Math.round(Xe(t2, ng(n2 || 99)) * (q[e2].deathless ? 1 : Mt(r2)) * (q[e2].tuViMult ?? 1));
function ig(e2, t2, n2) {
  return [];
}
var ag = (e2) => e2 <= 10 ? 120 : e2 <= 50 ? 80 : 40, og = (e2) => e2 >= 1 && e2 <= 3 ? 120 : e2 >= 1 && e2 <= 10 ? 80 : 40, sg = (e2) => e2 === 1 ? 3e3 : e2 === 2 ? 2e3 : e2 === 3 ? 1500 : e2 <= 10 ? 800 : 300;
function cg(e2, t2) {
  return e2 === `tienMinh` ? [0, 6, 5, 4, 3, 2, 1, 1, 1, 1, 1][t2] ?? 0 : [0, 2, 1][t2] ?? 0;
}
var lg = `tongMonDia`, ug = [En(`18:30`, 15)], dg = (e2, t2 = ug) => ie(e2, t2), fg = [24, 18], pg = 5e3, mg = 0.05, hg = 3e5, gg = 18e4, _g = 12e4, vg = 3e4, yg = (e2, t2) => e2 + gg + t2 * _g;
function bg(e2) {
  return [];
}
var xg = [100, 60, 40], Sg = 12e4, Cg = (e2, t2) => e2 + (Math.floor(Math.max(0, t2 - e2) / Sg) + 1) * Sg;
function wg(e2) {
  let t2 = /* @__PURE__ */ new Set(), n2 = [], r2 = [...e2].sort((e3, t3) => e3.level - t3.level);
  for (let i2 of e2.filter((e3) => e3.take < 2).sort((e3, t3) => e3.take - t3.take || e3.level - t3.level)) {
    if (t2.has(i2.aid)) continue;
    let e3 = r2.find((e4) => !t2.has(e4.aid) && e4.level - i2.level >= 4 && !(e4.mid && e4.mid === i2.mid));
    e3 && (t2.add(e3.aid), t2.add(i2.aid), n2.push([e3.aid, i2.aid]));
  }
  return n2;
}
var Tg = 18e5, Eg = 1500, Dg = 9e3, Og = lt(Gn).realm, kg = [{ id: `linhThuTinh`, qty: 10, price: 30, ref: 60, from: 0 }, { id: `thanHoaTinh`, qty: 10, price: 60, ref: 120, from: 0 }, { id: `thaiVanCam`, qty: 10, price: 100, ref: 200, from: 0 }, { id: `hongMongTinh`, qty: 1, price: 75, ref: 150, from: 0 }, { id: Jn, qty: 1, price: 350, ref: 500, from: Og }, { id: nr, qty: 1, price: 60, ref: 150, from: Og }], Ag = (e2) => e2 === `hopDauBaoTien` || e2.startsWith(`hopDauBaoTien_`), jg = (e2) => Math.max(1, Math.round(e2 * 0.05)), Mg = (e2) => Ag(e2.item.id) ? Dg : e2.price * (Wg.find((t2) => t2.id === e2.item.id)?.buy ?? 4), Ng = (e2) => Math.min(Mg(e2), e2.bid > 0 ? e2.bid + e2.step : e2.price), Pg = 6e4, Fg = (e2, t2, n2) => t2 >= Mg(e2) ? n2 : Math.max(e2.endsAt, n2 + Pg), Ig = (e2, t2) => t2 > 0 ? Math.floor(e2 / t2) : 0, Lg = 864e5, Rg = [1, 1], zg = [1, 1], Bg = 0.5, J = (e2) => lt(e2).realm, Vg = 0.3, Hg = 6, Ug = (e2, t2, n2, r2, i2) => t2.map((a2) => ({ id: a2, qty: n2, ref: r2(a2), w: i2 / t2.length, g: e2 })), Wg = [...Ug(`congPhap`, Re.map((e2) => Je(e2.id)), 1, () => 200, 16).map((e2) => ({ ...e2, buy: Hg, until: J(su[2]) + 1 })), { id: me, qty: 1, ref: 680, w: 3, g: `congPhap`, buy: Hg, from: e.findIndex((e2, t2) => bu(t2) >= pu) }, { id: Qe, qty: 10, ref: 150, w: 8, g: `congPhap` }, ...Ug(`pet`, ut.map((e2) => Dn(e2.id)), 1, (e2) => ut.find((t2) => Dn(t2.id) === e2).kind === `passive` ? 75 : 125, 4).map((e2) => ({ ...e2, start: Vg })), { id: `thuNoan`, qty: 1, ref: 60, w: 4, g: `pet` }, { id: `thuHonThach`, qty: 2, ref: 90, w: 10, g: `pet` }, { id: `thanThuAn`, qty: 2, ref: 120, w: 6, g: `pet`, from: J(36) }, { id: `boiLinhDan`, qty: 10, ref: 100, w: 0, g: `pet` }, ...Ug(`forge`, xe.map((e2) => Xt(e2.el, 3)), 1, () => 120, 4).map((e2) => ({ ...e2, start: Vg })), { id: `hoPhuThach`, qty: 10, ref: 100, w: 6, g: `forge`, start: Vg }, ...Ug(`forge`, Ie.map((e2) => Xt(e2.el, 3)), 1, () => 300, 3).map((e2) => ({ ...e2, from: J(50) })), { id: `honNguyenThach`, qty: 50, ref: 70, w: 13, g: `forge`, from: J(tr.minLevel) }, { id: nr, qty: 1, ref: 150, w: 0, g: `forge`, from: J(Gn) }, { id: `onKiemThach`, qty: 10, ref: 100, w: 8, g: `sword` }, { id: `theTuLuyen7`, qty: 1, ref: 150, w: 6, g: `sword`, start: Vg }, { id: s, qty: 5, ref: 150, w: 5, g: `tuLuyen`, from: J(18) }, { id: i, qty: 10, ref: 120, w: 5, g: `tuLuyen`, from: J(36) }, { id: hn, qty: 20, ref: 120, w: 0, g: `tuLuyen`, from: J(54) }].map((e2) => ({ ...e2, price: Math.max(1, Math.round(e2.ref * (e2.start ?? 0.5))) }));
function Gg(e2, t2) {
  let n2 = Wg.filter((t3) => t3.w > 0 && e2 >= (t3.from ?? 0) && e2 < (t3.until ?? 1 / 0));
  if (t2 !== `tranMon`) return n2;
  let r2 = e2 < J(tr.minLevel);
  return n2.filter((e3) => e3.g === `tuLuyen` || Kg.has(e3.id) || r2 && (e3.id === `hoPhuThach` || e3.id === `thuNoan`)).map((e3) => e3.id === `kinhVan` ? { ...e3, w: e3.w + 2 } : e3);
}
var Kg = /* @__PURE__ */ new Set([Qe, `thuHonThach`, `thanThuAn`, `honNguyenThach`, nr, `onKiemThach`, `theTuLuyen7`]);
function qg(e2, t2, n2 = /* @__PURE__ */ new Set(), r2) {
  let i2 = Gg(t2, r2), a2 = i2.some((e3) => !n2.has(e3.id)) ? i2.filter((e3) => !n2.has(e3.id)) : i2, o2 = a2.reduce((e3, t3) => e3 + t3.w, 0), s2 = e2() * o2;
  for (let e3 of a2) if (s2 -= e3.w, s2 < 0) return e3;
  return a2[a2.length - 1];
}
var Jg = 18e5, Yg = (e2, t2) => Math.round((Wg.find((t3) => t3.id === e2)?.ref ?? kg.find((t3) => t3.id === e2)?.ref ?? t2 / 0.5) * 1), Xg = `Tranh Đoạt Địa Mạch`, Zg = `Long Mạch Chi Chủ`, Qg = `Thủ Mạch Linh`, $g = [`Linh Tuyền`, `Linh Mạch`, `Tổ Long Mạch`], e_ = [`siegeCamp`, `siegeTown`, `siegeCity`], t_ = (e2, t2, n2, r2, i2) => ({ id: e2, name: t2, tier: n2, map: e_[n2], at: r2, tag: i2 }), Y = { thanhLong: t_(`thanhLong`, `Thanh Long Tuyền`, 0, [84, 26], `Thanh Long`), bachHo: t_(`bachHo`, `Bạch Hổ Tuyền`, 0, [16, 26], `Bạch Hổ`), chuTuoc: t_(`chuTuoc`, `Chu Tước Tuyền`, 0, [50, 88], `Chu Tước`), huyenVu: t_(`huyenVu`, `Huyền Vũ Tuyền`, 0, [50, 10], `Huyền Vũ`), thanhKhau: t_(`thanhKhau`, `Thanh Khâu Linh Mạch`, 1, [28, 58], `Thanh Khâu`), xichHa: t_(`xichHa`, `Xích Hà Linh Mạch`, 1, [72, 58], `Xích Hà`), toLong: t_(`toLong`, `Tổ Long Mạch`, 2, [50, 46], `Tổ Long`) }, n_ = [2, 4, 6], r_ = `21:00`, i_ = n_.map((e2) => Ce(e2, r_, 30)), a_ = (e2, t2 = i_) => ie(e2, t2), o_ = n_.length / 7, s_ = (e2) => jt() === void 0 || Kt(e2) >= 15, c_ = Object.keys(Y), l_ = (e2) => typeof e2 == `string` && Object.hasOwn(Y, e2), u_ = [...c_].sort((e2, t2) => Y[t2].tier - Y[e2].tier), d_ = (e2) => e_.includes(e2), f_ = (e2) => e2 <= 1, p_ = (e2) => e2.phase === `idle`, m_ = (e2, t2) => u_.find((n2) => e2[n2] === t2), h_ = (e2, t2) => c_.find((n2) => e2[n2]?.includes(t2));
function g_(e2, t2, n2, r2, i2, a2, o2 = []) {
  if (!f_(a2)) return `rank`;
  if (i2 < 3) return `guildLevel`;
  if (e2[r2] === n2) return `own`;
  let s2 = m_(e2, n2);
  if (s2 === `toLong`) {
    if (c_.some((t3) => t3 !== `toLong` && e2[t3] === n2)) return `ladder`;
  } else if (Y[r2].tier !== (s2 ? Y[s2].tier + 1 : 0) && !(r2 === `toLong` && s2 && __(e2))) return `ladder`;
  if (o2.includes(r2)) return `lost`;
  let c2 = t2[r2] ?? [];
  return !c2.includes(n2) && c2.length >= 3 ? `full` : null;
}
var __ = (e2) => e2.toLong !== void 0 && c_.some((t2) => Y[t2].tier === 1 && e2[t2] === e2.toLong);
function v_(e2, t2, n2) {
  let r2 = {};
  for (let i2 of c_) {
    let a2 = (e2[i2] ?? []).filter((e3) => e3 !== t2);
    i2 === n2 && a2.push(t2), a2.length && (r2[i2] = a2);
  }
  return r2;
}
var y_ = { thien: `siegeThien`, dia: `siegeDia`, nhan: `siegeNhan` }, b_ = { gate: { base: 600, per: 90, cap: 75 }, pillar: { base: 900, per: 60, cap: 75 }, tower: { base: 160, per: 12, cap: 75 }, flag: { base: 120, per: 0, cap: 0 } }, x_ = (e2, t2) => b_[e2].base + b_[e2].per * Math.min(t2, b_[e2].cap), S_ = { gate: 15e4, pillar: 12e4, tower: 45e3, flag: 3e4 }, C_ = 1e3, w_ = 0.6, T_ = 3.5, E_ = 1 / 40, D_ = 3e4, O_ = 18e4, k_ = 0.5, A_ = (e2) => ({ w: e2.w, h: e2.h, tiles: e2.tiles.slice() });
function j_(e2, t2, n2, r2) {
  for (let i2 = n2.y; i2 < n2.y + n2.h; i2++) for (let a2 = n2.x; a2 < n2.x + n2.w; a2++) e2.tiles[i2 * e2.w + a2] = r2 ? b.SOLID : t2.tiles[i2 * t2.w + a2];
}
var M_ = 6e4, N_ = { phaTranLoi: { id: `phaTranLoi`, name: `Phá Trận Lôi`, side: `atk`, perBattle: 3, cdMs: 2e4, r: 6 }, hoMachPhu: { id: `hoMachPhu`, name: `Hộ Mạch Phù`, side: `def`, perBattle: 3, cdMs: 2e4, r: 6 }, chienKy: { id: `chienKy`, name: `Chiến Kỳ`, side: `both`, rank: 2, perBattle: 2, cdMs: 6e4, r: 0 } }, P_ = Object.keys(N_), F_ = 0.05, I_ = 0.2, L_ = 9e4, R_ = 18e4;
function z_(e2) {
  let t2 = /* @__PURE__ */ new Map();
  for (let n3 of e2.pillars) n3.owner !== 0 && t2.set(n3.owner, (t2.get(n3.owner) ?? 0) + 1);
  let n2 = e2.pillars.find((e3) => e3.id === `thien`)?.owner, r2 = (r3) => [t2.get(r3), +(r3 === n2), +(r3 === e2.prev), e2.dmg[r3] ?? 0];
  return [...t2.keys()].sort((e3, t3) => {
    let n3 = r2(e3), i2 = r2(t3);
    for (let e4 = 0; e4 < n3.length; e4++) if (n3[e4] !== i2[e4]) return i2[e4] - n3[e4];
    return e3 - t3;
  });
}
function B_(e2, t2) {
  let n2 = {}, r2 = /* @__PURE__ */ new Map(), i2 = t2.toLong ? t2.toLong.prev : e2.toLong, a2 = (e3) => (r2.get(e3) ?? 0) < (e3 === n2.toLong && e3 === i2 ? 2 : 1);
  for (let i3 of u_) {
    let o2 = t2[i3], s2 = o2 ? z_(o2).find(a2) : e2[i3] !== void 0 && a2(e2[i3]) ? e2[i3] : void 0;
    s2 !== void 0 && (n2[i3] = s2, r2.set(s2, (r2.get(s2) ?? 0) + 1));
  }
  return n2;
}
function V_(e2, t2) {
  let n2 = {};
  for (let r2 of c_) {
    let i2 = e2[r2]?.prev, a2 = t2[r2];
    i2 && a2 !== void 0 && a2 !== i2 && (n2[i2] ??= []).push(r2);
  }
  return n2;
}
var H_ = [1, 1.2, 1.5], U_ = [[1, 1.5], [3, 1.35], [10, 1.2], [1 / 0, 1]], W_ = (e2) => U_.find(([t2]) => e2 >= 1 && e2 <= t2)?.[1] ?? 1, G_ = (e2) => e2 <= 3 ? 150 : e2 <= 10 ? 100 : 60, K_ = (e2, t2) => e2 ? [1500, 3e3, 5e3][t2] : 400, q_ = [1, 2, 4], J_ = [2, 1, 1];
function Y_(e2) {
  let t2 = [];
  e2.held !== void 0 && t2.push({ k: `held`, n: q_[e2.held] }), e2.eyes > 0 && t2.push({ k: `eyes`, n: e2.eyes }), e2.gates > 0 && t2.push({ k: `gates`, n: Math.min(2, e2.gates) });
  let n2 = J_[e2.rank - 1];
  return n2 && t2.push({ k: `rank`, n: n2 }), { n: Math.min(8, t2.reduce((e3, t3) => e3 + t3.n, 0)), parts: t2 };
}
var X_ = [0, 1, 3], Z_ = `19:10`, Q_ = [`10:00`, `14:00`, `17:00`, `22:00`], $_ = Q_.map((e2) => En(e2, 25)), ev = (e2, t2 = $_) => ie(e2, t2), tv = (e2, t2, n2) => rv[e2] && t2 === 1 && ev(n2).phase === `live` ? X.pkMode : void 0, nv = (e2, t2 = $_) => lf(e2, t2), rv = { huyetTrach: { id: `flHuyetTrach`, n: 3 }, coMo: { id: `flCoMo`, n: 2 }, cuuU: { id: `flCuuU`, n: 3 }, bangCung: { id: `flBangCung`, n: 3 }, loiKiep: { id: `flLoiKiep`, n: 3 }, phiThang: { id: `flPhiThang`, n: 3 }, honDon: { id: `flHonDon`, n: 3 }, coThanh: { id: `flCoThanh`, n: 3 }, kiepHoa: { id: `flKiepHoa`, n: 3 }, thienHa: { id: `flThienHa`, n: 3 }, nguyetTam: { id: `flNguyetTam`, n: 3 } }, X = { capKey: `fieldLeader`, token: `thuLinhLenh`, kills: 100, firstMult: 2, tokens: 3, chestsPerDay: 1, minMs: 3e5, minLevel: 12, gap: 14, clear: 12, pkMode: `guild` }, iv = `fieldLeaderChest`, av = X.tokens * (3 + X.firstMult - 1), ov = X.kills * (3 + X.firstMult - 1), sv = (e2, t2) => e2 - t2 > 8, cv = Object.entries(rv).map(([e2, t2]) => ({ map: e2, level: Gt[t2.id].level })).sort((e2, t2) => t2.level - e2.level), lv = (e2) => {
  let t2 = cv.find((t3) => t3.level <= e2), n2 = cv.at(-1);
  return t2 ? sv(e2, t2.level) ? void 0 : t2.map : e2 >= n2.level - 9 ? n2.map : void 0;
}, uv = (e2, t2) => Math.min(e2, Math.max(1, Math.ceil(t2 / 10))), dv = (e2) => e2 <= 0 ? 0.9 : e2 === 1 ? 1 : e2 <= 3 ? 0.9 : e2 <= 10 ? 0.8 : 0.7, fv = (e2, t2, n2) => e2 ? X.kills * (t2 ? X.firstMult : 1) : X.kills * n2, pv = (e2) => {
  let t2 = 2166136261;
  for (let n2 = 0; n2 < e2.length; n2++) t2 = Math.imul(t2 ^ e2.charCodeAt(n2), 16777619);
  return t2 >>> 0;
}, mv = (e2, t2, n2, r2) => (e2.x - t2) ** 2 + (e2.y - n2) ** 2 < r2 * r2;
function hv(e2, n2) {
  let r2 = vn[e2], i2 = rv[e2];
  if (!r2 || !i2) return [];
  let a2 = Xn(e2), o2 = t(pv(e2) ^ Math.floor(n2 / 6e4)), s2 = r2.spawns.filter((e3) => {
    let t2 = Gt[e3.monster];
    return t2 && !t2.boss && !t2.elite;
  }), c2 = r2.spawns.filter((e3) => Gt[e3.monster]?.boss).map((e3) => ({ x: e3.x + e3.w / 2, y: e3.y + e3.h / 2 })), l2 = [...r2.npcs, { x: r2.spawn[0], y: r2.spawn[1] }, ...r2.portals.map((e3) => ({ x: e3.x + e3.w / 2, y: e3.y + e3.h / 2 }))], u2 = [];
  for (let e3 = 0; e3 < 2e3 && u2.length < i2.n && s2.length; e3++) {
    let e4 = s2[Math.floor(o2() * s2.length)], t2 = e4.x + Math.floor(o2() * e4.w) + 0.5, n3 = e4.y + Math.floor(o2() * e4.h) + 0.5;
    xt(a2, t2, n3, 1) || c2.some((e5) => mv(e5, t2, n3, 20)) || l2.some((e5) => mv(e5, t2, n3, X.clear)) || u2.some(([e5, r3]) => mv({ x: e5, y: r3 }, t2, n3, X.gap)) || u2.push([t2, n3]);
  }
  return u2;
}
var Z = { 1: { tier: 1, cart: `tieuXaThanhMoc`, name: `Thanh Mộc`, guildLevel: 2, minEscort: 3, feeHours: 0, hp: 1200, hpPer: 120, chest: { kills: 220, tokens: 6, contrib: 40 }, bao: { tokens: 1, kills: 20 }, guildExp: 500, lots: 0 }, 2: { tier: 2, cart: `tieuXaBichNgoc`, name: `Bích Ngọc`, guildLevel: 4, minEscort: 6, feeHours: 1, hp: 1800, hpPer: 180, chest: { kills: 300, tokens: 9, contrib: 60 }, bao: { tokens: 3, kills: 40 }, guildExp: 1e3, lots: 0 }, 3: { tier: 3, cart: `tieuXaKimLan`, name: `Kim Lân`, guildLevel: 6, minEscort: 10, feeHours: 2, hp: 2400, hpPer: 240, chest: { kills: 380, tokens: 12, contrib: 80 }, bao: { tokens: 8, kills: 60 }, guildExp: 2e3, lots: 1 } }, gv = [Z[1], Z[2], Z[3]], _v = (e2) => e2 === 1 || e2 === 2 || e2 === 3, Q = { minLevel: 12, openFrom: 1170, openTo: 1200, rallyMs: 3e5, speed: 0.5, travelMs: 48e4, stations: 3, stopMs: 3e4, lateMs: 12e5, latePenalty: 0.5, runMs: 15e5, escortR: 8, creditR: 10, zoneR: 12, credit: 0.5, joinMs: 864e5, openerMult: 1.5, floor: 0.5, marks: [0.8, 0.6, 0.4], baoPerMark: 3, baoPerDay: 3, baoPerNet: 3, baoTtlMs: 6e4, killContrib: 5, killRepeatMs: 3e5, crowdCap: 30, maxDps: 4, lotHp: 0.6 }, vv = `tieuKyLenh`, yv = (e2) => `bao|${e2}`, bv = (e2) => {
  if (!e2.startsWith(`bao|`)) return null;
  let t2 = Number(e2.slice(4));
  return _v(t2) ? { tier: t2 } : null;
}, xv = `tongVanBao`, Sv = Z[2].chest.kills + Q.baoPerDay * Z[2].bao.kills, Cv = Z[2].chest.tokens + Q.baoPerDay * Z[2].bao.tokens, wv = Object.keys(rv), Tv = (e2) => Gt[rv[e2]?.id ?? ``]?.level ?? 0, Ev = (e2, t2) => e2 - Tv(t2) > 8, $ = { lair: 12, camp: 7, rectPad: 2, npc: 4.5, portal: 5, spawn: 10 }, Dv = [[42, 72], [28, 80], [16, 90]], Ov = 10;
function kv(e2, t2) {
  let n2 = vn[e2], r2 = A_(Xn(e2)), i2 = (e3, t3, n3) => {
    for (let i3 = Math.floor(t3 - n3); i3 <= t3 + n3; i3++) for (let a3 = Math.floor(e3 - n3); a3 <= e3 + n3; a3++) a3 >= 0 && i3 >= 0 && a3 < r2.w && i3 < r2.h && (a3 + 0.5 - e3) ** 2 + (i3 + 0.5 - t3) ** 2 <= n3 * n3 && (r2.tiles[i3 * r2.w + a3] = b.SOLID);
  }, a2 = (e3, t3, n3, i3) => {
    for (let a3 = Math.max(0, Math.floor(t3)); a3 < Math.min(r2.h, Math.ceil(i3)); a3++) for (let t4 = Math.max(0, Math.floor(e3)); t4 < Math.min(r2.w, Math.ceil(n3)); t4++) r2.tiles[a3 * r2.w + t4] = b.SOLID;
  };
  for (let e3 of n2.spawns) Gt[e3.monster]?.boss ? i2(e3.x + e3.w / 2, e3.y + e3.h / 2, $.lair) : t2 === `rect` ? a2(e3.x - $.rectPad, e3.y - $.rectPad, e3.x + e3.w + $.rectPad, e3.y + e3.h + $.rectPad) : t2 === `mid` && i2(e3.x + e3.w / 2, e3.y + e3.h / 2, $.camp);
  for (let e3 of n2.npcs) i2(e3.x, e3.y, $.npc);
  for (let e3 of n2.portals) i2(e3.x + e3.w / 2, e3.y + e3.h / 2, $.portal);
  return r2;
}
function Av(e2, t2, n2) {
  let r2 = e2.length ? Math.hypot(e2[0][0] - t2, e2[0][1] - n2) : 1 / 0;
  for (let i2 = 1; i2 < e2.length; i2++) {
    let [a2, o2] = e2[i2 - 1], [s2, c2] = e2[i2], l2 = s2 - a2, u2 = c2 - o2, d2 = Math.max(0, Math.min(1, ((t2 - a2) * l2 + (n2 - o2) * u2) / (l2 * l2 + u2 * u2 || 1)));
    r2 = Math.min(r2, Math.hypot(a2 + d2 * l2 - t2, o2 + d2 * u2 - n2));
  }
  return r2;
}
var jv = (e2, t2) => {
  let n2 = 0, [r2, i2] = e2;
  for (let [e3, a2] of t2) n2 += Math.hypot(e3 - r2, a2 - i2), r2 = e3, i2 = a2;
  return n2;
};
function Mv(e2, t2, n2, r2 = Nv) {
  let i2 = vn[e2];
  if (!i2) return null;
  let a2 = kv(e2, n2), [o2, s2] = i2.spawn, c2 = [], l2 = r2 < Nv, u2 = l2 ? 1 : 2;
  for (let n3 = t2; n3 < a2.h - t2; n3 += u2) for (let r3 = t2; r3 < a2.w - t2; r3 += u2) !xt(a2, r3 + 0.5, n3 + 0.5) && !xt(a2, r3 + 0.5, n3 + 0.5, 1.2) && ny(e2, { x: r3 + 0.5, y: n3 + 0.5 }, l2 ? `cartTight` : `cart`) && c2.push([r3 + 0.5, n3 + 0.5]);
  let d2 = c2.filter(([e3, t3]) => Math.hypot(e3 - o2, t3 - s2) >= $.spawn).sort((e3, t3) => Math.hypot(e3[0] - o2, e3[1] - s2) - Math.hypot(t3[0] - o2, t3[1] - s2))[0];
  if (!d2) return null;
  let f2 = [d2], p2 = [d2], ee2 = [];
  for (let t3 = 0; t3 < Q.stations + 1; t3++) {
    let n3 = f2[f2.length - 1], r3 = t3 === Q.stations && !l2, i3 = (e3) => !r3 || Av(p2, e3[0], e3[1]) >= Ov, o3 = c2.map((e3) => ({ c: e3, d: Math.hypot(e3[0] - n3[0], e3[1] - n3[1]), far: Math.min(...f2.map((t4) => Math.hypot(e3[0] - t4[0], e3[1] - t4[1]))) })), s3 = (n4) => t3 === Q.stations || !!ty(e2, n4[0], n4[1], l2 ? ey : $v), u3 = Dv.flatMap(([e3, t4]) => o3.filter((n4) => n4.d >= e3 && n4.d <= t4 && n4.far >= 12 && i3(n4.c) && s3(n4.c)).sort((e4, t5) => t5.far - e4.far).slice(0, 30)), d3 = false;
    for (let { c: e3, d: t4 } of u3) {
      let r4 = Wt(a2, n3[0], n3[1], e3[0], e3[1], 2e4);
      if (!r4?.length) continue;
      let i4 = kt(a2, n3[0], n3[1], r4);
      if (!(jv(n3, i4) > t4 * 1.6)) {
        p2.push(...i4), f2.push(e3), ee2.push(p2.length - 1), d3 = true;
        break;
      }
    }
    if (!d3) return null;
  }
  let m2 = [0];
  for (let e3 = 1; e3 < p2.length; e3++) m2.push(m2[e3 - 1] + Math.hypot(p2[e3][0] - p2[e3 - 1][0], p2[e3][1] - p2[e3 - 1][1]));
  let te2 = m2[m2.length - 1];
  return te2 < r2 * Q.speed * (Q.travelMs / 1e3) ? null : { map: e2, pts: p2, cum: m2, stations: ee2.slice(0, Q.stations).map((e3) => m2[e3]), len: te2, ...l2 ? { tight: l2 } : {} };
}
var Nv = 0.8, Pv = /* @__PURE__ */ new Map(), Fv = [[9, `rect`], [6, `rect`], [9, `mid`], [6, `mid`], [9, `none`], [6, `none`], [3, `none`], [9, `none`, 0.65]], Iv = { huyetTrach: 2, coMo: 7, cuuU: 2, bangCung: 2, loiKiep: 1, phiThang: 2, honDon: 2, coThanh: 2, kiepHoa: 4, thienHa: 0, nguyetTam: 3 }, Lv = (e2, t2) => {
  let n2 = Fv[t2];
  return n2 ? Mv(e2, n2[0], n2[1], n2[2]) : null;
};
function Rv(e2) {
  if (!Pv.has(e2)) {
    let t2 = null;
    if (wv.includes(e2)) {
      let n2 = Iv[e2];
      t2 = n2 === void 0 ? null : Lv(e2, n2);
      for (let n3 = 0; !t2 && n3 < Fv.length; n3++) t2 = Lv(e2, n3);
    }
    Pv.set(e2, t2);
  }
  return Pv.get(e2);
}
var zv = { halfW: 2.4, h: 3.75, cartHalfW: 1.55, cartH: 2.15, plateHalfW: 1.8, plateH: 1.8, stationGap: 8 }, Bv = (e2, t2, n2) => Av(e2.pts, t2, n2), Vv = (e2, t2) => Math.abs(t2.x - e2.x) < zv.halfW && t2.y < e2.y + 0.05 && t2.y > e2.y - zv.h, Hv = (e2, t2, n2) => {
  let r2 = [];
  for (let i2 = Math.max(0, t2); i2 <= n2; i2 += 0.25) r2.push(iy(e2, i2));
  return r2;
}, Uv = /* @__PURE__ */ new Map();
function Wv(e2) {
  let t2 = Uv.get(e2.map);
  if (t2) return t2;
  let n2 = Xn(e2.map), r2 = vn[e2.map], i2 = (e3, t3) => !xt(n2, e3, t3), a2 = zv, o2 = (e3, t3) => t3.flatMap((t4) => Array.from({ length: e3 }, (n3, r3) => {
    let i3 = -Math.PI / 2 + (r3 % 2 ? 1 : -1) * Math.ceil(r3 / 2) * (2 * Math.PI / e3);
    return { dx: Math.cos(i3) * t4, dy: Math.sin(i3) * t4 };
  })), s2 = iy(e2, e2.len), c2 = Hv(e2, e2.len - 6, e2.len), l2 = Hv(e2, 0, e2.len), u2 = e2.stations.map((t3) => iy(e2, t3)), d2 = iy(e2, e2.len - 2), f2 = Math.hypot(s2.x - d2.x, s2.y - d2.y) || 1, p2 = (s2.x - d2.x) / f2, ee2 = (s2.y - d2.y) / f2, m2 = (e3) => i2(e3.x, e3.y) && i2(e3.x - a2.halfW * 0.6, e3.y) && i2(e3.x + a2.halfW * 0.6, e3.y), te2 = (e3) => Math.abs(e3.x - s2.x) < a2.halfW + a2.cartHalfW && e3.y > s2.y - 0.5 && e3.y - a2.h < s2.y, ne2 = (t3, n3) => (n3 ? m2(t3) && ny(e2.map, t3, `dinh`) : m2(t3)) && !te2(t3) && !c2.some((e3) => Vv(t3, e3)) && u2.every((e3) => Math.hypot(e3.x - t3.x, e3.y - t3.y) >= a2.stationGap), re2 = (e3) => {
    let t3 = Math.hypot(e3.x - s2.x, e3.y - s2.y) || 1;
    return Math.max(0, -((e3.x - s2.x) * p2 + (e3.y - s2.y) * ee2) / t3);
  }, ie2 = (e3) => {
    let t3 = 0, i3 = (i4, a3, o3, s3, c3) => {
      for (let r3 = Math.floor(e3.y + a3); r3 < e3.y + s3; r3++) for (let a4 = Math.floor(e3.x + i4); a4 < e3.x + o3; a4++) (c3 && xt(n2, a4 + 0.5, r3 + 0.5) || Yv(n2, a4, r3)) && t3++;
      t3 += r2.features.filter((t4) => t4.k === `prop` && !t4.flat && t4.x < e3.x + o3 && t4.x + t4.w > e3.x + i4 && t4.y < e3.y + s3 && t4.y + t4.h > e3.y + a3).length;
    };
    return i3(-a2.halfW - 0.6, -1.8, -a2.halfW, 0.5, true), i3(a2.halfW, -1.8, a2.halfW + 0.6, 0.5, true), i3(-a2.halfW, -3.6, a2.halfW, -1.8, false), i3(-1, -6, 1, -3.6, false), t3;
  }, ae2 = (e3) => {
    let t3 = Math.min(s2.x + a2.plateHalfW, e3.x + a2.halfW) - Math.max(s2.x - a2.plateHalfW, e3.x - a2.halfW), n3 = Math.min(s2.y - a2.cartH, e3.y) - Math.max(s2.y - a2.cartH - a2.plateH, e3.y - a2.h);
    return t3 > 0 && n3 > 0 ? t3 * n3 : 0;
  }, h2 = (e3) => l2.filter((t3) => Vv(e3, t3)).length * 100 + Math.hypot(e3.x - s2.x, e3.y - s2.y) + re2(e3) * 4 + ie2(e3) * 1.5 + ae2(e3) * 0.6, oe2 = o2(16, [2.8, 3.2, 3.6, 4.2, 5, 6, 7]).map((e3) => ({ x: s2.x + e3.dx, y: s2.y + e3.dy })), se2 = (e3) => oe2.filter((t3) => ne2(t3, e3)).sort((e4, t3) => h2(e4) - h2(t3))[0], ce2 = se2(true) ?? se2(false) ?? { x: s2.x, y: s2.y - 3.2 }, le2 = [];
  for (let t3 of e2.stations) {
    let n3 = iy(e2, t3), r3 = Zv(n3.x, n3.y), a3 = (t4) => i2(t4.x, t4.y) && !Qv(t4, n3, e2.tight ? ey : $v) && !Vv(ce2, t4) && Math.hypot(t4.x - ce2.x, t4.y - ce2.y) >= 2 && le2.every((e3) => Math.hypot(e3.x - t4.x, e3.y - t4.y) >= 1.6), o3 = (t4) => ny(e2.map, t4, `post`), s3 = (t4) => t4.map((t5) => ({ c: t5, n: ry(e2.map, t5, `post`) })).sort((e3, t5) => e3.n - t5.n)[0]?.c;
    le2.push(r3.find((t4) => a3(t4) && o3(t4) && Bv(e2, t4.x, t4.y) >= 1.2) ?? r3.find((e3) => a3(e3) && o3(e3)) ?? s3(r3.filter((t4) => a3(t4) && Bv(e2, t4.x, t4.y) >= 1.2)) ?? s3(r3.filter(a3)) ?? { x: n3.x - 2.6, y: n3.y - 1 });
  }
  let ue2 = { posts: le2, dinh: ce2 };
  return Uv.set(e2.map, ue2), ue2;
}
var Gv = { dinh: [[-2.2, -1.8, 1.5, 0.5], [-2.4, 0.5, 2.4, 2]], post: [[-0.5, -0.5, 0.5, 0.5], [-2.4, -2.3, 1.4, 0, `tall`], [-2.6, -0.5, 1.6, 4.5, `tall`]], cart: [[-1.55, -2.15, 1.55, 0.5], [-2.75, -0.5, 2.75, 3.5, `tall`]], cartTight: [[-1.3, -1.6, 1.3, 0.5], [-2, -0.5, 2, 3.5, `tall`]] }, Kv = /* @__PURE__ */ new Set([b.TREE, b.PINE, b.DEADTREE, b.ROCK]), qv = (e2, t2, n2) => t2 >= 0 && n2 >= 0 && t2 < e2.w && n2 < e2.h && (e2.tiles[n2 * e2.w + t2] === b.WALL || e2.tiles[n2 * e2.w + t2] === b.TOMBWALL), Jv = (e2, t2, n2) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([r2, i2]) => qv(e2, t2 + r2, n2 + i2)).map(([e3, r2]) => [t2 + e3, n2 + r2]), Yv = (e2, t2, n2) => {
  if (t2 < 0 || n2 < 0 || t2 >= e2.w || n2 >= e2.h) return false;
  if (Kv.has(e2.tiles[n2 * e2.w + t2])) return true;
  if (!qv(e2, t2, n2) || t2 === 0 || n2 === 0 || t2 === e2.w - 1 || n2 === e2.h - 1) return false;
  let r2 = Jv(e2, t2, n2);
  return r2.length === 0 || r2.length === 1 && Jv(e2, ...r2[0]).length === 1;
}, Xv = (() => {
  let e2 = [];
  for (let t2 of [2, 2.4, 2.8, 3.4, 4.2, 5, 6]) for (let n2 = 0; n2 < 16; n2++) {
    let r2 = n2 / 16 * Math.PI * 2, i2 = Math.cos(r2) * t2, a2 = Math.sin(r2) * t2;
    e2.push({ dx: i2, dy: a2, k: t2 + (i2 < 0 ? a2 <= 0 ? 0 : 0.6 : a2 > 0 ? 1.2 : 2) });
  }
  return e2.sort((e3, t2) => e3.k - t2.k);
})(), Zv = (e2, t2) => Xv.map((n2) => ({ x: e2 + n2.dx, y: t2 + n2.dy })), Qv = (e2, t2, n2 = $v) => {
  let r2 = zv, i2 = (t3, n3, r3, i3) => e2.x - 1.45 < n3 && e2.x + 0.45 > t3 && e2.y - 2.14 < i3 && e2.y + 0.05 > r3;
  return i2(t2.x - r2.cartHalfW - n2, t2.x + r2.cartHalfW + n2, t2.y - r2.cartH, t2.y + 0.05 + n2) || i2(t2.x - r2.plateHalfW - n2, t2.x + r2.plateHalfW + n2, t2.y - r2.cartH - r2.plateH, t2.y - r2.cartH);
}, $v = 0.5, ey = 0.3;
function ty(e2, t2, n2, r2) {
  let i2 = Xn(e2);
  return Zv(t2, n2).find((a2) => !xt(i2, a2.x, a2.y) && !Qv(a2, { x: t2, y: n2 }, r2) && ny(e2, a2, `post`));
}
function ny(e2, t2, n2) {
  return ry(e2, t2, n2, 1) === 0;
}
function ry(e2, t2, n2, r2 = 1 / 0) {
  let i2 = Xn(e2), a2 = vn[e2], o2 = 0;
  for (let [e3, s2, c2, l2, u2] of Gv[n2]) {
    let n3 = t2.x + e3, d2 = t2.y + s2, f2 = t2.x + c2, p2 = t2.y + l2;
    for (let e4 = Math.floor(d2); e4 < p2; e4++) for (let t3 = Math.floor(n3); t3 < f2; t3++) if (!(t3 + 0.5 < n3 || t3 + 0.5 > f2 || e4 + 0.5 < d2 || e4 + 0.5 > p2) && (u2 ? Yv(i2, t3, e4) : xt(i2, t3 + 0.5, e4 + 0.5)) && ++o2 >= r2) return o2;
    for (let e4 of a2.features) if ((e4.k === `prop` && !e4.flat || e4.k === `house`) && e4.x < f2 && e4.x + e4.w > n3 && e4.y < p2 && e4.y + e4.h > d2 && ++o2 >= r2) return o2;
  }
  return o2;
}
function iy(e2, t2) {
  let n2 = Math.min(e2.len, Math.max(0, t2)), r2 = 1;
  for (; r2 < e2.cum.length - 1 && e2.cum[r2] < n2; ) r2++;
  let [i2, a2] = e2.pts[r2 - 1], [o2, s2] = e2.pts[r2], c2 = e2.cum[r2] - e2.cum[r2 - 1] || 1, l2 = (n2 - e2.cum[r2 - 1]) / c2;
  return { x: i2 + (o2 - i2) * l2, y: a2 + (s2 - a2) * l2, dx: o2 - i2 };
}
var ay = (e2) => Math.min(Q.speed, e2.len / (Q.travelMs / 1e3)), oy = (e2) => e2.len / ay(e2) * 1e3 + Q.stations * Q.stopMs, sy = [{ act: { $: `contest`, id: `thanTuong` }, slots: q.thanTuong.slots }, { act: { $: `contest`, id: `daoHoa` }, slots: ug }, { act: { $: `siege`, id: `name` }, slots: i_ }];
function cy(e2) {
  for (let t2 of sy) for (let n2 of t2.slots) {
    let r2 = We(e2, n2);
    if (r2.startsAt < e2 + Q.runMs && e2 < r2.endsAt) return { act: t2.act, startsAt: r2.startsAt, freeAt: r2.endsAt };
  }
  return null;
}
var ly = (e2) => Math.floor((e2 + ke()) % 864e5 / 6e4), uy = (e2) => {
  let t2 = ly(e2);
  return t2 >= Q.openFrom && t2 < Q.openTo;
}, dy = (e2, t2) => Math.round(Ut(t2)) * Z[e2].feeHours;
function fy(e2) {
  return e2.guild ? e2.rank > 1 ? `rank` : !wv.includes(e2.map) || !Rv(e2.map) ? `map` : e2.guildLevel < Z[e2.tier].guildLevel ? `guildLevel` : uy(e2.at) ? e2.done ? `done` : cy(e2.at) ? `clash` : e2.busy ? `busy` : e2.lt < dy(e2.tier, e2.level) ? `lt` : null : `hours` : `noGuild`;
}
var py = (e2, t2) => t2 === `broken` ? 0 : Math.max(0, Math.min(1, e2)) * (t2 === `late` ? Q.latePenalty : 1);
function my(e2, t2, n2) {
  let r2 = Z[e2].chest, i2 = n2 ? Q.openerMult : 1, a2 = Q.floor + (1 - Q.floor) * t2;
  return { kills: Math.round(r2.kills * a2 * i2), tokens: Math.floor(r2.tokens * t2 * i2), contrib: Math.round(r2.contrib * a2 * i2) };
}
var hy = (e2, t2) => Math.round(Z[e2].guildExp * t2), gy = (e2, t2, n2) => Q.marks.filter((r2) => e2 > r2 && t2 <= r2 && !n2.includes(r2));
export { D_ as $, Ff as $a, sl as $c, co as $d, Vr as $f, dm as $i, Tc as $l, Oh as $n, Uu as $o, hm as $r, Eu as $s, Dg as $t, zs as $u, Lv as A, B as Aa, ou as Ac, Lo as Ad, M as Af, Pp as Ai, ol as Al, Jh as An, Qd as Ao, lr as Ap, ah as Ar, vd as As, g_ as At, hc as Au, Q_ as B, Mf as Ba, Vc as Bc, ao as Bd, Qi as Bf, Ip as Bi, qs as Bl, qg as Bn, Ad as Bo, rr as Bp, Sp as Br, lu as Bs, x_ as Bt, sc as Bu, uy as C, pp as Ca, Il as Cc, Jo as Cd, Ga as Cf, cm as Ci, Dl as Cl, Sg as Cn, Dd as Co, xr as Cp, nm as Cr, td as Cs, u_ as Ct, kc as Cu, Qv as D, Jf as Da, Zl as Dc, Es as Dd, xa as Df, Op as Di, xl as Dl, _g as Dn, kd as Do, fr as Dp, vp as Dr, xd as Ds, A_ as Dt, ic as Du, fy as E, qf as Ea, eu as Ec, Uo as Ed, Ca as Ef, kp as Ei, dl as El, gg as En, Ld as Eo, sr as Ep, th as Er, Sd as Es, f_ as Et, Cc as Eu, X as F, df as Fa, jl as Fc, fc as Fd, va as Ff, Lp as Fi, Js as Fl, Rg as Fn, Vd as Fo, gr as Fp, Um as Fr, gu as Fs, j_ as Ft, Ac as Fu, fv as G, of as Ga, Yc as Gc, ho as Gd, Gr as Gf, Ch as Gi, lc as Gl, kh as Gn, Hd as Go, Em as Gr, zu as Gs, h_ as Gt, _s as Gu, ev as H, Pf as Ha, Xc as Hc, no as Hd, pa as Hf, Yp as Hi, Dc as Hl, Ig as Hn, nf as Ho, gp as Hr, hu as Hs, Y_ as Ht, wc as Hu, rv as I, ff as Ia, kl as Ic, mo as Id, fa as If, ih as Ii, Xs as Il, Bh as In, Gd as Io, hr as Ip, _m as Ir, vu as Is, B_ as It, xc as Iu, dv as J, mf as Ja, wl as Jc, yo as Jd, Qr as Jf, bm as Ji, ec as Jl, sg as Jn, Qu as Jo, vh as Jr, Du as Js, Qg as Jt, vs as Ju, nv as K, pf as Ka, Tl as Kc, po as Kd, Ur as Kf, jm as Ki, vc as Kl, ag as Kn, Ju as Ko, xh as Kr, bu as Ks, __ as Kt, gs as Ku, iv as L, Of as La, vl as Lc, lo as Ld, ni as Lf, rh as Li, Ys as Ll, Mg as Ln, Ud as Lo, cr as Lp, Tp as Lr, yu as Ls, a_ as Lt, Vs as Lu, ny as M, sh as Ma, Ul as Mc, ws as Md, Wi as Mf, ap as Mi, cl as Ml, Uh as Mn, Id as Mo, dr as Mp, $m as Mr, Nu as Ms, d_ as Mt, Ps as Mu, Ev as N, ch as Na, Rl as Nc, Fs as Nd, Ki as Nf, op as Ni, ll as Nl, Kh as Nn, Nd as No, pr as Np, qm as Nr, pu as Ns, l_ as Nt, Is as Nu, Wv as O, Xf as Oa, Xl as Oc, us as Od, Ta as Of, Ep as Oi, Zc as Ol, xg as On, Jd as Oo, Sr as Op, qp as Or, bd as Os, v_ as Ot, _c as Ou, oy as P, oh as Pa, Al as Pc, pc as Pd, oi as Pf, Vp as Pi, Ks as Pl, zg as Pn, jd as Po, ur as Pp, Gm as Pr, _u as Ps, z_ as Pt, Vo as Pu, O_ as Q, Cf as Qa, Mc as Qc, To as Qd, Br as Qf, em as Qi, oc as Ql, qh as Qn, ld as Qo, fm as Qr, Tu as Qs, Y as Qt, as as Qu, ov as R, Af as Ra, yl as Rc, ro as Rd, si as Rf, Bp as Ri, Zs as Rl, Fg as Rn, Zd as Ro, _r as Rp, Cp as Rr, uu as Rs, G_ as Rt, nc as Ru, py as S, Gf as Sa, Pl as Sc, cs as Sd, Da as Sf, ip as Si, qc as Sl, mg as Sn, Xd as So, br as Sp, uh as Sr, ad as Ss, H_ as St, Qo as Su, gy as T, up as Ta, au as Tc, ko as Td, Sa as Tf, _h as Ti, Bc as Tl, vg as Tn, Rd as To, ar as Tp, Ym as Tr, qu as Ts, E_ as Tt, dc as Tu, uv as U, Rf as Ua, hl as Uc, go as Ud, ba as Uf, pm as Ui, Oc as Ul, jg as Un, Md as Uo, dh as Ur, cu as Us, W_ as Ut, No as Uu, $_ as V, Nf as Va, Gc as Vc, io as Vd, _a as Vf, Xp as Vi, bc as Vl, Gg as Vn, Fd as Vo, ir as Vp, Fp as Vr, mu as Vs, V_ as Vt, cc as Vu, lv as W, Tf as Wa, jc as Wc, to as Wd, Wr as Wf, om as Wi, Sc as Wl, Yg as Wn, Pd as Wo, Tm as Wr, du as Ws, s_ as Wt, Ts as Wu, hv as X, sf as Xa, fl as Xc, vo as Xd, Kr as Xf, wh as Xi, tc as Xl, cg as Xn, rd as Xo, Qm as Xr, Iu as Xs, Xg as Xt, ns as Xu, sv as Y, hf as Ya, ul as Yc, _o as Yd, Zr as Yf, Sh as Yi, $s as Yl, Fh as Yn, Vu as Yo, ph as Yr, Fu as Ys, e_ as Yt, ys as Yu, k_ as Z, wf as Za, pl as Zc, Co as Zd, zr as Zf, rp as Zi, rc as Zl, ng as Zn, id as Zo, sm as Zr, Lu as Zs, $g as Zt, Fo as Zu, my as _, vm as _a, ql as _c, As as _d, Ma as _f, jp as _i, Fc as _l, Ah as _n, Kd as _o, Rr as _p, Hh as _r, Ed as _s, U_ as _t, Do as _u, zv as a, Zf as aa, ku as ac, Ms as ad, Eo as af, Dm as ai, Sl as al, Bg as an, Vf as ao, Hr as ap, Rh as ar, Zu as as, F_ as at, Yo as au, dy as b, Wf as ba, $l as bc, Ko as bd, Ha as bf, am as bi, Jc as bl, hg as bn, Wd as bo, vr as bp, mp as br, wd as bs, T_ as bt, $o as bu, Fv as c, Kp as ca, Mu as cc, Cs as cd, eo as cf, Im as ci, $c as cl, Yh as cn, Df as co, Ar as cp, Ih as cr, sd as cs, q_ as ct, ts as cu, gv as d, Up as da, Nl as dc, ds as dd, Na as df, Fm as di, Wc as dl, Qh as dn, _f as do, Dr as dp, dg as dr, od as ds, Z_ as dt, Ho as du, yp as ea, xu as ec, bs as ed, so as ef, V as ei, nl as el, Eg as en, If as eo, Yr as ep, Vh as er, cd as es, y_ as et, Ec as eu, vv as f, gh as fa, Vl as fc, Ls as fd, Ea as ff, Bm as fi, Uc as fl, Th as fn, lf as fo, Fr as fp, wg as fr, yd as fs, S_ as ft, Ro as fu, iy as g, Vm as ga, Ll as gc, Os as gd, Pa as gf, Mp as gi, gl, Xh as gn, af as go, Er as gp, bg as gr, Td as gs, J_ as gt, Wo as gu, bv as h, cp as ha, nu as hc, ks as hd, Oa as hf, Ap as hi, _l as hl, Zh as hn, rf as ho, jr as hp, yg as hr, Gu as hs, o_ as ht, qo as hu, Cv as i, bp as ia, Au as ic, ls as id, uo as if, Om as ii, bl as il, Pg as in, Hf as io, ti as ip, Nh as ir, dd as is, I_ as it, Ao as iu, ay as j, lh as ja, Wl as jc, Rs as jd, N as jf, sp as ji, al as jl, Gh as jn, $d as jo, Cr as jp, Jm as jr, _d as js, m_ as jt, Qs as ju, Rv as k, zp as ka, Ql as kc, Bo as kd, wa as kf, Dp as ki, El as kl, Wh as kn, Yd as ko, wr as kp, hh as kr, Hu as ks, p_ as kt, mc as ku, Iv as l, Hp as la, Ml as lc, os as ld, Qa as lf, Mm as li, Rc as ll, q as ln, bf as lo, Or as lp, zh as lr, Xu as ls, r_ as lt, Po as lu, _v as m, gm as ma, Kl as mc, Ws as md, ka as mf, Pm as mi, Lc as ml, tg as mn, kf as mo, Nr as mp, Ag as mr, hd as ms, C_ as mt, Ds as mu, xv as n, wm as na, Ru as nc, fs as nd, So as nf, yh as ni, rl as nl, Tg as nn, Bf as no, Jr as np, Mh as nr, fd as ns, N_ as nt, Mo as nu, Gv as o, tp as oa, ju as oc, js as od, xo as of, Lm as oi, el as ol, Lg as on, cf as oo, Mr as op, Eh as or, ed as os, X_ as ot, Xo as ou, yv as p, eh as pa, iu as pc, Hs as pd, Ka as pf, zm as pi, Qc as pl, eg as pn, gf as po, Pr as pp, Cg as pr, gd as ps, R_ as pt, Us as pu, tv as q, Ef as qa, Cl as qc, fo as qd, ei as qf, ym as qi, yc as ql, og as qn, $u as qo, mm as qr, Cu as qs, Zg as qt, Oo as qu, Sv as r, xm as ra, Pu as rc, ps as rd, bo as rf, Jp as ri, ml as rl, Wg as rn, zf as ro, $r as rp, Lh as rr, ud as rs, P_ as rt, jo as ru, wv as s, Gp as sa, Su as sc, rs as sd, Ya as sf, Am as si, tl as sl, Jg as sn, Sf as so, kr as sp, jh as sr, Wu as ss, n_ as st, es as su, Q as t, _p as ta, wu as tc, hs as td, wo as tf, bh as ti, il as tl, kg as tn, Lf as to, Xr as tp, ig as tr, nd as ts, w_ as tt, ac as tu, Z as u, Wp as ua, Hl as uc, ms as ud, $a as uf, Nm as ui, Hc as ul, $h as un, uf as uo, Tr as up, rg as ur, Yu as us, b_ as ut, is as uu, cy as v, Qf as va, Gl as vc, xs as vd, Wa as vf, np as vi, zc as vl, fg as vn, qd as vo, Ir as vp, Ph as vr, Cd as vs, M_ as vt, Io as vu, Tv as w, dp as wa, Jl as wc, Ss as wd, Fa as wf, nh as wi, Ol as wl, pg as wn, Od as wo, or as wp, Uf as wr, Ku as ws, c_ as wt, uc as wu, hy as x, fh as xa, Fl as xc, Go as xd, qa as xf, mh as xi, Kc as xl, ug as xn, Bd as xo, yr as xp, lm as xr, pd as xs, i_ as xt, Zo as xu, Vv as y, Kf as ya, Yl as yc, Ns as yd, Ua as yf, Hm as yi, Ic as yl, lg as yn, zd as yo, Lr as yp, hp as yr, Bu as ys, L_ as yt, zo as yu, av as z, jf as za, Nc as zc, oo as zd, ma as zf, Rp as zi, Gs as zl, Ng as zn, tf as zo, mr as zp, wp as zr, su as zs, K_ as zt, gc as zu };
