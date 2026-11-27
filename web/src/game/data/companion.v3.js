// Thiên Kiếp Lục — src/game/data/companion.v3.js
import { kt as __currentPetAppearance } from "./companion.v6.js";
import { fn as e, xt as t } from "./nguyenThan.js";
import { If as n, Nf as r, Pf as i, Yf as a, Zf as o, cp as s, ep as c, ip as ee, jf as te, np as l, qf as ne, sp as re, vn as ie } from "./maps.v2.js";
import { Ec as u, Ia as ae, Mc as d, Tc as oe, Zc as se, bc as ce, el as le, kc as ue, yl as de } from "../core/preloadHelper.js";
var fe = 0.9, pe = 5e3, me = 1500, f = (e2) => Math.min(4, Math.floor((Math.max(1, e2) - 1) / 10)), he = () => ({ lv: 1, skin: `thanhPhong`, owned: [] }), ge = (e2) => 0.35 + 6e-3 * (Math.min(50, e2.lv) - 1) + g(e2).speed, _e = (e2) => {
  if (e2 <= 50) return Math.max(0, e2);
  let t2 = e2 - 50, n2 = Math.floor(t2 / 10), r2 = fe;
  return 50 + 10 * r2 * (1 - r2 ** n2) / 0.09999999999999998 + t2 % 10 * r2 ** (n2 + 1);
}, ve = { maxHpPct: 6e-4, dmgPct: 3e-4 }, ye = (e2) => {
  if (!e2) return {};
  let i2 = _e(e2.lv), a2 = Object.fromEntries(Object.entries(ve).map(([e3, t2]) => [e3, t2 * i2]));
  return t([a2, ...e2.owned.map((e3) => r[e3]?.mods ?? {}), ...n(e2.owned).map((e3) => te[e3])]);
}, be = (e2) => {
  let t2 = e2 % 10 == 0 ? 2 : 1;
  return { kiemTinh: t2 * (2 + Math.floor(e2 / 3)), linhThach: t2 * Math.round((400 * e2 + 17 * e2 ** 2.75) / 100) * 100 };
}, xe = (e2, t2, n2 = false) => {
  let i2 = r[t2];
  return !!i2 && (i2.src === `tier` ? f(e2.lv) >= i2.tier : i2.src === `lord` ? n2 : e2.owned.includes(t2));
}, Se = (e2, t2 = false) => xe(e2, e2.skin, t2) ? e2.skin : p(e2.lv), p = (e2) => i.find((t2) => t2.src === `tier` && t2.tier === f(e2)).id, Ce = `kiemTinh`, we = { minLevel: 15, normal: 0.015, elite: [1, 2], boss: [3, 6] }, m = [[{ kind: `speed`, v: 0.05 }, { kind: `calm`, v: 1500 }, { kind: `regen`, v: 0.5 }], [{ kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.05 }, { kind: `regen`, v: 0.5 }], [{ kind: `calm`, v: 1500 }, { kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.06 }], [{ kind: `regen`, v: 1 }, { kind: `speed`, v: 0.06 }, { kind: `tp`, v: 0.2 }], [{ kind: `speed`, v: 0.08 }, { kind: `calm`, v: 1e3 }, { kind: `regen`, v: 1 }]], h = 1e3;
function g(e2) {
  let t2 = { speed: 0, calm: 0, regen: 0, tp: 0 };
  if (!e2?.kq) return t2;
  let n2 = f(e2.lv);
  return e2.kq.forEach((e3, r2) => {
    let i2 = r2 <= n2 ? m[r2]?.[e3] : void 0;
    i2 && (t2[i2.kind] += i2.v);
  }), t2.tp = Math.min(0.6, t2.tp), t2;
}
var Te = (e2) => Math.max(h, pe - g(e2).calm), Ee = (e2, t2) => Math.round(e2 * (1 - g(t2).tp)), _ = String.raw`\p{Script=Latin}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー가-힣\p{Script=Thai}\p{N}_`, v = RegExp(`^[${_}]+(?: [${_}]+)*$`, `u`), De = /(?:^| )\p{M}|\p{M}{3}|[⺀-⿿]/u, Oe = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]/u, y = (e2) => [...e2].reduce((e3, t2) => e3 + (Oe.test(t2) ? 2 : +!/\p{M}/u.test(t2)), 0), b = (e2) => e2.normalize(`NFC`).trim(), x = (e2, t2 = 12, n2 = 2) => {
  let r2 = b(e2), i2 = r2.replace(/ำ/g, ``);
  return [...r2].length >= n2 && y(r2) <= t2 && v.test(r2) && !De.test(r2) && i2 === i2.normalize(`NFKC`);
}, S = [`linhHoan`, `thuGiap`, `loiTrao`, `linhDang`], C = { thuong: oe.thuong, thuongPham: [0, 0, 25, 40, 28, 7] }, w = 25, T = { linhHoan: { k: `force`, v: 0.12 }, thuGiap: { k: `maxHpPct`, v: 0.02 }, loiTrao: { k: `pow`, v: 0.12 }, linhDang: { k: `spd`, v: 0.1 } }, E = { maxHpPct: 5e-3, dmgPct: 45e-4, crit: 4e-3, critDmg: 0.01, defPct: 8e-3, resPct: 8e-3, pvpDmgPct: 0.012, pvpTakenPct: -0.012, petPow: 0.03, petSpd: 0.02 }, D = Object.keys(E), O = (e2) => Math.max(1, Math.min(5, e2)), k = (e2, t2) => E[e2.k] * (u[t2] ?? 0) * (e2.r / 100), ke = { thuong: { phien: 10, tinh: 5, than: 0 }, thuongPham: { phien: 10, tinh: 5, than: 2 } }, Ae = (e2) => 2 * se(e2), je = 40, Me = 200, Ne = ce, A = [0, 6, 18, 60, 160, 1 / 0], Pe = ue, Fe = (e2, t2) => e2.q >= 5 ? `max` : t2 === e2.uid ? `pending` : null;
function Ie(e2, t2, n2, r2, i2) {
  let a2 = le(r2, t2, 5, C), { fp: o2, tp: s2 } = n2;
  return t2 === `thuong` ? (o2 + 1 >= w && (a2 = Math.max(a2, 4)), o2 = a2 >= 4 ? 0 : o2 + 1) : (s2 + 1 >= 30 && (a2 = 5), s2 = a2 >= 5 ? 0 : s2 + 1), { inst: { uid: i2, slot: e2, q: a2, lines: d(D, [], O(a2), r2) }, fp: o2, tp: s2 };
}
function Le(e2, t2, n2) {
  let r2 = (e2.f ?? 0) + t2, i2 = 0;
  for (; e2.q < 5 && r2 >= A[e2.q]; ) r2 -= A[e2.q], e2.q++, i2++, e2.lines = d(D, e2.lines, O(e2.q), n2);
  return e2.q >= 5 && (r2 = 0), r2 > 0 ? e2.f = r2 : delete e2.f, i2;
}
function Re(e2, t2, n2) {
  if (!e2 || !t2) return `none`;
  if (e2.pend) return `pending`;
  let r2 = t2.lines.length;
  return new Set(n2).size !== n2.length || n2.some((e3) => !Number.isInteger(e3) || e3 < 0 || e3 >= r2) || n2.length >= r2 ? `lock` : null;
}
var j = (e2) => e2 ? S.map((t2) => e2.list.find((n2) => n2.uid === e2.on[t2])).filter((e3) => !!e3) : [];
function M(e2) {
  let t2 = { force: 0, pow: 0, spd: 0 };
  for (let n2 of j(e2.thuCu)) {
    let e3 = T[n2.slot], r2 = u[n2.q] ?? 0;
    e3.k !== `maxHpPct` && (t2[e3.k] += e3.v * r2);
    for (let e4 of n2.lines) e4.k === `petPow` ? t2.pow += k(e4, n2.q) : e4.k === `petSpd` && (t2.spd += k(e4, n2.q));
  }
  return t2;
}
function N(e2) {
  let n2 = T[e2.slot];
  return t([n2.k === `maxHpPct` ? { maxHpPct: n2.v * (u[e2.q] ?? 0) } : {}, ...e2.lines.filter((e3) => e3.k !== `petPow` && e3.k !== `petSpd`).map((t2) => ({ [t2.k]: k(t2, e2.q) }))]);
}
var P = (e2) => e2.pets?.out ? t(j(e2.thuCu).map(N)) : {}, ze = (e2) => e2.r >= 95;
function Be(e2, t2) {
  let n2 = e2 === 1 ? 0 : e2 >= 2 && e2 <= 3 ? 1 : e2 >= 4 && e2 <= 10 ? 2 : 3, r2 = [{ id: s, qty: [4, 3, 2, 2][n2] }, { id: ne, qty: [3, 2, 1, 1][n2] }];
  return t2() < (n2 <= 1 ? 0.1 : 0.05) && r2.push({ id: re, qty: 1 }), r2;
}
var F = [80, 100, 150, 200, 250, 300, 400, 500, 650, 800], Ve = (e2) => 10 + Math.min(10, Math.max(0, e2.pets?.extra ?? 0)), He = (e2) => F[Math.max(0, e2.pets?.extra ?? 0)], Ue = 2e3, We = [0, 1, 0.4, 0.2, 0.04], I = [0, 1, 5, 10, 50], Ge = (e2) => (e2.aptTry ?? 0) + 1 >= (I[e2.apt] ?? 1), Ke = 0.5, L = (e2) => Math.max(10, Math.round(ie(e2) * 0.3)), R = 0.12, z = (e2) => 1 + R * Math.min(5, e2.star ?? 0), qe = `thuLinhChau`, B = [2, 4, 6, 9, 12], Je = (e2) => B[Math.min(e2, B.length - 1)];
function Ye(e2) {
  let t2 = e2.normalize(`NFC`).replace(/\s+/g, ` `).trim();
  return t2 ? t2.length <= 24 && x(t2, 12, 1) ? t2 : null : ``;
}
var V = 0.2, H = (e2) => 1 + +(e2.apt >= 3) + +(e2.apt >= 5) + +((e2.star ?? 0) >= 5), Xe = [0, 1, 1.25, 1.5], U = (e2, t2) => Math.max(1, Math.min(3, e2.skillLv?.[t2] ?? 1)), Ze = (e2) => e2, W = { lietDiemMult: 1.5, hanBangMs: 3e3, hapHuyetPct: 0.3, phaGiapMs: 4e3, doanSinhMs: 5e3, hoChuHp: 0.4, hoChuShield: 0.12, hoChuCdMs: 3e4 };
function Qe(e2, t2 = 1) {
  let n2 = Xe[Math.max(1, Math.min(3, t2))];
  return { mods: st(l[e2]?.mods ?? {}, n2), chance: Math.min(1, (l[e2]?.chance ?? 0) * n2), healPct: W.hapHuyetPct * n2, shieldPct: W.hoChuShield * n2 };
}
var $e = [{ n: 2, mods: { maxHpPct: 0.01 } }, { n: 4, mods: { dmgPct: 0.01 } }, { n: 7, mods: { dmgPct: 0.01, defPct: 0.02, resPct: 0.02 } }, { n: 11, mods: { resPct: 3e-3 } }, { n: 15, mods: { dmgPct: 3e-3 } }], et = [{ n: 2, mods: { maxHpPct: 2e-3 } }, { n: 4, mods: { dmgPct: 2e-3 } }], tt = 3e4, nt = 0.5, rt = /* @__PURE__ */ new Set([`cuuVanLy`, `lietNhat`]), G = { star: 5, lv: 60, apt: 4, eggs: 5, pearls: 30 }, K = 1.08, it = (e2) => e2.evo ? [`done`] : [...(e2.star ?? 0) < G.star ? [`star`] : [], ...e2.lv < G.lv ? [`lv`] : [], ...e2.apt < G.apt ? [`apt`] : []], q = (e2) => a[e2.sp]?.innate.v[+!!e2.evo] ?? 0, at = 0.75, ot = (e2) => at * (0.4 + 0.15 * e2.apt) * (e2.lv / 10) * z(e2) * (e2.evo ? K : 1), J = (e2) => {
  let t2 = a[e2.sp];
  if (!t2) return {};
  let n2 = ot(e2);
  return Object.fromEntries(Object.entries(t2.mods).map(([e3, t3]) => [e3, t3 * n2]));
}, st = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2])), ct = (e2) => t([...(e2.skills ?? []).map((t2) => l[t2]?.kind === `passive` ? Qe(t2, U(e2, t2)).mods : {}), a[e2.sp]?.innate.id === `thachThe` ? { dmgTakenPct: -q(e2) } : {}]), lt = (e2, t2) => !!e2.skills?.includes(t2);
function ut(e2, t2, n2) {
  return t2.lock ? `lock` : n2 === `donor` && (t2.uid === e2?.out || e2?.guard?.includes(t2.uid)) ? `busy` : null;
}
var Y = (e2) => e2.pets?.out ? e2.pets.list.find((t2) => t2.uid === e2.pets.out) : void 0;
function dt(e2, t2) {
  if (!e2 || e2.guard?.includes(t2)) return null;
  if (t2 === e2.out) return `out`;
  let n2 = (e2.guard ?? []).filter((t3) => e2.list.some((e3) => e3.uid === t3));
  if (n2.length >= 2) return `full`;
  let r2 = e2.list.find((e3) => e3.uid === t2)?.sp;
  return [e2.out, ...n2].some((t3) => t3 && e2.list.find((e3) => e3.uid === t3)?.sp === r2) ? `sameSp` : null;
}
var ft = (e2) => {
  let t2 = Y(e2), n2 = new Set(t2 ? [t2.sp] : []), r2 = [];
  for (let i2 of (e2.pets?.guard ?? []).slice(0, 2)) {
    let a2 = e2.pets.list.find((e3) => e3.uid === i2);
    a2 && a2.uid !== t2?.uid && !n2.has(a2.sp) && (n2.add(a2.sp), r2.push(a2));
  }
  return r2;
}, pt = (e2) => {
  let n2 = Y(e2);
  if (!n2) return {};
  let r2 = 1 + M(e2).force, i2 = J(n2);
  return t([Object.fromEntries(Object.entries(i2).map(([e3, t2]) => [e3, t2 * r2])), ct(n2)]);
}, mt = (e2) => {
  let n2 = t(ft(e2).map(J));
  return Object.fromEntries(Object.entries(n2).map(([e3, t2]) => [e3, t2 * V]));
}, ht = (e2) => [.../* @__PURE__ */ new Set([...e2.pets?.book ?? [], ...(e2.pets?.list ?? []).map((e3) => e3.sp)])].filter((e3) => a[e3]), gt = (e2) => {
  let n2 = ht(e2).length;
  return t($e.filter((e3) => n2 >= e3.n).map((e3) => e3.mods));
}, _t = (e2) => {
  let t2 = {};
  for (let n2 of new Set((e2.pets?.list ?? []).map((e3) => e3.sp))) {
    let e3 = a[n2]?.chung;
    e3 && (t2[e3] = (t2[e3] ?? 0) + 1);
  }
  return t2;
}, vt = (e2) => t(Object.values(_t(e2)).flatMap((e3) => et.filter((t2) => e3 >= t2.n).map((e4) => e4.mods))), yt = (e2) => {
  let t2 = Y(e2);
  return t2 && a[t2.sp]?.innate.id === `thonBao` ? q(t2) : 0;
}, bt = (e2, t2) => __currentPetAppearance(e2, t2), xt = (e2) => (e2.evo ? a[e2.sp]?.evoName : a[e2.sp]?.name) ?? e2.sp, X = { same: 0.25, sinh: 0.1, skill: 0.1 }, St = (t2, n2) => {
  let r2 = a[t2.sp]?.element;
  if (!r2 || !n2?.elements?.length) return null;
  let i2 = e(n2);
  return r2 === i2 ? `same` : ae[r2] === i2 ? `sinh` : null;
}, Ct = (t2, n2) => n2?.elements?.length ? (t2.skills ?? []).filter((t3) => l[t3]?.element === e(n2)).slice(0, 2) : [], wt = (e2, t2) => {
  let n2 = St(e2, t2);
  return 1 + (n2 ? X[n2] : 0) + X.skill * Ct(e2, t2).length;
}, Tt = (e2, t2) => !a[t2.sp]?.tier || e2.sp === t2.sp;
function Et(e2, t2) {
  let n2 = Tt(e2, t2) ? Math.max(t2.star ?? 0, (e2.star ?? 0) - 1) : t2.star ?? 0, r2 = Math.max(t2.lv, e2.lv), i2 = H({ ...t2, star: n2 }), a2 = [], o2 = {};
  for (let [n3, r3] of [...(e2.skills ?? []).map((t3) => [e2, t3]), ...(t2.skills ?? []).map((e3) => [t2, e3])]) {
    if (!l[r3]) continue;
    let e3 = U(n3, r3);
    a2.includes(r3) || a2.push(r3), e3 > (o2[r3] ?? 1) && (o2[r3] = e3);
  }
  let s2 = a2.slice(0, i2), c2 = a2.slice(i2);
  for (let e3 of Object.keys(o2)) s2.includes(e3) || delete o2[e3];
  return { lv: r2, star: n2, skills: s2, skillLv: o2, lost: c2 };
}
var Z = (e2) => Math.round(e2.lv * (4 + 2 * e2.apt) * z(e2) * (e2.evo ? K : 1) + 60 * (e2.skills ?? []).filter((e3) => l[e3]).reduce((t2, n2) => t2 + U(e2, n2), 0)), Dt = (e2) => (e2.pets?.list ?? []).reduce((e3, t2) => !e3 || Z(t2) > Z(e3) ? t2 : e3, void 0), Ot = (e2) => ({ ...e2, uid: `` }), kt = (e2) => Math.max(0, ...(e2.pets?.list ?? []).map(Z)), At = (e2, t2) => (0.1 + 0.04 * e2.apt) * (0.6 + 0.4 * Math.min(1, e2.lv / Math.max(1, t2))) * z(e2), jt = (e2, t2, n2) => At(e2, t2) * wt(e2, n2.root) * (1 + M(n2).pow);
function Mt(e2, t2, n2) {
  if (t2 <= 0) return 0;
  let r2 = 0;
  for (e2.exp += t2; e2.lv < n2 && e2.exp >= L(e2.lv); ) e2.exp -= L(e2.lv), e2.lv++, r2++;
  return e2.lv >= n2 && (e2.exp = Math.min(e2.exp, L(e2.lv))), e2.exp = Math.floor(e2.exp), r2;
}
var Nt = (e2, t2, n2) => {
  let r2 = e2.reduce((e3, n3) => e3 + t2(n3), 0), i2 = n2() * r2;
  for (let n3 of e2) if (i2 -= t2(n3), i2 < 0) return n3;
  return e2[e2.length - 1];
};
function Pt(e2, t2, n2) {
  let r2 = n2 && a[n2] ? n2 : Nt(c, (e3) => e3.weight, t2).id;
  return { uid: e2, sp: r2, apt: a[r2].tier === `than` ? 4 : Nt([1, 2, 3, 4, 5], (e3) => o[e3 - 1], t2), lv: 1, exp: 0, star: 0, skills: [] };
}
var Ft = (e2) => 1 + Math.floor(e2.lv / 10), It = [1, 1, 2, 3, 5], Lt = (e2) => It[Math.min(5, Math.max(1, e2.apt)) - 1], Rt = 9e5, zt = 1600, Bt = 0.35, Vt = [`tinhLien`, `bangTam`, `biNgan`], Ht = 0.04, Ut = 3e3, Wt = { partner: `Đạo lữ`, friend: `Bạn bè`, guild: `Đồng môn`, peer: `Đạo hữu` }, Gt = (e2, t2) => e2.allyDay?.day === t2 ? e2.allyDay : { day: t2, used: 0, partner: false, lent: 0 }, Kt = { elite: 3, boss: 10, act: 10 }, qt = [`vault`, `tower`, `tide`, `war`, `hoangLang`, `tienMinh`, `thanTuong`, `daoHoa`, `siege`, `gboss`], Jt = [100, 300, 520, 1e3, 2e3], Yt = (e2) => Jt.filter((t2) => e2 >= t2).length, Xt = 4e-3, Zt = 0.5, Qt = 6e5, Q = [0, 100, 300, 700, 1500, 3e3, 6e3, 1e4, 16e3, 25e3], $t = (e2) => Q.filter((t2) => e2 >= t2).length, en = (e2) => Q.find((t2) => t2 > e2) ?? null, tn = { dmgPct: 5e-3, maxHpPct: 5e-3 }, nn = { maxHpPct: 3e-3, dmgPct: 15e-4 }, rn = [0, 1, 1.6, 2.5], an = (e2) => e2, on = (e2) => {
  if (!e2 || !e2.with) return {};
  let t2 = (rn[e2.tier] ?? 0) * Math.min(10, e2.lv);
  return Object.fromEntries(Object.entries(nn).map(([e3, n2]) => [e3, n2 * t2]));
}, sn = `nguyetLao`, cn = [null, { fee: 2e4, item: null, pool: 1e4, guests: 20, rose: false }, { fee: 131400, item: null, pool: 66e3, guests: 30, rose: false }, { fee: 0, item: `thinhLeBao`, pool: 4e4, guests: 60, rose: true }], ln = (e2) => e2 === 1 || e2 === 2 || e2 === 3, un = 3e5, dn = 18e5, fn = 0.1, $ = [{ id: `tamY`, love: 1, icon: `portal` }, { id: `dongSinh`, love: 3, icon: `linked-rings` }, { id: `songKiem`, love: 5, icon: `crossed-swords` }], pn = (e2) => $.find((t2) => t2.id === e2).love, mn = { hp: 0.3, ms: 2e3, cdMs: 6e5 }, hn = { range: 15, ms: 15e3, cdMs: 3e5 }, gn = (e2, t2) => e2.partnerDay?.day === t2 ? e2.partnerDay : { day: t2, gift: false, kills: 0, done: false }, _n = { kills: 30, love: 30, stones: 2 }, vn = [{ days: 7, items: [{ id: `duyenThach`, qty: 3 }], linhThach: 2e4 }, { days: 30, items: [{ id: `duyenThach`, qty: 8 }], linhThach: 5e4 }, { days: 100, items: [{ id: `duyenThach`, qty: 15 }, { id: `cuuCuuHong`, qty: 1 }], linhThach: 1e5 }, { days: 365, items: [{ id: `duyenThach`, qty: 30 }, { id: `cuuCuuHong`, qty: 3 }], linhThach: 3e5 }], yn = 5e4, bn = 2592e6, xn = 2592e5, Sn = (e2) => t([pt(e2), mt(e2), gt(e2), vt(e2), P(e2), on(e2.ring), ye(e2.sword), de(e2)]);
export { Dt as $, Ne as $t, Ke as A, m as An, pt as At, B, _e as Bn, U as Bt, I as C, j as Cn, ft as Ct, et as D, b as Dn, q as Dt, $e as E, y as En, Tt as Et, X as F, ve as Fn, Ct as Ft, nn as G, f as Gn, xt as Gt, tt as H, ge as Hn, Qe as Ht, W as I, g as In, St as It, Zt as J, z as Jt, rn as K, p as Kn, ut as Kt, Xe as L, Ee as Ln, wt as Lt, V as M, pe as Mn, At as Mt, qe as N, fe as Nn, Ft as Nt, G as O, Ce as On, bt as Ot, It as P, me as Pn, Lt as Pt, Gt as Q, an as Qt, F as R, he as Rn, Z as Rt, Qt as S, Be as Sn, dt as St, Ue as T, x as Tn, Et as Tt, nt as U, Se as Un, He as Ut, rt as V, ye as Vn, ct as Vt, xn as W, xe as Wn, H as Wt, sn as X, Ot as Xt, un as Y, jt as Yt, cn as Z, on as Zt, Jt as _, O as _n, L as _t, Wt as a, C as an, Yt as at, _n as b, Re as bn, yt as bt, $ as c, A as cn, en as ct, mn as d, Le as dn, gt as dt, ke as en, kt as et, tn as f, Fe as fn, ht as ft, Kt as g, k as gn, it as gt, qt as h, ze as hn, vt as ht, Ht as i, T as in, Pt as it, at as j, h as jn, Y as jt, K as k, we as kn, J as kt, yn as l, Me as ln, gn as lt, fn as m, N as mn, _t as mt, Vt as n, D as nn, Sn as nt, Rt as o, Pe as on, ln as ot, dn as p, Ie as pn, Ve as pt, hn as q, be as qn, Je as qt, Ut as r, E as rn, pn as rt, Bt as s, S as sn, $t as st, zt as t, w as tn, Ye as tt, bn as u, je as un, Ge as ut, Xt as v, P as vn, ot as vt, We as w, v as wn, lt as wt, vn as x, Ae as xn, mt as xt, Q as y, M as yn, Mt as yt, R as z, Te as zn, Ze as zt };
