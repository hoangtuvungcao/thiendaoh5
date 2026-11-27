// Thiên Kiếp Lục — src/game/ui/card.js
import "../core/rolldownRuntime.js";
import { v as e } from "../core/i18nTranslator.js";
import { t } from "../engine/phaser.js";
import { G as n, Q as r, ct as i, i as a, r as o, rt as s, ut as c } from "./canvasFlexLayoutNode.js";
import { C as l, M as u, S as d, l as f } from "./canvasButtonsAndInputs.js";
import { i as p } from "./mauPick.js";
t();
var m = 0.55;
function h(e2, t2, a2, o2, l2 = false, u2 = false) {
  if (e2 === `tile` && u2) return p(t2);
  if (e2 === `tile`) {
    if (t2) return [`card-tile-sel`, { r: s.md + 2, fill: [[0, r.gold100], [1, r.gold200]] }];
    let e3 = o2 === `press` ? r.sky200 : o2 === `hover` ? a2 ? i(a2, 16, `#ffffff`) : r.sky100 : a2 ? i(a2, 9, `#ffffff`) : `#ffffff`;
    return [`card-tile-${o2}${a2 ?? ``}${l2 ? `-rim` : ``}`, { ...n.card, fill: e3, ...l2 ? { border: [1, `rgba(44,68,116,0.22)`] } : {} }];
  }
  return e2 === `line` ? t2 ? [`card-line-sel`, { r: s.lg, fill: c(r.gold300, 0.28) }] : o2 === `press` ? [`card-line-press`, { r: s.lg, flat: `bottom`, fill: c(r.blue500, 0.1) }] : o2 === `hover` ? [`card-line-hover`, { r: s.lg, flat: `bottom`, fill: c(r.sky500, 0.08) }] : a2 ? [`card-line-acc${a2}`, { r: s.lg, fill: c(a2, 0.08) }] : [``, null] : o2 === `press` ? [`card-hud-press`, { r: s.md, fill: c(r.sky500, 0.18) }] : o2 === `hover` ? [`card-hud-hover`, { r: s.md, fill: c(r.sky500, 0.1) }] : [``, null];
}
var g = class extends o {
  body;
  face;
  dash = null;
  o;
  look = `rest`;
  pressed = false;
  pick = null;
  constructor(t2, n2, i2 = {}, s2) {
    let c2 = i2.variant ?? `tile`, l2 = e.narrow, p2 = c2 === `tile` ? l2 ? [7, 9, 7, 9] : [11, 13, 11, 13] : c2 === `line` ? l2 ? [4, 6, 5, 6] : [7, 6, 8, 6] : l2 ? [6, 4, 6, 6] : [8, 6, 8, 8], m2 = c2 === `line` && s2 && l2 ? u(t2, 26, 36) : void 0;
    if (super(t2, { dir: `row`, align: i2.chevron ? `center` : `stretch`, gap: 10, pad: p2, minH: m2, ...n2 }), this.o = { ...i2, variant: c2 }, this.face = this.add(new a(t2, { abs: { x: 0, y: 0 } }, ``, null)), this.body = this.add(new o(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), i2.chevron && this.add(new f(t2, { w: 12, h: 12, dx: -3 }, d(this.scene, r.sky700, this.k))), s2) {
      this.pick = s2, this.onTap(() => {
        this.o.disabled || this.pick?.();
      });
      let t3 = () => Math.round(this.k);
      this.c.on(`pointerdown`, (e2) => {
        e2.rightButtonDown() || this.o.disabled || (this.pressed = true, this.c.y -= t3(), this.setLook(`press`));
      });
      let n3 = (n4) => {
        this.pressed && (this.pressed = false, this.c.y += t3()), this.setLook(n4 && !e.touch ? `hover` : `rest`);
      };
      this.c.on(`pointerup`, () => n3(true)), this.c.on(`pointerout`, () => n3(false)), e.touch || this.c.on(`pointerover`, () => {
        !this.pressed && !this.o.disabled && this.setLook(`hover`);
      });
    }
    this.restyle();
  }
  set(e2) {
    let t2 = this.o;
    return this.o = { ...this.o, ...e2 }, (t2.selected !== this.o.selected || t2.accent !== this.o.accent || t2.muted !== this.o.muted || t2.disabled !== this.o.disabled) && this.restyle(), this;
  }
  get selected() {
    return !!this.o.selected;
  }
  setLook(e2) {
    e2 !== this.look && (this.look = e2, this.restyle());
  }
  restyle() {
    let [e2, t2] = h(this.o.variant, !!this.o.selected, this.o.accent, this.o.selected ? `rest` : this.look, this.o.rim, this.o.pick);
    this.face.setSkin(e2, t2), this.c.setAlpha(this.o.muted || this.o.disabled ? m : 1), this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.o.variant === `tile` && this.o.selected && !this.o.pick ? 2 : 0;
    this.face.lay.abs = { x: -i2, y: -i2 }, this.face.lay.w = n2 + i2 * 2, this.face.lay.h = r2 + i2 * 2, this.face.measure(), super.arrange(e2, t2, n2, r2), this.paintDash();
  }
  paintDash() {
    let e2 = this.o.variant === `line` && !this.o.selected && !this.o.accent, t2, n2 = e2 ? this.parent?.kids ?? [] : [];
    for (let e3 = n2.length - 1; e3 >= 0; e3--) if (n2[e3].shown && !n2[e3].lay.abs) {
      t2 = n2[e3];
      break;
    }
    let i2 = e2 && t2 !== this, a2 = this.k, o2 = Math.round(this.w * a2);
    if (!i2 || o2 < 2) {
      this.dash?.setVisible(false);
      return;
    }
    let s2 = l(this.scene, o2, c(r.sky500, 0.35), a2);
    this.dash || (this.dash = this.scene.add.image(0, 0, s2).setOrigin(0, 1), this.c.addAt(this.dash, 1)), this.dash.setTexture(s2).setVisible(true).setPosition(0, Math.round(this.h * a2));
  }
};
export { g as t };
