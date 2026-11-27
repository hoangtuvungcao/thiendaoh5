// Thiên Kiếp Lục — src/game/ui/prettyText.js
import "./canvasFlexLayoutNode.js";
import { M as e } from "./pop.js";
import { Gt as t } from "./window.js";
var n = null, r = class extends e {
  src;
  ww = 0;
  maxL;
  lhe;
  pxv;
  constructor(e2, t2, n2, r2, i = 1.45, a = 0) {
    super(e2, t2, n2, i, 0, r2), this.src = r2, this.maxL = a, this.lhe = i, this.pxv = this.fontPx, this.spacing();
  }
  get source() {
    return this.src;
  }
  setFull(e2) {
    e2 !== this.src && (this.src = e2, this.reflow());
  }
  wrapTo(e2) {
    this.ww = Math.max(0, e2), this.reflow();
  }
  style(e2) {
    super.style(e2), e2.px && (this.pxv = this.fontPx), this.spacing(), this.reflow();
  }
  spacing() {
    let e2 = this.t.style.metrics?.fontSize ?? this.pxv * 1.18, t2 = Math.max(0, this.lhe * this.pxv - e2);
    this.t.lineSpacing !== t2 && this.t.setLineSpacing(t2);
  }
  reflow() {
    let e2 = this.t.style;
    n ??= document.createElement(`canvas`).getContext(`2d`), n.font = `${e2.fontStyle} ${e2.fontSize} ${e2.fontFamily}`;
    let r2 = this.ww * this.k - (e2.strokeThickness ?? 0) - 1, i = t(this.src, r2, (e3) => n.measureText(e3).width, this.maxL);
    super.text = i.join(`
`), this.spacing();
  }
};
export { r as t };
