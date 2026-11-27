// Thiên Kiếp Lục — src/game/data/characterPowerGrowthAdvisor.js
import { T as e, Z as t, t as n, w as r } from "./nguyenThan.js";
import { Af as i, Ff as a, Gs as o, Hf as s, Qs as c, Rd as ee, Uf as l, Vf as u, Wu as d, Ys as f, Yu as p, _d as m, jd as te, nd as ne, sd as re, sn as h, wg as ie, zd as ae } from "./worldMapsAndMonstersCatalog.js";
import { Fd as oe, Fo as se, Io as ce, Ks as le, Ts as ue, bp as de, hs as fe, qs as pe, zp as me } from "./tongVan.v5.js";
import { $n as he, Ao as ge, Do as _e, Is as ve, Lo as ye, Mo as be, No as xe, Oo as g, Sr as _, Vs as v, Xn as y, al as b, cl as x, dr as S, fr as C, gs as w, hs as T, ll as E, oc as D, tl as O, wr as k } from "./tinhVuc.v2.js";
import { St as A, bt as j } from "./traits.v3.js";
import { Ir as M, Pa as Se, Tr as N, Va as P, Xi as Ce, _a as we, ai as Te, ba as Ee, ga as De, ii as F, la as I, va as Oe, za as ke, zi as Ae } from "./activityDrops.v4.js";
var L = [`congPhap`, `matTich`, `kinhMach`, `luyenThe`, `nguyenThan`, `linhCan`, `daoVuc`, `loiKiep`, `tinhTu`, `daoQua`, `tamPhap`, `linhNgo`], R = [`enhance`, `refine`, `gem`, `jade`, `pet`, `nurture`, `ring`, `thuCu`, `sword`, `menhLuan`, `giaVien`, `guildArt`, `look`], z = [...L, ...R], B = /* @__PURE__ */ new Set([`linhCan`, `linhNgo`, `pet`, `thuCu`, `giaVien`, `guildArt`, `look`]), je = (e2, t2) => t2(e2 - 18e6), Me = 1e4, Ne = { congPhap: `cp`, kinhMach: `km`, luyenThe: `lt`, nguyenThan: `nt` }, V = (e2, t2) => Object.fromEntries(Object.entries(e2.equipment).map(([e3, n2]) => [e3, n2 && t2(n2)]));
function H(e2, t2) {
  let n2 = t2.tuLuyen ?? {};
  switch (e2) {
    case `canhGioi`:
      return { ...t2, realm: 0, layer: 1 };
    case `congPhap`:
    case `kinhMach`:
    case `luyenThe`:
    case `nguyenThan`:
      return { ...t2, tuLuyen: { ...n2, [Ne[e2]]: void 0 } };
    case `matTich`:
      return { ...t2, tuLuyen: { ...n2, mt: 0 } };
    case `linhCan`:
      return { ...t2, root: { ...t2.root, elements: [] } };
    case `daoVuc`:
      return { ...t2, dv: void 0 };
    case `loiKiep`:
      return { ...t2, lk: void 0 };
    case `tinhTu`:
      return { ...t2, tt: void 0 };
    case `daoQua`:
      return { ...t2, dq: void 0 };
    case `tamPhap`:
      return { ...t2, tamPhap: void 0 };
    case `linhNgo`:
      return { ...t2, skills: {} };
    case `enhance`:
      return { ...t2, equipment: V(t2, (e3) => ({ ...e3, plus: 0 })) };
    case `refine`:
      return { ...t2, equipment: V(t2, (e3) => ({ ...e3, star: 0 })) };
    case `gem`:
      return { ...t2, equipment: V(t2, (e3) => ({ ...e3, sock: [] })) };
    case `jade`:
      return { ...t2, equipment: { ...t2.equipment, jade: void 0 } };
    case `pet`:
      return t2.pets ? { ...t2, pets: { ...t2.pets, list: [], out: void 0, guard: [], book: [] } } : t2;
    case `nurture`:
      return t2.pets ? { ...t2, pets: { ...t2.pets, nurture: 0 } } : t2;
    case `ring`:
      return { ...t2, ring: void 0 };
    case `thuCu`:
      return { ...t2, thuCu: void 0 };
    case `sword`:
      return { ...t2, sword: void 0 };
    case `menhLuan`:
      return { ...t2, ml: void 0 };
    case `giaVien`:
      return { ...t2, gv: void 0 };
    case `guildArt`:
      return { ...t2, guildArts: void 0 };
    case `look`:
      return { ...t2, titles: void 0, avatar: void 0, cos: void 0 };
  }
}
var Pe = (e2, t2, n2 = M(t2)) => n2 - M(H(e2, t2));
function Fe(e2, t2, n2) {
  let r2 = t2.tuLuyen ?? {};
  switch (e2) {
    case `luyenThe`: {
      let e3 = r2.lt ?? { s: 0, v: 2 };
      return e3.s >= m ? null : { ...t2, tuLuyen: { ...r2, lt: { ...e3, s: e3.s + 1 } } };
    }
    case `matTich`: {
      let e3 = r2.mt ?? 0;
      return e3 >= 10 ? null : { ...t2, tuLuyen: { ...r2, mt: e3 + 1 } };
    }
    case `nguyenThan`: {
      let e3 = r2.nt ?? { lv: 0, forms: {} };
      return e3.lv >= 50 ? null : { ...t2, tuLuyen: { ...r2, nt: { ...e3, lv: e3.lv + 1 } } };
    }
    case `kinhMach`: {
      let e3 = [...r2.km?.n ?? []];
      return (e3[n2] ?? 0) >= 9 ? null : (e3[n2] = (e3[n2] ?? 0) + 1, { ...t2, tuLuyen: { ...r2, km: { ...r2.km, n: e3 } } });
    }
  }
}
var Ie = (e2, t2, n2 = 0) => {
  let r2 = Fe(e2, t2, n2);
  return r2 ? Math.max(0, M(r2) - M(t2)) : 0;
}, U = (e2, t2, n2) => ({ id: t2, need: n2, have: D(e2.inventory, t2) });
function W(t2, m2) {
  let A2 = m2.tuLuyen ?? {}, j2 = m2.realm, M2 = h(m2), N2 = [], P2 = (e2, t3) => ({ ...m2, equipment: { ...m2.equipment, [e2]: t3 } });
  switch (t2) {
    case `congPhap`: {
      let e2 = A2.cp;
      if (!e2) break;
      for (let t3 of e2.on.filter(Boolean)) {
        let n2 = e2.lv[t3] ?? 0;
        if (n2 < 1 || n2 >= Math.min(12, le(j2))) continue;
        let r2 = pe(n2 + 1), i2 = U(m2, l(t3), r2.dupes);
        i2.have += D(m2.inventory, s), N2.push({ next: { ...m2, tuLuyen: { ...A2, cp: { ...e2, lv: { ...e2.lv, [t3]: n2 + 1 } } } }, lt: r2.linhThach, needs: [U(m2, u, r2.kinhVan), ...r2.dupes ? [i2] : []], rate: 1, at: t3 });
      }
      break;
    }
    case `matTich`: {
      let e2 = A2.mt ?? 0;
      if (e2 < 1 && F(j2) < 1) break;
      if (e2 < Math.min(10, F(j2))) {
        let t3 = Te(e2 + 1);
        N2.push({ next: { ...m2, tuLuyen: { ...A2, mt: e2 + 1 } }, lt: t3.linhThach, needs: [U(m2, a, t3.pages)], rate: 1 });
      }
      break;
    }
    case `kinhMach`: {
      let e2 = A2.km;
      if (!e2) break;
      let t3 = U(m2, i, 1);
      for (let n2 = 0; n2 < 8; n2++) {
        let r2 = e2.n[n2] ?? 0;
        if (!_e(e2, n2, j2)) {
          let i2 = [...e2.n];
          i2[n2] = r2 + 1, N2.push({ next: { ...m2, tuLuyen: { ...A2, km: { ...e2, n: i2 } } }, lt: 0, needs: [{ id: `@cn`, need: xe(n2, r2), have: A2.cn ?? 0 }, t3], rate: ye(n2, e2.fail ?? 0), at: `km:${n2}` });
        } else if (!g(e2, n2, j2)) {
          let t4 = [...e2.c ?? []], r3 = ge(n2, t4[n2] ?? 0);
          t4[n2] = (t4[n2] ?? 0) + 1, N2.push({ next: { ...m2, tuLuyen: { ...A2, km: { ...e2, c: t4 } } }, lt: r3.linhThach, needs: [U(m2, i, r3.pills)], rate: be(n2, t4[n2] - 1, e2.b?.[n2] ?? 0), at: `km:${n2}` });
        }
      }
      break;
    }
    case `luyenThe`: {
      let e2 = A2.lt;
      if (!e2 || ee(e2, j2, Math.max(m2.tower?.solo ?? 0, m2.tower?.party ?? 0))) break;
      let t3 = ae(e2.s);
      N2.push({ next: { ...m2, tuLuyen: { ...A2, lt: { ...e2, s: e2.s + 1 } } }, lt: t3.linhThach, needs: [U(m2, te, t3.yeuHuyet)], rate: 1 });
      break;
    }
    case `nguyenThan`: {
      let t3 = A2.nt;
      if (!t3?.lv || t3.lv >= Math.min(50, r(j2))) break;
      let i2 = e(t3.lv + 1);
      N2.push({ next: { ...m2, tuLuyen: { ...A2, nt: { ...t3, lv: t3.lv + 1 } } }, lt: i2.linhThach, needs: [U(m2, n, i2.honTinh)], rate: 1 });
      break;
    }
    case `daoVuc`: {
      let e2 = m2.dv;
      if (!e2 || e2.lv >= ue(e2.br)) break;
      let t3 = fe(e2.lv, M2);
      N2.push({ next: { ...m2, dv: { ...e2, lv: e2.lv + 1 } }, lt: t3.linhThach, needs: [U(m2, ne, t3.stone)], rate: 1 });
      break;
    }
    case `loiKiep`: {
      let e2 = m2.lk;
      if (!e2) break;
      let t3 = Ae(e2.tl ?? 0, M2);
      N2.push({ next: { ...m2, lk: { ...e2, tl: (e2.tl ?? 0) + 1 } }, lt: t3.linhThach, needs: [U(m2, o, t3.tuy)], rate: 1 });
      break;
    }
    case `tinhTu`: {
      let e2 = m2.tt;
      if (!e2 || e2.luc >= ce(e2)) break;
      let t3 = se(e2.luc, M2);
      N2.push({ next: { ...m2, tt: { ...e2, luc: e2.luc + 1 } }, lt: t3.linhThach, needs: [U(m2, d, t3.tuy)], rate: 1 });
      break;
    }
    case `daoQua`: {
      let e2 = m2.dq;
      if (!e2?.pick.length) break;
      N2.push({ next: { ...m2, dq: { ...e2, vi: e2.vi + 1 } }, lt: ke(e2.vi, M2), needs: [{ id: `@dn`, need: Se(e2.vi), have: e2.dn + D(m2.inventory, p) }], rate: 1 });
      break;
    }
    case `enhance`:
    case `refine`:
      for (let [e2, n2] of Object.entries(m2.equipment)) if (n2) {
        if (t2 === `enhance`) {
          let t3 = n2.plus ?? 0;
          if (t3 >= 15) continue;
          let r2 = he(t3, c[n2.id]?.tier ?? 1);
          N2.push({ next: P2(e2, { ...n2, plus: t3 + 1 }), lt: r2.linhThach, needs: [U(m2, `cuongHoaThach`, r2.stones)], rate: f[t3] ?? 1, at: n2.uid });
        } else if (y(n2)) {
          let t3 = _(n2);
          N2.push({ next: P2(e2, { ...n2, star: (n2.star ?? 0) + 1 }), lt: t3.linhThach, needs: [U(m2, t3.mat, t3.stones)], rate: k(n2), at: n2.uid });
        }
      }
      break;
    case `gem`: {
      let e2 = /* @__PURE__ */ new Set();
      for (let [t3, n2] of Object.entries(m2.equipment)) n2?.sock && t3 !== `jade` && !ie(t3) && n2.sock.forEach((r2, i2) => {
        let a2 = r2 && b(r2) ? E(r2) : null;
        if (!a2 || e2.has(r2)) return;
        e2.add(r2);
        let o2 = x(r2, M2), s2 = [...n2.sock];
        s2[i2] = a2, N2.push({ next: P2(t3, { ...n2, sock: s2 }), lt: o2.linhThach, needs: [U(m2, r2, o2.need), ...o2.cat ? [U(m2, O, o2.cat)] : []], rate: 1, at: n2.uid });
      });
      break;
    }
    case `jade`: {
      let e2 = m2.equipment.jade, t3 = e2 && S(e2, 1 / 0, 1 / 0, M2, 1);
      if (!e2 || t3) break;
      let n2 = C(e2);
      N2.push({ next: P2(`jade`, { ...e2, od: (e2.od ?? 0) + 1 }), lt: n2.linhThach, needs: [U(m2, `ngocTuy`, n2.tuy)], rate: 1, at: e2.uid });
      break;
    }
    case `nurture`:
      m2.pets && N2.push({ next: { ...m2, pets: { ...m2.pets, nurture: (m2.pets.nurture ?? 0) + 1 } }, lt: 0, needs: [U(m2, ve.pet.item, v(m2.pets.nurture ?? 0))], rate: 1 });
      break;
    case `ring`: {
      let e2 = m2.ring;
      e2?.with && e2.lv < 10 && N2.push({ next: { ...m2, ring: { ...e2, lv: e2.lv + 1 } }, lt: 0, needs: [U(m2, `duyenThach`, oe(e2.lv))], rate: 1 });
      break;
    }
    case `sword`: {
      let e2 = m2.sword;
      if (!e2) break;
      let t3 = me(e2.lv);
      N2.push({ next: { ...m2, sword: { ...e2, lv: e2.lv + 1 } }, lt: t3.linhThach, needs: [U(m2, de, t3.kiemTinh)], rate: 1 });
      break;
    }
    case `menhLuan`: {
      let e2 = m2.ml;
      if (!e2 || e2.lv >= T(j2)) break;
      let t3 = w(e2.lv, M2);
      N2.push({ next: { ...m2, ml: { ...e2, lv: e2.lv + 1 } }, lt: t3.linhThach, needs: [U(m2, re, t3.van)], rate: 1 });
      break;
    }
  }
  return N2;
}
var G = (e2, t2) => e2 === `@cn` ? 0 : A(j({ uid: ``, id: e2 === `@dn` ? p : e2, qty: 1 }, t2).ngoc, t2), K = (e2, t2) => (e2.lt + e2.needs.reduce((e3, n2) => e3 + n2.need * G(n2.id, t2), 0)) / Math.max(0.01, e2.rate), q = (e2, t2) => t2 >= e2.lt && e2.needs.every((e3) => e3.have >= e3.need);
function J(e2, t2 = M) {
  let n2 = e2.next(NaN);
  for (; !n2.done; ) n2 = e2.next(t2(n2.value));
  return n2.value;
}
function* Y(e2, t2, n2) {
  let r2 = Math.max(0, n2 - (yield H(e2, t2))), i2 = n2 > 0 ? r2 / n2 : 0, a2 = h(t2), o2 = { sys: e2, share: r2, ratio: i2, kind: B.has(e2) ? `other` : `max`, gain: 0, lt: 0, e: 0, ok: false };
  if (e2 === `tamPhap`) {
    let e3 = I(t2.tamPhap), r3 = Ee(a2) - De(e3), i3 = { sect: t2.sect, realm: t2.realm, level: a2 }, s3 = r3 > 0 && t2.tamPhap ? we(e3, i3, `pve`) : {}, c2 = Object.keys(s3).length ? Ce(e3, s3, i3) : null;
    if (c2 && t2.tamPhap) {
      let e4 = { ...t2, skills: { ...t2.skills }, tamPhap: { ...t2.tamPhap, pages: t2.tamPhap.pages.map((e5, n3) => n3 === t2.tamPhap.cur ? c2 : e5) } };
      return Oe(e4), { ...o2, kind: `free`, free: `tp`, freeN: r3, gain: Math.max(0, (yield e4) - n2), e: 1 / 0, ok: true };
    }
    return { ...o2, kind: `other` };
  }
  if (e2 === `daoQua` && t2.dq && t2.dq.pick.length < P(a2)) return { ...o2, kind: `free`, free: `dq`, freeN: P(a2) - t2.dq.pick.length, e: 1 / 0, ok: true };
  if (o2.kind === `other`) return o2;
  let s2 = null;
  for (let r3 of W(e2, t2)) {
    let e3 = Math.max(0, (yield r3.next) - n2), i3 = K(r3, a2), c2 = i3 > 0 ? e3 / i3 : e3 > 0 ? 1 / 0 : 0;
    (!s2 || c2 > s2.e) && (s2 = { ...o2, kind: `step`, step: r3, gain: e3, lt: i3, e: c2, ok: q(r3, t2.linhThach) });
  }
  return s2 ?? (r2 > 0 ? o2 : { ...o2, kind: `idle` });
}
var Le = (e2, t2, n2, r2 = M) => J(Y(e2, t2, n2), r2);
function* X(e2, n2) {
  let r2 = [], i2 = { share: 0, ratio: 0, kind: `free`, lt: 0, e: 1 / 0, ok: true };
  if (e2.attrFree > 0) {
    let a2 = 0;
    for (let r3 of t) a2 = Math.max(a2, (yield { ...e2, attrFree: 0, attrs: { ...e2.attrs, [r3]: e2.attrs[r3] + e2.attrFree } }) - n2);
    r2.push({ ...i2, sys: `attr`, free: `attr`, freeN: e2.attrFree, gain: a2 });
  }
  return N(e2).can && r2.push({ ...i2, sys: `canhGioi`, free: `bt`, gain: Math.max(0, (yield { ...e2, realm: e2.realm + 1, layer: 1, tuVi: 0 }) - n2) }), r2;
}
var Re = (e2, t2, n2 = M) => J(X(e2, t2), n2), Z = (e2, t2, n2 = () => 0) => t2.e - e2.e || n2(t2) - n2(e2) || t2.gain - e2.gain;
function ze(e2, t2) {
  let n2 = e2.filter((e3) => e3.kind === `free` || e3.kind === `step`).sort((e3, n3) => Z(e3, n3, t2)), r2 = n2.filter((e3) => e3.kind === `free`), i2 = n2.filter((e3) => e3.kind === `step`), a2 = i2.filter((e3) => e3.ok).slice(0, 3);
  for (let e3 of i2) a2.length < 3 && !a2.includes(e3) && a2.push(e3);
  return a2.sort((e3, n3) => Z(e3, n3, t2)), { first: [...r2, ...a2], rest: [...i2.filter((e3) => !a2.includes(e3)), ...e2.filter((e3) => e3.kind === `idle`)], maxed: e2.filter((e3) => e3.kind === `max`), other: e2.filter((e3) => e3.kind === `other`) };
}
function Q(e2) {
  let t2 = [...e2].sort((e3, t3) => e3 - t3), n2 = (e3) => {
    if (!t2.length) return 0;
    let n3 = (t2.length - 1) * e3, r2 = Math.floor(n3), i2 = Math.ceil(n3);
    return t2[r2] + (t2[i2] - t2[r2]) * (n3 - r2);
  };
  return [n2(0.25), n2(0.5), n2(0.75)];
}
var Be = (e2, t2) => e2 < t2[0] ? `low` : e2 > t2[2] ? `high` : `mid`;
function Ve(e2, t2) {
  let n2 = [[0, 0], [t2[0], 25], [t2[1], 50], [t2[2], 75], [Math.max(t2[2] * 2, t2[2] + 1), 100]], r2 = 100;
  for (let t3 = 1; t3 < n2.length; t3++) {
    let [i2, a2] = n2[t3 - 1], [o2, s2] = n2[t3];
    if (e2 <= o2) {
      r2 = o2 > i2 ? a2 + (e2 - i2) / (o2 - i2) * (s2 - a2) : s2;
      break;
    }
  }
  return Math.max(1, Math.min(99, Math.round(r2)));
}
function* $(e2) {
  let t2 = [], n2 = Object.fromEntries(z.map((e3) => [e3, []]));
  for (let r2 of e2) {
    let e3 = yield r2;
    if (e3 > 0) {
      t2.push(e3);
      for (let t3 of z) n2[t3].push(Math.max(0, e3 - (yield H(t3, r2))) / e3);
    }
  }
  return { n: t2.length, total: Q(t2), sys: Object.fromEntries(z.map((e3) => [e3, Q(n2[e3])])) };
}
var He = (e2, t2 = M) => J($(e2), t2);
export { q as C, K as S, Pe as T, W as _, L as a, Q as b, He as c, Be as d, Z as f, ze as g, Y as h, z as i, X as l, Le as m, R as n, je as o, Ve as p, B as r, $ as s, Me as t, Re as u, H as v, Ie as w, J as x, G as y };
