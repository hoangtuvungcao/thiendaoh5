// Thiên Kiếp Lục — src/game/core/vucFlag.js
import { P as e } from "../hud/BossDamageRankingHud.js";
import "../ui/canvasFlexLayoutNode.js";
import { S as t } from "../ui/pop.js";
var n = class extends t {
  cur;
  constructor(t2, n2, r = {}) {
    let i = {};
    super(t2, { w: Math.round(n2 * 1.5), h: n2, shrink: 0, ...r }, (t3, n3, r2, a) => {
      i.v && e(t3, i.v, 0, 0, r2, a);
    }, 0, () => i.v ? `vflag|${i.v}` : ``), this.cur = i, this.shown = false;
  }
  set(e2) {
    this.shown = !!e2, e2 !== this.cur.v && (this.cur.v = e2, e2 && this.update(e2));
  }
};
export { n as t };
