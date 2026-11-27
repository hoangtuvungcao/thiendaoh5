// Thiên Kiếp Lục — src/game/data/companion.v5.js
import { kt as __currentPetAppearance } from "./companion.v6.js";
import { fn as e, xt as t } from "./nguyenThan.js";
import { $f as n, Cf as r, Ef as i, Jf as a, Kf as o, Of as s, Tf as c, Uf as l, Vf as u, Xf as ee, ep as te, gn as ne, zf as re } from "./maps.v4.js";
import { As as d, Cc as ie, Is as f, Ns as ae, Ui as oe, ic as se, ks as ce, tc as le, ws as ue } from "../core/preloadHelper.v4.js";
var p = 0.9, de = 5e3, fe = 1500, m = (e2) => Math.min(4, Math.floor((Math.max(1, e2) - 1) / 10)), pe = () => ({ lv: 1, skin: `thanhPhong`, owned: [] }), me = (e2) => 0.35 + 6e-3 * (Math.min(50, e2.lv) - 1) + _(e2).speed, he = (e2) => {
  if (e2 <= 50) return Math.max(0, e2);
  let t2 = e2 - 50, n2 = Math.floor(t2 / 10), r2 = p;
  return 50 + 10 * r2 * (1 - r2 ** n2) / 0.09999999999999998 + t2 % 10 * r2 ** (n2 + 1);
}, ge = { maxHpPct: 6e-4, dmgPct: 3e-4 }, _e = (e2) => {
  if (!e2) return {};
  let n2 = he(e2.lv), i2 = Object.fromEntries(Object.entries(ge).map(([e3, t2]) => [e3, t2 * n2]));
  return t([i2, ...e2.owned.map((e3) => c[e3]?.mods ?? {}), ...s(e2.owned).map((e3) => r[e3])]);
}, ve = (e2) => {
  let t2 = e2 % 10 == 0 ? 2 : 1;
  return { kiemTinh: t2 * (2 + Math.floor(e2 / 3)), linhThach: t2 * Math.round((400 * e2 + 17 * e2 ** 2.75) / 100) * 100 };
}, ye = (e2, t2, n2 = false) => {
  let r2 = c[t2];
  return !!r2 && (r2.src === `tier` ? m(e2.lv) >= r2.tier : r2.src === `lord` ? n2 : e2.owned.includes(t2));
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
}, C = [`linhHoan`, `thuGiap`, `loiTrao`, `linhDang`], w = { thuong: ce.thuong, thuongPham: [0, 0, 25, 40, 28, 7] }, T = 25, E = { linhHoan: { k: `force`, v: 0.12 }, thuGiap: { k: `maxHpPct`, v: 0.02 }, loiTrao: { k: `pow`, v: 0.12 }, linhDang: { k: `spd`, v: 0.1 } }, D = { maxHpPct: 5e-3, dmgPct: 45e-4, crit: 4e-3, critDmg: 0.01, defPct: 8e-3, resPct: 8e-3, pvpDmgPct: 0.012, pvpTakenPct: -0.012, petPow: 0.03, petSpd: 0.02 }, O = Object.keys(D), k = (e2) => Math.max(1, Math.min(5, e2)), A = (e2, t2) => D[e2.k] * (d[t2] ?? 0) * (e2.r / 100), Oe = { thuong: { phien: 10, tinh: 5, than: 0 }, thuongPham: { phien: 10, tinh: 5, than: 2 } }, ke = (e2) => 2 * le(e2), Ae = 40, je = 200, Me = ue, j = [0, 6, 18, 60, 160, 1 / 0], Ne = ae, Pe = (e2, t2) => e2.q >= 5 ? `max` : t2 === e2.uid ? `pending` : null;
function Fe(e2, t2, n2, r2, i2) {
  let a2 = se(r2, t2, 5, w), { fp: o2, tp: s2 } = n2;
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
  let r2 = e2 === 1 ? 0 : e2 >= 2 && e2 <= 3 ? 1 : e2 >= 4 && e2 <= 10 ? 2 : 3, i2 = [{ id: te, qty: [4, 3, 2, 2][r2] }, { id: re, qty: [3, 2, 1, 1][r2] }];
  return t2() < (r2 <= 1 ? 0.1 : 0.05) && i2.push({ id: n, qty: 1 }), i2;
}
var I = [80, 100, 150, 200, 250, 300, 400, 500, 650, 800], Be = (e2) => 10 + Math.min(10, Math.max(0, e2.pets?.extra ?? 0)), Ve = (e2) => I[Math.max(0, e2.pets?.extra ?? 0)], He = 2e3, Ue = [0, 1, 0.4, 0.2, 0.04], L = [0, 1, 5, 10, 50], We = (e2) => (e2.aptTry ?? 0) + 1 >= (L[e2.apt] ?? 1), Ge = 0.5, R = (e2) => Math.max(10, Math.round(ne(e2) * 0.3)), z = 0.12, B = (e2) => 1 + z * Math.min(5, e2.star ?? 0), Ke = `thuLinhChau`, V = [2, 4, 6, 9, 12], qe = (e2) => V[Math.min(e2, V.length - 1)];
function Je(e2) {
  let t2 = e2.normalize(`NFC`).replace(/\s+/g, ` `).trim();
  return t2 ? t2.length <= 24 && S(t2, 12, 1) ? t2 : null : ``;
}
var H = 0.2, U = (e2) => 1 + +(e2.apt >= 3) + +(e2.apt >= 5) + +((e2.star ?? 0) >= 5), Ye = [0, 1, 1.25, 1.5], W = (e2, t2) => Math.max(1, Math.min(3, e2.skillLv?.[t2] ?? 1)), Xe = (e2) => e2, G = { lietDiemMult: 1.5, hanBangMs: 3e3, hapHuyetPct: 0.3, phaGiapMs: 4e3, doanSinhMs: 5e3, hoChuHp: 0.4, hoChuShield: 0.12, hoChuCdMs: 3e4 };
function Ze(e2, t2 = 1) {
  let n2 = Ye[Math.max(1, Math.min(3, t2))];
  return { mods: ot(a[e2]?.mods ?? {}, n2), chance: Math.min(1, (a[e2]?.chance ?? 0) * n2), healPct: G.hapHuyetPct * n2, shieldPct: G.hoChuShield * n2 };
}
var Qe = [{ n: 2, mods: { maxHpPct: 0.01 } }, { n: 4, mods: { dmgPct: 0.01 } }, { n: 7, mods: { dmgPct: 0.01, defPct: 0.02, resPct: 0.02 } }, { n: 11, mods: { resPct: 3e-3 } }, { n: 15, mods: { dmgPct: 3e-3 } }], $e = [{ n: 2, mods: { maxHpPct: 2e-3 } }, { n: 4, mods: { dmgPct: 2e-3 } }], et = 3e4, tt = 0.5, nt = /* @__PURE__ */ new Set([`cuuVanLy`, `lietNhat`]), K = { star: 5, lv: 60, apt: 4, eggs: 5, pearls: 30 }, q = 1.08, rt = (e2) => e2.evo ? [`done`] : [...(e2.star ?? 0) < K.star ? [`star`] : [], ...e2.lv < K.lv ? [`lv`] : [], ...e2.apt < K.apt ? [`apt`] : []], J = (e2) => u[e2.sp]?.innate.v[+!!e2.evo] ?? 0, it = 0.75, at = (e2) => it * (0.4 + 0.15 * e2.apt) * (e2.lv / 10) * B(e2) * (e2.evo ? q : 1), Y = (e2) => {
  let t2 = u[e2.sp];
  if (!t2) return {};
  let n2 = at(e2);
  return Object.fromEntries(Object.entries(t2.mods).map(([e3, t3]) => [e3, t3 * n2]));
}, ot = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2])), st = (e2) => t([...(e2.skills ?? []).map((t2) => a[t2]?.kind === `passive` ? Ze(t2, W(e2, t2)).mods : {}), u[e2.sp]?.innate.id === `thachThe` ? { dmgTakenPct: -J(e2) } : {}]), ct = (e2, t2) => !!e2.skills?.includes(t2);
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
}, mt = (e2) => [.../* @__PURE__ */ new Set([...e2.pets?.book ?? [], ...(e2.pets?.list ?? []).map((e3) => e3.sp)])].filter((e3) => u[e3]), ht = (e2) => {
  let n2 = mt(e2).length;
  return t(Qe.filter((e3) => n2 >= e3.n).map((e3) => e3.mods));
}, gt = (e2) => {
  let t2 = {};
  for (let n2 of new Set((e2.pets?.list ?? []).map((e3) => e3.sp))) {
    let e3 = u[n2]?.chung;
    e3 && (t2[e3] = (t2[e3] ?? 0) + 1);
  }
  return t2;
}, _t = (e2) => t(Object.values(gt(e2)).flatMap((e3) => $e.filter((t2) => e3 >= t2.n).map((e4) => e4.mods))), vt = (e2) => {
  let t2 = X(e2);
  return t2 && u[t2.sp]?.innate.id === `thonBao` ? J(t2) : 0;
}, yt = (e2, t2) => __currentPetAppearance(e2, t2), bt = (e2) => (e2.evo ? u[e2.sp]?.evoName : u[e2.sp]?.name) ?? e2.sp, Z = { same: 0.25, sinh: 0.1, skill: 0.1 }, xt = (t2, n2) => {
  let r2 = u[t2.sp]?.element;
  if (!r2 || !n2?.elements?.length) return null;
  let i2 = e(n2);
  return r2 === i2 ? `same` : oe[r2] === i2 ? `sinh` : null;
}, St = (t2, n2) => n2?.elements?.length ? (t2.skills ?? []).filter((t3) => a[t3]?.element === e(n2)).slice(0, 2) : [], Ct = (e2, t2) => {
  let n2 = xt(e2, t2);
  return 1 + (n2 ? Z[n2] : 0) + Z.skill * St(e2, t2).length;
}, wt = (e2, t2) => !u[t2.sp]?.tier || e2.sp === t2.sp;
function Tt(e2, t2) {
  let n2 = wt(e2, t2) ? Math.max(t2.star ?? 0, (e2.star ?? 0) - 1) : t2.star ?? 0, r2 = Math.max(t2.lv, e2.lv), i2 = U({ ...t2, star: n2 }), o2 = [], s2 = {};
  for (let [n3, r3] of [...(e2.skills ?? []).map((t3) => [e2, t3]), ...(t2.skills ?? []).map((e3) => [t2, e3])]) {
    if (!a[r3]) continue;
    let e3 = W(n3, r3);
    o2.includes(r3) || o2.push(r3), e3 > (s2[r3] ?? 1) && (s2[r3] = e3);
  }
  let c2 = o2.slice(0, i2), l2 = o2.slice(i2);
  for (let e3 of Object.keys(s2)) c2.includes(e3) || delete s2[e3];
  return { lv: r2, star: n2, skills: c2, skillLv: s2, lost: l2 };
}
var Q = (e2) => Math.round(e2.lv * (4 + 2 * e2.apt) * B(e2) * (e2.evo ? q : 1) + 60 * (e2.skills ?? []).filter((e3) => a[e3]).reduce((t2, n2) => t2 + W(e2, n2), 0)), Et = (e2) => (e2.pets?.list ?? []).reduce((e3, t2) => !e3 || Q(t2) > Q(e3) ? t2 : e3, void 0), Dt = (e2) => ({ ...e2, uid: `` }), Ot = (e2) => Math.max(0, ...(e2.pets?.list ?? []).map(Q)), kt = (e2, t2) => (0.1 + 0.04 * e2.apt) * (0.6 + 0.4 * Math.min(1, e2.lv / Math.max(1, t2))) * B(e2), At = (e2, t2, n2) => kt(e2, t2) * Ct(e2, n2.root) * (1 + N(n2).pow);
function jt(e2, t2, n2) {
  if (t2 <= 0) return 0;
  let r2 = 0;
  for (e2.exp += t2; e2.lv < n2 && e2.exp >= R(e2.lv); ) e2.exp -= R(e2.lv), e2.lv++, r2++;
  return e2.lv >= n2 && (e2.exp = Math.min(e2.exp, R(e2.lv))), e2.exp = Math.floor(e2.exp), r2;
}
var Mt = (e2, t2, n2) => {
  let r2 = e2.reduce((e3, n3) => e3 + t2(n3), 0), i2 = n2() * r2;
  for (let n3 of e2) if (i2 -= t2(n3), i2 < 0) return n3;
  return e2[e2.length - 1];
};
function Nt(e2, t2, n2) {
  let r2 = n2 && u[n2] ? n2 : Mt(o, (e3) => e3.weight, t2).id;
  return { uid: e2, sp: r2, apt: u[r2].tier === `than` ? 4 : Mt([1, 2, 3, 4, 5], (e3) => l[e3 - 1], t2), lv: 1, exp: 0, star: 0, skills: [] };
}
var Pt = (e2) => 1 + Math.floor(e2.lv / 10), Ft = [1, 1, 2, 3, 5], It = (e2) => Ft[Math.min(5, Math.max(1, e2.apt)) - 1], Lt = 9e5, Rt = 1600, zt = 0.35, Bt = [`tinhLien`, `bangTam`, `biNgan`], Vt = 0.04, Ht = 3e3, Ut = { partner: `Đạo lữ`, friend: `Bạn bè`, guild: `Đồng môn`, peer: `Đạo hữu` }, Wt = (e2, t2) => e2.allyDay?.day === t2 ? e2.allyDay : { day: t2, used: 0, partner: false, lent: 0 }, Gt = { elite: 3, boss: 10, act: 10 }, Kt = [`vault`, `tower`, `tide`, `war`, `hoangLang`, `tienMinh`, `thanTuong`, `daoHoa`, `siege`, `gboss`], qt = [100, 300, 520, 1e3, 2e3], Jt = (e2) => qt.filter((t2) => e2 >= t2).length, Yt = 4e-3, Xt = 0.5, Zt = 6e5, $ = [0, 100, 300, 700, 1500, 3e3, 6e3, 1e4, 16e3, 25e3], Qt = (e2) => $.filter((t2) => e2 >= t2).length, $t = (e2) => $.find((t2) => t2 > e2) ?? null, en = { dmgPct: 5e-3, maxHpPct: 5e-3 }, tn = { maxHpPct: 3e-3, dmgPct: 15e-4 }, nn = [0, 1, 1.6, 2.5], rn = (e2) => e2, an = (e2) => {
  if (!e2 || !e2.with) return {};
  let t2 = (nn[e2.tier] ?? 0) * Math.min(10, e2.lv);
  return Object.fromEntries(Object.entries(tn).map(([e3, n2]) => [e3, n2 * t2]));
}, on = `nguyetLao`, sn = [null, { fee: 2e4, item: null, pool: 1e4, guests: 20, rose: false }, { fee: 131400, item: null, pool: 66e3, guests: 30, rose: false }, { fee: 0, item: `thinhLeBao`, pool: 4e4, guests: 60, rose: true }], cn = (e2) => e2 === 1 || e2 === 2 || e2 === 3, ln = 3e5, un = 18e5, dn = 0.1, fn = [{ id: `tamY`, love: 1, icon: `portal` }, { id: `dongSinh`, love: 3, icon: `linked-rings` }, { id: `songKiem`, love: 5, icon: `crossed-swords` }], pn = (e2) => fn.find((t2) => t2.id === e2).love, mn = { hp: 0.3, ms: 2e3, cdMs: 6e5 }, hn = { range: 15, ms: 15e3, cdMs: 3e5 }, gn = (e2, t2) => e2.partnerDay?.day === t2 ? e2.partnerDay : { day: t2, gift: false, kills: 0, done: false }, _n = { kills: 30, love: 30, stones: 2 }, vn = [{ days: 7, items: [{ id: `duyenThach`, qty: 3 }], linhThach: 2e4 }, { days: 30, items: [{ id: `duyenThach`, qty: 8 }], linhThach: 5e4 }, { days: 100, items: [{ id: `duyenThach`, qty: 15 }, { id: `cuuCuuHong`, qty: 1 }], linhThach: 1e5 }, { days: 365, items: [{ id: `duyenThach`, qty: 30 }, { id: `cuuCuuHong`, qty: 3 }], linhThach: 3e5 }], yn = 5e4, bn = 2592e6, xn = 2592e5, Sn = (e2) => t([ft(e2), pt(e2), ht(e2), _t(e2), F(e2), an(e2.ring), _e(e2.sword), ie(e2)]);
export { Et as $, Me as $t, Ge as A, h as An, ft as At, V as B, he as Bn, W as Bt, L as C, M as Cn, dt as Ct, $e as D, x as Dn, J as Dt, Qe as E, b as En, wt as Et, Z as F, ge as Fn, St as Ft, tn as G, m as Gn, bt as Gt, et as H, me as Hn, Ze as Ht, G as I, _ as In, xt as It, Xt as J, B as Jt, nn as K, xe as Kn, lt as Kt, Ye as L, Te as Ln, Ct as Lt, H as M, de as Mn, kt as Mt, Ke as N, p as Nn, Pt as Nt, K as O, Se as On, yt as Ot, Ft as P, fe as Pn, It as Pt, Wt as Q, rn as Qt, I as R, pe as Rn, Q as Rt, Zt as S, ze as Sn, ut as St, He as T, S as Tn, Tt, tt as U, be as Un, Ve as Ut, nt as V, _e as Vn, st as Vt, xn as W, ye as Wn, U as Wt, on as X, Dt as Xt, ln as Y, At as Yt, sn as Z, an as Zt, qt as _, k as _n, R as _t, Ut as a, w as an, Jt as at, _n as b, Le as bn, vt as bt, fn as c, j as cn, $t as ct, mn as d, Ie as dn, ht as dt, Oe as en, Ot as et, en as f, Pe as fn, mt as ft, Gt as g, A as gn, rt as gt, Kt as h, Re as hn, _t as ht, Vt as i, E as in, Nt as it, it as j, g as jn, X as jt, q as k, Ce as kn, Y as kt, yn as l, je as ln, gn as lt, dn as m, P as mn, gt as mt, Bt as n, O as nn, Sn as nt, Lt as o, Ne as on, cn as ot, un as p, Fe as pn, Be as pt, hn as q, ve as qn, qe as qt, Ht as r, D as rn, pn as rt, zt as s, C as sn, Qt as st, Rt as t, T as tn, Je as tt, bn as u, Ae as un, We as ut, Yt as v, F as vn, at as vt, Ue as w, y as wn, ct as wt, vn as x, ke as xn, pt as xt, $ as y, N as yn, jt as yt, z, we as zn, Xe as zt };
