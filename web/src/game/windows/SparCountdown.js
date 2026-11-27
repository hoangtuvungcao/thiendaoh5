// Thiên Kiếp Lục — src/game/windows/SparCountdown.js
import "../core/rolldownRuntime.js";
import { U as e } from "../core/client.js";
import { v as t } from "../network/track.js";
import { _ as n, v as r } from "../core/i18nTranslator.js";
import { u as i } from "../core/gameSessionStore.js";
import { j as a } from "../hud/BossDamageRankingHud.js";
import { a as o } from "../core/indexClient.js";
import { n as s } from "../engine/motion.js";
import { t as c } from "../engine/phaser.js";
import { n as l } from "../ui/font.js";
import { $ as u, Q as d, U as f, ct as p, r as m } from "../ui/canvasFlexLayoutNode.js";
import { I as h, M as g } from "../ui/layout.js";
import { M as _, S as v, x as y } from "../ui/pop.js";
import { F as b } from "../ui/canvasButtonsAndInputs.js";
import { nt as x, zt as S } from "../ui/window.js";
import { n as C } from "../ui/plate.js";
c();
var w = (e2, t2) => e2 ? e2.startsAt - t2 : -1 / 0, T = (e2) => e2 > 0 ? Math.ceil(e2 / 1e3) : e2 > -900 ? 0 : -1, E = (e2) => (e2 % 1e3 || 1e3) / 1e3;
function D(e2) {
  e2 > 0 ? t.sfx(`click`, { gain: 1 }) : e2 === 0 && t.sfx(`stinger`);
}
function O(e2, t2, n2, r2) {
  let i2 = (e3, t3) => 1 - 3 * t3 + 3 * e3, a2 = (e3, t3) => 3 * t3 - 6 * e3, o2 = (e3) => 3 * e3, s2 = (e3, t3, n3) => ((i2(t3, n3) * e3 + a2(t3, n3)) * e3 + o2(t3)) * e3, c2 = (e3, t3, n3) => 3 * i2(t3, n3) * e3 * e3 + 2 * a2(t3, n3) * e3 + o2(t3);
  return (i3) => {
    if (i3 <= 0) return 0;
    if (i3 >= 1) return 1;
    let a3 = i3;
    for (let t3 = 0; t3 < 8; t3++) {
      let t4 = c2(a3, e2, n2);
      if (Math.abs(t4) < 1e-6) break;
      a3 -= (s2(a3, e2, n2) - i3) / t4;
    }
    return s2(Math.max(0, Math.min(1, a3)), t2, r2);
  };
}
var k = O(0.2, 1.4, 0.4, 1), A = O(0.2, 0.9, 0.3, 1);
function j(e2, t2, n2) {
  for (let r2 = 1; r2 < t2.length; r2++) {
    let [i2, a2] = t2[r2 - 1], [o2, s2] = t2[r2];
    if (e2 <= o2) return a2 + (s2 - a2) * n2((e2 - i2) / (o2 - i2 || 1));
  }
  return t2[t2.length - 1][1];
}
var M = class extends m {
  inner;
  front;
  back = null;
  px;
  lh;
  pad;
  em = 0;
  constructor(e2, t2, n2) {
    super(e2, t2);
    let r2 = f() * e2.tz;
    this.px = n2.px, this.lh = n2.lh, this.pad = Math.ceil(((n2.glow?.[0] ?? 0) * 1.6 + n2.drop[0] + 2) * r2);
    let i2 = { fontFamily: u, fontSize: `${Math.round(n2.px * 10) / 10}px`, fontStyle: `${n2.weight}`, color: n2.color, padding: { x: this.pad, y: this.pad } };
    this.inner = this.scene.add.container(0, 0), this.c.add(this.inner), n2.glow && (this.back = this.scene.add.text(0, 0, ``, i2).setOrigin(0.5).setShadow(0, 0, n2.glow[1], n2.glow[0] * r2, false, true), this.inner.add(this.back)), this.front = this.scene.add.text(0, 0, ``, i2).setOrigin(0.5).setShadow(0, n2.drop[0] * r2, n2.drop[1], 0, false, true), n2.stroke && this.front.setStroke(n2.stroke[1], n2.stroke[0] * r2), this.inner.add(this.front), n2.spacing && (this.spacing = n2.spacing);
  }
  set text(e2) {
    e2 !== this.front.text && (this.front.setText(e2), this.back?.setText(e2), this.spacing = this.em, this.root.dirty());
  }
  set spacing(e2) {
    this.em = e2;
    let t2 = l(this.front.text, Math.round(e2 * this.px * 10) / 10);
    t2 !== this.front.letterSpacing && (this.front.setLetterSpacing(t2), this.back?.setLetterSpacing(t2));
  }
  intrinsic() {
    return [(this.front.width - this.pad * 2) / this.k, this.px * this.lh / this.k];
  }
  paint() {
    super.paint(), this.inner.setPosition(Math.round(this.w * this.k / 2), Math.round(this.h * this.k / 2));
  }
};
function N(t2) {
  let c2 = r.narrow, l2 = new g(t2, { depth: 90, place: (e2, t3, n2, i2) => [(e2 - n2) / 2, t3 * (r.short ? 0.3 : t3 > e2 ? 0.56 : 0.34) - i2 / 2], lay: { dir: `col`, align: `center`, gap: 8 } }), u2 = l2.top;
  u2.shown = false;
  let f2 = (e2) => x(e2, l2), O2 = c2 ? 150 : f2(245), N2 = l2.fs(`md`), P2 = u2.add(new m(l2, { dir: `row`, align: `center` })), F = P2.add(C(l2, { pad: c2 ? [4, 14] : [f2(10), f2(34)] }, `ribbon`)), I = F.add(new m(l2, { dir: `row`, align: `center`, gap: Math.round(N2 * 0.27 / l2.k) })), L = I.add(new _(l2, { shrink: 0 }, { px: N2, weight: 800, color: d.navy900 }, 1.25)), R = I.add(new _(l2, { shrink: 1 }, { px: N2, weight: 900, color: `#8f1f1f` }, 1.25)), z = u2.add(new m(l2, { w: O2, h: O2 })), B = Math.round(O2 * 0.44), V = z.add(new S(l2, `broadsword`, B)), H = z.add(new S(l2, `broadsword`, B));
  V.lay.abs = { x: Math.round(-O2 * 0.14), y: Math.round(O2 * 0.62 + B) }, V.c.setScale(1, -1), H.lay.abs = { x: Math.round(O2 * 1.14), y: Math.round(O2 * 0.62 + B) }, H.c.setAngle(180);
  let U = O2 * 0.08;
  z.add(new v(l2, { abs: { x: 0, y: 0 }, w: O2, h: O2 }, (e2, t3, n2) => {
    let r2 = n2 / 2, i2 = r2 - U * t3, a2 = n2 * 0.32, o2 = (t4, n3 = 0) => {
      e2.beginPath(), e2.arc(r2, r2 + n3, t4, 0, Math.PI * 2);
    };
    e2.save(), e2.shadowColor = `rgba(20,30,60,0.45)`, e2.shadowBlur = 22 * t3, e2.shadowOffsetY = 8 * t3, o2(r2), e2.fillStyle = `#000`, e2.fill(), e2.restore();
    let s2 = e2.createLinearGradient(0, 0, 0, n2);
    s2.addColorStop(0, `#fff1a8`), s2.addColorStop(0.45, `#f4c13c`), s2.addColorStop(1, `#c98a14`), o2(r2 - 0.75 * t3), e2.fillStyle = s2, e2.fill(), e2.strokeStyle = `#8a5a00`, e2.lineWidth = 1.5 * t3, e2.stroke(), e2.strokeStyle = `rgba(255,255,255,0.75)`, e2.lineWidth = 1.5 * t3, e2.beginPath(), e2.arc(r2, r2, r2 - 3 * t3, Math.PI * 1.1, Math.PI * 1.75), e2.stroke();
    let c3 = Math.hypot(i2, n2 - a2), l3 = e2.createRadialGradient(r2, a2, 0, r2, a2, c3);
    l3.addColorStop(0, d.rose600), l3.addColorStop(0.8, p(d.rose700, 45, `#000000`)), l3.addColorStop(1, p(d.rose700, 45, `#000000`)), o2(i2), e2.fillStyle = l3, e2.fill(), e2.strokeStyle = `#8a5a00`, e2.lineWidth = 1 * t3, e2.stroke(), e2.save(), o2(i2), e2.clip(), e2.beginPath(), e2.rect(-n2, -n2, n2 * 3, n2 * 3), e2.arc(r2, r2 + 3 * t3, i2, 0, Math.PI * 2), e2.fillStyle = `rgba(255,255,255,0.22)`, e2.fill(`evenodd`), e2.restore();
  }, 30));
  let W = z.add(new y(l2, { abs: { x: 0, y: 0 }, w: O2, h: O2 }, { color: `#fff27a`, width: 4.5, track: `rgba(255,255,255,0)` })), G = z.add(new M(l2, { abs: { x: 0, y: 0 }, w: O2, h: O2 }, { px: r.short ? l2.fs(`x3`) * 2.4 : Math.round(O2 * l2.k * 0.38), weight: 900, color: `#ffffff`, lh: 1, drop: [4, `rgba(60,8,8,0.45)`], stroke: [c2 ? 5 : 8, `#6e1010`] })), K = r.short ? l2.fs(`x3`) * 1.3 : l2.fs(`x3`), q = u2.add(new M(l2, {}, { px: K, weight: 900, color: d.gold100, lh: 1.1, drop: [3, `rgba(20,30,60,0.45)`], glow: [26, `rgba(255,214,90,0.85)`], spacing: 0.06, stroke: [c2 ? 5 : 7, d.navy900] }));
  q.text = n(`ui.spar.go`);
  let J = -1, Y = -1, X = 0, Z = null, Q = null, $ = false;
  function ee() {
    Z?.remove(), Z = null;
    let e2 = G.inner;
    if (s()) {
      e2.setScale(1).setAlpha(1);
      return;
    }
    let n2 = { p: 0 }, r2 = () => {
      e2.setScale(j(n2.p, [[0, 1.7], [0.6, 0.94], [1, 1]], k)).setAlpha(j(n2.p, [[0, 0.5], [0.6, 1], [1, 1]], k));
    };
    r2(), Z = t2.tweens.add({ targets: n2, p: 1, duration: 420, onUpdate: r2, onComplete: () => {
      Z = null, e2.setScale(1).setAlpha(1);
    } });
  }
  function te() {
    Q?.remove(), Q = null;
    let e2 = q.inner;
    if (q.spacing = 0.06, s()) {
      e2.setScale(1).setAlpha(1);
      return;
    }
    let n2 = { p: 0 }, r2 = () => {
      let t3 = n2.p;
      e2.setScale(j(t3, [[0, 0.6], [0.25, 1.08], [0.7, 1], [1, 1.12]], A)).setAlpha(j(t3, [[0, 0], [0.25, 1], [0.7, 1], [1, 0]], A)), q.spacing = t3 < 0.25 ? j(t3, [[0, 0.4], [0.25, 0.08]], A) : 0.06;
    };
    r2(), Q = t2.tweens.add({ targets: n2, p: 1, duration: 900, onUpdate: r2, onComplete: () => {
      Q = null, q.spacing = 0.06;
    } });
  }
  let ne = [h(() => {
    let t3 = a.msg, r2 = o.now, i2 = T(w(t3, r2)), s2 = t3?.foe ?? ``;
    e(() => {
      if (X = t3?.startsAt ?? 0, L.text = `${n(`ui.spar.title`)} ·`, R.text = s2, i2 === J) return;
      let e2 = J;
      J = i2, J !== Y && (Y = J, D(J)), u2.shown = J >= 0, P2.shown = z.shown = J > 0, q.shown = J === 0, J > 0 ? (G.text = String(J), $ = !(e2 > 0), ee()) : J === 0 && te();
    });
  })];
  return { root: l2, tick: () => {
    if (J <= 0) return;
    let e2 = Math.min(560, t2.scale.width / l2.k - 32);
    F.lay.maxW !== e2 - 40 && (F.lay.maxW = e2 - 40, l2.dirty()), W.set(E(X - i())), $ && P2.w > 0 && ($ = false, s() || b(P2, 0, 8, 350));
  }, destroy: () => {
    for (let e2 of ne) e2();
    Z?.remove(), Q?.remove(), l2.destroy();
  } };
}
var P = { id: `results`, layer: `top`, make: N };
export { P as block, N as sparCountdown };
