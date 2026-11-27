// Thiên Kiếp Lục — src/game/windows/Ranks.js
import { U as e } from "../core/client.js";
import { t } from "../data/maps.js";
import { lt as n } from "../data/tinhVuc.js";
import { s as r } from "../core/settings.js";
import { _ as i, v as a } from "../core/i18nTranslator.js";
import { r as o, t as s } from "../core/gameSessionStore.js";
import { t as c } from "../core/responsiveUiScaler.js";
import { S as l, k as u, nt as d, p as f, r as p, v as m, x as h } from "../hud/BossDamageRankingHud.js";
import { t as g } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { n as _, t as v } from "../engine/motion.js";
import { Q as y, a as b, ct as x, i as S, n as C, r as w, rt as T } from "../ui/canvasFlexLayoutNode.js";
import { r as E } from "../ui/parts.js";
import { I as D, M as O, _ as k, d as A, f as j, p as M, v as N } from "../ui/layout.js";
import { M as P, _ as F, i as I } from "../ui/pop.js";
import { t as ee } from "../ui/fonts.js";
import { c as L, h as R, n as te, p as ne, r as z, t as B, u as V } from "../engine/fx.js";
import { h as H, v as U } from "../ui/portrait.js";
import { M as W, _ as G } from "../ui/canvasButtonsAndInputs.js";
import { t as re } from "../ui/factionMark.js";
import { n as ie } from "../ui/pct.js";
import { i as ae, r as oe, t as se } from "../core/rankBoard.js";
import { a as K, i as q, l as J, o as ce, r as le, s as Y } from "../core/hubSurface.js";
import { i as ue } from "../ui/actCard.js";
import { t as de } from "../core/rankBadge.js";
import { t as fe } from "../core/vucFlag.js";
var pe = { halo: y.navy900, stroke: 4, shadowY: 1 }, me = `#ffe06a`, he = `#8ec8ff`, ge = `#ff8a8a`, X = 4, _e = class extends w {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, pad: [0, 7], shrink: 0 }), this.add(new S(e2, { abs: { x: 0, y: 0 } }, `feed-pill`, { r: T.pill, fill: y.gold300 })), this.add(new C(e2, {}, { px: n2, weight: 800, color: y.ink900 }, t2));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[0];
    i2.lay.w = n2, i2.lay.h = r2, i2.measure(), super.arrange(e2, t2, n2, r2);
  }
}, ve = class extends w {
  mv = new z(this);
  qmv = null;
  out = false;
  sig = ``;
  n = 0;
  key;
  constructor(e2, t2, n2) {
    super(e2, n2), this.key = t2;
  }
};
function ye(r2, o2) {
  let c2 = a.narrow, d2 = a.short, _2 = c2 && !d2, v2 = () => c2 || d2 ? 2 : 4, b2 = (e2, t2) => {
    let n2 = e2.y + e2.h + 6;
    return Math.min(e2.x + e2.w, M(1e4, n2, n2 + t2, 8)[1]);
  }, x2 = (e2) => d2 ? 340 : !e2 || !_2 ? u() ? 420 : 360 : b2(e2, v2() * 30) - Math.max(k().edge, M(1e4, e2.y + e2.h + 6, e2.y + e2.h + 6 + v2() * 30, 8)[0]), S2 = new O(r2, { depth: 27, lay: { dir: `col`, gap: 5, align: d2 ? `end` : `start` }, place: (e2, t2, n2, r3) => {
    let i2 = o2.area();
    return i2 ? d2 ? [i2.x - 8 - n2, i2.y] : [b2(i2, r3) - n2, i2.y + i2.h + 6] : [e2 - k().edge - n2, 304];
  } }), T2 = S2.top, A2 = /* @__PURE__ */ new Map(), j2 = [], N2 = x2(null), P2 = ``, F2 = ``, I2 = (e2, t2) => t2 ? me : e2 === f() ? he : ge;
  function H2(e2, t2) {
    let r3 = S2.k, a2 = t2.r === 1 || t2.r === 2, o3 = d2 ? S2.fs(`xs`) * (a2 ? 1.08 : 1) : S2.fs(a2 ? `sm` : `xs`), s2 = o3 / r3;
    for (let t3 of [...e2.kids]) e2.remove(t3), t3.destroy();
    e2.qmv = null;
    let c3 = e2.add(new w(S2, { dir: `row`, align: `center`, gap: X, maxW: N2 })), l2 = 0, u2 = (e3, t3) => (c3.add(e3), l2 += (l2 ? X : 0) + t3, e3), f2 = (e3, t3, n2 = 800, i2 = 1) => u2(new C(S2, { shrink: i2 }, { px: o3, weight: n2, color: t3, ...pe }, e3), R(e3, o3, n2) / r3 + 4), p2 = h.msg?.vuc?.sides[t2.a.s], _3 = Math.round(s2 * 1.5);
    p2 ? u2(new fe(S2, Math.round(s2 * 0.95), { shrink: 0 }), s2 * 1.43).set(p2) : u2(new re(S2, { shrink: 0 }, t2.a.s, _3), _3);
    let v3 = () => u2(new E(S2, Math.round(s2 * 1.25), `crossed-swords`), Math.round(s2 * 1.25)), b3 = t2.b;
    if (t2.k === `flag` ? f2(i(`ui.warFeed.flag`, { side: m(t2.a.s), flag: b3 && `m` in b3 ? g.monster(b3.m) : `` }), `#ffffff`, 700) : (f2(t2.a.n || m(t2.a.s), t2.a.n ? I2(t2.a.s, t2.r === 1) : `#ffffff`, 800, 0.35), b3 && `m` in b3 ? (v3(), f2(g.monster(b3.m), I2(n[t2.a.s], false))) : b3 && (v3(), f2(b3.n, I2(b3.s, t2.r === 2)))), t2.n > 1) {
      let n2 = u2(new C(S2, { shrink: 0 }, { px: o3, weight: 800, color: y.gold300, ...pe }, `×${t2.n}`), R(`×${t2.n}`, o3) / r3);
      e2.qmv = new z(n2), t2.n !== e2.n && e2.qmv.play(220, (e3) => {
        let t3 = V(e3, [[0, 1], [0.4, 1.35], [1, 1]], te);
        return { sx: t3, sy: t3 };
      });
    }
    e2.n = t2.n;
    let x3 = t2.k === `streak` ? i(`ui.war.streak`, { n: t2.x ?? 0 }) : t2.k === `shutdown` ? i(`ui.warFeed.shutdown`, { n: t2.x ?? 0 }) : t2.k === `leadSlain` ? i(`ui.warFeed.leadSlain`) : t2.k === `lead` ? i(`ui.warFeed.lead`) : t2.k === `repeat` ? i(`ui.warFeed.repeat`, { n: t2.w ?? 0 }) : ``;
    if (!x3) return;
    let T3 = S2.fs(`xs`), D2 = t2.k === `streak` ? R(x3, T3, 800) / r3 + 14 : R(x3, o3, 700) / r3 + 4;
    (l2 + X + D2 <= N2 ? c3 : e2.add(new w(S2, { dir: `row`, align: `center`, pad: [0, 0, 0, _3 + X] }))).add(t2.k === `streak` ? new _e(S2, x3, T3) : new C(S2, { shrink: 1 }, { px: o3, weight: 700, color: t2.k === `repeat` ? `#ffffff` : y.gold300, ...pe }, x3));
  }
  let U2 = (e2) => `${e2.n}|${e2.r}|${e2.b && (`n` in e2.b ? e2.b.n : e2.b.m)}|${N2}|${F2}`;
  function W2(e2) {
    let t2 = new Set(e2.map((e3) => e3.key)), n2 = j2.filter((e3) => !e3.out && t2.has(e3.key)), r3 = [];
    L(S2, n2.map((e3) => ({ n: e3, mv: e3.mv })), () => {
      for (let e3 of j2) e3.out || t2.has(e3.key) || (e3.out = true, A2.delete(e3.key), e3.lay.abs = { x: e3.x, y: e3.y }, e3.mv.stop(), e3.mv.play(260, (e4) => ({ a: 1 - e4 }), { hold: true, done: () => {
        T2.remove(e3), e3.destroy(), j2 = j2.filter((t3) => t3 !== e3);
      } }));
      for (let t3 of e2) {
        let e3 = A2.get(t3.key);
        e3 || (e3 = new ve(S2, t3.key, { dir: `col`, align: `start`, gap: 1, pad: [1, 2] }), A2.set(t3.key, e3), j2.push(e3), r3.push(e3), T2.add(e3));
        let n4 = U2(t3);
        n4 !== e3.sig && (e3.sig = n4, H2(e3, t3));
      }
      let n3 = new Map(e2.map((e3, t3) => [e3.key, t3]));
      T2.kids.sort((e3, t3) => (n3.get(e3.key) ?? -1) - (n3.get(t3.key) ?? -1));
    });
    for (let e3 of r3) e3.mv.play(220, (e4) => ({ dx: 18 * (1 - B(e4)), a: B(e4) }));
    S2.dirty();
  }
  let G2 = [], ie2 = [D(() => {
    let n2 = h.msg && t[s.mapId]?.war ? l.rows.slice(0, v2()).map((e2) => ({ ...e2 })) : [], r3 = i(`ui.war.streak`);
    e(() => {
      G2 = n2, F2 = r3, W2(n2);
    });
  })];
  return ee.then(() => {
    if (S2.top.c.active) {
      for (let e2 of j2) ne(e2);
      S2.dirty();
    }
  }), { root: S2, tick: () => {
    S2.shown = j2.length > 0;
    let e2 = Date.now();
    if (l.rows.some((t3) => e2 - t3.at >= 4e3) && (l.rows = l.rows.filter((t3) => e2 - t3.at < p)), !S2.shown) return;
    let t2 = o2.area(), n2 = x2(t2), r3 = t2 ? `${t2.x}|${t2.y}|${t2.w}|${t2.h}|${M(1e4, 0, 1e4)}` : ``;
    n2 !== N2 && (N2 = n2, T2.lay.w = n2, W2(G2)), r3 !== P2 && (P2 = r3, S2.dirty());
    let i2 = performance.now();
    for (let e3 of j2) e3.mv.tick(i2), e3.qmv?.tick(i2);
  }, destroy: () => {
    for (let e2 of ie2) e2();
    S2.destroy();
  } };
}
var be = () => ({ ...le(), r: T.pill }), xe = { r: 0, fill: `rgba(249,201,95,0.28)` }, Se = { r: T.pill, fill: [[0, `#ffffff`], [1, y.sky200]] }, Ce = { r: T.pill, fill: [[0, y.gold100], [1, y.gold200]] }, Z = Y, we = `rgba(154,172,207,0.4)`, Q = (e2) => Math.max(1, Math.floor(e2 + 1e-6)) / e2;
function Te(e2, t2, n2) {
  let r2 = `ui:rank-dash@${t2}x${n2.toFixed(2)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = Math.max(1, Math.floor(n2 + 1e-6)), a2 = e2.textures.createCanvas(r2, Math.max(1, t2), i2), o2 = a2.context, s2 = Math.max(2, Math.round(3 * n2));
  o2.fillStyle = we;
  for (let e3 = 0; e3 < t2; e3 += s2 * 2) o2.fillRect(e3, 0, Math.min(s2, t2 - e3), i2);
  return a2.refresh(), r2;
}
function Ee(e2, t2, n2) {
  let r2 = `ui:rank-dot${t2}@${n2.toFixed(3)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = Math.ceil(11 * n2), a2 = e2.textures.createCanvas(r2, i2, i2), o2 = a2.context, s2 = i2 / 2;
  o2.fillStyle = y.navy900, o2.beginPath(), o2.arc(s2, s2, 5.5 * n2, 0, Math.PI * 2), o2.fill(), o2.fillStyle = t2, o2.beginPath(), o2.arc(s2, s2, 4 * n2, 0, Math.PI * 2), o2.fill();
  let c2 = o2.createLinearGradient(0, s2 - 4 * n2, 0, s2 - 1 * n2);
  return c2.addColorStop(0, `rgba(20,30,60,0.3)`), c2.addColorStop(1, `rgba(20,30,60,0)`), o2.fillStyle = c2, o2.beginPath(), o2.arc(s2, s2, 4 * n2, 0, Math.PI * 2), o2.fill(), a2.refresh(), r2;
}
function De(e2, t2) {
  let n2 = `ui:chev:${K() ? `m` : `p`}@${t2.toFixed(3)}`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = Math.ceil(10 * t2), i2 = Math.ceil(6 * t2), a2 = e2.textures.createCanvas(n2, r2, i2), o2 = a2.context;
  return o2.fillStyle = K() ? Y() : y.navy800, o2.beginPath(), o2.moveTo(0, 0), o2.lineTo(r2, 0), o2.lineTo(r2 / 2, i2), o2.closePath(), o2.fill(), a2.refresh(), n2;
}
var Oe = class extends H {
  tx;
  pc;
  gapPc;
  gapIc;
  chest;
  ok;
  constructor(e2, t2) {
    let n2 = a.ctl === `sm`, r2 = a.touch, i2 = r2 ? n2 ? W(e2, 24, 32) : W(e2, 26, 36) : n2 ? 24 : 28, o2 = (n2 ? 8 : r2 ? 12 : 11) + 1, s2 = (n2 ? 1 : 2) + 1;
    if (super(e2, { dir: `row`, align: `center`, gap: 4, h: i2, pad: [s2, o2 + 6, s2, o2 + 3] }, `rankHead`, K()), t2 === `podium-winner`) {
      let t3 = i2 + 4, r3 = this.add(new w(e2, { w: t3 * 0.7, h: N(n2 ? 13 : 16) }));
      r3.add(U(e2, `ui/hud-rank-war`, t3, t3 * 160 / 180, { x: -5, y: (r3.lay.h - t3 * 160 / 180) / 2 }));
    } else this.add(new E(e2, N(n2 ? 13 : 16), t2));
    let c2 = this.add(new w(e2, { dir: `row`, align: `center`, shrink: 1 })), l2 = { px: e2.fs(n2 ? `xs` : `sm`), weight: 700, ...J() };
    this.tx = c2.add(new C(e2, {}, l2)), this.gapPc = c2.add(new w(e2, { w: 4 })), this.pc = c2.add(new C(e2, { shrink: 0 }, l2)), this.gapIc = c2.add(new w(e2, { w: 0.28 * l2.px / e2.k })), this.chest = c2.add(new E(e2, N(13), `open-treasure-chest`, y.gold600, true)), this.ok = c2.add(new E(e2, N(13), `check-mark`, y.jade600, true)), this.extras(``, false, false);
  }
  set(e2, t2) {
    let n2 = t2 ?? (e2 ? q() : Y());
    this.tx.style({ color: n2 }), this.pc.style({ color: n2 });
  }
  extras(e2, t2, n2) {
    this.pc.text = e2, this.pc.shown = this.gapPc.shown = !!e2, this.chest.shown = t2, this.ok.shown = n2, this.gapIc.shown = (t2 || n2) && !!e2;
  }
}, ke = class extends S {
  dash = null;
  sep = false;
  inset = 6;
  paint() {
    super.paint();
    let e2 = this.k, t2 = Math.round((this.w - this.inset * 2) * e2);
    if (!this.sep || t2 < 2) {
      this.dash?.setVisible(false);
      return;
    }
    let n2 = Te(this.scene, t2, e2);
    this.dash || (this.dash = this.scene.add.image(0, 0, n2).setOrigin(0, 0), this.c.add(this.dash)), this.dash.setTexture(n2).setVisible(true).setPosition(Math.round(this.inset * e2), 0);
  }
  mark(e2, t2) {
    this.setSkin(t2 ? `rank-band` : `rank-plain`, t2 ? xe : null);
    let n2 = t2 ? 0 : 6;
    return e2 === this.sep && n2 === this.inset ? false : (this.sep = e2, this.inset = n2, true);
  }
}, Ae = class extends ke {
  badge;
  chest;
  nm;
  more;
  v;
  p;
  bar;
  nmBox;
  numbers;
  wrapAt = 0;
  shown01 = 0;
  share = 0;
  me = false;
  constructor(e2) {
    super(e2, { dir: `row`, align: `center`, gap: 5 }, `rank-plain`, null), this.badge = this.add(new de(e2, {}, a.narrow ? 18 : 20));
    let t2 = this.nmBox = this.add(new w(e2, { dir: `row`, align: `center`, gap: 2, grow: 1, shrink: 1 }));
    this.chest = t2.add(new E(e2, N(12), `open-treasure-chest`, y.gold600, true)), this.nm = t2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 500, ...J() }, 1.3)), this.more = t2.add(new C(e2, { shrink: 0 }, { px: e2.fs(`xs`), weight: 500, ...J(), color: Z() })), this.numbers = this.add(new w(e2, { dir: `row`, align: `center`, gap: 5 })), this.v = this.numbers.add(new C(e2, { shrink: 0 }, { px: e2.fs(`xs`), weight: 500, ...J(), color: Z() })), this.v.shown = !a.short, this.p = this.numbers.add(new C(e2, { w: Math.max(40, Math.ceil(3.6 * e2.fs(`xs`) / e2.k)), shrink: 0 }, { px: e2.fs(`xs`), weight: 500, ...J(), color: Y(), align: `right` })), this.bar = this.add(new S(e2, { abs: { x: 8, b: 1 }, h: 2 }, `rank-bar`, Se));
  }
  liW() {
    return this.me ? this.w : this.w - 12;
  }
  arrange(e2, t2, n2, r2) {
    this.bar.lay.w = Math.max(1, (this.me ? n2 : n2 - 12) - 4);
    let i2 = this.nm.fontCtx(), a2 = Math.ceil(Math.max(0, ...this.nm.text.split(/\s+/u).map((e3) => i2.measureText(e3).width)) / this.k) + 2, o2 = (this.chest.shown ? this.chest.mw + 2 : 0) + (this.more.shown ? this.more.mw + 2 : 0), s2 = a2 + o2, c2 = this.v.shown && 16 + this.badge.mw + s2 + this.v.mw + this.p.mw + 15 > n2, l2 = c2 ? `col` : `row`;
    (this.nmBox.lay.minW !== s2 || this.numbers.lay.dir !== l2) && (this.nm.lay.minW = a2, this.nmBox.lay.minW = s2, this.numbers.lay.dir = l2, this.numbers.lay.align = c2 ? `end` : `center`, this.numbers.lay.gap = c2 ? 1 : 5, this.measure(), this.root.dirty()), super.arrange(e2, t2, n2, r2);
    let u2 = Math.floor(this.nmBox.w - o2);
    u2 > 0 && u2 !== this.wrapAt && (this.wrapAt = u2, this.nm.setWrap(u2)), this.paintBar();
  }
  paintBar() {
    let e2 = this.liW() - 4, t2 = Math.max(0, this.shown01 * this.liW() - 4);
    this.bar.c.setVisible(t2 > 0.5 && e2 > 0), this.bar.c.setScale(e2 > 0 ? t2 / e2 : 0, 1);
  }
  set(e2, t2, n2, r2, i2, a2, o2) {
    this.badge.set(e2), this.chest.shown = i2, this.nm.text = t2, this.more.shown = r2 > 1, this.more.text = r2 > 1 ? `+${r2 - 1}` : ``, this.v.text = d(n2), this.p.text = ie(a2), this.nm.style({ color: o2 ? q() : J().color, weight: o2 ? 800 : 500 }), this.bar.setSkin(o2 ? `rank-bar-me` : `rank-bar`, o2 ? Ce : Se), this.share = a2;
  }
  step(e2) {
    return Math.abs(this.shown01 - this.share) < 5e-4 ? (this.shown01 !== this.share && (this.shown01 = this.share, this.paintBar()), false) : (this.shown01 = _() ? this.share : this.shown01 + (this.share - this.shown01) * Math.min(1, e2 / 160), this.paintBar(), true);
  }
}, je = class extends ke {
  badge;
  dot;
  nm;
  kl;
  v;
  nmBox;
  wrapAt = 0;
  constructor(e2) {
    super(e2, { dir: `row`, align: `center`, gap: 5 }, `rank-plain`, null), this.badge = this.add(new de(e2, {}, a.narrow ? 18 : 20));
    let t2 = this.nmBox = this.add(new w(e2, { dir: `row`, align: `center`, gap: 4, grow: 1, shrink: 1 })), n2 = t2.add(new w(e2, { w: 8, h: 8 }));
    this.dot = n2.add(new b(e2, { abs: { x: -1.5, y: -1.5 }, w: 11, h: 11 })), this.nm = t2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 600, ...J() }, 1.3));
    let r2 = this.add(new w(e2, { dir: `row`, align: `center`, gap: 2, shrink: 0 }));
    r2.add(new E(e2, N(11), `crossed-swords`, Z(), true)), this.kl = r2.add(new C(e2, {}, { px: e2.fs(`xs`), weight: 500, ...J(), color: Z() })), this.v = this.add(new C(e2, { w: Math.max(34, Math.ceil(3 * e2.fs(`xs`) / e2.k)), shrink: 0 }, { px: e2.fs(`xs`), weight: 800, ...J(), color: Y(), align: `right` }));
  }
  set(e2, t2, n2, r2, i2, a2) {
    this.badge.set(e2), this.dot.src(Ee(this.scene, n2 === `ta` ? y.purple600 : y.blue500, this.k)), this.nm.text = t2, this.nm.style({ color: a2 ? q() : J().color, weight: a2 ? 800 : 600 }), this.kl.text = String(r2), this.v.style({ color: a2 ? q() : J().color }), this.v.text = String(i2);
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = Math.floor(this.nmBox.w - 12);
    i2 > 0 && i2 !== this.wrapAt && (this.wrapAt = i2, this.nm.setWrap(i2));
  }
}, Me = class extends P {
  s = ``;
  get src() {
    return this.s;
  }
  set src(e2) {
    e2 !== this.s && (this.s = e2, this.root.dirty());
  }
  natural() {
    let e2 = this.fontCtx();
    return Math.max(0, ...this.src.split(`
`).map((t2) => e2.measureText(t2).width)) / this.k;
  }
  fit(e2) {
    let t2 = this.fontCtx(), n2 = e2 * this.k, r2 = t2.measureText(` `).width, i2 = [];
    for (let e3 of this.s.split(`
`)) {
      let r3 = [], a2 = [];
      for (let i3 of e3.split(` `).filter(Boolean)) a2.length && t2.measureText(`${a2.join(` `)} ${i3}`).width > n2 + 0.5 && (r3.push(a2), a2 = []), a2.push(i3);
      a2.length && r3.push(a2);
      let o2 = r3[r3.length - 1], s2 = r3[r3.length - 2];
      o2 && s2 && o2.length === 1 && s2.length > 1 && t2.measureText(`${s2[s2.length - 1]} ${o2[0]}`).width <= n2 && o2.unshift(s2.pop()), i2.push(...r3.map((e4) => e4.join(` `)));
    }
    this.setWrap(e2 + r2 / this.k + 1), this.text = i2.join(`
`);
  }
}, Ne = class extends ke {
  avail = () => 0;
  texts = [];
  text(e2 = Z(), t2 = 500) {
    let n2 = this.add(new Me(this.root, {}, { ...J(), px: this.root.fs(`xs`), weight: t2, color: x(e2, 70, y.ink900) }));
    return this.texts.push(n2), n2;
  }
  intrinsic() {
    let e2 = this.lay.pad, t2 = Math.max(1, this.avail());
    for (let e3 of this.texts) e3.fit(t2);
    let n2 = this.kids.filter((e3) => e3.shown);
    for (let e3 of n2) {
      if (e3 instanceof G && e3.tx instanceof P) {
        let n3 = e3.kids.filter((t3) => t3 !== e3.tx && t3.shown);
        for (let e4 of n3) e4.measure();
        e3.tx.setWrap(Math.max(1, t2 - n3.reduce((e4, t3) => e4 + t3.mw, 0) - (e3.lay.gap ?? 0) * n3.length));
      }
      e3.measure();
    }
    let r2 = (e3) => Math.min(e3 instanceof Me ? Math.max(e3.mw, e3.natural()) : e3.mw, t2), i2 = [], a2 = [], o2 = 0;
    for (let e3 of n2) {
      let n3 = r2(e3);
      a2.length && o2 + 6 + n3 > t2 + 0.5 && (i2.push(a2), a2 = [], o2 = 0), o2 += (a2.length ? 6 : 0) + n3, a2.push(e3);
    }
    a2.length && i2.push(a2);
    let s2 = e2[0];
    return i2.forEach((n3, r3) => {
      let a3 = Math.max(...n3.map((e3) => e3.mh));
      n3.forEach((r4, i3) => {
        let o3 = Math.min(r4.mw, t2), c2 = i3 === 0 ? e2[3] : i3 === n3.length - 1 ? e2[3] + t2 - o3 : e2[3] + n3.slice(0, i3).reduce((e3, n4) => e3 + Math.min(n4.mw, t2) + 6, 0);
        r4.lay.abs = { x: c2, y: s2 + (a3 - r4.mh) / 2 };
      }), s2 += a3 + (r3 < i2.length - 1 ? 6 : 0);
    }), [t2 + e2[1] + e2[3], s2 + e2[2]];
  }
}, $ = (e2) => parseFloat(document.documentElement.style.getPropertyValue(e2)) || 0;
function Pe(e2, t2, n2, r2) {
  let i2 = a.narrow, o2 = a.short, s2 = a.dev, l2 = i2 ? c : 1, u2 = s2 === `laptop` || s2 === `tablet`, d2 = s2 === `tablet`, f2 = i2 && !o2, p2 = () => $(`--hud-world-h`) || (d2 ? 122 : 106), m2 = false, h2 = null, g2 = (e3) => d2 ? 280 : o2 ? 212 : i2 ? Math.min(236, e3 - k().bandLeft - k().edgeR) : 236, y2 = () => {
    let e3 = k();
    return u2 ? 244 + p2() + (d2 ? 22 : 14) + 58 : o2 ? e3.edgeTop + 146 : i2 ? e3.bandTop + (m2 ? e3.bandTarget : 0) : 304;
  }, x2 = 0, C2 = new O(e2, { hub: true, depth: 27, lay: { dir: `col`, gap: 4, align: `stretch` }, place: (e3, t3) => {
    let n3 = k(), r3 = C2.top, i3 = g2(e3 * l2) / l2, a2 = h2 ? i3 : void 0, s3 = h2 ? void 0 : i3 - 34;
    (i3 !== x2 || r3.lay.w !== a2 || D2.lay.maxW !== s3) && (x2 = i3, r3.lay.w = a2, D2.lay.maxW = s3, r3.measure());
    let c2 = Math.max(y2(), A(`ops`) + 8), d3 = n3.edge;
    u2 && c2 + r3.mh * l2 + 8 - t3 * l2 + n3.menuBottom + 6 + $(`--hud-mine-h`) > 0 && (d3 += $(`--hud-mine-w`) + 10);
    let p3 = j(`mine`);
    if (o2 && p3 && c2 < p3.y + p3.h && c2 + r3.mh * l2 > p3.y - 8 && (d3 = Math.max(d3, e3 * l2 - p3.x + 8)), f2) {
      let t4 = r3.mh * l2, i4 = r3.mw * l2, a3 = e3 * l2, o3 = (e4) => Math.min(a3 - n3.edge, M(a3, e4, e4 + t4, 8)[1]);
      o3(c2) - i4 < M(a3, c2, c2 + t4, 8)[0] && (c2 = Math.max(c2, A(`side`) + 8)), d3 = a3 - o3(c2);
    }
    return [e3 - d3 / l2 - r3.mw, c2 / l2];
  } }), T2 = C2.top, E2 = T2.add(new w(C2, { dir: `row`, align: `center`, gap: 4 })), D2 = E2.add(new Oe(C2, t2)), N2 = i2 ? 28 : 26, P2 = E2.add(new w(C2, { w: N2, h: N2, dir: `row`, align: `center`, justify: `center` }));
  P2.add(new S(C2, { abs: { x: 0, y: 0 }, w: N2, h: N2 }, ce(`rank-mini`), be()));
  let ee2 = P2.add(new b(C2, { w: 10, h: 6 }, De(e2, C2.k)));
  D2.onTap(oe, () => F(e2, I(D2), ``, r2())), P2.onTap(oe);
  let L2 = T2.add(new H(C2, { dir: `col`, align: `stretch`, pad: [4, 1, 5, 1] }, `rankPaper`, K())), R2 = (e3) => {
    e3 !== h2 && (h2 = e3, L2.shown = e3, D2.lay.grow = e3 ? 1 : void 0, T2.lay.align = e3 ? `stretch` : `end`, ee2.img.setRotation(e3 ? Math.PI : 0), C2.dirty());
  }, te2 = document.documentElement.style, ne2 = ``, z2 = ``, B2 = ``, V2 = false, U2 = 0;
  return { root: C2, chip: D2, box: L2, setOpen: R2, rowW: () => (x2 || 236) - 2 - 16, tick: (t3) => {
    t3 && !V2 && !_() && (T2.c.setAlpha(0), e2.tweens.add({ targets: T2.c, alpha: 1, duration: v.pop, ease: `Quad.easeOut` })), V2 = t3;
    let r3 = `${A(`ops`)}|${o2 ? JSON.stringify(j(`mine`)) : ``}|${u2 ? `${p2()}|${$(`--hud-mine-h`)}|${$(`--hud-mine-w`)}` : ``}`;
    if (r3 !== ne2 && (ne2 = r3, C2.dirty()), f2 && (U2 = (U2 + 1) % 12) == 0) {
      let e3 = !!document.querySelector(`.target-plate`), t4 = `${A(`side`)}|${M(1e4, 0, 1e4)}`;
      (e3 !== m2 || t4 !== z2) && (m2 = e3, z2 = t4, C2.dirty());
    }
    let i3 = `${t3 ? Math.round(T2.mh) : 0}px`;
    i3 !== B2 && (B2 = i3, te2.setProperty(n2, i3));
  }, destroy: () => {
    e2.tweens.killTweensOf(T2.c), te2.removeProperty(n2), C2.destroy();
  } };
}
function Fe(t2) {
  let n2 = ``, s2 = Pe(t2, `crossed-swords`, `--hud-dmg-h`, () => n2), { root: c2, chip: l2, box: u2 } = s2, d2 = Array.from({ length: 6 }, () => u2.add(new Ae(c2))), f2 = u2.add(new Ne(c2, { pad: [4, 8, 1, 8] }, `rank-plain`, null));
  f2.avail = s2.rowW;
  let p2 = ue(c2, `xs`, 1.45), m2 = f2.add(new w(c2, { dir: `row`, align: `center`, gap: 2, minH: p2 }));
  m2.add(new E(c2, N(12), `three-friends`));
  let h2 = m2.add(new C(c2, {}, { px: c2.fs(`xs`), weight: 500, ...J(), color: Z() })), _2 = f2.text();
  _2.src = i(`ui.dmg.done`);
  let v2 = null, y2 = ``, b2 = f2.text(), x2 = u2.add(new Ne(c2, { pad: [4 + Q(c2.k), 8, 1, 8] }, `rank-plain`, null));
  x2.avail = s2.rowW;
  let S2 = x2.add(new G(c2, { minH: p2 }, { text: i(`ui.dmg.ownerMine`), tone: `warn`, icon: `open-treasure-chest` })), T2 = x2.text();
  c2.shown = false;
  let O2 = false, k2 = [D(() => {
    S2.tx.text = i(`ui.dmg.ownerMine`);
    let t3 = se(a.narrow), u3 = r.dmgRank, C2 = o.name ?? ``;
    e(() => {
      if (c2.shown = O2 = !!t3, !t3) return;
      let { m: e2, team: r2, rows: a2, mine: o2, holder: w2, whyNot: E2 } = t3;
      if (n2 = t3.tip, s2.setOpen(u3), l2.set(u3, e2.done ? Z() : void 0), u3 ? (l2.tx.text = g.monster(e2.type), l2.extras(``, false, false)) : (l2.tx.text = o2.pos ? i(r2 ? `ui.dmg.teamRank` : `ui.dmg.rank`, { n: o2.pos }) : e2.no ? E2 : i(`ui.dmg.noHit`), l2.extras(o2.pos ? ie(t3.share(o2.dmg)) : ``, t3.holdMine, !!e2.ok)), !u3) return;
      let D2 = false, k3 = 0, A2 = (e3, n3, r3, i2, a3) => {
        let s3 = d2[k3], l3 = e3 === o2.pos;
        s3.shown = true, (s3.mark(k3 > 0, l3) || s3.me !== l3) && (D2 = true), s3.me = l3;
        let u4 = k3 > 0 ? Q(c2.k) : 0;
        s3.lay.pad = [1 + u4, 8, 3, 8], s3.lay.minH = 26 + u4, s3.set(e3, n3, r3, i2, a3, t3.share(r3), l3), k3++;
      };
      a2.forEach((e3, t4) => A2(t4 + 1, e3.name, e3.dmg, e3.n, !!e3.own)), t3.tail && A2(o2.pos, C2, o2.dmg, 1, false);
      for (let e3 = k3; e3 < d2.length; e3++) d2[e3].shown && (d2[e3].shown = false, D2 = true);
      f2.mark(k3 > 0, false) && (D2 = true), f2.lay.pad = [4 + (k3 > 0 ? Q(c2.k) : 0), 8, 1, 8], m2.shown = !e2.done, _2.shown = !!e2.done, h2.text = String(e2.n);
      let j2 = e2.ok ? e2.k !== void 0 && e2.k < 1 ? i(`ui.dmg.okShare`, { pct: Math.round(e2.k * 100) }) : i(`ui.dmg.ok`) : ``;
      j2 !== y2 && (y2 = j2, v2 &&= (f2.remove(v2), v2.destroy(), null), j2 && (v2 = f2.add(new G(c2, { minH: p2 }, { text: j2, tone: `success`, icon: `check-mark` }))), D2 = true), b2.shown = !e2.ok, b2.src = e2.ok ? `` : E2, x2.shown = !!w2 && !e2.done, x2.mark(true, false) && (D2 = true), S2.shown = t3.holdMine, T2.shown = !t3.holdMine, T2.src = w2 ? i(`ui.dmg.ownerOther`, { name: w2.name }) : ``, D2 && c2.dirty();
    });
  })];
  return { root: c2, tick: (e2) => {
    if (s2.tick(O2), O2 && r.dmgRank) for (let t3 of d2) t3.shown && t3.step(e2);
  }, destroy: () => {
    for (let e2 of k2) e2();
    s2.destroy();
  } };
}
function Ie(t2) {
  let n2 = Pe(t2, `podium-winner`, `--hud-war-h`, () => i(`ui.war.boardTip`)), { root: o2, chip: s2, box: c2 } = n2, l2 = Array.from({ length: 6 }, () => c2.add(new je(o2))), u2 = c2.add(new Ne(o2, { pad: [4, 6, 4, 6] }, `rank-plain`, null));
  u2.avail = () => n2.rowW() + 4, u2.text().src = i(`ui.war.boardEmpty`), o2.shown = false;
  let d2 = false, f2 = [D(() => {
    let t3 = ae(a.narrow), c3 = r.dmgRank;
    e(() => {
      if (o2.shown = d2 = !!t3, !t3) return;
      let { m: e2, rows: r2, pos: a2, mine: f3 } = t3;
      if (n2.setOpen(c3), s2.set(c3), s2.tx.text = c3 ? i(`ui.war.board`) : a2 ? i(`ui.dmg.rank`, { n: a2 }) : i(`ui.war.boardNone`), s2.extras(!c3 && a2 ? String(e2.me?.points ?? ``) : ``, false, false), !c3) return;
      let p2 = false, m2 = 0, h2 = (e3, t4) => {
        let n3 = l2[m2], r3 = e3 === a2;
        n3.shown = true, n3.mark(m2 > 0, r3) && (p2 = true);
        let i2 = m2 > 0 ? Q(o2.k) : 0;
        n3.lay.pad = [1 + i2, 8, 1, 8], n3.lay.minH = 24, n3.set(e3, t4.name, t4.side, t4.kills, t4.points, r3), m2++;
      };
      r2.forEach((e3, t4) => h2(t4 + 1, e3)), t3.tail && f3 && h2(a2, f3);
      for (let e3 = m2; e3 < l2.length; e3++) l2[e3].shown && (l2[e3].shown = false, p2 = true);
      u2.shown = !r2.length, u2.mark(m2 > 0, false) && (p2 = true), u2.lay.pad = [4 + (m2 > 0 ? Q(o2.k) : 0), 6, 4, 6], p2 && o2.dirty();
    });
  })];
  return { root: o2, tick: () => n2.tick(d2), destroy: () => {
    for (let e2 of f2) e2();
    n2.destroy();
  } };
}
var Le = { id: `rank`, make: (e2) => {
  let t2 = Ie(e2);
  return [Fe(e2), t2, ye(e2, t2.root)];
}, mist: true };
export { Le as block };
