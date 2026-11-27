// Thiên Kiếp Lục — src/game/core/evScene.js
import { Qs as e } from "../data/maps.js";
import { ao as t } from "../data/tongVan.js";
import { I as n, r } from "../data/liveops.js";
import { _ as i, a, n as o, v as s } from "./i18nTranslator.js";
import { tt as c } from "../hud/BossDamageRankingHud.js";
import { t as l } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { In as u } from "../network/net.js";
import "../engine/motion.js";
import { C as d } from "../ui/copy.js";
import { U as f, n as p, r as m, rt as h } from "../ui/canvasFlexLayoutNode.js";
import "../ui/layout.js";
import { N as g, S as _ } from "../ui/pop.js";
import "../ui/scroll.js";
import "../ui/canvasButtonsAndInputs.js";
import { zt as v } from "../ui/window.js";
import { jn as y } from "../data/itemsAndEquipmentCatalog.js";
import "../data/money.js";
import "../data/reward.js";
import { a as b, i as x } from "../ui/claim.js";
import "../shared/parts.js";
import "../ui/parts.v3.js";
import "./evPage.js";
import "../shared/act.js";
function S(e2) {
  let t2 = e2.replace(/([.!?。！？])\s+|([。！？])/g, (e3, t3, n3) => `${t3 ?? n3}
`).split(`
`).map((e3) => e3.trim()).filter(Boolean), n2 = /\s*[（(]([^（()）]+)[)）]/g, r2 = [...e2.matchAll(n2)];
  if (t2.length !== 1 || r2.length !== 1) return t2;
  let i2 = r2[0][1].trim();
  return [t2[0].replace(n2, ``), i2.charAt(0).toLocaleUpperCase() + i2.slice(1)];
}
var C = () => s.dev === `phone`, w = (e2) => Math.min(9, Math.max(3.5, e2 / f() * 0.24)), T = (e2, t2 = `#ffffff`, n2 = 0, r2 = 900) => ({ px: e2, weight: r2, color: t2, halo: `#14244a`, stroke: Math.max(n2, w(e2)), shadowY: 1 }), E = `#ffd84a`, D = (e2) => e2 * 0.36, O = (t2) => t2.exchange ? e[t2.exchange.token]?.icon ?? `present` : t2.kind === `topup` ? `cut-diamond` : t2.kind === `spend` ? `treasure-pavilion` : t2.premium ? `scroll-unfurled` : t2.kind === `login` ? `paper-lantern` : t2.mult ? `lightning-helix` : u(t2) ?? `crossed-swords`, k = (e2) => {
  if (e2 === `race`) return `podium-winner`;
  let n2 = e2.startsWith(`festival:`) ? void 0 : t.find((t2) => t2.id === e2);
  return n2 ? O(n2) : `paper-lantern`;
}, A = (e2, t2 = `scroll-unfurled`) => e2.flatMap(S).map((e3, n2) => [n2 ? `checklist` : t2, e3]);
function j(e2, t2, s2 = [l.eventDesc(e2.id)]) {
  let c2 = n(e2, t2), u2 = c2.to - 1;
  return [...Number.isFinite(c2.from) ? [[`calendar`, `${a(c2.from)} ${o(c2.from)} – ${a(u2)} ${o(u2)}`]] : [], ...A(s2, O(e2)), ...e2.tiers?.length && !e2.mult ? [[`present`, i(`ui.activity.helpGrace`, { left: d(r) })]] : []];
}
h.lg;
function M(e2, t2) {
  let n2 = t2().find((t3) => e2.can(t3));
  if (!n2 || b() || e2.eventAction.on) return;
  let r2 = n2, i2 = n2.k === `event` ? n2.ev : ``;
  e2.eventAction.run(() => x(r2), { key: `all:${i2}`, ms: 5e3 * t2().length, until: () => {
    if (e2.can(r2)) return false;
    let n3 = t2().find((t3) => e2.can(t3));
    return !n3 || (r2 = n3, x(n3), false);
  } });
}
var N = class extends _ {
  constructor(e2, t2, n2 = {}) {
    super(e2, { w: t2, h: t2, shrink: 0, ...n2 }, (e3, t3, n3, r2) => {
      let i2 = n3 / 2, a2 = r2 / 2, o2 = Math.min(n3, r2) / 2, s2 = (t4) => {
        e3.beginPath(), e3.arc(i2, a2, o2 * t4, 0, Math.PI * 2), e3.fill();
      };
      e3.fillStyle = `rgba(20,36,74,0.6)`, s2(1), e3.fillStyle = `#ffffff`, s2(0.93);
      let c2 = e3.createLinearGradient(0, a2 - o2, 0, a2 + o2);
      c2.addColorStop(0, `#62d21c`), c2.addColorStop(1, `#259a12`), e3.fillStyle = c2, s2(0.78), e3.lineWidth = o2 * 0.26, e3.lineCap = `round`, e3.lineJoin = `round`, e3.strokeStyle = `#ffffff`, e3.beginPath(), e3.moveTo(i2 - o2 * 0.36, a2 + o2 * 0.04), e3.lineTo(i2 - o2 * 0.1, a2 + o2 * 0.3), e3.lineTo(i2 + o2 * 0.4, a2 - o2 * 0.26), e3.stroke();
    }), this.update(`ck`);
  }
}, P = (e2) => i(`ui.activity.opensAt`, { time: o(e2), day: y(e2), date: a(e2) }), F = (e2) => c(i(`ui.activity.timeStarts`, { left: d(e2) })), I = (e2) => c(i(`ui.activity.claimLeft`, { left: d(e2) })), L = { d: { soon: { px: 30, sub: 22, ic: 52, gap: 19, row: 8 }, left: { px: 24, sub: 0, ic: 32, gap: 9, row: 0 }, done: { px: 34.5, sub: 0, ic: 43, gap: 13, row: 0 } }, m: { soon: { px: 18.4, sub: 13.9, ic: 29, gap: 9.6, row: -2 }, left: { px: 16.5, sub: 0, ic: 23, gap: 7, row: 0 }, done: { px: 17.3, sub: 0, ic: 25, gap: 8.7, row: 0 } } }, R = `#d9213b`, z = class extends m {
  tx;
  subTx;
  get;
  constructor(e2, t2, n2, r2, i2, a2) {
    let { LC: o2, FC: s2 } = t2, c2 = L[C() ? `m` : `d`][n2];
    super(e2, { dir: `col`, align: `center`, gap: o2(c2.row) });
    let l2 = this.add(new m(e2, { dir: `row`, align: `center`, gap: o2(c2.gap) })), u2 = Math.round(o2(c2.ic));
    l2.add(n2 === `done` ? new N(e2, u2) : new v(e2, `hourglass`, u2));
    let d2 = s2(c2.px), h2 = (e3) => typeof e3 == `function` ? e3() : e3;
    this.tx = l2.add(new p(e2, {}, n2 === `left` ? { px: d2, weight: 800, color: R, halo: `#ffffff`, stroke: Math.max(2.5, d2 * 0.16 / f()) } : T(d2, E, Math.max(3, d2 * 0.15 / f())), h2(r2))), this.subTx = i2 ? this.add(new p(e2, {}, T(s2(c2.sub)), h2(i2))) : null, this.get = () => {
      let e3 = h2(r2), t3 = i2 ? h2(i2) : ``;
      this.tx.text !== e3 && (this.tx.text = e3), this.subTx && this.subTx.text !== t3 && (this.subTx.text = t3), a2 && (g(this.tx, d2, a2 - u2 - o2(c2.gap), 0.7), this.subTx && g(this.subTx, s2(c2.sub), a2, 0.7));
    }, this.get();
  }
  refresh() {
    this.get();
  }
}, B = (e2, t2, n2, r2, i2, a2) => new z(e2, t2, n2, r2, i2, a2);
h.md;
export { j as a, B as c, I as i, T as l, D as n, P as o, M as r, F as s, N as t, k as u };
