// Thiên Kiếp Lục — src/game/windows/Map.js
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n } from "../core/client.js";
import { Qs as r, m as i, t as a } from "../data/maps.js";
import { vi as o } from "../data/tinhVuc.js";
import { Ot as s } from "../data/traits.js";
import { f as c, n as l, o as u } from "../data/artIndex.js";
import { S as d, _ as f, v as p } from "../core/i18nTranslator.js";
import { r as m, t as h } from "../core/gameSessionStore.js";
import { a as g } from "../core/phaserSceneBridge.js";
import { X as _, at as v, st as y } from "../hud/BossDamageRankingHud.js";
import { t as b } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as x } from "../core/indexClient.js";
import { ft as S, gt as C, o as w, ut as T } from "../network/net.js";
import { L as E } from "../core/assets.js";
import { t as D } from "../engine/phaser.js";
import { F as O, Q as k, W as A, a as j, dt as M, i as N, n as P, r as F, rt as I, tt as L } from "../ui/canvasFlexLayoutNode.js";
import { r as R } from "../ui/parts.js";
import { r as z } from "../engine/canvasFilter.js";
import { F as B, M as V, N as H, S as U, _ as W, c as G, k as K, m as ee, t as te, u as ne, v as re, y as q } from "../ui/pop.js";
import { a as J, r as Y } from "../ui/scroll.js";
import { t as X } from "../ui/portrait.js";
import { O as ie, T as ae, _ as oe, d as se, g as ce, n as le, o as ue, t as Z } from "../ui/canvasButtonsAndInputs.js";
import { A as de, Ht as fe, M as pe, Q as me, U as he, V as ge, _t as _e, kt as ve, rt as ye, vt as be, zt as xe } from "../ui/window.js";
import { bi as Se, ui as Ce, xi as we } from "../data/itemsAndEquipmentCatalog.js";
import { o as Te, t as Ee } from "../data/money.js";
import { a as De } from "../data/reward.js";
import { C as Oe } from "../data/cultivationFormulasCatalog.js";
import { i as ke, n as Ae } from "../core/nav.js";
import { _ as je, a as Me, c as Ne, d as Pe, f as Fe, g as Ie, h as Le, i as Re, l as ze, m as Be, n as Ve, o as He, p as Ue, r as We, s as Ge, t as Ke, u as qe, v as Je } from "../core/map.js";
import { t as Ye } from "../core/figure.js";
import { i as Xe } from "../core/pops.js";
import { _ as Ze, a as Qe, c as $e, d as et, f as tt, g as nt, h as rt, i as it, l as at, m as ot, n as st, o as ct, p as lt, r as ut, s as dt, t as ft, u as pt, v as mt } from "../core/worldMap.js";
import { _ as ht, c as gt, d as Q, h as _t, u as $ } from "../shared/parts.v4.js";
import { h as vt } from "../data/mainAndSideQuestsCatalog.js";
function yt() {
  return t({ mode: rt(), sheet: nt(), kind: `all`, query: `` });
}
var bt = e(D(), 1), xt = (e2) => _.list.runs.find((t2) => t2.map === e2), St = () => !p.short, Ct = { w: 0 }, wt = (e2) => _t() ? { x: $(e2, 7.6), y: $(e2, 6.5), h: $(e2, 30.7) } : { x: $(e2, 15), y: $(e2, 14), h: $(e2, 42) }, Tt = (e2) => e2.split(/( [–·] )/).map((e3, t2) => t2 % 2 ? e3 : e3.replaceAll(` `, ` `)).join(``);
function Et(e2, t2, n2, r2) {
  let i2 = new N(e2, { dir: `row`, align: `center`, justify: `center`, pad: [$(e2, 1.5), $(e2, 6), $(e2, 2), $(e2, 6)] }, `wm-pin-plate`, { r: I.pill, fill: `#ffffff`, drop: [[1.5, 3, M(0.22)]] });
  return i2.add(new V(e2, {}, { px: n2, weight: 800, color: L.title, align: `center` }, 1.2, 0, t2)).setWrap(r2), i2;
}
var Dt = class extends F {
  id;
  here;
  seen;
  medal;
  name = null;
  sub = null;
  size;
  constructor(e2, t2, n2) {
    let r2 = p.narrow, i2 = h.mapId === t2.id, a2 = tt(t2.id), o2 = St(), s2 = o2 ? r2 ? $(e2, 45) : 64 : r2 ? 52 : 64;
    super(e2, { dir: `col`, align: `center`, gap: o2 ? $(e2, r2 ? 4 : 6) : 2, maxW: o2 && r2 ? $(e2, 130) : 190, pad: [0, 0, o2 ? 4 : 0, 0] }), this.id = t2.id, this.here = i2, this.seen = a2, this.size = s2;
    let c2 = this.add(new F(e2, { w: s2, h: o2 ? s2 : s2 - (r2 ? 4 : 8) - 2 })), d2 = $e(t2.id) ? `sect/crest-${m.sect}` : `map/${t2.id}`;
    this.medal = c2.add(new Ve(e2, { abs: { x: 0, y: 0 } }, { size: s2, art: u(d2) ? l(d2) : ``, seen: a2, here: i2, ...o2 && { lock: Math.round(s2 * 0.52), glow: true } })), i2 && Re(c2, s2), !a2 && !o2 && (c2.add(new R(e2, r2 ? 16 : 22, `padlock`)).lay.abs = { r: -2, b: r2 ? 0 : 4 }), xt(t2.id) && (c2.add(new xe(e2, `an-tong-van`, r2 ? 16 : 20)).lay.abs = { r: -6, y: -6 });
    let f2 = { name: m.name, sect: m.sect, gender: m.appearance?.gender ?? `nam`, realm: m.realm ?? 0, ring: `realm` };
    if (i2 && c2.add(o2 && r2 ? new X(e2, { abs: { x: 0, y: 0 } }, { ...f2, size: s2 }) : new X(e2, { abs: { r: r2 ? -12 : -14, y: -12 } }, { ...f2, size: r2 ? 22 : 28 })), o2) {
      let i3 = a2 ? et(t2.id, true, false) : b.mapLevelRange(t2.id), o3 = r2 ? $(e2, 120) : 170;
      if (a2) {
        let n3 = Q(e2, r2 ? 14.8 : 19.5);
        Xe(this.name = this.add(new V(e2, {}, { ...B(n3, `#ffffff`, r2 ? 4 : 5), weight: 800, align: `center` }, 1.05, 0, b.map(t2.id))), n3, r2 ? $(e2, 126) : 186);
      }
      r2 ? this.sub = this.add(Et(e2, Tt(i3).replace(/ ([–·]) /g, ` $1
`), Q(e2, 9.5), o3)) : (this.sub = this.add(new V(e2, {}, { ...B(Q(e2, a2 ? 13.4 : 15.4), `#ffffff`, 4), weight: 800, align: `center` }, 1.02, 0, a2 ? Tt(i3) : Tt(i3).replace(/ – /g, ` –
`)))).setWrap(o3), this.onTap(() => n2(this));
      return;
    }
    if (this.add(new We(e2, {}, a2 ? b.map(t2.id) : `???`, i2 ? `gold` : a2 ? `` : `dim`, r2 ? 110 : void 0)), !r2) {
      let n3 = this.add(new V(e2, {}, { ...B(e2.fs(`xs`), `#ffffff`, 3), align: `center` }, 1.3, 0, Tt(et(t2.id, a2, false))));
      n3.setWrap(178), a2 || n3.c.setAlpha(0.85);
    }
    this.onTap(() => n2(this));
  }
}, Ot = class extends F {
  pins = [];
  pos;
  lines;
  lup = null;
  c0;
  g = { ox: 0, oy: 0, iw: 0, ih: 0 };
  cover;
  constructor(e2, t2, n2, r2, i2 = false) {
    super(e2, {}), this.cover = i2;
    let a2 = p.narrow;
    this.pos = st[t2].pos, this.add(new q(e2, { abs: { x: 0, y: 0 } }, l(st[t2].art), n2 ? { focus: [0.5, 0.5] } : { r: I.md })), this.c0 = ft[t2], this.c0 && u(`art/luopan`) && (this.lup = this.add(new j(e2, { abs: { x: 0, y: 0 } })), this.lup.src(`ui:luopan`, l(`art/luopan`)));
    let o2 = at(), s2 = this.pos, c2 = this.g;
    this.lines = this.add(new U(e2, { abs: { x: 0, y: 0 } }, (e3, t3) => {
      let n3 = (e4) => (c2.ox + e4 / 100 * c2.iw) * t3, r3 = (e4) => (c2.oy + e4 / 100 * c2.ih) * t3;
      for (let [i3, a3] of o2) {
        let o3 = s2[i3], c3 = s2[a3];
        if (!o3 || !c3) continue;
        let l2 = $e(i3) || $e(a3) || tt(i3) && tt(a3);
        e3.globalAlpha = l2 ? 0.85 : 0.45, e3.strokeStyle = l2 ? k.gold600 : k.navy800, e3.lineWidth = (l2 ? 2.5 : 2) * t3, e3.setLineDash(l2 ? [] : [1.4 * t3, 1.2 * t3]), e3.beginPath(), e3.moveTo(n3(o3[0]), r3(o3[1])), e3.lineTo(n3(c3[0]), r3(c3[1])), e3.stroke();
      }
    })), this.lines.update(JSON.stringify(m.visited ?? [])), a2 && !St() && this.add(new We(e2, { abs: { x: 12, y: 8 } }, lt().find((e3) => e3[0] === t2)?.[1] ?? ``));
    for (let n3 of ot(t2).sort((e3, t3) => Number(e3.id === h.mapId) - Number(t3.id === h.mapId))) this.pins.push(this.add(new Dt(e2, n3, r2)));
  }
  intrinsic() {
    for (let e2 of this.kids) e2.measure();
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  hereAt() {
    let e2 = this.pins.find((e3) => e3.here);
    return e2 ? [e2.x + e2.w / 2, e2.y + (St() ? e2.size / 2 : p.narrow ? 20 : 32)] : null;
  }
  sel = null;
  yieldSubs(e2) {
    let t2 = this.g, n2 = /* @__PURE__ */ new Map(), r2 = [];
    for (let i3 of this.pins) {
      if (!i3.sub) continue;
      let a3 = this.pos[i3.id] ?? [0, 0], o2 = i3.lay.gap ?? 0, s2 = i3.name;
      i3.sub.measure(), s2?.measure();
      let c2 = Math.max(i3.size, s2?.mw ?? 0), l2 = Math.max(60, Math.max(c2, i3.sub.mw) / 2 + 4), u2 = Math.min(e2 - l2, Math.max(l2, t2.ox + a3[0] / 100 * t2.iw)), d2 = t2.oy + a3[1] / 100 * t2.ih - i3.size / 2, f2 = d2 + i3.size + (s2 ? o2 + s2.mh : 0);
      n2.set(i3, [u2 - c2 / 2, d2, u2 + c2 / 2, f2]), r2.push([i3, [u2 - i3.sub.mw / 2, f2 + o2, u2 + i3.sub.mw / 2, f2 + o2 + i3.sub.mh]]);
    }
    let i2 = (e3) => e3.id === this.sel ? 3 : e3.here ? 2 : +!!e3.seen, a2 = $(this.root, 6);
    for (let [e3, t3] of r2.sort((e4, t4) => i2(t4[0]) - i2(e4[0]))) {
      let r3 = ![...n2].some(([n3, r4]) => n3 !== e3 && Math.min(t3[2], r4[2]) - Math.max(t3[0], r4[0]) > -a2 && Math.min(t3[3], r4[3]) - Math.max(t3[1], r4[1]) > -a2);
      if (e3.sub.shown = r3, r3) {
        let r4 = n2.get(e3);
        n2.set(e3, [Math.min(r4[0], t3[0]), r4[1], Math.max(r4[2], t3[2]), t3[3]]);
      }
    }
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.cover ? Math.max(n2, r2 * 1.5) : n2, a2 = this.cover ? i2 / 1.5 : r2;
    (i2 !== this.g.iw || a2 !== this.g.ih) && (Object.assign(this.g, { ox: (n2 - i2) / 2, oy: (r2 - a2) / 2, iw: i2, ih: a2 }), this.lines.update(`${JSON.stringify(m.visited ?? [])}|${n2}x${r2}`)), this.yieldSubs(n2);
    for (let e3 of this.kids) (e3 instanceof q || e3 === this.lines) && (e3.lay.w = n2, e3.lay.h = r2, e3.measure());
    if (this.lup && this.c0) {
      let e3 = this.g, t3 = this.c0[2] / 100 * e3.iw;
      this.lup.lay = { abs: { x: e3.ox + this.c0[0] / 100 * e3.iw - t3 / 2, y: e3.oy + this.c0[1] / 100 * e3.ih - t3 / 2 }, w: t3, h: t3 }, this.lup.measure();
    }
    for (let e3 of this.pins) {
      let t3 = this.pos[e3.id] ?? [0, 0], r3 = St() ? e3.size / 2 : p.narrow ? 20 : 32;
      e3.lay.w = void 0, e3.measure();
      let i3 = this.g, a3 = Math.max(60, e3.mw / 2 + 4), o2 = Math.min(n2 - a3, Math.max(a3, i3.ox + t3[0] / 100 * i3.iw));
      e3.lay.abs = { x: o2 - e3.mw / 2, y: i3.oy + t3[1] / 100 * i3.ih - r3 };
    }
    super.arrange(e2, t2, n2, r2);
  }
}, kt = class extends F {
  items;
  note = null;
  ww = -1;
  labels = [];
  constructor(e2, t2 = !p.narrow) {
    super(e2, { dir: `row`, align: `center`, gap: 14 }), this.items = this.add(new Ce(e2, { shrink: 0 }, { gap: 8, rowGap: 4, size: `shrink` }));
    let n2 = (t3) => new U(e2, { w: t3 === `road` ? 22 : 14, h: 14 }, (e3, n3, r2, i2) => {
      if (t3 === `road`) {
        e3.fillStyle = k.gold600, e3.fillRect(0, i2 / 2 - 1.25 * n3, r2, 2.5 * n3);
        return;
      }
      let a2 = r2 / 2, o2 = t3 === `here` ? a2 - n3 : a2, s2 = (t4, n4 = 0) => {
        e3.beginPath(), e3.arc(a2, a2 + n4, t4, 0, Math.PI * 2);
      };
      t3 === `here` ? Oe(e3, a2, a2, o2, n3) : (e3.fillStyle = M(0.3), s2(a2 + n3, 3 * n3), e3.fill(), e3.fillStyle = k.navy800, s2(a2 + n3), e3.fill()), e3.fillStyle = `#ffffff`, s2(o2), e3.fill();
      let c2 = o2 - 2 * n3;
      if (t3 !== `fog`) {
        let t4 = e3.createLinearGradient(0, a2 - c2, 0, a2 + c2);
        t4.addColorStop(0, k.jade400), t4.addColorStop(1, k.jade700), e3.fillStyle = t4;
      } else {
        let t4 = e3.createRadialGradient(a2, a2 - c2 * 0.36, 0, a2, a2 - c2 * 0.36, c2 * 1.69);
        t4.addColorStop(0, `#ffffff`), t4.addColorStop(0.72, `#dcdcdc`), e3.fillStyle = t4;
      }
      s2(c2), e3.fill();
    }, 4);
    for (let [t3, r2] of [[`here`, `ui.servers.here`], [`seen`, `ui.map.legendSeen`], [`fog`, `ui.map.legendFog`], [`road`, `ui.map.legendRoad`]]) {
      let i2 = this.items.add(new N(e2, { dir: `row`, align: `center`, gap: 5, pad: p.narrow ? [2, 8] : [4, 10] }, `mau-chip`, ge));
      i2.add(n2(t3)), this.labels.push([r2, i2.add(new V(e2, {}, { px: e2.fs(`xs`), weight: 700, color: L.body }, 1.45, 0, f(r2)))]);
    }
    if (t2) {
      let t3 = this.add(new F(e2, { dir: `row`, justify: `end`, grow: 1, shrink: 1 }));
      this.note = t3.add(new V(e2, {}, { px: e2.fs(`xs`), weight: 400, color: L.sub }, 1.45, 0, f(`ui.map.note`)));
    }
  }
  refreshLocale() {
    for (let [e2, t2] of this.labels) t2.text = f(e2);
    this.note && (this.note.text = f(`ui.map.note`)), this.ww = -1;
  }
  fit(e2) {
    if (e2 === this.ww) return;
    this.ww = e2, this.items.lay.w = void 0, this.items.measure();
    let t2 = this.items.mw;
    if (this.items.lay.w = Math.min(e2, t2), !this.note) return;
    let n2 = e2 - t2 - 14, r2 = n2 < 260;
    this.lay.dir = r2 ? `col` : `row`, this.lay.align = r2 ? `stretch` : `center`, this.lay.gap = r2 ? 4 : 14, this.note.setWrap(r2 ? e2 : n2);
  }
}, At = class {
  stops = [];
  constructor(e2, t2, n2, r2) {
    St() ? this.mau(e2, t2, n2, r2) : this.legacy(e2, t2, n2, r2);
  }
  legacy(e2, t2, r2, i2) {
    let o2 = e2.root, s2 = p.touch, c2 = p.dev === `tablet`, l2 = (n2) => ve(t2, () => {
      try {
        n2();
      } catch (t3) {
        e2.crash(t3);
      }
    }), u2 = null, f2 = null, g2 = null, v2 = null, y2 = false, b2 = new kt(o2), x2 = t2.add(new N(o2, { dir: `col`, align: `stretch` }, `map-well`, { r: I.md, fill: `rgba(255,255,255,0.6)`, inset: [[1, `rgba(20,30,60,0.05)`]] }));
    t2.add(b2);
    let S2 = null, C2 = ``, w2 = () => {
      let t3 = e2.inner();
      b2.fit(t3), b2.measure();
      let n2 = Math.max(120, i2() - b2.mh - 8);
      if (!s2) {
        let e3 = Math.min(t3 / 1.5, n2);
        return [t3, e3, e3 * 1.5, e3];
      }
      let r3 = c2 ? t3 : Math.max(t3, n2 * 1.5);
      return [t3, n2, r3, r3 / 1.5];
    }, T2 = (t3) => {
      let n2 = a[t3.id];
      n2 && (u2 = t3.id, E2(), f2 = ie(e2.scene, J(t3), (e3, t4, r3) => {
        g2 = e3, Lt(r3, e3, n2);
      }, { width: 330, place: `side` }));
    }, E2 = () => {
      for (let e3 of v2?.pins ?? []) e3.medal.set({ sel: e3.id === u2 });
    };
    e2.scene.data.set(`worldMap`, { pin: (e3) => {
      let t3 = v2?.pins.find((t4) => t4.id === e3);
      t3 && T2(t3);
    } });
    let D2 = () => {
      u2 && ee() !== f2 && (u2 = null, E2());
    };
    e2.scene.events.on(bt.Scenes.Events.POST_UPDATE, D2), this.stops.push(() => e2.scene.events?.off(bt.Scenes.Events.POST_UPDATE, D2));
    let O2 = x2.add(new Mt(o2, () => {
      let [e3, t3, n2, r3] = w2(), i3 = s2 ? n2 > e3 + 0.5 ? `x` : `y` : ``;
      return s2 && i3 !== C2 && (C2 = i3, O2.clear(), v2 = null, S2 = O2.add(new Y(o2, {}, { axis: i3, bar: false, content: { dir: i3 === `x` ? `row` : `col` } })), A2()), S2 && (S2.lay.w = e3, S2.lay.h = t3), v2 && (v2.lay.w = n2, v2.lay.h = r3), [e3, t3];
    }, () => {
      if (y2 || !S2 || !v2 || S2.max <= 0) return;
      y2 = true;
      let e3 = v2.hereAt(), t3 = S2;
      t3.axis === `x` ? t3.scrollTo(e3 ? e3[0] - t3.w / 2 : t3.max / 2) : t3.scrollTo(e3 ? e3[1] - t3.h / 2 : t3.max / 2);
    })), k2 = ``, A2 = (e3 = false) => {
      e3 || (G(), u2 = null, g2 = null, y2 = false);
      let t3 = S2 ? S2.content : O2;
      v2 && t3.remove(v2), v2 = t3.add(new Ot(o2, r2.sheet, s2, T2)), E2(), o2.dirty();
    };
    l2(() => {
      let e3 = JSON.stringify([r2.sheet, h.mapId, m.visited ?? [], _.list.runs.map((e4) => e4.map), m.name, m.realm, m.sect]);
      e3 !== k2 && (k2 = e3, n(() => {
        (C2 || !s2) && A2();
      }));
    });
    let j2 = d.locale;
    l2(() => {
      d.catalog;
      let e3 = d.locale;
      e3 !== j2 && (j2 = e3, n(() => {
        b2.refreshLocale(), (C2 || !s2) && A2(true), u2 && ee() === f2 && g2?.c.active && (g2.clear(), Lt(g2.root, g2, a[u2]));
      }));
    });
  }
  mau(e2, t2, r2, i2) {
    let o2 = e2.root, s2 = p.narrow, c2 = (e3) => $(o2, e3), l2 = wt(o2), u2 = (n2) => ve(t2, () => {
      try {
        n2();
      } catch (t3) {
        e2.crash(t3);
      }
    }), v2 = null, y2 = null, b2 = null, x2 = null, w2 = false, E2 = ``, D2 = null, O2 = new Nt(o2, s2 ? { w: c2(246), h: c2(24.5), px: Q(o2, 11.3) } : { w: c2(344), h: c2(40.5), px: Q(o2, 16.4) }, r2), k2 = Pt(o2, c2(s2 ? 30.7 : 43)), A2 = s2 ? l2.y + l2.h + c2(2) + c2(24.5) : 0;
    if (s2) {
      let e3 = t2.add(new F(o2, { dir: `col`, align: `stretch` }));
      e3.add(new F(o2, { dir: `row`, align: `center`, justify: `end`, h: l2.y + l2.h, pad: [l2.y, c2(8.3), 0, 0] })).add(k2), e3.add(new F(o2, { dir: `row`, justify: `center`, pad: [c2(2), 0, 0, 0] })).add(O2);
    }
    let j2 = s2 ? c2(8) + c2(95) + c2(8.7) + c2(47) + c2(11) : 0, M2 = t2.add(new F(o2, { dir: `col`, align: `stretch` })), P2 = s2 ? new Z(o2, { abs: { x: 0, y: 0 }, w: c2(32), h: c2(32) }, { variant: `line`, round: true, text: `›`, px: Q(o2, 18), tip: f(`ui.map.sheet`) }, () => {
      let e3 = D2;
      e3 && e3.scrollTo(Math.min(e3.max, e3.pos + e3.w * 0.7), true);
    }) : null;
    P2 && (P2.tapMin = 40);
    let I2 = M2.add(new Mt(o2, () => {
      let t3 = e2.inner(), n2 = Math.max(s2 ? c2(290) : 120, i2() - A2 - j2), r3 = s2 ? Math.max(t3, n2 * 1.5) : t3, a2 = s2 ? r3 / 1.5 : n2;
      if (!E2) {
        if (E2 = `x`, I2.clear(), x2 = null, s2) {
          let e3 = new jt(o2, {}, { axis: `x`, bar: false, content: { dir: `row` } });
          e3.hint = P2, D2 = I2.add(e3);
        }
        K2();
      }
      return D2 && (D2.lay.w = t3, D2.lay.h = n2), x2 && (x2.lay.w = r3, x2.lay.h = a2), [t3, n2];
    }, () => {
      if (w2 || !D2 || !x2 || D2.max <= 0) return;
      w2 = true;
      let e3 = x2.hereAt(), t3 = D2;
      t3.scrollTo(e3 ? e3[0] < t3.w - c2(60) ? 0 : e3[0] - t3.w / 2 : t3.max / 2);
    }));
    if (!s2) {
      let e3 = l2.y + l2.h / 2;
      M2.add(O2).lay.abs = { r: c2(165), y: e3 - c2(40.5) / 2 }, M2.add(k2).lay.abs = { r: c2(13.5), y: e3 - c2(43) / 2 };
    }
    let L2 = s2 ? t2.add(new F(o2, { dir: `col`, align: `stretch`, gap: c2(8.7), h: j2, pad: [c2(8), c2(6), c2(11), c2(6)] })) : null, R2 = a[h.mapId] && g.base ? () => {
      r2.mode = `area`;
    } : null, z2 = () => {
      if (!L2) return;
      L2.clear();
      let t3 = v2 ? a[v2] : void 0;
      t3 && It(o2, L2, t3, e2.inner() - c2(12), true, R2);
    }, B2 = () => {
      for (let e3 of x2?.pins ?? []) e3.medal.set({ sel: e3.id === v2 });
      x2 && x2.sel !== v2 && (x2.sel = v2, o2.dirty());
    }, V2 = (t3) => {
      let n2 = a[t3.id];
      if (!n2) return;
      v2 = t3.id, B2();
      let r3 = c2(370), i3;
      y2 = ne(e2.scene, J(t3), (e3, t4) => {
        e3.lay.w = r3, e3.lay.align = `stretch`, i3 = re(e3, t4), It(t4, b2 = e3.add(new N(t4, { dir: `col`, align: `stretch`, gap: c2(12), pad: c2(12) }, `wm-card-face`, { ...te, cloud: 0 })), n2, r3 - c2(24), false, null);
      }, r3, { align: `center`, dim: false, inFrame: true, placed: (...e3) => i3?.(...e3) });
    }, H2 = (e3) => {
      if (!s2) {
        V2(e3);
        return;
      }
      v2 = e3.id, B2(), z2();
    }, U2 = () => {
      let e3 = x2?.pins ?? [], t3 = C(T().split(`|`)[0])?.map;
      return ((t3 && t3 !== h.mapId && !S(t3) ? e3.find((e4) => e4.id === t3) : void 0) ?? e3.find((e4) => e4.here) ?? e3.find((e4) => tt(e4.id)) ?? e3[0])?.id ?? null;
    };
    e2.scene.data.set(`worldMap`, { pin: (e3) => {
      let t3 = x2?.pins.find((t4) => t4.id === e3);
      t3?.c.active && H2(t3);
    }, help: () => {
      k2.c.active && k2.tapNow();
    } });
    let W2 = () => {
      !s2 && v2 && ee() !== y2 && (v2 = null, b2 = null, B2());
    };
    e2.scene.events.on(bt.Scenes.Events.POST_UPDATE, W2), this.stops.push(() => e2.scene.events?.off(bt.Scenes.Events.POST_UPDATE, W2));
    let K2 = (e3 = false) => {
      e3 || (G(), w2 = false, s2 || (v2 = null, b2 = null));
      let t3 = D2 ? D2.content : I2;
      E2 && (x2 && t3.remove(x2), x2 = t3.add(new Ot(o2, r2.sheet, true, H2, !s2)), P2 && D2 && (P2.parent !== D2.content && D2.content.add(P2), D2.content.c.bringToTop(P2.c)), s2 && !(e3 && x2.pins.some((e4) => e4.id === v2)) && (v2 = U2()), B2(), z2(), o2.dirty());
    }, q2 = ``;
    u2(() => {
      let e3 = JSON.stringify([r2.sheet, h.mapId, m.visited ?? [], _.list.runs.map((e4) => e4.map), m.name, m.realm, m.sect]);
      if (O2.sync(r2.sheet), e3 === q2) return;
      let t3 = q2 && JSON.parse(q2)[0] === r2.sheet;
      q2 = e3, n(() => {
        E2 && K2(!!t3);
      });
    }), u2(() => {
      m.linhThach, n(z2);
    });
    let Y2 = d.locale;
    u2(() => {
      d.catalog;
      let e3 = d.locale;
      e3 !== Y2 && (Y2 = e3, n(() => {
        O2.sync(r2.sheet), E2 && K2(true), !s2 && v2 && ee() === y2 && b2?.c.active && (b2.clear(), It(b2.root, b2, a[v2], c2(370) - c2(24), false, null));
      }));
    });
  }
  drop() {
    G();
    for (let e2 of this.stops) e2();
    this.stops = [];
  }
}, jt = class extends Y {
  hint = null;
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.place();
  }
  place() {
    super.place();
    let e2 = this.hint, t2 = this.k;
    if (!e2 || e2.parent !== this.content) return;
    let n2 = this.pos + this.w - e2.w - $(this.root, 5), r2 = (this.content.kids.find((e3) => e3 instanceof Ot)?.pins ?? []).filter((t3) => t3.x < n2 + e2.w + 2 && t3.x + t3.w > n2 - 2).map((e3) => [e3.y - 2, e3.y + e3.h + 2]), i2 = (this.h - e2.h) / 2;
    for (let t3 = 0; t3 < this.h; t3 += 4) {
      let n3 = (t4) => t4 < 0 || t4 + e2.h > this.h || r2.some(([n4, r3]) => t4 < r3 && t4 + e2.h > n4);
      if (!n3(i2 + t3)) {
        i2 += t3;
        break;
      }
      if (!n3(i2 - t3)) {
        i2 -= t3;
        break;
      }
    }
    e2.c.setPosition(Math.round(n2 * t2), Math.round(i2 * t2)), e2.c.setVisible(this.pos + this.w < this.content.w - 0.5);
  }
}, Mt = class extends F {
  plan;
  after;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `center` }), this.plan = t2, this.after = n2;
  }
  intrinsic() {
    let [e2, t2] = this.plan();
    return super.intrinsic(), [e2, t2];
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.after();
  }
}, Nt = class extends N {
  tx;
  o;
  constructor(e2, t2, n2) {
    super(e2, { w: t2.w, h: t2.h, dir: `row`, align: `center` }, `wm-sheet-pill`, { ...A.white, r: I.pill }), this.o = t2;
    let r2 = (e3) => {
      let t3 = lt().map((e4) => e4[0]);
      n2.sheet = t3[(t3.indexOf(n2.sheet) + e3 + t3.length) % t3.length];
    }, i2 = (n3, i3) => {
      let a3 = this.add(new F(e2, { w: t2.h * 1.4, h: t2.h, dir: `row`, align: `center`, justify: `center`, shrink: 0 }));
      a3.add(new P(e2, {}, { px: t2.px * 1.35, weight: 900, color: L.title }, n3)), a3.onTap(() => r2(i3)), a3.tapMin = 40;
    };
    i2(`‹`, -1);
    let a2 = this.add(new F(e2, { grow: 1, shrink: 1, h: t2.h, dir: `row`, align: `center`, justify: `center` }));
    this.tx = a2.add(new P(e2, {}, { px: t2.px, weight: 800, color: L.title }, ``)), a2.onTap(() => {
      ke(this.scene, J(this), lt().map(([e3, t3, r3]) => ({ icon: r3.icon, label: t3, checked: e3 === n2.sheet, onTap: () => {
        n2.sheet = e3;
      } })), 260);
    }), a2.tapMin = 40, i2(`›`, 1);
  }
  sync(e2) {
    let t2 = lt().find((t3) => t3[0] === e2)?.[1] ?? ``;
    this.tx.text !== t2 && (this.tx.text = t2, H(this.tx, this.o.px, this.o.w - this.o.h * 2.8 - 8));
  }
};
function Pt(e2, t2) {
  let n2 = new he(e2, {}, f(`ui.win.mapFull`), [], t2);
  return n2.onTap(() => {
    ie(e2.scene, J(n2), (t3, n3, r2) => {
      t3.add(new P(r2, {}, { px: r2.fs(`lg`), weight: 800, color: L.title }, f(`ui.win.mapFull`))), t3.add(new kt(r2, true)).fit(ae(e2.scene, 360) - 28);
    }, { width: 360, tail: true });
  }), n2.tapMin = 40, n2;
}
var Ft = class extends Z {
  constructor(e2, t2, n2, r2, i2) {
    let a2 = (t3) => $(e2, t3), o2 = Qe(t2), s2 = m.linhThach ?? 0, c2 = $e(t2);
    super(e2, { w: n2, h: r2, minW: n2, shrink: 0 }, { variant: `line`, icon: i2 ? Ee.linhThach : `portal`, iconSize: a2(i2 ? 36 : 44), dims: { w: n2, h: r2, gap: a2(i2 ? 10 : 8) } }, () => {
      s2 < o2 ? de(e2.scene, J(this), s2, o2) : (G(), Ze(t2));
    });
    let l2 = this.add(new F(e2, { dir: `col`, align: `center`, shrink: 1, dy: -a2(1.5) }));
    l2.add(new P(e2, {}, { px: Q(e2, i2 ? 13.4 : 16.4), weight: 800, color: L.title }, f(`ui.map.teleport`))), o2 ? i2 ? l2.add(new P(e2, {}, { px: Q(e2, 17.8), weight: 800, color: s2 < o2 ? L.down : L.title }, Te(o2))) : l2.add(new fe(e2, {}, { amount: o2, have: s2, px: Q(e2, 18.5), pic: a2(22) })) : l2.add(new V(e2, {}, { px: Q(e2, i2 ? 11 : 13), weight: 800, color: k.jade600, align: `center` }, 1.15, 2, f(c2 ? `ui.kit.free` : `ui.npc.freeVip`))).setWrap(n2 * 0.62);
  }
};
function It(e2, t2, n2, i2, a2, o2) {
  let s2 = (t3) => $(e2, t3), u2 = tt(n2.id), d2 = h.mapId === n2.id, m2 = u2 ? ut(n2.id) : void 0, g2 = S(n2.id), _2 = xt(n2.id), v2 = $e(n2.id), y2 = s2(a2 ? 95 : 106), x2 = t2.add(new q(e2, { h: y2 }, l(c(n2.id)), { r: s2(a2 ? 6 : 8), focus: [0.5, 0.5], overlay: u2 ? void 0 : (e3, t3, n3) => {
    try {
      let r2 = e3.getImageData(0, 0, Math.round(t3), Math.round(n3));
      z(r2.data, `grayscale(1) brightness(0.85)`), e3.putImageData(r2, 0, 0);
    } catch {
    }
  } })), C2 = u2 ? b.map(n2.id) : b.mapLevelRange(n2.id), w2 = u2 ? v2 ? f(`ui.map.sonMon`) : b.mapLevelRange(n2.id) : f(`ui.map.legendFog`), T2 = x2.add(new F(e2, a2 ? { abs: { x: s2(14), y: 0 }, w: i2 - s2(28), h: y2, dir: `col`, justify: `center`, align: `start`, gap: s2(7) } : { abs: { x: 0, y: 0 }, w: i2, h: y2, dir: `col`, justify: `center`, align: `center`, gap: s2(7), pad: [0, s2(10)] })), E2 = i2 - s2(a2 && m2 ? 160 : 28), D2 = T2.add(new V(e2, {}, { ...B(Q(e2, a2 ? 22 : 27.7), `#ffffff`, 5), weight: 800, align: a2 ? `left` : `center` }, 1.12, 0, C2));
  H(D2, Q(e2, a2 ? 22 : 27.7), E2, 0.7), T2.add(new V(e2, {}, { ...B(Q(e2, a2 ? 15 : 20), a2 ? `#ffffff` : `#ffd24a`, 5), weight: 800, align: a2 ? `left` : `center` }, 1.15, 0, Tt(w2))).setWrap(E2);
  let O2 = d2 ? new oe(e2, {}, { text: f(`ui.servers.here`), color: k.jade600, icon: `flag-objective`, solid: true }) : g2 && !a2 ? new oe(e2, {}, { text: f(`ui.map.needLevel`, { level: g2 }), color: L.down, icon: `padlock`, solid: true }) : null;
  if (O2 && T2.add(new F(e2, { dir: `row`, pad: [s2(3), 0, 0, 0] })).add(O2), T2.measure(), a2) {
    if (_2) {
      let t3 = x2.add(new N(e2, { abs: { r: s2(6), y: s2(6) }, dir: `row`, align: `center`, gap: s2(3), pad: [s2(2), s2(7), s2(2), s2(3)] }, `wm-run-chip`, { r: I.pill, fill: `#ffffff`, drop: [[1.5, 3, M(0.22)]] }));
      t3.add(new xe(e2, `an-tong-van`, s2(20))), t3.add(new P(e2, {}, { px: Q(e2, 10), weight: 800, color: L.title }, _2.phase === `rally` ? f(`ui.tongVan.stateRally`) : f(`ui.tongVan.hp`, { pct: Math.round(_2.hp * 100) }))), (!g2 || d2) && (t3.onTap(() => dt(_2)), t3.tapMin = 40), t3.measure();
    }
    if (m2) {
      let t3 = x2.add(new F(e2, { abs: { r: s2(6), b: s2(6) }, dir: `row`, align: `center`, gap: s2(4) })), i3 = t3.add(new X(e2, {}, { mob: m2.id, size: s2(34), tone: `gold` }));
      i3.onTap(() => W(e2.scene, J(i3), b.monster(m2.id), f(`ui.map.boss`))), i3.tapMin = 40;
      let a3 = ct(n2.id).slice(0, 3).map((n3) => {
        let i4 = t3.add(new K(e2, {}, s2(28)));
        return i4.setIcon(r[n3]?.icon ?? ``), i4;
      });
      De(a3), t3.measure();
    }
  } else {
    if (_2) {
      let n3 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: 6 }));
      n3.add(new xe(e2, `an-tong-van`, 32));
      let r2 = n3.add(new F(e2, { dir: `col`, grow: 1, shrink: 1 }));
      r2.add(Se(e2, f(`ui.tongVan.title`))), r2.add(new P(e2, {}, { px: e2.fs(`sm`), weight: 700, color: L.title }, f(`ui.tongVan.guildTier`, { guild: _2.guild, tier: b.tongVanTier(_2.tier) }))), r2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 500, color: L.body }, _2.phase === `rally` ? f(`ui.tongVan.stateRally`) : f(`ui.tongVan.hp`, { pct: Math.round(_2.hp * 100) }))), (!g2 || d2) && n3.add(new Z(e2, {}, { size: p.row, variant: `line`, icon: `compass`, text: f(`ui.kit.goThere`) }, () => {
        G(), dt(_2);
      }));
    }
    if (m2) {
      me(t2, f(`ui.map.boss`));
      let i3 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: 10 }));
      i3.add(new X(e2, {}, { mob: m2.id, size: 54, tone: `gold` })), i3.add(new P(e2, { shrink: 1 }, { px: e2.fs(`md`), weight: 800, color: L.title }, b.monster(m2.id)));
      let a3 = ct(n2.id);
      if (a3.length) {
        let n3 = t2.add(new F(e2, { dir: `row`, gap: 6 }));
        De(a3.map((t3) => {
          let i4 = n3.add(new K(e2, {}, 46));
          return i4.setIcon(r[t3]?.icon ?? ``), i4;
        }));
      }
    }
  }
  let A2 = s2(a2 ? 47 : 46.5), j2 = s2(a2 ? 7 : 13);
  if (!d2 && !g2) {
    let r2 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: j2, h: A2 })), o3 = it() && u2, c2 = o3 ? a2 ? (i2 - j2) / 2 : s2(170) : 0;
    o3 && r2.add(new Ft(e2, n2.id, c2, A2, a2)), r2.add(new Z(e2, { w: i2 - c2 - (o3 ? j2 : 0), h: A2 }, { variant: `gold`, icon: `compass`, iconSize: s2(a2 ? 32 : 34), text: f(`ui.kit.goThere`), dims: { h: A2, w: i2 - c2 - (o3 ? j2 : 0) }, px: Q(e2, a2 ? 15.8 : 18.5) }, () => {
      G(), mt(n2.id, u2);
    }));
  } else if (a2) {
    let n3 = t2.add(new F(e2, { dir: `row`, align: `center`, justify: `center`, gap: s2(6), h: A2 }));
    g2 ? (n3.add(new R(e2, s2(22), `padlock`)), n3.add(new V(e2, { shrink: 1 }, { px: Q(e2, 13.4), weight: 800, color: L.down }, 1.2, 2, f(`ui.map.needLevel`, { level: g2 }))).setWrap(i2 - s2(40))) : o2 && n3.add(new Z(e2, { w: i2, h: A2 }, { variant: `line`, icon: `compass`, iconSize: s2(30), text: f(`ui.map.tabArea`), dims: { h: A2, w: i2 }, px: Q(e2, 15.8) }, o2));
  }
}
function Lt(e2, t2, n2) {
  let i2 = tt(n2.id), a2 = h.mapId === n2.id, o2 = i2 ? ut(n2.id) : void 0, s2 = S(n2.id), u2 = xt(n2.id), d2 = $e(n2.id), g2 = p.narrow, _2 = g2 ? 112 : 118, v2 = t2.add(new q(e2, { h: _2 }, l(c(n2.id)), { focus: [0.5, 0.5], overlay: (e3, t3, n3) => {
    if (!i2) try {
      let r2 = e3.getImageData(0, 0, Math.round(t3), Math.round(n3));
      z(r2.data, `grayscale(1) brightness(0.85)`), e3.putImageData(r2, 0, 0);
    } catch {
    }
    pe(e3, t3, n3);
  } })), y2 = v2.add(new F(e2, { abs: { x: 12, b: 10 }, dir: `col`, gap: 4 })), x2 = ae(t2.scene, 330) - 52;
  y2.add(new V(e2, {}, B(e2.fs(p.short ? `x3` : `xl`), `#ffffff`, 5), 1.15, 0, i2 ? b.map(n2.id) : `???`)).setWrap(x2), y2.add(new V(e2, {}, B(e2.fs(p.short ? `sm` : `xs`), `#ffffff`, 4), 1.3, 0, d2 ? f(`ui.map.sonMon`) : b.mapLevelRange(n2.id))).setWrap(x2);
  let C2 = a2 ? new oe(e2, {}, { text: f(`ui.servers.here`), color: k.jade600, icon: `flag-objective` }) : s2 ? new oe(e2, {}, { text: f(`ui.map.needLevel`, { level: s2 }), tone: `danger`, icon: `padlock` }) : null;
  if (C2 && y2.add(new F(e2, { dir: `row` })).add(C2), y2.measure(), v2.lay.h = Math.max(_2, y2.mh + 20), u2) {
    let n3 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: 6 }));
    n3.add(new xe(e2, `an-tong-van`, 32));
    let r2 = n3.add(new F(e2, { dir: `col`, grow: 1, shrink: 1 }));
    r2.add(Se(e2, f(`ui.tongVan.title`))), r2.add(new P(e2, {}, { px: e2.fs(`sm`), weight: 700, color: L.title }, f(`ui.tongVan.guildTier`, { guild: u2.guild, tier: b.tongVanTier(u2.tier) }))), r2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 500, color: L.body }, u2.phase === `rally` ? f(`ui.tongVan.stateRally`) : f(`ui.tongVan.hp`, { pct: Math.round(u2.hp * 100) }))), (!s2 || a2) && n3.add(new Z(e2, {}, { size: p.row, variant: `line`, icon: `compass`, text: f(`ui.kit.goThere`) }, () => {
      G(), dt(u2);
    }));
  }
  if (o2) {
    me(t2, f(`ui.map.boss`));
    let i3 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: 10 }));
    i3.add(new X(e2, {}, { mob: o2.id, size: g2 ? 44 : 54, tone: `gold` })), i3.add(new P(e2, { shrink: 1 }, { px: e2.fs(`md`), weight: 800, color: L.title }, b.monster(o2.id)));
    let a3 = ct(n2.id);
    if (a3.length) {
      let n3 = t2.add(new F(e2, { dir: `row`, gap: 6 })), i4 = a3.map((t3) => {
        let i5 = n3.add(new K(e2, {}, g2 ? 40 : 46));
        return i5.setIcon(r[t3]?.icon ?? ``), i5;
      });
      De(i4);
    }
  }
  if (!a2 && !s2) {
    let r2 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: 6 })), a3 = null, o3 = null;
    if (it() && i2) {
      let t3 = Qe(n2.id), i3 = m.linhThach ?? 0, s4 = o3 = r2.add(new Z(e2, {}, { size: p.short ? `lg` : p.ctl, variant: `line`, icon: `portal`, text: f(`ui.map.teleport`) }, () => {
        i3 < t3 ? de(e2.scene, J(s4), i3, t3) : (G(), Ze(n2.id));
      }));
      t3 ? r2.add(new fe(e2, {}, { amount: t3, have: i3, size: `sm` })) : a3 = r2.add(new V(e2, { shrink: 0 }, { px: e2.fs(`sm`), weight: 700, color: k.jade600 }, 1.2, 2, f(d2 ? `ui.kit.free` : `ui.npc.freeVip`)));
    }
    r2.add(new F(e2, { grow: 1 }));
    let s3 = r2.add(new Z(e2, {}, { size: p.short ? `lg` : p.ctl, variant: `gold`, icon: `compass`, text: f(`ui.kit.goThere`) }, () => {
      G(), mt(n2.id, i2);
    }));
    a3 && o3 && (o3.measure(), s3.measure(), a3.setWrap(Math.max(48, ae(t2.scene, 330) - 28 - o3.mw - s3.mw - 18)));
  }
}
function Rt(e2, t2, n2, r2 = 34) {
  if (t2.nv) return Vt(e2, t2, n2, r2);
  let i2 = new se(e2, {}, { title: t2.name, sub: t2.sub, value: t2.n > 1 ? `×${t2.n}` : void 0, highlight: t2.boss, chevron: true }, n2), a2 = i2.add(new X(e2, {}, { mob: t2.mob, size: r2, tone: t2.boss ? `navy` : `blue` }));
  return i2.kids.splice(i2.kids.indexOf(a2), 1), i2.kids.splice(1, 0, a2), i2;
}
var zt = `#e4e7ed`, Bt = (e2) => e2.split(` · `).map((e3) => e3.replace(/ /g, ` `)).join(` · `);
function Vt(e2, t2, n2, r2 = 34) {
  let a2 = t2.boss || !!i[t2.mob]?.elite, o2 = Bt(t2.sub), s2 = b.monster(t2.mob), c2 = new X(e2, {}, { mob: t2.mob, size: r2, tone: t2.boss ? `navy` : `blue` }), l2 = new _e(e2, {}, { lead: c2, title: a2 ? s2 : o2, sub: a2 ? o2 : s2, value: f(t2.over ? `ui.map.nvOver` : t2.easy ? `ui.map.nvEasy` : `ui.map.nvFit`), valueColor: t2.over ? Me.boss : t2.easy ? L.sub : Me.quest, highlight: !t2.over && !t2.easy, chevron: true, wrap: true }, n2);
  return l2.value.style({ px: e2.fs(`sm`) }), l2;
}
var Ht = class {
  stops = [];
  constructor(e2, t2, r2, i2, c2) {
    let l2 = e2.root, u2 = a[h.mapId], d2 = (n2) => ve(t2, () => {
      try {
        n2();
      } catch (t3) {
        e2.crash(t3);
      }
    });
    d2(() => {
      h.epoch, n(() => ze(h.mapId));
    });
    let m2 = !p.short, _2 = _t(), b2 = m2 && _2, S2 = (e3) => $(l2, e3);
    if (!u2 || !g.base) {
      let e3 = t2.add(new ue(l2, m2 ? { pad: [S2(_2 ? 44 : 64), 0, 0, 0] } : {}, { icon: `treasure-map`, title: f(u2 ? `ui.map.areaLoading` : `ui.map.areaNone`) }));
      u2 || e3.act.add(new Z(l2, {}, { size: p.ctl, variant: `soft`, icon: `world`, text: f(`ui.map.tabWorld`) }, c2));
      return;
    }
    let C2 = p.touch, w2 = p.narrow, T2 = () => {
      let e3 = wt(l2);
      return [0, 0, e3.x + Ct.w + 4, e3.y + e3.h + 4];
    }, D2 = () => m2 ? _2 ? { pin: S2(11.4), plateH: S2(15), font: S2(9.5), side: false, reach: S2(20), avoid: T2(), me: g.me ? `(${Math.floor(g.me.x)},${Math.floor(g.me.y)})` : void 0 } : { pin: S2(19), plateH: S2(25), font: S2(17.5) * O(17.5), side: true, reach: S2(24), avoid: T2() } : void 0, k2 = !w2 && !m2, A2 = (e3, t3) => (k2 && e3.trail.add(new Z(l2, {}, { size: p.row, variant: `line`, icon: `sprint`, tip: f(`ui.kit.goThere`) }, t3)), e3), j2 = (e3, t3) => {
      let n2 = me(e3, t3, void 0, b2 ? { px: Q(l2, 15.8), pip: S2(9.4) } : _2 ? { px: Q(l2, 11), pip: S2(7) } : void 0);
      return m2 && (n2.kids.at(-1).shown = false), e3.add(new F(l2, { dir: `col`, align: `stretch` }));
    }, M2 = (e3, t3) => {
      if (m2) return e3;
      let n2 = e3.add(new N(l2, { abs: { x: t3, b: 0 }, h: 1 }, `map-row-line`, { r: 0, fill: zt })), r3 = e3.arrange.bind(e3);
      return e3.arrange = (e4, i3, a2, o2) => {
        n2.lay.w = Math.max(0, a2 - t3), n2.measure(), r3(e4, i3, a2, o2);
      }, e3;
    }, P2 = (e3) => {
      e3.kids.forEach((t3, n2) => {
        let r3 = t3.kids.find((e4) => e4 instanceof N && e4.lay.abs?.b === 0 && e4.lay.h === 1);
        r3 && (r3.shown = n2 < e3.kids.length - 1);
      });
    }, I2 = (e3) => (b2 ? (e3.ti.style({ px: Q(l2, 13.4), weight: 800 }), e3.sb?.style({ px: Q(l2, 12), weight: 500 }), e3.lay.pad = [S2(2), S2(4)], e3.lay.minH = S2(43.3), e3.lay.gap = S2(10)) : _2 && !m2 && (e3.ti.style({ px: Q(l2, 9.2), weight: 800 }), e3.sb?.style({ px: Q(l2, 8.5), weight: 500 }), e3.lay.pad = [1, 6]), e3), L2 = [], R2 = [], z2 = [], H2 = /* @__PURE__ */ new Map(), U2 = (e3) => {
      for (let [t3, n2] of H2) n2.c.active && n2.set({ highlight: t3 === e3 });
    }, W2 = new Ke(l2, {}, { touch: C2, cover: m2, flat: m2, look: D2, pick: (e3, t3) => je(R2, W2.geo(), e3, t3, D2()?.reach), onHover: (e3) => U2(e3?.key ?? W2.focus), onTap: (e3, t3, n2) => {
      if (e3 && C2 && W2.hover !== e3.key) {
        W2.hover = e3.key, U2(e3.key), W2.live();
        return;
      }
      if (e3) return Fe(e3);
      let r3 = W2.geo();
      r3 && Je(u2, r3, t3, n2);
    } }), G2 = { chips: null, list: null, width: () => 170, find: null, searchRow: null, clear: null }, K2 = (e3, t3) => {
      let n2 = e3.root, i3 = e3.add(new F(n2, { dir: `row`, align: `center`, gap: 4 }));
      return G2.find = i3.add(new we(n2, { grow: 1, shrink: 1 }, { size: `sm`, icon: `magnifying-glass`, placeholder: f(`ui.map.searchNpc`), maxlength: 48, value: r2.query, onInput: (e4) => {
        r2.query = e4;
      }, ...t3 ? { h: t3, fs: `xl` } : {} })), G2.clear = i3.add(new Z(n2, {}, { size: p.row, variant: `soft`, icon: `broom`, tip: f(`ui.map.clearSearch`) }, () => {
        r2.query = ``;
      })), G2.searchRow = i3, i3;
    }, ee2 = () => {
    }, te2 = () => {
    };
    if (!m2) {
      let n2 = ye(l2, `footprint`, f(C2 ? `ui.map.areaTap` : `ui.map.areaClick`));
      n2.shown = !w2;
      let r3 = new Y(l2, { shrink: 0 }, { content: { dir: `col`, align: `stretch`, gap: _2 ? S2(5) : 8 }, max: () => 99999 });
      G2.chips = r3.content.add(new F(l2, { dir: `col`, align: `stretch` })), r3.pin(K2(r3.content, _2 ? S2(22.5) : void 0)), G2.list = r3.content.add(new F(l2, { dir: `col`, align: `stretch`, gap: _2 ? S2(3) : 8 })), G2.width = () => r3.w || r3.lay.w || 170, te2 = () => r3.toStart(), t2.add(new Wt(l2, () => {
        let t3 = e2.inner(), r4 = Math.max(C2 ? 170 : 260, (w2 ? 0.3 : 0.38) * t3), a2 = i2(), o2 = C2 && a2 > t3;
        n2.measure();
        let s2 = n2.shown ? n2.mh + 4 : 0;
        if (o2) {
          let e3 = Math.round(Math.min(t3 * u2.h / u2.w, a2 * 0.6));
          return { col: o2, view: [t3, e3], side: [t3, Math.max(80, a2 - e3 - s2 - (n2.shown ? 4 : 8))] };
        }
        let c3 = (a2 - s2) * u2.w / u2.h, l3 = p.short ? r4 : Math.min(Math.max(k2 ? 260 : 170, t3 - 8 - c3), Math.max(r4, t3 * 0.5));
        return { col: o2, view: [t3 - l3 - 8, a2 - s2], side: [l3, a2] };
      }, W2, n2, r3));
    } else if (_2) {
      let n2 = () => Math.round(e2.inner() * u2.h / u2.w);
      t2.add(new Ut(l2, () => [e2.inner(), n2()], [W2]));
      let a2 = t2.add(new Ut(l2, () => [e2.inner(), Math.max(80, i2() - n2())], [], { dir: `col`, align: `stretch`, gap: S2(4.5), pad: [S2(9), S2(7.6), 0, S2(7.6)] }));
      G2.chips = a2.add(new F(l2, { dir: `col`, align: `stretch` }));
      let o2 = K2(a2, S2(31.4));
      o2.shown = !!r2.query;
      let s2 = a2.add(new Y(l2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: S2(4), pad: [0, 0, S2(8), 0] } }));
      G2.list = s2.content, G2.width = () => e2.inner() - S2(15.2), te2 = () => s2.toStart();
    } else {
      let n2 = t2.add(new Ut(l2, () => [e2.inner(), i2()], [W2])), a2 = n2.add(new Z(l2, { abs: { x: S2(15), b: S2(14) } }, { variant: `line`, icon: `checklist`, iconSize: S2(30), text: ` `, dims: { h: S2(41), pad: [0, S2(18), 0, S2(14)], gap: S2(12) }, px: Q(l2, 17.5) }, () => s2()));
      ee2 = (e3) => {
        a2.set({ text: f(`ui.map.list`, { n: e3 }) });
      };
      let o2 = n2.add(new V(l2, { abs: { r: S2(16), b: S2(16) } }, B(Q(l2, 25.7), `#ffffff`, 5), 1.1, 0, ``));
      d2(() => {
        let e3 = g.me;
        o2.text = e3 ? `(${Math.floor(e3.x)},${Math.floor(e3.y)})` : ``, o2.shown = !!e3;
      });
      let s2 = () => {
        ie(e2.scene, J(a2), (e3, t3, n3) => {
          G2.chips = e3.add(new F(n3, { dir: `col`, align: `stretch` })), K2(e3), G2.searchRow.shown = Le(L2).length > 0, G2.clear.shown = !!r2.query, G2.list = e3.add(new F(n3, { dir: `col`, align: `stretch`, gap: 8 })), G2.width = () => e3.w || 330, re2 = ``, X2();
        }, { width: 380, tail: true });
      };
      e2.scene.data.set(`areaMap`, { list: s2 });
    }
    let ne2 = () => !!G2.list?.c.active, re2 = ``, q2 = [], X2 = () => {
      if (!ne2()) return;
      let t3 = G2.list.root, n2 = s(r2.query), i3 = Ie(L2), a2 = Le(R2), c3 = qe(z2), l3 = L2.length > 12, u3 = b2 ? S2(32.5) : _2 ? S2(26) : w2 ? 34 : 36, d3 = b2 ? S2(10) : _2 ? S2(6) : w2 ? 6 : 8, p2 = (e3) => n2 ? e3 === `npc` : !l3 || r2.kind === `all` || r2.kind === e3, h2 = G2.list, g2 = G2.chips;
      if (h2.clear(), g2.clear(), H2.clear(), q2.length = 0, g2.shown = l3 || b2, l3 || b2) {
        let a3 = b2 ? g2.add(new F(t3, { dir: `row`, align: `start`, gap: S2(5.4) })) : g2, o2 = a3.add(new Ce(t3, b2 ? { grow: 1, shrink: 1 } : {}, { width: b2 ? () => G2.width() - S2(38) : G2.width, gap: b2 ? S2(5.4) : _2 ? S2(3.5) : 4, rowGap: 4 })), s2 = { all: m2 ? void 0 : `checklist`, npc: m2 ? `person` : `chat-bubble`, camp: `crossed-swords`, portal: `portal` };
        if (l3) {
          for (let [e3, a4, l4] of Ue(L2, Le(L2).length, c3.length, i3.length)) if (l4) {
            let i4 = o2.add(new le(t3, _2 && !m2 ? { minW: S2(70) } : {}, { text: a4, icon: s2[e3], size: `sm`, on: n2 ? e3 === `npc` : r2.kind === e3, count: l4 }, () => {
              r2.kind = e3, r2.query = ``;
            }));
            b2 ? (gt(i4, { h: S2(31.4), px: Q(t3, 12.4), icon: S2(21), pad: S2(13), gap: S2(6) }), i4.tapMin = 40) : _2 && gt(i4, { h: S2(19), px: Q(t3, 8.2), icon: S2(12), pad: S2(5), gap: S2(4) });
          }
        }
        if (b2) {
          let n3 = G2.searchRow, i4 = a3.add(new Z(t3, { w: S2(32.5), h: S2(32.5), shrink: 0 }, { variant: `line`, round: true, icon: `magnifying-glass`, iconSize: S2(22), tip: f(`ui.map.searchNpc`), selected: !!n3?.shown }, () => {
            n3 && (n3.shown = !n3.shown, i4.set({ selected: n3.shown }), n3.shown ? G2.find?.focus() : r2.query = ``, t3.dirty());
          }));
          i4.tapMin = 40, e2.scene.data.set(`areaMap`, { list: () => i4.tapNow() });
        }
      }
      if (i3.length && p2(`portal`)) {
        let e3 = j2(h2, f(`ui.map.portals`));
        for (let n3 of i3) M2(I2(A2(e3.add(new _e(t3, {}, { icon: `portal`, iconSize: b2 ? u3 : _2 ? S2(24) : w2 ? 30 : 36, title: n3.name, sub: n3.sub, muted: n3.locked, chevron: !k2, wrap: true }, () => Fe(n3))), () => Fe(n3))), u3 + d3);
        P2(e3);
      }
      if (a2.length && p2(`npc`)) {
        let e3 = j2(h2, f(`ui.map.npcs`));
        for (let r3 of a2) {
          let i4 = r3.target?.npc, s2 = vt(), c4 = i4 ? new Ye(t3, {}, E(o(i4, s2), s2), { size: u3, look: `gem`, h: b2 ? u3 * 1.4 : _2 ? S2(37) : w2 ? 48 : 52, crop: 0.55 }) : void 0, l4 = M2(I2(A2(e3.add(new _e(t3, {}, { lead: c4, title: r3.name, sub: r3.sub, value: r3.mark || void 0, valueColor: Me.quest, highlight: W2.focus === r3.key, chevron: !k2, wrap: true }, () => Fe(r3))), () => Fe(r3))), u3 + d3);
          H2.set(r3.key, l4), C2 || (l4.c.on(`pointerover`, () => {
            W2.focus = r3.key, U2(r3.key), W2.live();
          }), l4.c.on(`pointerout`, () => {
            W2.focus = n2 && a2.length === 1 ? a2[0].key : null, U2(W2.focus), W2.live();
          }));
        }
        P2(e3);
      }
      if (n2 && !a2.length && h2.add(new ue(t3, {}, { icon: `magnifying-glass`, title: f(`ui.map.noNpcFound`) })), z2.length && p2(`camp`)) {
        let e3 = j2(h2, f(`ui.map.camps`));
        for (let n3 of c3) {
          let r3 = e3.add(M2(Rt(t3, n3, () => Fe(Be(n3, z2)), b2 ? u3 : _2 ? S2(26) : void 0), u3 + d3));
          r3 instanceof _e ? I2(r3) : b2 ? (r3.title.style({ px: Q(t3, 13.4), weight: 800 }), r3.sub.style({ px: Q(t3, 12), weight: 500 }), r3.lay.pad = [S2(2), S2(4)], r3.lay.minH = S2(43.3)) : _2 && (r3.title.style({ px: Q(t3, 9.2), weight: 800 }), r3.sub.style({ px: Q(t3, 8.5), weight: 500 }), r3.lay.pad = [1, 6]), n3.ends && q2.push([r3, n3]);
        }
        P2(e3);
      }
      ae2();
    }, ae2 = () => {
      for (let [e3, t3] of q2) e3.c.active && (e3.sub.text = f(`ui.map.flSub`, { time: v(y(t3.ends, x.sec)) }));
    }, oe2 = 0, se2 = null, ce2 = ``;
    d2(() => {
      let e3 = a[h.mapId], t3 = e3 && Ge(e3.id) || g.base;
      L2 = Ne(e3), z2 = Pe(L2);
      let i3 = s(r2.query), o2 = i3.split(/\s+/).filter(Boolean), c3 = Le(L2).filter((e4) => o2.every((t4) => s(`${e4.name} ${e4.sub ?? ``}`).includes(t4))), l3 = new Set(c3.map((e4) => e4.key));
      R2 = i3 ? L2.filter((e4) => e4.kind !== `npc` || l3.has(e4.key)) : L2, G2.find?.c.active && (G2.find.value = r2.query), G2.searchRow?.c.active && !b2 && (G2.searchRow.shown = Le(L2).length > 0), G2.clear?.c.active && (G2.clear.shown = !!r2.query);
      let u3 = `${e3?.id}|${i3}|${c3.map((e4) => e4.key).join(`,`)}`;
      u3 !== ce2 && (ce2 = u3, W2.hover = null, W2.focus = i3 && c3.length === 1 ? c3[0].key : null, te2()), ee2(L2.length), t3 !== se2 && (se2 = t3, oe2++), He.loaded;
      let d3 = JSON.stringify(L2.map((e4) => [e4.key, e4.name, e4.sub, e4.mark, e4.locked, Math.round(e4.x * 10), Math.round(e4.y * 10)]));
      n(() => W2.data(e3, t3, R2, `${e3?.id}|${oe2}|${He.loaded}|${d3}|${i3}`));
      let f2 = `${d3}|${r2.kind}|${i3}`;
      f2 !== re2 && (re2 = f2, n(X2));
    }), d2(() => {
      g.me, g.dest, g.players, g.monsters, n(() => W2.live());
    }), d2(() => {
      x.sec, n(ae2);
    });
  }
  drop() {
    for (let e2 of this.stops) e2();
    this.stops = [];
  }
}, Ut = class extends F {
  plan;
  fill;
  constructor(e2, t2, n2, r2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, ...r2 }), this.plan = t2, this.fill = n2;
    for (let e3 of n2) this.add(e3);
  }
  intrinsic() {
    let [e2, t2] = this.plan();
    this.lay.w = e2, this.lay.h = t2;
    for (let n2 of this.fill) n2.lay.w = e2, n2.lay.h = t2;
    return super.intrinsic();
  }
}, Wt = class extends F {
  plan;
  view;
  hint;
  side;
  built = false;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { dir: `row`, align: `start`, gap: 8 }), this.plan = t2, this.view = n2, this.hint = r2, this.side = i2;
  }
  intrinsic() {
    let e2 = this.plan();
    if (!this.built) {
      if (this.built = true, e2.col) this.lay = { dir: `col`, align: `stretch`, gap: this.hint.shown ? 4 : 8 }, this.add(this.view), this.add(this.hint), this.add(this.side);
      else {
        let e3 = this.add(new F(this.root, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 }));
        e3.add(this.view), e3.add(this.hint), this.add(this.side);
      }
    }
    return this.view.lay.w = e2.view[0], this.view.lay.h = e2.view[1], this.side.lay.w = e2.side[0], e2.side[1] ? this.side.lay.h = e2.side[1] : delete this.side.lay.h, super.intrinsic();
  }
}, Gt = (e2) => e2 === `area` && a[h.mapId] ? b.map(h.mapId) : f(`ui.win.mapFull`), Kt = { id: `map`, title: () => Gt(`area`), icon: `treasure-map`, width: 920, tall: true, phoneFrame: 634, get bleed() {
  return !p.short;
}, make: Jt }, qt = class extends F {
  win;
  tall;
  constructor(e2, t2, n2, r2 = () => false) {
    super(e2, { dir: `col`, align: `stretch`, gap: n2 }), this.win = t2, this.tall = r2;
  }
  intrinsic() {
    if (p.touch || !p.short) {
      let e2 = this.win.bodyMax(), t2 = this.tall();
      this.lay.h = t2 ? void 0 : e2, this.lay.minH = t2 ? e2 : void 0;
    }
    return super.intrinsic();
  }
};
function Jt(e2) {
  let t2 = e2.root, r2 = yt(), i2 = !p.short;
  e2.bindTitle(() => Gt(r2.mode)), e2.onOpen(() => w(`tongVanList`, {}), 1e4);
  let a2 = e2.body.content.add(new qt(t2, e2, i2 ? 0 : 8, () => i2 && p.narrow && r2.mode === `world`)), o2 = i2 ? a2.add(new F(t2, { dir: `col`, align: `stretch`, grow: 1 })) : null, s2 = wt(t2), c2 = i2 && _t() ? 5 : 2, l2 = a2.add(new F(t2, { dir: `row`, align: `center`, justify: `between`, gap: 8, ...i2 && { abs: { x: s2.x - 2, y: s2.y - c2 } } })), u2 = l2.add(new ce(t2, {}, { items: pt(), value: r2.mode, rule: false }, (e3) => {
    r2.mode = e3;
  })), d2 = $(t2, _t() ? 2.5 : 15);
  i2 && (u2.gapX = d2);
  let m2 = () => {
    if (!i2) return;
    _t() && ht(u2, Q(t2, 11), s2.h, { icon: $(t2, 21), gap: $(t2, 5) });
    let e3 = u2.kids.find((e4) => e4 instanceof Y), n2 = e3?.content.kids ?? [];
    e3 && c2 !== 2 && (e3.content.lay.pad = [c2, 2, c2, 2]);
    let r3 = 0;
    for (let e4 of n2) e4.measure(), r3 += e4.mw, _t() && (e4.tapMin = 40);
    u2.lay.w = r3 + d2 * Math.max(0, n2.length - 1) + 4 + 1, Ct.w = u2.lay.w;
  };
  m2();
  let h2 = i2 ? null : l2.add(new Ae(t2, {}, { options: lt().map(([e3, t3]) => [e3, t3]), value: r2.sheet, label: f(`ui.map.sheet`), width: 240 }, (e3) => {
    r2.sheet = e3;
  })), g2 = o2 ?? a2.add(new F(t2, { dir: `col`, align: `stretch`, gap: 8 })), _2 = () => i2 ? e2.bodyMax() : (l2.measure(), e2.bodyMax() - l2.mh - 8), v2 = ``, y2 = /* @__PURE__ */ new Map();
  e2.watch(() => {
    let a3 = r2.mode;
    u2.items = pt(), m2(), h2 && (h2.options = lt().map(([e3, t3]) => [e3, t3]), h2.shown = a3 === `world`, h2.value = r2.sheet), u2.value = a3, a3 !== v2 && n(() => {
      let n2 = v2 ? y2.get(v2) : void 0;
      n2 && (n2.pos = e2.body.pos, n2.n.shown = false, n2.nap.sleep(), G()), v2 = a3;
      let o3 = y2.get(a3);
      if (o3) {
        o3.n.shown = true, o3.nap.wake(), e2.body.restore(o3.pos);
        return;
      }
      let s3 = g2.add(new F(t2, { dir: `col`, align: `stretch`, gap: i2 ? 0 : 8 })), c3 = new be(e2.scene, null);
      y2.set(a3, { n: s3, pos: 0, nap: c3, pane: c3.run(() => a3 === `area` ? new Ht(e2, s3, r2, _2, () => {
        r2.mode = `world`;
      }) : new At(e2, s3, r2, _2)) }), e2.body.toStart();
    });
  }), e2.onDispose(() => {
    for (let e3 of y2.values()) e3.pane.drop(), e3.nap.drop();
    y2.clear();
  });
}
export { Kt as win };
