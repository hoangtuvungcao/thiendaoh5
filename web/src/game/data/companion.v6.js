// Thiên Kiếp Lục — src/game/data/companion.v6.js
import { fn as e, xt as t } from "./nguyenThan.js";
import { If as n, Nf as r, Pf as i, Yf as a, Zf as o, cp as s, ep as c, ip as l, jf as ee, np as u, qf as te, sp as ne, vn as re } from "./maps.v5.js";
import { $c as ie, Fa as ae, Oc as oe, Tc as d, Xc as se, jc as f, vl as ce, wc as le, yc as ue } from "./tinhVuc.v3.js";
var p = 0.9, de = 5e3, fe = 1500, m = (e2) => Math.min(4, Math.floor((Math.max(1, e2) - 1) / 10)), pe = () => ({ lv: 1, skin: `thanhPhong`, owned: [] }), me = (e2) => 0.35 + 6e-3 * (Math.min(50, e2.lv) - 1) + _(e2).speed, he = (e2) => {
  if (e2 <= 50) return Math.max(0, e2);
  let t2 = e2 - 50, n2 = Math.floor(t2 / 10), r2 = p;
  return 50 + 10 * r2 * (1 - r2 ** n2) / 0.09999999999999998 + t2 % 10 * r2 ** (n2 + 1);
}, ge = { maxHpPct: 6e-4, dmgPct: 3e-4 }, _e = (e2) => {
  if (!e2) return {};
  let i2 = he(e2.lv), a2 = Object.fromEntries(Object.entries(ge).map(([e3, t2]) => [e3, t2 * i2]));
  return t([a2, ...e2.owned.map((e3) => r[e3]?.mods ?? {}), ...n(e2.owned).map((e3) => ee[e3])]);
}, ve = (e2) => {
  let t2 = e2 % 10 == 0 ? 2 : 1;
  return { kiemTinh: t2 * (2 + Math.floor(e2 / 3)), linhThach: t2 * Math.round((400 * e2 + 17 * e2 ** 2.75) / 100) * 100 };
}, ye = (e2, t2, n2 = false) => {
  let i2 = r[t2];
  return !!i2 && (i2.src === `tier` ? m(e2.lv) >= i2.tier : i2.src === `lord` ? n2 : e2.owned.includes(t2));
}, be = (e2, t2 = false) => ye(e2, e2.skin, t2) ? e2.skin : xe(e2.lv), xe = (e2) => i.find((t2) => t2.src === `tier` && t2.tier === m(e2)).id, Se = `kiemTinh`, Ce = { minLevel: 15, normal: 0.015, elite: [1, 2], boss: [3, 6] }, h = [[{ kind: `speed`, v: 0.05 }, { kind: `calm`, v: 1500 }, { kind: `regen`, v: 0.5 }], [{ kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.05 }, { kind: `regen`, v: 0.5 }], [{ kind: `calm`, v: 1500 }, { kind: `tp`, v: 0.2 }, { kind: `speed`, v: 0.06 }], [{ kind: `regen`, v: 1 }, { kind: `speed`, v: 0.06 }, { kind: `tp`, v: 0.2 }], [{ kind: `speed`, v: 0.08 }, { kind: `calm`, v: 1e3 }, { kind: `regen`, v: 1 }]], g = 1e3;
function _(e2) {
  let t2 = { speed: 0, calm: 0, regen: 0, tp: 0 };
  if (!e2?.kq) return t2;
  let n2 = m(e2.lv);
  return e2.kq.forEach((e3, r2) => {
    let i2 = r2 <= n2 ? h[r2]?.[e3] : void 0;
    i2 && (t2[i2.kind] += i2.v);
  }), t2.tp = Math.min(0.6, t2.tp), t2;
}
var we = (e2) => Math.max(g, de - _(e2).calm), Te = (e2, t2) => Math.round(e2 * (1 - _(t2).tp)), v = String.raw`\p{Script=Latin}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー가-힣\p{Script=Thai}\p{N}_`, y = RegExp(`^[${v}]+(?: [${v}]+)*$`, `u`), Ee = /(?:^| )\p{M}|\p{M}{3}|[⺀-⿿]/u, De = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]/u, b = (e2) => [...e2].reduce((e3, t2) => e3 + (De.test(t2) ? 2 : +!/\p{M}/u.test(t2)), 0), x = (e2) => e2.normalize(`NFC`).trim(), S = (e2, t2 = 12, n2 = 2) => {
  let r2 = x(e2), i2 = r2.replace(/ำ/g, ``);
  return [...r2].length >= n2 && b(r2) <= t2 && y.test(r2) && !Ee.test(r2) && i2 === i2.normalize(`NFKC`);
}, C = [`linhHoan`, `thuGiap`, `loiTrao`, `linhDang`], w = { thuong: le.thuong, thuongPham: [0, 0, 25, 40, 28, 7] }, T = 25, E = { linhHoan: { k: `force`, v: 0.12 }, thuGiap: { k: `maxHpPct`, v: 0.02 }, loiTrao: { k: `pow`, v: 0.12 }, linhDang: { k: `spd`, v: 0.1 } }, D = { maxHpPct: 5e-3, dmgPct: 45e-4, crit: 4e-3, critDmg: 0.01, defPct: 8e-3, resPct: 8e-3, pvpDmgPct: 0.012, pvpTakenPct: -0.012, petPow: 0.03, petSpd: 0.02 }, O = Object.keys(D), k = (e2) => Math.max(1, Math.min(5, e2)), A = (e2, t2) => D[e2.k] * (d[t2] ?? 0) * (e2.r / 100), Oe = { thuong: { phien: 10, tinh: 5, than: 0 }, thuongPham: { phien: 10, tinh: 5, than: 2 } }, ke = (e2) => 2 * se(e2), Ae = 40, je = 200, Me = ue, j = [0, 6, 18, 60, 160, 1 / 0], Ne = oe, Pe = (e2, t2) => e2.q >= 5 ? `max` : t2 === e2.uid ? `pending` : null;
function Fe(e2, t2, n2, r2, i2) {
  let a2 = ie(r2, t2, 5, w), { fp: o2, tp: s2 } = n2;
  return t2 === `thuong` ? (o2 + 1 >= T && (a2 = Math.max(a2, 4)), o2 = a2 >= 4 ? 0 : o2 + 1) : (s2 + 1 >= 30 && (a2 = 5), s2 = a2 >= 5 ? 0 : s2 + 1), { inst: { uid: i2, slot: e2, q: a2, lines: f(O, [], k(a2), r2) }, fp: o2, tp: s2 };
}
function Ie(e2, t2, n2) {
  let r2 = (e2.f ?? 0) + t2, i2 = 0;
  for (; e2.q < 5 && r2 >= j[e2.q]; ) r2 -= j[e2.q], e2.q++, i2++, e2.lines = f(O, e2.lines, k(e2.q), n2);
  return e2.q >= 5 && (r2 = 0), r2 > 0 ? e2.f = r2 : delete e2.f, i2;
}
function Le(e2, t2, n2) {
  if (!e2 || !t2) return `none`;
  if (e2.pend) return `pending`;
  let r2 = t2.lines.length;
  return new Set(n2).size !== n2.length || n2.some((e3) => !Number.isInteger(e3) || e3 < 0 || e3 >= r2) || n2.length >= r2 ? `lock` : null;
}
var M = (e2) => e2 ? C.map((t2) => e2.list.find((n2) => n2.uid === e2.on[t2])).filter((e3) => !!e3) : [];
function N(e2) {
  let t2 = { force: 0, pow: 0, spd: 0 };
  for (let n2 of M(e2.thuCu)) {
    let e3 = E[n2.slot], r2 = d[n2.q] ?? 0;
    e3.k !== `maxHpPct` && (t2[e3.k] += e3.v * r2);
    for (let e4 of n2.lines) e4.k === `petPow` ? t2.pow += A(e4, n2.q) : e4.k === `petSpd` && (t2.spd += A(e4, n2.q));
  }
  return t2;
}
function P(e2) {
  let n2 = E[e2.slot];
  return t([n2.k === `maxHpPct` ? { maxHpPct: n2.v * (d[e2.q] ?? 0) } : {}, ...e2.lines.filter((e3) => e3.k !== `petPow` && e3.k !== `petSpd`).map((t2) => ({ [t2.k]: A(t2, e2.q) }))]);
}
var F = (e2) => e2.pets?.out ? t(M(e2.thuCu).map(P)) : {}, Re = (e2) => e2.r >= 95;
function ze(e2, t2) {
  let n2 = e2 === 1 ? 0 : e2 >= 2 && e2 <= 3 ? 1 : e2 >= 4 && e2 <= 10 ? 2 : 3, r2 = [{ id: s, qty: [4, 3, 2, 2][n2] }, { id: te, qty: [3, 2, 1, 1][n2] }];
  return t2() < (n2 <= 1 ? 0.1 : 0.05) && r2.push({ id: ne, qty: 1 }), r2;
}
var I = [80, 100, 150, 200, 250, 300, 400, 500, 650, 800], Be = (e2) => 10 + Math.min(10, Math.max(0, e2.pets?.extra ?? 0)), Ve = (e2) => I[Math.max(0, e2.pets?.extra ?? 0)], He = 2e3, Ue = [0, 1, 0.4, 0.2, 0.04], L = [0, 1, 5, 10, 50], We = (e2) => (e2.aptTry ?? 0) + 1 >= (L[e2.apt] ?? 1), Ge = 0.5, R = (e2) => Math.max(10, Math.round(re(e2) * 0.3)), z = 0.12, B = (e2) => 1 + z * Math.min(5, e2.star ?? 0), Ke = `thuLinhChau`, V = [2, 4, 6, 9, 12], qe = (e2) => V[Math.min(e2, V.length - 1)];
function Je(e2) {
  let t2 = e2.normalize(`NFC`).replace(/\s+/g, ` `).trim();
  return t2 ? t2.length <= 24 && S(t2, 12, 1) ? t2 : null : ``;
}
var H = 0.2, U = (e2) => 1 + +(e2.apt >= 3) + +(e2.apt >= 5) + +((e2.star ?? 0) >= 5), Ye = [0, 1, 1.25, 1.5], W = (e2, t2) => Math.max(1, Math.min(3, e2.skillLv?.[t2] ?? 1)), Xe = (e2) => e2, G = { lietDiemMult: 1.5, hanBangMs: 3e3, hapHuyetPct: 0.3, phaGiapMs: 4e3, doanSinhMs: 5e3, hoChuHp: 0.4, hoChuShield: 0.12, hoChuCdMs: 3e4 };
function Ze(e2, t2 = 1) {
  let n2 = Ye[Math.max(1, Math.min(3, t2))];
  return { mods: ot(u[e2]?.mods ?? {}, n2), chance: Math.min(1, (u[e2]?.chance ?? 0) * n2), healPct: G.hapHuyetPct * n2, shieldPct: G.hoChuShield * n2 };
}
var Qe = [{ n: 2, mods: { maxHpPct: 0.01 } }, { n: 4, mods: { dmgPct: 0.01 } }, { n: 7, mods: { dmgPct: 0.01, defPct: 0.02, resPct: 0.02 } }, { n: 11, mods: { resPct: 3e-3 } }, { n: 15, mods: { dmgPct: 3e-3 } }], $e = [{ n: 2, mods: { maxHpPct: 2e-3 } }, { n: 4, mods: { dmgPct: 2e-3 } }], et = 3e4, tt = 0.5, nt = /* @__PURE__ */ new Set([`cuuVanLy`, `lietNhat`]), K = { star: 5, lv: 60, apt: 4, eggs: 5, pearls: 30 }, q = 1.08, rt = (e2) => e2.evo ? [`done`] : [...(e2.star ?? 0) < K.star ? [`star`] : [], ...e2.lv < K.lv ? [`lv`] : [], ...e2.apt < K.apt ? [`apt`] : []], J = (e2) => a[e2.sp]?.innate.v[+!!e2.evo] ?? 0, it = 0.75, at = (e2) => it * (0.4 + 0.15 * e2.apt) * (e2.lv / 10) * B(e2) * (e2.evo ? q : 1), Y = (e2) => {
  let t2 = a[e2.sp];
  if (!t2) return {};
  let n2 = at(e2);
  return Object.fromEntries(Object.entries(t2.mods).map(([e3, t3]) => [e3, t3 * n2]));
}, ot = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2])), st = (e2) => t([...(e2.skills ?? []).map((t2) => u[t2]?.kind === `passive` ? Ze(t2, W(e2, t2)).mods : {}), a[e2.sp]?.innate.id === `thachThe` ? { dmgTakenPct: -J(e2) } : {}]), ct = (e2, t2) => !!e2.skills?.includes(t2);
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
  let r2 = 1 + N(e2).force, i2 = Y(n2);
  return t([Object.fromEntries(Object.entries(i2).map(([e3, t2]) => [e3, t2 * r2])), st(n2)]);
}, pt = (e2) => {
  let n2 = t(dt(e2).map(Y));
  return Object.fromEntries(Object.entries(n2).map(([e3, t2]) => [e3, t2 * H]));
}, mt = (e2) => [.../* @__PURE__ */ new Set([...e2.pets?.book ?? [], ...(e2.pets?.list ?? []).map((e3) => e3.sp)])].filter((e3) => a[e3]), ht = (e2) => {
  let n2 = mt(e2).length;
  return t(Qe.filter((e3) => n2 >= e3.n).map((e3) => e3.mods));
}, gt = (e2) => {
  let t2 = {};
  for (let n2 of new Set((e2.pets?.list ?? []).map((e3) => e3.sp))) {
    let e3 = a[n2]?.chung;
    e3 && (t2[e3] = (t2[e3] ?? 0) + 1);
  }
  return t2;
}, _t = (e2) => t(Object.values(gt(e2)).flatMap((e3) => $e.filter((t2) => e3 >= t2.n).map((e4) => e4.mods))), vt = (e2) => {
  let t2 = X(e2);
  return t2 && a[t2.sp]?.innate.id === `thonBao` ? J(t2) : 0;
}, yt = (e2) => Object.values(l).flatMap((t2) => t2.ride && e2.pets?.skins?.includes(t2.id) ? [t2.ride] : []), bt = (e2, t2) => {
  let n2 = l[e2]?.stages, r2 = n2 && t2 !== void 0 ? n2.findIndex((e3) => t2 < e3) : -1;
  return r2 < 0 ? `` : `-s${r2 + 1}`;
}, xt = (e2, t2) => e2.look && l[e2.look] ? `skin-${e2.look}${bt(e2.look, t2)}` : e2.evo ? `${e2.sp}-evo` : e2.sp, St = (e2 = ``) => {
  let t2 = e2.split(`:`)[3] ?? ``;
  return t2.startsWith(`skin-`) ? t2.slice(5).replace(/-s\d+$/, ``) : ``;
}, Ct = (e2, t2) => e2 && l[St(t2)]?.ride || ``, wt = (e2) => (e2.evo ? a[e2.sp]?.evoName : a[e2.sp]?.name) ?? e2.sp, Z = { same: 0.25, sinh: 0.1, skill: 0.1 }, Tt = (t2, n2) => {
  let r2 = a[t2.sp]?.element;
  if (!r2 || !n2?.elements?.length) return null;
  let i2 = e(n2);
  return r2 === i2 ? `same` : ae[r2] === i2 ? `sinh` : null;
}, Et = (t2, n2) => n2?.elements?.length ? (t2.skills ?? []).filter((t3) => u[t3]?.element === e(n2)).slice(0, 2) : [], Dt = (e2, t2) => {
  let n2 = Tt(e2, t2);
  return 1 + (n2 ? Z[n2] : 0) + Z.skill * Et(e2, t2).length;
}, Ot = (e2, t2) => !a[t2.sp]?.tier || e2.sp === t2.sp;
function kt(e2, t2) {
  let n2 = Ot(e2, t2) ? Math.max(t2.star ?? 0, (e2.star ?? 0) - 1) : t2.star ?? 0, r2 = Math.max(t2.lv, e2.lv), i2 = U({ ...t2, star: n2 }), a2 = [], o2 = {};
  for (let [n3, r3] of [...(e2.skills ?? []).map((t3) => [e2, t3]), ...(t2.skills ?? []).map((e3) => [t2, e3])]) {
    if (!u[r3]) continue;
    let e3 = W(n3, r3);
    a2.includes(r3) || a2.push(r3), e3 > (o2[r3] ?? 1) && (o2[r3] = e3);
  }
  let s2 = a2.slice(0, i2), c2 = a2.slice(i2);
  for (let e3 of Object.keys(o2)) s2.includes(e3) || delete o2[e3];
  return { lv: r2, star: n2, skills: s2, skillLv: o2, lost: c2 };
}
var Q = (e2) => Math.round(e2.lv * (4 + 2 * e2.apt) * B(e2) * (e2.evo ? q : 1) + 60 * (e2.skills ?? []).filter((e3) => u[e3]).reduce((t2, n2) => t2 + W(e2, n2), 0)), At = (e2) => (e2.pets?.list ?? []).reduce((e3, t2) => !e3 || Q(t2) > Q(e3) ? t2 : e3, void 0), jt = (e2) => ({ ...e2, uid: `` }), Mt = (e2) => Math.max(0, ...(e2.pets?.list ?? []).map(Q)), Nt = (e2, t2) => (0.1 + 0.04 * e2.apt) * (0.6 + 0.4 * Math.min(1, e2.lv / Math.max(1, t2))) * B(e2), Pt = (e2, t2, n2) => Nt(e2, t2) * Dt(e2, n2.root) * (1 + N(n2).pow);
function Ft(e2, t2, n2) {
  if (t2 <= 0) return 0;
  let r2 = 0;
  for (e2.exp += t2; e2.lv < n2 && e2.exp >= R(e2.lv); ) e2.exp -= R(e2.lv), e2.lv++, r2++;
  return e2.lv >= n2 && (e2.exp = Math.min(e2.exp, R(e2.lv))), e2.exp = Math.floor(e2.exp), r2;
}
var It = (e2, t2, n2) => {
  let r2 = e2.reduce((e3, n3) => e3 + t2(n3), 0), i2 = n2() * r2;
  for (let n3 of e2) if (i2 -= t2(n3), i2 < 0) return n3;
  return e2[e2.length - 1];
};
function Lt(e2, t2, n2) {
  let r2 = n2 && a[n2] ? n2 : It(c, (e3) => e3.weight, t2).id;
  return { uid: e2, sp: r2, apt: a[r2].tier === `than` ? 4 : It([1, 2, 3, 4, 5], (e3) => o[e3 - 1], t2), lv: 1, exp: 0, star: 0, skills: [] };
}
var Rt = (e2) => 1 + Math.floor(e2.lv / 10), zt = [1, 1, 2, 3, 5], Bt = (e2) => zt[Math.min(5, Math.max(1, e2.apt)) - 1], Vt = 9e5, Ht = 1600, Ut = 0.35, Wt = [`tinhLien`, `bangTam`, `biNgan`], Gt = 0.04, Kt = 3e3, qt = { partner: `Đạo lữ`, friend: `Bạn bè`, guild: `Đồng môn`, peer: `Đạo hữu` }, Jt = (e2, t2) => e2.allyDay?.day === t2 ? e2.allyDay : { day: t2, used: 0, partner: false, lent: 0 }, Yt = { elite: 3, boss: 10, act: 10 }, Xt = [`vault`, `tower`, `tide`, `war`, `hoangLang`, `tienMinh`, `thanTuong`, `daoHoa`, `siege`, `gboss`], Zt = [100, 300, 520, 1e3, 2e3], Qt = (e2) => Zt.filter((t2) => e2 >= t2).length, $t = 4e-3, en = 0.5, tn = 6e5, $ = [0, 100, 300, 700, 1500, 3e3, 6e3, 1e4, 16e3, 25e3], nn = (e2) => $.filter((t2) => e2 >= t2).length, rn = (e2) => $.find((t2) => t2 > e2) ?? null, an = { dmgPct: 5e-3, maxHpPct: 5e-3 }, on = { maxHpPct: 3e-3, dmgPct: 15e-4 }, sn = [0, 1, 1.6, 2.5], cn = (e2) => e2, ln = (e2) => {
  if (!e2 || !e2.with) return {};
  let t2 = (sn[e2.tier] ?? 0) * Math.min(10, e2.lv);
  return Object.fromEntries(Object.entries(on).map(([e3, n2]) => [e3, n2 * t2]));
}, un = `nguyetLao`, dn = [null, { fee: 2e4, item: null, pool: 1e4, guests: 20, rose: false }, { fee: 131400, item: null, pool: 66e3, guests: 30, rose: false }, { fee: 0, item: `thinhLeBao`, pool: 4e4, guests: 60, rose: true }], fn = (e2) => e2 === 1 || e2 === 2 || e2 === 3, pn = 3e5, mn = 18e5, hn = 0.1, gn = [{ id: `tamY`, love: 1, icon: `portal` }, { id: `dongSinh`, love: 3, icon: `linked-rings` }, { id: `songKiem`, love: 5, icon: `crossed-swords` }], _n = (e2) => gn.find((t2) => t2.id === e2).love, vn = { hp: 0.3, ms: 2e3, cdMs: 6e5 }, yn = { range: 15, ms: 15e3, cdMs: 3e5 }, bn = (e2, t2) => e2.partnerDay?.day === t2 ? e2.partnerDay : { day: t2, gift: false, kills: 0, done: false }, xn = { kills: 30, love: 30, stones: 2 }, Sn = [{ days: 7, items: [{ id: `duyenThach`, qty: 3 }], linhThach: 2e4 }, { days: 30, items: [{ id: `duyenThach`, qty: 8 }], linhThach: 5e4 }, { days: 100, items: [{ id: `duyenThach`, qty: 15 }, { id: `cuuCuuHong`, qty: 1 }], linhThach: 1e5 }, { days: 365, items: [{ id: `duyenThach`, qty: 30 }, { id: `cuuCuuHong`, qty: 3 }], linhThach: 3e5 }], Cn = 5e4, wn = 2592e6, Tn = 2592e5, En = (e2) => t([ft(e2), pt(e2), ht(e2), _t(e2), F(e2), ln(e2.ring), _e(e2.sword), ce(e2)]);
export { At as $, St as $t, Ge as A, b as An, Y as At, V as B, _ as Bn, Q as Bt, L as C, N as Cn, ut as Ct, $e as D, M as Dn, Ot as Dt, Qe as E, ze as En, kt as Et, Z as F, g as Fn, Bt as Ft, on as G, _e as Gn, bt as Gt, et as H, pe as Hn, W as Ht, G as I, de as In, Et as It, en as J, ye as Jn, wt as Jt, sn as K, me as Kn, Ve as Kt, Ye as L, p as Ln, Tt as Lt, H as M, Se as Mn, X as Mt, Ke as N, Ce as Nn, Nt, K as O, y as On, J as Ot, zt as P, h as Pn, Rt as Pt, Jt as Q, Pt as Qt, I as R, fe as Rn, Dt as Rt, tn as S, F as Sn, pt as St, He as T, ke as Tn, ct as Tt, tt as U, we as Un, st as Ut, nt as V, Te as Vn, Xe as Vt, Tn as W, he as Wn, Ze as Wt, un as X, xe as Xn, qe as Xt, pn as Y, m as Yn, lt as Yt, dn as Z, ve as Zn, B as Zt, Zt as _, Fe as _n, rt as _t, qt as a, T as an, Qt as at, xn as b, A as bn, Ft as bt, gn as c, E as cn, rn as ct, vn as d, C as dn, Ct as dt, jt as en, Mt as et, an as f, j as fn, ht as ft, Yt as g, Pe as gn, _t as gt, Xt as h, Ie as hn, gt as ht, Gt as i, Oe as in, Lt as it, it as j, x as jn, ft as jt, q as k, S as kn, xt as kt, Cn as l, w as ln, bn as lt, hn as m, Ae as mn, Be as mt, Wt as n, cn as nn, En as nt, Vt as o, O as on, fn as ot, mn as p, je as pn, mt as pt, yn as q, be as qn, U as qt, Kt as r, Me as rn, _n as rt, Ut as s, D as sn, nn as st, Ht as t, ln as tn, Je as tt, wn as u, Ne as un, We as ut, $t as v, P as vn, R as vt, Ue as w, Le as wn, dt as wt, Sn as x, k as xn, vt as xt, $ as y, Re as yn, at as yt, z, ge as zn, yt as zt };
