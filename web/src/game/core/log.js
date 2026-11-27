// Thiên Kiếp Lục — src/game/core/log.js
import { r as e } from "./rolldownRuntime.js";
import { wt as t } from "../data/nguyenThan.js";
import { Qs as n, Us as r } from "../data/maps.js";
import { g as i } from "./types.js";
import { v as a } from "../network/track.js";
import { _ as o, v as s } from "./i18nTranslator.js";
import { m as c } from "../engine/tex.js";
import { s as l } from "./windowManagerStore.js";
import { rt as u } from "../hud/BossDamageRankingHud.js";
import "../data/shared.js";
import { B as d, G as f, K as p, U as m, W as h, o as g, q as _, ti as v } from "../network/net.js";
import { n as y } from "../engine/motion.js";
import { u as b } from "./assets.js";
import { t as x } from "../engine/phaser.js";
import { Q as S, U as C, c as w, ct as T, dt as E, i as D, n as O, r as k, rt as A, tt as j, ut as M } from "../ui/canvasFlexLayoutNode.js";
import { o as N, r as P } from "../ui/parts.js";
import { v as F } from "../ui/layout.js";
import { M as ee, S as I, _ as te } from "../ui/pop.js";
import { d as ne, r as re } from "../ui/scroll.js";
import { t as ie } from "../ui/portrait.js";
import { F as ae, I as L, L as R, M as oe, R as z, t as B } from "../ui/canvasButtonsAndInputs.js";
import { i as se } from "../data/itemsAndEquipmentCatalog.js";
import { C as ce } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as le } from "../data/money.js";
import { n as V } from "../data/reward.js";
import { d as ue, f as H, g as U, h as de, l as fe, p as W, s as pe, u as me } from "../hud/SkillShortcutBarHud.js";
import { i as he, n as ge } from "./seatSeal.js";
var G = e(x(), 1), K = (e2, t2) => w(e2.fs(t2)), q = 40;
function J(e2, t2) {
  let n2 = ne(e2), r2 = e2.scene.game.canvas, i2 = r2.getBoundingClientRect(), a2 = i2.width / (r2.width || 1), o2 = n2.w / Math.max(1, e2.w * e2.k), s2 = t2 ? n2.x + (t2.x + t2.w / 2) * o2 : n2.x + n2.w / 2, c2 = t2 ? n2.y + (t2.y + t2.h) * o2 : n2.y + n2.h;
  return { clientX: i2.left + s2 * a2, clientY: i2.top + c2 * a2 };
}
function Y(e2, t2) {
  e2.c.setInteractive(new G.Geom.Rectangle(0, 0, 1, 1), G.Geom.Rectangle.Contains);
  let n2 = null;
  e2.c.on(G.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, r2) => {
    n2 = { x: t3, y: r2, px: e3.x, py: e3.y };
  }), e2.c.on(G.Input.Events.GAMEOBJECT_POINTER_UP, (e3) => {
    let r2 = n2;
    n2 = null, r2 && Math.hypot(e3.x - r2.px, e3.y - r2.py) <= 8 * b && t2(r2.x, r2.y) && a.sfx(`click`);
  }), e2.c.on(G.Input.Events.GAMEOBJECT_POINTER_OUT, () => {
    n2 = null;
  });
}
function X(e2, t2, n2, r2) {
  let i2 = N(t2, n2);
  return i2 ? (e2.textures.exists(i2.key) || c(e2, i2.key, i2.url).then((e3) => {
    e3 && r2();
  }), i2.key) : ``;
}
var _e = (e2) => {
  let t2 = parseInt(e2.slice(1, 7), 16);
  return 0.299 * (t2 >> 16 & 255) + 0.587 * (t2 >> 8 & 255) + 0.114 * (t2 & 255) > 175;
};
function Z(e2, t2, n2, r2, i2, a2 = 5) {
  let o2 = z(U(t2)), s2 = _e(o2) ? S.ink900 : `#ffffff`, c2 = C(), l2 = !(t2.from && t2.ch !== `system`), u2 = l2 ? X(e2, pe[t2.kind ?? ``] ?? `scroll-unfurled`, `#ffffff`, i2) : ``;
  return [{ s: de(t2), color: s2, px: n2, weight: 800, mark: [o2, s2], gem: true, markPad: 5 * r2, markR: 99, markH: n2 * 1.36 / c2, ...l2 ? { markImg: [u2, n2 * 1.05] } : {}, gap: a2 * r2 }];
}
function ve(e2, t2, n2, r2) {
  let i2 = U(e2), a2 = [], o2 = n2.u, s2 = K(n2.root, `sm`);
  for (let c2 of H(e2)) if (c2.k === `name`) a2.push({ s: c2.s, color: R(S.blue500, 82, `#000000`), weight: 800, key: `n:${c2.s}` });
  else if (c2.k === `item`) {
    let e3 = ce(c2.it), i3 = r2.push(c2.it) - 1;
    a2.push({ s: me(c2.it), color: t2, weight: 800, mark: [M(z(e3), 0.1), R(e3, 78, `#000000`)], markPad: o2, markR: A.sm * o2, markH: s2 * 1.4 / (C() * n2.root.tz) + 2 * o2, under: e3, key: `i:${i3}` });
  } else c2.k === `me` ? a2.push({ s: c2.s, color: t2, mark: [S.gold400, S.gold900], markR: A.sm * o2 }) : c2.k === `num` ? a2.push({ s: c2.s, color: R(i2, 70, t2) }) : a2.push({ s: c2.s, color: t2 });
  return a2;
}
function Q(e2, t2, n2, r2, i2) {
  let a2 = null, o2 = (t3) => {
    a2 ??= e2.add(new k(e2.root, { abs: { x: 0, y: 0 } }));
    let n3 = e2.k;
    return a2.lay.abs = { x: t3.x / n3, y: t3.y / n3 }, a2.lay.w = t3.w / n3, a2.lay.h = t3.h / n3, a2.measure(), a2.arrange(t3.x / n3, t3.y / n3, t3.w / n3, t3.h / n3), a2;
  };
  e2.tapFloor = false, Y(e2, (a3, s2) => {
    let c2 = e2.keyAt(a3, s2);
    if (!c2) return false;
    if (c2.key.startsWith(`n:`)) return l(c2.key.slice(2), J(e2, c2)), true;
    if (c2.key === `go`) return n2?.(), !!n2;
    if (c2.key === `tr`) return i2?.(), !!i2;
    if (c2.key === `vc`) return r2 && te(e2.scene, ne(o2(c2)), r2), !!r2;
    let u2 = t2[+c2.key.slice(2)];
    return u2 ? (se(e2.scene, o2(c2), { item: u2, compare: true }), true) : false;
  });
}
var ye = (e2) => {
  if (!h(e2)) return ``;
  let t2 = p(e2.text);
  return t2?.wait ? `w` : t2?.out ? t2.orig ? `o` : `s` : `n`;
}, be = { r: A.pill, fill: [[0, `#f6f9ff`], [1, S.sky200]], border: [1.5, S.sky400] }, xe = { r: A.pill, fill: [[0, S.gold100], [1, S.gold200]], border: [1.5, S.gold400] }, Se = { r: A.pill, fill: [[0, `#fff1a8`], [0.5, `#f4c13c`], [1, `#d99a1c`]], border: [1.2, `#a8700a`], drop: [[1, 1.5, E(0.2)]] }, Ce = class extends D {
  id;
  bars;
  play;
  on = null;
  wait = null;
  hs;
  constructor(e2, t2) {
    let n2 = Math.max(1, Math.round(t2.ms / 1e3)), r2 = F(22);
    super(e2, { dir: `row`, align: `center`, gap: 6, pad: [0, 10, 0, 4], minH: oe(e2, 30, 36), minW: 92 + Math.min(1, t2.ms / i) * 96 }, `chat-vc2`, be), this.id = t2.id;
    let a2 = 0;
    for (let e3 of t2.id) a2 = a2 * 31 + e3.charCodeAt(0) >>> 0;
    this.hs = Array.from({ length: 12 }, (e3, t3) => 0.3 + (a2 >> t3 % 24 ^ t3 * 7) % 7 / 10);
    let o2 = this.add(new D(e2, { w: r2, h: r2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `chat-vc-play`, Se));
    this.play = o2.add(new P(e2, Math.round(r2 * 0.55), `play-button`, S.navy900, true)), this.bars = this.add(new I(e2, { grow: 1, h: 14, w: 40 }, () => {
    })), this.add(new O(e2, {}, { px: e2.fs(`sm`), weight: 800, color: S.navy900 }, `${n2}″`)), Y(this, () => (d(t2.id), true)), this.sync(0);
  }
  sync(e2) {
    let t2 = m.playing === this.id, n2 = m.loading === this.id;
    t2 !== this.on && (this.setSkin(t2 ? `chat-vc2-on` : `chat-vc2`, t2 ? xe : be), this.play.name(t2 ? `pause-button` : `play-button`, S.navy900)), n2 !== this.wait && this.c.setAlpha(n2 ? 0.6 : 1), this.on = t2, this.wait = n2;
    let r2 = this.hs.map((n3, r3) => t2 && !y() ? n3 + (1 - n3) * (1 - Math.abs((e2 + r3 * 0.17) % 2 - 1)) : n3);
    this.bars.update(r2.map((e3) => e3.toFixed(2)).join(`,`), (e3, n3, i2, a2) => {
      e3.fillStyle = t2 ? S.sky600 : S.navy800;
      let o2 = i2 / r2.length;
      r2.forEach((t3, r3) => {
        let i3 = Math.max(2 * n3, a2 * t3);
        e3.beginPath(), e3.roundRect(r3 * o2, (a2 - i3) / 2, Math.min(2.5 * n3, o2 * 0.6), i3, 1.2 * n3), e3.fill();
      });
    });
  }
};
function we(e2, t2, r2, i2, a2) {
  let o2 = new k(e2, { dir: `col`, gap: 4, pad: [4, 0, 0, 0] }), s2 = [...(t2.items ?? []).map((t3) => new V(e2, {}, { icon: n[t3.id]?.icon ?? ``, count: t3.qty > 1 ? String(t3.qty) : ``, corner: t3.plus ? `+${t3.plus}` : ``, size: r2, side: true, ink: a2, item: { uid: ``, id: t3.id, qty: t3.qty, q: t3.q, plus: t3.plus ?? 0, bound: t3.bound, aff: [] } })), ...t2.tuVi ? [new V(e2, {}, { icon: `lightning-helix`, count: u(t2.tuVi), size: r2, side: true, ink: a2 })] : [], ...t2.linhThach ? [new V(e2, {}, { icon: le.linhThach, count: u(t2.linhThach), size: r2, side: true, ink: a2 })] : []], c2 = null, l2 = 0;
  for (let t3 of s2) t3.measure(), (!c2 || l2 + 7 + t3.mw > i2) && (c2 = o2.add(new k(e2, { dir: `row`, align: `center`, gap: 7 })), l2 = -7), c2.add(t3), l2 += 7 + t3.mw;
  return o2;
}
var Te = class extends k {
  chip;
  spotL;
  go;
  l;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: 6, pad: [2, 0, 0, 4] }), this.l = t2, this.chip = this.add(new D(e2, { dir: `row`, align: `center`, gap: 3, pad: [1, 7, 1, 5], shrink: 1 }, `chat-spot`, { r: A.sm, fill: T(S.gold300, 35, `#ffffff`) })), this.chip.add(new P(e2, F(13), `compass`, S.gold900, true)), this.spotL = this.chip.add(new O(e2, {}, { px: e2.fs(`xs`), weight: 700, color: S.gold900 })), this.go = this.add(new k(e2, { dir: `col`, align: `stretch` })), this.go.add(new O(e2, {}, { px: e2.fs(`xs`), weight: 700, color: S.blue500 }, t2.guildDefeat || t2.soulHelp ? `Đến ngay` : o(`ui.chat.goThere`))), this.go.add(new D(e2, { h: 1, dy: -2 }, `chat-go-u`, { r: 0, fill: S.blue500 })), Y(this, () => {
      let e3 = W(this.l)?.go;
      return e3?.(), !!e3;
    }), this.sync();
  }
  sync() {
    let e2 = W(this.l);
    this.chip.shown = !!e2?.spot, this.spotL.text = e2?.spot ?? ``, this.chip.c.setAlpha(e2?.gone ? 0.55 : 1), this.go.shown = !!e2?.go;
  }
};
function Ee(e2, t2, n2, r2) {
  let i2 = n2.root;
  if (t2.gain && e2.add(we(i2, t2.gain, 23, r2, S.ink900)), t2.hb) {
    let n3 = t2.hb;
    e2.add(new k(i2, { dir: `row`, pad: [2, 0, 0, 0] })).add(new B(i2, {}, { size: `xs`, variant: `gold`, icon: `red-envelope`, text: o(`ui.chat.hbOpen`, { n: n3.total }) }, () => {
      v(), g(`hbGrab`, { id: n3.id });
    }));
  }
  return { pin: t2.at ? e2.add(new Te(i2, t2)) : null };
}
var $ = class extends k {
  padTop = 0;
  voice = null;
  pin = null;
  sync(e2) {
    this.voice?.sync(e2), this.pin?.sync();
  }
}, De = class extends $ {
  gap = [6, 6];
  constructor(e2) {
    super(e2.root, { dir: `row`, align: `center`, gap: 8, pad: [0, 0, 0, 0], h: 1 });
    let t2 = e2.root, n2 = () => this.add(new I(t2, { grow: 1, h: 2 }, (e3, t3, n3, r2) => {
      e3.fillStyle = S.sky400;
      for (let i2 = 0; i2 < n3; i2 += 5 * t3) e3.beginPath(), e3.arc(i2 + t3, r2 / 2, 0.8 * t3, 0, Math.PI * 2), e3.fill();
    }));
    n2(), this.add(new O(t2, {}, { px: t2.fs(`micro`), weight: 600, color: j.sub }, o(`ui.chat.historyMark`))), n2();
  }
}, Oe = class extends $ {
  gap;
  constructor(e2, t2) {
    let n2 = e2.root;
    super(n2, { dir: `col`, align: `start`, pad: [0, 4, 1, 4] }), this.gap = e2.narrow ? [3, 3] : [5, 5], this.padTop = 1;
    let r2 = U(t2), i2 = H(t2).some((e3) => e3.k === `me`), a2 = t2.ch === `whisper` ? R(r2, 85, `#000000`) : t2.kind === `boss` ? z(`var(--kd-boss)`) : S.ink900, s2 = [], c2 = e2.u, l2 = e2.w - 8, u2 = (t2.loud ? this.add(new D(n2, { dir: `col`, align: `start`, pad: [3, 6], w: l2 }, `chat-loud${t2.loud}`, { r: A.md, fill: t2.loud === 3 ? S.gold100 : S.rose100, drop: [[1, 0, E(0.14)]] })) : this).add(new L(n2, { maxW: l2 - (t2.loud ? 12 : 0) }, { px: K(n2, `sm`), lh: 1.4, lines: 99, pretty: true })), d2 = () => [...Z(n2.scene, t2, K(n2, `xs`), c2, () => {
      u2.c.active && u2.redraw();
    }), ...ve(t2, a2, e2, s2)], f2 = W(t2), p2 = f2 && !f2.spot && f2.go ? f2.go : void 0, m2 = p2 ? [{ s: ``, color: a2, gap: 4 * c2 }, { s: o(`ui.chat.goThere`), color: S.blue500, px: K(n2, `xs`), key: `go`, mark: [`rgba(0,0,0,0)`, S.blue500], markPad: 0, under: S.blue500, underW: 1 }] : [];
    u2.set([...d2(), ...m2]), (p2 || i2 || s2.length || H(t2).some((e3) => e3.k === `name`)) && Q(u2, s2, p2), { pin: this.pin } = Ee(this, p2 ? { ...t2, at: void 0 } : t2, e2, l2);
  }
}, ke = (e2) => e2.narrow ? 28 : 34, Ae = (e2) => ke(e2) + 8, je = (e2) => {
  let t2 = new Date(e2);
  return `${String(t2.getHours()).padStart(2, `0`)}:${String(t2.getMinutes()).padStart(2, `0`)}`;
}, Me = { r: A.lg, fill: T(S.sky100, 45, S.sky200) }, Ne = { r: A.lg, fill: S.gold100 }, Pe = class extends $ {
  gap;
  constructor(e2, n2, i2) {
    let a2 = e2.root, c2 = fe(n2), u2 = e2.u, d2 = !s.short, m2 = ke(e2);
    super(a2, { dir: `row`, align: `start`, gap: 8, pad: [0, 4, 1, 4] }), this.gap = i2 ? [2, 2] : e2.narrow ? [5, 5] : [7, 7];
    let g2 = n2.ch === `whisper` && c2 ? n2.to ?? `` : n2.from, v2 = this.add(new k(a2, { w: m2, h: i2 ? 1 : m2, shrink: 0 }));
    i2 || (v2.add(new ie(a2, {}, { name: n2.from, sect: n2.sect, gender: n2.who?.gender, realm: n2.who?.realm, size: m2, ring: `none`, noFrame: true })), c2 || Y(v2, () => (l(g2, J(v2)), true)));
    let y2 = e2.w - 8 - Ae(e2), b2 = this.add(new k(a2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
    if (!i2) {
      let e3 = n2.sect ? t[n2.sect]?.colors.accent : void 0, i3 = c2 ? void 0 : n2.who?.vc, o2 = r(n2.vip ?? 0), s2 = K(a2, `xs`), l2 = b2.add(new L(a2, { maxW: y2 }, { px: K(a2, `sm`), lh: 1.35, lines: 2 }));
      l2.set([...Z(a2.scene, n2, s2, u2, () => {
        l2.c.active && l2.redraw();
      }, 6), ...ge(a2.scene, i3, { size: 16 * a2.k, name: d2, px: s2, ink: (e4) => R(e4, 80, `#000000`), gap: 4 * u2, key: `vc`, done: () => {
        l2.c.active && l2.redraw();
      } }), { s: c2 && n2.ch === `whisper` ? `→ ${g2}` : n2.from, color: R(e3 ?? S.blue500, 82, `#000000`), weight: 800, ...c2 ? {} : { key: `n:${g2}` } }, ...o2 ? [{ s: ` · V${o2}`, color: S.gold700, px: s2, weight: 800 }] : [], { s: ` · ${je(n2.time)}`, color: j.sub, px: s2, weight: 600 }]), Q(l2, [], void 0, i3 ? he(i3[1], i3[0]) : void 0);
    }
    let x2 = n2.ch === `whisper` ? R(`var(--ch-whisper)`, 70, `#000000`) : S.ink900, C2 = [], w2 = h(n2), T2 = w2 ? p(n2.text) : void 0, E2 = w2 ? f(n2.text) : void 0, O2 = b2.add(new D(a2, { dir: `col`, align: `stretch`, gap: 4, pad: [5, 8, 6, 10] }, c2 ? `chat-bub-me` : `chat-bub`, c2 ? Ne : Me)), A2 = O2.add(new k(a2, { dir: `row`, align: `center`, gap: 6 })), M2 = w2 ? oe(a2, 24, 30) : 0, N2 = A2.add(new L(a2, { maxW: y2 - 18 - (w2 ? M2 + 6 : 0), grow: 1, shrink: 1 }, { px: K(a2, `sm`), lh: 1.4, lines: 99, pretty: true }));
    if (N2.set(ve(n2, x2, e2, C2)), Q(N2, C2), w2 && A2.add(new B(a2, {}, { size: `xs`, round: true, variant: `soft`, icon: `conversation`, tip: o(`ui.chat.tr.${T2?.wait ? `wait` : E2 ? `orig` : T2?.out ? `show` : `btn`}`) }, () => _(n2.text))).c.setAlpha(T2?.wait ? 0.5 : 1), E2) {
      O2.add(new D(a2, { h: 1 }, `chat-tr-rule`, { r: 0, fill: S.sky300 })), O2.add(new L(a2, { maxW: y2 - 18 }, { px: K(a2, `sm`), lh: 1.4, lines: 99, pretty: true })).set([{ s: E2, color: j.body, weight: 600, italic: true }]);
      let e3 = O2.add(new k(a2, { dir: `row`, justify: `end` })).add(new L(a2, {}, { px: K(a2, `xs`), lh: 1.3, lines: 1 }));
      e3.set([{ s: `${o(`ui.chat.tr.done`)} · `, color: j.sub, weight: 600 }, { s: o(`ui.chat.tr.orig`), color: j.link, weight: 700, key: `tr`, mark: [`rgba(0,0,0,0)`, S.blue500], markPad: 0, under: S.blue500, underW: 1 }]), Q(e3, [], void 0, void 0, () => _(n2.text));
    }
    n2.voice && (this.voice = O2.add(new Ce(a2, n2.voice))), { pin: this.pin } = Ee(b2, n2, e2, y2);
  }
}, Fe = class extends k {
  sc;
  views = /* @__PURE__ */ new Map();
  none;
  noneL;
  lines = [];
  cx = null;
  limit = q;
  stick = true;
  toBottom = true;
  fresh = [];
  relayout;
  ph = 0;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `stretch`, ...t2 }), this.relayout = n2, this.sc = this.add(new re(e2, { grow: 1, shrink: 1 }, { fade: false, content: { dir: `col`, align: `stretch`, pad: [2, 4, 2, 4] } })), this.none = this.sc.content.add(new k(e2, { dir: `col`, align: `center`, justify: `center`, grow: 1, pad: [0, 12] })), this.noneL = this.none.add(new ee(e2, {}, { px: e2.fs(`xs`), weight: 700, color: j.sub, align: `center` }, 1.4, 0));
  }
  follow() {
    this.stick && (this.toBottom = true);
  }
  bottom() {
    this.stick = true, this.toBottom = true, this.limit = q;
  }
  set(e2, t2, n2, r2, i2) {
    let a2 = this.root, o2 = s.narrow;
    if (!this.cx || this.cx.w !== t2 || this.cx.narrow !== o2) {
      for (let e3 of this.views.values()) this.sc.content.remove(e3.n);
      this.views.clear(), this.cx = { root: a2, w: t2, narrow: o2, u: a2.k / (C() * a2.tz), born: n2 };
    }
    let c2 = this.cx;
    this.stick && e2.length !== this.lines.length && (this.toBottom = true), this.lines = e2;
    let l2 = Math.max(0, e2.length - this.limit), u2 = e2.slice(l2), d2 = /* @__PURE__ */ new Set(), f2 = [this.none], p2 = 0;
    u2.forEach((e3, t3) => {
      let r3 = t3 > 0 && ue(e3, u2[t3 - 1]), a3 = e3.text === `— Lịch sử trò chuyện phiên trước —` ? `d` : e3.from && e3.ch !== `system` ? `p${r3 ? `c` : ``}${ye(e3)}` : `s`, o3 = this.views.get(e3.id);
      if (o3 && o3.sig !== a3 && (this.sc.content.remove(o3.n), o3 = void 0), !o3) {
        let t4 = a3 === `d` ? new De(c2) : a3 === `s` ? new Oe(c2, e3) : new Pe(c2, e3, r3);
        this.sc.content.add(t4), o3 = { n: t4, sig: a3 }, this.views.set(e3.id, o3), i2 && e3.time > n2 && this.fresh.push(t4);
      }
      d2.add(e3.id);
      let s2 = o3.n;
      s2.shown = true, s2.lay.pad[0] = s2.padTop + Math.max(t3 ? p2 : 0, s2.gap[0]), p2 = s2.gap[1], f2.push(s2);
    });
    let m2 = new Set(e2.map((e3) => e3.id));
    for (let [e3, t3] of this.views) d2.has(e3) || (m2.has(e3) ? t3.n.shown = false : (this.sc.content.remove(t3.n), this.views.delete(e3)));
    let h2 = this.sc.content, g2 = h2.kids.filter((e3) => !f2.includes(e3));
    h2.kids = [...f2, ...g2], h2.lay.pad[2] = 2 + p2, this.none.shown = !u2.length && !!r2, this.noneL.text = r2, this.noneL.setWrap(t2 - 24), a2.dirty();
  }
  tick(e2) {
    let t2 = this.sc;
    this.toBottom ? (t2.scrollTo(t2.max), this.toBottom = false, this.stick = true) : this.stick = t2.max - t2.pos < 60;
    for (let e3 of this.fresh.splice(0)) e3.c.active && ae(e3, 0, 5, 220);
    if (t2.max > 0 && t2.pos < 30 && this.lines.length > this.limit && this.cx) {
      let e3 = t2.max, n2 = t2.pos;
      this.limit += q, this.set(this.lines, this.cx.w, this.cx.born, this.noneL.text, false), this.relayout(), t2.scrollTo(n2 + (t2.max - e3));
    }
    if (m.playing) {
      this.ph = (this.ph + e2 / 600) % 2;
      for (let e3 of this.views.values()) e3.n.voice?.id === m.playing && e3.n.voice.sync(this.ph);
    }
  }
  sync() {
    for (let e2 of this.views.values()) e2.n.shown && e2.n.sync(this.ph);
  }
};
export { Z as i, X as n, we as r, Fe as t };
