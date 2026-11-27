// Thiên Kiếp Lục — src/game/hud/SkillCastBarHud.js
import "../core/rolldownRuntime.js";
import { R as e } from "../data/contentRef.js";
import { d as t, v as n } from "../core/i18nTranslator.js";
import { r, u as i } from "../core/gameSessionStore.js";
import { t as a } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { wo as o } from "../network/net.js";
import { n as s } from "../engine/motion.js";
import { t as c } from "../engine/phaser.js";
import { Q as l, Y as u, Z as d, dt as f, i as p, n as m, r as h, rt as g } from "../ui/canvasFlexLayoutNode.js";
import { I as _, M as v, _ as y } from "../ui/layout.js";
import { k as b } from "../ui/pop.js";
import { at as x } from "../ui/window.js";
import { t as S } from "./SkillShortcutBarHud.js";
import { r as C } from "./AutoCombatStatusHud.js";
c();
var w = [0.45, `rgba(255,255,255,0.45)`, `rgba(255,255,255,0.12)`], T = class extends h {
  track;
  fill = null;
  fsk = null;
  label;
  want = 0;
  now = -1;
  dr = null;
  kindV;
  constructor(e2, t2, n2, r2 = false) {
    super(e2, t2), this.kindV = n2, this.track = this.add(new p(e2, { abs: { x: 0, y: 0 } }, `sysbar${t2.h}`, { r: g.sm, border: [1, l.navy800], fill: [[0, l.navy900], [1, `#2f3d62`]], gloss: w, drop: [[1, 0, `rgba(255,255,255,0.7)`]] })), this.label = r2 ? this.add(new m(e2, { abs: { x: 0, y: 0 } }, { px: e2.fs(`micro`), weight: 900, color: `#ffffff`, halo: l.navy900, stroke: 2.5, shadowY: 1, align: `center` })) : null;
  }
  set value(e2) {
    this.dr = null, this.want = Math.max(0, Math.min(1, Number.isFinite(e2) ? e2 : 0));
  }
  set kind(e2) {
    e2 !== this.kindV && (this.kindV = e2, this.fill?.destroy(), this.fill = null, this.root.dirty());
  }
  drain(e2, t2) {
    this.dr = { end: performance.now() + e2, total: t2 }, this.now = -1;
  }
  intrinsic() {
    return [this.lay.w ?? 60, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    this.track.lay.w = n2, this.track.lay.h = r2, this.track.measure(), this.label && (this.label.lay.w = n2, this.label.lay.h = r2, this.label.measure()), super.arrange(e2, t2, n2, r2);
    let i2 = this.k, a2 = r2 - 2;
    this.fsk = u(this.scene, `sysfill-${this.kindV}${a2}`, { r: g.sm - 1, h: a2, fill: d[this.kindV].map((e3, t3) => [t3 === 0 ? 0 : t3 === 1 ? 0.55 : 1, e3]), gloss: w }, i2), (!this.fill || this.fill.texture.key !== this.fsk.key) && (this.fill?.destroy(), this.fill = this.scene.add.nineslice(Math.round(i2), Math.round(i2), this.fsk.key, void 0, 1, this.fsk.h, this.fsk.l, this.fsk.r, 0, 0).setOrigin(0, 0), this.c.addAt(this.fill, 1)), this.now = -1, this.tick();
  }
  tick(e2 = 16) {
    if (!this.fill || !this.fsk) return;
    let t2 = this.dr ? Math.max(0, Math.min(1, (this.dr.end - performance.now()) / this.dr.total)) : this.want, n2 = this.now < 0 || this.dr ? t2 : this.now + (t2 - this.now) * Math.min(1, e2 / 60);
    if (Math.abs(n2 - this.now) < 5e-4 && this.now >= 0) return;
    this.now = Math.abs(n2 - t2) < 1e-3 ? t2 : n2;
    let r2 = this.k, i2 = Math.round((this.w - 2) * r2), a2 = Math.round(i2 * this.now), o2 = this.fsk.l + this.fsk.r;
    this.fill.setVisible(a2 >= o2 * 0.5), a2 >= o2 * 0.5 && this.fill.setSize(Math.max(a2, o2), this.fsk.h);
  }
}, E = () => {
  let e2 = y();
  return n.short ? Math.max(Math.max(e2.dockClear, S.landTop) + 8, C() + 6) : e2.dockClear + 8;
}, D = () => n.dev === `phone` ? 0 : E() + 24;
function O(c2) {
  let u2 = n.dev === `phone`, d2 = u2 ? 200 : 400, S2 = u2 ? 20 : 36, w2 = S2 + 1, D2 = new v(c2, { depth: 22, place: (e2, t2, n2, r2) => {
    let i2 = y();
    return u2 ? [e2 - i2.edgeR - n2, t2 - i2.dockClear - r2] : [(e2 - n2) / 2, t2 - E() - r2];
  } }), O2 = D2.top.add(new h(D2, { w: d2, h: w2 })), k2 = w2 - 10, A = d2 - k2, j = (w2 - S2) / 2;
  O2.add(new p(D2, { abs: { x: k2 - 3.5, y: j - 3.5 }, w: A + 7, h: S2 + 7 }, `cast-ring${S2}`, { r: g.pill, border: [1.5, l.navy800], inset: [[2, `#ffffff`]], fill: l.navy800, drop: [[3, 0, f(0.3)]] }));
  let M = O2.add(new T(D2, { abs: { x: k2, y: j }, w: A, h: S2 }, `tv`, true));
  M.label.style({ px: u2 ? D2.fs(`xs`) : n.short ? x(D2, 22) : D2.fs(`md`), weight: 800, stroke: 3.5 }), M.label.lay.dx = u2 ? 4 : -10;
  let N = O2.add(new m(D2, { abs: { r: 12, y: j + (S2 - (u2 ? 0 : (n.short ? x(D2, 21) : D2.fs(`md`)) / D2.k * 1.25)) / 2 } }, { px: u2 ? D2.fs(`xs`) : n.short ? x(D2, 21) : D2.fs(`md`), weight: 800, color: `#ffffff`, halo: l.navy900, stroke: 3, shadowY: 1 }));
  N.shown = !u2, O2.add(new p(D2, { abs: { x: -3, y: -3 }, w: w2 + 6, h: w2 + 6 }, `cast-seal${w2}`, { r: g.pill, fill: [[0, `#ffe58a`], [1, `#d99a26`]], border: [1.5, `#9a6a18`], drop: [[2, 3, f(0.3)]] }));
  let P = O2.add(new b(D2, { abs: { x: 0, y: 0 } }, w2, false, `round`, 1)), F = ``, I = 1, L = 0, R = -1, z = _(() => {
    let t2 = r.casting, n2 = t2 ? e(t2.skill) : null, i2 = !!t2 && !!n2 && !o.edit;
    if (i2 && !O2.shown && (O2.c.setAlpha(+!!s()), s() || c2.tweens.add({ targets: O2.c, alpha: 1, duration: 150, ease: `Cubic.easeOut` })), O2.shown = i2, !i2) {
      F = ``;
      return;
    }
    n2.id !== F && (F = n2.id, P.setIcon(n2.icon)), I = n2.castMs || 1, L = t2.ends;
  }), B = () => {
    if (!F) return;
    let e2 = Math.max(0, L - i());
    M.value = 1 - e2 / I, M.label.text = a.skill(F), u2 || (N.text = t(Math.round(e2 / 100) / 10));
  };
  return { root: D2, hideIn: [`covered`], tick: (e2) => {
    O2.shown && (n.short && C() !== R && (R = C(), D2.dirty()), B(), M.tick(e2));
  }, destroy: () => {
    z(), c2.tweens.killTweensOf(O2.c), D2.destroy();
  } };
}
var k = { id: `cast`, make: O };
export { O as n, D as r, k as t };
