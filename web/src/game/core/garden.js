// Thiên Kiếp Lục — src/game/core/garden.js
import { r as e } from "./rolldownRuntime.js";
import { Ai as t, Ar as n, Ci as r, Di as i, Er as a, Fr as o, Ia as s, Jn as c, Ni as ee, Nr as te, Qs as l, Rr as ne, Si as re, Ur as u, Wr as d, Yi as f, Yn as p, Yr as ie, _r as ae, af as m, di as h, dr as g, fr as _, gf as oe, gr as v, hr as se, if as ce, jr as le, kn as y, lo as ue, mr as b, ni as de, pi as fe, pr as pe, qi as me, tr as he, uf as ge, vr as _e, wr as ve, yi as ye } from "../data/maps.js";
import { n as be } from "../data/artIndex.js";
import { _ as x, d as S, v as C } from "./i18nTranslator.js";
import { c as w, r as T } from "./gameSessionStore.js";
import { m as xe } from "../engine/tex.js";
import { y as E } from "../hud/social.js";
import { f as D } from "./windowManagerStore.js";
import { t as O } from "../data/vietnameseDisplayNames.js";
import { a as Se } from "../data/shared.js";
import { Eo as Ce, Io as we, Mo as Te, Po as k, bo as Ee, jo as De, o as Oe, qo as A, wo as j, zo as ke } from "../network/net.js";
import { n as Ae } from "../engine/motion.js";
import { g as je } from "../ui/copy.js";
import "./assets.js";
import { t as Me } from "../engine/phaser.js";
import { Q as M, a as Ne, ct as Pe, r as N, tt as P } from "../ui/canvasFlexLayoutNode.js";
import { a as Fe } from "../ui/parts.js";
import { S as Ie, y as Le } from "../ui/pop.js";
import { C as Re, N as ze } from "../ui/canvasButtonsAndInputs.js";
import "../ui/window.js";
import { i as F, n as I, t as Be } from "../ui/pct.js";
import { E as Ve } from "../data/cultivationFormulasCatalog.js";
import { y as He } from "../data/companion.js";
import { r as Ue } from "./map.js";
var We = e(Me(), 1), L = () => Te() && De()?.name === T.name;
function R(e2, t2 = false, n2) {
  if (t2 ? !Ce() : L()) {
    D.windows.giaVien = false;
    return;
  }
  e2.run(() => Oe(`gvHome`, {}), { key: n2, ms: 8e3, until: () => {
    let e3 = L();
    return e3 && (D.windows.giaVien = false), e3;
  } });
}
function Ge(e2) {
  return { brewDone: T.gv?.fur.filter((t2) => t2 && e2 >= t2.ends).length ?? 0, unseen: k()?.g.log.filter((e3) => e3.k === `steal` && e3.at > (T.gv?.seen ?? 0)).length ?? 0, ordN: we(e2) };
}
var Ke = { linhDien: `gvBia`, danPhong: `gvDanPhong`, ngocTuyen: `gvNgocTuyen`, tinhThat: `gvTinhThat`, hoVien: `gvHoVien` }, qe = (e2, t2) => be(`prop/${Ke[e2]}${ve(t2)}`);
function Je(e2, n2) {
  let r2 = n2 < 20 ? n2 + 1 : 0, a2 = (e3, t2) => {
    let i2 = t2(n2), a3 = r2 ? t2(r2) : i2;
    return [e3, i2, a3 === i2 ? `` : a3];
  };
  switch (e2) {
    case `linhDien`:
      return [a2(x(`ui.gv.fx.plots`), (e3) => S(h(e3))), a2(x(`ui.gv.fx.yield`), (e3) => S(t(e3))), a2(x(`ui.gv.fx.herbs`), (e3) => `${_.filter((t2) => g[t2].ld <= e3).length}/${_.length}`)];
    case `ngocTuyen`:
      return [a2(x(`ui.gv.fx.grow`), (e3) => `−${I(0.015 * Math.min(20, e3))}`), a2(x(`ui.gv.fx.mut`), (e3) => I(de(e3))), a2(x(`ui.gv.fx.window`), (e3) => x(`ui.gv.min`, { n: te(e3) / 6e4 }))];
    case `tinhThat`:
      return [a2(x(`ui.gv.fx.tinh`), (e3) => F(f(e3))), a2(x(`ui.gv.fx.tinhGuest`), (e3) => F(f(e3, true)))];
    case `hoVien`:
      return [a2(x(`ui.gv.fx.repel`), (e3) => Be(me(e3)))];
    case `danPhong`:
      return [a2(x(`ui.gv.fx.furnace`), (e3) => S(d(e3))), a2(x(`ui.gv.fx.van`), (e3) => x(`ui.gv.min`, { n: Math.round(i(e3) / 6e4) })), a2(x(`ui.gv.fx.top`), (e3) => {
        let t2 = fe(e3, `van`);
        return I(t2[2] + t2[3]);
      })];
  }
}
function Ye(e2, t2, r2) {
  let i2 = n(r2), a2 = (e3) => {
    if (e3 <= i2) return ``;
    let t3 = r2 + 1;
    for (; n(t3) < e3 && t3 < r2 + 12; ) t3++;
    return ` ${x(`ui.gv.next.need`, { realm: O.realm(t3) })}`;
  }, o2 = [];
  if (e2 === `linhDien`) {
    let e3 = _.filter((e4) => g[e4].ld > t2).sort((e4, t3) => g[e4].ld - g[t3].ld)[0];
    e3 && o2.push(x(`ui.gv.next.herb`, { lv: g[e3].ld, herb: O.item(e3) }) + a2(g[e3].ld));
    for (let e4 = t2 + 1; e4 <= 20; e4++) if (h(e4) > h(t2)) {
      o2.push(x(`ui.gv.next.plot`, { lv: e4, n: h(e4) }) + a2(e4));
      break;
    }
  }
  if (e2 === `danPhong`) {
    for (let e3 of [7, 14]) if (t2 < e3) {
      o2.push(x(`ui.gv.next.furnace`, { lv: e3, n: d(e3) }) + a2(e3));
      break;
    }
  }
  for (let e3 of [8, 15]) if (t2 < e3) {
    o2.push(x(`ui.gv.next.art`, { lv: e3 }) + a2(e3));
    break;
  }
  return o2.slice(0, 2);
}
function Xe(e2, t2) {
  if (!e2) return null;
  let n2 = 0, r2 = 0, i2 = 0, a2 = 0;
  return e2.g.plots.forEach((o2, s2) => {
    ke(e2, s2) && (n2++, o2 && (t2 >= o2.ripe ? r2++ : a2++, ne(Ee(o2), t2) && i2++));
  }), { open: n2, ripe: r2, care: i2, grow: a2, empty: n2 - r2 - a2 };
}
var Ze = (e2) => !!e2 && e2.ripe + e2.empty > 0, z = { danPhong: { x: 26.5, y: 69, w: 20 }, tinhThat: { x: 55, y: 58, w: 12.5 }, ngocTuyen: { x: 77, y: 72, w: 15 }, linhDien: { x: 49, y: 81.5, w: 6.5 }, hoVien: { x: 88.5, y: 88, w: 6 } }, Qe = (e2) => e2 === `ngocTuyen` && C.dev === `tablet` ? { ...z[e2], x: z[e2].x - 3 } : z[e2], $e = Object.keys(z).sort((e2, t2) => z[e2].y - z[t2].y), et = (e2, t2) => e2 === `linhDien` ? !!t2 && t2.ripe + t2.care > 0 : e2 === `danPhong` && !!t2 && t2.brewDone > 0, tt = () => [x(`ui.gv.luRule1`), x(`ui.gv.luRule2`), x(`ui.gv.luTiers`, { list: se.map((e2, t2) => `${O.gvTier(t2)} ${S(e2.at)}`).join(` · `) })], nt = { duongNguyen: `dan-duong-nguyen`, thienCuong: `dan-thien-cuong`, ngungGiap: `dan-ngung-giap`, linhMuc: `dan-linh-muc`, phieuVan: `dan-phieu-van` }, B = () => T.gv, rt = (e2) => {
  let t2 = B(), n2 = d(t2.lv.danPhong);
  return [0, 1, 2].map((r2) => {
    let i2 = t2.fur[r2] ?? null, a2 = r2 < n2;
    return { i: r2, open: a2, b: i2, st: a2 ? i2 ? e2 >= i2.ends ? `done` : `busy` : `empty` : `lock` };
  });
}, it = (e2) => e2.find((e3) => e3.st === `done`)?.i ?? e2.find((e3) => e3.st === `empty`)?.i ?? [...e2].filter((e3) => e3.st === `busy`).sort((e3, t2) => e3.b.ends - t2.b.ends)[0]?.i ?? 0, V = (e2) => c[e2].herb, H = (e2) => ie(e2, T.realm ?? 0, B().lv.linhDien), U = (e2, t2 = ``) => !H(e2) || a(B(), e2) ? 0 : Math.min(10, Math.floor(w(V(e2)) / 3), w(v), t2 ? w(t2) : 10), W = (e2) => B().dl[e2] ?? 0, G = (e2) => le(e2, T.realm ?? 0), K = (e2) => G(e2) > 0 && W(e2) >= G(e2), at = () => [...p].filter((e2) => H(e2) && !K(e2) && U(e2) > 0).sort((e2, t2) => G(t2) - W(t2) - (G(e2) - W(e2)))[0] ?? p.find(H) ?? `duongNguyen`, ot = (e2, t2) => {
  let n2 = u(e2, t2);
  return je(Object.fromEntries(Object.entries(c[e2].cap).map(([e3, t3]) => [e3, t3 * n2]))).join(` · `);
}, st = () => p.flatMap((e2) => {
  let t2 = u(e2, W(e2));
  return Object.entries(c[e2].cap).filter(([, e3]) => e3 * t2 > 0).map(([n2, r2]) => [n2, r2 * t2, e2]);
}), ct = (e2) => C.narrow || !e2 ? `` : C.dev === `tablet` ? `right` : `left`, q = (e2) => {
  let t2 = T.realm ?? 0, n2 = B().lv.linhDien;
  return t2 < c[e2].from ? x(`ui.gv.dp.lockRealm`, { line: O.gvLine(e2), realm: O.realm(c[e2].from) }) : ee(V(e2), n2) ? `` : x(`ui.gv.dp.lockHerb`, { n: g[V(e2)].ld, herb: O.item(V(e2)) });
};
function lt(e2) {
  let t2 = JSON.parse(JSON.stringify(B())), n2 = T.realm ?? 0, r2 = {}, i2 = {};
  for (let a2 of e2) if (a2.st === `done` && a2.b) {
    let e3 = ye(t2, a2.b.line, a2.b.dl, n2), o2 = a2.b.line;
    r2[o2] = (r2[o2] ?? 0) + e3.took, i2[o2] = (i2[o2] ?? 0) + Math.max(0, e3.stored);
  }
  return { g: t2, took: r2, stored: i2 };
}
var ut = (e2) => [3, 2, 1, 0].flatMap((t2) => Array.from({ length: e2.q[t2] }, () => t2));
function dt(e2, t2) {
  if (q(e2)) return q(e2);
  if (a(B(), e2)) return x(`ui.gv.dp.blocked`);
  for (let [n2, r2] of [[V(e2), 3], [v, 1], ...t2 ? [[t2, 1]] : []]) if (w(n2) < r2) return x(`ui.gv.dp.lack`, { herb: O.item(n2), n: r2 - w(n2) });
  return ``;
}
function ft(e2) {
  let t2 = o(B().day, s(e2)).tm ?? 0, n2 = r(t2), i2 = re(t2), a2 = i2 && A.wallet.khoa >= n2 ? `khoa` : `ngoc`;
  return { tk: t2, price: n2, bound: i2, pay: a2, have: a2 === `khoa` ? A.wallet.khoa : A.wallet.ngoc };
}
var pt = (e2) => x(`ui.gv.q.${e2}`), mt = () => [x(`ui.gv.dp.rule1`), x(`ui.gv.dp.rule2`, { pity: 12 }), x(`ui.gv.dp.rule3`)], ht = _.filter((e2) => g[e2].role === `sub`), gt = (e2) => e2.reduce((e3, t2, n2) => e3 + t2 * he[n2], 0), _t = { herbs: `herbs-bundle`, moc: l.linhMoc?.icon ?? `gia-cu`, ngu: l.linhNgu?.icon ?? `linh-ngu`, camLy: l.camLy?.icon ?? `linh-ngu`, lt: `gems` }, vt = _.filter((e2) => g[e2].role === `main`), J = () => vt.reduce((e2, t2) => e2 + w(t2), 0), yt = ce.filter((e2) => e2.src.by === `craft`), Y = (e2) => e2.src.by === `craft` ? Math.round(e2.src.lt * ue(Se(T))) : 0;
function bt(e2) {
  if (e2.src.by !== `craft`) return null;
  let t2 = e2.src, n2 = J();
  return n2 < t2.herbs ? { k: `herbs`, why: x(`ui.gc.lack.herbs`, { n: t2.herbs - n2 }) } : w(`linhMoc`) < t2.moc ? { k: `moc`, why: x(`ui.gc.lack.moc`, { n: t2.moc - w(pe) }) } : w(`linhNgu`) < (t2.ngu ?? 0) ? { k: `ngu`, why: x(`ui.gc.lack.ngu`, { n: (t2.ngu ?? 0) - w(b) }) } : w(`camLy`) < (t2.camLy ?? 0) ? { k: `camLy`, why: x(`ui.gc.lack.camLy`) } : (T.linhThach ?? 0) < Y(e2) ? { k: `lt`, why: x(`ui.gc.lack.lt`, { n: S(Y(e2) - (T.linhThach ?? 0)) }) } : null;
}
function xt(e2) {
  let t2 = /* @__PURE__ */ new Map();
  for (let n3 of e2) n3 && t2.set(n3.k, (t2.get(n3.k) ?? 0) + 1);
  let n2 = [...t2].sort((e3, t3) => t3[1] - e3[1])[0];
  return n2 && n2[1] >= 2 ? n2[0] : null;
}
var St = { herbs: { icon: `herbs-bundle`, label: `ui.gv.toField` }, moc: { icon: `gia-vien`, label: `ui.gv.home` }, ngu: { icon: `gia-vien`, label: `ui.gv.home` }, camLy: { icon: `gia-vien`, label: `ui.gv.home` }, lt: { icon: `duoc-hoi`, label: `ui.gv.tab.duocHoi` } }, Ct = (e2, t2, n2) => e2 === `herbs` ? R(t2, true, n2) : e2 === `lt` ? void (j.tab = `duocHoi`) : R(t2, false, n2), wt = () => (k()?.g.decor ?? []).reduce((e2, t2) => e2.set(t2.id, (e2.get(t2.id) ?? 0) + 1), /* @__PURE__ */ new Map()), Tt = () => k()?.g.theme ?? `thanhSon`, Et = (e2) => ge.find((t2) => t2.id === e2)?.src.by === `free` || (T.gv?.th ?? []).includes(e2), Dt = (e2) => T.inventory?.find((t2) => t2.id === oe(e2)), Ot = (e2) => e2.src.by === `seal` ? `ui.gc.themeSeal` : e2.src.by === `phieu` ? `ui.gc.themePhieu` : `ui.gc.themeShop`, kt = () => [x(`ui.gc.rule1`), x(`ui.gc.rule2`, { cap: S(ae) }), x(`ui.gc.rule3`), x(`ui.gc.rule4`, { a: m[2], b: m[3], c: m[4] }), x(`ui.gc.tiers`, { list: _e.map((e2, t2) => `${x(`ui.gvPs.${t2}`)} ${S(e2)}`).join(` · `) })], At = (e2) => e2.src.by === `seal` ? { amount: e2.src.cost, glyph: `bach-thao-lenh`, label: O.item(y), have: w(y) } : e2.src.by === `shop` ? { amount: e2.src.price, cur: `ngoc`, have: A.wallet.ngoc } : e2.src.by === `phieu` ? { amount: e2.src.price, cur: `phieu`, have: A.wallet.phieu ?? 0 } : null, jt = (e2) => T.gv?.ord?.day === s(e2) ? T.gv.ord : null, Mt = (e2) => e2.need.filter((e3) => w(e3.item) < e3.qty), Nt = (e2, t2) => e2.big ? x(`ui.gv.ord.big`) : e2.tl ? x(`ui.gv.ord.tl`) : x(`ui.gv.ord.n`, { n: t2 + 1 }), X = (e2) => e2.some((e3) => e3.item !== b), Pt = (e2) => x(X(e2) ? `ui.gv.ord.miss` : `ui.gv.ord.missFish`, { list: e2.map((e3) => `${O.item(e3.item)} ${S(e3.qty - w(e3.item))}`).join(` · `) }), Z = (e2) => E.friends?.find((t2) => t2.name === e2) ?? E.enemies?.find((t2) => t2.name === e2) ?? E.guild?.members.find((t2) => t2.name === e2), Q = (e2, t2) => e2.stealAt > 0 && t2 >= e2.stealAt, $ = (e2, t2) => e2.careTo > t2;
function Ft(e2) {
  let t2 = (t3) => (Q(t3, e2) || $(t3, e2) ? 2 : 0) + +!!Z(t3.name)?.online, n2 = [...j.friends ?? []].sort((e3, n3) => t2(n3) - t2(e3) || e3.name.localeCompare(n3.name, `vi`, { numeric: true }));
  return [{ key: `friend`, label: x(`ui.gv.bh.friends`), icon: `three-friends`, rows: n2.filter((e3) => e3.rel !== `enemy`) }, { key: `enemy`, label: x(`ui.gv.bh.enemies`), icon: `crossed-swords`, rows: n2.filter((e3) => e3.rel === `enemy`) }].filter((e3) => e3.rows.length);
}
var It = (e2) => {
  let t2 = o(T.gv?.day, s(e2));
  return { care: Math.max(0, 10 - t2.care), steal: Math.max(0, 10 - t2.steal) };
}, Lt = () => [x(`ui.gv.bh.rule1`, { n: 10 }), x(`ui.gv.bh.rule2`, { n: 10 }), x(`ui.gv.bh.rule3`)], Rt = (e2) => `gender` in (e2 ?? {}) ? e2.gender : void 0;
function zt(e2, t2) {
  if (!e2) return [];
  let n2 = s(t2), r2 = s(t2 - 864e5), i2 = [{ key: `today`, label: x(`ui.gv.log.today`), rows: [] }, { key: `yday`, label: x(`ui.gv.log.yesterday`), rows: [] }, { key: `old`, label: x(`ui.gv.log.older`), rows: [] }];
  for (let t3 of [...e2.g.log].reverse()) i2[s(t3.at) === n2 ? 0 : s(t3.at) === r2 ? 1 : 2].rows.push(t3);
  return i2.filter((e3) => e3.rows.length);
}
var Bt = { steal: `footprint`, care: `herbs-bundle`, repel: `gia-vien` }, Vt = (e2) => x(`ui.gv.log.${e2.k}`, { name: e2.name, n: e2.qty ?? 1, herb: O.item(e2.herb), plot: e2.plot + 1 }), Ht = { muted: P.body, gold: M.gold800, jade: M.jade700, rose: P.down };
function Ut(e2, t2, n2 = `muted`, r2 = `xs`, i2 = {}) {
  return Ve(e2, t2, { fs: r2, c: Ht[n2], wrap: true, lh: 1.4, w: 500, lay: i2 });
}
var Wt = (e2, t2, n2, r2) => {
  let i2 = 12 * t2, a2 = (n2 - i2 * 2) / 2, o2 = (r2 - i2 * 2) / 2;
  e2.shadowColor = `rgba(255, 196, 60, 0.55)`, e2.shadowBlur = 12 * t2, e2.fillStyle = `rgba(255, 210, 110, 0.28)`, e2.beginPath(), e2.ellipse(n2 / 2, r2 / 2, Math.max(1, a2), Math.max(1, o2), 0, 0, Math.PI * 2), e2.fill();
}, Gt = class extends N {
  pic;
  disc;
  plate = null;
  dot;
  sel = false;
  bad = false;
  ratio = 1;
  key = ``;
  hasImage = false;
  o;
  pick;
  get tag() {
    return this.plate;
  }
  constructor(e2, t2, n2) {
    super(e2, { minW: 34 }), this.o = t2, this.pick = () => n2(this), this.disc = this.add(new Ie(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r2) => Wt(e3, t3, n3, r2))), this.disc.shown = false, this.pic = this.add(new Ne(e2, { abs: { x: 0, y: 0 } })), this.set(t2.img, t2.name), this.dot = (t2.layer ?? this).add(new Fe(e2, { abs: { x: 0, y: 0 } })), this.badge = !!t2.badge, this.onTap(this.pick);
  }
  set(e2, t2) {
    if (t2 !== this.o.name || !this.plate) {
      this.o.name = t2, this.plate?.parent?.remove(this.plate);
      let e3 = this.o.layer ?? this;
      this.plate = e3.add(new Ue(this.root, { abs: { x: 0, y: 0 } }, t2, this.sel ? `gold` : ``, void 0, this.o.plateFs)), this.o.layer && this.plate.onTap(this.pick), this.dot && (e3.kids.splice(e3.kids.indexOf(this.dot), 1), e3.kids.push(this.dot), e3.c.bringToTop(this.dot.c));
    }
    if (e2 !== this.o.img || !this.key) {
      this.hasImage || this.c.setVisible(false), this.o.img = e2;
      let t3 = `gv:${e2}`;
      this.key = t3, xe(this.scene, t3, e2).then((e3) => {
        if (!e3 || this.key !== t3 || !this.c.active) return;
        let n2 = this.scene.textures.getFrame(t3);
        this.ratio = (n2.realHeight || 1) / (n2.realWidth || 1), this.pic.src(t3), this.root.dirty(), this.hasImage = true, this.c.setVisible(this.shown);
      });
    }
  }
  get selected() {
    return this.sel;
  }
  set selected(e2) {
    if (e2 !== this.sel) {
      if (this.sel = e2, this.plate) {
        let e3 = this.o.name;
        this.o.name = ``, this.set(this.o.img, e3);
      }
      this.disc.shown = e2, this.lift();
    }
  }
  set badge(e2) {
    (e2 !== this.bad || this.dot.shown !== e2) && (this.bad = e2, this.dot.shown = e2, e2 && ze(this.dot));
  }
  place(e2, t2) {
    let n2 = Math.max(34, this.o.w / 100 * e2), r2 = n2 * this.ratio;
    this.lay.w = n2, this.lay.h = r2, this.lay.abs = { x: this.o.x / 100 * e2 - n2 / 2, y: this.o.y / 100 * t2 - r2 };
  }
  arrange(e2, t2, n2, r2) {
    this.pic.lay.w = n2, this.pic.lay.h = r2, this.pic.measure();
    let i2 = n2 * 1.1, a2 = r2 * 0.26;
    if (this.disc.lay.w = i2 + 24, this.disc.lay.h = a2 + 24, this.disc.lay.abs = { x: (n2 - i2) / 2 - 12, y: r2 * 1.06 - a2 - 12 }, this.disc.measure(), this.plate) {
      this.plate.measure();
      let i3 = (n2 - this.plate.mw) / 2, a3 = r2 - this.plate.mh * (this.o.plateIn ?? 0.55), o2 = this.o.layer;
      o2 && (i3 = Math.max(2, Math.min(e2 + i3, (o2.lay.w ?? 0) - this.plate.mw - 8)), a3 = Math.min(t2 + a3, (o2.lay.h ?? 0) - this.plate.mh - 2)), this.plate.lay.abs = { x: i3, y: a3 }, this.dot.lay.abs = { x: i3 + this.plate.mw + 5 - 12, y: a3 - 8 };
    }
    super.arrange(e2, t2, n2, r2), this.disc.update(`${Math.round(i2)}x${Math.round(a2)}`), this.lift();
  }
  lift() {
    let e2 = this.k, t2 = this.pic.c, n2 = this.sel ? 1.04 : 1, r2 = this.sel ? -3 : 0, i2 = this.pic.w, a2 = this.pic.h;
    t2.setScale(n2).setPosition(Math.round((this.pic.x + i2 * (1 - n2) / 2) * e2), Math.round((this.pic.y + a2 * (1 - n2) + r2) * e2));
  }
}, Kt = class extends N {
  dash = null;
  side;
  col;
  constructor(e2, t2, n2, r2) {
    let i2 = t2.pad === void 0 ? [0, 0, 0, 0] : typeof t2.pad == `number` ? [t2.pad, t2.pad, t2.pad, t2.pad] : t2.pad.length === 2 ? [t2.pad[0], t2.pad[1], t2.pad[0], t2.pad[1]] : [...t2.pad];
    n2 === `top` ? i2[0] += 1 : n2 === `bottom` && (i2[2] += 1), super(e2, { ...t2, pad: i2 }), this.side = n2, this.col = Pe(r2, 28, `#ffffff`);
  }
  paint() {
    super.paint();
    let e2 = this.k, t2 = Math.round(this.w * e2);
    if (!this.side || t2 < 2) {
      this.dash?.setVisible(false);
      return;
    }
    let n2 = Re(this.scene, t2, this.col, e2);
    this.dash || (this.dash = this.scene.add.image(0, 0, n2).setOrigin(0, 0), this.c.addAt(this.dash, 0)), this.dash.setTexture(n2).setVisible(true).setPosition(0, this.side === `top` ? 0 : Math.round(this.h * e2) - Math.max(1, Math.round(e2)));
  }
}, qt = class extends Le {
  wf;
  ratio;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, n2, { r: r2.r }), this.wf = r2.width, this.ratio = r2.ratio;
  }
  measure() {
    let e2 = this.wf();
    this.lay.w = e2, this.lay.h = e2 / this.ratio, super.measure();
  }
}, Jt = ` `;
function Yt(e2, t2, n2, r2 = false) {
  e2.setIcon(Jt);
  let i2 = He(e2, t2, n2);
  return i2.c.setAlpha(r2 ? 0.55 : 1), i2;
}
function Xt(...e2) {
  return JSON.stringify(e2);
}
function Zt(e2) {
  if (Ae()) return;
  let t2 = e2.c, n2 = t2.x, r2 = e2.k;
  e2.scene.tweens.add({ targets: t2, x: { from: n2 - 3 * r2, to: n2 + 3 * r2 }, duration: 65, yoyo: true, repeat: 1, ease: We.Math.Easing.Sine.InOut, onComplete: () => t2.setX(n2) });
}
export { Mt as $, Ft as A, It as B, Tt as C, Ze as D, st as E, J as F, zt as G, Z as H, bt as I, tt as J, Vt as K, wt as L, rt as M, yt as N, at as O, Ct as P, gt as Q, kt as R, G as S, mt as T, X as U, Ge as V, q as W, Pt as X, V as Y, ot as Z, Ye as _, Ut as a, Xe as at, U as b, St as c, Qe as ct, nt as d, At as dt, Nt as et, $e as f, Dt as ft, qe as g, dt as h, R as ht, Yt as i, Ot as it, K as j, it as k, _t as l, lt, Lt as m, Rt as mt, Gt as n, Et as nt, Zt as o, pt as ot, ht as p, ct as pt, Y as q, Kt as r, ut as rt, Xt as s, et as st, qt as t, jt as tt, Bt as u, ft as ut, Je as v, W as w, Q as x, $ as y, xt as z };
