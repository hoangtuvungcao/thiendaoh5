// Thiên Kiếp Lục — src/game/hud/WorldChatBarHud.js
import "../core/rolldownRuntime.js";
import { wt as e } from "../data/nguyenThan.js";
import { _ as t, v as n } from "../core/i18nTranslator.js";
import "../data/shared.js";
import { a as r } from "../core/indexClient.js";
import { G as i, J as a } from "../network/net.js";
import { t as o } from "../engine/phaser.js";
import { Q as s, U as c, X as l, c as u, i as d, n as f, r as p, rt as m, z as chatDensity } from "../ui/canvasFlexLayoutNode.js";
import { r as h, t as g } from "../ui/parts.js";
import { I as _, M as v, _ as y, u as b, v as x } from "../ui/layout.js";
import { I as ee, L as S } from "../ui/canvasButtonsAndInputs.js";
import { C } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as te, c as w, f as T, g as E, i as ne, m as re, p as D, r as ie, t as O, u as k } from "./SkillShortcutBarHud.js";
import { n as ae } from "../core/seatSeal.js";
import { i as oe, n as A, r as se } from "../core/log.js";
o();
var ce = { whisper: `love-letter`, guild: `pagoda`, party: `three-friends` }, le = (e2, t2) => t2 * c() * e2.tz / e2.k;
function j(e2, n2, r2 = true) {
  let i2 = E(e2), a2 = S(i2, 45, n2), o2 = [];
  e2.voice && o2.push({ s: `${t(`ui.chat.voice.tag`)} ${Math.max(1, Math.round(e2.voice.ms / 1e3))}″`, color: a2 });
  let c2 = r2 ? w(e2) : ``;
  c2 && o2.push({ s: c2, color: a2 }, { s: ` · `, color: n2 });
  for (let t2 of T(e2)) t2.k === `item` ? o2.push({ s: k(t2.it), color: S(C(t2.it), 60, n2) }) : t2.k === `me` ? o2.push({ s: t2.s, color: n2, mark: [`var(--gold-400)`, `var(--gold-900)`] }) : t2.k === `num` ? o2.push({ s: t2.s, color: a2 }) : o2.push({ s: t2.s, color: n2 });
  let l2 = D(e2)?.spot;
  return l2 && o2.push(...o2.length ? [{ s: ` `, color: n2 }] : [], { s: l2, color: s.gold300, weight: 700 }), o2;
}
var ue = 3, de = 3, M = 10, N = 9, P = 13, F = 4;
function chatTickerLines(root, requested, lineHeight, nudgeHeight, padTop, bottom) {
  if (!n.touch || !n.short) return requested;
  let height = root.scene.scale.height / root.k, clearance = 12 * chatDensity() / root.k;
  let available = Math.min(height * 0.42, height - bottom - y().bandTop - clearance) - nudgeHeight - padTop - 7;
  return Math.max(1, Math.min(requested, Math.floor((available + F) / (lineHeight + F))));
}
function I(o2) {
  let C2 = y().chatW, w2 = n.short, T2 = n.narrow && !w2, E2 = () => y().chatBottom, D2 = new v(o2, { depth: 50, place: (e2, t2, n2, r2) => [w2 ? b(e2, n2) : y().edge, t2 - E2() - r2], lay: { w: C2 } }), k2 = (e2, t2) => ({ r: m.lg, feather: 10, fill: [[0, `rgba(23,40,63,${e2})`], [1, `rgba(23,40,63,${t2})`]] }), I2 = { on: k2(0, 0.2), hover: k2(0.06, 0.3), quiet: k2(0, 0.1) }, L2 = `chat-ticker-a`, touchSlot = n.touch ? 44 * chatDensity() / D2.k : 0, R = Math.max(le(D2, 28), touchSlot), z = w2 ? R + 2 : 9, B = D2.top.add(new d(D2, { dir: `col`, gap: F, pad: [7, z, 7, 9], w: C2, justify: n.narrow ? `end` : `start` }, L2, I2.on)), V = C2 - (z + 9), H = Math.max(u(D2.fs(n.dev === `desktop` || n.dev === `laptop` ? `sm` : `xs`)), n.touch ? 12 * chatDensity() : 0), U = Math.max(u(D2.fs(`xs`)), n.touch ? 12 * chatDensity() : 0), W = Math.max(Math.round(U * 1.7 / D2.k), touchSlot), G = B.add(new p(D2, { dir: `row`, gap: 6, abs: { x: 7, y: -W / 2 }, maxW: V })), fe = [`whisper`, `guild`, `party`].map((e2, t2) => {
    let n2 = G.add(new d(D2, { dir: `row`, gap: 4, align: `center`, h: W, minW: touchSlot, maxW: n.touch ? Math.max(touchSlot, (V - 12) / 3) : void 0, pad: [0, 8, 0, 6] }, `chat-nudge`, l(m.pill))), r2 = n2.add(new h(D2, x(13), ``)), i2 = n2.add(new f(D2, { shrink: 1 }, { px: U, weight: 700, color: s.ink900 })), a2 = n2.add(new f(D2, { shrink: 0 }, { px: U, weight: 800, color: s.rose600 }));
    return n2.onTap(() => {
      let e3 = O.nudges[t2];
      e3 && ne(e3.ch);
    }), { row: n2, ic: r2, lb: i2, n: a2 };
  }), K = Array.from({ length: Math.max(M, N, P) + 1 }, () => {
    let e2 = B.add(new p(D2, { dir: `col`, align: `start` }));
    return { box: e2, r: e2.add(new ee(D2, { w: V }, { px: H, lh: 1.35, lines: 99, halo: s.navy900 })), grid: null, gid: -1 };
  }), q = K.map((e2) => e2.r), J = B.add(new p(D2, { abs: w2 ? { r: 0, b: 0 } : { r: 0, y: 0 } })), Y = null;
  if (w2) {
    let e2 = J.add(new p(D2, { w: R, h: R, dir: `row`, align: `center`, justify: `center` }));
    Y = e2.add(new f(D2, {}, { px: U, weight: 800, color: `#ffffff`, halo: s.navy900, stroke: 3, shadowY: 1 }, `▲`)), e2.onTap(() => {
      a.tall = !a.tall;
    });
  }
  let pe = J.add(new g(D2, { abs: w2 ? { r: R / 2 - 7, y: -12 } : { r: -8, y: -7 } })), me = J.add(new g(D2, { abs: w2 ? { r: R / 2 - 5.5, y: -9 } : { r: -3, y: -3 } })), X = false, Z = false, Q = () => B.setSkin(Z ? `${L2}-h` : X ? `${L2}-q` : L2, Z ? I2.hover : X ? I2.quiet : I2.on);
  B.onTap(ie), n.touch || (B.c.on(`pointerover`, () => {
    Z = true, Q();
  }), B.c.on(`pointerout`, () => {
    Z = false, Q();
  }));
  let $ = ``, he = _(() => {
    let l2 = te(r.sec), u2 = O.callN, d2 = O.nudges;
    B.shown = !O.open, X = l2.quiet && !n.narrow, Q();
    let f2 = T2 ? ue : w2 ? a.tall ? M : de : n.dev === `tablet` ? P : N, p2 = d2.length ? W / 2 + 5 : 7;
    f2 = chatTickerLines(D2, f2, H * 1.35 / D2.k, d2.length ? W / 2 : 0, p2, E2());
    B.lay.pad[0] = p2, n.narrow && (B.lay.minH = p2 + 7 + f2 * H * 1.35 / D2.k + (f2 - 1) * F), Y && (Y.text = a.tall ? `▼` : `▲`), G.shown = d2.length > 0, fe.forEach((e2, t2) => {
      let n2 = d2[t2];
      e2.row.shown = !!n2, n2 && (e2.ic.name(ce[n2.ch]), e2.lb.text = n2.label, e2.lb.style({ color: S(`var(--ch-${n2.ch})`, 75, s.ink900) }), e2.n.text = n2.n > 9 ? `9+` : String(n2.n));
    });
    let m2 = (t2) => {
      let n2 = !!t2.horn && t2 === l2.horn, r2 = n2 ? s.gold100 : t2.kind === `boss` ? s.rose200 : `#ffffff`, a2 = n2 ? s.gold300 : t2.loud ? s.rose200 : null, u3 = !!t2.from && (n2 || t2.ch !== `system`), d3 = D2.k, f3 = t2.sect ? e[t2.sect]?.colors.accent : void 0, p3 = () => q.forEach((e2) => e2.redraw());
      return [...oe(o2, t2, U, D2.k / (c() * D2.tz), p3), ...u3 ? ae(o2, t2.who?.vc, { size: 16 * d3, name: !w2, px: U, ink: (e2) => S(e2, 55, `#ffffff`), gap: 4, done: p3 }) : [], ...u3 ? [{ s: `${t2.from}:`, color: a2 ?? S(f3 ?? s.blue500, 28, `#ffffff`), weight: 700, gap: 5 }] : [], ...u3 && !t2.item && i(t2.text) ? [{ s: ``, color: r2, gap: 4, box: { size: U * 1.25, bg: ``, r: 0, img: A(o2, `conversation`, `#ffffff`, p3), imgPx: U * 1.25 } }, { s: i(t2.text), color: r2 }] : j(t2, r2, false)];
    }, h2 = re(f2).filter((e2) => e2.id !== l2.horn?.id).reverse(), g2 = JSON.stringify([f2, X, u2, d2.length, p2, a.tall, l2.horn ? m2(l2.horn) : 0, h2.map(m2)]);
    if (g2 === $) return;
    $ = g2;
    let _2 = H * 1.35 / D2.k, v2 = f2 * _2 + (f2 - 1) * F - (!n.touch && d2.length ? W / 2 - 2 : 0), y2 = /* @__PURE__ */ new Set(), b2 = (e2, t2, n2, r2 = false, reserve = 0) => {
      let available = v2 - (y2.size ? F : 0) - reserve, lines = n.touch ? Math.floor(available / _2) : 99;
      if (lines < 1) return false;
      e2.r.style({ lines });
      e2.r.set(n2);
      let i2 = t2?.gain ? t2.id : -1;
      i2 !== e2.gid && (e2.grid && e2.box.remove(e2.grid), e2.grid = t2?.gain ? e2.box.add(se(D2, t2.gain, 23, V)) : null, e2.gid = i2), e2.grid?.measure();
      e2.grid && (e2.grid.shown = !n.touch || e2.r.lineCount * _2 + e2.grid.mh <= available);
      let a2 = e2.r.lineCount * _2 + (e2.grid?.shown ? e2.grid.mh : 0) + (y2.size ? F : 0);
      return (n.touch || !r2) && a2 > v2 ? false : (y2.add(e2), v2 -= a2, true);
    };
    h2[0] && b2(K.at(-1), h2[0], m2(h2[0]), true, n.touch && l2.horn ? _2 + F : 0), l2.horn && b2(K[0], l2.horn, m2(l2.horn), true);
    let x2 = K.length - 2;
    for (let e2 of h2.slice(1)) if (x2 < 1 || !b2(K[x2--], e2, m2(e2))) break;
    y2.size || b2(K.at(-1), null, [{ s: ``, color: `#ffffff`, gap: 4, box: { size: U * 1.25, bg: ``, r: 0, img: A(o2, `chat-bubble`, `#ffffff`, () => q.forEach((e2) => e2.redraw())), imgPx: U * 1.25 } }, { s: t(`ui.chat.open`), color: `#ffffff` }], true), K.forEach((e2) => {
      e2.box.shown = y2.has(e2);
    }), pe.count = u2 > 9 ? 0 : u2, me.count = u2 > 9 || 0, D2.dirty();
  });
  return { root: D2, hideIn: [`story`, `decor`, `covered`], destroy: () => {
    he(), D2.destroy();
  }, tick: () => {
    if (!B.shown) return;
    let e2 = Math.round(E2() + B.h + (G.shown ? W / 2 : 0));
    e2 !== O.landTop && (O.landTop = e2);
  } };
}
var L = { id: `chat`, make: I };
export { j as n, L as t };
