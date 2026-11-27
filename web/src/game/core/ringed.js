// Thiên Kiếp Lục — src/game/core/ringed.js
import { i as e, r as t } from "../ui/canvasFlexLayoutNode.js";
var n = class extends t {
  face;
  out;
  constructor(t2, n2, r, i, a) {
    super(t2, n2), this.out = a, this.face = this.add(new e(t2, { abs: { x: -a, y: -a } }, r, i));
  }
  arrange(e2, t2, n2, r) {
    this.face.lay.w = n2 + this.out * 2, this.face.lay.h = r + this.out * 2, this.face.measure(), super.arrange(e2, t2, n2, r);
  }
};
export { n as t };
