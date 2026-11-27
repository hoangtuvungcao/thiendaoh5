// Thiên Kiếp Lục — src/game/core/password.js
import { xi as e } from "../data/itemsAndEquipmentCatalog.js";
var t = `•`, n = class extends e {
  el = null;
  constructor(n2, r, i = {}) {
    super(n2, r, i);
    let a = this, o = e.prototype.draw, s = e.prototype.indexAt, c = (e2) => {
      let n3 = a.v;
      a.v = t.repeat(n3.length);
      try {
        return e2();
      } finally {
        a.v = n3;
      }
    };
    a.draw = () => c(() => o.call(this)), a.indexAt = (e2) => c(() => s.call(this, e2)), a.draw();
  }
  focus(e2 = this.value.length, t2 = e2) {
    super.focus(e2, t2);
    let n2 = document.activeElement;
    if (n2 instanceof HTMLInputElement && this.focused && (this.el = n2, n2.type !== `password`)) {
      n2.type = `password`;
      try {
        n2.setSelectionRange(e2, t2);
      } catch {
      }
    }
  }
  lose() {
    this.focused && this.el && (this.el.type = `text`), this.el = null, super.lose();
  }
};
export { n as t };
