// Thiên Kiếp Lục — src/game/data/companion.v2.js
import { fn as e, xt as t } from "./nguyenThan.js";
import { Gf as n, Jf as r, Kf as i, Tn as a, Uf as o, ap as s, bp as c, fp as ee, gp as l, lp as te, mp as u, sp as d, yp as ne } from "./maps.js";
import { $o as re, Fa as ie, Us as ae, Wo as oe, Xo as f, Yo as se, ns as p, ws as ce, xs as le } from "./tinhVuc.js";
var m = 0.9, h = 5e3, ue = 1500, g = (e2) => Math.min(4, Math.floor((Math.max(1, e2) - 1) / 10)), de = () => ({ lv: 1, skin: `thanhPhong`, owned: [] }), fe = (e2) => 0.35 + 6e-3 * (Math.min(50, e2.lv) - 1) + y(e2).speed, pe = (e2) => {
  if (e2 <= 50) return Math.max(0, e2);
  let t2 = e2 - 50, n2 = Math.floor(t2 / 10), r2 = m;
  return 50 + 10 * r2 * (1 - r2 ** n2) / 0.09999999999999998 + t2 % 10 * r2 ** (n2 + 1);
}, me = { maxHpPct: 6e-4, dmgPct: 3e-4 }, he = (e2) => {
  if (!e2) return {};
  let i2 = pe(e2.lv), a2 = Object.fromEntries(Object.entries(me).map(([e3, t2]) => [e3, t2 * i2]));
  return t([a2, ...e2.owned.map((e3) => n[e3]?.mods ?? {}), ...r(e2.owned).map((e3) => o[e3])]);
}, ge = (e2) => {
  let t2 = e2 % 10 == 0 ? 2 : 1;
  return { kiemTinh: t2 * (2 + Math.floor(e2 / 3)), linhThach: t2 * Math.round((400 * e2 + 17 * e2 ** 2.75) / 100) * 100 };
}, _e = (e2, t2, r2 = false) => {
  let i2 = n[t2];
  return !!i2 && (i2.src === `tier` ? g(e2.lv) >= i2.tier : i2.src === `lord` ? r2 : e2.owned.includes(t2));
}, ve = (e2, t2 = false) => _e(e2, e2.skin, t2) ? e2.skin : ye(e2.lv), ye = (e2) => i.find((t2) => t2.src === `tier` && t2.tier === g(e2)).id, be = `kiemTinh`, xe = { minLevel: 15, normal: 0.015, elite: [1, 2], boss: [3, 6] }, _ = [[{ kind: `speed`, v: 0.05 }, { kind: `calm`, v: 1500 }, { kind: `regen`, v: 0.5 }], [{ kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.05 }, { kind: `regen`, v: 0.5 }], [{ kind: `calm`, v: 1500 }, { kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.06 }], [{ kind: `regen`, v: 1 }, { kind: `speed`, v: 0.06 }, { kind: `tp`, v: 0.2 }], [{ kind: `speed`, v: 0.08 }, { kind: `calm`, v: 1e3 }, { kind: `regen`, v: 1 }]], v = 1e3;
function y(e2) {
  let t2 = { speed: 0, calm: 0, regen: 0, tp: 0 };
  if (!e2?.kq) return t2;
  let n2 = g(e2.lv);
  return e2.kq.forEach((e3, r2) => {
    let i2 = r2 <= n2 ? _[r2]?.[e3] : void 0;
    i2 && (t2[i2.kind] += i2.v);
  }), t2.tp = Math.min(0.6, t2.tp), t2;
}
var Se = (e2) => Math.max(v, h - y(e2).calm), Ce = (e2, t2) => Math.round(e2 * (1 - y(t2).tp)), b = String.raw`\p{Script=Latin}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー가-힣\p{Script=Thai}\p{N}_`, x = RegExp(`^[${b}]+(?: [${b}]+)*$`, `u`), we = /(?:^| )\p{M}|\p{M}{3}|[⺀-⿿]/u, Te = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]/u, S = (e2) => [...e2].reduce((e3, t2) => e3 + (Te.test(t2) ? 2 : +!/\p{M}/u.test(t2)), 0), C = (e2) => e2.normalize(`NFC`).trim(), w = (e2, t2 = 12, n2 = 2) => {
  let r2 = C(e2), i2 = r2.replace(/ำ/g, ``);
  return [...r2].length >= n2 && S(r2) <= t2 && x.test(r2) && !we.test(r2) && i2 === i2.normalize(`NFKC`);
}, T = [`linhHoan`, `thuGiap`, `loiTrao`, `linhDang`], E = { thuong: se.thuong, thuongPham: [0, 0, 25, 40, 28, 7] }, D = 25, O = { linhHoan: { k: `force`, v: 0.12 }, thuGiap: { k: `maxHpPct`, v: 0.02 }, loiTrao: { k: `pow`, v: 0.12 }, linhDang: { k: `spd`, v: 0.1 } }, k = { maxHpPct: 5e-3, dmgPct: 45e-4, crit: 4e-3, critDmg: 0.01, defPct: 8e-3, resPct: 8e-3, pvpDmgPct: 0.012, pvpTakenPct: -0.012, petPow: 0.03, petSpd: 0.02 }, A = Object.keys(k), j = (e2) => Math.max(1, Math.min(5, e2)), M = (e2, t2) => k[e2.k] * (f[t2] ?? 0) * (e2.r / 100), Ee = { thuong: { phien: 10, tinh: 5, than: 0 }, thuongPham: { phien: 10, tinh: 5, than: 2 } }, De = (e2) => 2 * le(e2), Oe = 40, ke = 200, Ae = oe, N = [0, 6, 18, 60, 160, 1 / 0], je = re, Me = (e2, t2) => e2.q >= 5 ? `max` : t2 === e2.uid ? `pending` : null;
function Ne(e2, t2, n2, r2, i2) {
  let a2 = ce(r2, t2, 5, E), { fp: o2, tp: s2 } = n2;
  return t2 === `thuong` ? (o2 + 1 >= D && (a2 = Math.max(a2, 4)), o2 = a2 >= 4 ? 0 : o2 + 1) : (s2 + 1 >= 30 && (a2 = 5), s2 = a2 >= 5 ? 0 : s2 + 1), { inst: { uid: i2, slot: e2, q: a2, lines: p(A, [], j(a2), r2) }, fp: o2, tp: s2 };
}
function Pe(e2, t2, n2) {
  let r2 = (e2.f ?? 0) + t2, i2 = 0;
  for (; e2.q < 5 && r2 >= N[e2.q]; ) r2 -= N[e2.q], e2.q++, i2++, e2.lines = p(A, e2.lines, j(e2.q), n2);
  return e2.q >= 5 && (r2 = 0), r2 > 0 ? e2.f = r2 : delete e2.f, i2;
}
function Fe(e2, t2, n2) {
  if (!e2 || !t2) return `none`;
  if (e2.pend) return `pending`;
  let r2 = t2.lines.length;
  return new Set(n2).size !== n2.length || n2.some((e3) => !Number.isInteger(e3) || e3 < 0 || e3 >= r2) || n2.length >= r2 ? `lock` : null;
}
var P = (e2) => e2 ? T.map((t2) => e2.list.find((n2) => n2.uid === e2.on[t2])).filter((e3) => !!e3) : [];
function F(e2) {
  let t2 = { force: 0, pow: 0, spd: 0 };
  for (let n2 of P(e2.thuCu)) {
    let e3 = O[n2.slot], r2 = f[n2.q] ?? 0;
    e3.k !== `maxHpPct` && (t2[e3.k] += e3.v * r2);
    for (let e4 of n2.lines) e4.k === `petPow` ? t2.pow += M(e4, n2.q) : e4.k === `petSpd` && (t2.spd += M(e4, n2.q));
  }
  return t2;
}
function I(e2) {
  let n2 = O[e2.slot];
  return t([n2.k === `maxHpPct` ? { maxHpPct: n2.v * (f[e2.q] ?? 0) } : {}, ...e2.lines.filter((e3) => e3.k !== `petPow` && e3.k !== `petSpd`).map((t2) => ({ [t2.k]: M(t2, e2.q) }))]);
}
var L = (e2) => e2.pets?.out ? t(P(e2.thuCu).map(I)) : {}, Ie = (e2) => e2.r >= 95;
function Le(e2, t2) {
  let n2 = e2 === 1 ? 0 : e2 >= 2 && e2 <= 3 ? 1 : e2 >= 4 && e2 <= 10 ? 2 : 3, r2 = [{ id: c, qty: [4, 3, 2, 2][n2] }, { id: s, qty: [3, 2, 1, 1][n2] }];
  return t2() < (n2 <= 1 ? 0.1 : 0.05) && r2.push({ id: ne, qty: 1 }), r2;
}
var R = [80, 100, 150, 200, 250, 300, 400, 500, 650, 800], Re = (e2) => 10 + Math.min(10, Math.max(0, e2.pets?.extra ?? 0)), ze = (e2) => R[Math.max(0, e2.pets?.extra ?? 0)], Be = 2e3, Ve = [0, 1, 0.4, 0.2, 0.04], z = [0, 1, 5, 10, 50], He = (e2) => (e2.aptTry ?? 0) + 1 >= (z[e2.apt] ?? 1), Ue = 0.5, B = (e2) => Math.max(10, Math.round(a(e2) * 0.3)), V = 0.12, H = (e2) => 1 + V * Math.min(5, e2.star ?? 0), We = `thuLinhChau`, U = [2, 4, 6, 9, 12], Ge = (e2) => U[Math.min(e2, U.length - 1)];
function Ke(e2) {
  let t2 = e2.normalize(`NFC`).replace(/\s+/g, ` `).trim();
  return t2 ? t2.length <= 24 && w(t2, 12, 1) ? t2 : null : ``;
}
var qe = 0.2, Je = (e2) => 1 + +(e2.apt >= 3) + +(e2.apt >= 5) + +((e2.star ?? 0) >= 5), Ye = [0, 1, 1.25, 1.5], W = (e2, t2) => Math.max(1, Math.min(3, e2.skillLv?.[t2] ?? 1)), Xe = (e2) => e2, G = { lietDiemMult: 1.5, hanBangMs: 3e3, hapHuyetPct: 0.3, phaGiapMs: 4e3, doanSinhMs: 5e3, hoChuHp: 0.4, hoChuShield: 0.12, hoChuCdMs: 3e4 };
function Ze(e2, t2 = 1) {
  let n2 = Ye[Math.max(1, Math.min(3, t2))];
  return { mods: ot(u[e2]?.mods ?? {}, n2), chance: Math.min(1, (u[e2]?.chance ?? 0) * n2), healPct: G.hapHuyetPct * n2, shieldPct: G.hoChuShield * n2 };
}
var Qe = [{ n: 2, mods: { maxHpPct: 0.01 } }, { n: 4, mods: { dmgPct: 0.01 } }, { n: 7, mods: { dmgPct: 0.01, defPct: 0.02, resPct: 0.02 } }, { n: 11, mods: { resPct: 3e-3 } }, { n: 15, mods: { dmgPct: 3e-3 } }], $e = [{ n: 2, mods: { maxHpPct: 2e-3 } }, { n: 4, mods: { dmgPct: 2e-3 } }], et = 3e4, tt = 0.5, nt = /* @__PURE__ */ new Set([`cuuVanLy`, `lietNhat`]), K = { star: 5, lv: 60, apt: 4, eggs: 5, pearls: 30 }, q = 1.08, rt = (e2) => e2.evo ? [`done`] : [...(e2.star ?? 0) < K.star ? [`star`] : [], ...e2.lv < K.lv ? [`lv`] : [], ...e2.apt < K.apt ? [`apt`] : []], J = (e2) => d[e2.sp]?.innate.v[+!!e2.evo] ?? 0, it = 0.75, at = (e2) => it * (0.4 + 0.15 * e2.apt) * (e2.lv / 10) * H(e2) * (e2.evo ? q : 1), Y = (e2) => {
  let t2 = d[e2.sp];
  if (!t2) return {};
  let n2 = at(e2);
  return Object.fromEntries(Object.entries(t2.mods).map(([e3, t3]) => [e3, t3 * n2]));
}, ot = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2])), st = (e2) => t([...(e2.skills ?? []).map((t2) => u[t2]?.kind === `passive` ? Ze(t2, W(e2, t2)).mods : {}), d[e2.sp]?.innate.id === `thachThe` ? { dmgTakenPct: -J(e2) } : {}]), ct = (e2, t2) => !!e2.skills?.includes(t2);
function lt(e2, t2, n2) {
  return t2.lock ? `lock` : n2 === `donor` && (t2.uid === e2?.out || e2?.guard?.includes(t2.uid)) ? `busy` : null;
}
var X = (e2) => e2.pets?.out ? e2.pets.list.find((t2) => t2.uid === e2.pets.out) : void 0;
function ut(e2, t2) {
  if (!e2 || e2.guard?.includes(t2)) return null;
  if (t2 === e2.out) return `out`;
  let n2 = (e2.guard ?? []).filter((t3) => e2.list.some((e3) => e3.uid === t3));
  if (n2.length >= 2) return `full`;
  let r2 = e2.list.find((e3) => e3.uid === t2)?.sp;
  return [e2.out, ...n2].some((t3) => t3 && e2.list.find((e3) => e3.uid === t3)?.sp === r2) ? `sameSp` : null;
}
var dt = (e2) => {
  let t2 = X(e2), n2 = new Set(t2 ? [t2.sp] : []), r2 = [];
  for (let i2 of (e2.pets?.guard ?? []).slice(0, 2)) {
    let a2 = e2.pets.list.find((e3) => e3.uid === i2);
    a2 && a2.uid !== t2?.uid && !n2.has(a2.sp) && (n2.add(a2.sp), r2.push(a2));
  }
  return r2;
}, ft = (e2) => {
  let n2 = X(e2);
  if (!n2) return {};
  let r2 = 1 + F(e2).force, i2 = Y(n2);
  return t([Object.fromEntries(Object.entries(i2).map(([e3, t2]) => [e3, t2 * r2])), st(n2)]);
}, pt = (e2) => {
  let n2 = t(dt(e2).map(Y));
  return Object.fromEntries(Object.entries(n2).map(([e3, t2]) => [e3, t2 * qe]));
}, mt = (e2) => [.../* @__PURE__ */ new Set([...e2.pets?.book ?? [], ...(e2.pets?.list ?? []).map((e3) => e3.sp)])].filter((e3) => d[e3]), ht = (e2) => {
  let n2 = mt(e2).length;
  return t(Qe.filter((e3) => n2 >= e3.n).map((e3) => e3.mods));
}, gt = (e2) => {
  let t2 = {};
  for (let n2 of new Set((e2.pets?.list ?? []).map((e3) => e3.sp))) {
    let e3 = d[n2]?.chung;
    e3 && (t2[e3] = (t2[e3] ?? 0) + 1);
  }
  return t2;
}, _t = (e2) => t(Object.values(gt(e2)).flatMap((e3) => $e.filter((t2) => e3 >= t2.n).map((e4) => e4.mods))), vt = (e2) => {
  let t2 = X(e2);
  return t2 && d[t2.sp]?.innate.id === `thonBao` ? J(t2) : 0;
}, yt = (e2) => Object.values(l).flatMap((t2) => t2.ride && e2.pets?.skins?.includes(t2.id) ? [t2.ride] : []), bt = (e2, t2) => {
  let n2 = l[e2]?.stages, r2 = n2 && t2 !== void 0 ? n2.findIndex((e3) => t2 < e3) : -1;
  return r2 < 0 ? `` : `-s${r2 + 1}`;
}, xt = (e2, t2) => e2.look && l[e2.look] ? `skin-${e2.look}${bt(e2.look, t2)}` : e2.evo ? `${e2.sp}-evo` : e2.sp, St = (e2 = ``) => {
  let t2 = e2.split(`:`)[3] ?? ``;
  return t2.startsWith(`skin-`) ? t2.slice(5).replace(/-s\d+$/, ``) : ``;
}, Ct = (e2, t2) => e2 && l[St(t2)]?.ride || ``, wt = (e2) => (e2.evo ? d[e2.sp]?.evoName : d[e2.sp]?.name) ?? e2.sp, Z = { same: 0.25, sinh: 0.1, skill: 0.1 }, Tt = (t2, n2) => {
  let r2 = d[t2.sp]?.element;
  if (!r2 || !n2?.elements?.length) return null;
  let i2 = e(n2);
  return r2 === i2 ? `same` : ie[r2] === i2 ? `sinh` : null;
}, Et = (t2, n2) => n2?.elements?.length ? (t2.skills ?? []).filter((t3) => u[t3]?.element === e(n2)).slice(0, 2) : [], Dt = (e2, t2) => {
  let n2 = Tt(e2, t2);
  return 1 + (n2 ? Z[n2] : 0) + Z.skill * Et(e2, t2).length;
}, Ot = (e2, t2) => !d[t2.sp]?.tier || e2.sp === t2.sp;
function kt(e2, t2) {
  let n2 = Ot(e2, t2) ? Math.max(t2.star ?? 0, (e2.star ?? 0) - 1) : t2.star ?? 0, r2 = Math.max(t2.lv, e2.lv), i2 = Je({ ...t2, star: n2 }), a2 = [], o2 = {};
  for (let [n3, r3] of [...(e2.skills ?? []).map((t3) => [e2, t3]), ...(t2.skills ?? []).map((e3) => [t2, e3])]) {
    if (!u[r3]) continue;
    let e3 = W(n3, r3);
    a2.includes(r3) || a2.push(r3), e3 > (o2[r3] ?? 1) && (o2[r3] = e3);
  }
  let s2 = a2.slice(0, i2), c2 = a2.slice(i2);
  for (let e3 of Object.keys(o2)) s2.includes(e3) || delete o2[e3];
  return { lv: r2, star: n2, skills: s2, skillLv: o2, lost: c2 };
}
var Q = (e2) => Math.round(e2.lv * (4 + 2 * e2.apt) * H(e2) * (e2.evo ? q : 1) + 60 * (e2.skills ?? []).filter((e3) => u[e3]).reduce((t2, n2) => t2 + W(e2, n2), 0)), At = (e2) => (e2.pets?.list ?? []).reduce((e3, t2) => !e3 || Q(t2) > Q(e3) ? t2 : e3, void 0), jt = (e2) => ({ ...e2, uid: `` }), Mt = (e2) => Math.max(0, ...(e2.pets?.list ?? []).map(Q)), Nt = (e2, t2) => (0.1 + 0.04 * e2.apt) * (0.6 + 0.4 * Math.min(1, e2.lv / Math.max(1, t2))) * H(e2), Pt = (e2, t2, n2) => Nt(e2, t2) * Dt(e2, n2.root) * (1 + F(n2).pow);
function Ft(e2, t2, n2) {
  if (t2 <= 0) return 0;
  let r2 = 0;
  for (e2.exp += t2; e2.lv < n2 && e2.exp >= B(e2.lv); ) e2.exp -= B(e2.lv), e2.lv++, r2++;
  return e2.lv >= n2 && (e2.exp = Math.min(e2.exp, B(e2.lv))), e2.exp = Math.floor(e2.exp), r2;
}
var It = (e2, t2, n2) => {
  let r2 = e2.reduce((e3, n3) => e3 + t2(n3), 0), i2 = n2() * r2;
  for (let n3 of e2) if (i2 -= t2(n3), i2 < 0) return n3;
  return e2[e2.length - 1];
};
function Lt(e2, t2, n2) {
  let r2 = n2 && d[n2] ? n2 : It(ee, (e3) => e3.weight, t2).id;
  return { uid: e2, sp: r2, apt: d[r2].tier === `than` ? 4 : It([1, 2, 3, 4, 5], (e3) => te[e3 - 1], t2), lv: 1, exp: 0, star: 0, skills: [] };
}
var Rt = (e2) => 1 + Math.floor(e2.lv / 10), zt = [1, 1, 2, 3, 5], Bt = (e2) => zt[Math.min(5, Math.max(1, e2.apt)) - 1], Vt = 9e5, Ht = 1600, Ut = 0.35, Wt = [`tinhLien`, `bangTam`, `biNgan`], Gt = 0.04, Kt = 3e3, qt = { partner: `Đạo lữ`, friend: `Bạn bè`, guild: `Đồng môn`, peer: `Đạo hữu` }, Jt = (e2, t2) => e2.allyDay?.day === t2 ? e2.allyDay : { day: t2, used: 0, partner: false, lent: 0 }, Yt = { elite: 3, boss: 10, act: 10 }, Xt = [`vault`, `tower`, `tide`, `war`, `hoangLang`, `tienMinh`, `thanTuong`, `daoHoa`, `siege`, `gboss`], Zt = [100, 300, 520, 1e3, 2e3], Qt = (e2) => Zt.filter((t2) => e2 >= t2).length, $t = 4e-3, en = 0.5, tn = 6e5, $ = [0, 100, 300, 700, 1500, 3e3, 6e3, 1e4, 16e3, 25e3], nn = (e2) => $.filter((t2) => e2 >= t2).length, rn = (e2) => $.find((t2) => t2 > e2) ?? null, an = { dmgPct: 5e-3, maxHpPct: 5e-3 }, on = { maxHpPct: 3e-3, dmgPct: 15e-4 }, sn = [0, 1, 1.6, 2.5], cn = (e2) => e2, ln = (e2) => {
  if (!e2 || !e2.with) return {};
  let t2 = (sn[e2.tier] ?? 0) * Math.min(10, e2.lv);
  return Object.fromEntries(Object.entries(on).map(([e3, n2]) => [e3, n2 * t2]));
}, un = `nguyetLao`, dn = [null, { fee: 2e4, item: null, pool: 1e4, guests: 20, rose: false }, { fee: 131400, item: null, pool: 66e3, guests: 30, rose: false }, { fee: 0, item: `thinhLeBao`, pool: 4e4, guests: 60, rose: true }], fn = (e2) => e2 === 1 || e2 === 2 || e2 === 3, pn = 3e5, mn = 18e5, hn = 0.1, gn = [{ id: `tamY`, love: 1, icon: `portal` }, { id: `dongSinh`, love: 3, icon: `linked-rings` }, { id: `songKiem`, love: 5, icon: `crossed-swords` }], _n = (e2) => gn.find((t2) => t2.id === e2).love, vn = { hp: 0.3, ms: 2e3, cdMs: 6e5 }, yn = { range: 15, ms: 15e3, cdMs: 3e5 }, bn = (e2, t2) => e2.partnerDay?.day === t2 ? e2.partnerDay : { day: t2, gift: false, kills: 0, done: false }, xn = { kills: 30, love: 30, stones: 2 }, Sn = [{ days: 7, items: [{ id: `duyenThach`, qty: 3 }], linhThach: 2e4 }, { days: 30, items: [{ id: `duyenThach`, qty: 8 }], linhThach: 5e4 }, { days: 100, items: [{ id: `duyenThach`, qty: 15 }, { id: `cuuCuuHong`, qty: 1 }], linhThach: 1e5 }, { days: 365, items: [{ id: `duyenThach`, qty: 30 }, { id: `cuuCuuHong`, qty: 3 }], linhThach: 3e5 }], Cn = 5e4, wn = 2592e6, Tn = 2592e5, En = (e2) => t([ft(e2), pt(e2), ht(e2), _t(e2), L(e2), ln(e2.ring), he(e2.sword), ae(e2)]);
export { At as $, St as $t, Ue as A, S as An, Y as At, U as B, y as Bn, Q as Bt, z as C, F as Cn, ut as Ct, $e as D, P as Dn, Ot as Dt, Qe as E, Le as En, kt as Et, Z as F, v as Fn, Bt as Ft, on as G, he as Gn, bt as Gt, et as H, de as Hn, W as Ht, G as I, h as In, Et as It, en as J, _e as Jn, wt as Jt, sn as K, fe as Kn, ze as Kt, Ye as L, m as Ln, Tt as Lt, qe as M, be as Mn, X as Mt, We as N, xe as Nn, Nt, K as O, x as On, J as Ot, zt as P, _ as Pn, Rt as Pt, Jt as Q, Pt as Qt, R, ue as Rn, Dt as Rt, tn as S, L as Sn, pt as St, Be as T, De as Tn, ct as Tt, tt as U, Se as Un, st as Ut, nt as V, Ce as Vn, Xe as Vt, Tn as W, pe as Wn, Ze as Wt, un as X, ye as Xn, Ge as Xt, pn as Y, g as Yn, lt as Yt, dn as Z, ge as Zn, H as Zt, Zt as _, Ne as _n, rt as _t, qt as a, D as an, Qt as at, xn as b, M as bn, Ft as bt, gn as c, O as cn, rn as ct, vn as d, T as dn, Ct as dt, jt as en, Mt as et, an as f, N as fn, ht as ft, Yt as g, Me as gn, _t as gt, Xt as h, Pe as hn, gt as ht, Gt as i, Ee as in, Lt as it, it as j, C as jn, ft as jt, q as k, w as kn, xt as kt, Cn as l, E as ln, bn as lt, hn as m, Oe as mn, Re as mt, Wt as n, cn as nn, En as nt, Vt as o, A as on, fn as ot, mn as p, ke as pn, mt as pt, yn as q, ve as qn, Je as qt, Kt as r, Ae as rn, _n as rt, Ut as s, k as sn, nn as st, Ht as t, ln as tn, Ke as tt, wn as u, je as un, He as ut, $t as v, I as vn, B as vt, Ve as w, Fe as wn, dt as wt, Sn as x, j as xn, vt as xt, $ as y, Ie as yn, at as yt, V as z, me as zn, yt as zt };
