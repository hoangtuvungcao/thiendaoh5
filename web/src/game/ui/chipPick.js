// Thiên Kiếp Lục — src/game/ui/chipPick.js
import { n as e } from "./canvasButtonsAndInputs.js";
import { ui as t } from "../data/itemsAndEquipmentCatalog.js";
var n = class extends t {
  chips = [];
  cur;
  sig = ``;
  onPick;
  constructor(e2, t2, n2, r) {
    super(e2, { shrink: 1, ...t2 }, { gap: 4, rowGap: n2.rowGap, width: n2.width, size: `shrink` }), this.cur = n2.value, this.onPick = r, this.options = n2.options;
  }
  get value() {
    return this.cur;
  }
  set value(e2) {
    this.cur = e2;
    for (let t2 of this.chips) t2.c.set({ on: t2.v === e2 });
  }
  set options(t2) {
    let n2 = JSON.stringify(t2);
    n2 !== this.sig && (this.sig = n2, this.clear(), this.chips = t2.map(([t3, n3, r, i]) => ({ v: t3, c: this.add(new e(this.root, {}, { size: `sm`, text: n3, icon: r, color: i, on: t3 === this.cur }, () => {
      t3 !== this.cur && (this.value = t3, this.onPick(t3));
    })) })));
  }
};
export { n as t };
